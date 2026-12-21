from PIL import Image
s=Image.new('RGB',(1500,2667))
for k in range(9): s.paste(Image.open(f'stills/k{k:04d}.png').convert('RGB').resize((500,889)),((k%3)*500,(k//3)*889))
s.save('work/sheet.png')
