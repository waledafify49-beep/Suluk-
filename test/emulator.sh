#!/usr/bin/env bash
# يفتح التطبيق على أندرويد من غير نت، ويتأكد إن الشاشات بتظهر ومفيش إذن إنترنت
set -e
pip install -q websockets pillow
ask(){ python3 test/look_inside.py "$1"; }
pic(){ adb exec-out screencap -p > "$1.png"; python3 -c "
from PIL import Image;import io,base64
i=Image.open('$1.png').convert('RGB');i.thumbnail((260,560));b=io.BytesIO();i.save(b,'JPEG',quality=60);print('PIC $1 '+base64.b64encode(b.getvalue()).decode())"; }
adb install app-debug.apk
echo "permissions:"; adb shell dumpsys package app.suluk.kids | grep -i "android.permission" || echo none
if adb shell dumpsys package app.suluk.kids | grep -q "android.permission.INTERNET"; then echo "INTERNET permission found"; exit 1; fi
adb shell svc wifi disable; adb shell svc data disable
adb shell am start -W -n app.suluk.kids/.MainActivity
sleep 15; pic first
python3 test/look_inside.py
sleep 4; pic first2
[ "$(ask "!!document.querySelector('[data-w]')")" = true ] || { echo "first screen did not show"; exit 1; }
ask "document.querySelector('[data-w=\"0\"]').click()"; sleep 3; pic home
[ "$(ask "document.querySelectorAll('.st').length")" = 14 ] || { echo "home did not show"; exit 1; }
ask "document.querySelector('.st[data-g=count]').click()"; sleep 1
ask "document.querySelector('.lvb').click()"; sleep 3; pic game
echo "sound:"; ask "(async()=>{const a=document.createElement('audio');a.src=URL.createObjectURL(new Blob([Uint8Array.from(atob(Object.values(VOICE)[0]),c=>c.charCodeAt(0))],{type:'audio/mpeg'}));await new Promise((r,x)=>{a.oncanplaythrough=r;a.onerror=()=>x('bad')});return a.duration})()"
adb shell input keyevent 4; sleep 1; ask "!!document.querySelector('.lvs')"
adb shell input keyevent 4; sleep 1; adb shell input keyevent 4; sleep 1
adb shell dumpsys activity activities | grep -q "ResumedActivity.*app.suluk.kids" && echo "back button keeps the child inside"
# الاختيار لازم يفضل محفوظ بعد القفل
adb shell am force-stop app.suluk.kids; adb shell am start -W -n app.suluk.kids/.MainActivity; sleep 12
[ "$(ask "document.querySelectorAll('.st').length")" = 14 ] && echo "saved after restart"
echo "ALL GOOD"
