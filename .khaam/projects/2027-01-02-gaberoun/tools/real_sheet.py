# python3 -I tools/real_sheet.py : one sheet of the real pictures, whole, with their true names
import os
from PIL import Image, ImageDraw, ImageFont
F=lambda s,f='display':ImageFont.truetype(f'assets/fonts/{f}.ttf',s); k=dict(direction='rtl',language='ar')
L=[('gaberoun.jpg','بحيرة قبرعون','صورة حقيقية'),('umm-al-maa.jpg','بحيرة أم الماء، جارة قبرعون','صورة حقيقية، ٢٠٠٥'),
   ('space-near.jpg','قبرعون ونخلها من الفضاء','صورة حقيقية، ٢٠١٧'),('space-lakes.jpg','البحيرات وسط رملة أوباري','صورة حقيقية، ٢٠١٧'),
   ('lake-1826.jpg','بحيرة من بحيرات الدود','رسمة رحّالة، مطبوعة في ١٨٢٦'),('artemia-real.jpg','«الدود» بحق: جمبري صغير','صورة حقيقية من متحف'),('artemia-1840.jpg','«الدود» مكبّر','رسمة علمية من ١٨٤٠')]
L=[x for x in L if os.path.exists('assets/img/'+x[0])]
W,H,G,R,T=900,780,40,170,190; c=2; rows=(len(L)+1)//2
o=Image.new('RGB',(c*W+(c+1)*G,T+rows*(H+R)+G),'#fff3d6'); d=ImageDraw.Draw(o); d.text((o.width/2,T/2),'الصور الحقيقية لفيديو قبرعون',font=F(92),fill='#5a3a1e',anchor='mm',**k)
for i,(f,a,b) in enumerate(L):
    x=o.width-G-W-(i%c)*(W+G); y=T+(i//c)*(H+R)
    if i==len(L)-1 and len(L)%2: x=(o.width-W)//2
    im=Image.open('assets/img/'+f).convert('RGB'); s=min((W-24)/im.width,(H-24)/im.height); im=im.resize((int(im.width*s),int(im.height*s)),Image.LANCZOS)
    px,py=x+(W-im.width)//2,y+(H-im.height)//2; d.rectangle((px-12,py-12,px+im.width+11,py+im.height+11),fill='white',outline='#e0b96a',width=3); o.paste(im,(px,py))
    d.text((x+W/2,y+H+40),a,font=F(54),fill='#b8322a',anchor='mm',**k); d.text((x+W/2,y+H+104),b,font=F(38,'text'),fill='#5a3a1e',anchor='mm',**k)
os.makedirs('renders/stills',exist_ok=True); p='renders/stills/قبرعون - الصور الحقيقية.jpg'; o.save(p,quality=90); print(p,o.size,len(L))
