import json,re,subprocess,sys,time,pathlib,threading,concurrent.futures as cf
T=pathlib.Path(sys.argv[1]); N=int(sys.argv[2]) if len(sys.argv)>2 else 3; LIMIT=int(sys.argv[3]) if len(sys.argv)>3 else 100
URL='https://generativelanguage.googleapis.com/v1beta/openai/chat/completions'
IDS="""gEQ0BLyVJhY 2byPP_9F0-Q LmXpbP7dD48 AQh2eC5H3tc vgq14_IqdYM dNT7gd3ulAg 635ZL8nTsD8 bGNYKIlpdKQ DZKFPqeuXRU 3UAztqB-uRY 4lNxaQlM55A GnE5ldXyTR4 Xqy9L-88wcw
t5Z-Q1bg1tU NeTJRCycYXQ 8s0i1LutAc4 PvWWKx1KeNE thhIUq_fevU cX8c3R2LFd4 FXGj-WVtxwM xdR1YXg_JXI KB2-3v3ekwI IUE8o_e4uCY fK1FOGN28lk DlefcywPN_M DcM8iOjQ8wo D70u3c42nQM 2rzzRxixzq4
hNuAv-42jzY ZmNpeXTj2c4 JOs-q7rXqdk qNXh2P1vwg8 MGj23Vfliso jlWSUSSnuoE BKvBT9V5gBM dzipy_LJboc wgXGimZvDa4 nnV622RQGXM wRTfq4AIqOg 3nA1EesmycY NelTaYjl9fE CtNpiH2Ak2o 5HfeNDleTS4
sLgHqZSe2o0 QR8LxximqWI hY4pybwOUq0 5zu8s38ZwtQ O0qkkexHqZw IPW-MF8Kp0I dhpazqW_OaU XIVSa3wo0JU YwbPVcGQT5s LkpPB39UhdQ Y1m1YAsT9-M pvdhQnetu9o ODRJkEGTI_U b8RT5w-QISY nlWcTZwKsas
5Hv1JSF20DM N-q-XLQymnU VCCB_WH0vug agC7mcC7WoQ rpa_yFTMlb0 gkE58IwB-cM SIp7MeYbz8U xpQ92DhSaUU XcTzxw9JAnM z8IR6zIaNn0 xDXavbjbSTI
8cQidXgtGmU k37OW0AWI7o A7yYubjVIko Xt_zTdmB4eU 6dQWGnWHqAM P1lZvcCTFSk
9Uk9PW1_eSo gRPJd1xSRyo a0RfM0lOnew d_csri5M9xw lLK2JBPC93I
iWQQgZh9EyE KE4zqD0ONDI 9DhC0QYij5I iteHMISC2ds OrG3kHkLJyo ab4MWBpz9GU KfX64RcNWB4 mI7cq4uHCZ4 WMcWLFtGnAs
tzfzkTAQsnE JOm_EqBoW0M HqPDRa7i97s x8q_fiXFLpw
X2huNCHDwMQ VHtTHoR0JPs jJup6KufApY -1f8ny7RyLU SgvcnJqVQ_s GS24Jbp7r7s cZX63GijH2E""".split()
C={c['id']:c for c in json.load(open(T/'cand.json'))}; assert len(set(IDS))==len(IDS) and all(i in C for i in IDS),[i for i in IDS if i not in C]
TAGS="hook,topic,title,structure,curiosity,emotion,character,ending,cta,length,pace,visuals,screen_text,sound,voice,thumbnail,posting,community,analytics,consistency,niche,originality,other"
ASK=f"""Watch the whole video. List every concrete, usable piece of advice it gives to people who make videos (skip ads, sponsor reads, course sales, and money claims).
Return ONLY a JSON object: {{"about":"one sentence","advice":[{{"t":"mm:ss","tag":"one of {TAGS}","do":"the advice in one short English sentence, with the example given if any","why":"the reason or the number the speaker gives, or empty"}}]}}
Only what is really said or shown. At most 14 items, the most specific first. No markdown."""
dead={}; lock=threading.Lock(); t0=time.time(); stop=threading.Event()
def log(*a): print(f'{time.time()-t0:5.0f}s',*a,flush=True)
used=[]
def room(i):
    need=int(C[i]['sec']*96)+3000
    while not stop.is_set():
        with lock:
            n=time.time(); used[:]=[(t,k) for t,k in used if n-t<62]
            if not used or sum(k for _,k in used)+need<=240000: used.append((n,need)); return
        time.sleep(2)
def call(i):
    f=T/'out'/f'{i}.json'
    if f.exists(): return
    body={'messages':[{'role':'user','content':[{'type':'text','text':ASK},{'type':'image_url','image_url':{'url':f'https://www.youtube.com/watch?v={i}'}}]}],'reasoning_effort':'low'}
    for k in range(14):
        ms=[m for m in ('gemini-3.5-flash-lite',) if dead.get(m,0)<time.time()]
        if stop.is_set(): return
        if not ms:
            w=min(dead.values())-time.time()
            if w>120: stop.set(); log('STOP: day quota'); return
            time.sleep(max(w,1)); continue
        m=ms[-1]
        room(i)
        r=subprocess.run(['curl','-sS','-m','170','-H','Content-Type: application/json','-d','@-',URL],input=json.dumps({**body,'model':m}).encode(),capture_output=True)
        try: d=json.loads(r.stdout); d=d[0] if isinstance(d,list) else d
        except ValueError: log(i,m,'bad',r.stdout[:80],r.stderr[:80]); time.sleep(5); continue
        if 'choices' in d:
            t=d['choices'][0]['message'].get('content') or ''; j=re.search(r'\{.*\}',t,re.S)
            try: a=json.loads(j.group(0)); assert a['advice']
            except Exception: log(i,'no json',t[:80].replace('\n',' ')); continue
            a.update(id=i,model=m,tokens=(d.get('usage') or {}).get('total_tokens'),**{x:C[i][x] for x in('title','ch','views','sec','topic','age')})
            f.write_text(json.dumps(a,ensure_ascii=False,indent=1),encoding='utf-8'); log('ok',i,m,len(a['advice']),a['tokens']); return
        e=d.get('error') or {}; s=json.dumps(e); q=re.findall(r'"quotaId": ?"([^"]+)"',s); w=re.search(r'retry(?:Delay)?[^0-9]{1,8}([\d.]+)s',s,re.I)
        log(i,m,e.get('code'),q or str(e.get('message'))[:160].replace('\n',' '))
        if e.get('code')==429:
            day=any('PerDay' in x for x in q) or 'per day' in s.lower()
            with lock: dead[m]=time.time()+(36000 if day else min(float(w.group(1)) if w else 30,70)+1)
        elif e.get('code') in(400,403,404): (T/'out'/f'{i}.err').write_text(s); return
        else: time.sleep(6)
todo=[i for i in IDS if not (T/'out'/f'{i}.json').exists()][:LIMIT]
log(len(IDS),'chosen',round(sum(C[i]['sec'] for i in IDS)/3600,1),'hours; todo',len(todo))
with cf.ThreadPoolExecutor(N) as ex: list(ex.map(call,todo))
log('done',len(list((T/'out').glob('*.json'))),'of',len(IDS))
