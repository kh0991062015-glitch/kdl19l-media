"""auto storyboard: python auto.py <slug> <clipname> <textfile>
text: one hemistich per line, blank line between bayts; '*' after a word marks a key word.
Optional first line '#cut=SECONDS'. Aligns words to whisper times (triage/<clip>.v.json), builds a v9 config."""
import json,sys,re,difflib
slug,clip,tf=sys.argv[1:4]
W=json.load(open(f'/home/claude/triage/{clip}.v.json'))['words']
raw=open(tf).read().strip('\n').split('\n')
cut=None
if raw[0].startswith('#cut='): cut=float(raw[0][5:]); raw=raw[1:]
AR=re.compile('[ً-ْٰـ]')
def norm(w): w=AR.sub('',w); w=re.sub('[أإآٱ]','ا',w); w=w.replace('ة','ه').replace('ى','ي'); return re.sub('[^ء-ي]','',w)
bayts=[];cur=[]
for ln in raw+['']:
    if ln.strip()=='' :
        if cur: bayts.append(cur); cur=[]
    else:
        row=[]
        for t in ln.split():
            if '*' in t:
                w0,_,kk=t.partition('*'); row.append([w0,True,kk or None])
            else: row.append([t,False,None])
        cur.append(row)
flat=[w for b in bayts for h in b for w in h]
FORCE={}
A=[norm(w[0]) for w in flat]; B=[norm(w['w']) for w in W]
times=[None]*len(flat)
# DP alignment with fuzzy word similarity
import numpy as np
n,m=len(A),len(B);S=np.zeros((n+1,m+1));P=np.zeros((n+1,m+1),int)
for i in range(1,n+1): S[i][0]=-i*.6
for j in range(1,m+1): S[0][j]=-j*.3
for i in range(1,n+1):
    for j in range(1,m+1):
        r=difflib.SequenceMatcher(None,A[i-1],B[j-1]).ratio()
        opts=[S[i-1][j-1]+(r*2-0.6),S[i-1][j]-.6,S[i][j-1]-.3]
        k=int(np.argmax(opts));S[i][j]=opts[k];P[i][j]=k
i,j=n,m
while i>0 and j>0:
    k=P[i][j]
    if k==0: times[i-1]=W[j-1]['s'];i-=1;j-=1
    elif k==1: i-=1
    else: j-=1
# interpolate missing
for i in range(len(times)):
    if times[i] is None:
        prv=next((times[k] for k in range(i-1,-1,-1) if times[k] is not None),0.0)
        nxt=next(((times[k],k) for k in range(i+1,len(times)) if times[k] is not None),None)
        times[i]=round(prv+.25 if nxt is None else prv+(nxt[0]-prv)/(nxt[1]-i+1),2)
for i in range(1,len(times)):
    if times[i]<=times[i-1]: times[i]=round(times[i-1]+.12,2)
after=[w for w in W if w['s']>times[-1]+.05]
mt=[w for w in W if abs(w['s']-times[-1])<.02]
lastend=(mt[0]['e'] if mt else times[-1]+.8) if len(after)>3 else (W[-1]['e'] if W else times[-1]+.6)
if cut is None: cut=round(lastend+.35,2)
# ---------- lexicon ----------
LEX=[('flame',['شوق','لوع','لهيب','نار','جوي','لواعج','حرق','وجد','غرام','يتولاه','صباب']),('drop',['دمع','دموع','عبر','بكا','ابكي','نبكي','تبكي','عين','مدامع','ادمع']),
 ('moon',['ليل','سهر','ارق','نجم','دجي','قمر','بدر','هلال','ليال']),('sun',['شمس','صبح','نهار','فجر']),('rainCloud',['ذنب','ذنوب','معاص','عصيان','خطايا','زله']),
 ('bird',['عفو','رحم','غفر','غافر','غوث','حمام','طائر','طير']),('star',['الله','رب','الهي','ربي','علاك','سماوات','سماء']),('headstone',['موت','قبر','مقابر','ردي','منون','الميت','مات','نعي']),
 ('coins',['دنيا','زخارف','مال','دنياي']),('mirror',['نفس','نفسي']),('link',['وصل','عهد','ود','وداد','نسب','وصال']),('hourglass',['صبر','دهر','زمان','عمر','ايام','مهلني','امهل']),
 ('path',['طريق','سفر','زاد','مسالك','نهج','رحل','سار','سريت','سرت','نجا','سفين']),('house1',['بيت','دار','منازل','ديار','وطن','اهل','البيوت']),('book',['كتاب','علم','قرطاس','قصيد']),
 ('feather',['خيال','طيف','روح','نحول']),('cage',['قيد','فخ','اسر']),('crown',['تاج','مجد','عز','علياء','مكارم','كرام']),('shield',['درع','حصن','حذر','واشين','عيون']),
 ('lock',['غم','ضيق','ضاق','كرب','اسرار','كتمان','فرج']),('rose',['ورد','زهر','عناب','نسيم']),('sprout',['نبت','ثمر','عمل','حسنه','جميل']),('scale',['حساب','يحصي','ميزان','عدل','نقص']),
 ('scroll',['يكتب','شهود','دعوي','صحيفه','كتب'])]
SKY={'moon','sun','star','rainCloud'};GROUND={'house1','headstone'}
SAD=['دمع','بكا','حزن','هم','غم','موت','فراق','هجر','بين','بعد','ضاق','وحش','ذنب','الم','اسي','اشقي','سقم']
PRAY=['رب','الهي','الله','عفو','رحم','دعاء','ادعو','ذنب','اغفر','نادي']
LOVE=['حب','هوي','شوق','قلب','فؤاد','وصل','غرام','جوي','صب','حبيب','احبه']
def stem(nw):
    for pre in ['وبال','فبال','وال','فال','بال','كال','لل','ال','و','ف','ب','ل','ك']:
        if nw.startswith(pre) and len(nw)-len(pre)>=2: return nw[len(pre):]
    return nw
def kind_of(w):
    nw=norm(w);st=stem(nw)
    for k,keys in LEX:
        for key in keys:
            if (len(key)<=3 and (st.startswith(key) or nw==key)) or (len(key)>3 and key in nw): return k
    return None
def has(b,keys): s=' '.join(norm(w[0]) for h in b for w in h); return any(k in s for k in keys)
# times per bayt
idx=0;BAY=[];
for b in bayts:
    hs=[]
    for h in b:
        hw=[]
        for w in h:
            hw.append([w[0],times[idx],w[1]])
            if w[2]: FORCE[(w[0],times[idx])]=w[2]
            idx+=1
        hs.append(hw)
    BAY.append(hs)
starts=[bb[0][0][1] for bb in BAY];starts[0]=0.0
cfg={"bayts":[],"symbols":[],"big":[],"scenes":[],"maskY":560}
def fmt(hw): return ' '.join(f"{w}@{t}"+('*' if k else '') for w,t,k in hw)
poses_used=[];hero=[]
POSE={'pray':['man_dua_up','man_dua_open'],'sad':['man_sit_sad','man_head_down','man_lean_wall'],'love':['man_hand_chest','man_lean_wall','man_stand'],'other':['man_stand','man_arms_crossed','man_greet','man_reading']}
cam=[{"t":-1,"z":1.0,"d":.01}]
for bi,hs in enumerate(BAY):
    s=starts[bi];e=starts[bi+1] if bi+1<len(BAY) else cut
    cfg['bayts'].append({"s":s,"a":fmt(hs[0]),"b":fmt(hs[1]) if len(hs)>1 else ""})
    b=[[[w,k] for w,t,k in h] for h in hs]
    mood='pray' if has(b,PRAY) else 'sad' if has(b,SAD) else 'love' if has(b,LOVE) else 'other'
    allw=[w for h in hs for w in h]
    keys=[w for w in allw if w[2]] or allw
    # big word: key word with lexicon hit & emotional, else first key
    cand=[w for w in keys if kind_of(w[0])] or keys
    big=cand[0]
    # symbols: up to 2 per bayt from key words with lexicon kinds
    hits=[];seen=set()
    for w in allw:
        k=FORCE.get((w[0],w[1])) or kind_of(w[0])
        if k=='-': continue
        if k and (w[2] or k in('rainCloud','headstone','bird')) and k not in seen: hits.append((w,k));seen.add(k)
    hits=hits[:2]
    if not hits:
        fb={'pray':'star','sad':'drop','love':'flame','other':'scroll'}[mood]
        w0=(keys[1] if len(keys)>1 else keys[0]);hits=[(w0,fb)]
    trig={w[1] for w,k in hits}
    nb=[w for w in cand if w[1] not in trig]
    if nb: big=nb[0]
    else:
        big=cand[0];hits=[((w[0],max(w[1],round(big[1]+.95,2)),w[2]),k) if w[1]==big[1] else (w,k) for w,k in hits]
    # pose
    opts=[p for p in POSE[mood] if not poses_used or p!=poses_used[-1]]
    pose=opts[bi%len(opts)]
    pt=-1 if bi==0 else round(s+.22,2)
    hero.append({"t":pt,"n":pose,**({"h":760} if pose=='man_sit_sad' else {})});poses_used.append(pose)
    # second pose change at big word if long bayt
    if e-s>5 and len(POSE[mood])>1:
        p2=[p for p in POSE[mood] if p!=pose][0]
        hero.append({"t":round(big[1]+.0,2) if big[1]>s+.6 else round(s+2.5,2),"n":p2,**({"h":760} if p2=='man_sit_sad' else {})});poses_used.append(p2)
    for hi,(w,k) in enumerate(hits):
        t0=w[1];t1=hits[hi+1][0][1] if hi+1<len(hits) else e
        d={"t":t0,"flat":1,"end":round(min(t1,e),2)}
        if k=='moon': d.update(kind="moonCloudFlat",x=770,y=770,s=1.0)
        elif k in SKY: d.update(kind=k,x=770,y=770,s=1.0 if k!='star' else .8)
        elif k in GROUND: d.update(kind=k,x=800,y=1400,s=1.15,behind=True)
        elif k=='feather': d.update(kind='feather',x=700,y=1050,s=1.2,fly=round(t0+.6,2))
        else:
            it={"t":t0,"kind":k,"s":1.0}
            if k=='link' and has(b,['فراق','هجر','بين','خان','نأي','تباعد','بعد','فرق','بانت','حرم','هجران']): it['break']=round(min(e-.4,t0+1.2),2)
            if k=='lock':
                it['close']=round(t0+.4,2)
                fw=[w2 for w2 in allw if 'فرج' in norm(w2[0]) or 'روح' in norm(w2[0])]
                if fw and fw[-1][1]>t0+.8: it['open']=fw[-1][1]
            if k=='scale': it['tilt']=round(t0+.6,2)
            if k=='hourglass': it['dur']=max(1.5,round(e-t0-.5,2))
            if k=='sprout': it['grow']=round(t0+.5,2)
            if k=='cage': it['trap']=round(t0+.5,2)
            if k=='bird': it['flap']=True
            if k=='scroll': it['unroll']=round(t0+.1,2)
            d.update(kind='card',card={"w":300,"h":300,"tail":k=='qmark'},x=820,y=1080 if k!='qmark' else 900,items=[it])
        if mood in('pray','love') and hi==0: d['halo']=[round(t0+.3,2),round(min(e,t0+2.5),2)]
        cfg['symbols'].append(d)
    cfg['big'].append({"t":big[1],"end":round(min(big[1]+.9,e),2),"text":big[0],"size":170,"y":700})
    # camera: pull-out at bayt, push-in at big word
    if bi>0: cam.append({"t":s,"z":0.95,"fx":540,"fy":1150,"d":0.8})
    cam.append({"t":round(big[1]+(.02 if abs(big[1]-s)<.05 and bi>0 else 0),2),"z":1.2,"fx":540,"fy":1050,"d":1.0});cam.append({"t":round(big[1]+1.6,2),"z":1.06,"d":1.0})
    fx=[{"type":"dust","t":-1}]
    if mood=='sad': fx.append({"type":"dim","t":round(s+.5,2),"a":.3,"d":1})
    if has(b,['ليل','سهر','ارق','دجي','قمر','نجوم','ليال']): fx.append({"type":"sky","kind":"night","t":s,"a":.7,"back":True})
    elif mood=='pray' or has(b,['فرج','صبح','رحم','عفو']): fx.append({"type":"sky","kind":"dawn","t":big[1],"a":.55,"back":True});fx.append({"type":"rays","t":big[1],"x":540,"y":1100,"hold":2.6,"max":.4,"back":True})
    elif mood in('sad',) or has(b,['موت','فراق','دهر','بين']): fx.append({"type":"sky","kind":"dusk","t":s,"a":.6,"back":True})
    elif mood=='love': fx.append({"type":"rays","t":big[1],"x":540,"y":1100,"hold":2.4,"max":.35,"back":True})
    cfg['scenes'].append({"t":s,"chars":[],"fx":fx})
cam.sort(key=lambda k:k['t']);cfg['cam']=cam
cfg['hero']={"x":540,"h":1000,"poses":hero}
# never change pose on a word naming Iblis / Shaytan
bad=[w[1] for h in BAY for hh in h for w in hh if any(x in norm(w[0]) for x in ['ابليس','شيطان'])]
cfg['hero']['poses']=[p for p in hero if not any(abs(p['t']-bt)<.9 for bt in bad) or p['t']<0]
json.dump(cfg,open(f'/home/claude/cfg8/{slug}.json','w'),ensure_ascii=False)
open(f'/home/claude/cfg8/{slug}.args','w').write(f"{clip.replace('2026-12-03_','').replace('2026-12-04_','')} {cut}")
print(slug,'cut',cut,'bayts',len(BAY),'symbols',[s.get('kind') if s['kind']!='card' else s['items'][0]['kind'] for s in cfg['symbols']],'big',[b['text'] for b in cfg['big']])
