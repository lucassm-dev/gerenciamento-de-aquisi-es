import React, { createContext, useContext } from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

loadOutfit("normal", { weights: ["200", "300", "400", "500", "600", "700"], subsets: ["latin", "latin-ext"] });
loadInter("normal", { weights: ["400", "500", "600"], subsets: ["latin", "latin-ext"] });

// ---------------------------------------------------------------- theme
// Same identity as the class deck (apresentacao-aquisicoes-o-gerente.html)
export const T = {
  c: {
    bg: "#f7f6f2",
    surface: "#ffffff",
    ink: "#0a0a0a",
    ink2: "#1c1c1c",
    muted: "#5f5f5a",
    muted2: "#9a988f",
    line: "#e8e6e0",
    lineStrong: "#d4d2c9",
    hero: "#f58220",
    heroInk: "#a8520a",
    heroSoft: "rgba(245,130,32,.12)",
    teal: "#008c7e",
    tealInk: "#006b60",
    tealSoft: "rgba(0,140,126,.10)",
    danger: "#d9412b",
    dangerSoft: "rgba(217,65,43,.10)",
  },
  f: { display: "Outfit", body: "Inter" },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.65, 0, 0.35, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0),
  },
  spring: {
    snappy: { damping: 18, stiffness: 170, mass: 0.6 },
    smooth: { damping: 17, stiffness: 95, mass: 1 },
    soft: { damping: 15, stiffness: 70, mass: 1 },
    count: { damping: 30, stiffness: 50, mass: 1 },
  },
  shadow: "0 28px 56px -28px rgba(10,10,10,.22), 0 2px 6px -2px rgba(10,10,10,.05)",
} as const;

export const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ramp = (f: number, a: number, b: number, e = T.ease.out) =>
  interpolate(f, [a, b], [0, 1], { ...CL, easing: e });
export const spr = (f: number, fps: number, at: number, cfg: any = T.spring.smooth) =>
  spring({ frame: f - at, fps, config: cfg });
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------------------------------------------------------------- scene context + cues
type Word = { w: string; s: number; e: number };
export type SceneInfo = { id: string; frames: number; vo: number; words: Word[] };
const Ctx = createContext<SceneInfo | null>(null);
export const SceneProvider: React.FC<{ info: SceneInfo; children: React.ReactNode }> = ({ info, children }) => (
  <Ctx.Provider value={info}>{children}</Ctx.Provider>
);
export const useScene = () => useContext(Ctx)!;

const norm = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9%-]/g, "");

/** frame (relative to the scene) where the nth occurrence of `word` is spoken */
export const useCue = () => {
  const { fps } = useVideoConfig();
  const sc = useScene();
  const find = (word: string, nth = 0) => {
    const q = norm(word);
    // exact matches first, prefix matches only as a fallback
    for (const test of [(n: string) => n === q, (n: string) => n.startsWith(q)]) {
      let k = 0;
      for (let i = 0; i < sc.words.length; i++) {
        if (test(norm(sc.words[i].w))) {
          if (k === nth) return i;
          k++;
        }
      }
    }
    throw new Error(`cue not found: ${sc.id} "${word}" #${nth}`);
  };
  const at = (i: number) => Math.round(sc.vo + sc.words[i].s * fps);
  const c = (word: string, nth = 0, off = 0) => at(find(word, nth)) + off;
  /** frames of `count` consecutive spoken words starting at `word` */
  c.seq = (word: string, count: number, nth = 0) => {
    const i0 = find(word, nth);
    return Array.from({ length: count }, (_, k) => at(Math.min(i0 + k, sc.words.length - 1)));
  };
  c.end = () => Math.round(sc.vo + sc.words[sc.words.length - 1].e * fps);
  return c;
};

// ---------------------------------------------------------------- motion primitives
type InProps = {
  at: number;
  out?: number;
  y?: number;
  x?: number;
  s?: number;
  cfg?: any;
  blur?: boolean;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};
/** entrance = opacity + translate + scale (+ blur), optional faster exit */
export const In: React.FC<InProps> = ({ at, out, y = 34, x = 0, s = 0.965, cfg, blur = true, style, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - at, fps, config: cfg ?? T.spring.smooth });
  const o = out !== undefined ? ramp(f, out, out + 10, T.ease.in) : 0;
  const pc = Math.min(p, 1);
  const op = f < at ? 0 : Math.min(1, pc * 1.25) * (1 - o);
  const ty = interpolate(p, [0, 1], [y, 0]) - o * 26;
  const tx = interpolate(p, [0, 1], [x, 0]);
  const sc = interpolate(p, [0, 1], [s, 1]) - o * 0.02;
  const bl = blur ? (1 - pc) * 7 + o * 6 : 0;
  return (
    <div
      style={{
        ...style,
        opacity: op,
        transform: `translate(${tx}px, ${ty}px) scale(${sc})`,
        filter: bl > 0.05 ? `blur(${bl}px)` : undefined,
      }}
    >
      {children}
    </div>
  );
};

/** Absolutely positioned box */
export const Box: React.FC<{ l?: number; t?: number; r?: number; b?: number; w?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ l, t, r, b, w, h, style, children }) => (
  <div style={{ position: "absolute", left: l, top: t, right: r, bottom: b, width: w, height: h, ...style }}>{children}</div>
);

/** words revealed exactly when spoken */
export const SyncWords: React.FC<{
  words: string[];
  times: number[];
  style?: React.CSSProperties;
  hi?: number[];
  hiColor?: string;
  gap?: number;
  out?: number;
}> = ({ words, times, style, hi = [], hiColor = T.c.hero, gap = 22, out }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = out !== undefined ? ramp(f, out, out + 10, T.ease.in) : 0;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", columnGap: gap, ...style, opacity: 1 - o, transform: `translateY(${-o * 24}px)` }}>
      {words.map((w, i) => {
        const at = times[i] - 3;
        const p = spring({ frame: f - at, fps, config: T.spring.snappy });
        const pc = Math.min(p, 1);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: f < at ? 0 : pc,
              transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px)`,
              filter: pc < 0.98 ? `blur(${(1 - pc) * 6}px)` : undefined,
              color: hi.includes(i) ? hiColor : undefined,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/** animated number with pt-BR decimal comma */
export const Count: React.FC<{ at: number; to: number; dec?: number; style?: React.CSSProperties }> = ({ at, to, dec = 0, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - at, fps, config: T.spring.count });
  const v = interpolate(p, [0, 1], [0, to]);
  return <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>{v.toFixed(dec).replace(".", ",")}</span>;
};

/** horizontal line that draws from the left */
export const Rule: React.FC<{ at: number; w: number; color?: string; h?: number; style?: React.CSSProperties }> = ({ at, w, color = T.c.lineStrong, h = 2, style }) => {
  const f = useCurrentFrame();
  const p = ramp(f, at, at + 24, T.ease.inOut);
  return <div style={{ width: w * p, height: h, background: color, borderRadius: h, ...style }} />;
};

export const Sfx: React.FC<{ at: number; name: "whoosh" | "tick" | "pop" | "thud" | "chime"; vol?: number }> = ({ at, name, vol = 0.6 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={60}>
    <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
  </Sequence>
);

// ---------------------------------------------------------------- icons (line, 24 grid)
const CIRC = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const P: Record<string, string[]> = {
  clock: [CIRC(12, 12, 9), "M12 7v5l3.2 2"],
  globe: [CIRC(12, 12, 9), "M3 12h18", "M12 3c3 3.2 3 14.8 0 18", "M12 3c-3 3.2-3 14.8 0 18"],
  target: [CIRC(12, 12, 9), CIRC(12, 12, 5), CIRC(12, 12, 1)],
  doc: ["M6 3h8l4 4v14H6z", "M14 3v4h4", "M9 12h6", "M9 16h6"],
  factory: ["M3 21V10l5 3.5V10l5 3.5V10l5 3.5V5h3v16z", "M3 21h18", "M7 17h2", "M12 17h2"],
  vial: ["M8.5 3h7", "M10 3v13.5a2 2 0 0 0 4 0V3", "M10 10h4"],
  mask: ["M4 9.5c3-2.2 13-2.2 16 0v4c-3 3.4-13 3.4-16 0z", "M2 10.5h2", "M20 10.5h2", "M8 12h8"],
  wind: ["M3 8h10a3 3 0 1 0-3-3", "M3 12h14a3 3 0 1 1-3 3", "M3 16h6"],
  ship: ["M3 16l2 4.5h14l2-4.5z", "M5.5 16v-5h13v5", "M9.5 11V7h5v4", "M12 7V4"],
  check: ["M5 12.5l4.5 4.5L19 7.5"],
  x: ["M6.5 6.5l11 11", "M17.5 6.5l-11 11"],
  alert: ["M12 3.5l9.5 16.5h-19z", "M12 10v4.5", "M12 17.4v.2"],
  landmark: ["M3 21h18", "M5 21v-9", "M9.5 21v-9", "M14.5 21v-9", "M19 21v-9", "M2.5 10L12 4l9.5 6z"],
  hourglass: ["M6 3h12", "M6 21h12", "M7 3c0 6 10 6 10 9s-10 3-10 9", "M17 3c0 6-10 6-10 9s10 3 10 9"],
  phone: ["M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5z", "M11 18h2"],
  loop: ["M4 12a8 8 0 0 1 13.7-5.6", "M18 3v4h-4", "M20 12a8 8 0 0 1-13.7 5.6", "M6 21v-4h4"],
  book: ["M3.5 5.5h7v15h-7z", "M13.5 5.5h7v15h-7z", "M10.5 7.5h3"],
  coin: [CIRC(12, 12, 9), "M14.5 9.2c-.6-.9-1.6-1.3-2.6-1.3-1.5 0-2.6.8-2.6 2s1.1 1.7 2.7 2c1.6.3 2.8.9 2.8 2.1s-1.2 2.1-2.8 2.1c-1.1 0-2.1-.5-2.7-1.3", "M12 6v1.9", "M12 16.1V18"],
  shield: ["M12 3l8 3v6c0 5-3.6 8-8 9-4.4-1-8-4-8-9V6z", "M8.5 12l2.5 2.5 4.5-4.5"],
  flask: ["M9 3h6", "M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3", "M7.5 15h9"],
  scale: ["M12 4v17", "M7 21h10", "M5 7h14", "M5 7l-3 6a3 3 0 0 0 6 0z", "M19 7l-3 6a3 3 0 0 0 6 0z"],
  users: [CIRC(9, 8, 3.5), "M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5", "M16 4.8a3.5 3.5 0 0 1 0 6.4", "M18 14.8c2 .7 3.2 2.4 3.5 5.2"],
};
export const Icon: React.FC<{ name: keyof typeof P | string; size?: number; color?: string; sw?: number; p?: number; style?: React.CSSProperties }> = ({ name, size = 40, color = T.c.ink, sw = 1.7, p = 1, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {(P[name] ?? []).map((d, i) => (
      <path key={i} d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.max(0.001, p)} opacity={p > 0.01 ? 1 : 0} />
    ))}
  </svg>
);
/** icon that draws itself on when it appears */
export const DrawIcon: React.FC<{ at: number; name: string; size?: number; color?: string; sw?: number; style?: React.CSSProperties }> = ({ at, ...rest }) => {
  const f = useCurrentFrame();
  return <Icon {...rest} p={ramp(f, at, at + 26, T.ease.inOut)} />;
};

// ---------------------------------------------------------------- UI atoms
export const Chip: React.FC<{ children: React.ReactNode; dot?: string; style?: React.CSSProperties }> = ({ children, dot = T.c.teal, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      padding: "9px 18px 9px 16px",
      borderRadius: 999,
      border: `1px solid ${T.c.lineStrong}`,
      background: "rgba(255,255,255,.85)",
      fontFamily: T.f.display,
      fontWeight: 500,
      fontSize: 19,
      letterSpacing: "0.09em",
      textTransform: "uppercase",
      color: T.c.ink,
      ...style,
    }}
  >
    <span style={{ width: 8, height: 8, borderRadius: 8, background: dot, boxShadow: `0 0 0 4px ${dot}22` }} />
    {children}
  </div>
);

export const card: React.CSSProperties = {
  background: T.c.surface,
  border: `1px solid ${T.c.line}`,
  borderRadius: 22,
  boxShadow: T.shadow,
};

export const H: React.FC<{ size?: number; weight?: number; color?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ size = 80, weight = 600, color = T.c.ink, style, children }) => (
  <div style={{ fontFamily: T.f.display, fontWeight: weight, fontSize: size, letterSpacing: "-0.03em", lineHeight: 1.05, color, ...style }}>{children}</div>
);
export const Txt: React.FC<{ size?: number; weight?: number; color?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ size = 26, weight = 400, color = T.c.muted, style, children }) => (
  <div style={{ fontFamily: T.f.body, fontWeight: weight, fontSize: size, lineHeight: 1.4, color, ...style }}>{children}</div>
);
export const Eyebrow: React.FC<{ children: React.ReactNode; color?: string; style?: React.CSSProperties }> = ({ children, color = T.c.muted, style }) => (
  <div style={{ fontFamily: T.f.display, fontWeight: 500, fontSize: 18, letterSpacing: "0.14em", textTransform: "uppercase", color, ...style }}>{children}</div>
);

// ---------------------------------------------------------------- texture layers
export const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const d1 = Math.sin(f / 90) * 60;
  const d2 = Math.cos(f / 110) * 50;
  return (
    <AbsoluteFill style={{ background: T.c.bg, overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 1400, height: 1400, borderRadius: "50%", top: -760, left: -420 + d1, filter: "blur(40px)", background: `radial-gradient(circle, rgba(245,130,32,.10), transparent 62%)` }} />
      <div style={{ position: "absolute", width: 1300, height: 1300, borderRadius: "50%", bottom: -760, right: -380 - d2, filter: "blur(50px)", background: `radial-gradient(circle, rgba(0,140,126,.09), transparent 64%)` }} />
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${T.c.lineStrong} 1.3px, transparent 1.6px)`,
          backgroundSize: "38px 38px",
          backgroundPosition: `${(f * 0.12) % 38}px 0px`,
          opacity: 0.55,
          WebkitMaskImage: "radial-gradient(ellipse 75% 70% at 50% 50%, black 30%, transparent 85%)",
          maskImage: "radial-gradient(ellipse 75% 70% at 50% 50%, black 30%, transparent 85%)",
        }}
      />
    </AbsoluteFill>
  );
};

export const Grade: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ backgroundColor: T.c.hero, mixBlendMode: "soft-light", opacity: 0.06 }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.025), transparent 25%, transparent 78%, rgba(0,0,0,0.04))" }} />
  </AbsoluteFill>
);

export const Grain: React.FC = () => {
  const f = useCurrentFrame();
  const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        backgroundImage: noise,
        backgroundSize: "220px",
        backgroundPosition: `${(f * 7) % 220}px ${(f * 13) % 220}px`,
        opacity: 0.07,
        mixBlendMode: "multiply",
      }}
    />
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse at center, transparent 60%, rgba(40,30,10,0.10) 100%)" }} />
);
