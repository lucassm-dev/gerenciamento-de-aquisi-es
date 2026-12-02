"""Attach the script's punctuation to each spoken word (field "t") in src/vo-timings.json."""
import json, pathlib, re, unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
norm = lambda s: re.sub(r"[^a-z0-9%-]", "", unicodedata.normalize("NFD", s).encode("ascii", "ignore").decode().lower())

scenes = {s["id"]: s["text"] for s in json.loads((ROOT / "narration.json").read_text(encoding="utf-8"))}
vo = json.loads((ROOT / "src" / "vo-timings.json").read_text(encoding="utf-8"))
for s in vo:
    toks = scenes[s["id"]].split()
    k = 0
    for w in s["words"]:
        target = norm(w["w"])
        acc, used = "", []
        while k < len(toks) and len(acc) < len(target):
            acc += norm(toks[k]); used.append(toks[k]); k += 1
        if acc != target:
            raise SystemExit(f"mismatch in {s['id']}: {w['w']!r} vs {used}")
        w["t"] = " ".join(used)
(ROOT / "src" / "vo-timings.json").write_text(json.dumps(vo, ensure_ascii=False, indent=1), encoding="utf-8")
print("ok")
