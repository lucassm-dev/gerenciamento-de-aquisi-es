# Vídeo complementar: Gerenciamento de Aquisições, o caso Fiocruz

Vídeo de ~4min46s (1920×1080, 30 fps) feito em Remotion, com a mesma identidade visual da apresentação
`apresentacao-aquisicoes-o-gerente.html` (fundo creme, laranja #f58220, verde-petróleo #008c7e, fontes Outfit e Inter).

Arquivo final: `../fiocruz-aquisicoes-video.mp4`

## Estrutura do vídeo

| # | Cena | Conteúdo |
|---|------|----------|
| 01 | Introdução | "Como se compra um produto que ainda não existe?" |
| 02 | O contexto | OMS declara a pandemia (11/03/2020), disputa global, nenhuma vacina pronta, fila de países |
| 03 | O desafio | Cinco frentes: prazo, mercado, escopo, licitação e capacidade (IFA) |
| 04 | PMBOK | 12.1 Planejar → 12.2 Conduzir → 12.3 Controlar |
| 05 | 12.1 Planejar | Fazer ou comprar: a terceira via (encomenda tecnológica), base legal, planejamento formal, R$ 1,99 bi |
| 06 | 12.2 Conduzir | Fornecedor único; 100,4 mi doses a US$ 3,16; tecnologia no preço; margem zero; transparência |
| 07 | 12.3 Controlar | Paradas por falta de IFA (mai, jun e set/2021); controle funcionou, mas sem ação corretiva |
| 08 | O desfecho | Transferência de tecnologia → IFA nacional → 1º lote 100% brasileiro (fev/2022) |
| 09 | O balanço | O que funcionou × o que faltou; "monitorar um risco não é ter resposta para ele" |
| 10 | No O Gerente | Fábrica B como fornecedor único do app; sprint, pagamento por aceite, transferência de conhecimento |
| 11 | Fontes | Créditos e fontes |

O texto completo da narração está em `narration.json`.

## Como gerar de novo

```bash
npm install
python scripts/tts.py pt-BR-AntonioNeural "+9%"   # narração (edge-tts) + tempos de cada palavra
python scripts/punct.py                            # pontuação nas legendas
python scripts/timeline.py                         # duração de cada cena a partir da narração
npx remotion ffmpeg -y -i public/music/m160.mp3 -ac 2 -ar 48000 scratch/m160s.wav
python scripts/audio.py                            # trilha com ducking + efeitos sonoros
npx remotion studio src/index.ts                   # pré-visualizar
npx remotion render src/index.ts Fiocruz out/raw.mp4 --codec h264 --crf 17
```

Se mudar o texto da narração, rode os passos na ordem acima: as animações seguem as palavras faladas
(`useCue("palavra")`), então tudo se reajusta sozinho.

## Créditos de mídia

- Narração: voz sintética Microsoft Antonio (pt-BR) via edge-tts.
- Trilha: Mixkit (licença gratuita Mixkit), faixa id 160, em loop com crossfade.
- Efeitos sonoros: sintetizados em código (`scripts/audio.py`).
- Ilustrações e diagramas: feitos em código (SVG/React), sem imagens de terceiros.
