# Landsat 8 (USGS/NASA, public domain): two clear spring-2016 scenes -> one true-colour photo of the Barqa coast, UTM 34N
import numpy as np, time
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
t=time.time(); F=3; PX=30*F
def load(d,x0,y0):  # corner = centre of the UL pixel
    out=[]
    for b in (4,3,2):
        a=np.asarray(Image.open(f'{d}/B{b}.TIF')).astype(np.float32); h,w=a.shape[0]//F*F,a.shape[1]//F*F
        a=a[:h,:w]; m=(a>0); s=a.reshape(h//F,F,w//F,F).sum((1,3)); n=m.reshape(h//F,F,w//F,F).sum((1,3))
        out.append(np.where(n>F*F*0.9,s/np.maximum(n,1),0))
    return np.stack(out,-1),x0,y0
E,ex,ey=load('ls8',468000,3787200); W,wx,wy=load('ls8w',322500,3788400)
sun={'E':50.6095,'W':58.7963}
def refl(a,s): return np.where(a>0,(a*2e-5-0.1)/np.sin(np.radians(s)),np.nan)
E=refl(E,sun['E']); W=refl(W,sun['W'])
X0,X1,Y1,Y0=431000,659500,3686800,3586600   # west, east, north, south
nx,ny=int((X1-X0)/PX),int((Y1-Y0)/PX)
def place(a,ax,ay):
    o=np.full((ny,nx,3),np.nan,np.float32); r=np.round((ay-(Y1-np.arange(ny)*PX))/PX).astype(int); c=np.round(((X0+np.arange(nx)*PX)-ax)/PX).astype(int)
    rr=(r>=0)&(r<a.shape[0]); cc=(c>=0)&(c<a.shape[1]); o[np.ix_(rr,cc)]=a[np.ix_(r[rr],c[cc])]; return o
Eo,Wo=place(E,ex,ey).astype(np.float64),place(W,wx,wy).astype(np.float64)
for q in (Eo,Wo): q[~np.isfinite(q).all(-1)]=np.nan
both=np.isfinite(Eo).all(-1)&np.isfinite(Wo).all(-1); print('overlap px',both.sum())
for k in range(3): # match the west scene to the east one on their overlap
    e,w=Eo[...,k][both],Wo[...,k][both]; A=np.polyfit(w,e,1); print(k,A); Wo[...,k]=Wo[...,k]*A[0]+A[1]
dist=np.cumsum(~np.isnan(Eo[...,0]),1).astype(np.float32); al=np.clip(dist/260,0,1)  # feather from the east scene's left edge
al=np.where(np.isnan(Eo[...,0]),0,np.where(np.isnan(Wo[...,0]),1,al))[...,None]
M=np.nan_to_num(Eo)*al+np.nan_to_num(Wo)*(1-al); ok=~(np.isnan(Eo[...,0])&np.isnan(Wo[...,0]))
print('filled',ok.mean(), M.shape); np.save('mosaic.npy',M.astype(np.float32)); np.save('mosaic_ok.npy',ok)
sea=np.median(M[60:200].reshape(-1,3),0); print('sea',sea)
v=np.clip((M-sea*0.72)/(0.31-sea*0.72),0,1)**(1/1.9)
l=v.mean(-1,keepdims=True); v=np.clip(l+(v-l)*1.15,0,1)
print('holes',(~ok).sum())
Image.fromarray((v*255).astype(np.uint8)).save('barqa_sat.png'); im=Image.open('barqa_sat.png'); print(im.size); im.resize((1500,int(1500*im.height/im.width))).save('barqa_s.jpg',quality=88)
