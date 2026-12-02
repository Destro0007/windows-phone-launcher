package com.destro.metrolauncher;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.os.Bundle;
import android.provider.MediaStore;
import android.provider.Settings;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.widget.GridLayout;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextClock;
import android.widget.TextView;
import android.widget.Toast;

/** Home screen: live clock, date and a grid of tiles, styled by the chosen Windows-era theme. */
public class MainActivity extends Activity {

    private static final int GAP = 6; // dp between tiles
    private ThemeManager.T theme;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        theme = ThemeManager.of(ThemeManager.get(this));

        ScrollView scroll = new ScrollView(this);
        scroll.setBackground(ThemeManager.background(theme));
        scroll.setVerticalScrollBarEnabled(false);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setPadding(dp(12), dp(36), dp(12), dp(24));
        scroll.addView(root);

        TextClock clock = new TextClock(this);
        clock.setFormat12Hour("h:mm");
        clock.setFormat24Hour("HH:mm");
        clock.setTextColor(theme.text);
        clock.setTextSize(64);
        clock.setTypeface(ThemeManager.typeface(theme));
        clock.setOnLongClickListener(v -> { showThemeChooser(); return true; });
        root.addView(clock);

        TextClock date = new TextClock(this);
        date.setFormat12Hour("EEEE, MMMM d");
        date.setFormat24Hour("EEEE, MMMM d");
        date.setTextColor(theme.sub);
        date.setTextSize(18);
        date.setTypeface(ThemeManager.typeface(theme));
        date.setPadding(dp(4), 0, 0, dp(20));
        root.addView(date);

        GridLayout grid = new GridLayout(this);
        grid.setColumnCount(4);
        root.addView(grid);

        int screenW = getResources().getDisplayMetrics().widthPixels;
        int unit = (screenW - dp(24) - dp(GAP) * 8) / 4;

        addTile(grid, "☎", "Phone", 0xFF00A4EF, unit,
                v -> launch(new Intent(Intent.ACTION_DIAL)));
        addTile(grid, "✉", "Messages", 0xFF7FBA00, unit,
                v -> launch(Intent.makeMainSelectorActivity(Intent.ACTION_MAIN, Intent.CATEGORY_APP_MESSAGING)));
        addTile(grid, "◉", "Camera", 0xFFF25022, unit,
                v -> launch(new Intent(MediaStore.INTENT_ACTION_STILL_IMAGE_CAMERA)));
        addTile(grid, "⌖", "Browser", 0xFFFFB900, unit,
                v -> launch(Intent.makeMainSelectorActivity(Intent.ACTION_MAIN, Intent.CATEGORY_APP_BROWSER)));
        addTile(grid, "⚙", "Settings", 0xFF8C4FD8, unit,
                v -> launch(new Intent(Settings.ACTION_SETTINGS)));
        addTile(grid, "⊞", "Apps", 0xFF00B294, unit,
                v -> startActivity(new Intent(this, AppsActivity.class)));
        addTile(grid, "★", "Style", 0xFFE3008C, unit, v -> showThemeChooser());

        setContentView(scroll);
    }

    private void showThemeChooser() {
        new AlertDialog.Builder(this)
                .setTitle("Choose your phone style")
                .setSingleChoiceItems(ThemeManager.NAMES, ThemeManager.get(this), (d, which) -> {
                    ThemeManager.set(this, which);
                    d.dismiss();
                    recreate();
                })
                .show();
    }

    private void addTile(GridLayout grid, String glyph, String label, int color, int unit,
                         View.OnClickListener onClick) {
        LinearLayout tile = new LinearLayout(this);
        tile.setOrientation(LinearLayout.VERTICAL);
        tile.setGravity(Gravity.BOTTOM | Gravity.START);
        tile.setPadding(dp(10), dp(10), dp(10), dp(10));
        tile.setBackground(ThemeManager.tile(theme, color, getResources().getDisplayMetrics().density));

        TextView g = new TextView(this);
        g.setText(glyph);
        g.setTextSize(30);
        g.setTextColor(0xFFFFFFFF);
        tile.addView(g);

        TextView t = new TextView(this);
        t.setText(label);
        t.setTextSize(16);
        t.setTextColor(0xFFFFFFFF);
        t.setTypeface(ThemeManager.typeface(theme));
        tile.addView(t);

        tile.setOnClickListener(onClick);
        tile.setOnTouchListener((v, e) -> {
            switch (e.getActionMasked()) {
                case MotionEvent.ACTION_DOWN:
                    v.animate().scaleX(0.94f).scaleY(0.94f).setDuration(80).start();
                    break;
                case MotionEvent.ACTION_UP:
                case MotionEvent.ACTION_CANCEL:
                    v.animate().scaleX(1f).scaleY(1f).setDuration(120).start();
                    break;
                default:
                    break;
            }
            return false;
        });

        GridLayout.LayoutParams lp = new GridLayout.LayoutParams(
                GridLayout.spec(GridLayout.UNDEFINED, 1),
                GridLayout.spec(GridLayout.UNDEFINED, 2));
        lp.width = unit * 2 + dp(GAP) * 2;
        lp.height = unit * 2 + dp(GAP) * 2;
        lp.setMargins(dp(GAP), dp(GAP), dp(GAP), dp(GAP));
        grid.addView(tile, lp);
    }

    private void launch(Intent intent) {
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            startActivity(intent);
        } catch (ActivityNotFoundException e) {
            Toast.makeText(this, "No app found for this tile", Toast.LENGTH_SHORT).show();
        }
    }

    @Override
    public void onBackPressed() {
        // A launcher is the root of the task: Back does nothing.
    }

    private int dp(int v) {
        return Math.round(v * getResources().getDisplayMetrics().density);
    }
}
