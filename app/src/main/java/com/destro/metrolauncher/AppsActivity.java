package com.destro.metrolauncher;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Color;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.os.Bundle;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.widget.BaseAdapter;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ListView;
import android.widget.TextView;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Locale;

/** Alphabetical list of every launchable app. Tap to open, long-press for app info. */
public class AppsActivity extends Activity {

    private static class Entry {
        String label;
        String pkg;
        Drawable icon;
        Intent launch;
    }

    private final List<Entry> entries = new ArrayList<>();

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        final ThemeManager.T theme = ThemeManager.of(ThemeManager.get(this));
        root.setBackground(ThemeManager.background(theme));

        TextView title = new TextView(this);
        title.setText(getString(R.string.all_apps));
        title.setTextColor(theme.text);
        title.setTextSize(34);
        title.setTypeface(ThemeManager.typeface(theme));
        title.setPadding(dp(16), dp(36), dp(16), dp(12));
        root.addView(title);

        ListView list = new ListView(this);
        list.setDivider(null);
        list.setVerticalScrollBarEnabled(false);
        root.addView(list, new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(root);

        loadApps();
        final Adapter adapter = new Adapter();
        list.setAdapter(adapter);

        list.setOnItemClickListener((p, v, pos, id) -> {
            Entry e = entries.get(pos);
            startActivity(e.launch);
        });
        list.setOnItemLongClickListener((p, v, pos, id) -> {
            Intent info = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                    Uri.fromParts("package", entries.get(pos).pkg, null));
            startActivity(info);
            return true;
        });
    }

    private void loadApps() {
        PackageManager pm = getPackageManager();
        Intent main = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER);
        for (ResolveInfo ri : pm.queryIntentActivities(main, 0)) {
            Entry e = new Entry();
            e.label = String.valueOf(ri.loadLabel(pm));
            e.pkg = ri.activityInfo.packageName;
            e.icon = ri.loadIcon(pm);
            e.launch = pm.getLaunchIntentForPackage(e.pkg);
            if (e.launch != null) {
                e.launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                entries.add(e);
            }
        }
        Collections.sort(entries, (a, b) -> a.label.toLowerCase(Locale.ROOT)
                .compareTo(b.label.toLowerCase(Locale.ROOT)));
    }

    private class Adapter extends BaseAdapter {
        @Override public int getCount() { return entries.size(); }
        @Override public Object getItem(int i) { return entries.get(i); }
        @Override public long getItemId(int i) { return i; }

        @Override
        public View getView(int pos, View convert, ViewGroup parent) {
            LinearLayout row;
            ImageView icon;
            TextView label;
            if (convert == null) {
                row = new LinearLayout(AppsActivity.this);
                row.setGravity(Gravity.CENTER_VERTICAL);
                row.setPadding(dp(16), dp(8), dp(16), dp(8));

                icon = new ImageView(AppsActivity.this);
                icon.setId(1);
                row.addView(icon, new LinearLayout.LayoutParams(dp(48), dp(48)));

                label = new TextView(AppsActivity.this);
                label.setId(2);
                label.setTextColor(ThemeManager.of(ThemeManager.get(AppsActivity.this)).text);
                label.setTextSize(22);
                label.setTypeface(ThemeManager.typeface(ThemeManager.of(ThemeManager.get(AppsActivity.this))));
                label.setPadding(dp(16), 0, 0, 0);
                row.addView(label);
            } else {
                row = (LinearLayout) convert;
                icon = row.findViewById(1);
                label = row.findViewById(2);
            }
            Entry e = entries.get(pos);
            icon.setImageDrawable(e.icon);
            label.setText(e.label);
            return row;
        }
    }

    private int dp(int v) {
        return Math.round(v * getResources().getDisplayMetrics().density);
    }
}
