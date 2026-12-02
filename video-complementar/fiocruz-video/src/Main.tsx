import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import tl from "./timeline.json";
import vo from "./vo-timings.json";
import { Bg, Grade, Grain, ramp, SceneInfo, SceneProvider, Sfx, T, Vignette } from "./lib";
import { S01, S02, S03, S04 } from "./scenes/A";
import { S05, S06, S07 } from "./scenes/B";
import { S08, S09, S10, S11 } from "./scenes/C";

const COMPS: Record<string, React.FC> = {
  s01_hook: S01,
  s02_contexto: S02,
  s03_problema: S03,
  s04_pmbok: S04,
  s05_planejar: S05,
  s06_conduzir: S06,
  s07_controlar: S07,
  s08_desfecho: S08,
  s09_licao: S09,
  s10_fecho: S10,
  s11_outro: S11,
};

const CHAPTER: Record<string, string> = {
  s01_hook: "Introdução",
  s02_contexto: "O contexto",
  s03_problema: "O desafio",
  s04_pmbok: "PMBOK · 3 processos",
  s05_planejar: "12.1 Planejar",
  s06_conduzir: "12.2 Conduzir",
  s07_controlar: "12.3 Controlar",
  s08_desfecho: "O desfecho",
  s09_licao: "O balanço",
  s10_fecho: "No O Gerente",
  s11_outro: "Fontes",
};

const voById = Object.fromEntries((vo as any[]).map((v) => [v.id, v]));

const SceneWrap: React.FC<{ frames: number; children: React.ReactNode }> = ({ frames, children }) => {
  const f = useCurrentFrame();
  const inP = ramp(f, 0, 18);
  const outP = ramp(f, frames - 12, frames - 1, T.ease.in);
  const cam = interpolate(f, [0, frames], [1, 1.022], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: T.ease.inOut });
  const y = (1 - inP) * 22 - outP * 26;
  const bl = (1 - inP) * 6 + outP * 7;
  return (
    <AbsoluteFill
      style={{
        opacity: inP * (1 - outP),
        transform: `translateY(${y}px) scale(${cam})`,
        filter: bl > 0.05 ? `blur(${bl}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const sceneAt = (f: number) => {
  let cur = tl.scenes[0];
  for (const s of tl.scenes) if (f >= s.from) cur = s;
  return cur;
};

const TopBar: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = sceneAt(f);
  const idx = tl.scenes.indexOf(sc);
  const p = spring({ frame: f - sc.from - 6, fps, config: T.spring.snappy });
  const intro = ramp(f, 4, 26);
  const narrated = tl.scenes.length - 1;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: intro }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 96, padding: "0 72px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Img src={staticFile("logo-unifef.png")} style={{ height: 30, width: "auto" }} />
          <div style={{ width: 1, height: 18, background: T.c.lineStrong }} />
          <div style={{ fontFamily: T.f.display, fontWeight: 500, fontSize: 16, letterSpacing: "0.08em", textTransform: "uppercase", color: T.c.ink }}>Gerenciamento de Aquisições</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 28, fontFamily: T.f.display, fontSize: 16, letterSpacing: "0.08em", textTransform: "uppercase" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, color: T.c.ink, fontWeight: 500 }}>
            <span style={{ width: 7, height: 7, borderRadius: 7, background: T.c.hero, boxShadow: `0 0 0 4px ${T.c.heroSoft}` }} />
            Caso Fiocruz
            <span
              style={{
                color: T.c.muted,
                fontWeight: 400,
                display: "inline-block",
                opacity: Math.min(1, p),
                transform: `translateY(${(1 - Math.min(1, p)) * 10}px)`,
              }}
            >
              · {CHAPTER[sc.id]}
            </span>
          </div>
          {idx < narrated ? (
            <div style={{ fontVariantNumeric: "tabular-nums", color: T.c.ink }}>
              {String(idx + 1).padStart(2, "0")}
              <span style={{ color: T.c.muted2, marginLeft: 6 }}>/ {String(narrated).padStart(2, "0")}</span>
            </div>
          ) : null}
        </div>
      </div>
      {/* progress */}
      <div style={{ position: "absolute", left: 0, bottom: 0, height: 4, width: (f / tl.total) * 1920, background: T.c.ink2, opacity: 0.75 }} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- captions
type Group = { from: number; to: number; words: { w: string; at: number }[] };
const buildGroups = (): Group[] => {
  const fps = tl.fps;
  const out: Group[] = [];
  for (const s of tl.scenes) {
    if (!s.file) continue;
    const words = voById[s.id].words as { w: string; t: string; s: number; e: number }[];
    let cur: Group | null = null;
    let chars = 0;
    words.forEach((w, i) => {
      const at = s.voFrom + Math.round(w.s * fps);
      const prev = i > 0 ? words[i - 1].t : "";
      const hardStop = /[.?!:;]$/.test(prev);
      const comma = /,$/.test(prev) && (cur?.words.length ?? 0) >= 3;
      if (!cur || hardStop || comma || cur.words.length >= 8 || chars + w.t.length > 46) {
        if (cur) out.push(cur);
        cur = { from: at, to: at, words: [] };
        chars = 0;
      }
      cur.words.push({ w: w.t, at });
      cur.to = s.voFrom + Math.round(w.e * fps);
      chars += w.t.length + 1;
    });
    if (cur) out.push(cur);
  }
  // hold each group until the next starts (max 0.6 s of tail)
  for (let i = 0; i < out.length; i++) {
    const next = out[i + 1]?.from ?? Infinity;
    out[i].to = Math.min(next, out[i].to + 18);
  }
  return out;
};
const GROUPS = buildGroups();

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const g = GROUPS.find((x) => f >= x.from - 2 && f < x.to);
  if (!g) return null;
  const pin = ramp(f, g.from - 2, g.from + 5);
  const pout = ramp(f, g.to - 5, g.to, T.ease.in);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, display: "flex", justifyContent: "center", pointerEvents: "none" }}>
      <div
        style={{
          opacity: pin * (1 - pout),
          transform: `translateY(${(1 - pin) * 8}px)`,
          padding: "11px 24px",
          borderRadius: 14,
          background: "rgba(255,255,255,.82)",
          border: `1px solid ${T.c.line}`,
          boxShadow: "0 10px 30px -16px rgba(10,10,10,.25)",
          fontFamily: T.f.body,
          fontWeight: 500,
          fontSize: 29,
          letterSpacing: "-0.005em",
          display: "flex",
          gap: 9,
        }}
      >
        {g.words.map((w, i) => (
          <span key={i} style={{ color: f >= w.at ? T.c.ink : T.c.muted2 }}>
            {w.w}
          </span>
        ))}
      </div>
    </div>
  );
};

export const Main: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: T.c.bg }}>
      <Bg />
      {tl.scenes.map((s) => {
        const C = COMPS[s.id];
        const info: SceneInfo = {
          id: s.id,
          frames: s.frames,
          vo: s.voFrom ? s.voFrom - s.from : 0,
          words: s.file ? voById[s.id].words : [],
        };
        return (
          <Sequence key={s.id} from={s.from} durationInFrames={s.frames} name={s.id}>
            <SceneProvider info={info}>
              <SceneWrap frames={s.frames}>
                <C />
              </SceneWrap>
            </SceneProvider>
          </Sequence>
        );
      })}
      <TopBar />
      <Captions />
      <Grade />
      <Grain />
      <Vignette />
      {/* audio */}
      <Audio src={staticFile("music/bed.wav")} volume={0.85} />
      {tl.scenes.map((s) =>
        s.file ? (
          <Sequence key={`vo-${s.id}`} from={s.voFrom!} name={`vo-${s.id}`}>
            <Audio src={staticFile(s.file)} volume={1} />
          </Sequence>
        ) : null,
      )}
      {tl.scenes.slice(1).map((s) => (
        <Sfx key={`w-${s.id}`} at={s.from - 8} name="whoosh" vol={0.32} />
      ))}
    </AbsoluteFill>
  );
};
