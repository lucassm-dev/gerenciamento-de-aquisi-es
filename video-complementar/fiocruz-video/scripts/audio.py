"""Music bed (looped Mixkit track, ducked under the VO) + synthesized SFX kit.
Writes public/music/bed.wav and public/sfx/*.wav. Needs scratch/m160s.wav (48k stereo decode).
"""
import json, pathlib, wave
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 48000
rng = np.random.default_rng(7)


def read_wav(p):
    w = wave.open(str(p))
    ch, n = w.getnchannels(), w.getnframes()
    x = np.frombuffer(w.readframes(n), np.int16).astype(np.float32) / 32768
    return x.reshape(-1, ch)


def write_wav(p, x):
    p.parent.mkdir(parents=True, exist_ok=True)
    x = np.clip(x, -1, 1)
    if x.ndim == 1:
        x = np.stack([x, x], 1)
    w = wave.open(str(p), "wb")
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype(np.int16).tobytes())
    w.close()


tl = json.loads((ROOT / "src" / "timeline.json").read_text())
vo = {s["id"]: s for s in json.loads((ROOT / "src" / "vo-timings.json").read_text(encoding="utf-8"))}
fps, total = tl["fps"], tl["total"]
N = int(total / fps * SR)

# ---------- music bed: loop body with equal-power crossfades ----------
src = read_wav(ROOT / "scratch" / "m160s.wav")
a, b, xf = int(1.0 * SR), int(104.0 * SR), int(3.0 * SR)
body = src[a:b]
bed = np.zeros((N + SR, 2), np.float32)
pos = 0
t = np.linspace(0, np.pi / 2, xf)[:, None]
fin, fout = np.sin(t), np.cos(t)
first = True
while pos < N:
    seg = body.copy()
    if not first:
        seg[:xf] *= fin
    seg[-xf:] *= fout
    end = min(pos + len(seg), len(bed))
    bed[pos:end] += seg[: end - pos]
    pos += len(seg) - xf
    first = False
bed = bed[:N]

# ---------- ducking envelope from word timings ----------
active = np.zeros(N, bool)
for s in tl["scenes"]:
    if not s["file"]:
        continue
    base = s["voFrom"] / fps
    words = vo[s["id"]]["words"]
    # merge words into spans, bridging gaps < 0.7 s
    spans = []
    for w in words:
        st, en = base + w["s"], base + w["e"]
        if spans and st - spans[-1][1] < 0.7:
            spans[-1][1] = en
        else:
            spans.append([st, en])
    for st, en in spans:
        active[int(max(0, st - 0.15) * SR): int((en + 0.25) * SR)] = True
target = np.where(active, 0.034, 0.11).astype(np.float32)
# smooth (one-pole, ~250 ms)
k = 1 - np.exp(-1 / (0.25 * SR))
env = np.empty_like(target)
acc = target[0]
# vectorised-ish smoothing in blocks for speed
blk = 480
for i in range(0, N, blk):
    tgt = target[i:i + blk].mean()
    acc += (tgt - acc) * (1 - (1 - k) ** blk)
    env[i:i + blk] = acc
fade_in = np.clip(np.arange(N) / (2.5 * SR), 0, 1)
fade_out = np.clip((N - np.arange(N)) / (5.0 * SR), 0, 1)
env *= fade_in * fade_out
bed *= env[:, None]
write_wav(ROOT / "public" / "music" / "bed.wav", bed)
print("bed.wav", N / SR, "s")

# ---------- SFX kit (synthesized, deterministic) ----------
def env_ad(n, att, dec):
    e = np.ones(n)
    na = int(att * SR)
    e[:na] = np.linspace(0, 1, na)
    e[na:] = np.exp(-np.arange(n - na) / (dec * SR))
    return e


def lowpass(x, cutoff):
    a_ = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc = (1 - a_) * x[i] + a_ * acc
        y[i] = acc
    return y

# whoosh: filtered noise with swelling envelope, sweep up
n = int(0.7 * SR)
tt = np.arange(n) / SR
noise = rng.standard_normal(n)
sh = np.sin(np.pi * np.clip(tt / 0.7, 0, 1)) ** 2.2
wh = lowpass(noise, 1800) - lowpass(noise, 250)
write_wav(ROOT / "public" / "sfx" / "whoosh.wav", wh / np.abs(wh).max() * sh * 0.5)

# tick: short soft sine blip
n = int(0.12 * SR); tt = np.arange(n) / SR
tick = np.sin(2 * np.pi * 1550 * tt) * env_ad(n, 0.002, 0.018) + 0.4 * np.sin(2 * np.pi * 3100 * tt) * env_ad(n, 0.001, 0.008)
write_wav(ROOT / "public" / "sfx" / "tick.wav", tick * 0.35)

# pop: rising sine
n = int(0.16 * SR); tt = np.arange(n) / SR
f = 380 + 520 * (tt / tt[-1])
pop = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(n, 0.004, 0.05)
write_wav(ROOT / "public" / "sfx" / "pop.wav", pop * 0.45)

# thud: falling sine (low impact) + click
n = int(0.9 * SR); tt = np.arange(n) / SR
f = 42 + 90 * np.exp(-tt / 0.05)
thud = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(n, 0.003, 0.28)
thud += lowpass(rng.standard_normal(n), 2500) * env_ad(n, 0.001, 0.012) * 0.6
write_wav(ROOT / "public" / "sfx" / "thud.wav", thud / np.abs(thud).max() * 0.8)

# chime: soft bell (two partials)
n = int(1.8 * SR); tt = np.arange(n) / SR
ch = sum(amp * np.sin(2 * np.pi * fr * tt) * env_ad(n, 0.005, dec)
         for fr, amp, dec in [(880, 1, 0.6), (1320, 0.5, 0.4), (1760, 0.25, 0.25), (440, 0.3, 0.9)])
write_wav(ROOT / "public" / "sfx" / "chime.wav", ch / np.abs(ch).max() * 0.4)
print("sfx ok")
