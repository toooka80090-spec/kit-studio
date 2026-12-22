from PIL import Image,ImageDraw,ImageFont
f=lambda s:ImageFont.truetype('web/Lalezar-Regular.ttf',s)
ks=[(0,'0 ث'),(17,'0.7 ث'),(31,'1.3 ث'),(60,'2.5 ث')]; W,H=540,960
s=Image.new('RGB',(W*5+120,H+130),'#1b1440'); d=ImageDraw.Draw(s)
def tx(x,y,t,z,c='white',sw=0): d.text((x,y),t,font=f(z),fill=c,anchor='mm',direction='rtl',stroke_width=sw,stroke_fill='#15100c')
for i,(k,l) in enumerate(ks+[(80,'فريق الحلقة')]):
    x=20+i*(W+20); s.paste(Image.open(f'stills/op/k{k:04d}.png').convert('RGB').resize((W,H)),(x,20)); tx(x+W//2,H+75,l,54,'#ffd83a')
    if k<17: pass
    if k<80: tx(x+W//2,20+(870 if k<30 else 110),'سرق التاج.. وعفا عنه!',58,'#ffe23a',7)
s.save('out/opening_board.png')
