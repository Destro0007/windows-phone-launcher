package com.destro.metrolauncher;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Color;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.os.Bundle;
import android.provider.Settings;
import android.text.Editable;
import android.text.TextWatcher;
import android.util.DisplayMetrics;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.widget.BaseAdapter;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.GridLayout;
import android.widget.HorizontalScrollView;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ListView;
import android.widget.TextView;

import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdSize;
import com.google.android.gms.ads.AdView;
import com.google.android.gms.ads.MobileAds;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/** All apps, with live search. Windows 8.1 shows a horizontal grid in landscape; the rest show a list. */
public class AppsActivity extends Activity {

    private static class Entry {
        String label;
        String pkg;
        Drawable icon;
        Intent launch;
        int color;
    }

    private final List<Entry> all = new ArrayList<>();
    private final List<Entry> shown = new ArrayList<>();
    private final Set<Integer> animated = new HashSet<>();

    private ThemeManager.T theme;
    private int kind;
    private float d;
    private int H;
    private ListView list;
    private Adapter adapter;
    private GridLayout grid;
    private EditText search;
    private AdView adView;
    private boolean adsStarted;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        kind = ThemeManager.get(this);
        theme = ThemeManager.of(kind);
        setRequestedOrientation(theme.landscape
                ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
                : ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
        if (theme.landscape) {
            getWindow().addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);
        }
        DisplayMetrics dm = getResources().getDisplayMetrics();
        d = dm.density;
        int a = Math.max(dm.widthPixels, dm.heightPixels);
        int b = Math.min(dm.widthPixels, dm.heightPixels);
        H = theme.landscape ? b : a;

        loadApps();
        shown.addAll(all);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackground(ThemeManager.background(theme));

        String[] titles = {"all apps", "Apps", "All apps", "All apps", "Programs", "All Programs"};
        TextView title = new TextView(this);
        title.setText(titles[kind]);
        title.setTextColor(theme.text);
        title.setTypeface(ThemeManager.typeface(theme));
        title.setTextSize(theme.landscape ? 30 : (kind == 0 ? 34 : 24));

        search = new EditText(this);
        search.setSingleLine(true);
        search.setHint(kind == 4 ? "Search programs and files" : kind == 5 ? "Search" : "Search apps");
        search.setHintTextColor(0xFF888888);
        search.setTextColor(theme.searchText);
        search.setTextSize(16);
        search.setPadding(dp(14), dp(8), dp(14), dp(8));
        search.setBackground(ThemeManager.searchField(theme, d));
        search.setImeOptions(android.view.inputmethod.EditorInfo.IME_ACTION_SEARCH);
        search.addTextChangedListener(new TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int st, int c, int af) { }
            @Override public void onTextChanged(CharSequence s, int st, int b2, int c) { filter(s.toString()); }
            @Override public void afterTextChanged(Editable s) { }
        });

        if (theme.landscape) {
            LinearLayout head = new LinearLayout(this);
            head.setOrientation(LinearLayout.HORIZONTAL);
            head.setGravity(Gravity.CENTER_VERTICAL);
            head.setPadding(dp(44), dp(10), dp(44), dp(6));
            head.addView(title, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
            head.addView(search, new LinearLayout.LayoutParams(dp(300), dp(44)));
            root.addView(head);

            HorizontalScrollView hs = new HorizontalScrollView(this);
            hs.setHorizontalScrollBarEnabled(false);
            grid = new GridLayout(this);
            grid.setOrientation(GridLayout.VERTICAL);
            int rows = Math.max(3, (H - dp(100)) / dp(62));
            grid.setRowCount(rows);
            grid.setPadding(dp(44), dp(4), dp(44), dp(4));
            hs.addView(grid);
            root.addView(hs, new LinearLayout.LayoutParams(-1, 0, 1f));
            rebuildGrid(rows);
        } else {
            LinearLayout head = new LinearLayout(this);
            head.setOrientation(LinearLayout.VERTICAL);
            head.setPadding(dp(16), dp(kind == 0 ? 34 : 26), dp(16), dp(8));
            title.setPadding(0, 0, 0, dp(10));
            head.addView(title);
            head.addView(search, new LinearLayout.LayoutParams(-1, dp(46)));
            root.addView(head);

            list = new ListView(this);
            list.setDivider(null);
            list.setVerticalScrollBarEnabled(false);
            if (theme.panel != 0) {
                android.graphics.drawable.GradientDrawable p = new android.graphics.drawable.GradientDrawable();
                p.setColor(theme.panel);
                p.setCornerRadius(dp(kind == 4 ? 8 : 0));
                list.setBackground(p);
            }
            adapter = new Adapter();
            list.setAdapter(adapter);
            list.setOnItemClickListener((p, v, pos, id) -> open(shown.get(pos)));
            list.setOnItemLongClickListener((p, v, pos, id) -> { info(shown.get(pos)); return true; });
            LinearLayout.LayoutParams llp = new LinearLayout.LayoutParams(-1, 0, 1f);
            if (theme.panel != 0) llp.setMargins(dp(10), dp(4), dp(10), dp(10));
            root.addView(list, llp);
        }
        // one small banner at the bottom of the Apps screen (never on the home screen)
        adView = new AdView(this);
        adView.setAdSize(AdSize.BANNER);
        adView.setAdUnitId(BuildConfig.BANNER_AD_UNIT_ID);
        LinearLayout.LayoutParams alp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        alp.gravity = Gravity.CENTER_HORIZONTAL;
        root.addView(adView, alp);

        root.setFitsSystemWindows(true);
        setContentView(root);
        setupAds();

        if (getIntent().getBooleanExtra("search", false)) {
            search.requestFocus();
            getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_STATE_VISIBLE);
        }
    }

    /** Asks for consent where the law requires it (EEA/UK), then loads the banner. */
    private void setupAds() {
        final ConsentInformation ci = UserMessagingPlatform.getConsentInformation(this);
        ci.requestConsentInfoUpdate(this, new ConsentRequestParameters.Builder().build(),
                () -> UserMessagingPlatform.loadAndShowConsentFormIfRequired(this, formError -> {
                    if (ci.canRequestAds()) startAds();
                }),
                error -> {
                    if (ci.canRequestAds()) startAds();
                });
        if (ci.canRequestAds()) startAds();
    }

    private void startAds() {
        if (adsStarted) return;
        adsStarted = true;
        MobileAds.initialize(this, status -> { });
        adView.loadAd(new AdRequest.Builder().build());
    }

    @Override
    protected void onPause() {
        if (adView != null) adView.pause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (adView != null) adView.resume();
    }

    @Override
    protected void onDestroy() {
        if (adView != null) adView.destroy();
        super.onDestroy();
    }

    @Override
    public void finish() {
        super.finish();
        overridePendingTransition(R.anim.enter_fade, R.anim.exit_fade);
    }

    private int dp(float v) {
        return Math.round(v * d);
    }

    private void open(Entry e) {
        try {
            startActivity(e.launch);
            overridePendingTransition(R.anim.enter_zoom, R.anim.exit_fade);
        } catch (RuntimeException ex) {
            android.widget.Toast.makeText(this, "This app cannot open right now", android.widget.Toast.LENGTH_SHORT).show();
        }
    }

    private void info(Entry e) {
        try {
            startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", e.pkg, null)));
        } catch (RuntimeException ex) {
            android.widget.Toast.makeText(this, "Cannot open app info", android.widget.Toast.LENGTH_SHORT).show();
        }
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
            e.color = theme.accents[Math.abs(e.pkg.hashCode()) % 7];
            if (e.launch != null) {
                e.launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                all.add(e);
            }
        }
        Collections.sort(all, (x, y) -> x.label.toLowerCase(Locale.ROOT).compareTo(y.label.toLowerCase(Locale.ROOT)));
    }

    private void filter(String q) {
        String s = q.trim().toLowerCase(Locale.ROOT);
        shown.clear();
        for (Entry e : all) {
            if (s.isEmpty() || e.label.toLowerCase(Locale.ROOT).contains(s)) shown.add(e);
        }
        animated.clear();
        if (adapter != null) {
            adapter.notifyDataSetChanged();
        } else if (grid != null) {
            rebuildGrid(grid.getRowCount());
        }
    }

    private View iconBox(Entry e, int sizeDp) {
        FrameLayout box = new FrameLayout(this);
        box.setBackground(ThemeManager.tile(theme, e.color, d));
        ImageView iv = new ImageView(this);
        iv.setImageDrawable(e.icon);
        int pad = dp(sizeDp * 0.16f);
        FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(-1, -1);
        lp.setMargins(pad, pad, pad, pad);
        box.addView(iv, lp);
        return box;
    }

    private void rebuildGrid(int rows) {
        grid.removeAllViews();
        int n = 0;
        for (final Entry e : shown) {
            LinearLayout cell = new LinearLayout(this);
            cell.setOrientation(LinearLayout.HORIZONTAL);
            cell.setGravity(Gravity.CENTER_VERTICAL);
            cell.setPadding(dp(4), dp(4), dp(4), dp(4));
            cell.addView(iconBox(e, 46), new LinearLayout.LayoutParams(dp(46), dp(46)));
            TextView t = new TextView(this);
            t.setText(e.label);
            t.setTextColor(theme.text);
            t.setTextSize(15);
            t.setSingleLine(true);
            t.setEllipsize(android.text.TextUtils.TruncateAt.END);
            t.setTypeface(ThemeManager.typeface(theme));
            t.setPadding(dp(10), 0, 0, 0);
            cell.addView(t, new LinearLayout.LayoutParams(dp(150), ViewGroup.LayoutParams.WRAP_CONTENT));
            cell.setOnClickListener(v -> open(e));
            cell.setOnLongClickListener(v -> { info(e); return true; });
            ThemeManager.press(cell, false);
            GridLayout.LayoutParams lp = new GridLayout.LayoutParams();
            lp.width = dp(210);
            lp.height = dp(56);
            lp.setMargins(dp(2), dp(3), dp(2), dp(3));
            grid.addView(cell, lp);
            ThemeManager.enter(cell, n / rows, kind);
            n++;
        }
    }

    private class Adapter extends BaseAdapter {
        @Override public int getCount() { return shown.size(); }
        @Override public Object getItem(int i) { return shown.get(i); }
        @Override public long getItemId(int i) { return i; }

        @Override
        public View getView(int pos, View convert, ViewGroup parent) {
            Entry e = shown.get(pos);
            LinearLayout row = new LinearLayout(AppsActivity.this);
            row.setGravity(Gravity.CENTER_VERTICAL);
            row.setPadding(dp(16), dp(6), dp(16), dp(6));
            row.addView(iconBox(e, 48), new LinearLayout.LayoutParams(dp(48), dp(48)));
            TextView label = new TextView(AppsActivity.this);
            label.setText(e.label);
            label.setTextColor(theme.listText);
            label.setTextSize(kind == 0 ? 22 : 18);
            label.setTypeface(ThemeManager.typeface(theme));
            label.setPadding(dp(16), 0, 0, 0);
            row.addView(label);
            if (animated.add(pos) && pos < 16) {
                row.setAlpha(0f);
                row.setTranslationY(dp(28));
                row.animate().alpha(1f).translationY(0f).setStartDelay(pos * 30L).setDuration(300)
                        .setInterpolator(new android.view.animation.DecelerateInterpolator()).start();
            }
            return row;
        }
    }
}
