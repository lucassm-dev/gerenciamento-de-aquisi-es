import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Box, card, Chip, Count, DrawIcon, Eyebrow, H, In, mix, ramp, Sfx, T, Txt, useCue } from "../lib";

const useS = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = useCue();
  return { f, fps, c };
};

// ====================================================================== S05 Planejar
const Option: React.FC<{ at: number; out: number; reject?: number; pick?: number; title: string; text: string; y: number }> = ({ at, out, reject, pick, title, text, y }) => {
  const f = useCurrentFrame();
  const rj = reject !== undefined ? ramp(f, reject, reject + 14) : 0;
  const pk = pick !== undefined ? ramp(f, pick, pick + 14) : 0;
  return (
    <In at={at} out={out} x={40} y={0} style={{ position: "absolute", left: 720, top: y }}>
      <div
        style={{
          ...card,
          width: 640,
          height: 150,
          padding: "0 34px",
          display: "flex",
          alignItems: "center",
          gap: 26,
          opacity: 1 - rj * 0.5,
          borderColor: pk > 0.5 ? T.c.hero : T.c.line,
          borderWidth: pk > 0.5 ? 2 : 1,
          boxShadow: pk > 0.5 ? `0 30px 60px -28px rgba(245,130,32,.45), 0 0 0 ${6 * pk}px ${T.c.heroSoft}` : T.shadow,
        }}
      >
        <div style={{ flex: 1 }}>
          <H size={37} weight={600} style={{ whiteSpace: "nowrap", textDecoration: rj > 0.5 ? "line-through" : "none", textDecorationThickness: 2, textDecorationColor: T.c.muted2 }}>
            {title}
          </H>
          <Txt size={23} style={{ marginTop: 6 }}>
            {text}
          </Txt>
        </div>
        {reject !== undefined && f >= reject ? <DrawIcon at={reject} name="x" size={40} color={T.c.muted} sw={2.2} /> : null}
        {pick !== undefined && f >= pick ? (
          <div style={{ padding: "7px 14px", borderRadius: 999, background: T.c.hero, color: "#fff", fontFamily: T.f.display, fontWeight: 600, fontSize: 16, flex: "none", letterSpacing: "0.08em", textTransform: "uppercase", opacity: pk, transform: `scale(${mix(0.8, 1, pk)})` }}>
            escolhida
          </div>
        ) : null}
      </div>
    </In>
  );
};

const Branch: React.FC<{ at: number; out: number; y: number; hot?: number; dim?: number }> = ({ at, out, y, hot, dim }) => {
  const f = useCurrentFrame();
  const p = ramp(f, at - 6, at + 14, T.ease.inOut);
  const o = ramp(f, out, out + 10, T.ease.in);
  const h = hot !== undefined ? ramp(f, hot, hot + 12) : 0;
  const d = dim !== undefined ? ramp(f, dim, dim + 12) : 0;
  const y0 = 555;
  return (
    <path
      d={`M500 ${y0} C 610 ${y0}, 610 ${y + 75}, 718 ${y + 75}`}
      stroke={h > 0.5 ? T.c.hero : T.c.lineStrong}
      strokeWidth={h > 0.5 ? 3 : 2}
      fill="none"
      pathLength={1}
      strokeDasharray="1 1"
      strokeDashoffset={1 - p}
      opacity={(1 - o) * (1 - d * 0.5)}
    />
  );
};

const CheckRow: React.FC<{ at: number; title: string; text: string; out?: number; color?: string; icon?: string }> = ({ at, title, text, out, color = T.c.teal, icon = "check" }) => (
  <In at={at} out={out} x={-24} y={0} cfg={T.spring.snappy}>
    <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "18px 0", borderBottom: `1px solid ${T.c.line}` }}>
      <div style={{ width: 46, height: 46, borderRadius: 46, background: `${color}1a`, display: "grid", placeItems: "center", flex: "none" }}>
        <DrawIcon at={at + 3} name={icon} size={26} color={color} sw={2.4} />
      </div>
      <div>
        <H size={34} weight={600}>
          {title}
        </H>
        <Txt size={22} style={{ marginTop: 2 }}>
          {text}
        </Txt>
      </div>
    </div>
  </In>
);

export const S05: React.FC = () => {
  const { f, c } = useS();
  const tC = c("nada");
  const outAB = tC - 8;
  const y1 = 330, y2 = 510, y3 = 690;
  const tTerc = c("terceira");
  return (
    <AbsoluteFill>
      <Box l={150} t={160} w={1600}>
        <In at={2} out={outAB}>
          <Chip dot={T.c.hero}>12.1 · Planejar</Chip>
        </In>
        <In at={c("análise")} out={outAB} y={26} style={{ marginTop: 22 }}>
          <H size={70} weight={600}>
            Fazer ou comprar?
          </H>
        </In>
      </Box>
      {/* tree */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <Branch at={c("Comprar")} out={outAB} y={y1} dim={c("permanente")} />
        <Branch at={c("Desenvolver")} out={outAB} y={y2} dim={c("anos")} />
        <Branch at={tTerc} out={outAB} y={y3} hot={tTerc} />
      </svg>
      <In at={c("análise") + 4} out={outAB} x={-30} y={0} style={{ position: "absolute", left: 150, top: 470 }}>
        <div style={{ ...card, width: 350, height: 170, padding: "28px 30px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <DrawIcon at={c("análise") + 8} name="scale" size={44} />
          <H size={32} weight={600}>
            Análise
            <br />
            fazer-ou-comprar
          </H>
        </div>
      </In>
      <Option at={c("Comprar")} out={outAB} reject={c("permanente")} y={y1} title="Comprar doses prontas" text="Rápido, mas cria dependência permanente" />
      <Option at={c("Desenvolver")} out={outAB} reject={c("anos")} y={y2} title="Desenvolver vacina própria" text="Autonomia total, mas levaria anos" />
      <Option at={tTerc} out={outAB} pick={c("encomenda")} y={y3} title="Encomenda tecnológica" text="Doses agora + produção nacional depois" />
      {/* legal card */}
      <In at={c("Marco")} out={outAB} x={40} y={0} style={{ position: "absolute", left: 1410, top: 330 }}>
        <div style={{ ...card, width: 400, height: 510, padding: "32px 32px", display: "flex", flexDirection: "column" }}>
          <DrawIcon at={c("Marco") + 4} name="landmark" size={44} />
          <Eyebrow style={{ marginTop: 18 }}>Base legal da ETEC</Eyebrow>
          <H size={34} weight={600} style={{ marginTop: 8 }}>
            Marco Legal de CT&amp;I
          </H>
          <Txt size={20} style={{ marginTop: 6 }}>
            Lei 10.973/2004 · Decreto 9.283/2018
          </Txt>
          <div style={{ marginTop: 22 }}>
            {[
              { at: c("solução"), t: "Contrata solução que ainda não existe no mercado" },
              { at: c("dispensar"), t: "Risco tecnológico permite dispensar a licitação" },
            ].map((r, i) => (
              <In key={i} at={r.at} x={-16} y={0} cfg={T.spring.snappy}>
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "12px 0", borderTop: `1px solid ${T.c.line}` }}>
                  <DrawIcon at={r.at + 2} name="check" size={26} color={T.c.teal} sw={2.4} style={{ flex: "none", marginTop: 2 }} />
                  <Txt size={21} color={T.c.ink2}>
                    {r.t}
                  </Txt>
                </div>
              </In>
            ))}
          </div>
          <In at={c("dispensar") + 20} y={10} style={{ marginTop: "auto" }}>
            <Txt size={17} color={T.c.muted2}>
              1ª encomenda tecnológica da saúde pública no Brasil
            </Txt>
          </In>
        </div>
      </In>

      {/* beat C */}
      <Box l={150} t={170} w={900}>
        <In at={tC - 2}>
          <Chip dot={T.c.hero}>12.1 · Planejar</Chip>
        </In>
        <In at={tC} y={30} style={{ marginTop: 22 }}>
          <H size={70} weight={600}>
            Nada foi improvisado
          </H>
        </In>
        <div style={{ marginTop: 30, width: 860 }}>
          <CheckRow at={c("prospecção")} title="Prospecção tecnológica" text="Nota Técnica 6/2020: vacinas em desenvolvimento" />
          <CheckRow at={c("critérios")} title="Critérios de seleção" text="Plataforma, fase dos ensaios, disposição a transferir" />
          <CheckRow at={c("comitês")} title="Governança" text="Comitês técnicos na Fiocruz e em Bio-Manguinhos" />
          <CheckRow at={c("mapa")} title="Mapa de riscos" text="Estudos preliminares exigidos pelo Decreto 9.283/2018" />
        </div>
      </Box>
      <In at={c("quase")} x={40} y={0} style={{ position: "absolute", left: 1150, top: 370 }}>
        <div style={{ ...card, width: 620, height: 430, padding: "40px 46px", display: "flex", flexDirection: "column" }}>
          <DrawIcon at={c("quase") + 4} name="coin" size={50} color={T.c.heroInk} />
          <Eyebrow style={{ marginTop: 22 }}>Orçamento garantido</Eyebrow>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 10 }}>
            <span style={{ fontFamily: T.f.display, fontWeight: 300, fontSize: 60, color: T.c.muted }}>R$</span>
            <Count at={c("quase") + 4} to={1.99} dec={2} style={{ fontFamily: T.f.display, fontWeight: 600, fontSize: 150, letterSpacing: "-0.04em", color: T.c.ink, lineHeight: 1 }} />
            <span style={{ fontFamily: T.f.display, fontWeight: 500, fontSize: 60, color: T.c.ink }}>bi</span>
          </div>
          <Txt size={22} style={{ marginTop: "auto" }}>
            Medida Provisória 994/2020 · crédito extraordinário
          </Txt>
        </div>
      </In>

      {[c("Comprar"), c("Desenvolver"), tTerc, c("Marco"), c("prospecção"), c("critérios"), c("comitês"), c("mapa")].map((t, i) => (
        <Sfx key={i} at={t - 2} name="tick" vol={0.42} />
      ))}
      <Sfx at={c("encomenda") - 2} name="pop" vol={0.4} />
      <Sfx at={c("quase") - 2} name="pop" vol={0.35} />
    </AbsoluteFill>
  );
};

// ====================================================================== S06 Conduzir
const Slot: React.FC<{ at: number; out: number; filled?: boolean; title: string; text: string }> = ({ at, out, filled, title, text }) => (
  <In at={at} out={out} y={40} cfg={T.spring.snappy}>
    <div
      style={{
        ...(filled ? card : {}),
        width: 470,
        height: 230,
        borderRadius: 22,
        border: filled ? `2px solid ${T.c.ink2}` : `2px dashed ${T.c.lineStrong}`,
        padding: "30px 34px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: filled ? T.c.surface : "transparent",
      }}
    >
      <DrawIcon at={at + 3} name={filled ? "flask" : "x"} size={44} color={filled ? T.c.ink : T.c.muted2} />
      <div>
        <H size={36} weight={filled ? 600 : 400} color={filled ? T.c.ink : T.c.muted2}>
          {title}
        </H>
        <Txt size={21} color={filled ? T.c.muted : T.c.muted2} style={{ marginTop: 4 }}>
          {text}
        </Txt>
      </div>
    </div>
  </In>
);

export const S06: React.FC = () => {
  const { c } = useS();
  const tB = c("contrato");
  const outA = tB - 8;
  const tSem = c("Sem");
  return (
    <AbsoluteFill>
      <Box l={150} t={160} w={1620}>
        <In at={2}>
          <Chip dot={T.c.hero}>12.2 · Conduzir</Chip>
        </In>
        <div style={{ display: "flex", gap: 22, marginTop: 22 }}>
          <In at={c("fornecedor")} y={26}>
            <H size={70} weight={600}>
              Um fornecedor.
            </H>
          </In>
          <In at={c("nenhuma")} y={26}>
            <H size={70} weight={300} color={T.c.muted}>
              Zero competição.
            </H>
          </In>
        </div>
      </Box>
      {/* beat A */}
      <Box l={150} t={420} style={{ display: "flex", gap: 40 }}>
        <Slot at={c("fornecedor") + 6} out={outA} filled title="AstraZeneca · Oxford" text="Vacina com transferência de tecnologia" />
        <Slot at={c("único") + 2} out={outA} title="Sem alternativa" text="Fonte única no mercado" />
        <Slot at={c("único") + 8} out={outA} title="Sem alternativa" text="Sem propostas para comparar" />
      </Box>
      <In at={c("cláusulas")} out={outA} y={20} style={{ position: "absolute", left: 150, top: 710 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <DrawIcon at={c("cláusulas") + 2} name="doc" size={38} />
          <Txt size={30} color={T.c.ink2}>
            Sem concorrência, quem protege o comprador são as <b>cláusulas</b>.
          </Txt>
        </div>
      </In>

      {/* beat B: contract */}
      <In at={tB} x={-40} y={0} style={{ position: "absolute", left: 150, top: 330 }}>
        <div style={{ ...card, width: 820, height: 560, padding: "36px 42px", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <DrawIcon at={tB + 4} name="doc" size={48} />
            <div>
              <Eyebrow>Contrato · Encomenda Tecnológica</Eyebrow>
              <H size={40} weight={600} style={{ marginTop: 4 }}>
                Fiocruz × AstraZeneca
              </H>
            </div>
            <In at={c("divulgado")} y={10} style={{ marginLeft: "auto" }}>
              <div style={{ padding: "8px 14px", borderRadius: 10, border: `1px solid ${T.c.lineStrong}`, fontFamily: T.f.display, fontSize: 18, letterSpacing: "0.06em", textTransform: "uppercase", color: T.c.ink2 }}>divulgado out/2020</div>
            </In>
          </div>
          <div style={{ marginTop: 24 }}>
            <CheckRow at={c("transferência")} title="Tecnologia incluída no preço" text="Transferência total para Bio-Manguinhos" />
            <CheckRow at={c("julho")} title="Margem de lucro zero" text="Para as duas partes, até 01/07/2021" />
            <CheckRow at={c("Câmara")} title="Contrato integral à Câmara" text="Enviado em 26/10/2020; sigilo só no que a LAI permite" />
          </div>
          <Txt size={16} color={T.c.muted2} style={{ marginTop: "auto" }}>
            Fonte: Agência Fiocruz de Notícias, 29/10/2020
          </Txt>
        </div>
      </In>
      {/* KPIs */}
      <Box l={1060} t={330} w={720}>
        <In at={c("cem")} out={tSem - 8} y={30}>
          <Eyebrow>Doses contratadas</Eyebrow>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
            <Count at={c("cem")} to={100.4} dec={1} style={{ fontFamily: T.f.display, fontWeight: 600, fontSize: 140, letterSpacing: "-0.04em", lineHeight: 1.05, color: T.c.ink }} />
            <span style={{ fontFamily: T.f.display, fontWeight: 400, fontSize: 50, color: T.c.muted }}>milhões</span>
          </div>
        </In>
        <In at={c("três")} out={tSem - 8} y={30} style={{ marginTop: 26 }}>
          <Eyebrow>Preço por dose</Eyebrow>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
            <span style={{ fontFamily: T.f.display, fontWeight: 300, fontSize: 60, color: T.c.muted }}>US$</span>
            <Count at={c("três")} to={3.16} dec={2} style={{ fontFamily: T.f.display, fontWeight: 600, fontSize: 140, letterSpacing: "-0.04em", lineHeight: 1.05, color: T.c.heroInk }} />
          </div>
        </In>
        <In at={c("Segundo")} out={tSem - 8} y={16} style={{ marginTop: 18 }}>
          <Txt size={23}>um dos menores preços negociados no mundo, segundo a Fiocruz</Txt>
        </In>
      </Box>
      <In at={tSem} x={40} y={0} style={{ position: "absolute", left: 1060, top: 400, width: 700 }}>
        <div style={{ borderLeft: `5px solid ${T.c.teal}`, paddingLeft: 34 }}>
          <H size={58} weight={500} style={{ lineHeight: 1.12 }}>
            Sem competição, a <span style={{ fontWeight: 700 }}>transparência</span> é o controle que resta.
          </H>
        </div>
      </In>
      {[c("fornecedor") + 4, c("único"), c("transferência"), c("julho"), c("Câmara")].map((t, i) => (
        <Sfx key={i} at={t - 2} name="tick" vol={0.42} />
      ))}
      <Sfx at={tB - 3} name="pop" vol={0.3} />
      <Sfx at={c("cem") - 2} name="pop" vol={0.32} />
      <Sfx at={c("três") - 2} name="pop" vol={0.32} />
    </AbsoluteFill>
  );
};

// ====================================================================== S07 Controlar
type Stop = [number, number];
const inStop = (f: number, stops: Stop[]) => stops.some(([a, b]) => f >= a && f < b);
const stopAmt = (f: number, stops: Stop[]) => Math.max(0, ...stops.map(([a, b]) => ramp(f, a, a + 8) * (1 - ramp(f, b, b + 14))));

const Link: React.FC<{ x1: number; x2: number; y: number; at: number; flowAt: number; stops: Stop[] }> = ({ x1, x2, y, at, flowAt, stops }) => {
  const f = useCurrentFrame();
  const draw = ramp(f, at, at + 20, T.ease.inOut);
  const s = stopAmt(f, stops);
  const len = x2 - x1;
  const flowOn = ramp(f, flowAt, flowAt + 12) * (1 - s);
  const mid = (x1 + x2) / 2;
  const gap = 26 * s;
  const col = s > 0.5 ? T.c.danger : T.c.ink2;
  return (
    <g>
      <line x1={x1} y1={y} x2={x1 + (mid - gap - x1) * draw} y2={y} stroke={col} strokeWidth={2.5} strokeDasharray={s > 0.5 ? "8 8" : undefined} opacity={0.75} />
      <line x1={mid + gap} y1={y} x2={mid + gap + (x2 - mid - gap) * draw} y2={y} stroke={col} strokeWidth={2.5} strokeDasharray={s > 0.5 ? "8 8" : undefined} opacity={0.75} />
      {Array.from({ length: 6 }).map((_, k) => {
        const pos = (f * 3.2 + (k * len) / 6) % len;
        const edge = Math.min(pos, len - pos) / 40;
        return <circle key={k} cx={x1 + pos} cy={y} r={6} fill={T.c.teal} opacity={flowOn * Math.min(1, edge)} />;
      })}
      <g opacity={s} transform={`translate(${mid} ${y}) scale(${0.6 + 0.4 * s})`}>
        <circle r={24} fill={T.c.danger} />
        <text y={9} textAnchor="middle" fontFamily={T.f.display} fontWeight={700} fontSize={28} fill="#fff">
          !
        </text>
      </g>
    </g>
  );
};

const Node: React.FC<{ at: number; x: number; y: number; icon: string; title: string; sub: string; danger?: number }> = ({ at, x, y, icon, title, sub, danger }) => {
  const f = useCurrentFrame();
  const d = danger ?? 0;
  return (
    <In at={at} y={30} cfg={T.spring.snappy} style={{ position: "absolute", left: x, top: y }}>
      <div style={{ ...card, width: 330, height: 132, padding: "0 26px", display: "flex", alignItems: "center", gap: 20, borderColor: d > 0.5 ? T.c.danger : T.c.line, borderWidth: d > 0.5 ? 2 : 1 }}>
        <DrawIcon at={at + 3} name={icon} size={50} color={d > 0.5 ? T.c.danger : T.c.ink} />
        <div>
          <H size={32} weight={600}>
            {title}
          </H>
          <Txt size={20} style={{ marginTop: 2 }}>
            {sub}
          </Txt>
        </div>
      </div>
    </In>
  );
};

const Event: React.FC<{ at: number; out: number; date: string; text: string; hit: number }> = ({ at, out, date, text, hit }) => {
  const f = useCurrentFrame();
  const h = ramp(f, hit, hit + 10);
  return (
    <In at={at} out={out} y={40} cfg={T.spring.snappy}>
      <div style={{ ...card, width: 500, height: 170, padding: "26px 30px", position: "relative", overflow: "hidden", borderColor: h > 0.5 ? "rgba(217,65,43,.45)" : T.c.line }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 6, background: T.c.danger, transform: `scaleY(${h})`, transformOrigin: "top" }} />
        <div style={{ fontFamily: T.f.display, fontWeight: 600, fontSize: 30, letterSpacing: "0.04em", color: h > 0.5 ? T.c.danger : T.c.ink }}>{date}</div>
        <Txt size={25} color={T.c.ink2} style={{ marginTop: 10 }}>
          {text}
        </Txt>
      </div>
    </In>
  );
};

const Status: React.FC<{ at: number; label: string; ok: boolean }> = ({ at, label, ok }) => {
  const col = ok ? T.c.teal : T.c.danger;
  return (
    <In at={at} y={30} cfg={T.spring.snappy}>
      <div style={{ ...card, width: 380, height: 120, padding: "0 26px", display: "flex", alignItems: "center", gap: 18, borderColor: ok ? T.c.line : T.c.danger, borderWidth: ok ? 1 : 2 }}>
        <div style={{ width: 54, height: 54, borderRadius: 54, background: `${col}1a`, display: "grid", placeItems: "center" }}>
          <DrawIcon at={at + 3} name={ok ? "check" : "x"} size={30} color={col} sw={2.6} />
        </div>
        <div>
          <H size={31} weight={600}>
            {label}
          </H>
          <Txt size={19} color={ok ? T.c.tealInk : T.c.danger}>
            {ok ? "funcionou" : "não havia"}
          </Txt>
        </div>
      </div>
    </In>
  );
};

export const S07: React.FC = () => {
  const { f, c } = useS();
  const tFab = c("fábrica");
  const tIfa = c("IFA");
  const tChina = c("China");
  const p1 = c("parou", 0);
  const p2 = c("parou", 1);
  const p3 = c("suspensas");
  const tC = c("controle", 1);
  const outEv = tC - 8;
  const stops: Stop[] = [
    [p1 - 2, p1 + 55],
    [p2 - 2, p2 + 50],
    [p3 - 2, 99999],
  ];
  const sAmt = stopAmt(f, stops);
  const y = 330;
  return (
    <AbsoluteFill>
      <Box l={150} t={150} w={1620}>
        <In at={2}>
          <Chip dot={T.c.danger}>12.3 · Controlar</Chip>
        </In>
      </Box>
      <In at={c("controle") + 2} y={26} style={{ position: "absolute", left: 150, top: 205 }}>
        <H size={60} weight={600}>
          O risco do fornecedor único <span style={{ fontWeight: 300, color: T.c.muted }}>se concretiza</span>
        </H>
      </In>
      {/* chain */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <Link x1={480} x2={795} y={y + 66} at={tIfa} flowAt={tChina + 6} stops={stops} />
        <Link x1={1125} x2={1440} y={y + 66} at={tFab + 12} flowAt={tChina + 14} stops={stops.map(([a, b]) => [a + 8, b + 8] as Stop)} />
      </svg>
      <Node at={tIfa - 2} x={150} y={y} icon="ship" title="IFA · China" sub="insumo importado" danger={sAmt} />
      <Node at={tFab} x={795} y={y} icon="factory" title="Bio-Manguinhos" sub="formula e envasa · RJ" />
      <Node at={tFab + 10} x={1440} y={y} icon="vial" title="Doses · SUS" sub="Ministério da Saúde" />

      {/* events */}
      <Box l={150} t={575} style={{ display: "flex", gap: 60 }}>
        <Event at={c("maio")} out={outEv} hit={p1} date="MAI / 2021" text="Produção suspensa por falta de IFA" />
        <Event at={c("junho")} out={outEv} hit={p2} date="JUN / 2021" text="Nova parada, de cerca de 10 dias" />
        <Event at={c("setembro")} out={outEv} hit={p3} date="SET / 2021" text="Entrega de vacinas interrompida" />
      </Box>

      {/* beat C */}
      <In at={tC} y={20} style={{ position: "absolute", left: 150, top: 545 }}>
        <Eyebrow>O processo de controle, na prática</Eyebrow>
      </In>
      <Box l={150} t={590} style={{ display: "flex", gap: 33 }}>
        <Status at={c("detectados")} label="Detectado" ok />
        <Status at={c("comunicados")} label="Comunicado" ok />
        <Status at={c("replanejados")} label="Replanejado" ok />
        <Status at={c("corretiva")} label="Ação corretiva" ok={false} />
      </Box>
      <In at={c("Com")} y={24} style={{ position: "absolute", left: 150, top: 770 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <DrawIcon at={c("Com") + 2} name="hourglass" size={52} color={T.c.danger} />
          <H size={46} weight={500}>
            Com fornecedor único, a única resposta era <span style={{ fontWeight: 700, color: T.c.danger }}>esperar</span>.
          </H>
        </div>
      </In>

      <Sfx at={tIfa - 3} name="pop" vol={0.3} />
      <Sfx at={c("maio") - 2} name="tick" vol={0.4} />
      <Sfx at={c("junho") - 2} name="tick" vol={0.4} />
      <Sfx at={c("setembro") - 2} name="tick" vol={0.4} />
      <Sfx at={p1 - 3} name="thud" vol={0.55} />
      <Sfx at={p2 - 3} name="thud" vol={0.55} />
      <Sfx at={p3 - 3} name="thud" vol={0.6} />
      {[c("detectados"), c("comunicados"), c("replanejados")].map((t, i) => (
        <Sfx key={i} at={t - 2} name="tick" vol={0.42} />
      ))}
      <Sfx at={c("corretiva") - 3} name="thud" vol={0.45} />
    </AbsoluteFill>
  );
};
