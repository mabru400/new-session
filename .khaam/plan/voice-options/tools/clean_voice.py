# clean a narration take: rumble cut, denoise, clarity EQ, gentle compression,
# pauses lowered by the word times, then loudness to -14 LUFS / -1.5 dBTP.
import sys, json, subprocess, numpy as np
src, words, out = sys.argv[1], sys.argv[2], sys.argv[3]
sr = 48000
def run(args, data=None):
    return subprocess.run(args, input=data, capture_output=True, check=True).stdout
dn = "afftdn=nr=15:nf=-58:tn=1," if __import__("os").environ.get("AFFTDN", "1") == "1" else ""
chain = ("highpass=f=75:poles=2,highpass=f=75:poles=2,"
         "equalizer=f=99.6:t=q:w=20:g=-14," + dn +
         "equalizer=f=250:t=q:w=1.0:g=-2.5,"
         "equalizer=f=140:t=q:w=0.8:g=1.5,"
         "equalizer=f=3200:t=q:w=1.2:g=3,"
         "acompressor=threshold=-24dB:ratio=3:attack=8:release=140:makeup=4dB")
raw = run(['ffmpeg','-nostdin','-v','error','-i',src,'-ac','1','-ar',str(sr),'-af',chain,'-f','f32le','-'])
x = np.frombuffer(raw, np.float32).copy()
w = json.load(open(words)); w = w['words'] if isinstance(w, dict) else w
g = np.ones_like(x); low = 10**(-18/20)
def ramp(a, b, v0, v1):
    a, b = max(0, int(a*sr)), min(len(x), int(b*sr))
    if b > a: g[a:b] = np.minimum(g[a:b], np.linspace(v0, v1, b-a))
spans = [(0.0, w[0]['start'])] + [(w[i]['end'], w[i+1]['start']) for i in range(len(w)-1)] + [(w[-1]['end'], len(x)/sr)]
for a, b in spans:
    a2, b2 = a + 0.035, b - 0.03
    if b2 - a2 < 0.08: continue
    ramp(a2, a2+0.04, 1, low); ramp(b2-0.03, b2, low, 1)
    s, e = int((a2+0.04)*sr), int((b2-0.03)*sr)
    if e > s: g[s:e] = np.minimum(g[s:e], low)
y = (x*g).astype(np.float32)
tmp = out + '.tmp.wav'
run(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-',tmp], y.tobytes())
m = run(['ffmpeg','-nostdin','-v','info','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:LRA=7:print_format=json','-f','null','-']) if False else None
p = subprocess.run(['ffmpeg','-nostdin','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:LRA=7:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
j = json.loads(p[p.rindex('{'):p.rindex('}')+1])
ln = ("loudnorm=I=-14:TP=-1.5:LRA=7:measured_I={input_i}:measured_TP={input_tp}:measured_LRA={input_lra}:"
      "measured_thresh={input_thresh}:offset={target_offset}:linear=true").format(**j)
run(['ffmpeg','-nostdin','-v','error','-y','-i',tmp,'-af',ln,'-ar',str(sr),'-c:a','pcm_s24le',out])
import os; os.remove(tmp)
print('done', out)
