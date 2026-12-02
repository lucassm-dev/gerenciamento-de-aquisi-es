# Fala do Lucas — Slides 06 a 09

Tempo alvo: **~3:00** (≈ 45 s por slide). Não ler o slide: falar a ideia e deixar a tela mostrar o resto.

## Antes de gravar

- Cortar muletas do vídeo anterior: "tá?", "né?", "Beleza?", "eh", "ó", "vou estar apresentando". No lugar, uma pausa curta.
- Não ler tabela item por item. Uma frase por linha, com um verbo forte ("Fazemos." / "Compramos.").
- Cronometrar. Passou de 3:15? Corta primeiro a frase do Monday no slide 08.

## Seus 3 ganchos (só você pode usar — você é o autor do O Gerente)

1. **"Saldo insuficiente"** — a regra que você mostrou no backend no trabalho anterior agora é **critério de aceite** do app comprado (SOW, slide 08).
2. **Integração frontend + API (06–12/jan, folga zero)** — a atividade que a Rhiady simulou. O app comprado precisa chegar antes dela.
3. **Você é o backend no cronograma (31 atividades)** — por isso o login "a gente faz": você vai programar o Spring Security.

---

## 06 · Sua vez (~10 s)

> "No trabalho passado eu mostrei **o que** o O Gerente faz. Hoje eu mostro o que a gente **compra** para ele existir, e como escolhe de quem comprar."

## 07 · Aquisições no cronograma (~40 s, 3 cliques)

> "Esse é o cronograma do Monday que a gente já apresentou pro senhor. A pergunta é: quando a gente compra?"

**→** "O planejamento das compras vem logo no começo, no levantamento. Mas cada compra é conduzida no momento dela: a agrônoma cedo, porque as regras de dose precisam estar validadas antes de eu programar; o app antes da implementação; o pentest nos testes; nuvem e tablet na implantação."

**→** "E o app tem um motivo forte: ele precisa chegar antes da integração de 6 de janeiro, aquela atividade de folga zero que a Rhiady simulou."

**→** "Tudo para proteger o piloto de 4 de março. Aquisição não é um evento, ela acompanha o projeto inteiro."

## 08 · 12.1 Planejar: fazer ou comprar (~60 s, 3 cliques)

> "A ferramenta principal do 12.1 é o **fazer ou comprar**. Login? **Fazemos.** Eu sou o backend, e Spring Security a gente já domina."

**→** "Servidor? **Compramos.** Servidor dentro do sítio cai junto com a internet rural. E como tudo roda em Docker, se a nuvem ficar cara a gente muda de provedor. App mobile? **Compramos.** Ninguém da equipe faz mobile, e o cronograma não deixa tempo para aprender."

**→** "Dose e carência de defensivo? **Compramos.** Isso é responsabilidade de agrônomo, e erro ali é risco legal e de saúde. E o próprio Monday já foi um 'comprar'."

**→** "Decidido isso, escrevemos o **SOW** do app. E olhem o critério de aceite: *respeita o bloqueio de saldo insuficiente*. É a regra que eu mostrei no trabalho passado. Se o app deixar o Luciano lançar 40 litros com 20 no galpão, a gente não aceita e não paga."

## 09 · 12.2 Conduzir: RFP para 3 fábricas (~60 s, 2 cliques)

> "Mandamos a RFP para três fábricas. **Pergunta rápida: qual vocês contratariam?**"

*(pausa de 2 segundos; a maioria vai pensar na A, a mais barata)*

**→** "A fábrica A é a mais barata, R$ 33 mil. Mas ela nunca fez app offline. Como o critério de **60% técnica e 40% preço** foi definido **antes** de abrir as propostas, a A cai para último, e a B, que já fez app de campo para cooperativa, vence com 9,03. Pagamos R$ 3.400 a mais, mas no talhão sem sinal o offline é o produto inteiro."

**→** "Na negociação, fechamos por hora com **teto de R$ 40 mil**, entrega por sprint de duas semanas e pagamento só da sprint aceita. Contrato assinado. Mas contrato assinado não é trabalho entregue, e o João mostra como a gente controla isso."

---

## Se o professor perguntar

**Como sai o 9,03?**
Nota de preço = menor preço ÷ preço × 10. Nota final = 0,6 × técnica + 0,4 × preço.

| Fábrica | Preço | Nota preço | Técnica | Final |
|---|---|---|---|---|
| A | R$ 33,0 mil | 10,00 | 6 | 0,6×6 + 0,4×10 = **7,60** |
| B | R$ 36,4 mil | 9,07 | 9 | 0,6×9 + 0,4×9,07 = **9,03** |
| C | R$ 40,8 mil | 8,09 | 8 | 0,6×8 + 0,4×8,09 = **8,04** |

**Por que o teto é R$ 40 mil e não R$ 36,4 mil?**
~10% de margem para mudanças (como o alerta de boleto, cena 2 do João) sem virar custo aberto.

**Por que definir os pesos antes?**
Depois de ver os preços, qualquer peso vira justificativa para o fornecedor que você já queria.

**RFI × RFQ × RFP**
- RFI: pede informação ("quem faz app offline?")
- RFQ: pede só preço (o tablet)
- RFP: pede solução + preço (o app)

**Saídas do 12.1 Planejar**
Plano de gerenciamento das aquisições, estratégia de aquisição, documentos de licitação, SOW, critérios de seleção de fonte, decisões de fazer ou comprar, estimativas independentes.

**12.2 Conduzir**
- Ferramentas: publicidade, conferência com licitantes, análise de propostas, negociação.
- Saídas: vendedores selecionados, contratos, solicitações de mudança.

**Os valores são reais?**
O valor por hora está dentro da faixa de mercado de 2026 (R$ 80–160/h). Horas e notas técnicas são ilustrativas — o próprio slide 09 avisa.
