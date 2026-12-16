#!/usr/bin/env bash
# يفتح التطبيق على أندرويد من غير نت، ويتأكد إن الشاشة ظهرت ومفيش أذونات
set -e
adb install app-debug.apk
echo "permissions:"; adb shell dumpsys package app.suluk.kids | grep -i "android.permission" || true
if adb shell dumpsys package app.suluk.kids | grep -q "android.permission.INTERNET"; then echo "INTERNET permission found"; exit 1; fi
adb shell svc wifi disable; adb shell svc data disable
adb shell am start -W -n app.suluk.kids/.MainActivity
sleep 20; adb exec-out screencap -p > first.png
dump(){ adb shell uiautomator dump /sdcard/w.xml >/dev/null; adb shell cat /sdcard/w.xml; }
dump > w.xml; grep -q "ولد" w.xml || { echo "first screen did not show"; head -c 3000 w.xml; exit 1; }
B=$(grep -o 'text="ولد"[^>]*bounds="[^"]*"' w.xml | head -1 | sed 's/.*bounds="\[\([0-9]*\),\([0-9]*\)\]\[\([0-9]*\),\([0-9]*\)\]"/\1 \2 \3 \4/')
set -- $B; adb shell input tap $((($1+$3)/2)) $((($2+$4)/2))
sleep 5; adb exec-out screencap -p > home.png
dump > w2.xml; grep -q "قول ورايا" w2.xml || { echo "home did not show"; exit 1; }
adb shell input keyevent 4; sleep 2
adb shell dumpsys activity activities | grep -q "ResumedActivity.*app.suluk.kids" && echo "back button keeps the child inside"
echo "ALL GOOD"
