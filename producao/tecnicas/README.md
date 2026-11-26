---
tipo: indice
estado: vigente
atualizado: 2026-11-26
descricao: "As peças de base das técnicas que a esteira libera em todo plano (`../esteira/09-movimento.md`, seções 0 e 15), no molde de `../gestos/`: cada uma é o esqueleto pronto (a carga, a pausa, o reduzido, o teclado, a reserva), e o site…"
---

# tecnicas/

As peças de base das técnicas que a esteira libera em todo plano (`../esteira/09-movimento.md`, seções 0 e 15), no molde de `../gestos/`: cada uma é o esqueleto pronto (a carga, a pausa, o reduzido, o teclado, a reserva), e o site desenha a cena por cima. **Desde 10.11.2026** (a lacuna L2 dos limitantes de design, aprovada pelo condutor, Matheus Castro Oliveira de Luna Garcia).

**Por que fora da base.** As peças pedem pacotes da lista aprovada (`../esteira/13-tecnologia-e-estrutura.md`, seção 10.0) que a base não tem: "Nenhum pacote entra na base" (a seção 10.0), e cada site leva só o que usa. Por isso, esta pasta não compila sozinha: o site copia a peça, instala o pacote dela e compila. A parte pura de cada peça tem o seu teste no `node:test`, que roda no kit sem pacote nenhum.

**O que conta como fábrica.** A unicidade (`../base/ferramentas/unicidade.mjs`) desconta a base, os gestos e esta pasta: o esqueleto da técnica levado a dois sites não conta como cópia; o desenho do site (a cena, as cores, a coreografia) continua contando.

| Arquivo | O que faz | O pacote (da lista aprovada) | A receita |
|---|---|---|---|
| `components/ilhas/cena-3d.tsx` e `cena-3d-tela.tsx` | A ilha da cena 3D: a `reserva` (o pôster assado, do servidor) dá o lugar e o tamanho; a tela e a cena do site (`carregar`, o `import()`) baixam pelos quatro casos de `lib/carga.ts`; o `<Canvas dpr>` de 1 a 2 com o `PerformanceMonitor`; o `frameloop` em `"never"` fora da tela (`IntersectionObserver`) e na pausa (`ambiente-pausado`, por um `MutationObserver`), em `"demand"` com movimento reduzido (uma renderização, na pose final); a perda de contexto volta à reserva; com `saveData`, não carrega; o sinal `data-cena-pronta` para o `assar-poster` | `three`, `@react-three/fiber`, `@react-three/drei` | `09`, seções 7 e 15.5; o bloco da política (`13`, seção 5.4) |
| `lib/carga.ts` | `quandoCarregar({ posicao, gesto, saveData })` → `"ocioso"`, `"perto"`, `"intencao"` ou `"nunca"`, e `posicaoDaCena(topo, alturaDaTela)`: a primeira tela e a seguinte no ocioso, as demais uma tela antes de entrar, a peça de gesto no primeiro sinal de intenção, nenhuma com a economia de dados. Teste: `testes/carga.test.ts` | — | `09`, seção 7, condição 2 |
| `components/ilhas/inercia.tsx` e `app/inercia.css` | O Lenis: só com ponteiro fino e sem movimento reduzido (do sistema ou do "Reduzir movimento" do controle); `anchors: true`; o `EVENTO_ANCORA` da ilha de âncoras pelo `lenis.scrollTo`; `data-lenis-prevent` em todo `<dialog>` e em `[data-rola-dentro]`; sem o `scroll-behavior: smooth` do `<html>` enquanto ligado; a tecla e a barra de rolagem cortam a inércia (desde 26.11.2026); `inerciaAtual()` para o sincronismo fino com o ScrollTrigger | `lenis` | `09`, seção 15.3, com o quadro "DEPENDE DOS SÓCIOS" (até a revisão da ata, fora dos contratos em curso) |
| `lib/cena-presa.ts` | `criarCenaPresa(elemento, montar)` e `useCenaPresa(ref, montar)`: o `gsap.matchMedia()` com `animar` (movimento normal e tela de 640 px de altura ou mais) e `soltar` (o reduzido, a tela baixa, o zoom de 200%), o "Reduzir movimento" do controle que desfaz a cena, e o `useGSAP` que desfaz tudo na desmontagem | `gsap`, `@gsap/react` | `09`, seções 15.1 e 15.2 |
| `components/ilhas/video-de-ambiente.tsx` | O `<video muted playsInline loop preload="none" poster>`, decorativo, que só toca com metade à vista, sem `saveData`, sem movimento reduzido e sem `ambiente-pausado`; nos três últimos, o pôster | — | `../esteira/08-imagem-e-fotografia.md`, seção 9; `09`, seção 15.6 |
| `components/ilhas/sequencia-de-quadros.tsx` e `lib/sequencia.ts` | A sequência de quadros num canvas (desde 18.11.2026, do estudo do motionsites.ai): `rolagem` (o progresso do alvo; a cena presa com `inicio={0} fim={1}`), `ponteiro` (o cursor na largura da tela, suavizado, só ponteiro fino) e `arrastar` (o produto que gira: `role="slider"`, as setas, Home, End, PageUp e PageDown, o arraste, a volta de 360°). A reserva (o pôster) dá o lugar e fica sem script, com a economia de dados e, nos modos decorativos, no reduzido; a carga pelos quatro casos de `lib/carga.ts`, as pontas e os meios primeiro; o desenho só quando o quadro muda, até 2× e nunca acima do quadro; a sequência do celular abaixo de 64rem; `data-quadro` com o índice desenhado | — | `../esteira/09-movimento.md`, seção 15.10; os quadros por `ferramentas/preparar-video.mjs --tipo=rolagem` |
| `components/ilhas/animacao-rive.tsx` | O Rive com o WASM do próprio domínio (`RuntimeLoader.setWasmUrl`), a reserva (o pôster do quadro final) até o canvas ficar pronto, o laço parado fora da tela e na pausa, e o pôster com movimento reduzido | `@rive-app/react-canvas` | `09`, seção 15.6; o bloco `wasm` (`13`, seção 5.4) |
| `components/ilhas/transicao-de-pagina.tsx` | A cortina que cobre a troca de página: a saída cobre a tela em `transform` pela Web Animations API (250 ms no celular, 300 ms na mesa, a curva `entrada`), o roteador troca a página por baixo, a entrada descobre em 300 ms pela curva `saida`; pelo teclado e com movimento reduzido, imediata | `next-transition-router` 0.2.11 (candidato, beta; a compatibilidade com o Next 16.4 se confere no protocolo de risco) | `09`, seção 15.4, "A transição com saída" |

**Peças que já estão na base, porque não pedem pacote:** a ilha de pausa e o "Reduzir movimento" (`../base/components/ilhas/controle-do-movimento.tsx`, desde 10.11.2026: toda peça desta pasta a importa), o pôster assado (`../base/ferramentas/assar-poster.mjs`), a partitura da cena (`../base/lib/cena.ts`), o arraste (`../base/lib/arraste.ts`), o número que conta (`../base/lib/contar.ts`) e o som (`../base/lib/som.ts` e `../base/components/ilhas/chave-do-som.tsx`).

## Como usar num site

1. **A direção pede a técnica** (o roteiro de movimento do `identidade.md`), e o protótipo de risco a mede antes (`../01-roteiro-da-sessao.md`, etapa 4, N5).
2. **Instale o pacote** da tabela, na versão da regra 3 da seção 10.0 (publicada há mais de 7 dias), com a razão no `decisoes.md`. O `next-transition-router` ainda pede a conferência do protocolo de risco.
3. **Copie a peça** para o mesmo caminho no site (`components/ilhas/`, `lib/`, `app/`) e a parte pura com o teste (`testes/`). A linha de origem no alto de cada arquivo fica.
4. **Ligue o bloco da política,** se a técnica o pede, em `politica.json` (`wasm` para o Rive e para o Draco em WASM; `worker-blob` para os *workers* do Draco e do KTX2; `imagem-blob` para a textura embutida no `.glb`): `../esteira/13-tecnologia-e-estrutura.md`, seção 5.4. Os ativos (o `.wasm` do Rive, o decodificador Draco, o transcodificador Basis) vão para `public/`, servidos do próprio domínio.
5. **Ponha a ilha de pausa no cabeçalho** (`<ControleDoMovimento />`, ou `<ControleDoMovimento comReduzir />` com a inércia ou a cena presa) sempre que algo se move sozinho por mais de 5 s (WCAG 2.2.2).
6. **Asse o pôster** da cena (`node ferramentas/assar-poster.mjs`), que é a reserva e a versão reduzida, e passe-o à peça como `reserva`.
7. **Confira:** `npm test`, `npx tsc --noEmit`, o build, a régua (bloco 5 sem violação da política), a régua dos quadros na cena, no celular 4× e na mesa (`../qualidade/02-regua.md`, seção 12), e o `npm run unicidade`.

## O que foi conferido (18.11.2026): a sequência de quadros

Num site de exemplo descartável do `novo-site` (o Next 16.4.5, no build estático), com os quadros de um vídeo de teste (90 na mesa, 60 no celular), numa página de prova com os três modos:
- **o teste da parte pura:** `testes/sequencia.test.ts`, 7 de 7 (no kit, 9 de 9 com o da carga); no site, `npm test` 66 de 66; `tsc` e o build sem erro;
- **o navegador**, 13 de 13: o primeiro quadro depois do `load`; o quadro 0, 45 e 89 em 0, 1/2 e 1 da cena presa, e o 22 na volta; a resolução sem passar de 2× nem do quadro; o ponteiro de 0 a 89; o teclado e o arraste do `arrastar`; nenhum pedido a outro domínio; no reduzido, sem canvas e sem quadro baixado; no celular, a sequência dele;
- **a régua dos quadros** na rolagem da página de prova: em dia 95,5% no celular 4× e 99,5% na mesa, aprova;
- **não medidos:** a economia de dados, o Safari e o aparelho real.

## O que foi conferido (10.11.2026)

- **Os tipos:** as sete peças, copiadas para uma cópia da base com os pacotes instalados fora dela (`three` 0.187.0, `@types/three` 0.187.0, `@react-three/fiber` 9.8.2, `@react-three/drei` 10.7.9, `lenis` 1.3.27, `gsap` 3.15.1, `@gsap/react` 2.1.2, `@rive-app/react-canvas` 4.38.1, `next-transition-router` 0.2.11), mais uma cena de exemplo, uma ilha fina e uma cena presa de exemplo: `npx tsc --noEmit` sem erro.
- **O build e o navegador,** na mesma cópia (o Next 16.4.5 com o Turbopack, no estático), com a cortina e a inércia no layout, a ilha de pausa com `comReduzir` no cabeçalho e uma página de prova com a cena 3D, a cena presa, o vídeo de ambiente e a chave do som, servida pelo `servir.mjs`, no Chrome a 1440 × 900: a cena 3D carregou no ocioso e pôs o `data-cena-pronta`; o Lenis ligou; no clique num vínculo, a cortina cobriu a tela (`translateY(0)` num quadro), a página trocou por baixo e a cortina saiu (`translateY(100%)` no fim); o voltar devolveu o y de saída (659 px, 659 px); nenhuma violação da política, nenhum erro. Com movimento reduzido: o Lenis desligado, a troca sem cortina e a cena desenhada uma vez. O `next-transition-router` 0.2.11 compilou e rodou com o Next 16.4.5 e o React 19.2.8 nesse caso; o segundo clique durante a saída, o teclado e o celular 4× ficam para o protocolo de risco do primeiro site.
- **O teste da parte pura:** `node --experimental-strip-types --no-warnings=ExperimentalWarning --test producao/tecnicas/testes/*.test.ts`, 2 de 2.
- **Ainda não medidas:** a página de prova de cada peça, pela régua dos quadros e pela régua dos blocos, é a calibração com as técnicas (a lacuna L12), fora deste lote: até ela, cada peça se mede no protótipo de risco do primeiro site que a usa.
