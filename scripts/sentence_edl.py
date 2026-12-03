"""Build an EDL that only cuts in real SILENCE at sentence boundaries — never mid-word.
User rule (Dec 2026): "bila cut, habiskan ayat atau perkataan dulu, jangan cut ayat tergantung".
Whisper word times are approximate (ends are often early), so every cut point is placed by
the audio itself: the start/end of a kept sentence moves into the nearest stretch of silence
(>= 60 ms below SIL dB). If the speaker runs straight into the next (dropped) sentence with no
pause, that neighbour sentence is kept too rather than chopping a word.
Usage: python3 -I scripts/sentence_edl.py transcript.json audio16k.wav out_edl.json "HOOK_IDS" "KEEP_IDS"
"""
import json, sys, wave
import numpy as np
tj, wav, out, hook_ids, keep_ids = sys.argv[1:6]
MAX_GAP, SIL, MIN_SIL, HOP = 0.55, -42.0, 0.08, 0.01
t = json.load(open(tj))
W = [w for s in t for w in s["words"] if w["e"] - w["s"] > 0.005]
sents, cur = [], []
for w in W:
    cur.append(w)
    if w["w"].strip()[-1:] in ".?!": sents.append(cur); cur = []
if cur: sents.append(cur)
N = len(sents)
wf = wave.open(wav); A = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768; SR = wf.getframerate()
DUR = len(A) / SR
nb = int(DUR / HOP)
env = np.array([20 * np.log10(np.sqrt(np.mean(A[int(i * HOP * SR):int((i + 1) * HOP * SR)] ** 2)) + 1e-9) for i in range(nb)])
quiet = env < SIL
k = int(MIN_SIL / HOP)
def silence_after(t0, limit):
    """first time >= t0 that sits inside a silent run of MIN_SIL (returns middle of the first 60ms)"""
    i = int(t0 / HOP)
    while i + k <= min(nb, int(limit / HOP)):
        if quiet[i:i + k].all(): return (i + k / 2) * HOP
        i += 1
    return None
def silence_before(t0, limit):
    i = int(t0 / HOP) - k
    while i >= max(0, int(limit / HOP)):
        if quiet[i:i + k].all(): return (i + k / 2) * HOP
        i -= 1
    return None
def resolve(ids):
    ids = sorted(set(ids)); changed = True
    while changed:
        changed = False
        for i in list(ids):
            s = sents[i]
            nxt = sents[i + 1][0]["s"] if i + 1 < N else DUR
            prv = sents[i - 1][-1]["e"] if i else 0.0
            if i + 1 < N and (i + 1) not in ids and silence_after(s[-1]["e"] - 0.05, nxt + 0.25) is None:
                ids.append(i + 1); changed = True
            if i > 0 and (i - 1) not in ids and silence_before(s[0]["s"] + 0.03, prv - 0.25) is None:
                ids.append(i - 1); changed = True
        ids = sorted(set(ids))
    return ids
def span(i):
    s = sents[i]
    nxt = sents[i + 1][0]["s"] if i + 1 < N else DUR
    prv = sents[i - 1][-1]["e"] if i else 0.0
    b = silence_after(s[-1]["e"] - 0.05, nxt + 0.25) or min(DUR, s[-1]["e"] + 0.3)
    a = silence_before(s[0]["s"] + 0.03, prv - 0.25) if i else 0.0
    if a is None: a = max(0.0, s[0]["s"] - 0.1)
    # a little air, but only while it is still silent (never into the next word)
    j = int(b / HOP)
    while j < nb and quiet[j] and (j * HOP) < b + 0.12: j += 1
    b = max(b, j * HOP - 0.01)
    if i:  # same for the start: back off into silence only
        j = int(a / HOP)
        while j > 0 and quiet[j - 1] and (j * HOP) > a - 0.08: j -= 1
        a = min(a, j * HOP + 0.01)
    return a, b
def build(ids, zoom=None):
    clips = []
    for i in ids:
        a, b = span(i)
        if clips and clips[-1]["_last"] == i - 1 and sents[i][0]["s"] - sents[i - 1][-1]["e"] <= MAX_GAP:
            clips[-1]["end"] = round(b, 3); clips[-1]["_last"] = i; continue
        c = {"start": round(a, 3), "end": round(b, 3), "_last": i}
        if zoom: c["zoom"] = zoom
        clips.append(c)
    return clips
hook_req = [int(x) for x in hook_ids.split(",") if x]
keep_req = [int(x) for x in keep_ids.split(",") if x]
hook, keep = resolve(hook_req), resolve(keep_req)
added = sorted(set(hook + keep) - set(hook_req + keep_req))
edl_h, edl_b = build(hook, zoom=1.1), build(keep)
for j, c in enumerate(edl_b):
    if j % 4 == 2: c["zoom"] = 1.08
# never overlap source audio between consecutive body clips
for x, y in zip(edl_b, edl_b[1:]):
    if y["start"] < x["end"]:
        mid = (x["end"] + y["start"]) / 2; x["end"] = y["start"] = round(mid, 3)
edl = [{kk: v for kk, v in c.items() if kk != "_last"} for c in edl_h + edl_b]
json.dump(edl, open(out, "w"), indent=1)
print("auto-kept (no pause to cut on):", added, [" ".join(w["w"].strip() for w in sents[i]) for i in added])
print("clips", len(edl), "total", round(sum(c["end"] - c["start"] for c in edl), 2))
def db(a, b):
    seg = A[int(a * SR):int(b * SR)]; return 20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-9)
for c in edl:
    print(f'{c["start"]:7.2f}-{c["end"]:7.2f}  in {db(c["start"], c["start"] + 0.03):6.1f}dB  out {db(c["end"] - 0.03, c["end"]):6.1f}dB')
