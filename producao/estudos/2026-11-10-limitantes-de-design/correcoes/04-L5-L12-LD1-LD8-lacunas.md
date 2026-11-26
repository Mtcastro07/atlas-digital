---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "As dezesseis lacunas das frentes 1 e 2, cada uma com a peça que falta, o caminho, o uso e o passo do roteiro (`01-roteiro-da-sessao.md`) em que entra; as regras correspondentes (T e D) estão nos outros arquivos de `correcoes/` e aqui se…"
---

# As lacunas L5 a L12 (movimento e técnica) e LD1 a LD8 (direção e visual): as peças, as ferramentas, as receitas e os modelos

As dezesseis lacunas das frentes 1 e 2, cada uma com a peça que falta, o caminho, o uso e o passo do roteiro (`01-roteiro-da-sessao.md`) em que entra; as regras correspondentes (T e D) estão nos outros arquivos de `correcoes/` e aqui se remetem pelo ID.

### L5 · O contraste sobre mídia em movimento não se mede

- **Frente:** movimento e técnica · **Gravidade:** alta · **Natureza:** obrigação (WCAG 1.4.3 e 1.4.11; Lei 13.146/2015, art. 63): contorna-se, não se afrouxa
- **Onde:** `qualidade/regua/contraste.mjs` (a sonda nova, `--midia`); `qualidade/02-regua.md`, seção 4 (a passagem 3b) e bloco 4; `qualidade/regua/autoconferencia.html` (dois casos novos); `01-roteiro-da-sessao.md`, etapa 4 (N5, item 2) e etapa 7 (item 1)

#### Antes
"| **3 · Mesa** | 1440 × 900 | Movimento reduzido | Composição na mesa (6), geometria em 1280, 1440 e 1920 (1), contraste a 1440 (4), teclado (4) | Teclado e foco se testam com ponteiro fino; o movimento reduzido estabiliza as fotos |" (`qualidade/02-regua.md`, seção 4); e, no cabeçalho de `contraste.mjs`: "O texto desenhado no canvas (fillText) não está no DOM: conferência à mão." Com o movimento reduzido, o vídeo fica no pôster e o 3D na pose final: o pior quadro que passa sob o título nunca é medido, e a capa de vídeo ou de cena entra sem prova da lei.

#### Depois
**A sonda do contraste em movimento** (`qualidade/regua/contraste.mjs --midia`, a passagem 3b da régua, com movimento normal):
1. **O que mede:** todo texto cuja pilha de cobertura (o `elementsFromPoint` que a régua já usa) tem um `<video>`, um `<canvas>` ou um elemento com `animation-timeline` por baixo; ou o que a página marca com `data-sobre-midia`.
2. **Como congela cada quadro** (o método do bloco 4 pede duas fotos iguais, com e sem o texto):
   - **o vídeo:** pausado e posto em 24 instantes do laço (`currentTime = k × duração ÷ 24`, esperando o `requestVideoFrameCallback`);
   - **o WebGL, o Rive e o Lottie:** a peça roda e, a cada 250 ms durante 6 s (ou um laço inteiro), a sonda liga a classe `ambiente-pausado` da ilha de pausa (`gestos/README.md`, passo 3), fotografa com e sem o texto e solta;
   - **a cena ligada à rolagem:** dez posições do curso, de 0 a 100%.
3. **O critério:** o 5º percentil de cada quadro contra 4,5:1 (3:1 no texto grande); **falha** se um quadro fica abaixo. O relatório diz o pior quadro, a fração de quadros abaixo e grava a foto dele em `.regua/contraste-midia/<página>-<largura>-<quadro>.png`.
4. **A autoconferência:** dois casos novos em `autoconferencia.html`: um vídeo que alterna preto e branco sob texto branco (tem de reprovar) e um vídeo escuro constante (tem de aprovar).

**Os consertos, nesta ordem, sem afrouxar:** reposicionar o texto para a zona calma do quadro (a tela-chave já marca o espaço do texto, `08-imagem-e-fotografia.md`, seção 7, item 2); escurecer a zona do texto no próprio vídeo, no preparo (L7, `--zona-texto`), só em vídeo sem pessoa; a placa ou o degradê com direção atrás do texto, nunca sobre rosto (`08`, seção 5.1).

**No roteiro:** na N5, sobre a peça isolada do protótipo de risco; na N6, item 6, em cada página com mídia; na etapa 7, item 1, como parte da régua.

- **Por que melhora:** a capa de vídeo e a de cena, dois dos seis tipos de capa (`04-direcao-de-arte.md`, passo 4), entram com a lei medida, e não por fé; o conserto vira composição (o texto na zona calma), e não véu. Sobem a usabilidade e o design. Conceitos: os tipos de capa, o fundo com tarefa (a atmosfera, a luz do lugar), medido, não estimado.
- **Referência premiada:** Tengile Malamala, Site do Dia em 03.10.2026, que abre com o vídeo do lugar (`esteira/19-o-padrao-atlas.md`, seção 4.1) [V, no kit]; o mesmo quadro lembra que "Premiado não é gabarito de acessibilidade".
- **Conformidade:** o 1.4.3 e o 1.4.11 passam a valer também no quadro em movimento; a passagem com movimento reduzido continua; a pausa (2.2.2) e o rosto sem véu ficam.
- **Custo e risco:** médio; depende de L6 (a pose final, para comparar) e de L7 (a zona do texto no preparo); medir a autoconferência (15 + 2 casos) e o tempo da passagem 3b por página.
- **Decisão de:** o condutor

### L6 · O pôster assado da cena

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `base/ferramentas/assar-poster.mjs` (nova); `base/ferramentas/README.md`; `esteira/09-movimento.md`, seções 7 (condição 4) e 15.5 (item 4); `01-roteiro-da-sessao.md`, etapa 4 (N5) e etapa 6 (N6, item 5; N7, item 2)

#### Antes
"**A página existe sem o 3D:** o pôster ou a reserva desenhada, sem WebGL, sem script, durante a carga e na perda de contexto, no mesmo lugar e no mesmo tamanho (CLS 0). Na barbearia, o selo em traço `.bb-reserva`." (`esteira/09-movimento.md`, seção 7, condição 4). Cada cena WebGL pede uma segunda peça desenhada à mão, e o único precedente de ferramenta é de um site (`ferramentas/assar-ramo-celular.mjs`, na raiz do site de Andreia Meireles).

#### Depois
**A ferramenta** `base/ferramentas/assar-poster.mjs`, com o Playwright da régua e o `sharp` (já na lista, em `devDependencies`); nenhuma dependência nova.

```bash
node ferramentas/assar-poster.mjs --base=http://localhost:3100 --pagina=/ \
  --seletor='[data-cena="capa"]' --nome=capa --larguras=1440,390
```

1. **Abre a página** a 1440 × 900 (densidade 2) e a 390 × 844 (densidade 3), com `prefers-reduced-motion: reduce`: pela regra de `09`, seção 15.5, item 5, a cena desenha "uma renderização só, na pose final". O pôster é, por construção, a versão reduzida: uma peça só para as duas funções.
2. **Espera o sinal** `data-cena-pronta` que a ilha da cena põe depois do segundo `requestAnimationFrame` com as fontes carregadas (o contrato vai ao esqueleto da ilha, L2).
3. **Fotografa o elemento** (`locator.screenshot`, com `omitBackground` quando o canvas tem alfa) e passa a foto pelo mesmo preparo das fotos (AVIF e WebP, as larguras × 1 e × 2 na mesa e × 2 e × 3 no celular), em `public/cenas/<nome>-<largura>.avif`.
4. **Grava** `conteudo/cenas/<nome>.json` com as dimensões e o resumo (hash) dos arquivos da cena, e imprime o `<picture>` com `width` e `height` para o HTML do servidor.
5. **O teste** `testes/poster.test.ts` falha se o resumo da cena mudou e o pôster não foi assado de novo.

A ilha cobre o pôster quando o canvas fica pronto e o devolve no `webglcontextlost`; no celular, a direção pode usar o pôster como a cena inteira, sem WebGL (o caminho do site de Andreia Meireles, 07.11.2026). A captura sem janela desenha o WebGL pelo ANGLE ou pelo SwiftShader, e pode diferir da GPU [I]: o pôster se confere ao lado da captura da cena viva, a dpr 2.

**No roteiro:** o primeiro pôster sai na N5, com o protótipo de risco; cada cena o assa na N6, item 5; a N7, item 2, decide se o celular usa a cena ou o pôster. A regra que aceita o pôster como reserva é a T13.

- **Por que melhora:** tira o segundo desenho de cada cena; a reserva fica fiel à cena (a mesma luz, a mesma forma), o LCP é o pôster no HTML, e o CLS fica 0. Libera mais cenas com 3D sem dobrar o prazo. Sobem o design e a criatividade (a peça-assinatura em mais cenas). Conceitos: a peça-assinatura, a assinatura na primeira tela do celular (`19`, seção 8.7), medido, não estimado.
- **Referência premiada:** South Cliff Dental, Menção Honrosa em 16.06.2026, com a cena 3D que se arrasta na capa (`19`, seção 4.1) [V, no kit].
- **Conformidade:** a página sem script continua inteira (`16-acessibilidade.md`, seção 2); a versão reduzida é a pose final; o canvas decorativo com `aria-hidden`.
- **Custo e risco:** pequeno; depende de L2 (o sinal `data-cena-pronta` na ilha da cena) e de T13; medir o CLS na carga, o LCP no celular 4× e a diferença visual entre o pôster e a cena viva.
- **Decisão de:** o condutor

### L7 · O preparo do vídeo

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `base/ferramentas/preparar-video.mjs` (nova); `claude/ferramental.md`, seção 1.1 (o `ffmpeg` completo na lista de instalação); `esteira/08-imagem-e-fotografia.md`, seção 9; `esteira/13-tecnologia-e-estrutura.md`, seção 10.0 (a nota dos programas); `01-roteiro-da-sessao.md`, etapa 4 (N1, N5) e etapa 6 (N6, item 4; N7, item 2)

#### Antes
"**Arquivo curto** (poucos segundos em laço), em MP4 H.264 e, se houver ganho, WebM. O pôster é a imagem principal, com prioridade." (`esteira/08-imagem-e-fotografia.md`, seção 9); e, na lista de programas, só "o ffmpeg do Playwright, para os vídeos das capturas" (`13-tecnologia-e-estrutura.md`, seção 10.0). Sem ferramenta de preparo, o vídeo do celular é o arquivo inteiro, o vídeo de rolagem não se faz e o vídeo longo não tem fluxo adaptativo.

#### Depois
**O programa:** o `ffmpeg` completo (`brew install ffmpeg`) entra na lista de instalação de `claude/ferramental.md`, seção 1.1. O do Playwright é uma compilação mínima para gravar a captura e não serve para codificar AV1 e H.264 [I]. Ele fica na máquina; os arquivos gerados não levam o código dele [I].

**A ferramenta** `base/ferramentas/preparar-video.mjs`, a irmã do `preparar-fotos`, sobre os originais de `material/videos/<sessão>/originais/` (fora do git):
- **`--conferir`:** pelo `ffprobe`, a resolução, os quadros por segundo, o codec, a duração, a taxa, o áudio e a rotação; sai com código 1 abaixo de 1920 px no lado maior, como a foto (`08`, seção 6.2).
- **`--tipo=ambiente`** (o vídeo de hoje): sem áudio (`-an`); o laço cortado em quadro (`--de`, `--ate`); as larguras pela moldura × a densidade, com o teto de 1920 px na mesa e 1080 px no celular; o recorte do celular (`--celular=9:16`); AV1 (`libsvtav1`) em MP4 e H.264 (`libx264`, `-pix_fmt yuv420p`, `-movflags +faststart`); o pôster tirado do quadro escolhido (`--poster=<s>`) e passado pelo `preparar-fotos`; e o `<video>` impresso, com as `<source>` em ordem (o AV1, depois o H.264, e o `media` do celular antes da mesa). A qualidade se escolhe pela menor taxa sem defeito visível no recorte 1:1, como nas fotos.
- **`--tipo=rolagem`:** a sequência de quadros em AVIF ou WebP (`--quadros=60` a `120`) para o canvas que a rolagem percorre, ou o H.264 só de quadros-chave (`-g 1`) para o `currentTime` ligado à rolagem; a sequência é o padrão, porque a busca de quadro em vídeo comprimido trava no Safari e no celular [I, a medir no protótipo].
- **`--tipo=conteudo`** (o vídeo com fala, pedido pela regra T10): o áudio em AAC; a legenda `.vtt` obrigatória (a ferramenta recusa sem `--legenda=<arquivo>` ou sem `--sem-fala`); acima de 30 s ou de 15 MB, o HLS do próprio domínio (`-f hls -hls_time 4 -hls_playlist_type vod -hls_segment_type fmp4`, com os degraus 360, 540, 720 e 1080). O HLS toca nativo no Safari, no Chrome 142 ou mais da mesa e no Chrome do Android (caniuse, lido em 10.11.2026) [V]; o Firefox da mesa recebe o MP4 progressivo pela detecção (`video.canPlayType("application/vnd.apple.mpegurl")`), sem o `hls.js`, que fica fora da lista (`13`, seção 9). A política de conteúdo pede `media-src 'self'` (L1).
- **`--zona-texto=x,y,l,a`:** o escurecimento da zona do texto no próprio vídeo, só no vídeo de repertório sem pessoa (L5); nunca no vídeo do cliente com pessoa (`08`, seção 5.1).

**No roteiro:** a N1 confere os originais (`--conferir`) no inventário; a N5 faz o vídeo de rolagem no protótipo de risco; a N6, item 4, prepara junto das fotos; a N7, item 2, a versão do celular.

- **Por que melhora:** a capa de vídeo, a cena ligada ao vídeo e o filme da marca saem com o peso medido e a mesma qualidade em toda tela, em minutos e não em horas; o vídeo do celular deixa de ser o arquivo da mesa. Sobem o design e o conteúdo. Conceitos: os tipos de capa (a de vídeo), o fundo com tarefa (a atmosfera, a luz do lugar), a imagem forte do piso (`00-principios.md`, seção 9, camada 4).
- **Referência premiada:** Tengile Malamala, Site do Dia em 03.10.2026, que abre com o vídeo (`19`, seção 4.1) [V, no kit]; nos premiados lidos em `12-inspiracao-e-referencias.md`, seção 4, "de 1 a 26 vídeos" [V, no kit].
- **Conformidade:** nada de som automático (1.4.2), a pausa (2.2.2), a legenda no que tem fala (1.2.2), o pôster com movimento reduzido; tudo do próprio domínio, sem reprodutor externo.
- **Custo e risco:** médio; depende de L1 (o `media-src` da política), de T10 (o vídeo de conteúdo) e de L5 (a zona do texto); medir os bytes de cada versão, o LCP do pôster no celular 4× e a régua dos quadros na rolagem do vídeo.
- **Decisão de:** o condutor (o programa na lista de instalação; `13`, seção 10.0, "A lista cresce")

### L8 · Os trechos de shader com licença conferida e o pós-processamento medido

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** obrigação (licença): contorna-se, não se afrouxa
- **Onde:** `componentes/glsl/` (nova, com o `LICENCA-<origem>.txt` ao lado de cada trecho); `componentes/catalogo.md` (a entrada); `base/ferramentas/unicidade.mjs` (o cabeçalho: a pasta conta como de fábrica); `esteira/09-movimento.md`, seção 15.5 (item 6); `01-roteiro-da-sessao.md`, etapa 4 (N5) e etapa 6 (N6, item 5)

#### Antes
"**The Book of Shaders e LYGIA:** não comerciais. [...] Antes de copiar um shader, leia o cabeçalho e ache o autor." (`componentes/README.md`, seção 4, item 1); e "O pós-processamento (`postprocessing`, `@react-three/postprocessing`) só quando a direção pede o efeito (a profundidade de campo, o grão, a luz), medido na régua dos quadros." (`esteira/09-movimento.md`, seção 15.5, item 6). Os acervos mais usados estão vetados, nenhum trecho permitido está pronto, e cada site reescreve o ruído e o grão, sem receita de custo.

#### Depois
**A biblioteca** `componentes/glsl/`, cada arquivo com a linha de origem no alto (`// Origem: <repositório>@<commit>, <licença>, conferida em <data>`) e a licença ao lado. As licenças abaixo foram lidas na fonte em 10.11.2026 e se releem no dia do uso:

| Arquivo | O que faz | Origem | Licença |
|---|---|---|---|
| `ruido-simplex.glsl`, `ruido-classico.glsl`, `ruido-celular.glsl` | O ruído simplex 2D, 3D e 4D, o Perlin clássico e o Worley, sem textura | `stegu/webgl-noise` (o clone mantido do `ashima/webgl-noise`), © Ashima Arts e Stefan Gustavson | MIT [V: o LICENSE] |
| `ruido-psrd.glsl` | O ruído simplex periódico e girável de 2022, mais rápido | `stegu/psrdnoise`, © Stefan Gustavson | MIT pelo README do `ashima/webgl-noise` [V]; o LICENSE do repositório próprio, a conferir no dia [NV] |
| `grao-de-filme.glsl` | O grão de filme pelo ruído 3D, que se move melhor que o *hash* | `mattdesl/glsl-film-grain` | MIT [V: o LICENSE.md]. O README diz "Inspired by Martins Upitis": a origem do algoritmo se confere antes (a regra da seção 4 do `README.md` dos componentes); sem a conferência, vale o `grao-da-casa.glsl` |
| `grao-da-casa.glsl` | O grão da casa: o simplex acima, quantizado a 24 quadros por segundo, com a amplitude de 0,03 a 0,06 pesada pela luminância | Escrito pela casa | A do kit |
| `misturas.glsl` | A multiplicação, a tela, a sobreposição e a luz suave | Escrito pela casa a partir das fórmulas da especificação Compositing and Blending Level 1 do W3C, com a seção citada | A do kit. O `jamieowen/glsl-blend` (MIT [V]) serve só de conferência: o README diz que as fórmulas vêm de um artigo de blog, origem não conferida |
| `dissolucao.glsl` | A passagem por limiar de ruído, com a borda suave (`smoothstep(t − 0,05, t + 0,05, n)`) e a cor da borda por token | Escrito pela casa | A do kit |
| `cor-oklab.glsl` | sRGB, linear e OKLab, ida e volta, para o degradê e a correção de cor na GPU | Escrito pela casa a partir da conversão publicada na CSS Color 4 | A do kit; a licença dos trechos de código do W3C, a conferir no dia [NV] |

Continuam vetados, sem mudança: o Shadertoy, a LYGIA, o The Book of Shaders, os orbes não comerciais do XorDev e os *ports* sem autor (`componentes/README.md`, seções 4 e 6).

**A receita do pós-processamento medido** (o item 6 de `09`, seção 15.5, reescrito):
1. **Um passe só de tela cheia,** que junta o grão, a vinheta e a correção de cor (o `EffectComposer` do `postprocessing` com os efeitos fundidos num `EffectPass`, ou um fragmento único no motor próprio e no `ogl`), nunca um passe por efeito.
2. **A conta antes:** a tela cheia a 390 × 844 na densidade 3 são ~2,96 MP por quadro, ~178 milhões de pixels por segundo a 60 quadros (a conta do estudo, `03-fundos.md`, seção 2); o passe roda a densidade 1,5 no celular e 2 na mesa, salvo prova na régua.
3. **A medida:** a régua dos quadros no celular 4× e na mesa, e o tempo de GPU do rastro como aviso (L4).
4. **Com movimento reduzido,** o grão parado (o tempo fixo); com a pausa, o laço para.

**No roteiro:** na N5, o efeito entra no protótipo de risco já com os trechos da pasta; na N6, item 5, a cópia vai a `lib/glsl/` do site com a licença ao lado e a linha no `decisoes.md`. A regra da licença é a T18.

- **Por que melhora:** o ruído, o grão e a passagem, a matéria de quase todo fundo vivo dos premiados, chegam prontos e limpos, sem o risco de herdar CC BY-NC-SA; o tempo vai para o mundo da marca, e não para reescrever o ruído. Na unicidade, o trecho comum não conta como cópia entre os sites; a forma do efeito, sim. Sobem o design e a criatividade. Conceitos: a cor como luz (o grão que tira a cara de vetor, `19`, seção 5), o fundo com tarefa, a mecânica pronta com a forma da marca (`19`, seção 8.3).
- **Referência premiada:** Studenterkilden, Menção Honrosa em 11.08.2026, com o grão do papel a 9% no rodapé (`19`, seção 4.1) [V, no kit].
- **Conformidade:** só licenças permissivas, conferidas na fonte e no dia, com o aviso de direito autoral mantido (a condição do MIT); a pausa (2.2.2) e a versão reduzida do que se move.
- **Custo e risco:** pequeno; depende de L4 (o tempo de GPU) e de T18; medir a régua dos quadros com e sem o passe e o `npm run unicidade` entre dois sites que usam a pasta.
- **Decisão de:** o condutor (a entrada no catálogo; as duas origens [NV] se conferem antes do primeiro uso)

### L9 · Os tokens e o esqueleto da cena

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `base/app/movimento.css` (o bloco "cena"); `base/lib/cena.ts` (novo) e `base/testes/cena.test.ts`; `esteira/modelos/identidade.md`, "O roteiro de movimento" (a partitura); `esteira/09-movimento.md`, seção 2; `01-roteiro-da-sessao.md`, etapa 4 (N5, item 1) e etapa 6 (N6, item 5)

#### Antes
"A cena coreografada (a capa, a cena presa, a passagem ligada à rolagem) tem a duração e a curva do roteiro de movimento do `identidade.md`, com três freios: o conteúdo legível desde o primeiro quadro, nada que faça esperar para ler ou agir, e a versão reduzida." (`esteira/09-movimento.md`, seção 2); o modelo dá à cena uma célula só: "| Cena | O que se move | O gatilho | A técnica | A duração e a curva | No toque | Com movimento reduzido | O que a pausa para |" (`esteira/modelos/identidade.md`). A interface tem tokens; a cena, nenhum modelo de linha do tempo, e cada site coreografa do zero.

#### Depois
1. **O bloco "cena" em `app/movimento.css`,** com valores de partida que a direção sobrescreve no `identidade.md` [I: ponto de partida, a ajustar pelo olho do condutor e pela régua]:
   ```css
   /* A cena (09, seção 2): a direção sobrescreve. Nenhum destes é token de interface. */
   --cena-curva-marca: var(--mov-curva-expressivo); /* a curva da marca, com nome, quando a direção a desenhar */
   --cena-dur-batida: 700ms;   /* uma peça que entra: de 600 a 900 ms */
   --cena-dur-abertura: 1200ms; /* a composição inteira da capa: de 900 a 1.400 ms */
   --cena-passo: 100ms;        /* entre batidas: de 80 a 120 ms */
   --cena-sobreposicao: 0.3;   /* a fração da batida anterior que a seguinte cobre */
   ```
   Com movimento reduzido, os quatro tempos vão a 0 e a cena fica no estado final.
2. **A partitura como dado** (`lib/cena.ts`, sem dependência):
   ```ts
   type Batida = { alvo: string; inicio: number; duracao: number; curva: "marca" | keyof typeof curva;
     propriedades: ("transform" | "opacity" | "clip-path" | "mask" | "filter")[]; reduzido: "final" | "dissolve" };
   type Cena = { nome: string; gatilho: "carga" | "visivel" | "rolagem" | "presa" | "ponteiro";
     batidas: Batida[]; teto?: number; lcp?: string };
   ```
   - `validarCena(c)`: o alvo do LCP não parte de opacidade 0; a soma não passa do teto da cena; nenhuma curva fora dos tokens; toda batida declara o reduzido.
   - `paraWaapi(c, raiz)`: toca a cena pela Web Animations API, sem biblioteca.
   - `paraLinhaDoTempo(c, tl)`: preenche uma linha do tempo recebida (a do GSAP, quando o site o tem), sem importar o GSAP na base.
   - `cena.test.ts`: o validador, nos casos que passam e nos que reprovam.
3. **A partitura no `identidade.md`:** o roteiro de movimento ganha, por cena coreografada, as batidas na ordem do tipo `Batida` (o tempo, o alvo, a curva, a duração, o reduzido). O protótipo da N5 a escreve uma vez em `lib/cenas/<cena>.ts` do caderno, e a N6 importa o mesmo arquivo: o que se aprovou é o que se constrói.

**No roteiro:** na N5, item 1, o protótipo de movimento passa a sair da partitura; na N6, item 5, a cena se constrói pelo mesmo arquivo. Quais peças são cena (o menu-cena, a transição com assinatura, a abertura) é a regra T12.

- **Por que melhora:** a coreografia ganha um sistema, como a interface ganhou em 10.11.2026: a curva da marca com nome, o ritmo entre as batidas e o reduzido de cada uma, escritos uma vez e conferidos por teste; o crítico mede a cena contra a partitura aprovada. Sobem o design (a coerência do movimento) e a criatividade (a coreografia longa que os tetos da interface cortavam). Conceitos: os tokens de movimento, o momento de cada página, a repetição como sistema (a mesma curva da marca, nunca o mesmo molde).
- **Referência premiada:** Maxima Therapy, Site do Dia (7,73; criatividade 8,12), com o gesto do feixe que atravessa o título (estudo `04-percepcao-e-lacunas.md`, B0.1) [V, no estudo citado].
- **Conformidade:** o título legível desde o primeiro quadro (o validador o confere), nada que faça esperar, o reduzido em cada batida (WCAG 2.3.3, adotado) e a pausa no que passa de 5 s.
- **Custo e risco:** médio; depende de T12 e de L2 (a ilha que toca a cena); medir o `npm test` e a régua dos quadros na cena tocada pela partitura.
- **Decisão de:** o condutor

### L10 · A receita do som

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** escolha do Atlas
- **Onde:** `esteira/09-movimento.md`, uma seção 15.8 nova; `base/lib/som.ts` e `base/components/ilhas/chave-do-som.tsx` (novos, sem dependência); `esteira/14-funcionalidades/08-peca-assinatura.md`, seção 6 (remissão); `01-roteiro-da-sessao.md`, etapa 4 (N3, N5) e etapa 6 (N6, item 5)

#### Antes
"**Regra.** Raro, e só com três garantias: - **Só com o consentimento da pessoa:** um botão "Ligar o som", desligado por padrão. Nunca toca sozinho. [...] **Quando cabe.** Quando o ofício tem um som reconhecível e o cliente o quer: a navalha no couro, numa barbearia. Nenhum site do Atlas tem som hoje; a primeira vez se valida com o usuário." (`esteira/14-funcionalidades/08-peca-assinatura.md`, seção 6). O som só existe como peça-assinatura do Completo, sem receita técnica nem peça na base.

#### Depois
**A seção 15.8 de `09-movimento.md`, "O som":**
1. **Nada antes do clique.** O `AudioContext` nasce no clique em "Ligar o som" (`chave-do-som.tsx`, um `<button aria-pressed>` com os seis estados); só então os arquivos se baixam de `public/som/`, em Opus (`.webm`) e AAC (`.m4a`), escolhidos pelo `canPlayType`.
2. **O volume:** um ganho mestre (`GainNode`) a 0,5 por padrão e um controle à vista; toda entrada e saída em rampa de 150 ms (`linearRampToValueAtTime`), para nunca estalar.
3. **A pausa:** a ilha de pausa (`ambiente-pausado`) silencia; a aba oculta (`visibilitychange`) e a peça fora da tela (`data-fora`) suspendem o contexto (`ctx.suspend()`).
4. **Dois tipos:** o ambiente (o laço baixo, sob a fala de quem visita) e a resposta (um som curto, de até 300 ms, no toque de uma peça; nunca na ação principal, nunca no teclado de uso frequente).
5. **O som não leva informação:** cada som tem o equivalente visual; o site diz tudo sem ele.
6. **O movimento reduzido** não desliga o som, que não é movimento; o som que acompanha uma peça que não se move não toca.
7. **A origem:** a gravação do próprio ofício, com o cliente (a navalha, a água, a porta), ou o acervo com a licença conferida no dia e registrada como as imagens (`08`, seção 2.2).
8. **A medida:** nenhum pedido de áudio na carga (a régua, passagem 1, conta os pedidos); o peso relatado.
9. **A biblioteca:** nenhuma; a Web Audio basta. Um pacote como o Howler só pela seção 9 de `13`, se a receita nativa não bastar.
10. **A escolha lembrada** entre as visitas depende da regra T9; até a decisão, vale só para a visita.

**No roteiro:** a rota da N3 declara se há som e por quê; o protótipo da N5 grava o vídeo com o áudio; a N6, item 5, constrói. Em que plano o som entra é a regra T11.

- **Por que melhora:** a técnica sai da vedação implícita e entra com as garantias escritas, sem que cada site invente o contexto de áudio, a rampa e a pausa. Sobe a criatividade, onde o ofício tem som. Conceitos: o mundo da marca (o som do ofício, e não o do catálogo), a peça-assinatura, o detalhe.
- **Referência premiada:** — (o estudo de percepção não contou o som nos premiados).
- **Conformidade:** nada de som automático (WCAG 1.4.2), a pausa (2.2.2), o equivalente visual; nenhum pedido externo; nada gravado no aparelho sem a regra T9.
- **Custo e risco:** pequeno; depende de T9 e de T11; medir os pedidos na carga e o roteiro de teclado da chave.
- **Decisão de:** o condutor (a receita); os sócios e Matheus Azevedo Abreu (jurídico) na escolha lembrada (T9)

### L11 · O utilitário de arraste próprio

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `base/lib/arraste.ts` (novo) e `base/testes/arraste.test.ts`; `esteira/09-movimento.md`, seção 16 ("O gesto 1:1 e o elástico"); `qualidade/02-regua.md`, seção 12 (o seletor da figura); `01-roteiro-da-sessao.md`, etapa 4 (N5, item 2) e etapa 6 (N7, item 2)

#### Antes
"**Enquanto o dedo segura, nada se interpola:** o valor segue o dedo, com `transition: none` durante o arraste (o Vaul e o Sonner fazem assim)." (`esteira/09-movimento.md`, seção 16); e, no cabeçalho de `base/lib/movimento.ts`: "Sem importar o Motion: a base não o tem, e ele entra quando o plano o pede". A regra pede o gesto, e nem a base nem o Motion mínimo o fazem.

#### Depois
**O utilitário** `base/lib/arraste.ts`, sem dependência, com as funções puras testadas por `node:test`:

```ts
arrastar(elemento, {
  eixo: "x" | "y",
  limites: [minimo, maximo],
  destinos?: number[],           // os pontos de parada (a folha aberta e fechada; cada foto da galeria)
  aoMover?: (valor: number) => void,
  aoSoltar?: (r: { valor: number; velocidade: number; destino: number }) => void,
}): () => void                  // desfaz os ouvintes
```

1. **O gesto 1:1:** eventos de ponteiro com `setPointerCapture`; `touch-action: pan-y` no trilho horizontal (e `pan-x` no vertical), para a rolagem da página continuar nativa; durante o arraste, a classe `arrastando` (`transition: none`) e o `transform: translate3d()` escrito direto.
2. **A velocidade:** a média ponderada das amostras dos últimos 100 ms, em px/ms (o Vaul usa só o início e o fim [V, `src/index.tsx`]; a média resiste ao último evento torto [I]).
3. **O elástico além do limite:** `resistencia(d, dim) = dim × (1 − 1 ÷ (d × 0,55 ÷ dim + 1))`, que cede cada vez menos [NV: a constante 0,55 é a leitura corrente do iOS, sem fonte primária]; a alternativa é o amortecimento logarítmico do Vaul, `8 × (ln(d + 1) − 2)` [V, `src/helpers.ts`, MIT].
4. **A soltura:** acima de 0,4 px/ms, vai ao destino seguinte na direção do arremesso; abaixo, ao destino mais perto, e a folha fecha com 25% do curso (os dois limiares do Vaul, `VELOCITY_THRESHOLD` e `CLOSE_THRESHOLD` [V, `src/constants.ts`]). A volta sai pela mola de retorno de `lib/movimento.ts`, ou pela curva da folha com 450 ms (`09`, seção 2), pela Web Animations API.
5. **Com movimento reduzido:** o arraste continua 1:1; o arremesso e o quique da soltura somem, e o destino chega por dissolução de até 150 ms (`09`, seção 16, item 5).
6. **Nunca o único caminho:** a peça que se arrasta tem também o botão, as setas e o teclado (a galeria: `03-galeria.md`, seções 5 e 6; a folha: o fechar e o Esc).

**A régua:** o seletor da peça entra em `prepararFigura` de `quadros.mjs`, e o gesto `figura` se mede no celular 4× (`02-regua.md`, seção 12, "No repositório novo", ponto 3).

**No roteiro:** na N5, item 2, o gesto entra no protótipo de risco quando a direção o desenha; na N7, item 2, a folha e a galeria do celular o usam. As regras do Motion e da galeria são a T6 e a T7.

- **Por que melhora:** o gesto que "separa o celular premium do site" (o estudo, recomendação 12) sai em ~2 KB, sem os ~38 kB do `domMax`, igual em todo site e com teste; o tempo vai para a forma da peça. Sobem a usabilidade e o design no celular. Conceitos: a interface desenhada para a marca, os tokens de movimento, o momento de cada página (a peça que responde à mão, `19`, seção 6).
- **Referência premiada:** South Cliff Dental, Menção Honrosa em 16.06.2026, com a cena 3D que se arrasta (`19`, seção 4.1) [V, no kit].
- **Conformidade:** WCAG 2.5.7 (o arraste tem alternativa de um só ponteiro, sem arrastar) e 2.1.1 (o teclado); o arraste da pessoa fica com movimento reduzido; a rolagem da página nunca é sequestrada (M8).
- **Custo e risco:** pequeno; depende de T6 e de T7; medir o `npm test`, o gesto `figura` no celular 4× e o roteiro de teclado da peça.
- **Decisão de:** o condutor

### L12 · A calibração da régua dos quadros com as técnicas premiadas

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `qualidade/regua/calibracao/` (nova: o `README.md` e as páginas de teste); `qualidade/02-regua.md`, seções 6 e 12; `esteira/15-desempenho.md`, seção 2.4 (a origem do limiar); `01-roteiro-da-sessao.md`, etapa 4 (N5, item 2, que consulta a tabela)

#### Antes
"os 95% são proposta do diagnóstico de 22.10.2026, sem fonte: deixam passar um quadro perdido a cada 20, o ruído que a própria máquina produziu nas páginas leves (99 a 100% em dia nas demos) [NV];" (`qualidade/02-regua.md`, seção 12). A porta que decide se a técnica fica foi calibrada com o Atlas e as demos de motor próprio, sem nenhum caso de GSAP ligado à rolagem, Lenis, React Three Fiber ou Rive.

#### Depois
**O banco de calibração** `qualidade/regua/calibracao/`, rodado no repositório do Atlas, num site de teste criado pelo `novo-site` (`calibracao-quadros`, fora de todo repositório de cliente), com os pacotes da lista aprovada:
1. **As páginas,** cada uma em duas versões, a **leve** (a receita de `09`, seção 15, seguida à letra) e a **pesada** (o erro conhecido):

   | Página | A leve | A pesada |
   |---|---|---|
   | `/c/css-rolagem` | `animation-timeline: view()` em `transform` | A mesma em `top` e `height` |
   | `/c/gsap-scrub` | ScrollTrigger com `scrub` em `transform` | 300 elementos escrevendo `top` |
   | `/c/gsap-presa` | A cena presa de três telas | A mesma com `backdrop-filter` de 25 px |
   | `/c/lenis` | O Lenis com o ScrollTrigger (`09`, seção 15.3) | O Lenis com o `scroll-snap` |
   | `/c/r3f` | Uma malha, o ambiente e `dpr={[1, 2]}` | O pós-processamento em três passes a densidade 3 |
   | `/c/rive`, `/c/lottie` | O arquivo de referência, pausado fora da tela | O Lottie em SVG com 200 camadas |
   | `/c/video` | O vídeo de ambiente de L7 | O vídeo de 4K sob `mix-blend-mode` |
2. **A rodada:** `node ferramentas/regua/quadros.mjs --pagina=/c/<cada> --vezes=3`, nos três perfis, em duas sessões, e no Android pela depuração remota (L4).
3. **O critério da calibração:** o limiar vale quando todas as leves passam em pelo menos 9 de 10 sessões e todas as pesadas reprovam; se nenhum valor separa as duas, a régua não discrimina aquela técnica, e o relatório o diz. A origem dos 95% passa a ser essa medida, com a data, em `02-regua.md`, seção 6, "A calibração das técnicas", e em `15-desempenho.md`, seção 2.4.
4. **Quando roda de novo:** a cada versão maior do Chrome ou de um pacote da tabela, e antes do primeiro site que usar uma técnica ainda fora dela.

**No roteiro:** não é passo de um site; é manutenção do kit. A N5, item 2, consulta a tabela antes do protótipo de risco: a técnica com a leve aprovada entra com a receita; a sem calibração entra como risco declarado no caderno. A leitura da GPU e do pé da tela é a regra T4 e a lacuna L4.

- **Por que melhora:** a técnica dos premiados deixa de ser aprovada ou cortada por um número sem fonte; a receita leve vira caminho seguro, e a pesada, o erro que se reconhece. Sobem o design e a criatividade (a técnica fica) e a usabilidade (o celular protegido). Conceitos: medido, não estimado; o protocolo de risco da N5; o plano decide a quantidade, nunca a técnica.
- **Referência premiada:** o Lenis em 14 de 18 Sites do Dia lidos em 08.11.2026 (`09-movimento.md`, seção 0) [V, no kit].
- **Conformidade:** a versão reduzida de cada página de teste também se mede; nenhuma página de teste vai a site de cliente.
- **Custo e risco:** médio; depende de L4 (o aparelho real) e de T4; o tempo se mede na primeira rodada (a referência de 28.10.2026: ~47 min para sete páginas, três perfis e quatro gestos, `02-regua.md`, seção 12).
- **Decisão de:** o condutor (a calibração); a mudança de um limite da régua é decisão registrada (`CLAUDE.md` do projeto, "Não alterar sem pedido")

### LD1 · A divergência livre antes do sistema

- **Frente:** direção e visual · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `esteira/04-direcao-de-arte.md`, um passo 4.1 novo entre os passos 4 e 5; `base/ferramentas/exportar-direcao.mjs` (a folha de contato); `esteira/modelos/identidade.md`, seção 5; `01-roteiro-da-sessao.md`, etapa 4 (N3, um item 1a novo)

#### Antes
"**O desenho acabado:** cada tela-chave é um desenho acabado, na grade e na escala do sistema, com as fotos reais ou da sessão planejada, marcadas como provisórias." (`esteira/04-direcao-de-arte.md`, passo 6.4, critério 3); e o style tile traz "o tipo já na escala do caráter (`05-tipografia.md`, seção 6.0)" (passo 5). Todo desenho nasce dentro da grade e da escala, e nada se explora fora delas antes de o sistema se fixar.

#### Depois
**O passo 4.1, "A divergência livre: os esboços de capa e de cena" [todos].**
- **O que é:** esboços rápidos da capa e das cenas-chave, **fora** da grade, da escala e do `h1` fixo, a 1440 × 900, em HTML e CSS soltos (`direcao/esbocos/esboco-NN.html`), em cinza ou com duas cores, com o texto real do lide e a foto real (ou a moldura marcada "foto"), e uma frase de intenção em cada um.
- **Quantos:** [E] 12, [P] 18 e [C] 24 de capa, mais seis de cena-chave em todo plano.
- **Como:** em lotes paralelos, como manda a pesquisa (Dow et al., TOCHI 2010, citado em `11-anti-ia.md`, passo 6): três agentes ao mesmo tempo, cada um com uma restrição diferente (os seis tipos de capa, mais "a quebra da grade" e "o dado do negócio" como curingas), sem ver os esboços dos outros.
- **A folha de contato:** `node ferramentas/exportar-direcao.mjs --esbocos` grava `material/direcao/esbocos.pdf`, quatro por três por página.
- **A escolha:** de três a seis esboços seguem para as rotas, escolhidos por comparação aos pares (Pollitt, 2012, citado em `11`, passo 6) pelo condutor ou pelos críticos de fora às cegas. Os outros ficam no caderno, com o motivo.
- **Depois dele, o sistema:** a escala do caráter e a grade se escolhem para o esboço escolhido, e não o contrário; o que a escala não comporta pede o display ou o papel cartaz (as regras D5 e D6), e a quebra declarada (LD3).
- **O que não entra:** a imagem de pessoa gerada por IA, mesmo como rascunho (`08`, seção 2.1).

**No roteiro:** a N3 ganha o item 1a, depois do quadro de referências e antes do conceito e das rotas; o tempo estimado, de 1,5 h [E] a 3 h [C], cabe no prazo da direção (`01-roteiro-da-sessao.md`, seção 3) [I: a medir no primeiro site].

- **Por que melhora:** as rotas deixam de sair já presas ao sistema; o tipo de capa de cada rota (o passo 4) escolhe-se entre muitas, e não entre três. A pesquisa citada pelo kit diz que as alternativas em paralelo antes da crítica dão um resultado melhor e mais diverso. Sobem a criatividade e o design. Conceitos: os tipos de capa, o momento próprio de cada página, o teste de 5 s (que se aplica ao esboço escolhido), a ficha da troca (escolher antes de cortar).
- **Referência premiada:** a abeto, Site do Ano de 2024 (Igloo Inc.), que trabalha com "grey mockups and sketches" antes da tela final (`04-direcao-de-arte.md`, passo 6.1) [V, no kit].
- **Conformidade:** nenhuma regra legal se toca: o esboço não se publica; a tela-chave aprovada continua na grade, na escala e com a lei medida (o passo 6.4, critério 9).
- **Custo e risco:** médio; depende de D5, D6 e LD3; medir o tempo da etapa e a distância entre as rotas (o tipo de capa e o júri simulado da rota, `qualidade/11-design-e-anti-ia.md`, seção 11.8).
- **Decisão de:** o condutor

### LD2 · A linguagem não material: o comportamento, o dado e o gesto

- **Frente:** direção e visual · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `esteira/19-o-padrao-atlas.md`, uma seção 3.1 nova; `esteira/06-cor-forma-e-superficie.md`, seção 9.2 (remissão); `esteira/modelos/identidade.md`, "O mundo da marca" (a ficha do sistema generativo); `01-roteiro-da-sessao.md`, etapa 4 (N3, item 2; N5)

#### Antes
"1. **Sai da matéria da marca?** O halo é o do refletor da clínica, o brilho é o do latão, a faixa é a do poste da barbearia; e não a cor do acento espalhada por gosto." (`esteira/11-anti-ia.md`, seção 6); e, no sinal digital: "Só tecnologia, games, assistência técnica | Leve pré-gerado; pesado ao vivo. Piora em saúde, beleza e luxo" (`06-cor-forma-e-superficie.md`, seção 9.2). Só a matéria física tem método; o gesto gráfico, o campo generativo e a tipografia cinética viram marca de IA por falta de origem escrita.

#### Depois
**A seção 3.1 de `19`, "O mundo pela ideia".** Ao lado da matéria, o mundo da marca pode sair de três fontes não materiais, cada uma com a origem escrita numa frase:

| Fonte | O que é | Exemplo | O que se escreve |
|---|---|---|---|
| **O comportamento do ofício** | O ritmo, o tempo ou o gesto do trabalho, traduzido em forma e tempo | A escuta de 60 minutos como o ciclo de um campo que respira | O comportamento, a medida real dele e a tradução |
| **O dado do negócio** | Um número real que muda a forma (já no sistema "o fundo como medida", `06`, seção 9.2) | A lotação da semana que adensa o campo | A fonte do dado e a frequência |
| **O gesto gráfico** | Uma linha, um feixe ou um traço que é o conceito, e não um objeto | O traço que nasce do logotipo e atravessa o título | O conceito que ele diz e onde mora |

**A ficha do sistema generativo** (no `identidade.md`, por peça não material):
1. **A semente fixa por página:** a mesma imagem a cada visita, o que permite o pôster assado (L6) e o LCP estável.
2. **Os parâmetros fechados:** a forma, o ritmo (pela partitura de L9), as cores dos tokens, a densidade.
3. **O que o dado ou o ponteiro muda,** e o que nunca muda.
4. **A reserva sem script** (o pôster), a versão reduzida (a pose parada) e a pausa.
5. **O custo medido** (a régua dos quadros; o tempo de GPU, L4).
6. **Os trechos de shader,** só de `componentes/glsl/` (L8).

**A tipografia cinética como sistema:** uma cinética por site, só no display e no `h1`; o texto inteiro no documento e as partes com `aria-hidden` (o SplitText, `09`, seção 15.1, item 4); a variação de `font-variation-settings` só pela medida (a regra T5).

**O freio continua:** o teste do desconhecido (`04-direcao-de-arte.md`, passo 8) e o do pedido parecido (`11`, passo 3); na saúde, nada que sugira corpo, resultado ou "prato ideal" (`nichos/<nicho>.md`). A pergunta 1 reescrita ("Sai do conceito ou da matéria da marca?") é a regra D1.

**No roteiro:** na N3, item 2, a rota pode declarar o mundo pela ideia, com a ficha; na N5, o protótipo da peça generativa com a medida.

- **Por que melhora:** abre os três caminhos de premiados de saúde que o kit hoje marca como IA, com um método tão exigente quanto o da matéria (a origem, a regra, o teste). Sobem a criatividade (20 da nota) e o design. Conceitos: o mundo da marca, a peça-assinatura, o fundo com tarefa, a repetição como sistema (os parâmetros fixos).
- **Referência premiada:** Maxima Therapy, Site do Dia (7,73), "Tipográfica, com um gesto gráfico animado (o feixe) atravessando o título"; demophorius, Site do Dia (7,51), "Mínima, com WebGL" (estudo `04-percepcao-e-lacunas.md`, B0.1) [V, no estudo citado].
- **Conformidade:** a norma do conselho no conteúdo do gesto; a pausa (2.2.2); nada pisca mais de três vezes por segundo (2.3.1); a versão reduzida; o texto no documento (1.3.1).
- **Custo e risco:** médio; depende de D1, de L6, de L8 e de L9; medir o teste do desconhecido nas telas e a régua dos quadros na peça.
- **Decisão de:** o condutor

### LD3 · A quebra decidida da grade e as camadas

- **Frente:** direção e visual · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `esteira/07-composicao.md`, uma seção 2.1 nova; `base/app/globals.css` (as utilidades de camada); `qualidade/regua/conferir-camadas.mjs` (nova); `qualidade/02-regua.md`, uma seção nova; `01-roteiro-da-sessao.md`, etapa 4 (N4, item 1) e etapa 6 (N6, item 6)

#### Antes
"a foto e o campo de cor atravessam até a sangria, e o texto fica nas colunas" (`esteira/07-composicao.md`, seção 2); e "**Contraste de escala entre seções** (leiaute editorial): uma seção com um número enorme e pouco texto, a seguinte com texto em coluna. Sempre na mesma grade." (seção 4). Não há receita para o título que a foto atravessa nem para o objeto que corta as letras, e nada confere a legibilidade da sobreposição.

#### Depois
**A seção 2.1 de `07`, "A quebra decidida e as camadas".**
1. **Declarada na tela-chave:** o elemento que sai das colunas leva `data-quebra="<o motivo, numa frase>"`; no máximo uma quebra por cena, como ponto de partida.
2. **As utilidades na base** (`app/globals.css`): `camada` (`grid-area: 1 / 1` dentro de uma célula comum, para sobrepor sem `position: absolute`); `quebra-esq` e `quebra-dir` (da linha `sangria-inicio` à `conteudo-fim`, e o inverso); e a ordem por tokens: `--z-fundo`, `--z-objeto`, `--z-texto`, `--z-objeto-frente`.
3. **A ordem do documento é a da leitura:** o texto vem antes do objeto no HTML; a cópia decorativa leva `aria-hidden`.
4. **O objeto à frente da letra** só cruza o display ou o `h1` (três vezes o corpo ou mais), nunca o corpo nem o rótulo, e cobre no máximo 20% de cada palavra [I: a calibrar no primeiro site].
5. **A degradação:** abaixo de 64 rem, e por isso também com o zoom de 200% na mesa, a composição em camadas cede à pilha, salvo a tela do celular aprovada que a desenhe (WCAG 1.4.4 e 1.4.10).

**A ferramenta** `qualidade/regua/conferir-camadas.mjs` (aviso até a calibração, como as outras sondas novas, `02-regua.md`, seção 10):

```bash
node ferramentas/regua/conferir-camadas.mjs --base=http://localhost:3100 --pagina=/ --larguras=1440,390
```

- o elemento que cruza as linhas das colunas sem `data-quebra`;
- a fração coberta de cada palavra, pela mesma técnica do bloco 4 (os pixels da letra com e sem o objeto por cima);
- a ordem visual (de cima para baixo, da esquerda para a direita) contra a ordem do documento (WCAG 1.3.2 e 2.4.3);
- o contraste no pior ponto continua no bloco 4.

**No roteiro:** a N4, item 1, desenha a quebra na tela-chave, com o `data-quebra`; a N6, item 6, roda a conferência por página, ao lado da escala e da fidelidade. A regra que admite a quebra é a D3.

- **Por que melhora:** a composição em camadas dos premiados (a foto que parte o título, o objeto entre as letras) passa a ter receita e prova; o agente deixa de evitá-la por medo da grade. Sobem o design e a criatividade. Conceitos: a página em cenas (a composição muda entre as cenas), a capa tipográfica com objeto, o momento próprio de cada página.
- **Referência premiada:** CRISP, Menção Honrosa em 11.08.2026, com "o título partido por uma foto" (`19`, seção 4.1) [V, no kit]; Praxis Leandra Isler, Site do Dia (7,39), com "uma urtiga recortada atravessando as letras" (estudo `04`, B0.1) [V, no estudo citado].
- **Conformidade:** o contraste no pior ponto (1.4.3), o espaçamento do texto (1.4.12), o texto a 200% (1.4.4), o refluxo (1.4.10), a ordem de leitura (1.3.2) e a de foco (2.4.3).
- **Custo e risco:** médio; depende de D3 e de LD4 (o objeto recortado); medir a conferência nas telas-chave e o teste de 200% (`11-anti-ia.md`, Q16).
- **Decisão de:** o condutor

### LD4 · O recorte de contorno da foto do cliente

- **Frente:** direção e visual · **Gravidade:** alta · **Natureza:** obrigação (o direito de imagem, Código Civil, art. 20; a LGPD; a vedação de alterar o rosto): contorna-se, não se afrouxa
- **Onde:** `base/ferramentas/recortar-contorno.mjs` e `base/ferramentas/mascara-vision.swift` (novos); `esteira/08-imagem-e-fotografia.md`, seções 2.3, 5.1 ("Pode") e 8; `esteira/22-repertorio.md`, seção 1.4; `esteira/modelos/autorizacao-de-imagem.md` (a proposta de uma linha); `esteira/02-briefing.md` (a lista de conferência); `claude/ferramental.md`, seção 1.1; `01-roteiro-da-sessao.md`, etapa 4 (N1, N4) e etapa 6 (N6, item 4)

#### Antes
"Ela não se altera: - nada de filtro nem de retoque; - nada de troca de fundo nem de montagem;" (`esteira/22-repertorio.md`, seção 1.4); e "Se precisar do recorte, derive a máscara (o canal alfa) da própria imagem ou use um recorte pronto." (`08-imagem-e-fotografia.md`, seção 2.3). O caminho está apontado, mas sem ferramenta, sem prova de que a pessoa não mudou e sem termo que o cubra: a capa com o objeto ou o retrato recortado, que o material de celular sustenta, fica fora.

#### Depois
**A ferramenta** `base/ferramentas/recortar-contorno.mjs`, que só faz a máscara e nunca toca no pixel da pessoa:

```bash
node ferramentas/recortar-contorno.mjs material/fotos/<sessão>/originais/19.heic retrato --moldura=720 [--conferir]
```

1. **A máscara, na máquina, sem rede:** pelo Vision do macOS 14 ou mais (`VNGenerateForegroundInstanceMaskRequest`, "class agnostic", que devolve uma máscara suave na resolução da foto; WWDC23, sessão 10176) [V], por `mascara-vision.swift`, que roda com o `swift` das ferramentas de linha de comando da Apple. Para o cabelo e a borda fina, a alternativa é o BiRefNet em ONNX, local, com o código e os pesos em MIT (o LICENSE e a resposta do autor na issue 316, de 29.07.2026) [V]. **Fora:** o RMBG da BRIA (pesos "for only non-commercial use", pelo README do BiRefNet) [V] e todo serviço na nuvem (o original é dado pessoal, `08`, seção 6.1).
2. **Só a máscara se corrige:** o pincel à mão, quando preciso, vai na máscara (`material/fotos/<sessão>/mascaras/`, fora do git), nunca na foto.
3. **A composição:** o RGB do original, intocado, mais o canal alfa da máscara (`sharp`, `joinChannel`), reduzido e gravado pelo `preparar-fotos` em AVIF e WebP com alfa; a borda suave de no máximo 1 px vem da própria máscara. Sem descontaminação de cor na borda: ela muda o pixel do cabelo e da pele.
4. **A prova (`--conferir`):** onde o alfa é 255, o pixel do recorte é igual ao do original reduzido pelo mesmo Lanczos (diferença máxima 0); a ferramenta sai com código 1 se não for, e grava o recorte 1:1 do rosto ao lado do original (`08`, seção 5.1, "Como conferir").
5. **O que pode e o que não pode:** pode a pessoa ou o objeto recortados sobre o campo de cor da marca, ou com o título por trás (LD3); não pode pôr a pessoa noutro lugar que se passe por real, juntá-la a outra pessoa, mudar o corpo ou acrescentar objeto que a toque; na saúde, a norma do nicho decide o enquadramento (`nichos/<nicho>.md`). O preto e branco global é a regra D4, com o consentimento escrito e o cinza do rosto medido.
6. **O registro:** no `decisoes.md`, a foto, a ferramenta, a versão do macOS ou do modelo e o resultado da conferência.

**A proposta de linha para o termo** (`modelos/autorizacao-de-imagem.md`, seção 1), **a decidir por Matheus Azevedo Abreu:** "**O tratamento:** a foto pode ser recortada no contorno e composta sobre as cores e o fundo do site, sem alteração do rosto, do corpo nem da cor da pele; ela não será colocada em outro lugar nem junto de outra pessoa." Até a decisão, o recorte de pessoa só entra com a autorização que o cite por escrito; o do objeto e o do lugar sem pessoa, já.

**No roteiro:** a N1 marca, no inventário, as fotos que admitem o recorte (a resolução, o contraste da borda); a N4 desenha a capa com o recorte; a N6, item 4, prepara pela ferramenta. A regra que admite o recorte é a D4.

- **Por que melhora:** fecha o tipo de capa "tipográfica com objeto recortado" com o material que o cliente tem, e com prova de que a pessoa não mudou. Sobem o design e a criatividade. Conceitos: os tipos de capa, a quebra decidida (LD3), a imagem forte do piso, o rosto sem filtro (`19`, seção 4.2).
- **Referência premiada:** Praxis Leandra Isler, Site do Dia (7,39), "uma urtiga recortada atravessando as letras" (estudo `04`, B0.1) [V, no estudo citado].
- **Conformidade:** o direito de imagem (a autorização que cita o recorte e a composição), a LGPD (o original fora do git e fora da nuvem), a vedação de alterar o rosto (a prova pixel a pixel), nada inventado (nenhum lugar falso).
- **Custo e risco:** médio; depende de D4 e de LD3; medir a conferência pixel a pixel e o recorte 1:1 a dpr 2 ao lado do original.
- **Decisão de:** o condutor (a ferramenta); Matheus Azevedo Abreu (jurídico), o texto do termo

### LD5 · O desempate entre o piso e a complexidade

- **Frente:** direção e visual · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `qualidade/regua/conferir-complexidade.mjs` (nova); `qualidade/11-design-e-anti-ia.md`, seção 12 (item 3 e "O que falta"); `esteira/modelos/identidade.md`, "O acabamento" (a ficha da camada); `01-roteiro-da-sessao.md`, etapa 4 (N4, item 4) e etapa 7 (item 12)

#### Antes
"Todo site de marca, em todo plano e em todo nicho, tem as sete camadas, cada uma na medida do plano" (`esteira/00-principios.md`, seção 9); "| 3 | A complexidade da primeira tela (os blocos, as cores e os tipos de elemento), com o limite a calibrar no primeiro site | M (aviso) |" e "Os conferidores próprios da régua para os itens 3, 9, 11, 12, 13 e 16 não existem ainda" (`qualidade/11-design-e-anti-ia.md`, seção 12). A camada é exigida, a complexidade é só aviso sem medidor, e nada diz quem vence.

#### Depois
**O medidor** `qualidade/regua/conferir-complexidade.mjs`, sobre a primeira tela a 1440 e a 390 px, com movimento reduzido (o estado final):

```bash
node ferramentas/regua/conferir-complexidade.mjs --base=http://127.0.0.1:3620/direcao --pagina=/caderno.html --tela=capa
```

1. **Os blocos:** os elementos folha visíveis (o texto, a imagem, o controle, o ícone, a forma) com 1% da área ou mais.
2. **As cores:** os grupos de cor em OKLab com ΔE de 0,05 ou mais, cada um com 0,5% da área ou mais (o mesmo leitor de PNG de `conferir-cor`).
3. **Os tipos de elemento:** o título, o texto, a imagem, o controle, o ícone, a forma decorativa, o vídeo ou o canvas.
4. **A compressão:** o tamanho do PNG comprimido pela área, uma medida indireta de complexidade [I].

O resultado vai a `.regua/complexidade.json`. **A calibração:** a primeira rodada mede os três sites de exemplo, o Atlas e as primeiras telas dos premiados do quadro do projeto (as capturas de `material/referencias/`, já feitas na N3), e o limite de aviso fica no percentil 75 dos premiados do nicho, com a data em `qualidade/11`, seção 12.

**A ficha da camada** (no `identidade.md`, "O acabamento"): para cada uma das sete camadas, **presente** (onde) ou **recusada** (o que a substitui: a escala, o espaço, a foto), com a complexidade da primeira tela antes e depois. A regra do desempate (no público de saúde e acima de 45 anos, o limite da primeira tela vence a camada que o ultrapassa, e a camada desce para depois da primeira tela ou se recusa pela ficha) é a D2.

**No roteiro:** a N4, item 4, roda o medidor sobre as telas-chave servidas, antes da aprovação; a etapa 7, item 12, sobre o site.

- **Por que melhora:** o agente deixa de acumular matéria sobre a primeira tela para cumprir o piso; a contenção premiada passa a ter prova, e o vazio continua barrado pela ficha. Sobem o design e a usabilidade, sobretudo no público mais velho. Conceitos: o menos é mais premiado (`12-inspiracao-e-referencias.md`, seção 3.6), a ficha da troca, medido, não estimado.
- **Referência premiada:** Praxis Leandra Isler, Site do Dia (7,39), com duas cores e a ação só no cabeçalho (estudo `04`, B0.1) [V, no estudo citado]; a evidência é Reinecke et al., CHI 2013 (o estudo, `04`, A5) [V, no estudo citado].
- **Conformidade:** nenhuma regra legal se afrouxa; o conteúdo obrigatório da primeira tela fica (o que é, para quem, a ação).
- **Custo e risco:** médio; depende de D2; medir a calibração (a dispersão entre os premiados) e o tempo da conferência por tela.
- **Decisão de:** o condutor

### LD6 · O orçamento da letra de exibição por plano

- **Frente:** direção e visual · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `esteira/05-tipografia.md`, seção 3 (um item 2a, "O orçamento"); `esteira/03-planos.md`, seções 3.5, 4.5, 5.5 e 7; `esteira/02-briefing.md` (uma pergunta); `esteira/modelos/identidade.md`, "Tipos" (a coluna da licença e do custo); `01-roteiro-da-sessao.md`, etapa 4 (N3, item 3; o fecho)

#### Antes
"**Fontes comerciais.** Antes de comprar, leia na licença de web: - o número de domínios; - o limite de visitas por mês, se houver; [...] Guarde a nota fiscal ou o recibo e a licença em `app/fontes/LICENCAS.md`." (`esteira/05-tipografia.md`, seção 3, item 2); e, nos premiados: "**Uma ou duas famílias,** quase sempre comerciais ou próprias" (`12-inspiracao-e-referencias.md`, seção 4, lição 2). A compra é permitida e nunca orçada: o agente fica com as livres, muitas delas no catálogo anti-IA (T4, T5).

#### Depois
**O item 2a de `05`, seção 3, "O orçamento da letra",** com os valores a fixar pelos sócios:

| Plano | A letra de exibição incluída | O que se orça à parte |
|---|---|---|
| [E] | A livre (OFL), pela curadoria de fundições abertas com a licença conferida por fonte (Velvetyne; as da ITF pela Fontshare, baixadas em nome do cliente) | A compra de um estilo comercial |
| [P] | Um estilo de exibição comercial, até o valor de referência a fixar pelos sócios | A família inteira; o segundo estilo |
| [C] | A família de exibição comercial | A letra própria: o letreiro desenhado a partir do logotipo, por encomenda a um tipógrafo, como o ilustrador contratado de `08`, seção 2.3 |

As referências de preço já no kit, a conferir na compra: a Plau, "a partir de US$ 19 por estilo; famílias de US$ 89 a 149" [FU]; a Pangram Pangram, com a licença por domínio e o limite de visitas (`05`, seção 3).

**O processo:**
1. **No briefing** (`02-briefing.md`), a pergunta: o cliente aceita a compra da letra em nome dele, se a direção a pedir?
2. **Na N3, item 3,** a rota diz a família, a licença, o custo e quem compra, na coluna nova da tabela "Tipos" do `identidade.md`; o caderno é aprovado com a fonte de teste da fundição (só para a apresentação, quando a licença de teste o permite, como manda `05`, seção 3: a da Pangram não permite o uso comercial).
3. **Depois da aprovação do caderno,** a compra em nome do cliente; a nota e a licença em `app/fontes/LICENCAS.md`; o recorte só quando a licença o permite.
4. **Em `03-planos.md`, seção 7,** uma linha nova: "Letra comercial além da incluída no plano | Orçar antes de fazer | A licença é por domínio e por estilo; o custo é do cliente".

**No roteiro:** a pergunta entra no briefing; a escolha, na N3, item 3; a compra, depois do fecho da etapa 4.

- **Por que melhora:** a letra deixa de ser escolhida pelo que é grátis; a rota pode partir de uma fonte que nenhum modelo usa por omissão, o que tira da tipografia a primeira marca de IA, e o cliente sabe o custo antes. Sobem o design e a criatividade. Conceitos: o mundo da marca (a letra do ofício), a unicidade entre os sites, a interface desenhada para a marca.
- **Referência premiada:** os premiados lidos em `12-inspiracao-e-referencias.md`, seção 4 (o Blind Barber, a Aventura Dental Arts, a MORE Nutrition), com "uma ou duas famílias, quase sempre comerciais ou próprias" [V, no kit].
- **Conformidade:** a licença de web conferida e guardada (obrigação); a fonte servida do próprio domínio (nenhum pedido externo; a Adobe Fonts continua fora); o recorte só onde a licença deixa.
- **Custo e risco:** pequeno no kit; o custo é comercial; depende de nenhum outro item; medir quantos sites usam a letra livre do catálogo anti-IA, antes e depois.
- **Decisão de:** os sócios (os valores e o que cada plano inclui; a proposta comercial)

### LD7 · O momento tipográfico das páginas internas

- **Frente:** direção e visual · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `esteira/05-tipografia.md`, seção 6.0 (um item 5a); `esteira/19-o-padrao-atlas.md`, seção 6 ("O sistema se repete; o momento, não"); `esteira/modelos/identidade.md` (a ficha das aberturas); `base/ferramentas/fotografar.mjs` (a opção `--aberturas`); `01-roteiro-da-sessao.md`, etapa 4 (N4, item 4) e etapa 6 (N6, item 8; N8)

#### Antes
"**O mesmo `h1` em todas as páginas.** [...] O `h1` da capa não ganha um tamanho maior: se a capa pedir mais escala, ela ganha o display." e "**O display** é o evento de cartaz da direção [...] no máximo um por página, só onde a tela aprovada o mostra" (`esteira/05-tipografia.md`, seção 6.0, itens 4 e 5); contra "Cada abertura de página interna tem o dispositivo que sai do conteúdo dela" (`19-o-padrao-atlas.md`, seção 6). O `h1` fixo e o momento próprio de cada abertura convivem sem método que os una, e as aberturas tendem ao mesmo título no mesmo lugar.

#### Depois
**O item 5a de `05`, seção 6.0, "O momento das aberturas".** O `h1` fixo é o sistema; o momento de cada página interna sai de um destes dispositivos, que não mudam o tamanho do `h1`:

| Dispositivo | O que muda | Exemplo |
|---|---|---|
| O display da página | Uma palavra ou um número do conteúdo, em display (um por página) | A palavra-conceito da página, em cartaz, com o `h1` ao lado |
| A composição do `h1` | A posição, o alinhamento, a quebra e a sangria, no mesmo tamanho | O `h1` na base da tela, em duas linhas desencontradas |
| O `h1` com objeto | A quebra decidida (LD3) | A foto que atravessa o título |
| A cinética | O `h1` que se compõe, uma vez (LD2; `09`, seção 2) | O título que se desenha pelo traço |
| A imagem como título | O `h1` pequeno e preciso sob a foto dominante (a exceção da T7 e a regra D17) | A foto de borda a borda com o título de rótulo |

**As regras:** duas páginas vizinhas na navegação não usam o mesmo dispositivo; o dispositivo sai do conteúdo da página e se escreve numa frase; o número de displays por página é o da regra T14.

**A ficha das aberturas** (no `identidade.md`): uma linha por página, com o dispositivo, a frase de origem, o papel da escala usado e a tela-chave. Cada abertura construída leva `data-abertura="<dispositivo>"` na primeira seção.

**A tira automática:** `node ferramentas/fotografar.mjs --aberturas` monta `material/capturas/<rodada>/aberturas-1440.png` e `-390.png`, as primeiras telas de todas as páginas lado a lado, com o rótulo do dispositivo de cada uma (lido do `data-abertura`); a mesma tira serve ao caderno, sobre as telas servidas.

**No roteiro:** a N4, item 4, preenche a ficha e monta a tira (o acréscimo 2 do passo 6.1); a N6, item 8, e cada rodada da N8 a refazem sobre o site.

- **Por que melhora:** cada página ganha o seu momento sem desfazer a escala fixa que corrigiu os 35 tamanhos do site anterior; a tira, que hoje se faz à mão, sai em um comando. Sobem o design e a criatividade nas páginas internas, onde a nota costuma cair. Conceitos: o momento próprio de cada página, a repetição como sistema (o `h1`), nenhum molde em série (`20-repeticao-dentro-do-site.md`).
- **Referência premiada:** Studenterkilden, Menção Honrosa em 11.08.2026, com o "h1 de 40 a 100 px" entre as cenas (`19`, seção 4.1) [V, no kit]; a recomendação 8 do estudo (a tira das aberturas) [O].
- **Conformidade:** o `h1` único por página e a ordem dos títulos (1.3.1); o texto a 200% (1.4.4); a cinética com a versão reduzida.
- **Custo e risco:** pequeno; depende de T14, de LD2 e de LD3; medir a conferência da escala sem falha e a tira com nenhum dispositivo vizinho repetido.
- **Decisão de:** o condutor

### LD8 · A direção de luz e de ângulo da sessão dirigida

- **Frente:** direção e visual · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `esteira/modelos/folha-de-luz.md` (novo); `esteira/08-imagem-e-fotografia.md`, seções 5 (o padrão do celular) e 7 (o item 3 do pedido); `esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 5; `01-roteiro-da-sessao.md`, etapa 4 (N4, item 4) e etapa 6 (N6, item 4)

#### Antes
"- **Luz.** De janela, lateral, de dia. Sem flash direto." e "a câmera na **altura dos olhos**" (`esteira/08-imagem-e-fotografia.md`, seção 5); e, no pedido ao fotógrafo: "**A direção** (seção 5) e o `identidade.md` (paleta, clima)." (seção 7, item 3). A sessão dirigida do Profissional e do Completo parte da regra do celular, e a luz construída, o contraluz e o zenital, que a tela-chave pode pedir, não têm como ser pedidos.

#### Depois
**O modelo** `esteira/modelos/folha-de-luz.md`, uma folha por plano fotográfico, preenchida a partir de cada tela-chave na N4 e anexada ao pedido ao fotógrafo (`08`, seção 7, item 3) ou ao roteiro da sessão guiada pelo sócio:

| Campo | O que se escreve |
|---|---|
| A tela e a moldura | A tela-chave, a moldura em px CSS e o lado mínimo do arquivo (`08`, seção 3, o orçamento) |
| O corte | A proporção, o espaço do texto marcado e a margem de recorte (LD4, se houver recorte) |
| A luz | O tipo (janela lateral, contraluz, luz dura de um ponto, zenital difusa, o disco de luz atrás do perfil); a direção, em horas do relógio vista de cima; a dureza; a razão entre a luz principal e o preenchimento (2:1, 4:1) |
| A cor da luz | A temperatura e o balanço de branco fixo do conjunto |
| O ângulo e a lente | A altura dos olhos, o 3/4, o zenital a 90° ou o baixo; a lente equivalente (35, 50 ou 85 mm; no celular, a 1× ou a 2× óptica) |
| O fundo | O lugar real, ou o papel de fundo no tom de um token (é captação, e não montagem) |
| O que não pode | O que a norma do nicho veda (`nichos/<nicho>.md`) e o que a pessoa não autorizou |
| A referência | O premiado e o princípio que se toma dele (a luz, não a cena) |
| A pessoa | O nome e a autorização (`modelos/autorizacao-de-imagem.md`) |
| O diagrama | A planta de luz vista de cima, num SVG do próprio modelo |

**A regra de `08`, seção 5, reescrita na forma de padrão:** a janela lateral e a altura dos olhos ficam como padrão do protocolo do celular (`08`, seção 6, o Essencial); na sessão dirigida, a luz e o ângulo saem da folha de cada plano, e continuam "uma fonte de luz e um balanço de branco por conjunto".

**No roteiro:** a N4, item 4 (a sessão planejada pelas telas), preenche uma folha por plano que falta; a sessão acontece antes da aprovação do caderno (o portão dos originais, `08`, seção 3); a N6, item 4, confere as fotos recebidas contra a folha.

- **Por que melhora:** a foto própria e nítida, que o estudo aponta como o maior ganho (recomendação 1), passa a ser pedida no desenho da tela, com a luz que a cena precisa; o fotógrafo recebe instrução de diretor de arte, e não "luz de janela". Sobem o design e o conteúdo. Conceitos: a imagem forte do piso, o fundo com tarefa (a luz do lugar), os tipos de capa (o retrato com luz construída).
- **Referência premiada:** Superpower, 07.05.2026, "Retrato com luz construída (um disco de luz atrás do perfil)" (estudo `04-percepcao-e-lacunas.md`, B1) [V, no estudo citado].
- **Conformidade:** a autorização escrita de cada pessoa (Código Civil, art. 20); a norma do nicho no enquadramento; a luz construída é captação, e a foto recebida continua sem alteração (`08`, seção 5.1); a licença do fotógrafo (`08`, seção 7, item 6).
- **Custo e risco:** pequeno no kit; a diária do fotógrafo continua item a orçar (`08`, seção 7); depende de D8 e de LD4; medir a conferência das fotos recebidas contra a folha e a régua da imagem.
- **Decisão de:** o condutor (o modelo); os sócios, o orçamento da sessão
