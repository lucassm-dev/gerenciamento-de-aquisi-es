// Render many stills with one bundle: node scripts/stills.mjs out/stills 0.3,0.6,0.92 [frame,frame...]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const outDir = process.argv[2] ?? "out/stills";
const fracs = (process.argv[3] ?? "0.3,0.62,0.93").split(",").map(Number);
const extra = (process.argv[4] ?? "").split(",").filter(Boolean).map(Number);
const tl = JSON.parse(fs.readFileSync("src/timeline.json", "utf8"));
fs.mkdirSync(outDir, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: "Fiocruz" });
let frames = extra.length ? extra : tl.scenes.flatMap((s) => fracs.map((p) => s.from + Math.round(s.frames * p)));
for (const frame of frames) {
  const out = path.join(outDir, `f${String(frame).padStart(5, "0")}.png`);
  await renderStill({ composition, serveUrl, frame, output: out, scale: 0.5, overwrite: true });
  process.stdout.write(`${frame} `);
}
console.log("\ndone");
