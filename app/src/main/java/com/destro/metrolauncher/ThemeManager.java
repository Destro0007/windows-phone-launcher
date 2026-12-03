package com.destro.metrolauncher;

import android.content.Context;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.Drawable;
import android.graphics.drawable.GradientDrawable;
import android.view.MotionEvent;
import android.view.View;
import android.view.animation.DecelerateInterpolator;
import android.view.animation.OvershootInterpolator;

/** Six original UI styles inspired by different Windows eras (no Microsoft artwork used). */
final class ThemeManager {

    static final String[] NAMES = {
            "Windows Phone (Metro)", "Windows 8.1 (landscape)", "Windows 10", "Windows 11",
            "Windows 7 (Aero)", "Windows XP (Luna)"
    };

    static final class T {
        int kind;
        int bgTop, bgBottom, text, sub;
        int listText, panel, searchBg, searchText;
        int glyphStyle;
        boolean landscape;
        String font;
        int[] accents; // 0 Phone 1 Messages 2 Camera 3 Browser 4 Settings 5 Apps 6 Style 7 Search 8 Clock
    }

    static int get(Context c) {
        int v = c.getSharedPreferences("launcher", Context.MODE_PRIVATE).getInt("theme", 0);
        return (v < 0 || v >= NAMES.length) ? 0 : v;
    }

    static void set(Context c, int i) {
        c.getSharedPreferences("launcher", Context.MODE_PRIVATE).edit().putInt("theme", i).apply();
    }

    static T of(int i) {
        T t = new T();
        t.kind = i;
        switch (i) {
            case 1: // Windows 8.1: landscape start screen
                t.bgTop = 0xFF2A1A66; t.bgBottom = 0xFF1B1550;
                t.text = Color.WHITE; t.sub = 0xFFC9C2EE; t.listText = Color.WHITE; t.panel = 0;
                t.searchBg = 0x33FFFFFF; t.searchText = Color.WHITE;
                t.glyphStyle = GlyphView.OUTLINE; t.landscape = true; t.font = "sans-serif-light";
                t.accents = new int[]{0xFF2D89EF, 0xFF00A300, 0xFFDA532C, 0xFF2B5797, 0xFF603CBA,
                        0xFF00ABA9, 0xFFFF0097, 0xFFB91D47, 0xFF9F00A7};
                break;
            case 2: // Windows 10: dark, one accent colour, translucent tiles
                t.bgTop = 0xFF0A1B2E; t.bgBottom = 0xFF11395C;
                t.text = Color.WHITE; t.sub = 0xFFB8C7D9; t.listText = Color.WHITE; t.panel = 0;
                t.searchBg = 0x33FFFFFF; t.searchText = Color.WHITE;
                t.glyphStyle = GlyphView.FLUENT_REGULAR; t.font = "sans-serif";
                t.accents = new int[]{0xFF0078D7, 0xFF0078D7, 0xFF0078D7, 0xFF0078D7, 0xFF0078D7,
                        0xFF0078D7, 0xFF0078D7, 0xFF0078D7, 0xFF0078D7};
                break;
            case 3: // Windows 11: light, rounded, filled icons, dock
                t.bgTop = 0xFFF4F7FC; t.bgBottom = 0xFFD6E3F7;
                t.text = 0xFF1B1B1B; t.sub = 0xFF5A5A5A; t.listText = 0xFF1B1B1B; t.panel = 0;
                t.searchBg = 0xEEFFFFFF; t.searchText = 0xFF1B1B1B;
                t.glyphStyle = GlyphView.FLUENT_FILLED; t.font = "sans-serif-medium";
                t.accents = new int[]{0xFF1E88E5, 0xFF43A047, 0xFFE53935, 0xFF00ACC1, 0xFF5E6AD2,
                        0xFF3949AB, 0xFFD81B60, 0xFF6D4C41, 0xFFF4A300};
                break;
            case 4: // Windows 7: Aero glass desktop + taskbar
                t.bgTop = 0xFF0F3A6E; t.bgBottom = 0xFF7EC3EE;
                t.text = Color.WHITE; t.sub = 0xFFE3F1FB; t.listText = 0xFF14263D; t.panel = 0xEEF2F8FF;
                t.searchBg = 0xFFFFFFFF; t.searchText = 0xFF14263D;
                t.glyphStyle = GlyphView.FILL_SHADOW; t.font = "sans-serif";
                t.accents = new int[]{0xFF2E8BD8, 0xFF4CAF50, 0xFFE67E22, 0xFF3F7FD6, 0xFF6C7A89,
                        0xFF2C8C99, 0xFFC0397B, 0xFF5B8DB8, 0xFFB7791F};
                break;
            case 5: // Windows XP: Bliss desktop, green start button, blue taskbar
                t.bgTop = 0xFF4A86E8; t.bgBottom = 0xFF58B03C;
                t.text = Color.WHITE; t.sub = 0xFFEAF3FF; t.listText = 0xFF1A1A1A; t.panel = 0xFFFFFFFF;
                t.searchBg = 0xFFFFFFFF; t.searchText = 0xFF1A1A1A;
                t.glyphStyle = GlyphView.FILL_SHADOW; t.font = "sans-serif-condensed";
                t.accents = new int[]{0xFF2F6FD6, 0xFF3C9B3C, 0xFFD9822B, 0xFF1F8FE0, 0xFF7A7F87,
                        0xFF2F8F8F, 0xFFB5459A, 0xFF4A74B5, 0xFFC99A1B};
                break;
            default: // Windows Phone: black, flat colour
                t.bgTop = Color.BLACK; t.bgBottom = Color.BLACK;
                t.text = Color.WHITE; t.sub = 0xFFBBBBBB; t.listText = Color.WHITE; t.panel = 0;
                t.searchBg = 0xFFFFFFFF; t.searchText = 0xFF000000;
                t.glyphStyle = GlyphView.OUTLINE; t.font = "sans-serif-light";
                t.accents = new int[]{0xFF1BA1E2, 0xFF60A917, 0xFFFA6800, 0xFFF0A30A, 0xFF8C4FD8,
                        0xFF00ABA9, 0xFFD80073, 0xFF647687, 0xFFAA00FF};
                break;
        }
        return t;
    }

    static Drawable background(T t) {
        return new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[]{t.bgTop, t.bgBottom});
    }

    static Typeface typeface(T t) {
        return Typeface.create(t.font, Typeface.NORMAL);
    }

    /** Big live-tile background (flat, translucent, rounded, glossy or bevelled depending on the style). */
    static Drawable tile(T t, int color, float d) {
        GradientDrawable g = new GradientDrawable();
        switch (t.kind) {
            case 2:
                g.setColor((color & 0x00FFFFFF) | 0xCC000000);
                g.setStroke(Math.round(d), 0x55FFFFFF);
                break;
            case 3:
                g.setOrientation(GradientDrawable.Orientation.TOP_BOTTOM);
                g.setColors(new int[]{mix(color, Color.WHITE, 0.25f), color});
                g.setCornerRadius(18 * d);
                break;
            case 4:
                g.setOrientation(GradientDrawable.Orientation.TOP_BOTTOM);
                g.setColors(new int[]{mix(color, Color.WHITE, 0.5f), color, mix(color, Color.BLACK, 0.3f)});
                g.setCornerRadius(8 * d);
                g.setStroke(Math.round(1.5f * d), 0xAAFFFFFF);
                break;
            case 5:
                g.setOrientation(GradientDrawable.Orientation.TOP_BOTTOM);
                g.setColors(new int[]{mix(color, Color.WHITE, 0.32f), color, mix(color, Color.BLACK, 0.18f)});
                g.setCornerRadius(12 * d);
                g.setStroke(Math.round(2 * d), 0xDDFFFFFF);
                break;
            default:
                g.setColor(color);
                break;
        }
        return g;
    }

    static int mix(int a, int b, float f) {
        return Color.rgb(
                Math.round(Color.red(a) + (Color.red(b) - Color.red(a)) * f),
                Math.round(Color.green(a) + (Color.green(b) - Color.green(a)) * f),
                Math.round(Color.blue(a) + (Color.blue(b) - Color.blue(a)) * f));
    }

    /** Rounded search/input field background for the current style. */
    static Drawable searchField(T t, float d) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(t.searchBg);
        switch (t.kind) {
            case 3: g.setCornerRadius(24 * d); g.setStroke(Math.round(d), 0x22000000); break;
            case 4: g.setCornerRadius(4 * d); g.setStroke(Math.round(d), 0xFF8FB4D9); break;
            case 5: g.setCornerRadius(3 * d); g.setStroke(Math.round(2 * d), 0xFF2A57B0); break;
            case 2: g.setStroke(Math.round(2 * d), 0x99FFFFFF); break;
            case 1: g.setStroke(Math.round(2 * d), 0x66FFFFFF); break;
            default: break;
        }
        return g;
    }

    /** Resource id of the screen-to-screen transition for the current style. */
    static int enterAnim(int kind) {
        switch (kind) {
            case 0: return R.anim.enter_slide_up;
            case 1: return R.anim.enter_slide_right;
            case 3: return R.anim.enter_zoom;
            default: return R.anim.enter_fade;
        }
    }

    /** Staggered entrance animation, different for every style. */
    static void enter(View v, int index, int kind) {
        float d = v.getResources().getDisplayMetrics().density;
        long delay = Math.min(index, 14) * 45L;
        v.setCameraDistance(9000f * d);
        v.setAlpha(0f);
        switch (kind) {
            case 0: // Windows Phone: tiles flip in (turnstile)
                v.setRotationX(-80f);
                v.animate().rotationX(0f).alpha(1f).setStartDelay(delay).setDuration(420)
                        .setInterpolator(new DecelerateInterpolator(1.8f)).start();
                break;
            case 1: // Windows 8.1: tiles swivel in from the right
                v.setRotationY(70f);
                v.setTranslationX(60f * d);
                v.animate().rotationY(0f).translationX(0f).alpha(1f).setStartDelay(delay).setDuration(450)
                        .setInterpolator(new DecelerateInterpolator(2f)).start();
                break;
            case 2: // Windows 10: gentle scale + fade
                v.setScaleX(0.88f); v.setScaleY(0.88f);
                v.animate().scaleX(1f).scaleY(1f).alpha(1f).setStartDelay(delay).setDuration(320)
                        .setInterpolator(new DecelerateInterpolator()).start();
                break;
            case 3: // Windows 11: pop with a soft overshoot
                v.setScaleX(0.7f); v.setScaleY(0.7f); v.setTranslationY(24f * d);
                v.animate().scaleX(1f).scaleY(1f).translationY(0f).alpha(1f).setStartDelay(delay).setDuration(380)
                        .setInterpolator(new OvershootInterpolator(1.2f)).start();
                break;
            default: // Windows 7 / XP: fade up
                v.setTranslationY(18f * d);
                v.animate().translationY(0f).alpha(1f).setStartDelay(delay).setDuration(300)
                        .setInterpolator(new DecelerateInterpolator()).start();
                break;
        }
    }

    /** Press feedback: 3D tilt towards the finger on Metro-style tiles, a squash on the others. */
    static void press(View v, final boolean tilt) {
        v.setCameraDistance(9000f * v.getResources().getDisplayMetrics().density);
        v.setOnTouchListener((view, e) -> {
            switch (e.getActionMasked()) {
                case MotionEvent.ACTION_DOWN:
                case MotionEvent.ACTION_MOVE:
                    if (tilt && view.getWidth() > 0 && view.getHeight() > 0) {
                        float nx = (e.getX() / view.getWidth() - 0.5f) * 2f;
                        float ny = (e.getY() / view.getHeight() - 0.5f) * 2f;
                        nx = Math.max(-1f, Math.min(1f, nx));
                        ny = Math.max(-1f, Math.min(1f, ny));
                        view.animate().rotationY(nx * 11f).rotationX(-ny * 11f).scaleX(0.96f).scaleY(0.96f)
                                .setStartDelay(0).setDuration(90).start();
                    } else {
                        view.animate().scaleX(0.93f).scaleY(0.93f).setStartDelay(0).setDuration(90).start();
                    }
                    break;
                case MotionEvent.ACTION_UP:
                case MotionEvent.ACTION_CANCEL:
                    view.animate().rotationX(0f).rotationY(0f).scaleX(1f).scaleY(1f).setStartDelay(0)
                            .setDuration(220).setInterpolator(new OvershootInterpolator(2f)).start();
                    break;
                default:
                    break;
            }
            return false;
        });
    }
}
