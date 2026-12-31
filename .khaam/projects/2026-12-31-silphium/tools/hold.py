# one held beat before a word: the take's own quiet is put into the gap at its deepest point
# usage: hold.py in.wav in.words.json out.wav out.words.json <index of the word after the pause> <true silence wanted, s>
import sys, json, subprocess, numpy as np
src, wj, out, owj, k, want = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], int(sys.argv[5]), float(sys.argv[6])
SR = 48000
x = np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',src,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(np.float64)
J = json.load(open(wj)); W = J['words']
n = 240                                    # 5 ms steps
d = np.array([20*np.log10(np.sqrt(np.mean(x[i:i+n]**2))+1e-9) for i in range(0,len(x)-n,n)])
a, b = W[k-1]['end']-.08, W[k]['start']+.02
i0, i1 = int(a*200), int(b*200); cut = (i0+int(np.argmin(d[i0:i1])))*n + n//2
ref = np.percentile(d,90); quiet = d < ref-38
j0 = j1 = cut//n
while quiet[j0-1]: j0 -= 1
while quiet[j1+1]: j1 += 1
have = (j1-j0+1)*n/SR if quiet[cut//n] else 0
add = max(0, want-have)
# the longest quiet stretch of the same file is the filler, mirrored so its ends meet
q = []; i = 0
while i < len(d):
    if d[i] < ref-45:
        j = i
        while j < len(d) and d[j] < ref-45: j += 1
        q.append((j-i, i, j)); i = j
    else: i += 1
L, s, e = max(q); f = x[s*n+n:e*n-n]; f = np.concatenate([f, f[::-1]]); m = int(add*SR)
fill = np.resize(f, m)
c = int(.006*SR); ramp = np.linspace(0,1,c)
A, B = x[:cut].copy(), x[cut:].copy()
A[-c:] *= ramp[::-1]; A[-c:] += fill[:c]*ramp; B[:c] *= ramp; B[:c] += fill[-c:]*ramp[::-1]
y = np.concatenate([A, fill[c:-c], B]); shift = (len(y)-len(x))/SR
for w in W[k:]:
    w['start'] = round(w['start']+shift,3); w['end'] = round(w['end']+shift,3)
json.dump(J, open(owj,'w'), ensure_ascii=False, indent=1)
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','pcm_s24le',out],input=y.astype(np.float32).tobytes(),check=True)
print('cut at %.3f level %.1f, silence there %.3f, added %.3f, filler %.1f dB, dur %.2f'%(cut/SR,d[cut//n],have,shift,20*np.log10(np.sqrt(np.mean(f**2))+1e-9),len(y)/SR))
