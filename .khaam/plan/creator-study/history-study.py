import json,re,subprocess,sys,time,pathlib,threading,concurrent.futures as cf
T=pathlib.Path(sys.argv[1]); N=int(sys.argv[2]) if len(sys.argv)>2 else 3; LIMIT=int(sys.argv[3]) if len(sys.argv)>3 else 100
URL='https://generativelanguage.googleapis.com/v1beta/openai/chat/completions'
IDS=json.load(open(T/'sel.json'))
C={c['id']:c for c in json.load(open(T/'cand.json'))}; assert len(set(IDS))==len(IDS) and all(i in C for i in IDS),[i for i in IDS if i not in C]
TAGS="hook,topic,title,structure,curiosity,emotion,character,ending,cta,length,pace,visuals,screen_text,sound,voice,thumbnail,posting,community,analytics,consistency,niche,originality,other"
ASK=f"""Watch the whole video. We make short vertical videos (under one minute) that tell true history stories and about historical cities, with drawn pictures and a narrator. List every concrete, usable piece of advice from this video for researching, writing, telling, picturing or publishing such stories (skip ads, sponsor reads, course sales, money claims, and software button-clicking).
Return ONLY a JSON object: {{"about":"one sentence","advice":[{{"t":"mm:ss","tag":"one of {TAGS}","do":"the advice in one short English sentence, with the example given if any","why":"the reason or the number the speaker gives, or empty"}}]}}
Only what is really said or shown. At most 14 items, the most specific first. If the video has no such advice, return {{"about":"...","advice":[{{"t":"00:00","tag":"other","do":"NONE","why":""}}]}}. No markdown."""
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
