from PIL import Image, ImageDraw, ImageFont, ImageFilter
import json, os
V=os.environ.get('V')=='1'
OD='work/ovv' if V else 'work/ov'
os.makedirs(OD,exist_ok=True)
E=json.load(open('web/tl.json'))['ev']; T=lambda n:E[n]['t']; TE=lambda n:E[n]['e']
FT='/root/shorts/fonts/Lalezar-Regular.ttf'
def font(s): return ImageFont.truetype(FT, s, layout_engine=ImageFont.Layout.RAQM)
def cap(name, txt, size=80, hl=None, y=None):
    y = y or (1450 if V else 950)
    im=Image.new('RGBA',((1080,1920) if V else (1920,1080)),(0,0,0,0)); d=ImageDraw.Draw(im); f=font(size)
    bb=d.textbbox((0,0),txt,font=f,direction='rtl',stroke_width=9)
    while bb[2]-bb[0] > (960 if V else 1700): size-=4; f=font(size); bb=d.textbbox((0,0),txt,font=f,direction='rtl',stroke_width=9)
    w=bb[2]-bb[0]; h=bb[3]-bb[1]; x=(540 if V else 960)-w//2-bb[0]; yy=y-h//2-bb[1]
    sh=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(sh).text((x+5,yy+7),txt,font=f,direction='rtl',fill=(0,0,0,140),stroke_width=9,stroke_fill=(0,0,0,140)); sh=sh.filter(ImageFilter.GaussianBlur(5)); im.alpha_composite(sh)
    d.text((x,yy),txt,font=f,direction='rtl',fill=hl or 'white',stroke_width=9,stroke_fill=(24,28,48)); im.save(f'{OD}/{name}.png')
def tag(name, title, sub, col):
    im=Image.new('RGBA',((1080,1920) if V else (1920,1080)),(0,0,0,0)); d=ImageDraw.Draw(im); f1=font(64); f2=font(42)
    b1=d.textbbox((0,0),title,font=f1,direction='rtl'); b2=d.textbbox((0,0),sub,font=f2,direction='rtl')
    w=max(b1[2]-b1[0],b2[2]-b2[0])+90; x1=1920-70; x0=x1-w; y0=600; y1=y0+165
    d.rounded_rectangle((x0,y0,x1,y1),radius=26,fill=(30,40,80,235)); d.rounded_rectangle((x1-18,y0,x1,y1),radius=9,fill=col)
    d.text((x1-45-(b1[2]-b1[0])-b1[0],y0+16-b1[1]+8),title,font=f1,direction='rtl',fill=col)
    d.text((x1-45-(b2[2]-b2[0])-b2[0],y0+98-b2[1]),sub,font=f2,direction='rtl',fill=(244,246,252)); im.save(f'{OD}/{name}.png')
def card(name, txt):
    im=Image.new('RGBA',((1080,1920) if V else (1920,1080)),(0,0,0,0)); d=ImageDraw.Draw(im); f=font(150 if not V else 120); bb=d.textbbox((0,0),txt,font=f,direction='rtl')
    w=bb[2]-bb[0]; h=bb[3]-bb[1]; CX,CY=(540,960) if V else (960,540); x0=CX-w//2-70; y0=CY-h//2-60
    d.rounded_rectangle((x0,y0,x0+w+140,y0+h+120),radius=40,fill=(30,40,80,225)); d.text((CX-w//2-bb[0],CY-h//2-bb[1]),txt,font=f,direction='rtl',fill=(255,214,58)); im.save(f'{OD}/{name}.png')
L=[ # (event, text, split?)  highlight lines in yellow
 ('chant','إجازة! إجازة! إجازة!',1),('narr',['نجوم القناة.. عاملين إضراب!','بس عشان تفهم إيه اللي وصّلهم لكده..','لازم نرجع ٢٤ ساعة لورا'],0),
 ('d1',['مية ألف واحد اتفرّج..','وعشرة بس عملوا سبسكرايب؟!'],0),('d2',['الناس بتتفرج.. وتمشي!','زي ما يكونوا داخلين مطعم.. كلوا وما دفعوش!'],0),('d3','لأ.. العيب مش في الناس. العيب في الممثلين!',0),
 ('d4',['لو كانوا بيمثّلوا كويس..','الناس كانت عملت سبسكرايب من الحلقة الأولى!'],0),('d5','يا نجوم! اجتماع طارئ! حالًا!',1),
 ('e1_2',['اجتماع إيه؟!','أنا رايحة الساحل.. حاجزة شمسية من شهرين!'],0),('e2_2','وأنا عندي بيض.. مين هيقعد بيه؟',0),('b2',['أنا دب يا جماعة..','المفروض أكون في البيات الشتوي من شهرين!'],0),
 ('s2','وأنا بكتب رواية.. فاضلّي فصل واحد بس!',0),('k2','وأنا عندي طلبية تورتة فرح.. ولسه التعويض ما وصلش!',0),('n2','وأنا.. عايز أي مكان.. مفيهوش أرانب!',0),
 ('d6',['إجازة؟! الناس بتتفرج وتمشي..','وانتوا عايزين إجازة؟!'],0),('d7','لو كنتوا شاطرين.. كانوا عملوا سبسكرايب!',0),('e1_3','إحنا هزمنا جيش أستراليا.. ده مش كفاية؟!',0),
 ('b3',['وأنا عريف في الجيش البولندي..','ومحدش بيعمل لي سبسكرايب!'],0),('s3','أنا أنهيت حرب.. بكتاب!',0),('d8','من بكرة.. تلات حلقات في اليوم!',1),('three','تلاتة؟!؟!',1),
 ('d9','تيك ١٢.. أكشن!',0),('e1_5','آخر مرة.. أقسم بالله آخر مرة!',0),('d10','تيك ٢٧!',0),('b5','أنا صاحي.. أنا صاحي!',0),('d11','تيك ٣٤!',0),('s5','«وفي ليلة باردة.. قرر البطل ياخد إجازة»',0),
 ('d12','دي مش جملتك!!',1),('k4','التيك ده بخمسين بيزو.. والإعادة بمية!',0),('d13','تيك ٤٧!',0),('n4','تاني؟! كل حلقة أرانب؟!',1),
 ('s6','يا جماعة.. كده مش هينفع.',0),('b6',['أنا بقالي تلات أيام ما نمتش..','والدب لو ما نامش.. بيعض!'],0),('k5','في التاريخ.. لما حد بيظلمك.. بتعمل إيه؟',0),('n5','بتعلن الحرب!',1),('e1_6','لأ.. أخطر من الحرب.',0),('e2_4','إضراب!',1),
 ('chant2','إجازة! إجازة!',1),('d14','إيه ده؟!',0),('b7','مفيش تصوير.. غير لما ناخد إجازة!',0),('d15','ماشي.. اتفقنا.',0),('d16',['لو القناة جابت ألف مشترك جديد..','الكل ياخد إجازة أسبوع!'],0),('alf','ألف؟!؟!',1),
 ('e1_8',['إنت.. أيوه إنت!','اعمل سبسكرايب.. وأنا هسمّي بيضة باسمك!'],0),('e2_6','بيضة.. مش اتنين.',0),('b9','دوس على الزرار الأحمر.. وسيبني أنام بقى!',0),('s8',['اشترك.. وهديلك نسخة من روايتي.. ببلاش!','لا.. بخصم.'],0),
 ('k7','اشترك.. ومش هطلب منك تعويض. المرة دي بس!',0),('n7','اشترك بسرعة.. قبل ما الأرانب توصل!',0),('hey','هييييييه!',1),('d17','مين.. اللي لغى الاشتراك؟!',1),('n9','الأراااانب!!!',1)]
caps=[]
for ev,txt,big in L:
    a,b=T(ev),TE(ev)+0.15
    parts=txt if isinstance(txt,list) else [txt]
    tot=sum(len(p) for p in parts); st=a
    for i,p in enumerate(parts):
        en = b if i==len(parts)-1 else st+(b-a)*len(p)/tot
        n=f'c{len(caps)}'; cap(n,p,size=110 if big else 78,hl=(255,214,58) if big else None); caps.append((n,round(st,2),round(en,2))); st=en
T2=[('t1','الإيمو','عايزة تصيّف',(240,138,176),T('e1_2')-0.1,T('e1_2')+2.6),('t2','الإيمو التانية','أم لخمس بيضات',(150,210,170),T('e2_2')-0.1,T('e2_2')+2.4),('t3','العريف فويتك','عايز ينام وبس',(140,180,240),T('b2')-0.1,T('b2')+2.6),
    ('t4','طانيجوتشي','بيكتب رواية',(255,214,58),T('s2')-0.1,T('s2')+2.4),('t5','ريمونتيل','لسه بيحسب التعويض',(244,184,200),T('k2')-0.1,T('k2')+1.9),('t6','نابليون','هربان من الأرانب',(120,160,240),T('n2')-0.1,T('n2')+2.6)]
for n,a,b2,col,_,_ in T2: tag(n,a,b2,col)
card('rw','قبل ٢٤ ساعة..')
json.dump({'caps':caps,'tags':[(n,round(a,2),round(b,2)) for n,_,_,_,a,b in T2],'cards':[('rw',round(TE('narr')+0.04,2),round(T('d1')-0.3,2))]},open(f'{OD}/ov.json','w'))
print(len(caps))

if V:
    cap('hk1','إضراب!',size=190,hl=(255,214,58),y=330); cap('hk2','نجوم القناة عايزين إجازة',size=84,y=520)
    a=Image.open(f'{OD}/hk1.png'); a.alpha_composite(Image.open(f'{OD}/hk2.png')); a.save(f'{OD}/hk.png')
