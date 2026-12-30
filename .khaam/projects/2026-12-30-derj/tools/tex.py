"""درج: seamless grey textures (0.5 = no change, for soft-light/overlay) and the map lines -> src/tex.js, src/maplines.js"""
import numpy as np, base64, io, json, sys
from PIL import Image
from scipy.ndimage import gaussian_filter as gf
N=512
def fbm(seed,beta,lo=0,sx=1,sy=1):
    r=np.random.default_rng(seed); f=np.fft.fft2(r.standard_normal((N,N)))
    ky=np.fft.fftfreq(N)[:,None]*N*sy; kx=np.fft.fftfreq(N)[None,:]*N*sx; k=np.hypot(kx,ky); k[0,0]=1e9
    a=k**(-beta/2); a[k<lo]=0; n=np.real(np.fft.ifft2(f*a)); return (n-n.mean())/n.std()
def shade(h,amt,az=2.4):
    gy=(np.roll(h,-1,0)-np.roll(h,1,0))/2; gx=(np.roll(h,-1,1)-np.roll(h,1,1))/2
    d=np.cos(az)*gx+np.sin(az)*-gy; return d/ (d.std()+1e-9)*amt
def norm(a): return np.clip(a,0,1)
def b64(a,q=82):
    b=io.BytesIO(); Image.fromarray((norm(a)*255).astype('uint8')).save(b,'JPEG',quality=q); return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
W=dict(mode='wrap'); r=np.random.default_rng(5)
yy,xx=np.mgrid[0:N,0:N]
T={}
# plaster: broad trowel relief, fine grit, a few hairline cracks
h=gf(fbm(1,3.2,3),1.2,**W); g=fbm(2,.6); cr=np.exp(-(np.abs(fbm(3,2.8,3))/.018)**2)*(fbm(4,3,2)>.7)
T['plaster']=.5+shade(h,.085)+.03*fbm(6,2.6,2)+.035*g-.22*gf(cr,.6,**W)
# adobe: mud bricks in running bond, worn
bw,bh=128,64; row=yy//bh; x2=(xx+(row%2)*bw//2+3*np.sin(yy/9)); ex=np.minimum(x2%bw,bw-x2%bw); ey=np.minimum(yy%bh,bh-yy%bh)
edge=np.minimum(ex,ey)+1.6*fbm(7,2.2,4); body=np.clip(edge/7,0,1); hh=gf(body*3+.35*fbm(8,2.4,3),1.1,**W)
tone=np.random.default_rng(9).uniform(-.07,.07,(8,5)); bt=tone[(row%8),((x2//bw).astype(int)%4)]
T['adobe']=.5+shade(hh,.11)+bt*body-.20*(1-body)+.035*g
# rock: strata and pits
h=gf(fbm(11,2.7,2,1,.45),.8,**W); pits=gf((fbm(12,1.6,8)>1.9).astype(float),1.2,**W)
T['rock']=.5+shade(h,.12)+.05*fbm(13,3,2,1,.35)-.35*pits+.03*g
# sand: ripples that wander, and grain
ph=2*np.pi*(yy/N*16)+1.7*fbm(14,3.4,2)
T['sand']=.5+.055*np.sin(ph)+.06*fbm(15,.3)+.03*fbm(16,3,2)
# earth: soil with small stones
st=np.zeros((N,N)); rs=np.random.default_rng(17)
for _ in range(150):
    cx,cy,a,b=rs.integers(0,N),rs.integers(0,N),rs.uniform(3,13),rs.uniform(2.5,8); dx=(xx-cx+N/2)%N-N/2; dy=(yy-cy+N/2)%N-N/2
    st=np.maximum(st,np.clip(1.25-np.hypot(dx/a,dy/b),0,.6))
T['earth']=.5+shade(gf(st*3+.25*fbm(18,2.2,3),.9,**W),.12)+.12*(st>.25)*rs.uniform(.6,1)+.05*fbm(19,1.0)-.02
# weave: palm-leaf plait, diagonal twill
u=(xx+yy)%64; v=(xx-yy)%64; over=(((xx+yy)//64+(xx-yy)//64)%2==0)
s1=np.sin(np.pi*u/64)**.6; s2=np.sin(np.pi*v/64)**.6; fib=.03*np.sin((xx-yy)/2.2)*over+.03*np.sin((xx+yy)/2.2)*~over
T['weave']=.30+.36*np.where(over,s1,s2)*np.where(over,.75+.25*np.cos(np.pi*(v/32-1)),.75+.25*np.cos(np.pi*(u/32-1)))+fib+.02*g
# leather: small cells
cel=gf(fbm(21,1.2,18),1.1,**W); T['leather']=.5+shade(np.abs(cel),.07)+.03*fbm(22,3,2)
# wood: long grain
w=fbm(23,2.6,2,.12,1.6); ring=np.sin(yy/N*2*np.pi*9+2.6*fbm(24,3.4,1,.25,1)); T['wood']=.5+.07*ring+.05*w+.04*fbm(25,.8,2,.08,1)
# paper: fibre
T['paper']=.5+.022*fbm(26,1.2)+.02*fbm(27,2.8,2)
out={k:b64(v) for k,v in T.items()}
open('src/tex.js','w').write('/* seamless grey textures made by tools/tex.py (ours) */\nwindow.DERJ_TEX='+json.dumps(out)+';\n')
Image.fromarray((norm(np.hstack([np.hstack([T[k][:256,:256] for k in list(T)[:5]])]))*255).astype('uint8')).save('cache/tex1.png')
Image.fromarray((norm(np.hstack([T[k][:256,:256] for k in list(T)[5:]]))*255).astype('uint8')).save('cache/tex2.png')
# the map (Natural Earth 1:10m, public domain) in page pixels: درج at (400,1560), 150 px a degree of longitude
G=json.load(open(sys.argv[1])); X=lambda p:(400+(p[0]-10.4533)*150, 1560-(p[1]-30.1628)*174)
def path(ring):
    pts=[X(p) for p in ring]; keep=[pts[0]]
    for p in pts[1:]:
        if np.hypot(p[0]-keep[-1][0],p[1]-keep[-1][1])>3: keep.append(p)
    keep=[(max(-700,min(2600,a)),max(-900,min(3600,b))) for a,b in keep]
    return 'M'+'L'.join(f'{a:.1f} {b:.1f}' for a,b in keep)+'Z'
C=dict(derj=(10.4533,30.1628),ghadames=(9.5007,30.1337),tripoli=(13.1913,32.8872))
json_out={'libya':path(G['Libya']),'tunisia':path(G['Tunisia']),'algeria':path(G['Algeria']),'pt':{k:[round(c,1) for c in X(v)] for k,v in C.items()}}
open('src/maplines.js','w').write('/* coast and borders: Natural Earth 1:10m, public domain; the towns from Wikipedia coordinates (tools/tex.py) */\nwindow.DERJ_MAP='+json.dumps(json_out)+';\n')
print(json_out['pt'],{k:len(v)//1024 for k,v in out.items()})
