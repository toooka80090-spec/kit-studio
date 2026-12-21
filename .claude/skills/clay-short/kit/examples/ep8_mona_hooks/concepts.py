from PIL import Image, ImageDraw, ImageFont
F=lambda s: ImageFont.truetype('/root/shorts/fonts/Lalezar-Regular.ttf',s,layout_engine=ImageFont.Layout.RAQM)
T=[('A','سرق أشهر لوحة في الدنيا!'),('B','البوليس كان جنبها!'),('C','خرج بيها من الباب!')]
N=['الخطف','تحت البوليس','خروج عادي']
for i,(l,t) in enumerate(T):
    s=Image.new('RGB',(1720,1130),(24,28,58)); d=ImageDraw.Draw(s)
    d.text((860,60),f'الافتتاحية {l}: {N[i]}',font=F(66),fill=(255,214,58),anchor='mm',direction='rtl')
    for b in range(3):
        im=Image.open(f'stills/k{i*3+b:04d}.png').convert('RGB'); q=ImageDraw.Draw(im); sz=130; f=F(sz)
        while q.textlength(t,font=f,direction='rtl')>940: sz-=4; f=F(sz)
        q.text((540,150),t,font=f,fill=(255,214,58),stroke_width=14,stroke_fill=(20,16,40),anchor='mm',direction='rtl')
        x=20+b*570; s.paste(im.resize((540,960),Image.LANCZOS),(x,120)); d.text((x+270,1105),['أول فريم','٠.٧ ثانية','١.٥ ثانية'][b],font=F(36),fill='white',anchor='mm',direction='rtl')
    s.save(f'out/opening_{l}.jpg',quality=93)
