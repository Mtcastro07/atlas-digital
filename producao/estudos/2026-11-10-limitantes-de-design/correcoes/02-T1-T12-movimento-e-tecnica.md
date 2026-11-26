---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "As correções propostas para os limitantes T1 a T12 de `../02-movimento-e-tecnica.md`, cada uma com o texto vigente do kit e o texto novo, para o PDF de antes e depois; nada foi aplicado ao kit, e as peças e ferramentas ficam nas lacunas…"
---

# As correções da frente 2, o movimento e a técnica: T1 a T12 (10.11.2026)

As correções propostas para os limitantes T1 a T12 de `../02-movimento-e-tecnica.md`, cada uma com o texto vigente do kit e o texto novo, para o PDF de antes e depois; nada foi aplicado ao kit, e as peças e ferramentas ficam nas lacunas L1 a L12, a que se remete pelo ID.

### T1 · A política de conteúdo bloqueia o WASM, os *workers* e os endereços `blob:` das técnicas aprovadas

- **Frente:** movimento e técnica · **Gravidade:** alta · **Natureza:** escolha do Atlas (a configuração da política); a privacidade que ela guarda é obrigação e fica inteira
- **Onde:** `esteira/13-tecnologia-e-estrutura.md`, seção 5 (uma seção 5.4 nova) e seção 3.8, regra 3; `base/next.config.ts` (a constante `politica`); `base/ferramentas/htaccess.modelo` (linha 38) e `base/ferramentas/gerar-htaccess.mjs`; `esteira/09-movimento.md`, seções 7 (condição 6) e 15.6 (item 1); `qualidade/02-regua.md`, bloco 5

#### Antes
`base/next.config.ts`: "const politica = [ "default-src 'self'", `script-src 'self' 'unsafe-inline'${desenvolvimento ? " 'unsafe-eval'" : ""}`, "style-src 'self' 'unsafe-inline'", "img-src 'self' data:", "font-src 'self'", `connect-src 'self'[...]`, [...] ]". `13`, seção 5: "`default-src 'self'` | Nada de fora carrega; um recurso externo novo é bloqueado e aparece no evento `securitypolicyviolation`, que a régua acusa". `qualidade/02-regua.md`, bloco 5: "Violação da política de conteúdo | — | — | Falha". Nenhuma diretiva `worker-src` nem `media-src`, e nenhum `'wasm-unsafe-eval'` no kit.
O primeiro site com Rive, dotLottie, modelo comprimido em Draco ou KTX2, textura embutida no `.glb` ou vídeo em fluxo adaptativo reprova na régua sem que o kit diga a causa nem o conserto, e a técnica que a seção 0 de `09` libera fica, na prática, fora.

#### Depois
**Em `13-tecnologia-e-estrutura.md`, a seção 5.4 nova, "Os blocos da política por técnica":**

> **Regra.** A política de referência (seção 5) não muda. O site que usa uma técnica da tabela abaixo liga **só o bloco dela**, com a razão no `decisoes.md`. Nenhum bloco acrescenta domínio: tudo continua `'self'` ou criado pela própria página (`blob:`). Nunca `'unsafe-eval'` no site publicado, nem `data:` em `script-src` ou `worker-src`.
>
> | Bloco | O que acrescenta | Quem pede | Por quê |
> |---|---|---|---|
> | `wasm` | `'wasm-unsafe-eval'` em `script-src` | Rive (`@rive-app/*`), dotLottie (`@lottiefiles/dotlottie-*`), o decodificador Draco, o transcodificador Basis (KTX2), o Meshopt | "If a page has a CSP header and `'wasm-unsafe-eval'` isn't specified in the `script-src` directive, WebAssembly is blocked from loading and executing on the page"; ele é "more specific than `'unsafe-eval'`", que libera também o `eval` do JavaScript (MDN, `script-src`) [V]. O próprio Rive recomenda o `'wasm-unsafe-eval'` em vez do `'unsafe-eval'` (Rive, FAQ do runtime web) [V] |
> | `worker` | `worker-src 'self' blob:` | O `DRACOLoader` e o `KTX2Loader` do three.js, o hls.js com o *worker* ligado | Sem `worker-src`, o navegador usa "the `child-src` directive, then the `script-src` directive, then finally [...] the `default-src`" (MDN, `worker-src`) [V], e o `script-src 'self'` recusa o *worker* de `blob:`. O `DRACOLoader` cria o *worker* assim: `URL.createObjectURL( new Blob( [ body ] ) )` e `new Worker( this.workerSourceURL )` (three.js r170) [V] |
> | `glb` | `blob:` em `img-src` e em `connect-src` | O `GLTFLoader` com a textura embutida no `.glb` | O carregador faz `sourceURI = URL.createObjectURL( blob )` e abre a imagem pelo `ImageBitmapLoader` (um `fetch`, regido por `connect-src`) ou, no Safari abaixo do 17 e no Firefox abaixo do 98, pelo `TextureLoader` (um `<img>`, regido por `img-src`) (three.js r170) [V]. O piso do kit (Safari 16.4) cai no segundo caso: os dois acréscimos são necessários |
> | `hls` | `media-src 'self' blob:` (e o bloco `worker`, se o *worker* do hls.js ficar ligado) | O vídeo longo em fluxo adaptativo pelo MediaSource (T10) | O vídeo do MediaSource toca de um endereço `blob:` [I]. O Safari toca o HLS nativo, sem `blob:` |
>
> **O piso de navegadores cobre os quatro blocos** (MDN, browser-compat-data) [V]: `'wasm-unsafe-eval'` no Chrome 97, no Firefox 102 e no Safari 16; `worker-src` no Chrome 59, no Firefox 58 e no Safari 15.5; `media-src` desde o Chrome 25, o Firefox 23 e o Safari 7. O piso é o Safari 16.4, o Chrome 111 e o Firefox 128 (seção 1).
>
> **O ativo vem do domínio, sempre** (o bloco não dispensa isso): `setWasmUrl("/rive/rive.wasm")` no Rive, na entrada de cada página com a animação, com a versão do arquivo igual à do pacote [V]; `setWasmUrl("/dotlottie/dotlottie-player.wasm")`, a função exportada por `@lottiefiles/dotlottie-react`, antes de qualquer componente renderizar [V]; `dracoLoader.setDecoderPath("/draco/")` e `ktx2Loader.setTranscoderPath("/basis/")`, com os arquivos copiados de `three/examples/jsm/libs/` [I: os nomes conferidos no protocolo de risco, na versão instalada]; no `@google/model-viewer`, os locais do Draco, do KTX2 e do Meshopt apontados para o domínio [NV]. O `lottie-web` não tem WASM: se o arquivo usa expressões e o reprodutor pedir `'unsafe-eval'`, o bloco não existe, e usa-se a versão sem expressões [NV].
>
> **Uma fonte só.** A política se monta numa função da base, `lib/politica.mjs` (`montarPolitica({ dominio, desenvolvimento, blocos })`), com os blocos do site numa constante `BLOCOS` no mesmo arquivo (por padrão, vazia). O `next.config.ts` e o `gerar-htaccess.mjs` a importam; o `htaccess.modelo` recebe a marca `__POLITICA__` no lugar da política escrita à mão. O aviso "mude as duas juntas" deixa de ser necessário.
>
> **A régua diz a causa.** A violação acusada no bloco 5 traz a diretiva e o bloco que falta ("o `script-src` recusou a compilação do WebAssembly: ligue o bloco `wasm`, `13`, seção 5.4"), pela `violatedDirective` e pela `blockedURI` do evento. A peça e os casos de autoconferência estão na lacuna L1.

Na `09`, seção 7, condição 6, e seção 15.6, item 1, acrescenta-se ao fim: "com o bloco da política de `13-tecnologia-e-estrutura.md`, seção 5.4". Na `13`, seção 3.8, regra 3, acrescenta-se: "O recurso do próprio domínio que a política recusa (o WASM, o *worker* de `blob:`, a textura do `.glb`) não é recurso externo: liga-se o bloco da seção 5.4."

- **Por que melhora:** tira da produção o dia perdido em que o primeiro site com Rive ou com modelo comprimido reprova sem pista, e torna real a liberdade da `09`, seção 0 (o 3D, o Rive, o Lottie e o vídeo em todo plano). Sobe a criatividade e o design no júri, porque a capa de interação, a de cena e a de vídeo (os tipos 4 a 6 de capa do estudo de percepção) passam a ser construíveis. Usa a peça-assinatura e o protótipo de risco (N5), onde o bloco se liga e se mede primeiro.
- **Referência premiada:** Vibrant Wellness, Site do Dia em 20.02.2026, https://www.awwwards.com/sites/vibrant-wellness: a navegação 3D em Three.js (o "gut zoomer"), o tipo de cena que pede o modelo comprimido e o decodificador servidos do próprio domínio [V no estudo citado: `../../2026-11-10-percepcao-premium/04-percepcao-e-lacunas.md`, B0.1; `esteira/nichos/nutricao.md`, seção 8]. O corpo em 3D continua vedado na nutrição (CFN 599/2018, art. 58); a técnica, não.
- **Conformidade:** nenhum pedido a outro domínio (`13`, seção 3.8, regra 2): os blocos só aceitam `'self'` e `blob:`, que a própria página cria. O `'wasm-unsafe-eval'` não libera o `eval` do JavaScript (MDN) [V]. O `frame-ancestors`, o `object-src 'none'` e o `form-action 'self'` ficam. A LGPD e o "zero terceiros" de `19`, seção 4.2, regra 9, ficam inteiros.
- **Custo e risco:** pequeno; a peça e a autoconferência dependem de L1, e o vídeo, de T10 e L7; mede-se a régua, bloco 5, sem violação no site com a técnica, no Chrome, no Safari e no Firefox do piso, e o comportamento de cada carregador na versão instalada, no protocolo de risco.
- **Decisão de:** o condutor

### T2 · A transição entre páginas não tem caminho para a saída nem para a assinatura

- **Frente:** movimento e técnica · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `esteira/13-tecnologia-e-estrutura.md`, seções 3.7 (regra 4) e 10.0 (a lista aprovada); `esteira/15-desempenho.md`, seções 2.4 e 5.15; `esteira/09-movimento.md`, seções 2, 8 e 15.4; `componentes/README.md`, seção 6; `qualidade/08-desempenho.md`, seção 11

#### Antes
`13`, seção 3.7, regra 4: "a troca de página é a **entrada por CSS**, no `template.tsx`: a página nova sobe e acende a partir do commit, e a que sai some de uma vez. [...] **Não** o `<ViewTransition>` do React na troca de página." `componentes/README.md`, seção 6: "**Barba, swup, Taxi, Highway** — feitos para várias páginas; conflitam com o roteamento do Next". `15`, seção 2.4: "≥ 95% dos quadros em dia; o p95 do intervalo em 1 batida (16,7 ms); o pior intervalo até 3 batidas (50 ms)".
A cortina na cor da marca, a página que vira e o objeto que viaja entre páginas, que a `09`, seção 13.2, dá a todo plano, não têm mecanismo no código, e a porta da navegação reprova a página densa pelo commit do roteador, e não pelo efeito.

#### Depois
**Em `13`, seção 3.7, a regra 4 passa a ter dois caminhos:**

> **4. Regra** (revista em <data>): a troca de página tem dois caminhos, e o roteiro de movimento do `identidade.md` diz qual o site usa.
> - **(a) A troca simples, por omissão:** a entrada por CSS da base, como hoje (o código abaixo).
> - **(b) A troca com a assinatura, declarada como cena** (a cortina na cor da marca, a ficha que vira, a página que dobra): pelo `next-transition-router`, que entra na lista aprovada (seção 10.0) depois da medida da lacuna L3. O pacote é MIT, para o App Router a partir do Next 14, com menos de 8 KB; no modo `auto`, "intercepts click events on internal links, except anchor links"; os ganchos `leave(next, from, to)` e `enter(next)` chamam `next()` quando a animação termina; o voltar e o avançar do navegador não disparam a transição, de propósito (README do pacote) [V]. As condições:
>   1. **A cortina é uma camada do layout,** fora da caixa do `template.tsx` (nada `position: fixed` dentro dela: `15`, seção 5.15), animada só em `transform` e `opacity`, pela Web Animations API, com os tokens de cena (L9).
>   2. **A saída cobre antes do commit:** o `leave` chama `next()` quando a cortina cobre a tela, e o `enter` a retira depois do commit, pelo `useTransitionState().isReady`. Enquanto cobre, a cortina fica **parada**: o commit acontece por baixo de um quadro que não muda.
>   3. **Nunca fazer esperar:** a saída até cobrir em até 300 ms na mesa e 250 ms no celular; o segundo clique durante a saída vale (a navegação nova substitui a anterior), o que a medida de L3 confere; a pré-busca do `<Link>` continua.
>   4. **Com movimento reduzido, a troca imediata** (o `leave` e o `enter` chamam `next()` na hora); pelo teclado, a troca imediata (o token de 0 ms, `09`, seção 2); o título da página nova é anunciado como hoje (`16`, seção 3.11, item 4).
>   5. **Um par que viaja** (a lista que vira o detalhe) entra só como momento único do site, por `document.startViewTransition` no mesmo documento, com o `view-transition-name` só nos dois elementos do par e o resto da página sem nome (o cabeçalho, sobretudo), medido à parte na régua dos quadros; nunca num ancestral de vidro (regra 5).

**Na `09`, seção 15.4,** o texto passa a remeter à regra 4(b) e à L3. **No `componentes/README.md`, seção 6,** a linha do Barba fica, com o acréscimo: "no App Router, a saída coreografada vem do `next-transition-router` (`13`, seção 3.7, regra 4b)".

**A porta da navegação, a decidir pelos sócios** (`15`, seção 2.4, um parágrafo novo):
- **Opção 1, recomendada:** a navegação com a cortina se mede como está, sem regra especial, depois da prova de L3. Com a cortina parada sobre a tela durante o commit, as batidas desse intervalo não têm nada a mudar na tela e, pela conta da régua, são ociosas, e não perdidas [I: a confirmar no rastro, porque o commit troca o DOM por baixo da camada].
- **Opção 2, se a 1 não se confirmar:** na navegação, aceitar até **4 batidas** só no intervalo do commit, com o p95 mantido em 1 batida e o em dia em 95%, por decisão escrita, como a `15`, seção 5.18, já admite para o limiar ("O limiar se aceita por decisão escrita, nunca em silêncio").

- **Por que melhora:** dá ao site a passagem de página com a assinatura (a "assinatura que atravessa a página" de `19`, seção 4.2, regra 5), um dos sinais que os premiados de negócio físico repetem, sem voltar à View Transition do React que reprovou. Sobe o design e a criatividade; a usabilidade fica protegida pela regra de não fazer esperar. Usa a interface desenhada para a marca, o momento de cada página e os tokens de cena (L9).
- **Referência premiada:** Tengile Malamala, Site do Dia em 03.10.2026: o oliva é a cortina entre páginas [V no estudo citado: `esteira/19-o-padrao-atlas.md`, seção 4.1; o endereço, NV].
- **Conformidade:** com movimento reduzido, a troca imediata (o 2.3.3, adotado; NBR 17225, 5.15.2); nada pisca (a opacidade da cortina nunca a zero em menos de 600 ms, `09`, seção 14); o foco e o anúncio da página nova como hoje (WCAG 2.4.3; `16`, seção 3.11); a página inteira existe sem script (o pacote "keeps working when JavaScript is disabled", README) [V].
- **Custo e risco:** médio; depende de L3 (a receita e a medida) e de L9 (os tokens de cena); mede-se a régua dos quadros, navegação, no celular 4× e na mesa, em duas sessões e em A/B intercalado contra a entrada por CSS, e a gravação quadro a quadro da troca pelo menu.
- **Decisão de:** o condutor (a receita e a entrada do pacote na lista); os sócios (a leitura da porta da navegação)

### T3 · A ata em vigor nos contratos veda a inércia em todo plano e põe a técnica por plano

- **Frente:** movimento e técnica · **Gravidade:** alta · **Natureza:** escolha do Atlas (decisão societária e cláusula de contrato)
- **Onde:** `esteira/13-tecnologia-e-estrutura.md`, seção 9.1 (o quadro "DEPENDE DOS SÓCIOS"); `esteira/09-movimento.md`, seções 4, 5 (item 8) e 15.3; `esteira/03-planos.md`, seção 2; `esteira/19-o-padrao-atlas.md`, seções 4.2 e 9; um modelo novo em `esteira/modelos/aditivo-de-tecnica.md`

#### Antes
`09`, seção 5, item 8: "**DEPENDE DOS SÓCIOS.** A ata v3.0, V, diz: "Rolagem com inércia | Descartada em definitivo" (DECIDIDO [...]). A regra acima é a da esteira desde 08.11.2026, por decisão do condutor [...] **Até a revisão da ata pelos três sócios, vale o texto da ata nos contratos em curso.**" `03-planos.md`, seção 2: "A ata v3.0, IV.2.1, diz, na linha "Movimento": "Revelação e transições" (Essencial), "Galeria, vidro e navegação viva" (Profissional), "Camada completa" (Completo)."
O mesmo quadro aparece em cinco documentos, sem data para a revisão; nos contratos em curso, este inclusive, a direção não sabe se pode desenhar a inércia, e no Essencial a letra da ata tira o 3D e a cena presa que a esteira libera.

#### Depois
A esteira não revoga a ata; a correção dá à decisão um caminho com prazo e, até ela, uma regra que a direção consegue seguir.

**1. A pauta, com data.** Na `13`, seção 9.1, o quadro passa a dizer: "Vai à reunião dos três sócios de <data, no máximo 30 dias depois da aprovação desta correção>, com o texto abaixo. Até lá, vale a tabela 'O que vale em cada contrato'." O quadro das outras quatro seções (`09`, seções 4, 5 e 15.3; `03-planos.md`, seção 2; `19`, seções 4.2 e 9) vira uma remissão de uma linha a ela: um lugar só para a divergência.

**2. O texto proposto para a ata** (a substituir as duas linhas):
> - **V, a tecnologia:** "Rolagem com inércia | Opção da direção de arte, nas condições da esteira (`09-movimento.md`, seção 15.3), sempre desligada com movimento reduzido e sujeita ao teste do teclado, da âncora e da busca na página."
> - **IV.2.1, a linha "Movimento":** "O toque Atlas e qualquer técnica de movimento da lista aprovada, em todo plano. O plano define a quantidade: até duas cenas com movimento sob medida na página inicial (Essencial), até quatro (Profissional), sem limite e com a peça-assinatura sob medida (Completo)."

**3. A tabela "O que vale em cada contrato"** (na `13`, seção 9.1):
> | O contrato | A inércia | A técnica por plano |
> |---|---|---|
> | Assinado antes da revisão da ata | Fora, salvo aditivo | A letra da IV.2.1: no Essencial, "revelação e transições"; no Profissional, "galeria, vidro e navegação viva"; no Completo, "camada completa", que já alcança o 3D, a rolagem ligada e a cena presa |
> | Com o aditivo de técnica assinado | Como na esteira | Como na esteira (`09`, seção 4) |
> | Assinado depois da revisão | O texto novo da ata | O texto novo da ata |

**4. O modelo `esteira/modelos/aditivo-de-tecnica.md`:** uma página, redigida por Matheus Azevedo Abreu, em que o cliente aceita a técnica que a direção desenhou (a inércia; no Essencial e no Profissional, o 3D, a rolagem ligada ou a cena presa), sem mudança de preço nem de prazo, com a declaração de que a versão reduzida e a pausa ficam. Entra na N3, quando a rota escolhida usa a técnica, e é condição para a N5.

- **Por que melhora:** tira a ambiguidade que, pelo próprio diagnóstico do kit, faz o agente cortar o gesto ousado na dúvida (`19`, seção 2, item 3), e dá prazo à pendência que alcança todo contrato vigente. A inércia é a técnica de 14 dos 18 Sites do Dia lidos (`09`, seção 0); a técnica por plano sai dos contratos novos sem que o cliente perca o que compra (a quantidade, `19`, seção 9). Sobe o design e a criatividade.
- **Referência premiada:** — (a contagem dos Sites do Dia com o Lenis está no kit, `09`, seção 0, e não depende de um site).
- **Conformidade:** a condição de acessibilidade da inércia (`respectReducedMotion: true`, o teste do teclado e da barra, `09`, seção 15.3) fica em qualquer texto; o aditivo não toca a LGPD nem a norma do conselho. A ata e o contrato só se leem até a decisão (`esteira/00-principios.md`, princípio 13).
- **Custo e risco:** pequeno no kit, e uma reunião; o aditivo depende do jurídico; mede-se depois a ausência do quadro "DEPENDE DOS SÓCIOS" em quatro dos cinco lugares e o número de contratos com aditivo.
- **Decisão de:** os sócios (a ata); Matheus Azevedo Abreu (o aditivo)

### T4 · A régua dos quadros é cega à GPU e ao pé da tela, e o aparelho real não tem ferramenta

- **Frente:** movimento e técnica · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `qualidade/regua/quadros.mjs` (o `CRITERIO`, a conta dos quadros, o relatório e o autoteste); `qualidade/02-regua.md`, seção 12 ("O que ela não vê"); `qualidade/08-desempenho.md`, seções 8 e 11 (itens 7 e 8); `esteira/15-desempenho.md`, seção 2.4; `01-roteiro-da-sessao.md`, etapa 4, N5, item 2

#### Antes
`qualidade/02-regua.md`, seção 12: "O estrangulamento do DevTools freia só a linha principal: a rasterização, a GPU e o compositor rodam na velocidade da máquina. O que pesa na GPU de um celular [...] aparece aqui menor do que é, e o Safari não se mede. [...] E, no celular, o que muda só nos ~84 px do pé da tela não se apresenta no Chrome sem janela e conta como quadro parcial". `quadros.mjs`: "const CRITERIO = { porta: { emDia: 0.95, p95: 1, pior: 3 }, aviso: { emDia: 0.9, p95: 2, pior: 6 } };".
A régua reprova a barra fixa no pé por defeito do instrumento, que se separa à mão, e deixa passar o shader de tela cheia que trava o celular; o aparelho real é uma lista à mão, e "até 28.10.2026, nenhum site do Atlas passou a régua dos quadros num aparelho real".

#### Depois
**Em `quadros.mjs` e na `02-regua.md`, seção 12, quatro mudanças:**

1. **O pé da tela, separado pela régua.** No perfil de celular, o quadro parcial cujo rastro traz `Swap skipped.` (categoria `viz`) conta numa classe própria, `pe`, e sai do em dia e do p95; o pior se calcula das duas formas, e a forma com eles fica como aviso. O relatório diz "parciais do pé: N de M". Um caso sintético no `--autoteste` (uma sequência com os quadros `pe` que aprova sem eles e reprova com eles). O critério à mão de `08-desempenho.md`, seção 11, item 8 (a cópia de controle), fica para confirmar a classe quando ela passar de 5% das batidas.
2. **A GPU, relatada.** A régua grava as categorias `gpu` e `viz` em toda medida (hoje, só em `extras.categorias`) e relata, por célula, o tempo de GPU por quadro (a soma dos eventos da categoria `gpu` dentro de cada intervalo; o nome dos eventos conferido no rastro na primeira implementação) [I], com o p95 em milissegundos. **Aviso** quando o p95 passa de 8 ms na mesa (metade do quadro) [I: ponto de partida, a calibrar em L12]. A régua grava também o desenhador do WebGL (`WEBGL_debug_renderer_info`): se for o SwiftShader, a célula com canvas sai marcada "medida em desenho por software", e o número não vale como prova [I].
3. **O aparelho real, com ferramenta** (a peça é a L4): o mesmo `quadros.mjs`, ligado a um Android intermediário pela depuração remota, sem estrangulamento, com o modelo e o ano do aparelho no relatório. **É porta,** com o critério de aviso de hoje (≥ 90%, 2 batidas, 6 batidas), para toda cena com shader de tela cheia, pós-processamento, `backdrop-filter`, máscara grande ou vídeo, no protocolo de risco (`01-roteiro-da-sessao.md`, etapa 4, N5, item 2) e antes de publicar (`08-desempenho.md`, seção 8); o critério de porta de hoje (95%, 1, 3) fica como meta registrada. No iPhone, a lista de conferência de `08-desempenho.md`, seção 8, continua à mão, com a gravação de tela.
4. **A origem dos 95%.** A `02-regua.md`, seção 12, troca "proposta do diagnóstico de 22.10.2026, sem fonte [NV]" por "a calibrar com as técnicas da lista aprovada (L12); até lá, o número de 22.10.2026, sem fonte".

Na `08-desempenho.md`, seção 11, o item 7 passa a dizer "vai ao aparelho real, pela ferramenta de L4", e o item 8, "a régua separa sozinha a classe `pe` (seção 12 de `02-regua.md`); o controle à mão confirma quando ela passa de 5%".

- **Por que melhora:** a técnica que mais marca um premiado (o shader, o pós-processamento, a refração) deixa de passar no laboratório e travar no Android de quem visita, e a barra de ação no pé do celular deixa de reprovar por defeito do Chrome. Tira horas de separação à mão por rodada. Protege a usabilidade (30 da nota) e dá segurança para pôr a peça-assinatura e o fundo vivo no celular (`09`, seção 11: "mais leve no gesto, nunca mais pobre").
- **Referência premiada:** —
- **Conformidade:** nada muda na barreira do travamento (`15`, seção 2.1), que continua a porta do extremo; o movimento reduzido e a pausa não dependem desta régua. Nenhum dado de visitante é medido: a régua roda no aparelho do Atlas.
- **Custo e risco:** médio; depende de L4 (o aparelho real) e de L12 (a calibração); mede-se o autoteste novo, a classe `pe` contra a cópia de controle em três páginas, e o p95 de GPU numa página com shader de tela cheia contra a mesma sem ele.
- **Decisão de:** o condutor

### T5 · A regra de implementação mais antiga proíbe o que a lista aprovada traz

- **Frente:** movimento e técnica · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `esteira/15-desempenho.md`, seção 5.7; `esteira/09-movimento.md`, seção 5, item 1; `esteira/13-tecnologia-e-estrutura.md`, seção 3.9, regra 1; `esteira/09-movimento.md`, seção 10 (a primeira linha da tabela)

#### Antes
`15`, seção 5.7: "**Regra:** movimento é CSS ou Web Animations API, em `transform` e `opacity`. Nada de `requestAnimationFrame` que escreva estilo ou variável de CSS a cada quadro, salvo o ajuste medido de uma peça interativa (a inclinação: uma escrita por quadro, só com ponteiro fino)." `09`, seção 5, item 1: "`filter`, `clip-path`, `mask` e a variável registrada com `@property` entram quando a régua dos quadros aprova no aparelho médio".
O MorphSVG, o Lottie em SVG, o canvas 2D, o traço que se desenha, a fonte variável animada e a luz que segue o ponteiro ficam vedados pela letra de uma seção e permitidos por outra, e o agente que lê a mais restritiva corta a técnica.

#### Depois
**A `15`, seção 5.7, passa a se chamar "O que reprova é o quadro perdido, e não a propriedade", com este texto:**

> - **Regra:** o movimento parte do compositor (`transform`, `opacity`, `translate`, `rotate`, `scale`), pelo CSS ou pela Web Animations API. O resto entra **pela medida**, e não por uma lista: o script que escreve a cada quadro (o GSAP, o Motion, o laço do three.js, o canvas 2D, o Lottie, o MorphSVG, a luz que segue o ponteiro) é permitido quando a régua dos quadros aprova, no celular 4× e na mesa, e, se a cena pesa na GPU, no aparelho real (T4).
> - **O que continua vedado:** escrever a cada quadro uma propriedade que refaça o **leiaute** da página (largura, altura, margem, `top`, a posição de um elemento no fluxo), e trocar a cada quadro uma classe ou um atributo que o CSS da página inteira lê (o caso da lente de `/para-quem`, abaixo).
> - **As propriedades que repintam,** cada uma com o cuidado: `stroke-dashoffset` (o traço que se desenha) e o `d` do SVG (o MorphSVG) só dentro de um SVG com tamanho fixo e isolado (`contain: strict` no invólucro); `font-variation-settings` só num título curto, com a variável registrada (`@property`, `inherits: false`); `background-position` e o degradê, só numa camada própria; o canvas 2D, com a resolução limitada a 2× e parado fora da tela e na pausa (`09`, seção 5, itens 4 e 5).
> - **Como fazer, quando uma variável de CSS precisa animar:** como hoje, `@property` e `inherits: false`.
> - **Os casos reais** (a onda de 03.10, com 716 ms de linha principal; a lente de 22.10) ficam como lição: mostram o que a medida pega, e não uma propriedade proibida.
> - **Como conferir:** a régua dos quadros no gesto que a peça anima, e o rastro com CPU 20× durante a entrada da capa (o LCP não pode atrasar: `09`, seção 5, item 11).

**Na `09`, seção 5, item 1,** a frase da lista fechada passa a: "O resto (`filter`, `clip-path`, `mask`, a variável registrada, `stroke-dashoffset`, o `d` do SVG, `font-variation-settings`, `background-position` e o canvas 2D) entra quando a régua dos quadros aprova, com a medida no `decisoes.md` (`15-desempenho.md`, seção 5.7)." **Na `13`, seção 3.9, regra 1,** acrescenta-se a mesma remissão. **Na `09`, seção 10,** a regra da primeira linha passa a "Nenhum script refaz o leiaute a cada quadro; o que repinta se mede (`15`, seção 5.7)".

- **Por que melhora:** acaba com a contradição que tira do site o traço que se desenha (a técnica que o estudo recomenda para as curvas de nível e a planta, `03-fundos.md`, ficha 4.13), o MorphSVG que a lista aprovada já traz, a fonte variável que respira no título e a luz que segue o ponteiro. Leva à `15` a correção que a `09` fez em 08.11.2026 ("o veto proibia o que a medida aprovaria"). Sobe a criatividade e o design; usa os efeitos da identidade (`09`, seção 12) e a peça-assinatura.
- **Referência premiada:** —
- **Conformidade:** o movimento reduzido de cada técnica (`09`, seção 5, item 3), a pausa do que se move sozinho (WCAG 2.2.2) e o limite de piscadas (2.3.1) ficam; a régua dos quadros e a barreira do travamento continuam reprovando o custo real.
- **Custo e risco:** pequeno (texto); depende de T4 para a cena que pesa na GPU; mede-se a ausência da contradição (as três seções dizem o mesmo) e, no primeiro site com o traço ou o MorphSVG, a régua dos quadros no gesto.
- **Decisão de:** o condutor

### T6 · Do Motion, só a versão mínima: sem arraste, sem `layout` e sem mola ligada ao gesto

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `esteira/15-desempenho.md`, seção 5.5; `esteira/13-tecnologia-e-estrutura.md`, seção 1 (a linha "Movimento") e seção 3.9, regra 5; `esteira/09-movimento.md`, seção 16 (o gesto 1:1 e o `layoutId`)

#### Antes
`15`, seção 5.5: "**Regra:** do Motion, só `motion/mini` e `motion/react-mini`. [...] **Objetivo:** a versão híbrida do Motion, que anima números, custaria 23 KB a mais só para a contagem". `13`, seção 1: "**Motion**: `motion/react-mini` (o `useAnimate`) e, do pacote principal, só o `stagger`".
O arraste com elástico da folha e da galeria, o indicador de aba que corre, a lista que vira o detalhe e a mola ligada ao ponteiro, que a `09`, seção 16, pede, não existem na versão mínima, e a regra ficou do tempo em que havia teto de script.

#### Depois
**A `15`, seção 5.5, passa a "A menor versão que faz o gesto":**

> - **Regra:**
>   - **A interface comum** (a entrada, a confirmação, a sequência curta): `motion/react-mini`, o `useAnimate` de 3,3 kB, que "exclusively uses WAAPI" (Motion, "Reduce bundle size") [V].
>   - **O gesto e o leiaute** (o arraste com elástico, a soltura que herda a velocidade, o `layout`, o `layoutId`, a mola ligada ao ponteiro): o componente `m` dentro de `LazyMotion`, "just over 5kb for the initial render", com os recursos carregados depois da primeira renderização, por `features={() => import("./recursos-do-gesto").then((r) => r.default)}` [V]. O arquivo de recursos exporta `domMax` (+38 kB: "pan and drag gestures and layout animations") quando há arraste ou leiaute; `domAnimation` (+24 kB: animações, variantes, saída, toque, hover e foco, sem arraste nem leiaute) quando basta [V]. `LazyMotion` com `strict`, para que um `motion.div` inteiro não entre por engano.
>   - **Só na ilha do gesto,** carregada no primeiro sinal de intenção (`13`, seção 3.1, regra 2), com `MotionConfig reducedMotion="user"`.
>   - **Contagem de números:** `lib/contar.ts`, como hoje (a versão híbrida só para contar não se justifica).
>   - **Classes no navegador:** sem `cn`, como hoje.
> - **Objetivo:** nos sites de marca não há teto de script (`15`, seção 2.1); o que conta é que o peso chegue depois da primeira tela e só na página que tem o gesto. A regra antiga vinha do tempo dos 180 KB.
> - **Como conferir:** a régua (script inicial) sem o `domMax` na carga da página; a régua dos quadros no gesto `figura` da ilha.

**Na `13`, seção 1, a linha "Movimento"** passa a citar as duas camadas ("`motion/react-mini` na interface; `m` com `LazyMotion` e `domMax` sob demanda no gesto, `15`, seção 5.5").

Alternativa: o utilitário de arraste próprio da base (L11), sem o Motion, para o site que não quer a dependência.

- **Por que melhora:** dá ao celular o gesto 1:1 com o elástico, "o que separa o celular 'premium' do 'site'" (estudo de percepção, recomendação 12), sem custo na primeira tela. Sobe a usabilidade e o design; usa os tokens de movimento (`lib/movimento.ts`: as molas de retorno e de soltura) e a interface desenhada para a marca (a folha, a galeria, a régua do painel).
- **Referência premiada:** —
- **Conformidade:** com movimento reduzido, o arraste fica (é da pessoa) e o arremesso e o quique somem (`09`, seção 16, item 5); o arraste sempre tem o caminho pelo teclado e pelos botões (WCAG 2.5.7, "Dragging Movements", nível AA, na NBR 17225).
- **Custo e risco:** pequeno; depende de L11 só na alternativa; mede-se o script inicial da página sem o gesto (igual ao de hoje) e a régua dos quadros no gesto, no celular 4×.
- **Decisão de:** o condutor

### T7 · A galeria: só o deslizar nativo, sem arraste próprio nem laço, e só no Profissional e no Completo

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `esteira/14-funcionalidades/03-galeria.md`, seções 5, 6 e 9 (e o título, "[P][C]"); `esteira/09-movimento.md`, seções 4 e 16; `esteira/03-planos.md`, seção 3.6; `esteira/19-o-padrao-atlas.md`, seção 9

#### Antes
`03-galeria.md`, seção 9: "Fila infinita (a primeira peça depois da última) | Quem chega ao fim não sabe que voltou ao começo" e "Rolagem com inércia própria dentro da galeria | O trilho rola pela mão de quem desliza, com o `scroll-snap` nativo; a inércia da página, quando houver, leva `data-lenis-prevent` no trilho". `09`, seção 4: "A galeria de deslizar | — | ✓ | ✓".
O carrossel arrastável com elástico, a imagem que reage à velocidade e o anel em laço, assinaturas comuns entre os premiados, ficam fora, e a própria `09`, seção 16, dá a galeria como caso do gesto 1:1.

#### Depois
**Na `03-galeria.md`, seção 9, as duas linhas passam a:**

> | Proibido | Por quê |
> |---|---|
> | Fila infinita **sem aviso** | Quem chega ao fim não sabe que voltou ao começo. **O laço entra quando o fim é anunciado:** o contador diz "7 de 7 · a seguir, a primeira", e o leitor de tela recebe o mesmo texto |
> | O arraste que interpola enquanto o dedo segura, ou a soltura que ignora a velocidade | O gesto é 1:1 e herda a velocidade (`09`, seção 16). **O arraste próprio entra** como camada sobre o trilho nativo: sem script, o `scroll-snap`; com script e ponteiro fino, o arraste pelo mouse com o elástico nos limites e a soltura pela velocidade (o Motion com `domMax`, T6, ou o utilitário de L11); no toque, a rolagem nativa do trilho, que já é 1:1 e já tem inércia, com o elástico só nas pontas |

**Uma seção 5.1 nova, "A imagem que responde ao gesto":** a distorção ou o deslocamento pela velocidade do arraste (em CSS ou em WebGL), só em imagem **sem pessoa** (T17; `17`, seção 3.6), parada com movimento reduzido.

**O plano.** O título passa a "A galeria [todos]", e a `09`, seção 4, a `03-planos.md`, seção 3.6, e a `19`, seção 9, tiram a linha "A galeria de deslizar": o plano conta as páginas e as cenas, e a galeria é técnica de composição (`07-composicao.md`, seção 8).

- **Por que melhora:** a galeria arrastável, com a resposta à velocidade, é um dos momentos de mão mais lembrados nos premiados e o equivalente do celular à grade de peças da mesa (`09`, seção 11). O trilho nativo continua por baixo, e a página funciona sem script. Sobe a usabilidade, o design e a criatividade; usa o gesto 1:1, a peça-assinatura e o menos é mais (um laço anunciado, e não um carrossel que anda).
- **Referência premiada:** —
- **Conformidade:** nenhum avanço automático (a heurística da NN/g e a pausa do WCAG 2.2.2 ficam); as setas e o teclado de `03-galeria.md`, seções 5 e 6, continuam obrigatórios (WCAG 2.1.1 e 2.5.7); o rosto real nunca se deforma (`17`, seção 3.6).
- **Custo e risco:** médio; depende de T6 ou de L11; mede-se a régua dos quadros, gesto `figura`, com o seletor da galeria em `prepararFigura` (`02-regua.md`, seção 12, ponto 3), e o roteiro de teclado da galeria.
- **Decisão de:** o condutor (o arraste e o laço); os sócios (a galeria em todo plano, porque a ata v3.0, IV.2.1, a põe no Profissional)

### T8 · O cursor próprio é classificado como "slop" no catálogo

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `esteira/09-movimento.md`, seção 13.1 (um parágrafo novo, "O cursor"); `componentes/README.md`, seção 6 (as linhas do `mouse-follower`, do TargetCursor, do CursorX e do Blobity)

#### Antes
`componentes/README.md`, seção 6: "**`border-beam`, digitação (`typed.js`, `typewriter-effect`) e cursores próprios (`mouse-follower`, que ainda exige GSAP)** — slop"; "**attract-button, Magnet, TargetCursor, BlobCursor** — botão que anda e cursor substituto (slop)"; "**CursorX e Cuberto mouse-follower** — cursor que substitui o do sistema (slop)". `09`, seção 13.1: "o rótulo que acompanha o ponteiro ("Ver o prato"), sem esconder o cursor do sistema".
O cursor da marca (o disco que cresce sobre o vínculo, o rótulo "Arraste" sobre a galeria, a lente sobre a foto) fica sem regra que o permita, e a razão real de cautela, a acessibilidade, não está escrita.

#### Depois
**Na `09`, seção 13.1, o parágrafo novo "O cursor":**

> **Dois casos, com regras diferentes.**
> - **O cursor acompanhante** (a peça segue o ponteiro com a mola, e o cursor do sistema continua à vista): entra pela direção, como resposta da marca. Só em `@media (hover: hover) and (pointer: fine)` e sem movimento reduzido; `aria-hidden="true"` e `pointer-events: none`; só `transform`, com a mola do sistema (`lib/movimento.ts`, `mola.media`), e a posição medida sem o próprio deslocamento (`09`, seção 10); some quando o ponteiro sai da janela ou para sobre um campo de texto; muda de forma pelo papel do que está embaixo (seção 13.1), nunca em toda a página do mesmo jeito.
> - **O cursor substituto** (o do sistema some, `cursor: none`): só dentro do palco de uma figura (a galeria de arraste, a cena 3D, o mapa), onde ele diz o gesto ("Arraste", "Gire"). O cursor do sistema volta fora do palco e sobre todo controle dentro dele; o substituto tem pelo menos 24 × 24 px e contraste de 3:1 com o fundo (WCAG 1.4.11); com `forced-colors: active`, o substituto some e o do sistema volta.
> - **Por quê:** o cursor do sistema respeita o tamanho e a cor que a pessoa ajustou no sistema operacional [I]; por isso ele nunca some fora de um palco.

**No `componentes/README.md`, seção 6,** as quatro linhas trocam "— slop" por "— sinal a justificar: o acompanhante entra pela direção, traduzido para a matéria da marca, e o substituto só no palco de uma figura (`../esteira/09-movimento.md`, seção 13.1)". O Blobity e o Cursify continuam vetados pela licença.

- **Por que melhora:** o cursor da marca é um detalhe de estúdio que o júri lê como acabamento quando sai da matéria da marca, e como truque quando vem de catálogo; a regra passa a separar um do outro, como o kit já faz com as outras marcas ("cada uma é sinal a justificar, e não veto", `componentes/README.md`, seção 5). Sobe o design e a criatividade; usa os efeitos da identidade, a resposta por papel e a ficha da troca.
- **Referência premiada:** — (o estudo não contou o cursor nos premiados; a prevalência é inferência de `../02-movimento-e-tecnica.md`, T8).
- **Conformidade:** o cursor do sistema fica fora do palco e em toda situação de cor forçada; nenhum critério do WCAG 2.2 AA veda o cursor próprio, e o contraste de 1.4.11 se cumpre; com movimento reduzido, nada segue o ponteiro; no toque, o equivalente da `09`, seção 11.
- **Custo e risco:** pequeno; não depende de outro item; mede-se, no primeiro site, a régua dos quadros com o ponteiro solto (gesto `figura`) e o roteiro do teclado e das cores forçadas.
- **Decisão de:** o condutor

### T9 · Nada gravado no aparelho, nem a preferência que a própria pessoa escolheu

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas (a leitura da LGPD e do guia da ANPD, a confirmar com o jurídico)
- **Onde:** `esteira/13-tecnologia-e-estrutura.md`, seção 3.8, regra 1; `esteira/17-conformidade-e-normas.md`, seção 6; `esteira/14-funcionalidades/01-base-de-todo-site.md`, seção 15; `esteira/09-movimento.md`, seção 15.3, item 7; `qualidade/05-ponta-a-ponta.md` (a conferência do fim de cada fluxo); `esteira/modelos/aviso-de-privacidade.md`

#### Antes
`13`, seção 3.8, regra 1: "nada gravado no aparelho: nenhum cookie, `localStorage`, `sessionStorage` nem IndexedDB no site público." `01-base-de-todo-site.md`, seção 15: "**A escolha não é gravada:** nada no aparelho; vale para a visita." `qualidade/02-regua.md`, bloco 5: "Cookie, `localStorage` ou `sessionStorage` | 0 | 0 | Falha".
A pessoa que pediu menos movimento ou o som desligado pelo controle do site pede de novo a cada visita, e o site não lembra o tema que ela escolheu.

#### Depois
**Na `13`, seção 3.8, regra 1, uma segunda exceção, e o mesmo texto na `17`, seção 6:**

> - **A preferência pedida pela pessoa** (desde <data>): a escolha do movimento, do som e do tema pode ser lembrada **só quando a pessoa pede**, por um controle próprio, "Lembrar neste aparelho", separado do controle que muda a preferência e desmarcado por padrão. As condições:
>   1. só `localStorage` (nunca cookie, que iria ao servidor a cada pedido);
>   2. as chaves de uma lista fechada, com o prefixo `atlas-pref:`: `atlas-pref:movimento` (`reduzido`), `atlas-pref:som` (`ligado`), `atlas-pref:tema` (`claro`, `escuro`); nenhum identificador, data, contador nem valor livre;
>   3. nada sai do aparelho: o script lê a chave no `<head>`, antes da pintura, e põe a classe na `<html>`, como o `.ja-aberto` (`09`, seção 5, item 6);
>   4. "Esquecer neste aparelho" no mesmo lugar, que apaga as chaves;
>   5. declarada no aviso de privacidade, com o que se guarda, onde e como apagar.
> - **O "zero cookie" continua verdadeiro;** o argumento de venda passa a "nenhum cookie, nenhum rastreador, e nada guardado no seu aparelho sem o seu pedido".

**Na verificação:** a régua (bloco 5) continua lendo zero depois da carga e da rolagem, sem clique, e não muda. O teste de ponta a ponta (`qualidade/05-ponta-a-ponta.md`) ganha um caso: depois do fluxo sem "Lembrar", zero chaves; depois de "Lembrar", só as chaves da lista; qualquer outra chave reprova. A `01-base-de-todo-site.md`, seção 15, e a `09`, seção 15.3, item 7, trocam "A escolha não é gravada" por "A escolha vale para a visita, salvo o 'Lembrar neste aparelho' (`13`, seção 3.8)".

Alternativa: manter o zero e acrescentar ao controle do site uma linha que ensina a ligar a preferência do sistema ("Para valer sempre, ligue 'Reduzir movimento' no seu aparelho"), que o `prefers-reduced-motion` já respeita em toda visita, sem guardar nada.

- **Por que melhora:** a preferência de acessibilidade pedida uma vez vale nas visitas seguintes, como a pessoa espera, e o tema e o som escolhidos deixam de se perder na recarga, sem cookie e sem banner. Sobe a usabilidade; usa a interface desenhada para a marca (o controle no cabeçalho) e o mapa de pico e fim (a volta ao site começa como a pessoa deixou).
- **Referência premiada:** —
- **Conformidade:** a chave sem identificador, que não sai do aparelho, não parece dado pessoal (LGPD, art. 5º, I) [I]; mas o guia da ANPD sobre cookies trata os de funcionalidade, que lembram preferências, como "não necessários", com o consentimento como base mais adequada, pela leitura dos comentaristas [NV: o texto do guia não foi aberto nesta pesquisa]. Por isso a gravação só depois do clique em "Lembrar", desmarcado por padrão, que é o ato de consentimento, e o "Esquecer" ao lado. Nada muda no cookie de sessão do painel, que continua a única outra exceção (`17`, seção 5.5).
- **Custo e risco:** pequeno; não depende de outro item; mede-se a régua (bloco 5) sem mudança e o caso novo de ponta a ponta; o risco é jurídico e de mensagem comercial, e por isso a decisão é de dois.
- **Decisão de:** Matheus Azevedo Abreu (jurídico, a leitura da LGPD e do guia da ANPD); os sócios (a mudança do argumento "zero cookie, nada no aparelho")

### T10 · O vídeo sempre curto, mudo e em laço, sem fluxo adaptativo nem ferramenta de preparo

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** obrigação (WCAG 1.4.2, 2.2.2, 1.2.2 e 1.2.5, na NBR 17225): contorna-se, não se afrouxa; o "sempre curto" e o "sem som" são escolha do Atlas
- **Onde:** `esteira/08-imagem-e-fotografia.md`, seção 9 (dividida em 9.1 a 9.3); `esteira/16-acessibilidade.md`, seção 3.7, item 4; `esteira/09-movimento.md`, seções 15.6 (item 4) e 15.7; `esteira/13-tecnologia-e-estrutura.md`, seção 10.0 (o ffmpeg para o site)

#### Antes
`08-imagem-e-fotografia.md`, seção 9: "Sempre **curto, sem som, com pausa e com pôster**." e "**Arquivo curto** (poucos segundos em laço), em MP4 H.264 e, se houver ganho, WebM. O pôster é a imagem principal, com prioridade." `13`, seção 10.0: "o ffmpeg do Playwright, para os vídeos das capturas".
O filme da marca com o som que a pessoa liga, o vídeo de capa em alta resolução no celular e o vídeo ligado à rolagem não têm regra nem preparo, e o vídeo longo chega como um arquivo inteiro.

#### Depois
**A `08`, seção 9, em três subseções:**

> **9.1 · O vídeo de ambiente** (a luz de janela, o trabalho em andamento): como hoje: curto, mudo (`muted`, sem faixa de áudio no arquivo), em laço, com a pausa, o pôster, parado fora da tela e com movimento reduzido.
>
> **9.2 · O vídeo de conteúdo** (o filme da marca, a apresentação de quem atende): **com os controles** (`controls` nativos ou próprios com os mesmos papéis), **sem tocar sozinho**, com o som **só pela pessoa** (WCAG 1.4.2); a **legenda** em WebVTT (`<track kind="captions" srclang="pt-BR" default>`) em todo trecho com fala (1.2.2); o que só se vê e não se diz ganha a **audiodescrição** ou um roteiro em que a fala diga o que importa (1.2.5, AA); a **transcrição** em HTML ao lado. A duração é a do roteiro. Acima de ~30 s ou de ~10 MB por versão [I], o **fluxo adaptativo (HLS) do próprio domínio**: o Safari o toca nativo; nos outros, a biblioteca do MediaSource (o hls.js, a pedir pela regra da `13`, seção 9) e o bloco `hls` da política (T1).
>
> **9.3 · O vídeo ligado à rolagem:** a versão própria, mudo, com **quadro-chave a cada quadro ou a cada poucos quadros** e sem quadros B, para que o `currentTime` ande sem travar [I]; com movimento reduzido, o pôster; medido pela régua dos quadros na rolagem; a alternativa, a sequência de imagens num canvas (T5).
>
> **O preparo** (a ferramenta é a L7): o ffmpeg passa à lista de programas do site (`13`, seção 10.0); as versões por largura (1920, 1280 e 720 px na mesa; a do celular no enquadramento dele), em AV1 e em H.264 (`-movflags +faststart`), nessa ordem no `<source>`, o pôster tirado do quadro escolhido na direção, e a versão de rolagem do 9.3. Os valores de compressão ficam na L7, medidos.

**Na `16`, seção 3.7, item 4,** acrescenta-se "a audiodescrição ou o equivalente no que só se vê (1.2.5)", e o "Varia por" passa a "nada pelo plano" (T11).

- **Por que melhora:** a capa de vídeo, um dos seis tipos de capa do estudo de percepção, e o filme da marca entram com a qualidade que o celular pede, e o vídeo ligado à rolagem vira técnica disponível. Sobe o conteúdo e o design; usa a peça-assinatura, os tipos de capa e o momento de cada página.
- **Referência premiada:** Tengile Malamala, Site do Dia em 03.10.2026, que abre com vídeo [V no estudo citado: `esteira/19-o-padrao-atlas.md`, seção 4.1; o endereço, NV].
- **Conformidade:** nada toca sozinho com som (1.4.2); a pausa (2.2.2); a legenda (1.2.2) e a audiodescrição (1.2.5); o pôster com movimento reduzido; tudo no próprio domínio, sem YouTube nem Vimeo (`13`, seção 3.8); o direito de imagem de quem aparece (`17`, seção 3.6) e a norma do conselho no conteúdo.
- **Custo e risco:** médio; depende de L7 (o preparo) e de T1 (o bloco `hls`); mede-se o LCP com o pôster no celular, a régua dos quadros na rolagem do 9.3 e o roteiro do leitor de tela no 9.2.
- **Decisão de:** o condutor

### T11 · A técnica por plano, ainda escrita em vários lugares contra a regra de 08.11.2026

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `esteira/03-planos.md`, seções 3.6, 5.5 e 5.6; `componentes/catalogo.md`, seções 5, 7, 9 (a abertura e a entrada do `next-transition-router`) e 11; `esteira/16-acessibilidade.md`, seção 3.7, item 4; `esteira/14-funcionalidades/08-peca-assinatura.md`, seção 6; `base/lib/movimento.ts`, cabeçalho; `esteira/99-rastreabilidade.md` (o registro)

#### Antes
`03-planos.md`, seção 3.6: "**a assinatura da capa em movimento,** construída em SVG, CSS ou canvas 2D". `catalogo.md`, seção 9: "O menu de tela cheia como cena e a transição com a assinatura são do Completo." `catalogo.md`, seção 11: "o shader e a malha em WebGL, só do Completo". `16`, seção 3.7, item 4: "**Varia por:** **[C]** o vídeo curto do restaurante". `base/lib/movimento.ts`: "ele entra quando o plano o pede".
Contra a `09`, seção 4 ("O plano decide a quantidade de trabalho sob medida, e nunca a técnica"), o agente que lê o documento mais restritivo tira do Essencial e do Profissional o WebGL, a transição com a assinatura, o menu-cena, o vídeo e o som.

#### Depois
**Uma passada de remoção, com estas trocas:**

| Onde | O texto novo |
|---|---|
| `03-planos.md`, seção 3.6 | "**a assinatura da capa em movimento,** na técnica da direção (SVG, CSS, canvas ou WebGL), com o ambiente pausável e parado fora da tela" |
| `03-planos.md`, seção 5.6 | A linha "as interações de conteúdo [...]" sai dos acréscimos do Completo; fica "**a densidade das interações:** em toda cena, algo responde à mão além das ações (`09-movimento.md`, seção 13.2); as interações de conteúdo são de todo plano" |
| `03-planos.md`, seção 5.5, e `08-peca-assinatura.md`, seção 6 | "O som é técnica de todo plano, nas garantias desta seção (a receita é a L10); a peça-assinatura **sonora sob medida** é do Completo" |
| `catalogo.md`, abertura da seção 9 | "O menu de tela cheia como cena e a transição com a assinatura são de todo plano, onde a direção os desenha (`../esteira/09-movimento.md`, seção 13.2), e são cena (`09`, seção 2)" |
| `catalogo.md`, entrada `next-transition-router`, "Cuidados" | "É cena (`09`, seção 2); medir pela régua dos quadros, navegação (`13`, seção 3.7, regra 4b; L3); tratar movimento reduzido" |
| `catalogo.md`, seção 5 | "[...] a imagem e o rótulo junto do ponteiro são de todo plano, onde a direção os põe"; e "O botão não anda nem cresce" passa a "O botão anda ou cresce só pela direção, sem o alvo sair de baixo do ponteiro (`09`, seção 5, item 9)" |
| `catalogo.md`, seção 7 | "A imagem junto do ponteiro e a distorção em WebGL são de todo plano, em imagem sem pessoa (`17`, seção 3.6)" |
| `catalogo.md`, seção 11 | "O degradê em CSS, o shader e a malha em WebGL são de todo plano, com a reserva estática, a pausa e a barreira do travamento" |
| `16`, seção 3.7, item 4 | "**Varia por:** nada pelo plano; a filmagem é da coluna da fotografia (`03-planos.md`, seção 2)" |
| `base/lib/movimento.ts`, cabeçalho | "ele entra quando o roteiro de movimento o pede (13-tecnologia-e-estrutura.md, seção 10.0)" |

**A conferência da passada,** escrita na `99-rastreabilidade.md`, numa seção nova: `grep -rn "do Completo\|só do Completo\|é do Completo\|\[C\]" esteira componentes base` devolve só a peça-assinatura sob medida, as funcionalidades, as páginas, a fotografia e os registros históricos marcados como tal; cada linha que sobrar ganha a frase da `09`, seção 4, ou sai.

- **Por que melhora:** o Essencial e o Profissional recebem, de fato, o toque Atlas de todo plano (`19`, seção 9), e o agente deixa de cortar a técnica pela leitura do documento mais restritivo. Sobe o design e a criatividade nos planos de baixo; usa a regra "o plano decide a quantidade, nunca a técnica" e a assinatura da capa em movimento.
- **Referência premiada:** —
- **Conformidade:** nada muda na pausa, no movimento reduzido, na reserva sem script nem na norma do conselho, que valem em todo plano; o rosto real fica sem efeito (`17`, seção 3.6).
- **Custo e risco:** pequeno; os textos de T2 (o caminho 4b) e de L10 (o som) entram junto; mede-se o `grep` da conferência, sem linha fora da lista.
- **Decisão de:** o condutor (a ata v3.0, IV.2.1, segue o caminho de T3)

### T12 · Os tetos de duração da interface alcançam o que é cena

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `esteira/09-movimento.md`, seções 2 (a tabela e "A interface e a cena"), 9, 11 e 16; `base/app/movimento.css` (os tokens de cena, pela L9); `esteira/modelos/identidade.md` (o roteiro de movimento)

#### Antes
`09`, seção 2: "Painel, menu de tela cheia, diálogo | **300 ms**" e "Troca de página | **400 ms**"; seção 9: "Movimento de interface acima de 500 ms (a cena coreografada segue o roteiro de movimento, seção 2)". `base/app/movimento.css`, em `@media (width < 64rem)`: "--mov-dur-pagina: 300ms;". A `09`, seção 13.2, chama o menu de tela cheia de "cena", e a seção 2 o põe na tabela da interface.
O menu de tela cheia coreografado (a cortina, os itens em cascata de 600 a 900 ms) e a abertura de página interna com escalonamento longo ficam lidos como interface, presos a 300 ms no celular.

#### Depois
**Na `09`, seção 2, depois de "A interface e a cena", o parágrafo novo "As peças que podem ser cena":**

> Quatro peças podem ser interface ou cena, e o roteiro de movimento do `identidade.md` diz qual é: **o menu de tela cheia, a troca de página com a assinatura** (`13`, seção 3.7, regra 4b), **a abertura de cada página interna** e **o fim de um fluxo** (a confirmação da reserva, o pico e o fim). Sem a declaração, valem os tokens da tabela. Declarada como cena, a peça segue a duração e a curva do roteiro (os tokens de cena, L9), com cinco freios:
> 1. **O primeiro item clicável e focável desde o primeiro quadro:** a cascata é de `opacity` e `transform`, e cada item aceita o toque antes de terminar de entrar;
> 2. **O teto da cena de interface:** a abertura inteira em até 900 ms na mesa e 700 ms no celular [I: ponto de partida, a confirmar no protótipo de movimento da N5]; o escalonamento da cena não segue o teto dos seis primeiros itens, mas o último item fica legível dentro desse teto;
> 3. **A saída é sempre interface:** fechar o menu, voltar e cancelar seguem a tabela (até 300 ms; no celular, 220 ms), porque quem sai quer sair;
> 4. **Pelo teclado, sem a cascata** (o token de 0 ms); **com movimento reduzido,** a dissolução de até 150 ms;
> 5. **Uma vez por gesto, nunca em série:** a abertura de página como cena não se repete igual em todas as páginas (`20-repeticao-dentro-do-site.md`).

**Na `09`, seção 9,** a linha passa a "Movimento de interface acima de 500 ms, salvo a peça declarada como cena no roteiro (seção 2, 'As peças que podem ser cena')". **Na `09`, seção 11,** a linha "A transição entre páginas | A mesma, em até 300 ms" ganha "(a cena declarada segue o roteiro, com o teto de 700 ms)". **No `modelos/identidade.md`,** o roteiro de movimento ganha a coluna "Interface ou cena".

- **Por que melhora:** o menu-cena e a abertura coreografada, que a `09`, seção 13.2, já dá a todo plano, passam a caber no tempo que a coreografia pede, sem abrir mão do "nunca o faça esperar". Sobe o design e a criatividade; usa o momento próprio de cada página, o mapa de pico e fim (recomendação 4 do estudo de percepção) e os tokens de movimento.
- **Referência premiada:** —
- **Conformidade:** com movimento reduzido, a dissolução (o 2.3.3, adotado); pelo teclado, nada se anima; o foco entra no menu no primeiro quadro (WCAG 2.4.3) e nada se esconde do leitor de tela durante a cascata; nada pisca (2.3.1).
- **Custo e risco:** pequeno; depende de L9 (os tokens de cena) e de T2 (a troca com a assinatura); mede-se o primeiro item clicável no primeiro quadro (um caso de ponta a ponta) e a régua dos quadros, gesto `menu`, no celular 4×.
- **Decisão de:** o condutor
