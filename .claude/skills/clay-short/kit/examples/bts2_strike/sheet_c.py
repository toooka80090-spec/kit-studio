import sys
from PIL import Image
m=sys.argv[1]; ks=open('work/ss_all.txt').read().split(','); w,h,n=(400,225,5) if m=='wide' else (200,356,10)
s=Image.new('RGB',(w*n,h*((len(ks)+n-1)//n)))
for i,k in enumerate(ks): s.paste(Image.open(f'stills/c_{m}/k{int(k):04d}.png').convert('RGB').resize((w,h)),((i%n)*w,(i//n)*h))
s.save(f'work/sheet_{m}.png')
