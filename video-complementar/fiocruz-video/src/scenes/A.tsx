import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Box, card, Chip, DrawIcon, Eyebrow, H, In, mix, ramp, Rule, Sfx, spr, SyncWords, T, Txt, useCue, useScene } from "../lib";

const useS = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = useCue();
  const sc = useScene();
  return { f, fps, c, sc };
};

// ====================================================================== S01 hook
const Vial: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const reveal = ramp(f, at, at + 60, T.ease.inOut);
  const float = Math.sin(f / 32) * 8;
  const q = ramp(f, at + 40, at + 70);
  const dash = { stroke: T.c.ink2, strokeWidth: 2.2, strokeDasharray: "10 9", fill: "none", strokeLinecap: "round" as const };
  return (
    <div style={{ transform: `translateY(${float}px) rotate(${Math.sin(f / 48) * 1.2}deg)` }}>
      <svg width={300} height={640} viewBox="0 0 240 560">
        <defs>
          <clipPath id="vialclip">
            <rect x={0} y={560 - 560 * reveal} width={240} height={560} />
          </clipPath>
        </defs>
        <g clipPath="url(#vialclip)">
          <rect x={68} y={18} width={104} height={58} rx={10} {...dash} />
          <path d="M84 76 L84 118 Q40 138 40 190 L40 500 Q40 540 80 540 L160 540 Q200 540 200 500 L200 190 Q200 138 156 118 L156 76" {...dash} />
          <path d="M40 300 H200" {...dash} strokeDashoffset={-f * 0.6} opacity={0.5} />
          <rect x={58} y={360} width={124} height={120} rx={8} {...dash} opacity={0.6} />
        </g>
        <text x={120} y={444} textAnchor="middle" fontFamily={T.f.display} fontWeight={300} fontSize={110} fill={T.c.muted2} opacity={q} transform={`translate(0 ${(1 - q) * 14})`}>
          ?
        </text>
      </svg>
    </div>
  );
};

export const S01: React.FC = () => {
  const { f, c } = useS();
  const q = c.seq("Como", 9);
  const t2020 = c("Em 2020");
  const shift = ramp(f, t2020 - 4, t2020 + 26, T.ease.inOut);
  const tPm = c("PMBOK");
  const tGer = c("Gerenciamento");
  return (
    <AbsoluteFill>
      <Box l={150} t={0} w={1160} h={1080} style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ transform: `translateY(${-shift * 120}px) scale(${1 - shift * 0.16})`, transformOrigin: "left center" }}>
          <In at={4}>
            <Eyebrow>Vídeo complementar · Caso Fiocruz</Eyebrow>
          </In>
          <SyncWords
            words={["Como", "se", "compra", "um", "produto", "que", "ainda", "não", "existe?"]}
            times={q}
            hi={[6, 7, 8]}
            gap={28}
            style={{ fontFamily: T.f.display, fontSize: 118, fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.04, marginTop: 30, maxWidth: 1120, color: T.c.ink }}
          />
        </div>
        <Box l={0} t={640} w={1160}>
          <In at={t2020} y={24}>
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <Chip dot={T.c.teal}>Fiocruz · 2020</Chip>
              <Txt size={28}>a pergunta que precisou ser respondida</Txt>
            </div>
          </In>
          <div style={{ marginTop: 44, display: "flex", alignItems: "center", gap: 28 }}>
            <Rule at={tPm - 6} w={6} h={86} color={T.c.teal} />
            <div>
              <In at={tPm} y={18}>
                <Eyebrow color={T.c.tealInk}>Guia PMBOK · área de conhecimento</Eyebrow>
              </In>
              <In at={tGer} y={30}>
                <H size={76} weight={500} style={{ marginTop: 8 }}>
                  Gerenciamento de Aquisições
                </H>
              </In>
            </div>
          </div>
        </Box>
      </Box>
      <Box l={1390} t={190}>
        <Vial at={8} />
      </Box>
      <In at={70} style={{ position: "absolute", left: 1352, top: 860, width: 380, textAlign: "center" }} y={12}>
        <Eyebrow style={{ fontSize: 15 }}>produto · ainda em ensaio clínico</Eyebrow>
      </In>
      <Sfx at={t2020 - 2} name="pop" vol={0.35} />
      <Sfx at={tGer - 2} name="tick" vol={0.5} />
    </AbsoluteFill>
  );
};

// ====================================================================== S02 context
const fib = (n: number) => {
  const pts: [number, number, number][] = [];
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = g * i;
    pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
  }
  return pts;
};
const PTS = fib(1100);
const SEED: [number, number, number] = (() => {
  const lat = (30 * Math.PI) / 180;
  const lon = (-40 * Math.PI) / 180;
  return [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)];
})();

const Globe: React.FC<{ spreadAt: number; r?: number }> = ({ spreadAt, r = 300 }) => {
  const f = useCurrentFrame();
  const rot = f * 0.0045;
  const tilt = 0.32;
  const ct = Math.cos(tilt), st = Math.sin(tilt);
  const cr = Math.cos(rot), sr = Math.sin(rot);
  const circles: React.ReactNode[] = [];
  PTS.forEach(([x, y, z], i) => {
    // spin around Y
    const x1 = x * cr - z * sr;
    const z1 = x * sr + z * cr;
    // tilt around X
    const y2 = y * ct - z1 * st;
    const z2 = y * st + z1 * ct;
    if (z2 < -0.05) return;
    const depth = (z2 + 1) / 2;
    const d = Math.acos(Math.max(-1, Math.min(1, x * SEED[0] + y * SEED[1] + z * SEED[2])));
    const inf = ramp(f, spreadAt + d * 52, spreadAt + d * 52 + 16);
    const col = inf > 0.5 ? T.c.hero : T.c.ink2;
    circles.push(
      <circle key={i} cx={x1 * r} cy={-y2 * r} r={1.6 + 2.6 * depth + inf * 1.1} fill={col} opacity={(0.16 + 0.62 * depth) * (inf > 0.5 ? 1 : 0.85)} />,
    );
  });
  return (
    <svg width={r * 2 + 80} height={r * 2 + 80} viewBox={`${-r - 40} ${-r - 40} ${r * 2 + 80} ${r * 2 + 80}`}>
      <circle cx={0} cy={0} r={r + 18} fill="none" stroke={T.c.lineStrong} strokeWidth={1.2} strokeDasharray="3 7" />
      {circles}
    </svg>
  );
};

const ProductCard: React.FC<{ at: number; out?: number; icon: string; label: string; sub: string; dashed?: boolean }> = ({ at, out, icon, label, sub, dashed }) => (
  <In at={at} out={out} y={40} cfg={T.spring.snappy}>
    <div
      style={{
        ...card,
        width: 238,
        height: 214,
        padding: "26px 24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        border: dashed ? `2px dashed ${T.c.ink2}` : card.border,
        background: dashed ? "rgba(255,255,255,.6)" : T.c.surface,
        boxShadow: dashed ? "none" : T.shadow,
      }}
    >
      <DrawIcon at={at + 2} name={icon} size={54} color={T.c.ink} />
      <div>
        <H size={34} weight={600}>
          {label}
        </H>
        <Txt size={19} style={{ marginTop: 4 }}>
          {sub}
        </Txt>
      </div>
    </div>
  </In>
);

const Queue: React.FC<{ at: number; devAt: number; lateAt: number; endAt: number }> = ({ at, devAt, lateAt, endAt }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const N = 24;
  const y = 640;
  const head = 1390;
  const sp = 42;
  const devs = [500, 640, 780];
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {devs.map((dy, i) => {
          const p = ramp(f, devAt + 6 + i * 4, devAt + 30 + i * 4, T.ease.inOut);
          return <path key={i} d={`M${head + 20} ${y} C ${head + 90} ${y}, ${head + 90} ${dy}, ${head + 160} ${dy}`} stroke={T.c.lineStrong} strokeWidth={2} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />;
        })}
        {Array.from({ length: N }).map((_, i) => {
          const p = spring({ frame: f - at - (N - i) * 1.6, fps, config: T.spring.smooth });
          const x = mix(-60, head - i * sp, Math.min(1.02, p));
          const bob = Math.sin(f / 18 + i) * 1.6;
          return <circle key={i} cx={x} cy={y + bob} r={13} fill={T.c.ink2} opacity={f < at ? 0 : 0.85 - i * 0.012} />;
        })}
        {(() => {
          const p = spring({ frame: f - lateAt, fps, config: T.spring.soft });
          const x = mix(-60, head - N * sp - 30, Math.min(1.02, p));
          const hot = ramp(f, endAt - 4, endAt + 8);
          return (
            <g opacity={f < lateAt ? 0 : 1}>
              <circle cx={x} cy={y} r={13 + hot * 5} fill={hot > 0.5 ? T.c.hero : T.c.ink2} />
              <circle cx={x} cy={y} r={13 + hot * 22} fill="none" stroke={T.c.hero} strokeWidth={2} opacity={hot * (0.6 + 0.3 * Math.sin(f / 6))} />
            </g>
          );
        })()}
      </svg>
      {devs.map((dy, i) => (
        <In key={i} at={devAt + i * 4} x={30} y={0} style={{ position: "absolute", left: head + 166, top: dy - 38 }}>
          <div style={{ ...card, width: 300, height: 76, display: "flex", alignItems: "center", gap: 14, padding: "0 20px", borderRadius: 16 }}>
            <DrawIcon at={devAt + i * 4 + 4} name="flask" size={30} />
            <Txt size={22} weight={500} color={T.c.ink}>
              Desenvolvedor {String.fromCharCode(65 + i)}
            </Txt>
          </div>
        </In>
      ))}
      <In at={at + 20} y={14} style={{ position: "absolute", left: 420, top: y + 46 }}>
        <Eyebrow>dezenas de países na mesma fila</Eyebrow>
      </In>
      <In at={endAt} y={16} style={{ position: "absolute", left: head - N * sp - 120, top: y - 104 }}>
        <div style={{ fontFamily: T.f.display, fontWeight: 600, fontSize: 30, color: T.c.heroInk }}>fim da fila ↓</div>
      </In>
    </AbsoluteFill>
  );
};

const Phase: React.FC<{ at: number; label: string; state: "done" | "now" }> = ({ at, label, state }) => {
  const f = useCurrentFrame();
  return (
    <In at={at} x={-20} y={0} cfg={T.spring.snappy}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "16px 0", borderBottom: `1px solid ${T.c.line}` }}>
        {state === "done" ? (
          <div style={{ width: 34, height: 34, borderRadius: 34, background: T.c.tealSoft, display: "grid", placeItems: "center" }}>
            <DrawIcon at={at + 4} name="check" size={22} color={T.c.teal} sw={2.4} />
          </div>
        ) : (
          <div style={{ width: 34, height: 34, borderRadius: 34, display: "grid", placeItems: "center", boxShadow: `0 0 0 ${4 + 4 * (0.5 + 0.5 * Math.sin(f / 7))}px ${T.c.heroSoft}`, background: T.c.hero }}>
            <div style={{ width: 10, height: 10, borderRadius: 10, background: "#fff" }} />
          </div>
        )}
        <Txt size={27} weight={500} color={T.c.ink}>
          {label}
        </Txt>
        <Txt size={21} style={{ marginLeft: "auto" }} color={state === "done" ? T.c.tealInk : T.c.heroInk}>
          {state === "done" ? "concluída" : "em andamento"}
        </Txt>
      </div>
    </In>
  );
};

export const S02: React.FC = () => {
  const { f, c } = useS();
  const tMar = c("Março");
  const tDecl = c("declara");
  const tPand = c("pandemia");
  const tB = c("poucas");
  const tC = c("Só");
  const tD = c("dezenas");
  const outA = tB - 8;
  const outB = tC - 8;
  const outC = tD - 8;
  const globeOut = ramp(f, outB, outB + 12, T.ease.in);
  const globeIn = spr(f, 30, 2, T.spring.soft);
  return (
    <AbsoluteFill>
      {/* globe A+B */}
      <Box l={1080} t={150} style={{ opacity: Math.min(1, globeIn) * (1 - globeOut), transform: `scale(${mix(0.9, 1, Math.min(1, globeIn)) - globeOut * 0.06})` }}>
        <Globe spreadAt={tPand - 6} />
      </Box>
      <In at={tPand + 6} out={outB} y={12} style={{ position: "absolute", left: 1190, top: 880, width: 560, textAlign: "center" }}>
        <Eyebrow>Covid-19 · alcance global</Eyebrow>
      </In>

      {/* beat A */}
      <Box l={150} t={250} w={900}>
        <In at={tMar - 4} out={outA}>
          <Eyebrow>Organização Mundial da Saúde</Eyebrow>
        </In>
        <In at={tMar} out={outA} y={40}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 26, marginTop: 18 }}>
            <H size={210} weight={200} style={{ letterSpacing: "-0.05em" }}>
              11
            </H>
            <div>
              <H size={72} weight={500}>
                mar
              </H>
              <H size={72} weight={300} color={T.c.muted}>
                2020
              </H>
            </div>
          </div>
        </In>
        <In at={tDecl} out={outA} y={30} style={{ marginTop: 34 }}>
          <H size={58} weight={500}>
            A Covid-19 é declarada
            <br />
            <span style={{ fontWeight: 700 }}>pandemia</span>
          </H>
        </In>
      </Box>

      {/* beat B */}
      <Box l={150} t={210} w={860}>
        {[
          { at: c("fronteiras"), icon: "landmark", t: "Fronteiras se fecham" },
          { at: c("cadeias"), icon: "ship", t: "Cadeias de suprimento travam" },
        ].map((it, i) => (
          <In key={i} at={it.at} out={outB} y={26} style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <DrawIcon at={it.at + 2} name={it.icon} size={44} />
              <H size={46} weight={500}>
                {it.t}
              </H>
            </div>
          </In>
        ))}
        <In at={c("disputar")} out={outB} y={20} style={{ marginTop: 44 }}>
          <Eyebrow>Países disputando os mesmos produtos</Eyebrow>
        </In>
        <div style={{ display: "flex", gap: 22, marginTop: 22 }}>
          <div>
            <ProductCard at={c("máscaras")} icon="mask" out={outB} label="Máscaras" sub="EPI em falta" />
          </div>
          <div>
            <ProductCard at={c("respiradores")} icon="wind" out={outB} label="Respiradores" sub="UTIs lotadas" />
          </div>
          <div>
            <ProductCard at={c("vacina")} icon="vial" out={outB} label="Vacina" sub="ainda não existia" dashed />
          </div>
        </div>
      </Box>

      {/* beat C */}
      <Box l={150} t={300} w={760}>
        <In at={c("meados")} out={outC}>
          <Eyebrow>Meados de 2020</Eyebrow>
        </In>
        <SyncWords words={["Nenhuma", "vacina", "pronta."]} times={c.seq("nenhuma", 3)} out={outC} gap={24} style={{ fontFamily: T.f.display, fontWeight: 600, fontSize: 112, letterSpacing: "-0.035em", lineHeight: 1.02, marginTop: 18, color: T.c.ink }} />
        <In at={c("testes")} out={outC} y={20} style={{ marginTop: 34 }}>
          <Txt size={30}>As candidatas mais promissoras ainda estavam em testes clínicos.</Txt>
        </In>
      </Box>
      <In at={c("Oxford")} out={outC} x={50} y={0} style={{ position: "absolute", left: 1060, top: 290, width: 700 }}>
        <div style={{ ...card, padding: "34px 40px" }}>
          <Eyebrow>Candidata</Eyebrow>
          <H size={50} weight={600} style={{ marginTop: 8, marginBottom: 14 }}>
            Oxford · AstraZeneca
          </H>
          <Phase at={c("Oxford") + 8} label="Fase 1 · segurança" state="done" />
          <Phase at={c("Oxford") + 13} label="Fase 2 · resposta imune" state="done" />
          <Phase at={c("AstraZeneca") + 6} label="Fase 3 · eficácia" state="now" />
        </div>
      </In>

      {/* beat D */}
      <Box l={150} t={190} w={1500}>
        <SyncWords words={["Dezenas", "de", "países,"]} times={c.seq("dezenas", 3)} gap={20} style={{ fontFamily: T.f.display, fontWeight: 600, fontSize: 76, letterSpacing: "-0.03em", color: T.c.ink }} />
        <SyncWords words={["poucos", "desenvolvedores."]} times={c.seq("poucos", 2)} gap={20} style={{ fontFamily: T.f.display, fontWeight: 300, fontSize: 76, letterSpacing: "-0.03em", color: T.c.muted }} />
      </Box>
      <Queue at={tD + 4} devAt={c("poucos")} lateAt={c("demorasse")} endAt={c("fim")} />

      <Sfx at={tMar - 3} name="pop" vol={0.3} />
      <Sfx at={c("máscaras") - 2} name="tick" vol={0.45} />
      <Sfx at={c("respiradores") - 2} name="tick" vol={0.45} />
      <Sfx at={c("vacina") - 2} name="tick" vol={0.45} />
      <Sfx at={c("Oxford") - 3} name="pop" vol={0.3} />
      <Sfx at={c("fim") - 2} name="pop" vol={0.4} />
    </AbsoluteFill>
  );
};


// ====================================================================== S03 problem
const FrontCard: React.FC<{ at: number; n: string; icon: string; title: string; text: string; activeTo: number; hot?: number }> = ({ at, n, icon, title, text, activeTo, hot }) => {
  const f = useCurrentFrame();
  const act = ramp(f, at, at + 14) * (1 - ramp(f, activeTo, activeTo + 14));
  const h = hot !== undefined ? ramp(f, hot, hot + 14) : 0;
  const lift = -14 * Math.max(act, h);
  return (
    <In at={at} y={50} cfg={T.spring.snappy}>
      <div
        style={{
          ...card,
          width: 300,
          height: 400,
          padding: "30px 28px",
          display: "flex",
          flexDirection: "column",
          transform: `translateY(${lift}px)`,
          borderColor: h > 0.5 ? T.c.hero : card.border as string,
          borderWidth: h > 0.5 ? 2 : 1,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", left: 0, top: 0, height: 5, width: `${Math.max(act, h) * 100}%`, background: h > 0.5 ? T.c.hero : T.c.teal }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <DrawIcon at={at + 3} name={icon} size={52} color={h > 0.5 ? T.c.heroInk : T.c.ink} />
          <div style={{ fontFamily: T.f.display, fontWeight: 300, fontSize: 30, color: T.c.muted2, fontVariantNumeric: "tabular-nums" }}>{n}</div>
        </div>
        <H size={42} weight={600} style={{ marginTop: "auto" }}>
          {title}
        </H>
        <Txt size={21} style={{ marginTop: 10, minHeight: 116 }}>
          {text}
        </Txt>
      </div>
    </In>
  );
};

export const S03: React.FC = () => {
  const { c, sc } = useS();
  const items = [
    { at: c("prazo"), icon: "clock", title: "Prazo", text: "Ditado pela pandemia, e não pelo projeto." },
    { at: c("mercado"), icon: "globe", title: "Mercado", text: "Em disputa: muitos países, poucos fornecedores." },
    { at: c("escopo"), icon: "target", title: "Escopo", text: "Sem eficácia comprovada para pôr em contrato." },
    { at: c("compra"), icon: "doc", title: "Licitação", text: "A compra pública exigia um processo de meses." },
    { at: c("Bio-Manguinhos"), icon: "factory", title: "Capacidade", text: "Bio-Manguinhos envasava, mas não produzia o IFA." },
  ];
  const tIfa = c("IFA");
  return (
    <AbsoluteFill>
      <Box l={162} t={170} w={1600}>
        <In at={4}>
          <Chip dot={T.c.teal}>O desafio da Fiocruz</Chip>
        </In>
        <In at={c("cinco")} y={30} style={{ marginTop: 26 }}>
          <H size={80} weight={600}>
            Cinco frentes de pressão
          </H>
        </In>
      </Box>
      <Box l={162} t={420} style={{ display: "flex", gap: 24 }}>
        {items.map((it, i) => (
          <FrontCard key={i} n={`0${i + 1}`} {...it} activeTo={i < 4 ? items[i + 1].at : sc.frames} hot={i === 4 ? tIfa : undefined} />
        ))}
      </Box>
      <In at={tIfa + 2} y={18} style={{ position: "absolute", left: 162, top: 862 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontFamily: T.f.display, fontWeight: 700, fontSize: 26, color: T.c.heroInk }}>IFA</span>
          <Txt size={24}>insumo farmacêutico ativo: o princípio ativo da vacina, importado</Txt>
        </div>
      </In>
      {items.map((it, i) => (
        <Sfx key={i} at={it.at - 2} name="tick" vol={0.45} />
      ))}
      <Sfx at={tIfa - 2} name="pop" vol={0.35} />
    </AbsoluteFill>
  );
};

// ====================================================================== S04 PMBOK
const Proc: React.FC<{ at: number; until: number; n: string; group: string; title: string; text: string }> = ({ at, until, n, group, title, text }) => {
  const f = useCurrentFrame();
  const act = ramp(f, at, at + 12) * (1 - ramp(f, until, until + 12));
  return (
    <In at={at} y={50} cfg={T.spring.snappy}>
      <div style={{ ...card, width: 500, height: 330, padding: "34px 38px", display: "flex", flexDirection: "column", borderColor: act > 0.5 ? T.c.ink2 : T.c.line, transform: `translateY(${-10 * act}px)` }}>
        <Eyebrow style={{ fontSize: 16 }}>{group}</Eyebrow>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 18 }}>
          <span style={{ fontFamily: T.f.display, fontWeight: 300, fontSize: 64, color: act > 0.5 ? T.c.hero : T.c.ink2, letterSpacing: "-0.03em" }}>{n}</span>
          <H size={54} weight={600}>
            {title}
          </H>
        </div>
        <Txt size={25} style={{ marginTop: "auto" }}>
          {text}
        </Txt>
      </div>
    </In>
  );
};

const Arrow: React.FC<{ at: number; x: number; y: number }> = ({ at, x, y }) => {
  const f = useCurrentFrame();
  const p = ramp(f, at, at + 18, T.ease.inOut);
  return (
    <svg width={90} height={40} style={{ position: "absolute", left: x, top: y }} viewBox="0 0 90 40">
      <path d="M8 20 H78 M66 9 L80 20 L66 31" stroke={T.c.ink2} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
    </svg>
  );
};

export const S04: React.FC = () => {
  const { c, sc } = useS();
  const tP = c("Planejar");
  const tC = c("Conduzir");
  const tK = c("controlar");
  return (
    <AbsoluteFill>
      <Box l={120} t={170} w={1680}>
        <In at={c("Gerenciamento") - 4}>
          <Chip dot={T.c.teal}>PMBOK · 6ª edição</Chip>
        </In>
        <In at={c("Gerenciamento")} y={30} style={{ marginTop: 26 }}>
          <H size={80} weight={600}>
            Três processos, <span style={{ fontWeight: 300, color: T.c.muted }}>sempre nesta ordem</span>
          </H>
        </In>
      </Box>
      <Box l={120} t={450} style={{ display: "flex", gap: 90 }}>
        <Proc at={tP} until={tC} n="12.1" group="Planejamento" title="Planejar" text="Fazer em casa ou comprar? De quem? Com qual contrato?" />
        <Proc at={tC} until={tK} n="12.2" group="Execução" title="Conduzir" text="Selecionar o fornecedor, negociar e assinar." />
        <Proc at={tK} until={sc.frames + 30} n="12.3" group="Monitoramento e controle" title="Controlar" text="Acompanhar a entrega e agir quando o fornecedor não cumpre." />
      </Box>
      <Arrow at={tC - 6} x={620} y={595} />
      <Arrow at={tK - 6} x={1210} y={595} />
      <Sfx at={tP - 2} name="tick" vol={0.5} />
      <Sfx at={tC - 2} name="tick" vol={0.5} />
      <Sfx at={tK - 2} name="tick" vol={0.5} />
    </AbsoluteFill>
  );
};

