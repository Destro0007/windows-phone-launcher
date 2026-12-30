package com.destrohub.sommelierquest;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Insets;
import android.graphics.Matrix;
import android.graphics.Rect;
import android.graphics.pdf.PdfRenderer;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.ParcelFileDescriptor;
import android.os.SystemClock;
import android.util.Base64;
import android.util.Log;
import android.view.WindowInsets;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.core.content.ContextCompat;
import androidx.core.content.FileProvider;
import androidx.exifinterface.media.ExifInterface;
import androidx.webkit.WebViewAssetLoader;

import com.google.android.gms.tasks.Tasks;
import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.text.Text;
import com.google.mlkit.vision.text.TextRecognition;
import com.google.mlkit.vision.text.TextRecognizer;
import com.google.mlkit.vision.text.latin.TextRecognizerOptions;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executor;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

public class MainActivity extends Activity {
    static final String HOME = "https://appassets.androidplatform.net/assets/index.html";
    static final int CAMERA = 11, GALLERY = 12, MENU_CAMERA = 13, MENU_FILE = 14, SCAN = 15, MENU_SCAN = 16, EXPORT = 17;
    File pendingExport;
    static final int MAX_PAGES = 15;

    final ExecutorService io = Executors.newSingleThreadExecutor();
    /** Messages for the page that arrive before it says it is ready. */
    final List<String> waiting = new ArrayList<>();
    volatile boolean ready;
    public WebView web;
    public Login login;
    File shot;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        File dir = new File(getCacheDir(), "shots");
        dir.mkdirs();
        shot = new File(dir, "label.jpg");

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xFF07122A);
        web = new WebView(this);
        web.setBackgroundColor(0xFF0B1A33);
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);
        root.setOnApplyWindowInsetsListener((v, ins) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                Insets i = ins.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            }
            v.setPadding(ins.getSystemWindowInsetLeft(), ins.getSystemWindowInsetTop(),
                    ins.getSystemWindowInsetRight(), ins.getSystemWindowInsetBottom());
            return ins.consumeSystemWindowInsets();
        });

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        final WebViewAssetLoader assets = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return assets.shouldInterceptRequest(r.getUrl());
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                openOutside(r.getUrl().toString());
                return true;
            }
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                recreate();
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onConsoleMessage(ConsoleMessage m) {
                Log.i("SQjs", m.messageLevel() + " " + m.message() + " @" + m.sourceId() + ":" + m.lineNumber());
                return true;
            }
        });
        login = new Login(this);
        web.addJavascriptInterface(new Bridge(), "App");
        web.loadUrl(HOME);
        if (BuildConfig.DEBUG) testHooks(getIntent());
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        if (BuildConfig.DEBUG) testHooks(i);
    }

    /** Debug builds only: lets the automated emulator test feed a photo through the real scanner. */
    void testHooks(Intent i) {
        if (i == null) return;
        String label = i.getStringExtra("testScan"), menu = i.getStringExtra("testMenu"), code = i.getStringExtra("js");
        if (label != null) process(Uri.fromFile(new File(getFilesDir(), label)));
        if (menu != null) readMenu(Collections.singletonList(Uri.fromFile(new File(getFilesDir(), menu))));
        String b64 = i.getStringExtra("jsb64");
        if (b64 != null) code = new String(Base64.decode(b64, Base64.DEFAULT), java.nio.charset.StandardCharsets.UTF_8);
        if (code != null) js(code);
    }

    class Bridge {
        @JavascriptInterface public void ready() {
            runOnUiThread(() -> {
                ready = true;
                for (String m : waiting) web.evaluateJavascript(m, null);
                waiting.clear();
            });
        }
        @JavascriptInterface public void open(String url) { runOnUiThread(() -> openOutside(url)); }
        @JavascriptInterface public String loginInfo() { return login.info(); }
        @JavascriptInterface public void google() { runOnUiThread(login::google); }
        @JavascriptInterface public void db(int id, String m, String p, String b) { login.db(id, m, p, b); }
        @JavascriptInterface public void signOut() { runOnUiThread(login::signOut); }
        @JavascriptInterface public void userDelete() { runOnUiThread(login::deleteUser); }
        /** Wine label: opens the camera inside the app. */
        @JavascriptInterface public void camera() { runOnUiThread(() -> openScanner(false)); }
        /** Menu pages: the in-app camera takes several pages in a row. */
        @JavascriptInterface public void menuCamera() { runOnUiThread(() -> openScanner(true)); }
        /** The phone's own camera app, kept as a fallback. */
        @JavascriptInterface public void systemCamera() { runOnUiThread(() -> openSystemCamera(CAMERA)); }
        @JavascriptInterface public String version() { return BuildConfig.VERSION_NAME; }
        @JavascriptInterface public void gallery() {
            runOnUiThread(() -> {
                try {
                    startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT).setType("image/*")
                            .addCategory(Intent.CATEGORY_OPENABLE), GALLERY);
                } catch (ActivityNotFoundException e) {
                    fail("No photo app was found on this phone.");
                }
            });
        }
        /** Admin export: saves a file the page made, or shares it. */
        @JavascriptInterface public void saveFile(String name, String mime, String b64, boolean share) {
            runOnUiThread(() -> exportFile(name, mime, b64, share));
        }
        @JavascriptInterface public void menuFile() {
            runOnUiThread(() -> {
                try {
                    startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT).setType("*/*")
                            .putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"image/*", "application/pdf"})
                            .putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
                            .addCategory(Intent.CATEGORY_OPENABLE), MENU_FILE);
                } catch (ActivityNotFoundException e) {
                    menuFail("No file app was found on this phone.");
                }
            });
        }
    }

    Executor getMainExecutorCompat() { return ContextCompat.getMainExecutor(this); }

    void openOutside(String url) {
        if (!url.startsWith("https://")) return;
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
        } catch (ActivityNotFoundException e) {
            js("toast('No browser was found.')");
        }
    }

    void openScanner(boolean menu) {
        try {
            startActivityForResult(new Intent(this, ScanActivity.class).putExtra(ScanActivity.MENU, menu), menu ? MENU_SCAN : SCAN);
        } catch (Exception e) {
            Log.w("Scan", "in-app camera failed, using the camera app", e);
            openSystemCamera(menu ? MENU_CAMERA : CAMERA);
        }
    }

    void openSystemCamera(int code) {
        try {
            shot.delete();
            Uri u = FileProvider.getUriForFile(this, getPackageName() + ".files", shot);
            Intent i = new Intent(android.provider.MediaStore.ACTION_IMAGE_CAPTURE).putExtra(android.provider.MediaStore.EXTRA_OUTPUT, u);
            i.setClipData(ClipData.newRawUri("label", u));
            i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
            startActivityForResult(i, code);
        } catch (ActivityNotFoundException | SecurityException | IllegalArgumentException e) {
            String m = "The camera could not be opened. Choose a photo instead.";
            if (code == CAMERA) fail(m); else menuFail(m);
        }
    }

    void exportFile(String name, String mime, String b64, boolean share) {
        try {
            String safe = name.replaceAll("[^A-Za-z0-9._-]", "_");
            File dir = new File(getCacheDir(), "exports");
            if (!dir.isDirectory() && !dir.mkdirs()) throw new IOException("no folder");
            File[] old = dir.listFiles();
            if (old != null) for (File f : old) if (!f.getName().equals(safe)) f.delete();
            File f = new File(dir, safe);
            try (FileOutputStream o = new FileOutputStream(f)) { o.write(Base64.decode(b64, Base64.DEFAULT)); }
            if (share) {
                Uri u = FileProvider.getUriForFile(this, getPackageName() + ".files", f);
                Intent i = new Intent(Intent.ACTION_SEND).setType(mime).putExtra(Intent.EXTRA_STREAM, u)
                        .putExtra(Intent.EXTRA_SUBJECT, safe).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                i.setClipData(ClipData.newRawUri(safe, u));
                startActivity(Intent.createChooser(i, "Send the export"));
            } else {
                pendingExport = f;
                startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                        .setType(mime).putExtra(Intent.EXTRA_TITLE, safe), EXPORT);
            }
        } catch (Exception e) {
            Log.w("Export", "failed", e);
            js("toast('The file could not be saved.')");
        }
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req == EXPORT) {
            File f = pendingExport;
            pendingExport = null;
            if (res != RESULT_OK || data == null || data.getData() == null || f == null) return;
            try (InputStream in = new FileInputStream(f); java.io.OutputStream o = getContentResolver().openOutputStream(data.getData())) {
                if (o == null) throw new IOException("no stream");
                byte[] b = new byte[8192];
                int n;
                while ((n = in.read(b)) > 0) o.write(b, 0, n);
                js("toast('Saved')");
            } catch (Exception e) {
                Log.w("Export", "write failed", e);
                js("toast('The file could not be saved.')");
            }
            return;
        }
        if (req == SCAN || req == MENU_SCAN) {
            if (res == ScanActivity.RESULT_USE_SYSTEM) { openSystemCamera(req == SCAN ? CAMERA : MENU_CAMERA); return; }
            if (res != RESULT_OK || data == null) return;
            ArrayList<String> paths = data.getStringArrayListExtra(ScanActivity.PATHS);
            if (paths == null || paths.isEmpty()) return;
            List<Uri> uris = new ArrayList<>();
            for (String p : paths) uris.add(Uri.fromFile(new File(p)));
            if (req == SCAN) process(uris.get(0)); else readMenu(uris);
            return;
        }
        if (res != RESULT_OK) return;
        if (req == CAMERA) {
            if (shot.length() > 0) process(Uri.fromFile(shot));
            else if (data != null && data.getExtras() != null && data.getExtras().get("data") instanceof Bitmap) processBitmap((Bitmap) data.getExtras().get("data"));
            else fail("The camera did not return a photo. Please try again or choose a photo.");
        } else if (req == GALLERY && data != null && data.getData() != null) {
            process(data.getData());
        } else if (req == MENU_CAMERA) {
            if (shot.length() > 0) readMenu(Collections.singletonList(Uri.fromFile(shot)));
            else menuFail("The camera did not return a photo. Please try again.");
        } else if (req == MENU_FILE && data != null) {
            List<Uri> list = new ArrayList<>();
            ClipData c = data.getClipData();
            if (c != null) for (int i = 0; i < c.getItemCount(); i++) list.add(c.getItemAt(i).getUri());
            else if (data.getData() != null) list.add(data.getData());
            if (!list.isEmpty()) readMenu(list);
        }
    }

    InputStream in(Uri u) throws IOException {
        return "file".equals(u.getScheme()) ? new FileInputStream(u.getPath()) : getContentResolver().openInputStream(u);
    }

    boolean isPdf(Uri u) {
        try (InputStream in = in(u)) {
            byte[] b = new byte[5];
            return in.read(b) == 5 && new String(b, "US-ASCII").equals("%PDF-");
        } catch (Exception e) {
            return false;
        }
    }

    /** Loads a photo no larger than max pixels on its long side, turned upright. */
    Bitmap load(Uri u, float max) throws IOException {
        BitmapFactory.Options o = new BitmapFactory.Options();
        o.inJustDecodeBounds = true;
        try (InputStream in = in(u)) { BitmapFactory.decodeStream(in, null, o); }
        if (o.outWidth < 1) return null;
        int sample = 1;
        while (Math.max(o.outWidth, o.outHeight) / sample > max * 2) sample *= 2;
        o.inJustDecodeBounds = false;
        o.inSampleSize = sample;
        Bitmap b;
        try (InputStream in = in(u)) { b = BitmapFactory.decodeStream(in, null, o); }
        if (b == null) return null;
        int rot = 0;
        try (InputStream in = in(u)) {
            int r = new ExifInterface(in).getAttributeInt(ExifInterface.TAG_ORIENTATION, ExifInterface.ORIENTATION_NORMAL);
            rot = r == ExifInterface.ORIENTATION_ROTATE_90 ? 90 : r == ExifInterface.ORIENTATION_ROTATE_180 ? 180 : r == ExifInterface.ORIENTATION_ROTATE_270 ? 270 : 0;
        } catch (Exception ignored) {
        }
        float k = Math.min(1f, max / Math.max(b.getWidth(), b.getHeight()));
        if (k == 1f && rot == 0) return b;
        Matrix m = new Matrix();
        m.postScale(k, k);
        m.postRotate(rot);
        Bitmap out = Bitmap.createBitmap(b, 0, 0, b.getWidth(), b.getHeight(), m, true);
        if (out != b) b.recycle();
        return out;
    }

    JSONArray read(TextRecognizer r, Bitmap b) throws Exception {
        JSONArray a = new JSONArray();
        long t = SystemClock.elapsedRealtime();
        Text text = Tasks.await(r.process(InputImage.fromBitmap(b, 0)), 150, TimeUnit.SECONDS);
        for (Text.TextBlock block : text.getTextBlocks()) {
            for (Text.Line line : block.getLines()) {
                Rect box = line.getBoundingBox();
                if (box == null) continue;
                a.put(new JSONObject().put("t", line.getText()).put("h", box.height())
                        .put("x", box.left).put("y", box.top).put("w", box.width()));
            }
        }
        Log.i("Scan", a.length() + " lines from " + b.getWidth() + "x" + b.getHeight() + " in " + (SystemClock.elapsedRealtime() - t) + " ms");
        return a;
    }

    public void process(final Uri u) {
        js("onScanStart()");
        io.execute(() -> {
            try {
                Bitmap b = load(u, 2000f);
                if (b == null) { fail("That photo could not be opened."); return; }
                processNow(b);
            } catch (Exception | OutOfMemoryError e) {
                Log.w("Scan", "open failed", e);
                fail("That photo could not be opened.");
            }
        });
    }

    void processBitmap(final Bitmap b) {
        js("onScanStart()");
        io.execute(() -> {
            try { processNow(b); } catch (Exception | OutOfMemoryError e) { fail("That photo could not be opened."); }
        });
    }

    /** Runs on the io thread: reads the label text and sends it, with a small preview, to the page. */
    void processNow(Bitmap b) throws Exception {
        float k = Math.min(1f, 1100f / Math.max(b.getWidth(), b.getHeight()));
        Bitmap small = Bitmap.createScaledBitmap(b, Math.max(1, Math.round(b.getWidth() * k)), Math.max(1, Math.round(b.getHeight() * k)), true);
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        small.compress(Bitmap.CompressFormat.JPEG, 82, out);
        String img = "data:image/jpeg;base64," + Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP);
        TextRecognizer r = TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS);
        try {
            JSONArray lines = read(r, b);
            if (lines.length() < 2) {
                // Labels are often photographed sideways: try the other three ways round.
                for (int rot : new int[]{90, 270, 180}) {
                    Matrix m = new Matrix();
                    m.postRotate(rot);
                    Bitmap t = Bitmap.createBitmap(b, 0, 0, b.getWidth(), b.getHeight(), m, true);
                    JSONArray l2 = read(r, t);
                    t.recycle();
                    if (l2.length() > lines.length()) lines = l2;
                    if (lines.length() >= 4) break;
                }
            }
            js("onScan(" + new JSONObject().put("img", img).put("lines", lines) + ")");
        } catch (Exception e) {
            Log.w("Scan", "read failed", e);
            js("onScan(" + new JSONObject().put("img", img).put("lines", new JSONArray()).put("error", "The label reader had a problem. Please try again.") + ")");
        } finally {
            r.close();
        }
    }

    void fail(String m) { js("onScan({error:" + JSONObject.quote(m) + "})"); }

    void menuFail(String m) { js("onMenu({error:" + JSONObject.quote(m) + "})"); }

    public void readMenu(final List<Uri> list) {
        js("onMenuStart(1,1)");
        io.execute(() -> {
            JSONArray pages = new JSONArray();
            int cut = 0, opened = 0;
            TextRecognizer r = TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS);
            try {
                for (Uri u : list) {
                    if (pages.length() >= MAX_PAGES) { cut = MAX_PAGES; break; }
                    if (isPdf(u)) {
                        File f = new File(getCacheDir(), "menu.pdf");
                        try (InputStream in = in(u); FileOutputStream o = new FileOutputStream(f)) {
                            byte[] buf = new byte[65536];
                            int n;
                            while ((n = in.read(buf)) > 0) o.write(buf, 0, n);
                        }
                        try (ParcelFileDescriptor pfd = ParcelFileDescriptor.open(f, ParcelFileDescriptor.MODE_READ_ONLY);
                             PdfRenderer pdf = new PdfRenderer(pfd)) {
                            opened++;
                            for (int i = 0; i < pdf.getPageCount(); i++) {
                                if (pages.length() >= MAX_PAGES) { cut = MAX_PAGES; break; }
                                js("onMenuStart(" + (pages.length() + 1) + "," + Math.min(MAX_PAGES, pages.length() + pdf.getPageCount() - i) + ")");
                                try (PdfRenderer.Page p = pdf.openPage(i)) {
                                    float k = 2200f / Math.max(p.getWidth(), p.getHeight());
                                    Bitmap b = Bitmap.createBitmap(Math.max(1, Math.round(p.getWidth() * k)), Math.max(1, Math.round(p.getHeight() * k)), Bitmap.Config.ARGB_8888);
                                    b.eraseColor(0xFFFFFFFF);
                                    p.render(b, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY);
                                    pages.put(read(r, b));
                                    b.recycle();
                                }
                            }
                        } catch (SecurityException e) {
                            menuFail("This PDF is locked with a password.");
                            return;
                        } finally {
                            f.delete();
                        }
                    } else {
                        js("onMenuStart(" + (pages.length() + 1) + "," + Math.max(pages.length() + 1, Math.min(MAX_PAGES, list.size())) + ")");
                        Bitmap b;
                        try { b = load(u, 3000f); } catch (Exception | OutOfMemoryError e) { b = null; }
                        if (b == null) continue;
                        opened++;
                        pages.put(read(r, b));
                        b.recycle();
                    }
                }
                if (pages.length() == 0) {
                    menuFail(opened == 0 && !list.isEmpty() ? "That file could not be opened. Choose a photo or a PDF." : "There was nothing to read.");
                    return;
                }
                js("onMenu(" + new JSONObject().put("pages", pages).put("cut", cut) + ")");
            } catch (Exception | OutOfMemoryError e) {
                Log.w("Menu", "failed after " + pages.length() + " pages", e);
                if (pages.length() > 0) {
                    try { js("onMenu(" + new JSONObject().put("pages", pages).put("part", true) + ")"); return; } catch (JSONException ignored) { }
                }
                menuFail("That menu could not be read. Please try again.");
            } finally {
                r.close();
            }
        });
    }

    void js(final String code) {
        runOnUiThread(() -> {
            if (ready) web.evaluateJavascript(code, null);
            else waiting.add(code);
        });
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.onBack?onBack():false", v -> { if (!"true".equals(v)) finish(); });
    }

    @Override
    protected void onDestroy() {
        io.shutdown();
        web.destroy();
        super.onDestroy();
    }
}
