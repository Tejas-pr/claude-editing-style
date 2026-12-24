#!/usr/bin/env python3
"""Voice, score, drums and effects for film 4, on the times in time.ts. Needs numpy and ffmpeg.
Run in marketing/launch-video:  python3 src/films/ledger/make-sound.py   ->  public/music/ledger.wav (and ledger-voice.wav)"""
import re, subprocess, wave, numpy as np
SR = 48000; BAR = 240 / 77
src = open('src/films/ledger/time.ts').read(); D = float(re.search(r'const D = ([\d.]+)', src)[1])
def block(name):
    b = re.search(r'const ' + name + r' = \{(.*?)\};', src, re.S)[1]
    return {k: eval(v, {'D': D}) for k, v in re.findall(r'(\w+): ([D\d.+ ]+)', b)}
T = block('T'); SAY = eval(re.search(r'const SAY = (\[.*?\n\]);', src, re.S)[1], {'D': D}); N = int((T['end'] + 0.02) * SR)
def load(f, af='anull', ss=0, t=None):
    c = ['ffmpeg', '-v', 'error', '-ss', str(ss), '-i', f] + (['-t', str(t)] if t else []) + ['-af', af, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(c, capture_output=True, check=True).stdout, 'f4').reshape(-1, 2).copy()
def put(bus, x, at, g=1.0, fi=0.004, fo=0.01):
    x = x.copy(); a, b = int(fi * SR), int(fo * SR)
    x[:a] *= np.linspace(0, 1, a)[:, None]; x[-b:] *= np.linspace(1, 0, b)[:, None]
    i = int(round(at * SR)); j = max(0, -i); n = min(len(x) - j, N - max(0, i))
    if n > 0: bus[max(0, i):max(0, i) + n] += x[j:j + n] * g
db = lambda v: 10 ** (v / 20)
zero = lambda: np.zeros((N, 2))
tt = np.arange(N) / SR
def curve(points): return np.interp(tt, [p[0] for p in points], [db(p[1]) for p in points])[:, None]

# --- the score: "We Will Get It", its long build, then its hardest entry, then its peak, then its own last bars
SCORE = 'public/music/getit.mp3'; HIT, DROP, PEAK = 52.955, 183.885, 208.82; L = 0.012
music = zero()
put(music, load(SCORE, ss=HIT - D, t=D - 0.05), 0, db(3), 0.12, 0.3)
put(music, load(SCORE, ss=DROP - 0.03, t=2 * BAR + 0.03), D - 0.03, db(3), 0.004, L)
put(music, load(SCORE, ss=PEAK - L, t=(T['end'] - D - 2 * BAR) + L), D + 2 * BAR - L, 1, L, 0.02)
music *= curve([(0, 0), (T['never'], 0), (T['black'], -8), (D - 0.06, -30), (D - 0.03, 0), (T['mark'], 0), (T['mark'] + 1.6, -1), (T['end'] - 1.3, -4), (T['end'], -60)])

# --- the drums: "Epical Drums 05", from 150 to 154 beats a minute. Its own swell leads to the first hit at 1.6 s
drums = zero(); d = load('public/music/drums5.mp3', 'atempo=1.0266667', t=40); first = 1.6 / 1.0266667
put(drums, d[:int((T['mark'] - D + first) * SR)], D - first, 1, 0.3, 0.05)
drums *= curve([(0, -60), (D - first, -20), (D - 0.1, -12), (D - 0.03, 0), (T['type'], -1), (T['day'], -1), (T['stay'], 1.5), (T['mark'], 1.5)])

# --- made here: a low hit with a tail, and air that rises into a cut
rng = np.random.default_rng(4)
def boom(length=2.6, f0=92, f1=36):
    t = np.arange(int(length * SR)) / SR; ph = 2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t * 11)) / SR
    return np.repeat((np.sin(ph) * np.exp(-t * 2.1) + 0.35 * rng.standard_normal(len(t)) * np.exp(-t * 60))[:, None], 2, 1)
def air(length, up=True):
    n = int(length * SR); w = rng.standard_normal((n, 2)); w = np.diff(w, axis=0, prepend=0); k = np.linspace(0, 1, n)[:, None]
    return w * (k ** 2.6 if up else (1 - k) ** 3)
fx = zero()
put(fx, boom(), 0, db(-9)); put(fx, boom(3.2), D, db(-3)); put(fx, boom(3.4, 80, 33), T['mark'], db(-2)); put(fx, boom(1.4), T['split'], db(-10)); put(fx, boom(1.4), T['day'], db(-9)); put(fx, boom(1.4), T['stay'], db(-8)); put(fx, boom(1.2, 80, 40), T['clay'], db(-12))
put(fx, air(1.7), T['black'] - 1.7, db(-26)); put(fx, air(0.5), T['split'] - 0.5, db(-24)); put(fx, air(0.6), T['mark'] - 0.62, db(-22)); put(fx, air(0.35), T['fast'] - 0.35, db(-25))
H = 30 / 77
one = lambda f, peak: (lambda x: x / np.abs(x).max() * peak)(load(f, 'silenceremove=start_periods=1:start_threshold=-40dB', t=1.2))
shut, slice_, tap, key, cloth = one('public/sfx/mixkit-1133.wav', 1), one('public/sfx/mixkit-2384.wav', 1), one('public/sfx/mixkit-2585.wav', 1), one('public/sfx/mixkit-2533.wav', 1), one('public/sfx/kenney-rpg-cloth1.ogg', 1)
for t in [T['m2'], T['m3']] + [T['show'] + i * H for i in range(5)]: put(fx, shut, t - 0.004, db(-15))
for t in [T['counted'], T['counted'] + .36, T['counted'] + .62, T['printed'], T['ledgers'], T['ledgers'] + 1.5 * H, T['receipt']]: put(fx, slice_, t - 0.01, db(-15))
for i in (0, 1, 2, 3, 5): put(fx, shut, T['wrote'] + i * H - 0.004, db(-17))
for i in range(5): put(fx, slice_, T['note'] - .14 + i * .035, db(-21))
for t in (T['tap'], T['receipt'] + 1.05, T['never'], T['never2']):
    for i in range(6): put(fx, key, t + i * 0.045, db(-24 + i))
for t in (T['f2'], T['f3'], T['f4']): put(fx, cloth, t - 0.03, db(-12))
for k in (.42, .62, .82): put(fx, key, T['type'] + k, db(-10))
put(fx, tap, T['reason'], db(-8)); put(fx, tap, T['saved'] - .05, db(-6))
for t in (T['counter'] + .12, T['home'] + .14, T['forget'] + .14, T['stay'] + .1, T['s2'] + .08, T['s3'] + .08): put(fx, tap, t, db(-13))
for t in (T['stay'] + .55, T['s2'] + .48, T['s3'] + .42): put(fx, key, t, db(-13))
for t in (T['rupee'], T['place'], T['split'] + .13, T['split'] + .26): put(fx, cloth, t - 0.05, db(-11))

# --- the voice
voice = zero()
LINE = {}
for k in range(1, 10):
    x = load(f'audio-src/ledger/v{k}.wav', 'highpass=f=70,equalizer=f=220:t=q:w=1:g=-1.5,equalizer=f=3400:t=q:w=0.9:g=3,acompressor=threshold=-22dB:ratio=3:attack=6:release=120')
    act = np.abs(x).max(1); rms = np.sqrt(np.mean(x[act > 0.02] ** 2)); LINE[k] = x * db(-15.5) / rms
for k, a, b, at in SAY:
    x = LINE[k][int(a * SR):int(b * SR)]; act = np.abs(x).max(1); r = np.sqrt(np.mean(x[act > 0.03] ** 2)); put(voice, x, at, (db(-14.2) / r) ** 0.7, 0.012, 0.05)
room = zero()
for ms, g in ((23, .10), (37, .08), (53, .065), (71, .05), (97, .035), (131, .022)): n = int(ms / 1000 * SR); room[n:] += voice[:-n, ::(-1 if ms % 2 else 1)] * g
voice += room
# --- everything steps back while the voice speaks
e = np.abs(voice).max(1); h = 480; m = e[:len(e) // h * h].reshape(-1, h).max(1); on = (m > 0.02).astype(float); w = 34
on = np.array([on[max(0, i - w):i + 9].max() for i in range(len(on))]); k = np.array([.2, .6, 1, .6, .2]); k = np.hanning(19); on = np.convolve(on, k / k.sum(), 'same'); on = np.interp(np.arange(N), np.arange(len(on)) * h, on)[:, None]
duck = lambda v: db(v * on)
rms = lambda x, a, b: 20 * np.log10(np.sqrt(np.mean(x[int(a * SR):int(b * SR)] ** 2)) + 1e-9)
def write(f, x):
    w = wave.open(f, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
bed = music * db(-3.5) * duck(-5.5) + drums * db(-5) * duck(-6) + fx * db(-1) * duck(-3)
def dip(x):  # a hole for the words, 1 to 4.5 kHz, only while they are said
    p = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'equalizer=f=2200:t=o:w=2.1:g=-9', '-f', 'f32le', '-'], input=x.astype('f4').tobytes(), capture_output=True, check=True).stdout
    return np.frombuffer(p, 'f4').reshape(-1, 2)[:N]
bed = bed * (1 - on) + dip(bed) * on
mix = voice + bed; pk = np.abs(mix).max(); mix = np.tanh(mix * 1.02 / 0.95) * 0.95 * 0.92
write('public/music/ledger.wav', mix); write('out/ledger-voice.wav', voice * .9); write('out/ledger-bed.wav', bed * .7)
print('peak before the soft limit', round(float(pk), 2), '| voice', round(rms(voice, 0, T['mark']), 1), '| bed before / after the drop', round(rms(bed, 1, D - 1), 1), round(rms(bed, D, T['mark']), 1))
