"""Generate per-scene narration MP3s + word timings with edge-tts.
Usage: python scripts/tts.py [voice] [rate]
Writes public/vo/<id>.mp3 and src/vo-timings.json
"""
import asyncio, json, sys, pathlib
import edge_tts

ROOT = pathlib.Path(__file__).resolve().parent.parent
VOICE = sys.argv[1] if len(sys.argv) > 1 else "pt-BR-AntonioNeural"
RATE = sys.argv[2] if len(sys.argv) > 2 else "+6%"

async def gen(scene):
    out = ROOT / "public" / "vo" / f"{scene['id']}.mp3"
    out.parent.mkdir(parents=True, exist_ok=True)
    com = edge_tts.Communicate(scene["text"], VOICE, rate=RATE, boundary="WordBoundary")
    words = []
    with open(out, "wb") as f:
        async for chunk in com.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                words.append({
                    "w": chunk["text"],
                    "s": chunk["offset"] / 1e7,
                    "e": (chunk["offset"] + chunk["duration"]) / 1e7,
                })
    return {"id": scene["id"], "file": f"vo/{scene['id']}.mp3",
            "end": words[-1]["e"] if words else 0, "words": words}

async def main():
    scenes = json.loads((ROOT / "narration.json").read_text(encoding="utf-8"))
    res = [await gen(s) for s in scenes]
    (ROOT / "src").mkdir(exist_ok=True)
    (ROOT / "src" / "vo-timings.json").write_text(
        json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    total = sum(r["end"] for r in res)
    for r in res:
        print(f"{r['id']:16s} {r['end']:6.2f}s  {len(r['words'])} words")
    print(f"TOTAL speech {total:.1f}s")

asyncio.run(main())
