package com.destrohub.sommelierquest;

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.util.Log;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import androidx.activity.ComponentActivity;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.annotation.NonNull;
import androidx.camera.core.Camera;
import androidx.camera.core.CameraSelector;
import androidx.camera.core.ImageCapture;
import androidx.camera.core.ImageCaptureException;
import androidx.camera.core.Preview;
import androidx.camera.lifecycle.ProcessCameraProvider;
import androidx.camera.view.PreviewView;
import androidx.core.content.ContextCompat;

import com.google.common.util.concurrent.ListenableFuture;

import java.io.File;
import java.util.ArrayList;

/**
 * A camera screen inside the app. Phones such as OnePlus often close an app while the phone's own
 * camera app is open, which loses the photo; taking it here keeps the app open the whole time.
 */
public class ScanActivity extends ComponentActivity {
    static final String MENU = "menu", PATHS = "paths";
    static final int RESULT_USE_SYSTEM = RESULT_FIRST_USER + 1;

    PreviewView preview;
    ImageCapture capture;
    Camera camera;
    boolean menu, busy, torch;
    final ArrayList<String> shots = new ArrayList<>();
    TextView hint;
    Button done, flash, shutter;

    final ActivityResultLauncher<String> ask = registerForActivityResult(new ActivityResultContracts.RequestPermission(), ok -> {
        if (ok) start();
        else { setResult(RESULT_USE_SYSTEM); finish(); }
    });

    int dp(float v) { return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics())); }

    Button pill(String text) {
        Button b = new Button(this);
        b.setText(text);
        b.setAllCaps(false);
        b.setTextColor(Color.WHITE);
        b.setTextSize(15);
        GradientDrawable g = new GradientDrawable();
        g.setColor(0x66000000);
        g.setCornerRadius(dp(22));
        g.setStroke(dp(1), 0x55FFFFFF);
        b.setBackground(g);
        b.setPadding(dp(16), 0, dp(16), 0);
        b.setMinHeight(dp(44));
        b.setMinimumHeight(dp(44));
        return b;
    }

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        menu = getIntent().getBooleanExtra(MENU, false);
        if (saved != null) {
            ArrayList<String> s = saved.getStringArrayList(PATHS);
            if (s != null) shots.addAll(s);
        }
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.BLACK);
        preview = new PreviewView(this);
        preview.setScaleType(PreviewView.ScaleType.FILL_CENTER);
        root.addView(preview, new FrameLayout.LayoutParams(-1, -1));

        // A frame that shows where to put the label.
        View box = new View(this);
        GradientDrawable g = new GradientDrawable();
        g.setColor(Color.TRANSPARENT);
        g.setCornerRadius(dp(18));
        g.setStroke(dp(2), 0xCCE0B64A);
        box.setBackground(g);
        FrameLayout.LayoutParams bl = new FrameLayout.LayoutParams(-1, -1);
        bl.setMargins(dp(menu ? 18 : 48), dp(90), dp(menu ? 18 : 48), dp(170));
        root.addView(box, bl);

        hint = new TextView(this);
        hint.setTextColor(Color.WHITE);
        hint.setTextSize(16);
        hint.setGravity(Gravity.CENTER);
        hint.setShadowLayer(6, 0, 0, Color.BLACK);
        hint.setText(menu ? "Fit one menu page in the frame, then tap the button. Add as many pages as you like."
                : "Fill the frame with the front label. Hold still, then tap the button.");
        FrameLayout.LayoutParams hl = new FrameLayout.LayoutParams(-1, -2, Gravity.TOP);
        hl.setMargins(dp(24), dp(28), dp(24), 0);
        root.addView(hint, hl);

        LinearLayout bar = new LinearLayout(this);
        bar.setOrientation(LinearLayout.HORIZONTAL);
        bar.setGravity(Gravity.CENTER_VERTICAL);
        bar.setPadding(dp(16), 0, dp(16), 0);
        FrameLayout.LayoutParams barL = new FrameLayout.LayoutParams(-1, dp(120), Gravity.BOTTOM);
        barL.bottomMargin = dp(24);
        root.addView(bar, barL);

        Button close = pill("Close");
        close.setContentDescription("Close the camera");
        close.setOnClickListener(v -> { setResult(RESULT_CANCELED); finish(); });
        bar.addView(close, new LinearLayout.LayoutParams(0, -2, 1));

        shutter = new Button(this);
        shutter.setContentDescription(menu ? "Take this page" : "Take the photo");
        GradientDrawable sg = new GradientDrawable();
        sg.setShape(GradientDrawable.OVAL);
        sg.setColor(Color.WHITE);
        sg.setStroke(dp(5), 0xFFE0B64A);
        shutter.setBackground(sg);
        shutter.setOnClickListener(v -> take());
        LinearLayout.LayoutParams sl = new LinearLayout.LayoutParams(dp(76), dp(76));
        sl.setMargins(dp(14), 0, dp(14), 0);
        bar.addView(shutter, sl);

        LinearLayout right = new LinearLayout(this);
        right.setOrientation(LinearLayout.VERTICAL);
        right.setGravity(Gravity.CENTER);
        flash = pill("Light off");
        flash.setContentDescription("Turn the light on or off");
        flash.setOnClickListener(v -> {
            torch = !torch;
            if (camera != null && camera.getCameraInfo().hasFlashUnit()) camera.getCameraControl().enableTorch(torch);
            flash.setText(torch ? "Light on" : "Light off");
        });
        right.addView(flash, new LinearLayout.LayoutParams(-1, -2));
        if (menu) {
            done = pill("Done");
            done.setTypeface(Typeface.DEFAULT_BOLD);
            done.setContentDescription("Read the pages");
            done.setOnClickListener(v -> finishWith());
            LinearLayout.LayoutParams dl = new LinearLayout.LayoutParams(-1, -2);
            dl.topMargin = dp(8);
            right.addView(done, dl);
        }
        bar.addView(right, new LinearLayout.LayoutParams(0, -2, 1));
        setContentView(root);
        count();

        // Tap the picture to focus there.
        preview.setOnTouchListener((v, e) -> {
            if (e.getAction() == android.view.MotionEvent.ACTION_UP && camera != null) {
                try {
                    camera.getCameraControl().startFocusAndMetering(new androidx.camera.core.FocusMeteringAction.Builder(
                            preview.getMeteringPointFactory().createPoint(e.getX(), e.getY())).build());
                } catch (Exception ignored) { }
                v.performClick();
            }
            return true;
        });

        if (ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) start();
        else ask.launch(Manifest.permission.CAMERA);
    }

    @Override
    protected void onSaveInstanceState(@NonNull Bundle out) {
        super.onSaveInstanceState(out);
        out.putStringArrayList(PATHS, shots);
    }

    void count() {
        if (done != null) {
            done.setText(shots.isEmpty() ? "Done" : "Done (" + shots.size() + ")");
            done.setEnabled(!shots.isEmpty());
            done.setAlpha(shots.isEmpty() ? .5f : 1f);
        }
    }

    void start() {
        ListenableFuture<ProcessCameraProvider> f = ProcessCameraProvider.getInstance(this);
        f.addListener(() -> {
            try {
                ProcessCameraProvider p = f.get();
                Preview pv = new Preview.Builder().build();
                pv.setSurfaceProvider(preview.getSurfaceProvider());
                capture = new ImageCapture.Builder()
                        .setCaptureMode(ImageCapture.CAPTURE_MODE_MAXIMIZE_QUALITY)
                        .setTargetRotation(getWindowManager().getDefaultDisplay().getRotation())
                        .build();
                p.unbindAll();
                CameraSelector sel = p.hasCamera(CameraSelector.DEFAULT_BACK_CAMERA) ? CameraSelector.DEFAULT_BACK_CAMERA : CameraSelector.DEFAULT_FRONT_CAMERA;
                camera = p.bindToLifecycle(this, sel, pv, capture);
                flash.setVisibility(camera.getCameraInfo().hasFlashUnit() ? View.VISIBLE : View.INVISIBLE);
            } catch (Exception e) {
                Log.w("Scan", "camera start failed", e);
                setResult(RESULT_USE_SYSTEM);
                finish();
            }
        }, ContextCompat.getMainExecutor(this));
    }

    void take() {
        if (busy || capture == null) return;
        busy = true;
        shutter.setAlpha(.4f);
        File dir = new File(getCacheDir(), "shots");
        dir.mkdirs();
        if (!menu) for (File old : dir.listFiles() == null ? new File[0] : dir.listFiles()) if (old.getName().startsWith("cam")) old.delete();
        final File f = new File(dir, "cam" + System.currentTimeMillis() + ".jpg");
        capture.takePicture(new ImageCapture.OutputFileOptions.Builder(f).build(), ContextCompat.getMainExecutor(this),
                new ImageCapture.OnImageSavedCallback() {
                    @Override public void onImageSaved(@NonNull ImageCapture.OutputFileResults r) {
                        busy = false;
                        shutter.setAlpha(1f);
                        shots.add(f.getAbsolutePath());
                        if (!menu || shots.size() >= MainActivity.MAX_PAGES) { finishWith(); return; }
                        count();
                        Toast.makeText(ScanActivity.this, "Page " + shots.size() + " added", Toast.LENGTH_SHORT).show();
                    }
                    @Override public void onError(@NonNull ImageCaptureException e) {
                        busy = false;
                        shutter.setAlpha(1f);
                        Log.w("Scan", "capture failed", e);
                        Toast.makeText(ScanActivity.this, "The photo did not work. Please try again.", Toast.LENGTH_SHORT).show();
                    }
                });
    }

    void finishWith() {
        if (shots.isEmpty()) return;
        setResult(RESULT_OK, new Intent().putStringArrayListExtra(PATHS, shots));
        finish();
    }
}
