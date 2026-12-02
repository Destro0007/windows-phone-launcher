#!/usr/bin/env bash
# Smoke test run on an Android emulator: installs the APK, opens every theme, the Apps list and the Style picker.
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

dump() { adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb pull /sdcard/u.xml /tmp/u.xml >/dev/null 2>&1; }

center() { # text -> "x y" of the element with that text, or empty
  python3 - "$1" <<'PY'
import re, sys
xml = open('/tmp/u.xml', encoding='utf-8').read()
m = re.search(r'text="%s"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"' % re.escape(sys.argv[1]), xml)
if m:
    x1, y1, x2, y2 = map(int, m.groups())
    print((x1 + x2) // 2, (y1 + y2) // 2)
PY
}

adb install -r "$APK" || { echo "FAIL: install"; exit 1; }
adb logcat -c

NAMES=("Metro" "Windows 10" "Windows 11" "Windows 7" "Windows XP")
for i in 0 1 2 3 4; do
  adb shell am force-stop $PKG
  printf '<?xml version="1.0" encoding="utf-8" standalone="yes" ?>\n<map><int name="theme" value="%s" /></map>\n' "$i" > /tmp/launcher.xml
  adb push /tmp/launcher.xml /data/local/tmp/launcher.xml >/dev/null
  adb shell run-as $PKG mkdir -p shared_prefs
  adb shell run-as $PKG cp /data/local/tmp/launcher.xml shared_prefs/launcher.xml

  adb shell am start -W -n $PKG/.MainActivity >/dev/null
  sleep 3
  report "${NAMES[$i]}: home screen"

  dump
  pos=$(center "Apps")
  if [ -z "$pos" ]; then echo "FAIL: ${NAMES[$i]}: Apps tile not found"; fail=1
  else
    adb shell input tap $pos; sleep 3
    dump
    if grep -q 'text="all apps"' /tmp/u.xml; then echo "PASS: ${NAMES[$i]}: apps list opened"; else echo "FAIL: ${NAMES[$i]}: apps list did not open"; fail=1; fi
    report "${NAMES[$i]}: apps list"
    adb shell input keyevent KEYCODE_BACK; sleep 2
  fi
done

# Style picker (use the last theme state, scroll down to reach the tile)
adb shell input swipe 540 1500 540 500 300; sleep 1
dump
pos=$(center "Style")
if [ -z "$pos" ]; then echo "FAIL: Style tile not found"; fail=1
else
  adb shell input tap $pos; sleep 2
  dump
  if grep -q "Choose your phone style" /tmp/u.xml; then echo "PASS: style picker opened"; else echo "FAIL: style picker did not open"; fail=1; fi
  report "style picker"
fi

[ $fail -eq 0 ] && echo "ALL SMOKE TESTS PASSED" || echo "SMOKE TESTS FAILED"
exit $fail
