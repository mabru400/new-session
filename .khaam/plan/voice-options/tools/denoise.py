# spectral gate from the take's own pauses (noise profile), deterministic.
# usage: denoise.py in.mp3 out.wav "a-b,a-b,..."   (pause spans in seconds)
import sys, subprocess, numpy as np
from scipy.signal import stft, istft
from scipy.ndimage import uniform_filter
src, out, spans = sys.argv[1], sys.argv[2], sys.argv[3]
sr = 48000
x = np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',src,'-ac','1','-ar',str(sr),'-f','f32le','-'],
                  capture_output=True, check=True).stdout, np.float32).astype(np.float64)
n, hop = 2048, 512
f, t, X = stft(x, sr, nperseg=n, noverlap=n-hop, window='hann', boundary='even')
mag = np.abs(X)
sel = np.zeros(len(t), bool)
for s in spans.split(','):
    a, b = map(float, s.split('-')); sel |= (t >= a) & (t <= b)
noise = np.mean(mag[:, sel], axis=1, keepdims=True) * 1.0
noise_max = np.percentile(mag[:, sel], 95, axis=1, keepdims=True)
alpha, floor = 1.8, 10**(-22/20)
G = 1 - alpha * noise / np.maximum(mag, 1e-12)
G = np.clip(G, floor, 1)
G = uniform_filter(G, size=(3, 5))          # smooth over 3 bins x 5 frames: fewer watery artifacts
G = np.clip(G, floor, 1)
_, y = istft(X * G, sr, nperseg=n, noverlap=n-hop, window='hann', boundary=True)
y = y[:len(x)].astype(np.float32)
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','pcm_s24le',out],
               input=y.tobytes(), check=True)
print('frames in profile', int(sel.sum()), 'out', out)
