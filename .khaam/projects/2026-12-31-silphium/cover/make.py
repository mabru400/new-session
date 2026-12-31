# غلاف «السلفيوم»: the video's own treasury scene (the plant, the gold, Fudool) with the real photo of the coin of Cyrene whole
# beside the plant; writes cover/index.html, then cover/shoot.cjs photographs it
import re
t=open('compositions/story.html',encoding='utf8').read()
css=re.search(r'<style>(.*?)</style>',t,re.S)[1]; div=re.search(r'(<div id="st-root".*?</div>\s*</div>)',t,re.S)[1]; js=re.search(r'<script>(.*?)</script>',t,re.S)[1]
m=re.findall(r'        real\(As, "saturn".*\n',js); assert len(m)==1
js=js.replace(m[0],'        real(As, "coin", 212, 1010, 300, -5, 0, { seed: 77, layer: "front", cap: "عملة قورينا", dur: 0.2 });\n')
srcs=''.join(f'    <script src="../{s}"></script>\n' for s in re.findall(r'<script src="([^"]+)"',open('index.html',encoding='utf8').read()))
open('cover/index.html','w',encoding='utf8').write(f'''<!doctype html>
<!-- غلاف «السلفيوم» 1080×1920 (made by cover/make.py) -->
<html lang="ar"><head><meta charset="UTF-8" />
{srcs}<style>
@font-face {{ font-family: "Display"; src: url("../assets/fonts/display.ttf"); font-weight: 100 900; }}
* {{ margin: 0; padding: 0; box-sizing: border-box; }}
html, body {{ width: 1080px; height: 1920px; overflow: hidden; background: #b8322a; }}
#root {{ position: relative; width: 1080px; height: 1920px; overflow: hidden; }}
{css}
.panel {{ position: absolute; left: 50%; top: 266px; transform: translateX(-50%) rotate(-2deg); background: #2b1a0f; border-radius: 30px; padding: 0 54px 30px; white-space: nowrap; text-align: center; box-shadow: 0 18px 44px rgba(60,10,0,.4); border: 6px solid #e07b2a; }}
.title {{ font-family: "Display", serif; font-weight: 700; color: #fff6e6; direction: rtl; }}
.t1 {{ font-size: 170px; line-height: 1.08; word-spacing: .12em; }}
.t2 {{ font-size: 152px; line-height: 1.08; margin-top: 6px; color: #ffb25c; word-spacing: .12em; }}
.tag {{ position: absolute; left: 526px; top: 1512px; transform: translateX(-50%) rotate(-2deg); white-space: nowrap; text-align: center; background: #e07b2a; color: #2b1a0f; border-radius: 18px; padding: 0 44px 20px; font-family: "Display", serif; font-weight: 700; font-size: 92px; line-height: 1.3; word-spacing: .12em; direction: rtl; box-shadow: 0 10px 24px rgba(0,0,0,.35); }}
.brand {{ position: absolute; left: 50%; bottom: 62px; transform: translateX(-50%); white-space: nowrap; font-family: "Display", serif; font-weight: 700; font-size: 46px; color: #fff6e6; direction: rtl; background: rgba(43,26,15,.86); border-radius: 14px; padding: 0 30px 8px; }}
</style></head><body><div id="root">
{div}
<div class="panel"><div class="title t1">نبتة ليبية</div><div class="title t2">في خزنة روما!</div></div>
<div class="tag">علاش اختفت؟</div>
<div class="brand">دفتر فضول</div>
</div><script>{js}
window.__cover = function (s) {{ window.__timelines["story"].seek(s, false); }}; window.__cover(4.0);
</script></body></html>''')
