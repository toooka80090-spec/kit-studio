from PIL import Image, ImageDraw, ImageFont, ImageFilter
import json
FT='/root/shorts/fonts/Lalezar-Regular.ttf'
def font(s): return ImageFont.truetype(FT, s, layout_engine=ImageFont.Layout.RAQM)
def cap(name, txt, size=86, hl=None, y=1390):
    im=Image.new('RGBA',(1080,1920),(0,0,0,0)); d=ImageDraw.Draw(im); f=font(size)
    bb=d.textbbox((0,0),txt,font=f,direction='rtl',stroke_width=9)
    while bb[2]-bb[0] > 1000: size-=4; f=font(size); bb=d.textbbox((0,0),txt,font=f,direction='rtl',stroke_width=9)
    w=bb[2]-bb[0]; h=bb[3]-bb[1]
    x=540-w//2-bb[0]; yy=y-h//2-bb[1]
    sh=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(sh).text((x+5,yy+7),txt,font=f,direction='rtl',fill=(0,0,0,150),stroke_width=9,stroke_fill=(0,0,0,150)); sh=sh.filter(ImageFilter.GaussianBlur(5)); im.alpha_composite(sh)
    d.text((x,yy),txt,font=f,direction='rtl',fill=hl or 'white',stroke_width=9,stroke_fill=(20,16,12))
    im.save(f'work/ovv/{name}.png')
def tag(name, title, sub, col):
    im=Image.new('RGBA',(1080,1920),(0,0,0,0)); d=ImageDraw.Draw(im); f1=font(70); f2=font(44)
    b1=d.textbbox((0,0),title,font=f1,direction='rtl'); b2=d.textbbox((0,0),sub,font=f2,direction='rtl')
    w=max(b1[2]-b1[0],b2[2]-b2[0])+90; x1=1080-40; x0=x1-w; y0=1080; y1=y0+175
    d.rounded_rectangle((x0,y0,x1,y1),radius=26,fill=(24,20,28,235)); d.rounded_rectangle((x1-18,y0,x1,y1),radius=9,fill=col)
    d.text((x1-45-(b1[2]-b1[0])-b1[0],y0+18-b1[1]+8),title,font=f1,direction='rtl',fill=col)
    d.text((x1-45-(b2[2]-b2[0])-b2[0],y0+105-b2[1]),sub,font=f2,direction='rtl',fill=(240,236,228))
    im.save(f'work/ovv/{name}.png')
C=[('n1','لو إنت متابعنا..',0.05,1.2),('n2','أكيد عارف مين دول!',1.3,2.75),('n3','بس عمرك ما شفت هما بيعملوا إيه..',2.85,4.75),('n4','ورا الكاميرا!',4.75,5.85),
   ('d1','أكشن!',6.3,6.95),('e1','لسه ببيّض!',9.62,11.2),('e2','يووه.. هو كل شوية؟!',12.2,14.3),
   ('b1','هاكل سيجارة.. وأشرب بيرة',16.3,18.6),('b2','عريف في الجيش البولندي.. لو سمحت!',19.1,21.4),
   ('s1','أنا لسه مفتحتش المكتبة',23.3,26.2),('k1','أنا لسه مخدتش التعويض؟!',28.1,30.7),('k2','ستين ألف بيزوووو!',30.8,32.0),('p1','اقفلوا البااااب!',35.0,37.9)]
for n,txt,a,b in C:
    big = n in ('d1','n4','k2','p1')
    cap(n,txt,size=118 if big else 84,hl=(255,214,58) if big else None)
T=[('t1','الإيمو','نجمة «حرب الإيمو» ١٩٣٢',(240,138,176),9.3,11.6),('t2','العريف فويتك','الدب اللي اتجنّد في الجيش',(122,168,90),16.2,18.4),
   ('t3','طانيجوتشي','القائد اللي بقى بياع كتب',(240,200,58),23.25,25.6),('t4','ريمونتيل','صاحب «حرب الحلويات»',(244,184,200),28.0,30.3),('t5','نابليون','ضيف.. محدش عزمه',(90,130,220),35.0,37.0)]
for n,a,b2,col,_,_ in T: tag(n,a,b2,col)
json.dump({'caps':[(n,a,b) for n,_,a,b in C],'tags':[(n,a,b) for n,_,_,_,a,b in T]},open('work/ovv/ov.json','w'))

cap('hook','ورا الكواليس!',size=165,hl=(255,214,58),y=520)
cap('hook2','نجوم القناة',size=95,y=680)
