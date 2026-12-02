import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Box, card, Chip, Count, DrawIcon, Eyebrow, H, In, ramp, Sfx, SyncWords, T, Txt, useCue, useScene } from "../lib";

const useS = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = useCue();
  const sc = useScene();
  return { f, fps, c, sc };
};

// ====================================================================== S08 desfecho
const Milestone: React.FC<{ at: number; out: number; x: number; date: string; text: string; hot?: boolean }> = ({ at, out, x, date, text, hot }) => {
  const f = useCurrentFrame();
  const p = ramp(f, at - 4, at + 10);
  const col = hot ? T.c.hero : T.c.teal;
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: x - 16,
          top: 584 - 16,
          width: 32,
          height: 32,
          borderRadius: 32,
          background: col,
          transform: `scale(${p})`,
          boxShadow: `0 0 0 ${8 + (hot ? 4 * Math.sin(f / 8) : 0)}px ${hot ? T.c.heroSoft : T.c.tealSoft}`,
          opacity: 1 - ramp(f, out, out + 10, T.ease.in),
        }}
      />
      <In at={at} out={out} y={30} cfg={T.spring.snappy} style={{ position: "absolute", left: x - 230, top: 630, width: 460 }}>
        <div style={{ ...card, padding: "26px 30px", borderColor: hot ? T.c.hero : T.c.line, borderWidth: hot ? 2 : 1 }}>
          <div style={{ fontFamily: T.f.display, fontWeight: 600, fontSize: 28, letterSpacing: "0.04em", color: hot ? T.c.heroInk : T.c.tealInk }}>{date}</div>
          <Txt size={25} color={T.c.ink2} style={{ marginTop: 8 }}>
            {text}
          </Txt>
        </div>
      </In>
    </>
  );
};

export const S08: React.FC = () => {
  const { f, c } = useS();
  const tB = c("Em 2021");
  const outA = tB - 8;
  const tC = c("Comprar");
  const outB = tC - 8;
  const strike = ramp(f, c("cláusula") + 4, c("cláusula") + 20, T.ease.inOut);
  const lineP = ramp(f, tB - 6, c("fevereiro") + 6, T.ease.inOut);
  const lineOut = ramp(f, outB, outB + 10, T.ease.in);
  return (
    <AbsoluteFill>
      {/* beat A */}
      <Box l={150} t={330} w={1620}>
        <In at={2} out={outA}>
          <Eyebrow>O desfecho</Eyebrow>
        </In>
        <In at={4} out={outA} y={30} style={{ marginTop: 20 }}>
          <H size={96} weight={600}>
            A saída não veio de uma{" "}
            <span style={{ position: "relative", color: strike > 0.5 ? T.c.muted2 : T.c.ink }}>
              cláusula
              <span style={{ position: "absolute", left: -6, right: -6, top: "54%", height: 7, borderRadius: 7, background: T.c.ink2, transform: `scaleX(${strike})`, transformOrigin: "left" }} />
            </span>
            .
          </H>
        </In>
        <In at={c("Veio", 1)} out={outA} y={30} style={{ marginTop: 26 }}>
          <H size={96} weight={300} color={T.c.muted}>
            Veio da <span style={{ fontWeight: 600, color: T.c.tealInk }}>estratégia de 2020</span>.
          </H>
        </In>
      </Box>

      {/* beat B: timeline */}
      <Box l={150} t={160} w={1620}>
        <In at={tB} out={outB} y={26}>
          <H size={70} weight={600}>
            Da dependência <span style={{ fontWeight: 300, color: T.c.muted }}>à produção nacional</span>
          </H>
        </In>
      </Box>
      <div style={{ position: "absolute", left: 200, top: 582, height: 4, width: 1520 * lineP, borderRadius: 4, background: T.c.lineStrong, opacity: (lineP > 0 ? 1 : 0) * (1 - lineOut) }} />
      <Milestone at={tB} out={outB} x={420} date="2021" text="Contrato de transferência total de tecnologia" />
      <Milestone at={c("janeiro")} out={outB} x={960} date="JAN / 2022" text="Registro da vacina com IFA nacional" />
      <Milestone at={c("fevereiro")} out={outB} x={1500} date="FEV / 2022" text="1º lote 100% produzido no Brasil" hot />
      <In at={c("cem")} out={outB} y={30} style={{ position: "absolute", left: 1170, top: 330, width: 600, textAlign: "right" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "flex-end", gap: 10 }}>
          <Count at={c("cem")} to={100} style={{ fontFamily: T.f.display, fontWeight: 600, fontSize: 150, letterSpacing: "-0.045em", lineHeight: 1, color: T.c.heroInk }} />
          <span style={{ fontFamily: T.f.display, fontWeight: 500, fontSize: 90, color: T.c.heroInk }}>%</span>
        </div>
        <Eyebrow style={{ marginTop: 6 }}>produzido no Brasil</Eyebrow>
      </In>

      {/* beat C */}
      <Box l={150} t={250} w={1620}>
        {(() => {
          const ts = c.seq("Comprar", 8);
          const big = { fontFamily: T.f.display, fontWeight: 600, fontSize: 96, letterSpacing: "-0.035em", lineHeight: 1.06, color: T.c.ink };
          return (
            <>
              <SyncWords words={["Comprar", "a", "tecnologia,"]} times={ts.slice(0, 3)} hi={[1, 2]} hiColor={T.c.tealInk} gap={26} style={big} />
              <SyncWords words={["e", "não", "só", "o", "produto,"]} times={ts.slice(3)} gap={26} style={big} />
            </>
          );
        })()}
        <SyncWords
          words={["resolveu", "o", "problema", "que", "a", "própria", "compra", "tinha", "criado."]}
          times={c.seq("resolveu", 9)}
          gap={20}
          style={{ fontFamily: T.f.display, fontWeight: 300, fontSize: 60, letterSpacing: "-0.03em", lineHeight: 1.12, color: T.c.muted, marginTop: 22, maxWidth: 1600 }}
        />
      </Box>
      <Box l={150} t={720} style={{ display: "flex", alignItems: "center", gap: 0 }}>
        <In at={c("resolveu")} y={24} cfg={T.spring.snappy}>
          <div style={{ ...card, height: 110, padding: "0 28px", display: "flex", alignItems: "center", gap: 18, borderColor: T.c.teal, borderWidth: 2 }}>
            <DrawIcon at={c("resolveu") + 3} name="factory" size={44} color={T.c.tealInk} />
            <div>
              <H size={28} weight={600}>
                IFA nacional
              </H>
              <Txt size={19}>Bio-Manguinhos · RJ</Txt>
            </div>
          </div>
        </In>
        <In at={c("resolveu") + 8} y={0} x={-20}>
          <svg width={110} height={30} viewBox="0 0 110 30">
            <path d="M10 15 H96 M86 6 L98 15 L86 24" stroke={T.c.teal} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </In>
        <In at={c("resolveu") + 12} y={24} cfg={T.spring.snappy}>
          <div style={{ ...card, height: 110, padding: "0 28px", display: "flex", alignItems: "center", gap: 18 }}>
            <DrawIcon at={c("resolveu") + 15} name="vial" size={44} />
            <div>
              <H size={28} weight={600}>
                Doses · SUS
              </H>
              <Txt size={19}>sem depender de importação</Txt>
            </div>
          </div>
        </In>
      </Box>

      <Sfx at={c("cláusula") + 2} name="tick" vol={0.4} />
      <Sfx at={tB - 2} name="tick" vol={0.42} />
      <Sfx at={c("janeiro") - 2} name="tick" vol={0.42} />
      <Sfx at={c("fevereiro") - 2} name="pop" vol={0.38} />
      <Sfx at={c("cem") - 3} name="chime" vol={0.32} />
    </AbsoluteFill>
  );
};

// ====================================================================== S09 lição
const Row: React.FC<{ at: number; out: number; text: string; ok: boolean }> = ({ at, out, text, ok }) => (
  <In at={at} out={out} x={-20} y={0} cfg={T.spring.snappy}>
    <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "17px 0", borderTop: `1px solid ${T.c.line}` }}>
      <DrawIcon at={at + 3} name={ok ? "check" : "alert"} size={34} color={ok ? T.c.teal : T.c.danger} sw={2.3} style={{ flex: "none" }} />
      <Txt size={29} weight={500} color={T.c.ink}>
        {text}
      </Txt>
    </div>
  </In>
);

export const S09: React.FC = () => {
  const { c } = useS();
  const tB = c("essa");
  const outA = tB - 8;
  const words = ["Monitorar", "um", "risco", "não", "é", "o", "mesmo", "que", "ter", "uma", "resposta", "para", "ele."];
  return (
    <AbsoluteFill>
      <Box l={150} t={165} w={1620}>
        <In at={2} out={outA} y={26}>
          <H size={70} weight={600}>
            O balanço tem <span style={{ fontWeight: 300, color: T.c.muted }}>dois lados</span>
          </H>
        </In>
      </Box>
      <Box l={150} t={360} style={{ display: "flex", gap: 40 }}>
        <In at={c("gerenciamento")} out={outA} y={40}>
          <div style={{ ...card, width: 790, height: 400, padding: "36px 42px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
              <span style={{ width: 12, height: 12, borderRadius: 12, background: T.c.teal }} />
              <Eyebrow color={T.c.tealInk} style={{ fontSize: 20 }}>
                O que funcionou
              </Eyebrow>
            </div>
            <H size={40} weight={600} style={{ marginBottom: 20 }}>
              As aquisições tornaram a vacina possível
            </H>
            <Row at={c("planejamento")} out={outA} ok text="Planejamento rigoroso e documentado" />
            <Row at={c("instrumento")} out={outA} ok text="O instrumento jurídico certo: a ETEC" />
            <Row at={c("trouxe")} out={outA} ok text="Um contrato que trouxe a tecnologia" />
          </div>
        </In>
        <In at={c("faltou")} out={outA} y={40}>
          <div style={{ ...card, width: 790, height: 400, padding: "36px 42px", borderColor: "rgba(217,65,43,.35)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
              <span style={{ width: 12, height: 12, borderRadius: 12, background: T.c.danger }} />
              <Eyebrow color={T.c.danger} style={{ fontSize: 20 }}>
                O que faltou
              </Eyebrow>
            </div>
            <H size={40} weight={600} style={{ marginBottom: 20 }}>
              Plano B para o fornecedor único
            </H>
            <Row at={c("resposta")} out={outA} ok={false} text="Resposta executável ao risco de IFA" />
            <Row at={c("fornecedor")} out={outA} ok={false} text="Risco mapeado, mas sem mitigação real" />
          </div>
        </In>
      </Box>

      {/* beat B: the lesson */}
      <Box l={150} t={300} w={1620}>
        <In at={tB} y={20}>
          <Chip dot={T.c.hero}>A lição para qualquer projeto</Chip>
        </In>
        <SyncWords
          words={words}
          times={c.seq("monitorar", words.length)}
          hi={[10]}
          gap={28}
          style={{ fontFamily: T.f.display, fontWeight: 600, fontSize: 104, letterSpacing: "-0.035em", lineHeight: 1.08, color: T.c.ink, marginTop: 36, maxWidth: 1560 }}
        />
      </Box>
      {[c("planejamento"), c("instrumento"), c("trouxe")].map((t, i) => (
        <Sfx key={i} at={t - 2} name="tick" vol={0.42} />
      ))}
      <Sfx at={c("faltou") - 2} name="thud" vol={0.35} />
      <Sfx at={tB - 2} name="pop" vol={0.32} />
    </AbsoluteFill>
  );
};

// ====================================================================== S10 fecho
const Mit: React.FC<{ at: number; out: number; icon: string; title: string }> = ({ at, out, icon, title }) => (
  <In at={at} out={out} y={34} cfg={T.spring.snappy}>
    <div style={{ ...card, width: 520, height: 120, padding: "0 28px", display: "flex", alignItems: "center", gap: 20 }}>
      <div style={{ width: 58, height: 58, borderRadius: 16, background: T.c.tealSoft, display: "grid", placeItems: "center", flex: "none" }}>
        <DrawIcon at={at + 3} name={icon} size={32} color={T.c.tealInk} />
      </div>
      <H size={29} weight={600}>
        {title}
      </H>
    </div>
  </In>
);

export const S10: React.FC = () => {
  const { f, c } = useS();
  const tB = c("Gerenciamento");
  const outA = tB - 8;
  const arrowP = ramp(f, c("Dependemos") + 4, c("Dependemos") + 22, T.ease.inOut);
  const tri = [
    { w: "Decidir.", n: "12.1 Planejar", at: c("decidir") },
    { w: "Contratar.", n: "12.2 Conduzir", at: c("contratar") },
    { w: "Controlar.", n: "12.3 Controlar", at: c("controlar") },
  ];
  return (
    <AbsoluteFill>
      <Box l={150} t={160} w={1620}>
        <In at={2} out={outA}>
          <Chip dot={T.c.hero}>Do caso Fiocruz ao nosso projeto</Chip>
        </In>
        <In at={c("Gerente")} out={outA} y={26} style={{ marginTop: 22 }}>
          <H size={70} weight={600}>
            No O Gerente, <span style={{ fontWeight: 300, color: T.c.muted }}>a mesma lógica</span>
          </H>
        </In>
      </Box>
      <Box l={150} t={400} style={{ display: "flex", alignItems: "center" }}>
        <In at={c("Dependemos")} out={outA} y={30} cfg={T.spring.snappy}>
          <div style={{ ...card, width: 560, height: 150, padding: "0 30px", display: "flex", alignItems: "center", gap: 22 }}>
            <DrawIcon at={c("Dependemos") + 3} name="factory" size={52} />
            <div>
              <H size={36} weight={600}>
                Fábrica B
              </H>
              <Txt size={21}>vencedora da RFP do app (nota 9,03)</Txt>
            </div>
          </div>
        </In>
        <div style={{ width: 200, position: "relative", height: 150, opacity: 1 - ramp(f, outA, outA + 10, T.ease.in) }}>
          <svg width={200} height={150} viewBox="0 0 200 150" style={{ position: "absolute" }}>
            <path d="M14 75 H182 M168 62 L184 75 L168 88" stroke={T.c.ink2} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - arrowP} />
          </svg>
          <In at={c("única")} y={10} style={{ position: "absolute", left: 0, right: 0, top: 20, display: "flex", justifyContent: "center" }}>
            <div style={{ padding: "5px 12px", borderRadius: 999, background: T.c.dangerSoft, color: T.c.danger, fontFamily: T.f.display, fontWeight: 600, fontSize: 15, letterSpacing: "0.08em", textTransform: "uppercase" }}>fornecedor único</div>
          </In>
        </div>
        <In at={c("aplicativo")} out={outA} y={30} cfg={T.spring.snappy}>
          <div style={{ ...card, width: 560, height: 150, padding: "0 30px", display: "flex", alignItems: "center", gap: 22 }}>
            <DrawIcon at={c("aplicativo") + 3} name="phone" size={52} />
            <div>
              <H size={36} weight={600}>
                App mobile offline
              </H>
              <Txt size={21}>para o Luciano usar no talhão</Txt>
            </div>
          </div>
        </In>
      </Box>
      <In at={c("Por") - 2} out={outA} y={16} style={{ position: "absolute", left: 150, top: 625 }}>
        <Eyebrow>Por isso, no contrato</Eyebrow>
      </In>
      <Box l={150} t={672} style={{ display: "flex", gap: 30 }}>
        <Mit at={c("entrega")} out={outA} icon="loop" title="Entrega por sprint de 2 semanas" />
        <Mit at={c("sprint") + 6} out={outA} icon="coin" title="Pagamento só da sprint aceita" />
        <Mit at={c("transferência")} out={outA} icon="book" title="Transferência de conhecimento" />
      </Box>

      {/* beat B: the triad */}
      <Box l={0} t={300} w={1920} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <In at={tB} y={16}>
          <Eyebrow>Gerenciamento de Aquisições</Eyebrow>
        </In>
        <div style={{ display: "flex", gap: 64, marginTop: 40 }}>
          {tri.map((t, i) => (
            <In key={i} at={t.at - 2} y={40} cfg={T.spring.snappy}>
              <div style={{ textAlign: "center" }}>
                <H size={112} weight={i === 2 ? 700 : 600} color={i === 2 ? T.c.ink : T.c.ink2}>
                  {t.w}
                </H>
                <div style={{ fontFamily: T.f.display, fontWeight: 500, fontSize: 22, letterSpacing: "0.1em", textTransform: "uppercase", color: i === 2 ? T.c.heroInk : T.c.muted, marginTop: 18 }}>{t.n}</div>
              </div>
            </In>
          ))}
        </div>
      </Box>
      <Sfx at={c("Dependemos") - 2} name="tick" vol={0.42} />
      <Sfx at={c("aplicativo") - 2} name="tick" vol={0.42} />
      <Sfx at={c("entrega") - 2} name="tick" vol={0.42} />
      <Sfx at={c("sprint") + 4} name="tick" vol={0.42} />
      <Sfx at={c("transferência") - 2} name="tick" vol={0.42} />
      {tri.map((t, i) => (
        <Sfx key={`t${i}`} at={t.at - 3} name={i === 2 ? "chime" : "pop"} vol={i === 2 ? 0.38 : 0.32} />
      ))}
    </AbsoluteFill>
  );
};

// ====================================================================== S11 outro
export const S11: React.FC = () => {
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginTop: -40 }}>
        <In at={4} y={20}>
          <Img src={staticFile("logo-unifef.png")} style={{ height: 64, width: "auto" }} />
        </In>
        <In at={10} y={26} style={{ marginTop: 40 }}>
          <H size={76} weight={600}>
            Gerenciamento de Aquisições
          </H>
        </In>
        <In at={16} y={20} style={{ marginTop: 14 }}>
          <Txt size={28}>Vídeo complementar · O caso Fiocruz na pandemia</Txt>
        </In>
        <In at={24} y={16} style={{ marginTop: 40 }}>
          <Txt size={26} weight={500} color={T.c.ink}>
            Lucas Mendes · Rhiady Vieira · João Augusto · Jhonatan Zago
          </Txt>
        </In>
        <In at={28} y={16} style={{ marginTop: 8 }}>
          <Txt size={21}>Engenharia de Software e Gerência de Projetos · Prof. Marcelo Tadeu Boer · UNIFEF · 2026</Txt>
        </In>
        <In at={36} y={12} style={{ marginTop: 56, maxWidth: 1500 }}>
          <Txt size={17} color={T.c.muted2}>
            Fontes: Agência Fiocruz de Notícias (29/10/2020) · Fiocruz, Vacina Covid-19: contratos e documentos · Agência Brasil (maio e set/2021) · CNN Brasil (06/06/2021) · estudo de caso ETEC AstraZeneca/Oxford–Fiocruz (Redalyc) · PMBOK Guide, 6ª ed. Narração por voz sintética.
          </Txt>
        </In>
      </div>
    </AbsoluteFill>
  );
};
