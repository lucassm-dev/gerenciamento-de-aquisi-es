"""Build src/timeline.json from src/vo-timings.json (shared by Remotion + audio.py)."""
import json, math, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
FPS = 30
LEAD = {"s01_hook": 1.4}  # seconds of visuals before the voice starts
DEFAULT_LEAD = 0.6
TAIL = 1.1
OUTRO = 7.0

vo = json.loads((ROOT / "src" / "vo-timings.json").read_text(encoding="utf-8"))
t = 0.0
scenes = []
for s in vo:
    lead = LEAD.get(s["id"], DEFAULT_LEAD)
    dur = lead + s["end"] + TAIL
    f0 = round(t * FPS)
    nf = math.ceil(dur * FPS)
    scenes.append({"id": s["id"], "from": f0, "frames": nf, "voFrom": f0 + round(lead * FPS),
                   "file": s["file"], "speechEnd": s["end"]})
    t = (f0 + nf) / FPS
outro_from = round(t * FPS)
scenes.append({"id": "s11_outro", "from": outro_from, "frames": round(OUTRO * FPS), "voFrom": None,
               "file": None, "speechEnd": 0})
total = outro_from + round(OUTRO * FPS)
(ROOT / "src" / "timeline.json").write_text(json.dumps({"fps": FPS, "total": total, "scenes": scenes}, indent=1), encoding="utf-8")
print(f"total {total} frames = {total / FPS:.1f}s ({int(total / FPS // 60)}:{total / FPS % 60:04.1f})")
for s in scenes:
    print(f"{s['id']:14s} from {s['from'] / FPS:7.2f}s  dur {s['frames'] / FPS:6.2f}s")
