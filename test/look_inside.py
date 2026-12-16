"""يسأل الصفحة اللي جوه التطبيق (نسخة التجربة بس) عن حالتها. python3 look_inside.py [js]"""
import asyncio, json, re, subprocess, sys, urllib.request
import websockets
sh = lambda *a: subprocess.run(["adb", *a], capture_output=True, text=True).stdout
s = re.search(r"@(webview_devtools_remote_\d+)", sh("shell", "cat", "/proc/net/unix"))
if not s: sys.exit("no webview")
sh("forward", "tcp:9222", "localabstract:" + s[1])
T = json.load(urllib.request.urlopen("http://localhost:9222/json"))
JS = sys.argv[1] if len(sys.argv) > 1 else None
async def main():
    async with websockets.connect(T[0]["webSocketDebuggerUrl"], max_size=None) as w:
        n = 0
        async def call(m, **p):
            nonlocal n; n += 1
            await w.send(json.dumps({"id": n, "method": m, "params": p}))
            while True:
                r = json.loads(await w.recv())
                if r.get("id") == n: return r
                ev(r)
        def ev(r):
            if r.get("method") in ("Log.entryAdded", "Runtime.exceptionThrown", "Network.loadingFailed"): print(json.dumps(r["params"], ensure_ascii=False)[:700])
        js = lambda e: call("Runtime.evaluate", expression=e, returnByValue=True, awaitPromise=True)
        if JS:
            print(json.dumps((await js(JS))["result"]["result"].get("value"), ensure_ascii=False)); return
        for m in ("Log.enable", "Runtime.enable", "Network.enable", "Page.enable"): await call(m)
        await call("Page.reload")
        try:
            while True: ev(json.loads(await asyncio.wait_for(w.recv(), 6)))
        except asyncio.TimeoutError: pass
        print(json.dumps((await js("JSON.stringify({ua:navigator.userAgent,url:location.href,img:typeof IMG,voice:typeof VOICE,cap:!!window.Capacitor?.isNativePlatform?.(),text:document.querySelector('#v')?.innerText.slice(0,200),w:innerWidth,h:innerHeight})"))["result"], ensure_ascii=False))
asyncio.run(main())
