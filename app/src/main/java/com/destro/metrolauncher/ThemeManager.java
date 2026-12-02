package com.destro.metrolauncher;

import android.content.Context;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.Drawable;
import android.graphics.drawable.GradientDrawable;

/** Five original UI styles inspired by different Windows eras (no Microsoft artwork used). */
final class ThemeManager {

    static final String[] NAMES = {
            "Metro (Windows Phone)", "Windows 10", "Windows 11", "Windows 7 (Aero)", "Windows XP (Luna)"
    };

    static final class T {
        int bgTop, bgBottom, text, sub, kind;
        String font;
    }

    static int get(Context c) {
        return c.getSharedPreferences("launcher", Context.MODE_PRIVATE).getInt("theme", 0);
    }

    static void set(Context c, int i) {
        c.getSharedPreferences("launcher", Context.MODE_PRIVATE).edit().putInt("theme", i).apply();
    }

    static T of(int i) {
        T t = new T();
        t.kind = i;
        switch (i) {
            case 1: // Windows 10: dark blue, flat translucent tiles
                t.bgTop = 0xFF0B1E33; t.bgBottom = 0xFF123A5E;
                t.text = Color.WHITE; t.sub = 0xFFB8C7D9; t.font = "sans-serif";
                break;
            case 2: // Windows 11: light, rounded tiles
                t.bgTop = 0xFFF3F6FB; t.bgBottom = 0xFFD9E4F5;
                t.text = 0xFF1B1B1B; t.sub = 0xFF555555; t.font = "sans-serif-medium";
                break;
            case 3: // Windows 7: Aero glass
                t.bgTop = 0xFF14487F; t.bgBottom = 0xFF7DBFE8;
                t.text = Color.WHITE; t.sub = 0xFFE3F1FB; t.font = "sans-serif";
                break;
            case 4: // Windows XP: sky and grass
                t.bgTop = 0xFF4A86E8; t.bgBottom = 0xFF58B03C;
                t.text = Color.WHITE; t.sub = 0xFFEAF3FF; t.font = "sans-serif-condensed";
                break;
            default: // Metro: pure black, flat colour
                t.bgTop = Color.BLACK; t.bgBottom = Color.BLACK;
                t.text = Color.WHITE; t.sub = 0xFFBBBBBB; t.font = "sans-serif-light";
                break;
        }
        return t;
    }

    static Drawable background(T t) {
        return new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM,
                new int[]{t.bgTop, t.bgBottom});
    }

    static Typeface typeface(T t) {
        return Typeface.create(t.font, Typeface.NORMAL);
    }

    static Drawable tile(T t, int color, float density) {
        GradientDrawable g = new GradientDrawable();
        switch (t.kind) {
            case 1:
                g.setColor((color & 0x00FFFFFF) | 0xD0000000);
                g.setStroke(Math.round(density), 0x40FFFFFF);
                break;
            case 2:
                g.setColor((color & 0x00FFFFFF) | 0xEE000000);
                g.setCornerRadius(16 * density);
                g.setStroke(Math.round(density), 0x30FFFFFF);
                break;
            case 3:
                g.setOrientation(GradientDrawable.Orientation.TOP_BOTTOM);
                g.setColors(new int[]{mix(color, Color.WHITE, 0.45f), color, mix(color, Color.BLACK, 0.25f)});
                g.setCornerRadius(8 * density);
                g.setStroke(Math.round(1.5f * density), 0x99FFFFFF);
                break;
            case 4:
                g.setOrientation(GradientDrawable.Orientation.TOP_BOTTOM);
                g.setColors(new int[]{mix(color, Color.WHITE, 0.30f), color, mix(color, Color.BLACK, 0.15f)});
                g.setCornerRadius(12 * density);
                g.setStroke(Math.round(2 * density), 0xCCFFFFFF);
                break;
            default:
                g.setColor(color);
                break;
        }
        return g;
    }

    private static int mix(int a, int b, float f) {
        int r = Math.round(Color.red(a) + (Color.red(b) - Color.red(a)) * f);
        int gr = Math.round(Color.green(a) + (Color.green(b) - Color.green(a)) * f);
        int bl = Math.round(Color.blue(a) + (Color.blue(b) - Color.blue(a)) * f);
        return Color.rgb(r, gr, bl);
    }
}
