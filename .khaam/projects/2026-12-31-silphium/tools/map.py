"""السلفيوم: Libya's outline and neighbours (Natural Earth 1:50m, public domain) in page pixels -> src/maplines.js
   python -I tools/map.py <ne_50m_admin_0_countries.geojson>   (towns: Wikipedia coordinates)"""
import json, math, sys
G = {f['properties'].get('ADMIN'): f['geometry'] for f in json.load(open(sys.argv[1], encoding='utf-8'))['features']}
K = 56.0
def X(p): return (540 + (p[0] - 17.3) * K * math.cos(math.radians(27)), 1330 - (p[1] - 26.5) * K)
def path(name):
    g = G[name]; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    out = ''
    for poly in polys:
        keep = []
        for p in poly[0]:
            a, b = X(p); a = max(-700, min(2600, a)); b = max(-900, min(3600, b))
            if not keep or math.hypot(a - keep[-1][0], b - keep[-1][1]) > 2.5: keep.append((a, b))
        out += 'M' + 'L'.join(f'{a:.1f} {b:.1f}' for a, b in keep) + 'Z'
    return out
pt = dict(tripoli=(13.19, 32.89), cyrene=(21.86, 32.82), benghazi=(20.07, 32.12))
j = {'libya': path('Libya'), 'egypt': path('Egypt'), 'tunisia': path('Tunisia'), 'algeria': path('Algeria'),
     'niger': path('Niger'), 'chad': path('Chad'), 'sudan': path('Sudan'),
     'pt': {k: [round(c, 1) for c in X(v)] for k, v in pt.items()}}
open('src/maplines.js', 'w', encoding='utf-8').write('/* coast and borders: Natural Earth 1:50m, public domain; towns from Wikipedia coordinates (tools/map.py) */\nwindow.SLF_MAP=' + json.dumps(j) + ';\n')
print(j['pt'], len(j['libya']))
