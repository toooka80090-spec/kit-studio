rm -rf stills/a; mkdir -p stills/a; node render_v.mjs stills/a "$1" 2>&1 | grep -E "ERR|PAGE" | head -5; python3 -c "
from PIL import Image,ImageDraw
import os
fs=sorted(os.listdir('stills/a'))
W,H=216,384
sh=Image.new('RGB',(W*8,H*((len(fs)+7)//8)))
for i,f in enumerate(fs):
  im=Image.open('stills/a/'+f).convert('RGB').resize((W,H)); ImageDraw.Draw(im).text((5,5),f,fill='yellow'); sh.paste(im,((i%8)*W,(i//8)*H))
sh.save('stills/sheet.jpg')"
