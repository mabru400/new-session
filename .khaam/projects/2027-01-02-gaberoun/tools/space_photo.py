# the two space pictures: python3 -I space_photo.py LAT LON WIDTH_M HEIGHT_M OUT DX DY, run where ls/B2,B3,B4,B8.tif of LC08_L1TP_187041_20170726 are
# natural look: same stretch for the three bands on real reflectance, haze (path radiance) removed
import math,sys,numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
def utm(lat,lon,lon0=15.0):
    a=6378137.0;f=1/298.257223563;e2=f*(2-f);k=0.9996;p=math.radians(lat);l=math.radians(lon-lon0)
    N=a/math.sqrt(1-e2*math.sin(p)**2);T=math.tan(p)**2;ep=e2/(1-e2);C=ep*math.cos(p)**2;A=l*math.cos(p)
    M=a*((1-e2/4-3*e2**2/64-5*e2**3/256)*p-(3*e2/8+3*e2**2/32+45*e2**3/1024)*math.sin(2*p)+(15*e2**2/256+45*e2**3/1024)*math.sin(4*p)-(35*e2**3/3072)*math.sin(6*p))
    return 500000+k*N*(A+(1-T+C)*A**3/6),k*(M+N*math.tan(p)*(A*A/2+(5-T+9*C+4*C*C)*A**4/24))
lat,lon,w,h,out,dx,dy=float(sys.argv[1]),float(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4]),sys.argv[5],float(sys.argv[6]),float(sys.argv[7])
x,y=utm(lat,lon); x+=dx; y+=dy; ulx,uly=307500.0,3151200.0
def crop(b,res):
    im=Image.open(f'ls/{b}.tif'); c=(x-ulx)/res; r=(uly-y)/res
    return np.asarray(im.crop((int(c-w/2/res),int(r-h/2/res),int(c-w/2/res)+int(w/res),int(r-h/2/res)+int(h/res))).convert('I'),dtype=np.float32)*2e-5-0.1
P=crop('B8',15); H,W=P.shape
up=lambda a:np.asarray(Image.fromarray(a).resize((W,H),Image.BICUBIC),dtype=np.float32)
R,G,B=(up(crop(b,30)) for b in ('B4','B3','B2')); k=np.clip(P/np.maximum((R+G)/2,.01),.6,1.5)
S=np.stack([(R*k-.03),(G*k-.05),(B*k-.085)],-1)
hi=np.percentile(S[...,0],99.5); S=np.clip(S/hi,0,1)**(1/1.7)
Image.fromarray((S*255).astype('uint8')).save(out,quality=96); print(out,W,H)
