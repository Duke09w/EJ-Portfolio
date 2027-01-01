"""Build the public summary from approved portfolio fields. Requires reportlab."""
from pathlib import Path
import json
from reportlab.pdfgen import canvas
from reportlab.lib.utils import simpleSplit

root=Path(__file__).resolve().parents[1]
data=json.loads((root/'app/portfolio.json').read_text())
c=canvas.Canvas(str(root/'public/Emmanuel-Jean.pdf'),pagesize=(612,792))
c.setTitle(data['profile']['name']+' | Engineering resume')
y=747
def line(value,size=10,bold=False,color='#223852'):
    global y
    face='Helvetica-Bold' if bold else 'Helvetica'
    c.setFont(face,size)
    c.setFillColor(color)
    for text in simpleSplit(value,face,size,530):
        c.drawString(41,y,text)
        y-=size+3
def title(t):
    global y
    y-=10
    line(t.upper(),11,True,'#144bcc')
    y-=4
line(data['profile']['name'],23,True)
line('Computer Engineering   /   Cybersecurity   /   '+data['profile']['region'],11,True)
for u in data['social'].values():
    c.linkURL(u,(40,y-2,470,y+9))
    line(u,9,False,'#1242b8')
title('Education')
for e in data['education']:line(e['name']+'  |  '+e['degree']+'  |  '+e['status'],10,True)
line('Cybersecurity minor in progress at Florida Atlantic University.')
title('Technical skills')
for i in [0,2,3,4,5]:
    g=data['skills'][i]
    line(g['name']+'  /  '+', '.join(g['items'][:6]),9)
title('Selected projects')
for p in data['projects'][:4]:
    line(p['title']+'  |  '+p['status'],10,True)
    line(p['summary'],9)
    y-=3
title('Experience')
for e in data['experience']:
    line(e['organization']+'  /  '+e['role']+('  |  '+e['start']+' to '+(e['end'] or 'present') if e['start'] else ''),10,True)
    line(e['description'],9)
    y-=3
line('Additional experience',10,True)
line(data['experienceSummary'],9)
y-=6
line('Languages  /  '+', '.join(data['profile']['languages']),10,True)
assert y>20,y
c.save()
