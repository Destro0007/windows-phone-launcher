package com.destro.metrolauncher;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.provider.AlarmClock;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.DisplayMetrics;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.GridLayout;
import android.widget.HorizontalScrollView;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextClock;
import android.widget.TextView;
import android.widget.Toast;

/** Home screen. Every Windows-era style has its own layout, icons and animations. */
public class MainActivity extends Activity {

    private static final String[] LABEL = {"Phone", "Messages", "Camera", "Browser", "Settings",
            "Apps", "Style", "Search", "Clock"};

    private ThemeManager.T theme;
    private int kind;
    private float d;
    private int W, H; // screen size in the orientation this style uses
    private int idx = 0; // running index for staggered animations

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
        W = theme.landscape ? a : b;
        H = theme.landscape ? b : a;

        View root;
        switch (kind) {
            case 1: root = buildWin81(); break;
            case 2: root = buildWin10(); break;
            case 3: root = buildWin11(); break;
            case 4: root = buildDesktop(false); break;
            case 5: root = buildDesktop(true); break;
            default: root = buildMetro(); break;
        }
        root.setFitsSystemWindows(true);
        setContentView(root);
    }

    // ------------------------------------------------------------------ actions

    private void run(int id) {
        switch (id) {
            case 0: launch(new Intent(Intent.ACTION_DIAL)); break;
            case 1: launch(Intent.makeMainSelectorActivity(Intent.ACTION_MAIN, Intent.CATEGORY_APP_MESSAGING)); break;
            case 2: launch(new Intent(MediaStore.INTENT_ACTION_STILL_IMAGE_CAMERA)); break;
            case 3: launch(Intent.makeMainSelectorActivity(Intent.ACTION_MAIN, Intent.CATEGORY_APP_BROWSER)); break;
            case 4: launch(new Intent(Settings.ACTION_SETTINGS)); break;
            case 5: openApps(false); break;
            case 6: showThemeChooser(); break;
            case 7: openApps(true); break;
            case 8: launch(new Intent(AlarmClock.ACTION_SHOW_ALARMS)); break;
            default: break;
        }
    }

    private void openApps(boolean focusSearch) {
        Intent i = new Intent(this, AppsActivity.class);
        i.putExtra("search", focusSearch);
        startActivity(i);
        overridePendingTransition(ThemeManager.enterAnim(kind), R.anim.exit_fade);
    }

    private void launch(Intent intent) {
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            startActivity(intent);
            overridePendingTransition(R.anim.enter_zoom, R.anim.exit_fade);
        } catch (ActivityNotFoundException | SecurityException e) {
            Toast.makeText(this, "This tile cannot open right now", Toast.LENGTH_SHORT).show();
        }
    }

    private void showThemeChooser() {
        new AlertDialog.Builder(this)
                .setTitle("Choose your phone style")
                .setSingleChoiceItems(ThemeManager.NAMES, ThemeManager.get(this), (dlg, which) -> {
                    ThemeManager.set(this, which);
                    dlg.dismiss();
                    recreate();
                })
                .show();
    }

    @Override
    public void onBackPressed() {
        // A launcher is the root of the task: Back does nothing.
    }

    // ------------------------------------------------------------------ helpers

    private int dp(float v) {
        return Math.round(v * d);
    }

    private void attach(View v, final int id, boolean animate) {
        v.setContentDescription(LABEL[id]);
        v.setClickable(true);
        v.setOnClickListener(x -> run(id));
        ThemeManager.press(v, kind <= 2);
        if (animate) {
            ThemeManager.enter(v, idx++, kind);
        }
    }

    private GlyphView glyph(int id, int sizePx) {
        GlyphView g = new GlyphView(this, id, theme.glyphStyle, 0xFFFFFFFF, theme.accents[id]);
        g.setLayoutParams(new FrameLayout.LayoutParams(sizePx, sizePx, Gravity.CENTER));
        return g;
    }

    private TextView text(String s, float sp, int color) {
        TextView t = new TextView(this);
        t.setText(s);
        t.setTextSize(sp);
        t.setTextColor(color);
        t.setTypeface(ThemeManager.typeface(theme));
        return t;
    }

    private TextClock clockView(String f12, String f24, float sp, int color) {
        TextClock c = new TextClock(this);
        c.setFormat12Hour(f12);
        c.setFormat24Hour(f24);
        c.setTextSize(sp);
        c.setTextColor(color);
        c.setTypeface(ThemeManager.typeface(theme));
        return c;
    }

    /** A coloured tile with a glyph in the middle and an optional label bottom-left. */
    private FrameLayout makeTile(int id, int w, int h, boolean label) {
        FrameLayout f = new FrameLayout(this);
        f.setBackground(ThemeManager.tile(theme, theme.accents[id], d));
        int gs = Math.round(Math.min(w, h) * (label ? 0.42f : 0.5f));
        GlyphView g = glyph(id, gs);
        if (label) {
            ((FrameLayout.LayoutParams) g.getLayoutParams()).gravity = Gravity.CENTER_HORIZONTAL | Gravity.TOP;
            ((FrameLayout.LayoutParams) g.getLayoutParams()).topMargin = Math.round(h * 0.16f);
        }
        f.addView(g);
        if (label) {
            TextView t = text(LABEL[id], w > dp(120) ? 15 : 12, Color.WHITE);
            FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(
                    ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT,
                    Gravity.BOTTOM | Gravity.START);
            lp.setMargins(dp(8), 0, dp(6), dp(6));
            f.addView(t, lp);
        }
        attach(f, id, true);
        return f;
    }

    /** Places a tile in a grid; cols/rows are spans measured in units of `unit` pixels. */
    private void addAuto(GridLayout g, int unit, int gap, int id, int cols, int rows, boolean label) {
        int w = unit * cols + gap * 2 * (cols - 1);
        int h = unit * rows + gap * 2 * (rows - 1);
        View t = makeTile(id, w, h, label);
        GridLayout.LayoutParams lp = new GridLayout.LayoutParams(
                GridLayout.spec(GridLayout.UNDEFINED, rows), GridLayout.spec(GridLayout.UNDEFINED, cols));
        lp.width = w;
        lp.height = h;
        lp.setMargins(gap, gap, gap, gap);
        g.addView(t, lp);
    }

    private void addAt(GridLayout g, int unit, int gap, View t, int r, int c, int rows, int cols) {
        int w = unit * cols + gap * 2 * (cols - 1);
        int h = unit * rows + gap * 2 * (rows - 1);
        GridLayout.LayoutParams lp = new GridLayout.LayoutParams(
                GridLayout.spec(r, rows), GridLayout.spec(c, cols));
        lp.width = w;
        lp.height = h;
        lp.setMargins(gap, gap, gap, gap);
        g.addView(t, lp);
    }

    private View heading(String s) {
        TextView t = text(s, 15, theme.sub);
        t.setPadding(dp(6), dp(14), 0, dp(4));
        return t;
    }

    // ------------------------------------------------------------------ Windows Phone (Metro)

    private View buildMetro() {
        ScrollView sv = new ScrollView(this);
        sv.setBackground(ThemeManager.background(theme));
        sv.setVerticalScrollBarEnabled(false);
        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);
        col.setPadding(dp(10), dp(32), dp(10), dp(24));
        sv.addView(col);

        TextClock clock = clockView("h:mm", "HH:mm", 60, theme.text);
        clock.setOnLongClickListener(v -> { showThemeChooser(); return true; });
        col.addView(clock);
        TextClock date = clockView("EEEE, MMMM d", "EEEE, MMMM d", 17, theme.sub);
        date.setPadding(dp(4), 0, 0, dp(14));
        col.addView(date);

        int gap = dp(3);
        GridLayout g = new GridLayout(this);
        g.setColumnCount(4);
        col.addView(g);
        int unit = (W - dp(20) - gap * 8) / 4;
        int[][] spec = {{0, 2, 2}, {1, 2, 2}, {2, 4, 2}, {3, 1, 1}, {4, 1, 1}, {5, 1, 1}, {6, 1, 1}, {7, 2, 1}, {8, 2, 1}};
        for (int[] s : spec) {
            addAuto(g, unit, gap, s[0], s[1], s[2], s[1] * s[2] >= 2);
        }
        return sv;
    }

    // ------------------------------------------------------------------ Windows 8.1 (landscape start screen)

    private View buildWin81() {
        FrameLayout root = new FrameLayout(this);
        root.setBackground(ThemeManager.background(theme));

        HorizontalScrollView hs = new HorizontalScrollView(this);
        hs.setHorizontalScrollBarEnabled(false);
        hs.setOverScrollMode(View.OVER_SCROLL_NEVER);
        root.addView(hs, new FrameLayout.LayoutParams(-1, -1));

        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.setPadding(dp(44), dp(8), dp(44), dp(8));
        hs.addView(row);

        int gap = dp(3);
        int avail = H - dp(8 + 8) - dp(64) - dp(46);
        int unit = Math.max(dp(56), Math.min(dp(112), (avail - gap * 6) / 3));

        // group 1
        LinearLayout g1 = new LinearLayout(this);
        g1.setOrientation(LinearLayout.VERTICAL);
        TextView start = text("Start", 36, theme.text);
        start.setPadding(dp(3), dp(10), 0, dp(10));
        g1.addView(start);
        GridLayout a = new GridLayout(this);
        a.setColumnCount(4);
        a.setRowCount(3);
        g1.addView(a);
        addAt(a, unit, gap, makeTile(0, unit * 2, unit * 2, true), 0, 0, 2, 2);
        addAt(a, unit, gap, makeTile(1, unit * 2, unit, true), 0, 2, 1, 2);
        addAt(a, unit, gap, makeTile(2, unit, unit, false), 1, 2, 1, 1);
        addAt(a, unit, gap, makeTile(3, unit, unit, false), 1, 3, 1, 1);
        addAt(a, unit, gap, makeTile(4, unit * 2, unit, true), 2, 0, 1, 2);
        addAt(a, unit, gap, makeTile(5, unit, unit, false), 2, 2, 1, 1);
        addAt(a, unit, gap, makeTile(7, unit, unit, false), 2, 3, 1, 1);
        row.addView(g1);

        // group 2
        LinearLayout g2 = new LinearLayout(this);
        g2.setOrientation(LinearLayout.VERTICAL);
        g2.setPadding(dp(40), 0, 0, 0);
        TextView tools = text("Today", 36, theme.text);
        tools.setPadding(dp(3), dp(10), 0, dp(10));
        g2.addView(tools);
        GridLayout b = new GridLayout(this);
        b.setColumnCount(4);
        b.setRowCount(3);
        g2.addView(b);

        FrameLayout dateTile = new FrameLayout(this);
        dateTile.setBackground(ThemeManager.tile(theme, theme.accents[8], d));
        LinearLayout dcol = new LinearLayout(this);
        dcol.setOrientation(LinearLayout.VERTICAL);
        dcol.setGravity(Gravity.CENTER);
        dcol.addView(clockView("d", "d", 64, Color.WHITE));
        dcol.addView(clockView("EEEE", "EEEE", 16, 0xFFEEDDFF));
        dateTile.addView(dcol, new FrameLayout.LayoutParams(-1, -1));
        attach(dateTile, 8, true);
        addAt(b, unit, gap, dateTile, 0, 0, 2, 2);

        FrameLayout clockTile = new FrameLayout(this);
        clockTile.setBackground(ThemeManager.tile(theme, theme.accents[1], d));
        LinearLayout ccol = new LinearLayout(this);
        ccol.setOrientation(LinearLayout.VERTICAL);
        ccol.setGravity(Gravity.CENTER);
        ccol.addView(clockView("h:mm", "HH:mm", 44, Color.WHITE));
        ccol.addView(clockView("a", "'24h'", 14, 0xFFDDF5DD));
        clockTile.addView(ccol, new FrameLayout.LayoutParams(-1, -1));
        attach(clockTile, 8, true);
        addAt(b, unit, gap, clockTile, 0, 2, 1, 2);

        addAt(b, unit, gap, makeTile(6, unit * 2, unit, true), 1, 2, 1, 2);
        addAt(b, unit, gap, makeTile(7, unit * 2, unit, true), 2, 2, 1, 2);
        row.addView(g2);

        // "all apps" down arrow, bottom-left, like the real start screen
        TextView arrow = text("↓", 22, Color.WHITE);
        arrow.setGravity(Gravity.CENTER);
        GradientDrawable circle = new GradientDrawable();
        circle.setShape(GradientDrawable.OVAL);
        circle.setStroke(dp(2), Color.WHITE);
        circle.setColor(0x22FFFFFF);
        arrow.setBackground(circle);
        arrow.setContentDescription("Apps");
        arrow.setOnClickListener(v -> openApps(false));
        ThemeManager.press(arrow, false);
        FrameLayout.LayoutParams alp = new FrameLayout.LayoutParams(dp(38), dp(38), Gravity.BOTTOM | Gravity.START);
        alp.setMargins(dp(46), 0, 0, dp(10));
        root.addView(arrow, alp);

        // search glyph, top-right
        GlyphView sg = new GlyphView(this, GlyphView.SEARCH, GlyphView.OUTLINE, Color.WHITE, 0);
        sg.setContentDescription("Search");
        sg.setOnClickListener(v -> openApps(true));
        FrameLayout.LayoutParams slp = new FrameLayout.LayoutParams(dp(30), dp(30), Gravity.TOP | Gravity.END);
        slp.setMargins(0, dp(18), dp(24), 0);
        root.addView(sg, slp);
        return root;
    }

    // ------------------------------------------------------------------ Windows 10

    private View buildWin10() {
        FrameLayout root = new FrameLayout(this);
        root.setBackground(ThemeManager.background(theme));

        ScrollView sv = new ScrollView(this);
        sv.setVerticalScrollBarEnabled(false);
        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);
        col.setPadding(dp(10), dp(30), dp(10), dp(86));
        sv.addView(col);
        root.addView(sv, new FrameLayout.LayoutParams(-1, -1));

        LinearLayout top = new LinearLayout(this);
        top.setOrientation(LinearLayout.HORIZONTAL);
        top.setGravity(Gravity.BOTTOM);
        top.addView(clockView("h:mm", "HH:mm", 40, theme.text));
        TextClock dt = clockView("  EEE, MMM d", "  EEE, MMM d", 15, theme.sub);
        dt.setPadding(0, 0, 0, dp(8));
        top.addView(dt);
        col.addView(top);

        int gap = dp(3);
        int unit = (W - dp(20) - gap * 12) / 6;
        col.addView(heading("Life at a glance"));
        GridLayout a = new GridLayout(this);
        a.setColumnCount(6);
        col.addView(a);
        int[][] sa = {{0, 2, 2}, {1, 2, 2}, {2, 2, 2}, {3, 4, 2}, {4, 2, 2}};
        for (int[] s : sa) addAuto(a, unit, gap, s[0], s[1], s[2], true);

        col.addView(heading("Play and explore"));
        GridLayout b = new GridLayout(this);
        b.setColumnCount(6);
        col.addView(b);
        int[][] sb = {{5, 2, 2}, {6, 2, 2}, {7, 2, 2}, {8, 6, 1}};
        for (int[] s : sb) addAuto(b, unit, gap, s[0], s[1], s[2], true);

        // bottom bar
        LinearLayout bar = new LinearLayout(this);
        bar.setOrientation(LinearLayout.HORIZONTAL);
        bar.setGravity(Gravity.CENTER);
        bar.setBackgroundColor(0xE6081522);
        String[] names = {"Search", "All apps", "Style"};
        int[] ids = {7, 5, 6};
        for (int i = 0; i < 3; i++) {
            final int id = ids[i];
            LinearLayout item = new LinearLayout(this);
            item.setOrientation(LinearLayout.VERTICAL);
            item.setGravity(Gravity.CENTER);
            item.setContentDescription(LABEL[id]);
            FrameLayout gf = new FrameLayout(this);
            GlyphView g = new GlyphView(this, id, GlyphView.FLUENT_REGULAR, Color.WHITE, 0);
            g.setLayoutParams(new FrameLayout.LayoutParams(dp(26), dp(26), Gravity.CENTER));
            gf.addView(g);
            item.addView(gf, new LinearLayout.LayoutParams(dp(30), dp(30)));
            TextView nl = text(names[i], 10, theme.sub);
            nl.setGravity(Gravity.CENTER);
            item.addView(nl, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT));
            item.setOnClickListener(x -> run(id));
            ThemeManager.press(item, false);
            bar.addView(item, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.MATCH_PARENT, 1f));
        }
        root.addView(bar, new FrameLayout.LayoutParams(-1, dp(58), Gravity.BOTTOM));
        return root;
    }

    // ------------------------------------------------------------------ Windows 11

    private View buildWin11() {
        FrameLayout root = new FrameLayout(this);
        root.setBackground(ThemeManager.background(theme));

        ScrollView sv = new ScrollView(this);
        sv.setVerticalScrollBarEnabled(false);
        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);
        col.setPadding(dp(18), dp(34), dp(18), dp(110));
        sv.addView(col);
        root.addView(sv, new FrameLayout.LayoutParams(-1, -1));

        col.addView(clockView("h:mm", "HH:mm", 44, theme.text));
        TextClock dt = clockView("EEEE, MMMM d", "EEEE, MMMM d", 15, theme.sub);
        dt.setPadding(dp(2), 0, 0, dp(16));
        col.addView(dt);

        // search pill
        LinearLayout pill = new LinearLayout(this);
        pill.setOrientation(LinearLayout.HORIZONTAL);
        pill.setGravity(Gravity.CENTER_VERTICAL);
        pill.setPadding(dp(16), 0, dp(16), 0);
        pill.setBackground(ThemeManager.searchField(theme, d));
        pill.setContentDescription("Search");
        GlyphView sg = new GlyphView(this, GlyphView.SEARCH, GlyphView.FLUENT_REGULAR, 0xFF555555, 0);
        pill.addView(sg, new LinearLayout.LayoutParams(dp(20), dp(20)));
        TextView hint = text("  Search for apps and settings", 15, 0xFF666666);
        pill.addView(hint);
        pill.setOnClickListener(v -> openApps(true));
        ThemeManager.press(pill, false);
        col.addView(pill, new LinearLayout.LayoutParams(-1, dp(48)));
        ThemeManager.enter(pill, idx++, kind);

        // pinned header
        LinearLayout ph = new LinearLayout(this);
        ph.setOrientation(LinearLayout.HORIZONTAL);
        ph.setGravity(Gravity.CENTER_VERTICAL);
        ph.setPadding(dp(4), dp(22), dp(4), dp(10));
        TextView pinned = text("Pinned", 16, theme.text);
        pinned.setTypeface(Typeface.create("sans-serif-medium", Typeface.BOLD));
        ph.addView(pinned, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
        TextView all = text("All apps  ›", 13, 0xFF1B1B1B);
        all.setPadding(dp(12), dp(6), dp(12), dp(6));
        GradientDrawable allBg = new GradientDrawable();
        allBg.setColor(0xCCFFFFFF);
        allBg.setCornerRadius(dp(6));
        all.setBackground(allBg);
        all.setContentDescription("Apps");
        all.setOnClickListener(v -> openApps(false));
        ph.addView(all);
        col.addView(ph);

        // pinned icons grid
        GridLayout g = new GridLayout(this);
        g.setColumnCount(4);
        col.addView(g);
        int cell = (W - dp(36)) / 4;
        int[] pin = {0, 1, 2, 3, 4, 5, 6, 8};
        for (int id : pin) {
            View icon = desktopIcon(id, dp(54), theme.text, false);
            GridLayout.LayoutParams lp = new GridLayout.LayoutParams();
            lp.width = cell;
            lp.height = ViewGroup.LayoutParams.WRAP_CONTENT;
            lp.setMargins(0, 0, 0, dp(14));
            g.addView(icon, lp);
        }

        // dock
        LinearLayout dock = new LinearLayout(this);
        dock.setOrientation(LinearLayout.HORIZONTAL);
        dock.setGravity(Gravity.CENTER);
        dock.setPadding(dp(14), dp(8), dp(14), dp(8));
        GradientDrawable dbg = new GradientDrawable();
        dbg.setColor(0xE6FFFFFF);
        dbg.setCornerRadius(dp(26));
        dbg.setStroke(dp(1), 0x22000000);
        dock.setBackground(dbg);
        int[] dockIds = {5, 7, 0, 3, 2};
        for (int id : dockIds) {
            FrameLayout f = new FrameLayout(this);
            f.setBackground(ThemeManager.tile(theme, theme.accents[id], d));
            f.addView(glyph(id, dp(24)));
            attach(f, id, false);
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(44), dp(44));
            lp.setMargins(dp(5), 0, dp(5), 0);
            dock.addView(f, lp);
        }
        FrameLayout.LayoutParams dlp = new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT,
                Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL);
        dlp.bottomMargin = dp(18);
        root.addView(dock, dlp);
        ThemeManager.enter(dock, 6, kind);
        return root;
    }

    // ------------------------------------------------------------------ Windows 7 / XP desktop

    private View desktopIcon(int id, int iconPx, int labelColor, boolean shadowLabel) {
        LinearLayout c = new LinearLayout(this);
        c.setOrientation(LinearLayout.VERTICAL);
        c.setGravity(Gravity.CENTER_HORIZONTAL);
        c.setPadding(dp(2), dp(4), dp(2), dp(4));
        FrameLayout box = new FrameLayout(this);
        box.setBackground(ThemeManager.tile(theme, theme.accents[id], d));
        box.addView(glyph(id, Math.round(iconPx * 0.58f)));
        c.addView(box, new LinearLayout.LayoutParams(iconPx, iconPx));
        TextView t = text(LABEL[id], 12, labelColor);
        t.setGravity(Gravity.CENTER);
        t.setPadding(0, dp(5), 0, 0);
        if (shadowLabel) t.setShadowLayer(4f, 1f, 1f, 0xCC000000);
        c.addView(t);
        attach(c, id, true);
        return c;
    }

    private View buildDesktop(boolean xp) {
        FrameLayout root = new FrameLayout(this);
        root.setBackground(ThemeManager.background(theme));

        ScrollView sv = new ScrollView(this);
        sv.setVerticalScrollBarEnabled(false);
        GridLayout g = new GridLayout(this);
        g.setColumnCount(4);
        g.setPadding(dp(8), dp(34), dp(8), dp(70));
        sv.addView(g);
        root.addView(sv, new FrameLayout.LayoutParams(-1, -1));
        int cell = (W - dp(16)) / 4;
        for (int id : new int[]{0, 1, 2, 3, 4, 5, 7, 6}) {
            View icon = desktopIcon(id, dp(xp ? 50 : 54), Color.WHITE, true);
            GridLayout.LayoutParams lp = new GridLayout.LayoutParams();
            lp.width = cell;
            lp.height = ViewGroup.LayoutParams.WRAP_CONTENT;
            lp.setMargins(0, 0, 0, dp(10));
            g.addView(icon, lp);
        }

        // taskbar
        LinearLayout bar = new LinearLayout(this);
        bar.setOrientation(LinearLayout.HORIZONTAL);
        bar.setGravity(Gravity.CENTER_VERTICAL);
        GradientDrawable bbg = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM,
                xp ? new int[]{0xFF3C8CF2, 0xFF245EDC, 0xFF1E52C0}
                   : new int[]{0xDD4C7DB5, 0xDD1B3F6B, 0xEE0F2646});
        bar.setBackground(bbg);
        int barH = dp(xp ? 44 : 52);

        if (xp) {
            LinearLayout start = new LinearLayout(this);
            start.setOrientation(LinearLayout.HORIZONTAL);
            start.setGravity(Gravity.CENTER);
            start.setPadding(dp(14), 0, dp(22), 0);
            GradientDrawable sbg = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM,
                    new int[]{0xFF6CC76C, 0xFF3C9B3C, 0xFF2A7A2A});
            sbg.setCornerRadii(new float[]{0, 0, dp(18), dp(18), dp(18), dp(18), 0, 0});
            start.setBackground(sbg);
            start.addView(new GlyphView(this, GlyphView.APPS, GlyphView.FILL_SHADOW, Color.WHITE, 0),
                    new LinearLayout.LayoutParams(dp(22), dp(22)));
            TextView st = text(" start", 21, Color.WHITE);
            st.setTypeface(Typeface.create("sans-serif", Typeface.BOLD_ITALIC));
            st.setShadowLayer(3f, 1f, 1f, 0xAA000000);
            start.addView(st);
            start.setContentDescription("Apps");
            start.setOnClickListener(v -> openApps(false));
            ThemeManager.press(start, false);
            bar.addView(start, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.MATCH_PARENT));
        } else {
            FrameLayout orb = new FrameLayout(this);
            GradientDrawable obg = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM,
                    new int[]{0xFF9AD8FF, 0xFF2478D0, 0xFF0B4A99});
            obg.setShape(GradientDrawable.OVAL);
            obg.setStroke(dp(2), 0xCCFFFFFF);
            orb.setBackground(obg);
            orb.addView(new GlyphView(this, GlyphView.APPS, GlyphView.FILL_SHADOW, Color.WHITE, 0),
                    new FrameLayout.LayoutParams(dp(26), dp(26), Gravity.CENTER));
            orb.setContentDescription("Apps");
            orb.setOnClickListener(v -> openApps(false));
            ThemeManager.press(orb, false);
            LinearLayout.LayoutParams olp = new LinearLayout.LayoutParams(dp(46), dp(46));
            olp.setMargins(dp(8), 0, dp(10), 0);
            bar.addView(orb, olp);
        }
        for (int id : new int[]{3, 2, 0}) {
            FrameLayout f = new FrameLayout(this);
            f.setBackground(ThemeManager.tile(theme, theme.accents[id], d));
            f.addView(glyph(id, dp(18)));
            attach(f, id, false);
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(32), dp(32));
            lp.setMargins(dp(5), 0, dp(5), 0);
            bar.addView(f, lp);
        }
        View spacer = new View(this);
        bar.addView(spacer, new LinearLayout.LayoutParams(0, 1, 1f));

        LinearLayout tray = new LinearLayout(this);
        tray.setOrientation(LinearLayout.VERTICAL);
        tray.setGravity(Gravity.CENTER);
        tray.setPadding(dp(12), 0, dp(12), 0);
        if (xp) {
            tray.setBackgroundColor(0xFF1290E8);
        }
        tray.addView(clockView("h:mm a", "HH:mm", xp ? 13 : 12, Color.WHITE));
        if (!xp) tray.addView(clockView("d/M/yyyy", "d/M/yyyy", 10, 0xFFDDEEFF));
        bar.addView(tray, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.MATCH_PARENT));

        root.addView(bar, new FrameLayout.LayoutParams(-1, barH, Gravity.BOTTOM));
        return root;
    }
}
