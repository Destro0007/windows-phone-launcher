package com.destrohub.sommelierquest;

import android.os.CancellationSignal;
import android.util.Log;

import androidx.credentials.ClearCredentialStateRequest;
import androidx.credentials.Credential;
import androidx.credentials.CredentialManager;
import androidx.credentials.CredentialManagerCallback;
import androidx.credentials.GetCredentialRequest;
import androidx.credentials.GetCredentialResponse;
import androidx.credentials.exceptions.ClearCredentialException;
import androidx.credentials.exceptions.GetCredentialCancellationException;
import androidx.credentials.exceptions.GetCredentialException;
import androidx.credentials.exceptions.GetCredentialProviderConfigurationException;
import androidx.credentials.exceptions.NoCredentialException;

import com.google.android.gms.tasks.Tasks;
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseNetworkException;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.FirebaseTooManyRequestsException;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseUser;
import com.google.firebase.auth.GoogleAuthProvider;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

/** Google sign-in through Firebase, and Firestore REST calls made with the user's token. */
public class Login {
    final MainActivity act;
    final ExecutorService io = Executors.newFixedThreadPool(2);
    FirebaseAuth auth;
    boolean test;
    String webClient = "";
    String project = "";
    String base = "https://firestore.googleapis.com/v1/";

    Login(MainActivity a) {
        act = a;
        try (InputStream in = a.getAssets().open("login.json")) {
            JSONObject o = new JSONObject(read(in));
            webClient = o.optString("webClientId");
            setup(o.optString("apiKey"), o.optString("appId"), o.optString("projectId"), null);
        } catch (Exception e) {
            Log.w("Login", "login is off", e);
        }
    }

    static String read(InputStream in) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] b = new byte[4096];
        int n;
        while (in != null && (n = in.read(b)) > 0) out.write(b, 0, n);
        return out.toString("UTF-8");
    }

    public void setup(String apiKey, String appId, String projectId, String emulatorHost) {
        if (apiKey.isEmpty() || appId.isEmpty() || projectId.isEmpty()) return;
        String name = emulatorHost == null ? "login" : "login-test";
        FirebaseApp app = null;
        for (FirebaseApp x : FirebaseApp.getApps(act)) if (x.getName().equals(name)) app = x;
        boolean fresh = app == null;
        if (fresh) {
            app = FirebaseApp.initializeApp(act.getApplicationContext(),
                    new FirebaseOptions.Builder().setApiKey(apiKey).setApplicationId(appId).setProjectId(projectId).build(), name);
        }
        auth = FirebaseAuth.getInstance(app);
        project = projectId;
        if (emulatorHost != null) {
            test = true;
            if (fresh) auth.useEmulator(emulatorHost, 9099);
            base = "http://" + emulatorHost + ":8080/v1/";
        }
    }

    String info() {
        JSONObject o = new JSONObject();
        try {
            FirebaseUser u = auth == null ? null : auth.getCurrentUser();
            o.put("ready", auth != null).put("project", project).put("uid", u == null ? "" : u.getUid());
            long last = u != null && u.getMetadata() != null ? u.getMetadata().getLastSignInTimestamp() : 0;
            o.put("fresh", test || (last > 0 && System.currentTimeMillis() - last < 240000));
        } catch (JSONException ignored) {
        }
        return o.toString();
    }

    void tell(Object... kv) {
        JSONObject o = new JSONObject();
        for (int i = 0; i + 1 < kv.length; i += 2) {
            try { o.put((String) kv[i], kv[i + 1]); } catch (JSONException ignored) { }
        }
        act.js("onLogin(" + o + ")");
    }

    void fail(Throwable t) {
        Log.w("Login", "failed", t);
        String raw = String.valueOf(t.getMessage()), low = raw.toLowerCase(java.util.Locale.ROOT);
        String code = t.getClass().getSimpleName().replace("Exception", "");
        java.util.regex.Matcher num = java.util.regex.Pattern.compile("\\[(\\d+)\\]").matcher(raw);
        if (num.find()) code += " " + num.group(1);
        String m;
        boolean setup = low.contains("developer") || low.contains("[10]") || low.contains("28444") || low.contains("[16]")
                || low.contains("not configured") || low.contains("unregistered") || low.contains("api_not_connected");
        if (t instanceof GetCredentialCancellationException && !setup) { tell("t", "error", "m", "Login was cancelled."); return; }
        if (setup) m = "Google sign-in is not switched on for this copy of the app yet.";
        else if (t instanceof NoCredentialException) m = "Google did not offer an account. Add a Google account in your phone settings, or this copy of the app may not be registered with Google yet.";
        else if (t instanceof GetCredentialProviderConfigurationException) m = "Google Play services is missing or needs an update.";
        else if (t instanceof FirebaseNetworkException) m = "No internet connection.";
        else if (t instanceof FirebaseTooManyRequestsException) m = "Too many tries. Please wait a little.";
        else m = "Login did not work. Please try again.";
        tell("t", "error", "m", m, "code", code);
    }

    void google() {
        if (auth == null) return;
        GetCredentialRequest req = new GetCredentialRequest.Builder()
                .addCredentialOption(new GetSignInWithGoogleOption.Builder(webClient).build()).build();
        CredentialManager.create(act).getCredentialAsync(act, req, new CancellationSignal(), act.getMainExecutorCompat(),
                new CredentialManagerCallback<GetCredentialResponse, GetCredentialException>() {
                    @Override public void onResult(GetCredentialResponse r) {
                        try {
                            Credential c = r.getCredential();
                            if (!GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(c.getType()))
                                throw new IllegalStateException("type " + c.getType());
                            token(GoogleIdTokenCredential.createFrom(c.getData()).getIdToken());
                        } catch (Exception e) {
                            fail(e);
                        }
                    }
                    @Override public void onError(GetCredentialException e) { fail(e); }
                });
    }

    public void token(String idToken) {
        auth.signInWithCredential(GoogleAuthProvider.getCredential(idToken, null))
                .addOnFailureListener(this::fail)
                .addOnSuccessListener(r -> {
                    FirebaseUser u = r.getUser();
                    tell("t", "in", "uid", u.getUid(), "email", u.getEmail() == null ? "" : u.getEmail(),
                            "name", u.getDisplayName() == null ? "" : u.getDisplayName());
                });
    }

    void db(final int id, final String method, final String path, final String body) {
        io.execute(() -> {
            String text = "";
            int status = 0;
            try {
                FirebaseUser u = auth == null ? null : auth.getCurrentUser();
                if (u == null) {
                    status = 401;
                } else {
                    HttpURLConnection c = (HttpURLConnection) new URL(base + "projects/" + project
                            + "/databases/(default)/documents" + path).openConnection();
                    c.setConnectTimeout(15000);
                    c.setReadTimeout(20000);
                    c.setRequestMethod(method);
                    c.setRequestProperty("Authorization", "Bearer "
                            + Tasks.await(u.getIdToken(false), 20, TimeUnit.SECONDS).getToken());
                    if (!body.isEmpty()) {
                        c.setDoOutput(true);
                        c.setRequestProperty("Content-Type", "application/json");
                        try (OutputStream o = c.getOutputStream()) { o.write(body.getBytes(StandardCharsets.UTF_8)); }
                    }
                    status = c.getResponseCode();
                    try (InputStream in = status < 400 ? c.getInputStream() : c.getErrorStream()) { text = read(in); }
                    if (status >= 400) Log.w("Login", "db " + status + " " + text);
                }
            } catch (Exception e) {
                Log.w("Login", "db failed", e);
            }
            act.js("onDb(" + id + "," + status + "," + JSONObject.quote(text) + ")");
        });
    }

    void signOut() {
        if (auth == null) return;
        auth.signOut();
        if (test) return;
        try {
            CredentialManager.create(act).clearCredentialStateAsync(new ClearCredentialStateRequest(), null,
                    act.getMainExecutorCompat(), new CredentialManagerCallback<Void, ClearCredentialException>() {
                        @Override public void onResult(Void v) { }
                        @Override public void onError(ClearCredentialException e) { Log.w("Login", "clear", e); }
                    });
        } catch (Exception e) {
            Log.w("Login", "clear", e);
        }
    }

    void deleteUser() {
        FirebaseUser u = auth == null ? null : auth.getCurrentUser();
        if (u == null) { tell("t", "deleted"); return; }
        u.delete().addOnSuccessListener(v -> tell("t", "deleted")).addOnFailureListener(this::fail);
    }
}
