#!/usr/bin/env bash
# Emulator smoke test: installs the APK, opens every style, the Apps list, search and the Style picker.
# Screenshots are printed into the log as SHOT:<name>:<base64 jpeg> so they can be reviewed from the run log.
set -u
PKG=com.destro.metrolauncher
APK=app/build/outputs/apk/debug/app-debug.apk
fail=0

crashed() { adb logcat -d | grep -q "FATAL EXCEPTION"; }

report() { # name
  if crashed; then
    echo "FAIL: $1 (app crashed)"; adb logcat -d | grep -A20 "FATAL EXCEPTION" | head -50; fail=1
  else
    echo "PASS: $1"
  fi
  adb logcat -c
}

shot() { # name
  adb exec-out screencap -p > /tmp/s.png 2>/dev/null
  if command -v convert >/dev/null; then
    convert /tmp/s.png -resize 600x600\> -quality 50 /tmp/s.jpg && echo "SHOT:$1:$(base64 -w0 /tmp/s.jpg)"
    mkdir -p store-screenshots
    w=$(identify -format %w /tmp/s.png); h=$(identify -format %h /tmp/s.png)
    if [ "$h" -gt "$w" ] && [ "$h" -gt $((w * 2)) ]; then convert /tmp/s.png -gravity center -crop ${w}x$((w * 2))+0+0 +repage "store-screenshots/$1.png"
    elif [ "$w" -gt "$h" ] && [ "$w" -gt $((h * 2)) ]; then convert /tmp/s.png -gravity center -crop $((h * 2))x${h}+0+0 +repage "store-screenshots/$1.png"
    else cp /tmp/s.png "store-screenshots/$1.png"; fi
  else echo "NOSHOT: convert missing"; fi
}

dump() { for t in 1 2 3; do adb shell uiautomator dump /sdcard/u.xml 2>&1 | grep -q "dumped to" && break; sleep 2; done; adb pull /sdcard/u.xml /tmp/u.xml >/dev/null 2>&1; }

center() { # label -> "x y" of the element whose text or content-desc equals it
  python3 - "$1" <<'PY'
import re, sys
xml = open('/tmp/u.xml', encoding='utf-8').read()
m = re.search(r'(?:text|content-desc)="%s"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"' % re.escape(sys.argv[1]), xml)
if m:
    x1, y1, x2, y2 = map(int, m.groups())
    print((x1 + x2) // 2, (y1 + y2) // 2)
PY
}

center_edit() {
  python3 - <<'PY'
import re
xml = open('/tmp/u.xml', encoding='utf-8').read()
m = re.search(r'class="android.widget.EditText"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', xml)
if m:
    x1, y1, x2, y2 = map(int, m.groups())
    print((x1 + x2) // 2, (y1 + y2) // 2)
PY
}

adb install -r "$APK" || { echo "FAIL: install"; exit 1; }
adb logcat -c

NAMES=("WinPhone" "Win8.1" "Win10" "Win11" "Win7" "WinXP")
for i in 0 1 2 3 4 5; do
  adb shell am force-stop $PKG
  printf '<?xml version="1.0" encoding="utf-8" standalone="yes" ?>\n<map><int name="theme" value="%s" /></map>\n' "$i" > /tmp/launcher.xml
  adb push /tmp/launcher.xml /data/local/tmp/launcher.xml >/dev/null
  adb shell run-as $PKG mkdir -p shared_prefs
  adb shell run-as $PKG cp /data/local/tmp/launcher.xml shared_prefs/launcher.xml

  adb shell am start -W -n $PKG/.MainActivity >/dev/null
  sleep 5
  report "${NAMES[$i]}: home screen"
  shot "${NAMES[$i]}-home"

  dump
  pos=$(center "Apps")
  if [ -z "$pos" ]; then echo "FAIL: ${NAMES[$i]}: Apps tile not found"; fail=1
  else
    adb shell input tap $pos; sleep 4
    dump
    if grep -q 'android.widget.EditText' /tmp/u.xml; then echo "PASS: ${NAMES[$i]}: apps screen opened"; else echo "FAIL: ${NAMES[$i]}: apps screen did not open"; fail=1; fi
    report "${NAMES[$i]}: apps screen"
    shot "${NAMES[$i]}-apps"

    epos=$(center_edit)
    if [ -n "$epos" ]; then
      adb shell input tap $epos; sleep 1
      adb shell input text set; sleep 2
      report "${NAMES[$i]}: typing in search"
      shot "${NAMES[$i]}-search"
      dump
      if grep -q 'text="Settings"' /tmp/u.xml; then echo "PASS: ${NAMES[$i]}: search shows Settings"; else echo "WARN: ${NAMES[$i]}: Settings not visible after search"; fi
    fi
    adb shell input keyevent KEYCODE_BACK; sleep 1
    adb shell input keyevent KEYCODE_BACK; sleep 2
  fi
done

# Style picker: scroll in both directions until the Style tile is visible
adb shell am force-stop $PKG
adb shell am start -W -n $PKG/.MainActivity >/dev/null; sleep 4
pos=""
for n in 1 2 3; do
  dump
  pos=$(center "Style")
  [ -n "$pos" ] && break
  adb shell input swipe 540 1700 540 500 300
  adb shell input swipe 2000 500 300 500 300
  sleep 1
done
if [ -z "$pos" ]; then echo "FAIL: Style tile not found"; fail=1
else
  adb shell input tap $pos; sleep 2
  dump
  if grep -q "Choose your phone style" /tmp/u.xml; then echo "PASS: style picker opened"; else echo "FAIL: style picker did not open"; fail=1; fi
  report "style picker"
fi

[ $fail -eq 0 ] && echo "ALL SMOKE TESTS PASSED" || echo "SMOKE TESTS FAILED"
exit $fail
