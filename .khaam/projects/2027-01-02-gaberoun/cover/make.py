# غلاف «قبرعون»: the video's own first scene (the woman lifts the full net out of the salt lake), Fudool behind the basket, and the
# real picture of Gaberoun from space, whole; writes cover/index.html, then cover/shoot.cjs photographs it
import re
t=open('compositions/story.html',encoding='utf8').read()
css=re.search(r'<style>(.*?)</style>',t,re.S)[1]; div=re.search(r'(<div id="st-root".*?</div>\s*</div>)',t,re.S)[1]; js=re.search(r'<script>(.*?)</script>',t,re.S)[1]
k='        basketOf(As, As.L("front"), 916, 1846, 230, 51); basketOf(As, As.L("front"), 150, 1880, 260, 52);\n'; assert js.count(k)==1
js=js.replace(k,'        As.catSit({ x: 890, y: 1740, s: 1.35, layer: "actors" });\n'+k+'        real(As, "near", 892, 862, 212, 4, 0, { seed: 77, layer: "front", two: true, unit: 320, cap: "قبرعون من الفضاء", capSize: 42, dur: 0.2 });\n')
srcs=''.join(f'    <script src="../{s}"></script>\n' for s in re.findall(r'<script src="([^"]+)"',open('index.html',encoding='utf8').read()))
open('cover/index.html','w',encoding='utf8').write(f'''<!doctype html>
<!-- غلاف «قبرعون» 1080×1920 (made by cover/make.py) -->
<html lang="ar"><head><meta charset="UTF-8" />
{srcs}<style>
@font-face {{ font-family: "Display"; src: url("../assets/fonts/display.ttf"); font-weight: 100 900; }}
* {{ margin: 0; padding: 0; box-sizing: border-box; }}
html, body {{ width: 1080px; height: 1920px; overflow: hidden; background: #2a8ada; }}
#root {{ position: relative; width: 1080px; height: 1920px; overflow: hidden; }}
{css}
.panel {{ position: absolute; left: 50%; top: 262px; transform: translateX(-50%) rotate(-2deg); background: #2b1a0f; border-radius: 30px; padding: 0 50px 30px; white-space: nowrap; text-align: center; box-shadow: 0 18px 44px rgba(60,10,0,.4); border: 6px solid #e07b2a; }}
.title {{ font-family: "Display", serif; font-weight: 700; color: #fff6e6; direction: rtl; }}
.t1 {{ font-size: 132px; line-height: 1.14; word-spacing: .12em; }}
.t2 {{ font-size: 164px; line-height: 1.08; margin-top: 6px; color: #ffb25c; word-spacing: .12em; }}
.tag {{ position: absolute; left: 380px; top: 1530px; transform: translateX(-50%) rotate(-2deg); white-space: nowrap; text-align: center; background: #e07b2a; color: #2b1a0f; border-radius: 18px; padding: 0 44px 20px; font-family: "Display", serif; font-weight: 700; font-size: 92px; line-height: 1.3; word-spacing: .12em; direction: rtl; box-shadow: 0 10px 24px rgba(0,0,0,.35); }}
.brand {{ position: absolute; left: 50%; bottom: 62px; transform: translateX(-50%); white-space: nowrap; font-family: "Display", serif; font-weight: 700; font-size: 46px; color: #fff6e6; direction: rtl; background: rgba(43,26,15,.86); border-radius: 14px; padding: 0 30px 8px; }}
</style></head><body><div id="root">
{div}
<div class="panel"><div class="title t1">نسوان يصيدوا الدود</div><div class="title t2">وسط الصحرا!</div></div>
<div class="tag">حكاية قبرعون</div>
<div class="brand">دفتر فضول</div>
</div><script>{js}
window.__cover = function (s) {{ window.__timelines["story"].seek(s, false); }}; window.__cover(1.3);
</script></body></html>''')
