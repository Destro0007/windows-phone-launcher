package com.destro.metrolauncher;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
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

/** Metro-style home screen: live clock, date and a grid of live tiles. */
public class MainActivity extends Activity {

    private static final int GAP = 6; // dp between tiles

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        ScrollView scroll = new ScrollView(this);
        scroll.setBackgroundColor(Color.BLACK);
        scroll.setVerticalScrollBarEnabled(false);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setPadding(dp(12), dp(36), dp(12), dp(24));
        scroll.addView(root);

        // Clock
        TextClock clock = new TextClock(this);
        clock.setFormat12Hour("h:mm");
        clock.setFormat24Hour("HH:mm");
        clock.setTextColor(Color.WHITE);
        clock.setTextSize(64);
        clock.setTypeface(android.graphics.Typeface.create("sans-serif-light", android.graphics.Typeface.NORMAL));
        root.addView(clock);

        // Date
        TextClock date = new TextClock(this);
        date.setFormat12Hour("EEEE, MMMM d");
        date.setFormat24Hour("EEEE, MMMM d");
        date.setTextColor(0xFFBBBBBB);
        date.setTextSize(18);
        date.setPadding(dp(4), 0, 0, dp(20));
        root.addView(date);

        // Tile grid: 4 columns => small = 1 col, wide = 2 cols
        GridLayout grid = new GridLayout(this);
        grid.setColumnCount(4);
        root.addView(grid);

        int screenW = getResources().getDisplayMetrics().widthPixels;
        int unit = (screenW - dp(24) - dp(GAP) * 8) / 4; // tile width for 1 column

        addTile(grid, "Phone", 0xFF00A4EF, 2, unit, v -> launch(new Intent(Intent.ACTION_DIAL)));
        addTile(grid, "Messages", 0xFF7FBA00, 2, unit, v -> launch(
                Intent.makeMainSelectorActivity(Intent.ACTION_MAIN, Intent.CATEGORY_APP_MESSAGING)));
        addTile(grid, "Camera", 0xFFF25022, 2, unit, v -> launch(
                new Intent(MediaStore.INTENT_ACTION_STILL_IMAGE_CAMERA)));
        addTile(grid, "Browser", 0xFFFFB900, 2, unit, v -> launch(
                Intent.makeMainSelectorActivity(Intent.ACTION_MAIN, Intent.CATEGORY_APP_BROWSER)));
        addTile(grid, "Settings", 0xFF8C4FD8, 2, unit, v -> launch(new Intent(Settings.ACTION_SETTINGS)));
        addTile(grid, "Apps", 0xFF00B294, 2, unit, v -> startActivity(new Intent(this, AppsActivity.class)));

        setContentView(scroll);
    }

    private void addTile(GridLayout grid, String label, int color, int colSpan, int unit,
                         View.OnClickListener onClick) {
        TextView tile = new TextView(this);
        tile.setText(label);
        tile.setTextColor(Color.WHITE);
        tile.setTextSize(16);
        tile.setGravity(Gravity.BOTTOM | Gravity.START);
        tile.setPadding(dp(10), dp(10), dp(10), dp(10));
        tile.setBackgroundColor(color);
        tile.setOnClickListener(onClick);

        // Metro-style "tilt" press effect
        tile.setOnTouchListener((v, e) -> {
            switch (e.getActionMasked()) {
                case MotionEvent.ACTION_DOWN:
                    v.animate().scaleX(0.94f).scaleY(0.94f).setDuration(80).start();
                    break;
                case MotionEvent.ACTION_UP:
                case MotionEvent.ACTION_CANCEL:
                    v.animate().scaleX(1f).scaleY(1f).setDuration(120).start();
                    break;
            }
            return false; // let click handling continue
        });

        GridLayout.LayoutParams lp = new GridLayout.LayoutParams(
                GridLayout.spec(GridLayout.UNDEFINED, 1),
                GridLayout.spec(GridLayout.UNDEFINED, colSpan));
        lp.width = unit * colSpan + dp(GAP) * 2 * (colSpan - 1);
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
