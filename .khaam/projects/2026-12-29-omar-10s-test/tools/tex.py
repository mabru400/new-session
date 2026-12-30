# the test's materials, made by code (seeded): wood, leather, paper, the ink of the map, the photo print, the props
import sys, json, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
OUT='assets/tex/'; MASK='cache/masks/'
def save(a,name,q=90):
    a=np.clip(a,0,255).astype(np.uint8); im=Image.fromarray(a)
    im.save(OUT+name, quality=q) if name.endswith('jpg') else im.save(OUT+name, optimize=False, compress_level=4)
def noise(h,w,sy,sx,seed):          # periodic gaussian noise with a feature size (sy, sx) in px, unit variance
    r=np.random.default_rng(seed); F=np.fft.rfft2(r.standard_normal((h,w)).astype(np.float32))
    fy=np.fft.fftfreq(h)[:,None]; fx=np.fft.rfftfreq(w)[None]
    F*=np.exp(-2*(np.pi**2)*((fy*sy)**2+(fx*sx)**2)); n=np.fft.irfft2(F,(h,w)); n-=n.mean(); return (n/n.std()).astype(np.float32)
def mask(n,h=None,w=None):          # a lettering mask, cropped to its ink; scaled to a height or a width in px
    m=np.asarray(Image.open(MASK+n+'.png').convert('L')); ys,xs=np.where(m>40); m=Image.fromarray(m[ys.min()-2:ys.max()+3,xs.min()-2:xs.max()+3])
    k=(h/m.height) if h else (w/m.width); return np.asarray(m.resize((max(1,round(m.width*k)),max(1,round(m.height*k))),Image.LANCZOS)).astype(np.float32)/255
def put(dst,m,cx,cy):               # max-blend a mask centred at (cx, cy); returns the box
    y0=int(round(cy-m.shape[0]/2)); x0=int(round(cx-m.shape[1]/2)); y1=y0+m.shape[0]; x1=x0+m.shape[1]
    a,b,c,d=max(y0,0),min(y1,dst.shape[0]),max(x0,0),min(x1,dst.shape[1])
    dst[a:b,c:d]=np.maximum(dst[a:b,c:d],m[a-y0:b-y0,c-x0:d-x0]); return (a,b,c,d)

def wood():
    h,w=4096,2048
    bend=noise(h,w,760,190,1)*.72+noise(h,w,200,60,2)*.10
    x=np.arange(w,dtype=np.float32)[None]/w
    f=x*16+bend                                        # growth rings, bent by slow noise; periodic both ways
    ring=(f%1.0); ring=np.where(ring<.82,(ring/.82)**2.2,1-(ring-.82)/.18)      # soft early wood, a hard late line
    fib=noise(h,w,70,1.1,3); fine=noise(h,w,26,.7,4)
    pores=np.clip(noise(h,w,17,.75,5)-1.45,0,1.4)/1.4*(.35+.65*ring)
    tone=.52-.30*ring+.055*fib+.045*fine+.05*noise(h,w,900,220,6)
    hgt=.55-.18*ring-.55*pores+.05*fib+.03*fine
    save(np.stack([tone*255,pores*255,hgt*255],-1),'wood.jpg',92)

def leather():
    h,w=2048,1536                                      # the cover, 15 × 20 cm
    p=noise(h,w,5.2,5.2,11); q=noise(h,w,2.6,2.6,12); lo=noise(h,w,130,130,13)
    peb=1-np.abs(p); peb=np.clip(peb*.55+.3+.12*q,0,1)                             # pebbled grain
    cr=np.exp(-(noise(h,w,34,34,14)/.05)**2)*np.clip(noise(h,w,150,150,15),0,1.5)/1.5; cr=nd.gaussian_filter(cr,1)   # fine creases
    H=.42+.20*peb-.20*cr
    S=6; im=Image.new('L',(w,h),0); d=ImageDraw.Draw(im)                         # pressed frame lines and corner ornaments
    for m,t in((96,9),(122,4)): d.rounded_rectangle((m,m,w-m,h-m),radius=34,outline=255,width=t)
    for cx,cy,sx,sy in((122,122,1,1),(w-122,122,-1,1),(122,h-122,1,-1),(w-122,h-122,-1,-1)):
        for r in(70,104,138): d.arc((cx-r,cy-r,cx+r,cy+r),*( (0,90) if sx>0 and sy>0 else (90,180) if sy>0 else (270,360) if sx>0 else (180,270)),fill=255,width=5)
    fr=np.asarray(im).astype(np.float32)/255
    t=np.zeros((h,w),np.float32); put(t,mask('cover',w=900),w/2,h*.43)
    pw=Image.new('L',(w,h),0); d=ImageDraw.Draw(pw); cx,cy=w/2,h*.665             # a cat's paw print under the name
    d.ellipse((cx-62,cy-12,cx+62,cy+82),fill=255)
    for dx,dy,rx,ry in((-88,-26,25,34),(-34,-74,27,38),(34,-74,27,38),(88,-26,25,34)): d.ellipse((cx+dx-rx,cy+dy-ry,cx+dx+rx,cy+dy+ry),fill=255)
    gold=np.maximum(np.maximum(t,np.asarray(pw).astype(np.float32)/255),fr); g=nd.gaussian_filter(gold,1.1)
    H=H*(1-g*.75)-.22*nd.gaussian_filter(gold,2.2)*1.0+.12*g
    st=Image.new('L',(w,h),0); d=ImageDraw.Draw(st)                              # stitches round the edge
    for x in range(60,w-50,44): d.line((x,46,x+26,46),fill=255,width=9); d.line((x,h-46,x+26,h-46),fill=255,width=9)
    for y in range(60,h-50,44): d.line((46,y,46,y+26),fill=255,width=9); d.line((w-46,y,w-46,y+26),fill=255,width=9)
    st=nd.gaussian_filter(np.asarray(st).astype(np.float32)/255,1.6); H+=.30*st
    base=np.array([104,56,28],np.float32); col=base*(1+.10*lo[...,None]*.6)*(0.80+.34*peb[...,None])*(1-.35*cr[...,None])
    wear=np.clip(nd.gaussian_filter(np.pad(np.zeros((h-60,w-60)),30,constant_values=1.),26),0,1)[...,None]*(.5+.25*lo[...,None]); col=col*(1+.55*np.clip(wear,0,1))
    col=col*(1-g[...,None]*.92)+np.array([214,164,86])*(g*.92)[...,None]*(.86+.14*q[...,None])
    col=col*(1-st[...,None])+np.array([205,170,118])*st[...,None]
    save(col,'cover.jpg',91); save(np.stack([H*255,g*255,st*255],-1),'coverh.jpg',92)

def page():
    h,w=2560,1792; c=128                               # 14 × 20 cm at 128 px/cm
    f=noise(h,w,1.3,5,21)*.35+noise(h,w,6,1.6,22)*.3+noise(h,w,90,90,23)*.6+noise(h,w,.8,.8,24)*.45
    col=np.ones((h,w,3),np.float32)*np.array([239,226,196])+f[...,None]*np.array([2.4,2.6,3.0])
    yy,xx=np.mgrid[0:h,0:w].astype(np.float32); e=np.minimum(np.minimum(xx,w-xx),np.minimum(yy,h-yy))/c
    age=np.exp(-e/1.1)*(1+.25*noise(h,w,60,60,25)); col-=age[...,None]*np.array([20,30,44])
    r=np.random.default_rng(5)
    for _ in range(46):                                # a few foxing spots
        x,y,s=r.uniform(0,w),r.uniform(0,h),r.uniform(3,14); a=r.uniform(.05,.20); y0,y1,x0,x1=[int(v) for v in(max(y-60,0),min(y+60,h),max(x-60,0),min(x+60,w))]
        col[y0:y1,x0:x1]-=(a*np.exp(-((xx[y0:y1,x0:x1]-x)**2+(yy[y0:y1,x0:x1]-y)**2)/(2*s*s)))[...,None]*np.array([40,58,70])
    ln=np.zeros((h,w),np.float32)
    for i in range(24): y=int((1.9+i*.78)*c); ln[y-1:y+2,int(.45*c):int(13.75*c)]=[[.6],[1],[.6]]
    ln*=np.clip(.78+.22*noise(h,w,2,26,26),0,1); col=col*(1-.62*ln[...,None])+np.array([150,172,188])*(.62*ln)[...,None]
    m=np.zeros((h,w),np.float32); m[int(.3*c):int(19.7*c),int(13.42*c)-2:int(13.42*c)+2]=1; m*=np.clip(.8+.2*noise(h,w,26,2,27),0,1); col=col*(1-.6*m[...,None])+np.array([206,130,112])*(.6*m)[...,None]
    save(col,'page.jpg',92)

LON0,LAT0,KX=9.3,33.17,.735; KY=KX/np.cos(np.radians(27)); PX,PY=1.15,4.1
def cm(lon,lat): return PX+(lon-LON0)*KX, PY+(LAT0-lat)*KY
def rings(code,ne):
    g=[f for f in ne['features'] if f['properties'].get('ADM0_A3')==code][0]['geometry']; return [np.array(p[0]) for p in (g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']])]
def order_paint(shape,pts,width,vary=0,seed=1,dash=None):   # a pen line: coverage and the order it was drawn in
    ss=2; H,W=shape; cov=Image.new('L',(W*ss,H*ss),0); d=ImageDraw.Draw(cov)
    seg=np.hypot(*np.diff(pts,axis=0).T); L=np.r_[0,np.cumsum(seg)]; n=int(L[-1]/1.2)+2; s=np.linspace(0,L[-1],n)
    x=np.interp(s,L,pts[:,0]); y=np.interp(s,L,pts[:,1]); r=np.random.default_rng(seed); wob=nd.gaussian_filter1d(r.standard_normal(n),22,mode='nearest'); wob/=wob.std()+1e-6
    j=nd.gaussian_filter1d(r.standard_normal((2,n)),16,axis=1,mode='nearest'); j=j/(j.std()+1e-6)*width*.16; x=x+j[0]; y=y+j[1]
    wd=width*(1+vary*np.clip(wob,-1.6,1.6)); lab=np.zeros(shape,np.float32)
    for i in range(n):
        if dash and (s[i]%(dash[0]+dash[1]))>dash[0]: continue
        R=wd[i]*ss/2; d.ellipse((x[i]*ss-R,y[i]*ss-R,x[i]*ss+R,y[i]*ss+R),fill=255)
    cov=np.asarray(cov.resize((W,H),Image.LANCZOS)).astype(np.float32)/255
    ix=np.clip(np.round(x).astype(int),0,W-1); iy=np.clip(np.round(y).astype(int),0,H-1); on=np.zeros(shape,bool); on[iy,ix]=True; lab[iy,ix]=s/L[-1]
    return cov,lab,on,(x,y,s/L[-1])
class Layer:
    def __init__(s,h,w): s.c=np.zeros((h,w),np.float32); s.o=np.zeros((h,w),np.float32); s.g=np.zeros((h,w),np.float32); s.z=s.c.shape
    def line(s,gid,pts,width,**k):
        cov,lab,on,tr=order_paint(s.z,pts,width,**k); near=cov>.004
        idx=nd.distance_transform_edt(~on,return_distances=False,return_indices=True); o=lab[idx[0],idx[1]]; s.add(gid,cov,o); return tr
    def add(s,gid,cov,o=0.):
        m=cov>s.c+1e-4; s.o=np.where(m,o,s.o); s.g=np.where(m,gid,s.g); s.c=np.maximum(s.c,cov)
    def done(s,name):
        idx=nd.distance_transform_edt(s.c<=.004,return_distances=False,return_indices=True); s.o=s.o[idx[0],idx[1]]; s.g=s.g[idx[0],idx[1]]      # carry the order past the ink's edge
        save(np.stack([s.c*255,s.o*255,s.g*16+8],-1),name)
def letters(l,gid,n,hpx,cx,cy,rtl=True,halo=0):
    m=np.zeros(l.z,np.float32); b=put(m,mask(n,h=hpx),cx,cy); 
    if halo: l.c*=1-np.clip(nd.gaussian_filter(nd.maximum_filter(m,halo),halo*.35)*1.3,0,1)
    x=np.arange(l.z[1])[None]; o=np.clip((b[3]-x)/(b[3]-b[2]),0,1); l.add(gid,m,np.broadcast_to(o,l.z)); return b

def ink(which):
    ne=json.load(open('/tmp/claude-0/s/349749445128/scratchpad/geo/ne50.json')); ly=rings('LBY',ne)[0]; eg=max(rings('EGY',ne),key=len); tn=max(rings('TUN',ne),key=len)
    i0=np.argmin(np.hypot(ly[:,0]-11.5,ly[:,1]-33.17)); i1=np.argmin(np.hypot(ly[:,0]-25.15,ly[:,1]-31.66)); P=np.roll(ly[:-1],-i0,axis=0); k=(i1-i0)%len(P)
    a,b=P[:k+1],np.vstack([P[k:],P[:1]]); coast,land=(a,b) if a[:,1].mean()>b[:,1].mean() else (b[::-1],a[::-1])
    T={}
    if which=='A': c,h,w,ox,oy=128,2560,1792,0.,0.
    else:
        jx,jy=cm(24.7478,31.9706); tx,ty=cm(23.961,32.076); c=460; w,h=2048,2304; ox,oy=(jx+tx)/2-w/c/2+.1,jy-h/c*.47
    U=lambda q:np.stack([(cm(q[:,0],q[:,1])[0]-ox)*c,(cm(q[:,0],q[:,1])[1]-oy)*c],-1)
    pol=Image.new('L',(w,h),0); d=ImageDraw.Draw(pol); d.polygon([tuple(p) for p in U(ly)],fill=255); L0=np.asarray(pol).astype(np.float32)/255
    al=Image.new('L',(w,h),0); d=ImageDraw.Draw(al)
    for co in('LBY','EGY','TUN','DZA','TCD','NER','SDN'):
        for q in rings(co,ne): d.polygon([tuple(p) for p in U(q)],fill=255)
    AL=np.asarray(al)>127; sea=nd.distance_transform_edt(~AL)/c
    edge=nd.distance_transform_edt(L0>.5)/c
    l=Layer(h,w); xx=np.arange(w)[None]/c+ox; yy=np.arange(h)[:,None]/c+oy
    if which=='A':
        near=np.clip((13.35-xx)/.8,0,1)*np.clip((xx-.55)/.9,0,1)*np.clip((yy-2.6)/.8,0,1)
        for n,(dst,wd) in enumerate(((.13,.020),(.29,.016),(.49,.013),(.74,.010))):   # engraved water lines off the coast
            v=np.clip(1-np.abs(sea-dst)/wd,0,1)*(.62-.11*n)*near; l.add(3,v.astype(np.float32),n/4+.1)
        T['coast']=l.line(1,U(coast),.062*c,vary=.22,seed=3); T['land']=l.line(2,U(land),.036*c,vary=.15,seed=4,dash=(.17*c,.10*c))
        letters(l,4,'libya',1.15*c,(cm(17.3,27.2)[0])*c,(cm(17.3,27.2)[1])*c); letters(l,6,'sea',.62*c,cm(18.2,33.9)[0]*c,cm(18.2,33.7)[1]*c,halo=21)
        bx,by=cm(20.07,32.12); letters(l,5,'bengh',.50*c,(bx+.62)*c,(by+.52)*c); yy2,xx2=np.mgrid[0:h,0:w]; l.add(5,np.clip(7.5-np.hypot(xx2-bx*c,yy2-by*c),0,1).astype(np.float32),0)
        # the year, big, in the empty quarter under the west: revealed along each digit's own stroke
        Y=mask('year',w=int(5.3*c)); m=np.zeros((h,w),np.float32); bb=put(m,Y,4.15*c,16.35*c); T['ybox']=bb
        lab,n=nd.label(Y>.35); ob=nd.find_objects(lab); ds=sorted([o for o in ob if (o[0].stop-o[0].start)>.35*Y.shape[0]],key=lambda o:o[1].start)
        paths=[]; so=np.zeros((h,w),np.float32); on=np.zeros((h,w),bool); tot=0; N=[]
        SH=dict(one=[(.62,.0),(.55,.3),(.52,.65),(.38,1.)],eight=[(.02,.98),(.24,.6),(.44,.06),(.6,.3),(.78,.7),(.98,.98)],five=[(.52,.04),(.2,.36),(.06,.68),(.3,.95),(.62,.95),(.94,.72),(.84,.34),(.5,.04)])
        for o,kd in zip(ds,('one','eight','five','eight')):
            q=np.array(SH[kd]); q=np.stack([bb[2]+o[1].start+q[:,0]*(o[1].stop-o[1].start),bb[0]+o[0].start+q[:,1]*(o[0].stop-o[0].start)],-1); t=np.linspace(0,len(q)-1,160); from scipy.interpolate import CubicSpline
            paths.append(np.stack([CubicSpline(range(len(q)),q[:,0])(t),CubicSpline(range(len(q)),q[:,1])(t)],-1))
        own=np.zeros((h,w),int)
        for di,p in enumerate(paths):
            ii=np.clip(p.round().astype(int),0,[w-1,h-1]); on[ii[:,1],ii[:,0]]=True; so[ii[:,1],ii[:,0]]=(di+np.linspace(0,1,len(p))*.86)/len(paths); 
        idx=nd.distance_transform_edt(~on,return_distances=False,return_indices=True); l.add(7,m,so[idx[0],idx[1]])
        T['year']=[(p/c).tolist() for p in paths]
        T['under']=l.line(8,np.array([[6.9*c,18.02*c],[5.6*c,17.93*c],[4.2*c,18.03*c],[2.8*c,17.95*c],[1.5*c,18.06*c]]),.115*c,vary=.25,seed=9)
        save(np.stack([L0*255,np.clip(edge/1.0,0,1)*255,np.clip(sea/1.2,0,1)*255],-1),'landA.jpg',92); l.done('inkA.png')
    else:
        for n,(dst,wd) in enumerate(((.050,.0085),(.115,.0072),(.195,.0062),(.295,.0052),(.415,.0042))):
            l.add(3,(np.clip(1-np.abs(sea-dst)/wd,0,1)*(.66-.10*n)).astype(np.float32),n/5)
        egc=eg[(eg[:,1]>30.8)&(eg[:,0]<27.5)]; egc=egc[np.argsort(egc[:,0])]; egc=egc[egc[:,1]>31.2-(egc[:,0]-25)*.12]
        l.line(1,U(np.vstack([coast[coast[:,0]>21.5],egc])),.0235*c,vary=.26,seed=3); l.line(2,U(land[land[:,1]>27.5]),.017*c,vary=.15,seed=4,dash=(.075*c,.045*c))
        save(np.stack([L0*255,np.clip(edge/.45,0,1)*255,np.clip(sea/.6,0,1)*255],-1),'landB.jpg',92); l.done('inkB.png')
        k=Layer(h,w); J=np.array([(jx-ox)*c,(jy-oy)*c]); B=np.array([(tx-ox)*c,(ty-oy)*c]); Y2,X2=np.mgrid[0:h,0:w]
        ds=np.linspace(0,1,40)[:,None]; mid=(J+B)/2+np.array([0,.34*c]); arc=(1-ds)**2*J+2*ds*(1-ds)*mid+ds**2*B; sel=arc[(np.hypot(*(arc-J).T)>.20*c)&(np.hypot(*(arc-B).T)>.09*c)]
        T['link']=k.line(13,sel,.017*c,vary=.1,seed=6,dash=(.052*c,.040*c))
        letters(k,12,'janz',.30*c,J[0]-.66*c,J[1]+.47*c); letters(k,15,'tobr',.29*c,B[0]-.14*c,B[1]-.34*c)
        k.add(14,np.clip(.040*c-np.hypot(X2-B[0],Y2-B[1]),0,1).astype(np.float32)); k.add(10,np.clip(.052*c-np.hypot(X2-J[0],Y2-J[1]),0,1).astype(np.float32))
        th=np.linspace(-.5,2*np.pi+.12,90); rr=.155*c*(1+.05*np.sin(th*1.7)+.035*(th/6)); T['ring']=k.line(11,np.stack([J[0]+rr*np.cos(th)*1.08,J[1]+rr*np.sin(th)*.94],-1),.026*c,vary=.22,seed=8); k.done('markB.png')
        T['J']=[jx,jy]; T['T']=[tx,ty]; T['box']=[ox,oy,w/c,h/c]
    J={}
    for n,v in T.items():
        if isinstance(v,tuple) and len(v)==3 and hasattr(v[0],'shape'):
            s=np.linspace(0,len(v[0])-1,160).astype(int); J[n]=[[round(float(v[0][i])/c+ox,4),round(float(v[1][i])/c+oy,4)] for i in s]
        else: J[n]=v
    json.dump(J,open('cache/paths%s.json'%which,'w'),default=lambda o:[int(x) for x in o] if isinstance(o,tuple) else float(o))

def photo():
    im=Image.open('assets/img/portrait.jpg').convert('RGB').crop((0,0,480,615)); W,H=1160,1486; a=np.asarray(im.resize((W,H),Image.LANCZOS)).astype(np.float32)   # the photograph as it is, enlarged
    b=100; h,w=H+b+240,W+2*b; col=np.ones((h,w,3),np.float32)*np.array([241,232,212])+noise(h,w,1.2,1.2,31)[...,None]*2.2+noise(h,w,120,120,32)[...,None]*2.0
    a=a+noise(H,W,.9,.9,33)[...,None]*3.0; col[b:b+H,b:b+W]=a
    yy,xx=np.mgrid[0:h,0:w].astype(np.float32); e=np.minimum(np.minimum(xx,w-xx),np.minimum(yy,h-yy)); col-=(np.exp(-e/40)*18)[...,None]*np.array([.7,1,1.4]); save(col,'photo.jpg',93); print(w,h)
def note():
    im=Image.open('assets/img/ten-dinar-front.jpg').convert('RGB'); im.resize((2048,round(743*2048/1500)),Image.LANCZOS).save(OUT+'note.jpg',quality=94); w,h=1500,743; l=Layer(h,w)
    def ring(cx,cy,rx,ry,sd): th=np.linspace(-.42,2*np.pi+.16,120); g=1+.03*np.sin(th*1.3)+.045*(th/6.3); return np.stack([cx+rx*g*np.cos(th),cy+ry*g*np.sin(th)],-1)
    l.line(1,ring(595,255,226,240,1),14,vary=.24,seed=41); k=Layer(h,w); l.line(2,ring(935,402,222,74,2),12,vary=.24,seed=42); l.done('noteink.png')
def tag():
    w,h=1280,420; col=np.ones((h,w,3),np.float32)*np.array([243,230,200])+noise(h,w,1.2,4,51)[...,None]*3+noise(h,w,80,80,52)[...,None]*3; m=np.zeros((h,w),np.float32); put(m,mask('lion',h=290),w/2,h*.51)
    col=col*(1-m[...,None]*.95)+np.array([74,44,20])*(m*.95)[...,None]; save(col,'tag.jpg',93)
F=dict(wood=wood,leather=leather,page=page,inkA=lambda:ink('A'),inkB=lambda:ink('B'),photo=photo,note=note,tag=tag); F[sys.argv[1]]()
