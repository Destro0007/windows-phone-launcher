package com.destro.metrolauncher;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.graphics.drawable.Drawable;
import android.view.View;

/** Draws the launcher's own icon glyphs (no fonts, no Microsoft artwork) in outline or filled style. */
public class GlyphView extends View {
    static final int PHONE = 0, MSG = 1, CAMERA = 2, WEB = 3, SETTINGS = 4, APPS = 5, STYLE = 6, SEARCH = 7, CLOCK = 8;
    static final int OUTLINE = 0, FILL = 1, FILL_SHADOW = 2;
    /** Microsoft Fluent UI System Icons (MIT licence): regular = outline, filled = solid. */
    static final int FLUENT_REGULAR = 3, FLUENT_FILLED = 4;
    private static final String[] FLUENT = {"call", "mail", "camera", "globe", "settings", "apps", "star", "search", "clock"};

    private final int type, style, ink, detail;
    private final Paint fp = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint sp = new Paint(Paint.ANTI_ALIAS_FLAG);
    private Drawable fluent;

    GlyphView(Context c, int type, int style, int ink, int detail) {
        super(c);
        this.type = type;
        this.style = style;
        this.ink = ink;
        this.detail = detail;
        fp.setStyle(Paint.Style.FILL);
        sp.setStyle(Paint.Style.STROKE);
        sp.setStrokeCap(Paint.Cap.ROUND);
        sp.setStrokeJoin(Paint.Join.ROUND);
        if (style >= FLUENT_REGULAR && type >= 0 && type < FLUENT.length) {
            String name = "fl_" + FLUENT[type] + (style == FLUENT_REGULAR ? "_regular" : "_filled");
            int id = c.getResources().getIdentifier(name, "drawable", c.getPackageName());
            if (id != 0) {
                fluent = c.getDrawable(id).mutate();
                fluent.setTint(ink);
            }
        }
    }

    @Override
    protected void onDraw(Canvas c) {
        if (fluent != null) {
            int size = Math.min(getWidth(), getHeight());
            int l = (getWidth() - size) / 2;
            int t = (getHeight() - size) / 2;
            fluent.setBounds(l, t, l + size, t + size);
            fluent.draw(c);
            return;
        }
        float s = Math.min(getWidth(), getHeight()) / 100f;
        c.save();
        c.translate((getWidth() - 100 * s) / 2f, (getHeight() - 100 * s) / 2f);
        c.scale(s, s);
        if (style == FILL_SHADOW) {
            c.save();
            c.translate(0, 3);
            draw(c, 0x55000000, 0x55000000, true);
            c.restore();
        }
        draw(c, ink, detail, style != OUTLINE);
        c.restore();
    }

    private void draw(Canvas c, int col, int det, boolean fill) {
        fp.setColor(col);
        sp.setColor(col);
        sp.setStrokeWidth(fill ? 5f : 6f);
        switch (type) {
            case PHONE: {
                c.save();
                c.rotate(-40, 50, 50);
                sp.setStrokeWidth(fill ? 16f : 6f);
                c.drawArc(new RectF(14, 14, 86, 86), 200, 140, false, sp);
                for (int i = 0; i < 2; i++) {
                    double a = Math.toRadians(i == 0 ? 200 : 340);
                    float ex = (float) (50 + 36 * Math.cos(a));
                    float ey = (float) (50 + 36 * Math.sin(a));
                    if (fill) {
                        c.drawCircle(ex, ey, 11, fp);
                    } else {
                        c.drawCircle(ex, ey, 8, sp);
                    }
                }
                c.restore();
                break;
            }
            case MSG: {
                RectF b = new RectF(10, 24, 90, 76);
                Path v = new Path();
                v.moveTo(14, 30);
                v.lineTo(50, 56);
                v.lineTo(86, 30);
                if (fill) {
                    c.drawRoundRect(b, 8, 8, fp);
                    sp.setColor(det);
                    sp.setStrokeWidth(5f);
                    c.drawPath(v, sp);
                } else {
                    c.drawRoundRect(b, 6, 6, sp);
                    c.drawPath(v, sp);
                }
                break;
            }
            case CAMERA: {
                RectF body = new RectF(10, 30, 90, 80);
                RectF bump = new RectF(34, 20, 62, 32);
                if (fill) {
                    c.drawRoundRect(body, 9, 9, fp);
                    c.drawRoundRect(bump, 4, 4, fp);
                    fp.setColor(det);
                    c.drawCircle(50, 55, 19, fp);
                    fp.setColor(col);
                    c.drawCircle(50, 55, 11, fp);
                } else {
                    c.drawRoundRect(body, 8, 8, sp);
                    c.drawRoundRect(bump, 3, 3, sp);
                    c.drawCircle(50, 55, 16, sp);
                }
                break;
            }
            case WEB: {
                if (fill) {
                    c.drawCircle(50, 50, 38, fp);
                    sp.setColor(det);
                } else {
                    c.drawCircle(50, 50, 38, sp);
                }
                sp.setStrokeWidth(4.5f);
                c.drawOval(new RectF(30, 12, 70, 88), sp);
                c.drawLine(12, 50, 88, 50, sp);
                break;
            }
            case SETTINGS: {
                float inner = fill ? 30 : 34;
                sp.setStrokeWidth(fill ? 11f : 8f);
                for (int i = 0; i < 8; i++) {
                    double a = Math.toRadians(i * 45);
                    c.drawLine((float) (50 + inner * Math.cos(a)), (float) (50 + inner * Math.sin(a)),
                            (float) (50 + 44 * Math.cos(a)), (float) (50 + 44 * Math.sin(a)), sp);
                }
                if (fill) {
                    c.drawCircle(50, 50, 32, fp);
                    fp.setColor(det);
                    c.drawCircle(50, 50, 12, fp);
                } else {
                    sp.setStrokeWidth(6f);
                    c.drawCircle(50, 50, 24, sp);
                    c.drawCircle(50, 50, 8, sp);
                }
                break;
            }
            case APPS: {
                float[][] r = {{12, 12, 46, 46}, {54, 12, 88, 46}, {12, 54, 46, 88}, {54, 54, 88, 88}};
                for (float[] q : r) {
                    RectF rr = new RectF(q[0], q[1], q[2], q[3]);
                    if (fill) {
                        c.drawRoundRect(rr, 3, 3, fp);
                    } else {
                        c.drawRect(rr, sp);
                    }
                }
                break;
            }
            case STYLE: {
                Path star = new Path();
                for (int i = 0; i < 10; i++) {
                    double a = Math.toRadians(-90 + i * 36);
                    float rad = (i % 2 == 0) ? 42 : 18;
                    float x = (float) (50 + rad * Math.cos(a));
                    float y = (float) (53 + rad * Math.sin(a));
                    if (i == 0) star.moveTo(x, y); else star.lineTo(x, y);
                }
                star.close();
                c.drawPath(star, fill ? fp : sp);
                break;
            }
            case SEARCH: {
                sp.setStrokeWidth(fill ? 9f : 6f);
                c.drawCircle(42, 42, 24, sp);
                c.drawLine(60, 60, 86, 86, sp);
                break;
            }
            case CLOCK: {
                c.drawCircle(50, 50, 38, fill ? fp : sp);
                sp.setColor(fill ? det : col);
                sp.setStrokeWidth(6f);
                c.drawLine(50, 50, 50, 26, sp);
                c.drawLine(50, 50, 68, 60, sp);
                break;
            }
            default:
                break;
        }
    }
}
