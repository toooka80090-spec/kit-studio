from PIL import Image, ImageDraw, ImageFont
FT='/root/shorts/fonts/Lalezar-Regular.ttf'; F=lambda s: ImageFont.truetype(FT,s,layout_engine=ImageFont.Layout.RAQM)
def c(dr,t,s,cx,y,fill,stroke=0,sf=(18,14,30)):
    f=F(s); bb=dr.textbbox((0,0),t,font=f,direction='rtl',stroke_width=stroke); dr.text((cx-(bb[2]-bb[0])//2-bb[0],y-bb[1]),t,font=f,direction='rtl',fill=fill,stroke_width=stroke,stroke_fill=sf)
BG=(24,10,44)
im=Image.open('frames/k4506.png').convert('RGB'); d=ImageDraw.Draw(im); d.rectangle((752,192,1168,350),fill=BG); c(d,'المشتركين الجداد',36,960,200,(214,206,240)); c(d,'؟',118,960,238,(255,214,58))
s=1.22; im=im.resize((int(1920*s),int(1080*s)),Image.LANCZOS); x0=(im.width-1920)//2; im=im.crop((x0,140,x0+1920,1220)).resize((1280,720),Image.LANCZOS); d=ImageDraw.Draw(im)
c(d,'إضراب!',165,1035,40,(255,214,58),13); c(d,'نجوم القناة',72,250,50,(255,255,255),9); c(d,'عايزين إجازة',72,250,140,(255,255,255),9); im.save('out/thumbnail_16x9.jpg',quality=94)
im=Image.open('stills/th/k0030.png').convert('RGB'); d=ImageDraw.Draw(im); d.rectangle((255,793,811,1010),fill=BG); c(d,'المشتركين الجداد',56,533,806,(214,206,240)); c(d,'؟',150,533,862,(255,214,58))
c(d,'إضراب!',290,540,150,(255,214,58),18); c(d,'نجوم القناة عايزين إجازة',118,540,520,(255,255,255),13); im.save('out/thumbnail_vertical.jpg',quality=94)
a=Image.open('out/thumbnail_16x9.jpg'); b=Image.open('out/thumbnail_vertical.jpg').resize((405,720)); z=Image.new('RGB',(1685,720)); z.paste(a,(0,0)); z.paste(b,(1280,0)); z.save('work/th.png')
