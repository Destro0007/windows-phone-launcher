#!/bin/bash
# Automated emulator test for Sommelier Quest: screens, the in-app camera and real label photos.
shopt -s nullglob
APK="$1"; OUT="$2"; PKG=com.destrohub.sommelierquest
mkdir -p "$OUT"
adb install -r -g "$APK" > "$OUT/install.txt" 2>&1 || { cat "$OUT/install.txt"; exit 1; }
adb shell settings put global window_animation_scale 0; adb shell settings put global transition_animation_scale 0; adb shell settings put global animator_duration_scale 0
adb logcat -c
shot() { sleep "${2:-3}"; adb exec-out screencap -p > "$OUT/$1.png" < /dev/null; }
run() { adb shell am start -n $PKG/.MainActivity --es jsb64 "$(printf '%s' "$1" | base64 -w0)" > /dev/null < /dev/null; }
adb shell am start -n $PKG/.MainActivity > /dev/null
sleep 15
shot 00-start 1
run "S.skip=true;save();home()"
shot 01-home 4
if [ -f sommelier-quest/ci/screens.txt ]; then
  while IFS='|' read -r name code wait; do
    [ -z "$name" ] && continue
    run "$code"; shot "$name" "${wait:-4}"
  done < sommelier-quest/ci/screens.txt
fi
# In-app camera: open it, take a photo of the emulator's virtual scene.
run "nav('scan',[],'Scan a wine label');setTimeout(()=>App.camera(),500)"
sleep 8; shot 50-camera 1
adb shell uiautomator dump /sdcard/ui.xml > /dev/null 2>&1; adb shell cat /sdcard/ui.xml > "$OUT/camera-ui.xml"
B=$(grep -o 'content-desc="Take the photo"[^>]*bounds="\[[0-9]*,[0-9]*\]\[[0-9]*,[0-9]*\]"' "$OUT/camera-ui.xml" | grep -o '\[[0-9]*,[0-9]*\]\[[0-9]*,[0-9]*\]' | head -1)
if [ -n "$B" ]; then
  read x1 y1 x2 y2 <<< "$(echo "$B" | tr '[],' '   ')"
  adb shell input tap $(( (x1+x2)/2 )) $(( (y1+y2)/2 ))
  echo "camera shutter tapped at $B" > "$OUT/camera.txt"
  shot 51-camera-result 20
else
  echo "camera shutter NOT found" > "$OUT/camera.txt"
fi
# Real label photos through the real label reader and look-up.
if [ -f labels/labels.json ]; then
  for f in labels/label*.jpg; do
    n=$(basename "$f" .jpg)
    adb push "$f" /data/local/tmp/$n.jpg > /dev/null < /dev/null
    adb shell "cat /data/local/tmp/$n.jpg | run-as $PKG sh -c 'cat > files/$n.jpg'" < /dev/null
    adb shell am start -n $PKG/.MainActivity --es testScan "$n.jpg" > /dev/null < /dev/null
    shot "60-$n" 25
  done
  cp labels/labels.json "$OUT/"
fi
adb logcat -d -s SQjs:V Scan:V Menu:V Login:V AndroidRuntime:E > "$OUT/logcat.txt"
grep -c "SCANRESULT" "$OUT/logcat.txt" || true
grep -E "AndroidRuntime|FATAL" "$OUT/logcat.txt" && echo "CRASH FOUND" >> "$OUT/camera.txt"
exit 0
