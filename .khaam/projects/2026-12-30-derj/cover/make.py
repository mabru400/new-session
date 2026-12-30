# غلاف «درج»: the video's own stairs scene (Fudool on it) with his real photo of the town whole above it; writes cover/index.html
import re
t=open('compositions/story.html',encoding='utf8').read()
css=re.search(r'<style>(.*?)</style>',t,re.S)[1]; div=re.search(r'(<div id="st-root".*?</div>\s*</div>)',t,re.S)[1]; js=re.search(r'<script>(.*?)</script>',t,re.S)[1]
a='      As.push({ from: 1, to: 1.1, at: 0,'
assert js.count(a)==1
js=js.replace(a,'      real(As, "palms", 540, 1030, 545, -2, 0, { seed: 72, dur: 0.2 });\n'+a)
srcs=''.join(f'    <script src="../{s}"></script>\n' for s in re.findall(r'<script src="([^"]+)"',open('index.html',encoding='utf8').read()))
open('cover/index.html','w',encoding='utf8').write(f'''<!doctype html>
<!-- غلاف «درج» 1080×1920 (made by cover/make.py) -->
<html lang="ar"><head><meta charset="UTF-8" />
{srcs}<style>
@font-face {{ font-family: "Display"; src: url("../assets/fonts/display.ttf"); font-weight: 100 900; }}
* {{ margin: 0; padding: 0; box-sizing: border-box; }}
html, body {{ width: 1080px; height: 1920px; overflow: hidden; background: #1a1410; }}
#root {{ position: relative; width: 1080px; height: 1920px; overflow: hidden; }}
{css}
.panel {{ position: absolute; left: 50%; top: 276px; transform: translateX(-50%) rotate(-2deg); background: #2b1a0f; border-radius: 30px; padding: 18px 64px 46px; white-space: nowrap; text-align: center; box-shadow: 0 18px 44px rgba(0,0,0,.45); border: 6px solid #e07b2a; }}
.title {{ font-family: "Display", serif; font-weight: 700; color: #fff6e6; direction: rtl; }}
.t1 {{ font-size: 134px; line-height: 1.2; word-spacing: .12em; }}
.t2 {{ font-size: 122px; line-height: 1.12; margin-top: 22px; color: #ffb25c; word-spacing: .14em; }}
.tag {{ position: absolute; left: 790px; top: 1452px; transform: translateX(-50%) rotate(2deg); white-space: nowrap; text-align: center; background: #e07b2a; color: #2b1a0f; border-radius: 18px; padding: 4px 40px 18px; font-family: "Display", serif; font-weight: 700; font-size: 66px; line-height: 1.35; word-spacing: .12em; direction: rtl; box-shadow: 0 10px 24px rgba(0,0,0,.35); }}
.brand {{ position: absolute; left: 50%; bottom: 62px; transform: translateX(-50%); white-space: nowrap; font-family: "Display", serif; font-weight: 700; font-size: 46px; color: #fff6e6; direction: rtl; background: rgba(43,26,15,.86); border-radius: 14px; padding: 0 30px 8px; }}
</style></head><body><div id="root">
{div}
<div class="panel"><div class="title t1">درج في ليبيا</div><div class="title t2">مدينة، مش سلم!</div></div>
<div class="tag">سور وأبراج<br>وماي تحت الأرض</div>
<div class="brand">دفتر فضول</div>
</div><script>{js}
window.__cover = function (s) {{ window.__timelines["story"].seek(s, false); }}; window.__cover(0.9);
</script></body></html>''')
