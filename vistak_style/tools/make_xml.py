"""Premiere Pro project as FCP7 XML (xmeml v4): File > Import picks it up as an editable sequence."""
import math, wave
from xml.sax.saxutils import escape
from assemble import PROJ, MED, FPS, TOTAL, BROLL, LEAK, CAPS, SFX

W, H = 2160, 3840
AROLL = 'VISTAK_Reel02_Aroll.mp4'
RATE = '<rate><timebase>30</timebase><ntsc>TRUE</ntsc></rate>'
fid = 0
files_done = {}


def file_el(name, dur, kind):
    global fid
    if name in files_done:
        return f'<file id="{files_done[name]}"/>'
    fid += 1; i = f'file-{fid}'; files_done[name] = i
    media = ''
    if kind in ('v', 'av', 'still'):
        media += f'<video><samplecharacteristics>{RATE}<width>{W}</width><height>{H}</height>' \
                 f'<anamorphic>FALSE</anamorphic><pixelaspectratio>square</pixelaspectratio></samplecharacteristics></video>'
    if kind in ('a', 'av'):
        media += '<audio><samplecharacteristics><depth>16</depth><samplerate>48000</samplerate></samplecharacteristics>' \
                 '<channelcount>2</channelcount></audio>'
    return f'<file id="{i}"><name>{escape(name)}</name><pathurl>media/{escape(name)}</pathurl>{RATE}' \
           f'<duration>{dur}</duration><media>{media}</media></file>'


cid = 0


def clip(name, start, end, src_in, src_dur, kind, extra='', track_media=None):
    global cid
    cid += 1
    st = '<stillframe>TRUE</stillframe>' if kind == 'still' else ''
    src = ''
    if track_media == 'audio':
        src = '<sourcetrack><mediatype>audio</mediatype><trackindex>1</trackindex></sourcetrack>'
    return f'<clipitem id="clip-{cid}"><name>{escape(name)}</name><enabled>TRUE</enabled><duration>{src_dur}</duration>{RATE}' \
           f'<start>{start}</start><end>{end}</end><in>{src_in}</in><out>{src_in + end - start}</out>{st}' \
           f'{file_el(name, src_dur, kind)}{src}{extra}</clipitem>'


def level(g):
    return '<filter><effect><name>Audio Levels</name><effectid>audiolevels</effectid><effectcategory>audiolevels</effectcategory>' \
           '<effecttype>audiolevels</effecttype><mediatype>audio</mediatype><parameter><parameterid>level</parameterid>' \
           f'<name>Level</name><valuemin>0</valuemin><valuemax>3.98109</valuemax><value>{g}</value></parameter></effect></filter>'


def track(items, extra=''):
    return f'<track>{"".join(items)}{extra}</track>'


v1 = [clip(AROLL, 0, TOTAL, 0, TOTAL, 'av')]
v2 = [clip(f, s, s + n, 0, n, 'v') for f, s, n in BROLL]
v3 = [clip(f, a, b, 0, 18000, 'still') for f, a, b, *_ in CAPS]
f, s, n = LEAK
v4 = [clip(f, s, s + n, 0, n, 'v', '<compositemode>screen</compositemode>')]
a1 = [clip(AROLL, 0, TOTAL, 0, TOTAL, 'av', track_media='audio')]
a2 = []
for f, st, g in SFX:
    w = wave.open(MED + f); d = math.ceil(w.getnframes() / w.getframerate() * FPS); w.close()
    s = round(st * FPS)
    a2.append(clip(f, s, s + d, 0, d, 'a', level(g), track_media='audio'))

xml = f'''<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE xmeml>
<xmeml version="4">
<sequence id="sequence-1">
<name>VISTAK Reel 02 - Broll Edit</name>
<duration>{TOTAL}</duration>{RATE}
<timecode>{RATE}<string>00:00:00;00</string><frame>0</frame><displayformat>DF</displayformat></timecode>
<media>
<video>
<format><samplecharacteristics>{RATE}<width>{W}</width><height>{H}</height><anamorphic>FALSE</anamorphic><pixelaspectratio>square</pixelaspectratio><fielddominance>none</fielddominance></samplecharacteristics></format>
{track(v1)}
{track(v2)}
{track(v3)}
{track(v4)}
</video>
<audio>
{track(a1)}
{track(a2)}
</audio>
</media>
</sequence>
</xmeml>
'''
open(PROJ + 'VISTAK_Reel02_Premiere.xml', 'w', encoding='utf-8').write(xml)
print('xml ok', len(xml))
