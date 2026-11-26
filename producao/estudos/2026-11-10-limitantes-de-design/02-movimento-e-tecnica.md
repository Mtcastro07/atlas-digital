---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "A revisão do kit (`producao/`), feita só por leitura, dos limitantes técnicos de design: os orçamentos, os limites da régua, as proibições de tecnologia, as regras de privacidade e de desempenho e a distribuição por plano que impedem, ou…"
---

# Limitantes de design · frente 2: o movimento e a técnica (10.11.2026)

> **O que é.** A revisão do kit (`producao/`), feita só por leitura, dos limitantes **técnicos** de design: os orçamentos, os limites da régua, as proibições de tecnologia, as regras de privacidade e de desempenho e a distribuição por plano que impedem, ou tornam inviáveis, as técnicas dos sites premiados (Awwwards, FWA, CSS Design Awards, Site do Dia). A leitura parte do estudo de percepção premium (`../2026-11-10-percepcao-premium/`). Outro agente cobre a direção e o visual; outro, o processo e as ferramentas.
>
> **O que se leu:**
> - `esteira/09-movimento.md` (inteiro, com a seção 16), `13-tecnologia-e-estrutura.md` (seções 1, 3.1, 3.7 a 3.9, 5, 9 e 10), `15-desempenho.md` (seções 1, 2, 5 e 6), `16-acessibilidade.md` (seções 1, 2, 3.6, 3.7, 3.12 a 3.14 e 6), `17-conformidade-e-normas.md` (seções 3.4, 3.6, 4, 5.4, 5.5 e 6), `03-planos.md` (seções 2, 3.6, 4.6, 5.5, 5.6, 6 e 9), `08-imagem-e-fotografia.md` (seção 9, o vídeo);
> - `esteira/14-funcionalidades/01-base-de-todo-site.md` (seção 15), `03-galeria.md` (seção 9) e `08-peca-assinatura.md` (seções 3.1 e 6);
> - `qualidade/02-regua.md` (seções 4, 5, 12, 13 e 15), `qualidade/08-desempenho.md` (seções 1, 2, 8, 9 e 11) e os valores em `qualidade/regua/regua.mjs` (linhas 52 a 64) e `quadros.mjs` (linhas 25 a 60); a pasta `base/ferramentas/regua/` não existe no kit (a régua só é portada para o site);
> - `gestos/README.md`, `componentes/README.md` (seções 3 a 6) e `componentes/catalogo.md` (seção 9);
> - `base/app/movimento.css`, `base/lib/movimento.ts`, `base/testes/movimento.test.ts` (linhas 70 a 88), `base/next.config.ts` (linhas 27 a 34), `base/ferramentas/htaccess.modelo` (linha 38) e `base/ferramentas/unicidade.mjs` (cabeçalho).
>
> **A evidência** vem do estudo de percepção premium: `00-relatorio.md` (seções 1, 2.2, 4.4 e 6), `01-conceitos.md` (conceito 20), `02-animacoes.md` (seções 1.14, 1.16, 1.17, 1.19, 1.20, 2 e 3), `03-fundos.md` (seção 2, o critério "Peso no celular") e `04-percepcao-e-lacunas.md` (A1 e B0.1). Onde o estudo não trata a técnica, a entrada diz isso e cita a evidência que o próprio kit registra.
>
> **O que não se repete.** A revisão anterior (`../2026-11-10-limitantes/02-direcao-e-design.md` e `03-codigo-e-publicacao.md`) já cobre, entre outros: o `<Suspense>` vetado e o TBT (03, A9); os utilitários que faltam na base, como `lib/contar.ts` e `lib/ocioso.ts` (03, A10); o teste do `cubic-bezier(` contra o `gestos.css` (02, A8); o vídeo só no Completo ou em todo plano (02, A23); o som sem regra (02, L7); a tipografia variável como lacuna (02, L6); a escala fixa na capa tipográfica (02, B1). Quando um item daqui toca um desses, vem marcado "já na 02/03, item X", e o texto trata só do aspecto novo.
>
> **As marcas:**
> - **C:** conferido lendo, no arquivo e na seção citados.
> - **C/I:** a regra conferida; o efeito técnico (o comportamento do navegador ou da biblioteca) é inferência, com o raciocínio dito.
> - **I:** inferência.
> - **Lei/ética** diz se a regra protege obrigação legal ou ética (LGPD, Lei 13.146/2015 com o WCAG 2.2 e a NBR 17225, o movimento reduzido adotado, nenhum pedido a terceiros), e então **não se afrouxa, só se contorna com técnica**; ou se é **escolha do Atlas**.
>
> **O que o kit já não limita** (conferido, para não acusar o que não existe). Nos sites de marca, **não há teto de bytes**: script, fontes e total na carga são "sem teto", medidos e relatados (`15-desempenho.md`, seção 2.1; `qualidade/02-regua.md`, bloco 5; `regua.mjs`, `ORCAMENTOS.marca` vazio). A hipótese de um orçamento de script que conte o motor WebGL carregado sob demanda **não se aplica** aos sites de cliente; só o site do Atlas tem os tetos de 180 KB, 90 KB e 1,5 MB. O 3D, a rolagem ligada, a cena presa, a inércia, o Rive, o Lottie e o vídeo estão liberados como técnica em todo plano desde 08.11.2026 (`09-movimento.md`, seção 0). O que limita hoje é outra coisa: a política de conteúdo, a porta dos quadros, as regras de implementação mais antigas que a reforma não alcançou, a ata em vigor nos contratos e as peças que faltam.

---

## A. Os limitantes, da gravidade alta à baixa

### T1 · A política de conteúdo de referência bloqueia o WASM, os *workers* e os endereços `blob:` que as técnicas aprovadas usam

- **A regra e o valor.** A política de `13-tecnologia-e-estrutura.md`, seção 5, repetida em `base/next.config.ts` (linhas 27 a 34) e em `base/ferramentas/htaccess.modelo` (linha 38): `default-src 'self'`; `script-src 'self' 'unsafe-inline'` (sem `'wasm-unsafe-eval'`); `img-src 'self' data:`; `connect-src 'self'`; nenhuma diretiva `worker-src` nem `media-src`. A régua reprova toda violação da política (`qualidade/02-regua.md`, bloco 5: "Violação da política de conteúdo · Falha"). A busca por `wasm-unsafe-eval`, `worker-src` e `media-src` em `esteira/`, `qualidade/`, `base/`, `componentes/`, `gestos/` e `modulos/` não acha nada.
- **O que impede.** As técnicas que a própria lista aprovada traz (`13`, seção 10.0) e que `09`, seção 7, condição 6, e seção 15.6, item 1, mandam servir "do próprio domínio":
  - o Rive e o dotLottie, que compilam WASM: sem `'wasm-unsafe-eval'`, o navegador recusa a compilação sob uma política com `script-src` [I];
  - o decodificador Draco, o transcodificador KTX2 e o Meshopt do three.js (a receita de `09`, seção 15.5, item 3), que criam *workers* a partir de `blob:` e compilam WASM [I];
  - o `.glb` com textura embutida, que o carregador do three.js abre por um endereço `blob:` (bloqueado por `img-src` ou `connect-src`) [I];
  - o vídeo em fluxo adaptativo (HLS por MediaSource), que usa `blob:` em `media-src` [I].
- **A evidência no estudo.** O estudo não trata a política. Ele conta o 3D entre as capas dos Sites do Dia de saúde (`04-percepcao-e-lacunas.md`, B0.1: Vibrant Wellness, "o corpo em 3D navegável"; demophorius, "Mínima, com WebGL"; Moooor, "Tipográfica, com 3D").
- **Lei/ética.** Nenhuma afetada: os quatro casos são do próprio domínio. A privacidade continua inteira.
- **A medida.** A régua acusa certo (há violação), mas o kit não diz a causa nem o conserto: o primeiro site com Rive ou com modelo comprimido reprova sem pista.
- **Gravidade e alívio.** **Alta.** Um bloco de política por técnica, ligado só no site que a usa e registrado no `decisoes.md`: `'wasm-unsafe-eval'` no `script-src` (Rive, dotLottie, Draco, Meshopt); `worker-src 'self' blob:`; `blob:` em `img-src` e `connect-src` (o `.glb`); `media-src 'self' blob:` (o HLS). Nenhum domínio novo. Um caso de cada na autoconferência da régua, e o bloco em `13`, seção 5, e no `gerar-htaccess`.
- **Marca.** C/I (a política e a ausência, conferidas; o comportamento de cada navegador e biblioteca, a conferir no protocolo de risco).

### T2 · A transição entre páginas não tem caminho: o mecanismo vetado, as bibliotecas fora, a duração no teto da interface e a porta no limiar

- **A regra e o valor.**
  - `13`, seção 3.7, regra 4, e `15`, seção 5.15: a troca de página é a entrada por CSS, "a que sai some de uma vez"; **não** o `<ViewTransition>` do React.
  - `componentes/README.md`, seção 6: "Barba, swup, Taxi, Highway — [...] conflitam com o roteamento do Next".
  - `09`, seção 2: a troca de página em **400 ms**; no celular, **300 ms** (seção 11; `app/movimento.css`, `--mov-dur-pagina`); `15`, seção 2.2: a meta de 400 ms. `09`, seção 9: "Movimento de interface acima de 500 ms" é sinal genérico, e a troca de página é interface (seção 2, "A interface e a cena"). `09`, seção 1: "nunca o faça esperar pela animação".
  - Os pacotes que fariam a saída (`next-transition-router`, SSGOI, o Transition Kit) estão no catálogo (`componentes/catalogo.md`, seção 9), mas **fora da lista aprovada** (`13`, seção 10.0): pedem pedido explícito (`13`, seção 10, regra 1).
  - A régua dos quadros reprova a navegação acima de **3 batidas** (50 ms) no celular 4× (`15`, seção 2.4).
- **O que impede.** A cortina na cor da marca com a saída e a entrada sobrepostas, a transição em shader, o objeto que viaja entre páginas (a lista que vira o detalhe), a página que dobra ou vira. São as técnicas que o próprio `09`, seção 13.2, lista como "interações de conteúdo" de todo plano ("a transição de página com a assinatura (a ficha que vira, a cortina na cor da marca)"): permitidas no texto, sem mecanismo no código.
- **A evidência no estudo.** `00-relatorio.md`, seção 1, item 15 (o elemento compartilhado: o `layoutId` soma ~38 kB; o `@view-transition` não é Baseline; o guia oficial usa `<Suspense>` por seção); `01-conceitos.md`, conceito 20 ("A morfose de um par só, com `default="none"` e o cabeçalho fora (sem nome), é outro caso, e precisa da sua própria medida"); `02-animacoes.md`, seção 1.16 (a sobreposição do estado velho e do novo) e seção 1.20.
- **Lei/ética.** Escolha do Atlas: os 60 quadros por segundo são pedido do usuário (`15`, seção 2.4); nenhuma lei pede o veto. Com movimento reduzido, a troca imediata continua.
- **A medida.** Penaliza a página rica pelo custo do roteador, e não pelo efeito: sem transição nenhuma, o commit da página nova custa de 30 a 49 ms no celular 4× (`15`, seções 2.4 e 5.18), e "6 de 7 páginas de site denso ficaram em 4 batidas"; a porta de 3 batidas "fica a uma batida do ruído entre sessões" (`qualidade/08-desempenho.md`, seções 1 e 11). Uma cortina no compositor que cobre a tela durante o commit esconderia esse quadro, e a régua o contaria do mesmo jeito [I].
- **Gravidade e alívio.** **Alta.** (1) Uma receita de transição com saída no App Router, pelo protocolo de risco: a cortina em `transform` e `opacity`, que cobre a tela antes do `router.push` e sai depois do commit; o pacote escolhido (`next-transition-router`, que o catálogo marca LIBERADO, MIT) entra na lista aprovada depois da medida. (2) A troca com assinatura declarada como **cena** (o roteiro do `identidade.md`), e não interface, com a regra de não fazer esperar: o segundo clique vale durante a saída. (3) A morfose de um par só por `document.startViewTransition`, medida à parte, como o estudo pede. (4) Para a porta da navegação, decisão dos sócios: medir o pior intervalo **com a cortina cobrindo o commit**, ou aceitar 4 batidas só no quadro do commit, mantendo o p95 em 1 batida.
- **Marca.** C (as regras e os números); I (o efeito da cortina sobre a medida).

### T3 · A ata em vigor nos contratos veda a inércia em todo plano e põe a técnica por plano

- **A regra e o valor.** `09`, seção 4 (o quadro "DEPENDE DOS SÓCIOS"), seção 5, item 8, e seção 15.3; `13`, seção 9.1; `03-planos.md`, seção 2: a ata v3.0, V, "Rolagem com inércia | Descartada em definitivo"; a IV.2.1, "Revelação e transições" (Essencial), "Galeria, vidro e navegação viva" (Profissional), "Camada completa" (Completo). "**Até a revisão da ata pelos três sócios, vale o texto da ata nos contratos em curso.**"
- **O que impede.** Nos contratos em curso (este inclusive): o Lenis em qualquer plano; no Essencial, pela letra da ata, o 3D, a rolagem ligada e a cena presa, que a esteira libera desde 08.11.2026.
- **A evidência no estudo.** O estudo de percepção não trata a inércia. O kit cita a contagem de 08.11.2026: o Lenis em 14 de 18 Sites do Dia lidos (`09`, seção 0, e seção 5, item 8).
- **Lei/ética.** Escolha do Atlas (decisão societária). A inércia tem a sua condição de acessibilidade (desligar com movimento reduzido; `09`, seção 15.3), que fica.
- **A medida.** Não se aplica.
- **Gravidade e alívio.** **Alta,** porque alcança todo contrato vigente e a direção não sabe qual regra seguir. Levar a linha V e a IV.2.1 à reunião dos sócios com data; até lá, um aditivo por contrato quando a direção pedir a técnica.
- **Marca.** C.

### T4 · A régua dos quadros decide se a técnica fica, e é cega à GPU e ao pé da tela

- **A regra e o valor.** `15`, seção 2.4; `qualidade/02-regua.md`, seção 12; `quadros.mjs`, linha 60 (`CRITERIO.porta = { emDia: 0.95, p95: 1, pior: 3 }`): **≥ 95%** dos quadros em dia, o p95 em **1 batida** (16,7 ms) e o pior em **3 batidas** (50 ms), no celular com a CPU 4× e na mesa, nos quatro gestos (rolagem, menu, navegação, figura), em duas sessões. Os 95% são "proposta do diagnóstico de 22.10.2026, sem fonte [NV]" (`02-regua.md`, seção 12).
- **O que impede, ou deixa passar errado.**
  - **A GPU não se mede:** "O estrangulamento do DevTools freia só a linha principal: a rasterização, a GPU e o compositor rodam na velocidade da máquina" (`02-regua.md`, seção 12, "O que ela não vê"). O shader de tela cheia, o pós-processamento, a refração e o `backdrop-filter` passam na mesa da máquina do Atlas e podem travar no celular. O kit manda o aparelho real (`qualidade/08-desempenho.md`, seção 8), sem ferramenta nem critério numérico, e registra que "até 28.10.2026, nenhum site do Atlas passou a régua dos quadros num aparelho real" (seção 11, item 7).
  - **A linha principal se mede a 4×:** o laço do three.js, que roda no `requestAnimationFrame` da linha principal, paga a CPU estrangulada e é medido; a cena GSAP ligada à rolagem, que roda na linha principal, conta quadro parcial a cada atraso, e a `animation-timeline` do CSS, que roda fora dela, não [I].
  - **O pé da tela:** a 390 × 844, o que muda só nos ~84 px de baixo "conta como parcial" no Chrome sem janela (`08-desempenho.md`, seção 11, item 8); a barra de ação fixa no pé e a passiva perto dele reprovam por defeito do instrumento, e a separação é manual.
- **A evidência no estudo.** `03-fundos.md`, seção 2 ("Peso no celular": "a GPU que o desfoque e o shader ocupam não aparece na régua dos quadros, que só freia a linha principal"; a conta de ~178 milhões de pixels por segundo de um shader de tela cheia a dpr 3); `02-animacoes.md`, seção 1.17 (a máscara liberada "quando a régua dos quadros aprova no aparelho médio").
- **Lei/ética.** Escolha do Atlas (pedido do usuário de 22 e 27.10.2026). Nenhuma lei pede 60 quadros.
- **A medida.** Penaliza sem ganho no pé da tela (defeito do instrumento) e na navegação (T2); deixa passar o custo de GPU, o que é risco, e não alívio.
- **Gravidade e alívio.** **Alta.** (1) Descartar sozinho o quadro com `Swap skipped.` (categoria `viz`) na faixa do pé, em vez da comparação à mão. (2) Ler o tempo de GPU por quadro do rastro (a categoria `gpu` já é coletável: `extras.categorias`) e relatá-lo como aviso. (3) Rodar o mesmo `quadros.mjs` num Android intermediário pela depuração remota, com o critério de 6× como aviso e o de 4× como porta, no protocolo de risco de toda cena com shader. (4) A origem dos 95% escrita, ou o número revisto pela calibração.
- **Marca.** C (as regras e o que a régua não vê); I (a assimetria entre o GSAP e o CSS).

### T5 · A regra de implementação mais antiga proíbe o que a lista aprovada traz

- **A regra e o valor.**
  - `15`, seção 5.7: "movimento é CSS ou Web Animations API, em `transform` e `opacity`. Nada de `requestAnimationFrame` que escreva estilo ou variável de CSS a cada quadro, salvo o ajuste medido de uma peça interativa (a inclinação [...])".
  - `09`, seção 5, item 1: fora do compositor, só `filter`, `clip-path`, `mask` e a variável com `@property`, "quando a régua dos quadros aprova" (a lista é fechada).
  - Contra: `09`, seção 5, item 2 ("O script que escreve `transform` ou `opacity` (o GSAP, o Motion) [...] é permitido"); `13`, seção 10.0, que aprova o GSAP **com o MorphSVG**, o Lottie e o Rive.
- **O que impede.**
  - o MorphSVG, que reescreve o atributo `d` a cada quadro (repinta o SVG): aprovado numa seção, vedado noutra;
  - o Lottie no renderizador SVG e o laço de canvas 2D, que repintam a cada quadro;
  - a tipografia variável animada (`font-variation-settings`), que refaz o texto a cada quadro e não está na lista fechada (já na 02, L6, como lacuna de ensino; aqui, o veto literal);
  - o traço que se desenha (`stroke-dashoffset`), que o estudo recomenda para as curvas de nível e a planta (`03-fundos.md`, fichas 4.7 e 4.13, e seção 5.3), fora da lista fechada;
  - o cursor acompanhante e a luz que segue o ponteiro, que escrevem `transform` ou uma variável a cada quadro, vedados pela letra da `15`, seção 5.7, e permitidos pela `09`, seção 5, item 2.
- **A evidência no estudo.** `02-animacoes.md`, seção 1.14, "Quando quebrar" (a): "a luz sob o cursor: aí a mola suaviza de propósito"; seção 1.17 (a máscara com a régua dos quadros); `03-fundos.md`, ficha 4.13 ("Desenho pela rolagem: `stroke-dashoffset`").
- **Lei/ética.** Escolha do Atlas (desempenho).
- **A medida.** A regra veta pela propriedade, e não pelo custo medido: é o que a própria `09`, seção 5, item 1, corrigiu em 08.11.2026 ("o veto proibia o que a medida aprovaria"), sem levar a correção à `15`.
- **Gravidade e alívio.** **Alta.** Reescrever a `15`, seção 5.7, na forma da `09`, seção 5, item 2: o que reprova é o quadro perdido na régua, e não a propriedade. Abrir a lista da `09`, seção 5, item 1, com medida: `font-variation-settings`, `stroke-dashoffset`, `d`, `background-position`, o canvas 2D e a variável registrada. Manter o caso da onda (716 ms de linha principal, `15`, seção 5.7) como lição, e não como regra.
- **Marca.** C.

### T6 · Do Motion, só a versão mínima: sem arraste, sem `layout`, sem mola ligada ao gesto

- **A regra e o valor.** `15`, seção 5.5: "do Motion, só `motion/mini` e `motion/react-mini`"; `13`, seção 1 (a pilha): o `useAnimate` e o `stagger`. Contra: `13`, seção 10.0, que aprova o `motion` inteiro (14.10.1), e `09`, seção 16, que pede o gesto 1:1, o elástico, a soltura que herda a velocidade e o `layoutId`.
- **O que impede.** O arraste com elástico da folha e da galeria, o indicador de aba que corre (`layoutId`), a lista que vira o detalhe dentro da página, a mola ligada ao ponteiro (`useSpring`). Nenhuma delas existe no `motion/react-mini` [I, pela documentação do Motion citada no estudo]. A base também não traz um arraste próprio: `lib/movimento.ts` tem as molas e as escalas, e nenhum utilitário de gesto.
- **A evidência no estudo.** `02-animacoes.md`, seções 1.14 ("Don't tween while held"), 1.19 (o elástico) e 1.20 (o `layoutId`: "`m` e `LazyMotion`, 5 kB mais `domMax` (+38 kB)"); `00-relatorio.md`, seção 1, item 12 ("É o que separa o celular 'premium' do 'site'").
- **Lei/ética.** Escolha do Atlas. Com movimento reduzido, o arraste fica (é da pessoa; `09`, seção 16).
- **A medida.** Sem teto de bytes nos sites de marca (`15`, seção 2.1), os 38 kB não reprovam nada: a regra da `15`, seção 5.5, ficou do tempo em que havia teto.
- **Gravidade e alívio.** **Média.** Permitir o `motion` com `LazyMotion` e `domMax` carregado só na ilha do gesto, no sinal de intenção (`13`, seção 3.1, regra 2); ou um utilitário de arraste próprio na base (eventos de ponteiro, `transform` direto, a constante do elástico, a velocidade na soltura), com teste.
- **Marca.** C (as regras); I (o que a versão mínima não exporta).

### T7 · A galeria: só o deslizar nativo, sem inércia própria e sem laço, e só no Profissional e no Completo

- **A regra e o valor.** `14-funcionalidades/03-galeria.md`, seção 9: proibidos a "Fila infinita" e a "Rolagem com inércia própria dentro da galeria" ("O trilho rola pela mão de quem desliza, com o `scroll-snap` nativo"); `09`, seção 4, e `03-planos.md`, seção 3.6: a galeria de deslizar só no [P] e no [C].
- **O que impede.** O carrossel arrastável com inércia e elástico (a assinatura de muitos premiados, com a imagem que distorce na velocidade), o anel de imagens em laço e a galeria em WebGL. Contradiz a `09`, seção 16, que dá a galeria como caso do gesto 1:1 com elástico.
- **A evidência no estudo.** `00-relatorio.md`, seção 1, item 12 ("a galeria de deslizar, a folha que sobe e a régua do painel"; "Beneficia no gesto próprio"); `02-animacoes.md`, seção 1.19.
- **Lei/ética.** Escolha do Atlas (a heurística da NN/g contra o carrossel que anda sozinho, que continua valendo pela pausa do WCAG 2.2.2). O laço sem avanço automático não fere lei.
- **A medida.** Não se aplica.
- **Gravidade e alívio.** **Média.** O arraste próprio com o elástico e a soltura da `09`, seção 16, sobre o trilho nativo como reserva sem script, com as setas e o teclado (`03-galeria.md`, seções 5 e 6); o laço permitido quando o fim é anunciado (o contador "7 de 7 · volta ao início"). A galeria como técnica de todo plano; o plano só conta as páginas e as cenas (`09`, seção 4).
- **Marca.** C.

### T8 · O cursor próprio é classificado como "slop" no catálogo

- **A regra e o valor.** `componentes/README.md`, seção 6: "cursores próprios (`mouse-follower`, que ainda exige GSAP) — slop"; "attract-button, Magnet, TargetCursor, BlobCursor — botão que anda e cursor substituto (slop)"; "CursorX e Cuberto mouse-follower — cursor que substitui o do sistema (slop)"; "Blobity — [...] cursor que substitui o do sistema". `09`, seção 13.1: o rótulo que acompanha o ponteiro, "sem esconder o cursor do sistema".
- **O que impede.** O cursor da marca (o disco que cresce sobre o vínculo, o rótulo "Arraste" sobre a galeria, o cursor que vira lente sobre a foto), presente em grande parte dos premiados de estúdio [I, sem contagem no estudo].
- **A evidência no estudo.** Nenhuma contagem de cursor. O estudo aceita o que segue o ponteiro como decoração com mola (`02-animacoes.md`, seção 1.14, "Quando quebrar" (a)).
- **Lei/ética.** Escolha do Atlas, com uma razão de acessibilidade real que a regra não escreve: o cursor do sistema respeita o tamanho e a cor que a pessoa ajustou no sistema operacional [I]. Nenhum critério do WCAG 2.2 AA veda o cursor próprio.
- **A medida.** Não se aplica.
- **Gravidade e alívio.** **Média.** Separar o **cursor acompanhante** (o do sistema fica; a peça segue com mola, só com `pointer: fine`, sem movimento reduzido, `aria-hidden`, parada na pausa), que entra pela direção, do **cursor substituto**, que só vale dentro do palco de uma figura, com o do sistema de volta fora dele. Escrito na `09`, seção 13.1, e o veto do catálogo trocado por "sinal a justificar", como os outros (`componentes/README.md`, seção 5, "A cara de IA").
- **Marca.** C (as regras); I (a prevalência e a razão de acessibilidade).

### T9 · Nada gravado no aparelho, nem a preferência que a própria pessoa escolheu

- **A regra e o valor.** `13`, seção 3.8, regra 1 ("nenhum cookie, `localStorage`, `sessionStorage` nem IndexedDB no site público"); `17`, seção 6; `14-funcionalidades/01-base-de-todo-site.md`, seção 15 ("A escolha não é gravada: nada no aparelho; vale para a visita"); a régua: cookie, `localStorage` ou `sessionStorage` = **0**, falha (`02-regua.md`, bloco 5).
- **O que impede.** Lembrar o "som ligado", o "Reduzir movimento" do controle do site, o tema escolhido e a abertura já vista entre visitas. A pessoa que pediu menos movimento pelo controle do site o pede de novo a cada visita (e a cada recarga completa) [I].
- **A evidência no estudo.** Nenhuma: o estudo não trata o armazenamento.
- **Lei/ética.** **Escolha do Atlas, não a LGPD.** O próprio kit cita o Guia Orientativo da ANPD: o cookie "estritamente necessário" não exige consentimento (`17`, seção 5.5), e o "zero cookie" é chamado de "argumento de venda" (`17`, seção 6). A preferência sem identificador, que não sai do aparelho, não é dado pessoal [I, leitura a confirmar com advogado, como o kit faz nas outras].
- **A medida.** A régua reprova qualquer chave, inclusive a pedida pela pessoa.
- **Gravidade e alívio.** **Média.** Uma exceção escrita para a preferência funcional pedida pela pessoa (o movimento, o som, o tema), sem identificador e sem envio, gravada só depois do clique e declarada no aviso de privacidade; a régua aceita só as chaves com um prefixo próprio, e só depois de interação (o teste de ponta a ponta as confere). O "zero cookie" continua verdadeiro.
- **Marca.** C (as regras); I (a leitura jurídica).

### T10 · O vídeo sempre curto, mudo e em laço, sem fluxo adaptativo nem ferramenta de preparo

- **A regra e o valor.** `08-imagem-e-fotografia.md`, seção 9: "Sempre **curto, sem som, com pausa e com pôster**"; "**Arquivo curto** (poucos segundos em laço), em MP4 H.264 e, se houver ganho, WebM"; nada de reprodutor externo. `16`, seção 3.7, item 4, ainda marca o vídeo como [C] (já na 02, A23: aqui, só o aspecto da duração, do som e do preparo).
- **O que impede.** O filme da marca com o som ligado pela pessoa, o vídeo longo de capa em alta resolução no celular (sem HLS, só o download progressivo do arquivo inteiro), o vídeo ligado à rolagem (que pede uma codificação com quadros-chave curtos). O `ffmpeg` só está na lista de programas "para os vídeos das capturas" (`13`, seção 10.0).
- **A evidência no estudo.** `04-percepcao-e-lacunas.md`, B1, a tabela dos seis tipos de capa: "Interação ou vídeo | Prova de desempenho | Peça de risco (N5)".
- **Lei/ética.** A parte legal fica: nada de som automático (WCAG 1.4.2), a pausa (2.2.2), a legenda no que tem fala (1.2.2), o pôster com movimento reduzido. O "sem som" mesmo quando a pessoa liga, e o "sempre curto", são escolha do Atlas.
- **A medida.** Não se aplica.
- **Gravidade e alívio.** **Média.** Separar o **vídeo de ambiente** (curto, mudo, em laço, como hoje) do **vídeo de conteúdo** (com controles, legenda e som pela pessoa). Uma receita de preparo com o `ffmpeg` (as versões AV1 e H.264 por largura, o pôster, a versão de rolagem com quadros-chave curtos) e, para o vídeo longo, o HLS do próprio domínio, com a política de T1.
- **Marca.** C.

### T11 · A técnica por plano, ainda escrita em seis lugares contra a regra de 08.11.2026

- **A regra e o valor.** `09`, seção 4: "O plano decide a quantidade de trabalho sob medida, e nunca a técnica". Contra:
  - `03-planos.md`, seção 3.6: no Essencial, "a assinatura da capa em movimento, construída em SVG, CSS ou canvas 2D" (sem WebGL);
  - `03-planos.md`, seção 5.6: as interações de conteúdo e "a transição de página com a assinatura e o menu que abre como cena" como acréscimos do [C], contra `09`, seção 13.2, que as dá a todo plano;
  - `componentes/catalogo.md`, seção 9: "O menu de tela cheia como cena e a transição com a assinatura são do Completo"; na entrada do `next-transition-router`: "Transição com a assinatura é do Completo [C]";
  - `16`, seção 3.7, item 4: o vídeo "[C]";
  - `14-funcionalidades/08-peca-assinatura.md`, seção 6, e `03-planos.md`, seção 5.5: o som só como peça-assinatura do [C] (já na 02, L7, como falta de regra; aqui, a restrição por plano);
  - `base/lib/movimento.ts`, cabeçalho: o Motion "entra quando o plano o pede".
- **O que impede.** O agente que lê o documento mais restritivo tira do Essencial e do Profissional o WebGL da capa, a transição com assinatura, o menu-cena e o som.
- **A evidência no estudo.** Não se aplica (é coerência do kit).
- **Lei/ética.** Escolha do Atlas.
- **A medida.** Não se aplica.
- **Gravidade e alívio.** **Média.** Uma passada de remoção, com a frase da `09`, seção 4, e o registro na `99-rastreabilidade.md`.
- **Marca.** C.

### T12 · Os tetos de duração da interface alcançam o que é cena

- **A regra e o valor.** `09`, seções 2, 11 e 16; `app/movimento.css` (`@media (width < 64rem)`): no celular, **300 ms** para o tamanho G e o T (a entrada G a 260 ms, a página a 300 ms); o escalonamento com teto de **300 ms** na lista ocasional e **500 ms** uma vez por visita, só os **seis primeiros** itens; o menu de tela cheia em **300 ms**; "Movimento de interface acima de 500 ms" como sinal genérico (seção 9). A `09`, seção 13.2, chama o menu de tela cheia de "cena", e a seção 2 o põe na tabela da interface.
- **O que impede.** O menu de tela cheia coreografado (a cortina, os itens em cascata de 600 a 900 ms) e a abertura de página interna com escalonamento longo, quando lidos como interface.
- **A evidência no estudo.** `02-animacoes.md`, seção 3.1 e conflito C25 (a folha de borda inteira de 400 a 500 ms, já decidida em `09`, seção 2); `00-relatorio.md`, seção 6, item 1.
- **Lei/ética.** Escolha do Atlas (heurística). O 0 ms pelo teclado e a dissolução com movimento reduzido ficam.
- **A medida.** Não se aplica.
- **Gravidade e alívio.** **Baixa a média.** Declarar, na `09`, seção 2, quais peças são cena (o menu-cena, a transição com assinatura, a abertura de página), com a duração do roteiro e as condições de sempre: o primeiro item clicável desde o primeiro quadro, nada que faça esperar.
- **Marca.** C.

### T13 · A página inteira sem script e a reserva "no mesmo lugar e no mesmo tamanho" de todo WebGL

- **A regra e o valor.** `16`, seção 2 ("Sem script | Não pede [o WCAG] | A página inteira existe sem JavaScript") e seção 3.14; `09`, seção 7, condição 4, e seção 15.5, item 4; a régua, passagem 4 (h1 visível, nenhum texto invisível, vínculos internos).
- **O que impede.** O site-experiência em que o conteúdo vive dentro da cena 3D (a navegação pelo espaço, o texto desenhado no canvas como conteúdo). E dobra o trabalho de cada cena WebGL: a reserva desenhada à parte, sem ferramenta na base (a do site de Andreia Meireles, `ferramentas/assar-ramo-celular.mjs`, é do site; `CLAUDE.md` da raiz, 07.11.2026).
- **A evidência no estudo.** Indireta: a primeira impressão se forma no primeiro quadro (`04-percepcao-e-lacunas.md`, A1), o que favorece o HTML do servidor, e não a cena que monta depois.
- **Lei/ética.** Escolha do Atlas (o próprio `16`, seção 2, diz que o WCAG não pede), com ganho real de acessibilidade e de busca. Manter.
- **A medida.** Não se aplica.
- **Gravidade e alívio.** **Média.** Manter a regra; aceitar como reserva o pôster assado da própria cena, por uma ferramenta genérica na base (L6).
- **Marca.** C.

### T14 · A conferência da escala: o h1 igual em todas as páginas e um só display por página

- **A regra e o valor.** `qualidade/02-regua.md`, seção 15: falha (a), "Um texto com `font-size` fora dos tokens (tolerância de 0,5 px)"; falha (b), "O h1 muda de tamanho entre as páginas, na mesma largura"; falha (d), "Mais de um `data-papel="display"` na mesma página". O texto decorativo `aria-hidden` conta.
- **O que impede.** O título que enche a largura do contêiner palavra a palavra (o "fit text", com o tamanho calculado por palavra), mais de um momento de cartaz na mesma página e a abertura de cada página interna em escala própria (já na 02, B1, quanto ao teto da escala na capa; aqui, os casos (b) e (d) e o ajuste à largura).
- **A evidência no estudo.** Não tratado como técnica. O estudo pede as aberturas diferentes entre si (`00-relatorio.md`, seção 1, item 8).
- **Lei/ética.** Escolha do Atlas.
- **A medida.** A falha (a) reprova o tamanho calculado pela largura, que é a técnica, e não a escala solta que a porta quer pegar.
- **Gravidade e alívio.** **Média.** Um papel de display ajustado à largura (o tamanho em `cqi`, declarado como token de razão), aceito pela conferência; o número de displays por página no roteiro de cenas, com o motivo, em vez do teto de um.
- **Marca.** C.

### T15 · A página sempre abre no topo, também no voltar

- **A regra e o valor.** `13`, seção 3.7, regra 9: "toda página abre no topo, na ida, no voltar, no avançar e na recarga"; nasceu de um pedido para o site do Atlas e da restauração errada com as seções poupadas (`15`, seção 5.17, condição 2).
- **O que impede.** O voltar à lista na posição em que se estava, e com ele a volta do par lista e detalhe (a morfose de volta, T2).
- **A evidência no estudo.** `01-conceitos.md`, conceito 20 (a lista que vira o detalhe).
- **Lei/ética.** Escolha do Atlas. O comportamento esperado do voltar é a restauração [I].
- **A medida.** Não se aplica.
- **Gravidade e alívio.** **Baixa a média.** Restaurar a posição no voltar quando a página não tem seções poupadas; a página no topo fica obrigatória só junto da exceção da `15`, seção 5.17.
- **Marca.** C.

### T16 · O alvo de 44 px medido pela caixa, de 320 a 1024 px

- **A regra e o valor.** `16`, seções 2 e 3.6 (44 × 44 px de 320 a 1024 px, o 2.5.5 AAA, acima dos 24 px do 2.5.8 AA); "Não aumente a área de toque por pseudoelemento: a régua mede a caixa do elemento"; `02-regua.md`, bloco 1 (falha abaixo de 43,5 px de altura).
- **O que impede.** O vínculo de ícone fino e a navegação de traço mínimo, também na mesa estreita e no tablet até 1024 px; obriga a caixa visível a crescer quando só a área de acerto precisava crescer.
- **A evidência no estudo.** `00-relatorio.md`, seção 2.1 (o 44 × 44 "acima do mínimo de 24 × 24 CSS px do WCAG 2.2, 2.5.8").
- **Lei/ética.** O piso legal (24 px) fica; os 44 px são escolha do Atlas, com bom motivo.
- **A medida.** Penaliza sem ganho a área ampliada por pseudoelemento, que recebe o toque como a caixa [I, pela definição de alvo do WCAG].
- **Gravidade e alívio.** **Baixa.** A régua mede a área de acerto (o `elementFromPoint` numa grade em volta do elemento), e não a caixa.
- **Marca.** C (a regra); I (a leitura do alvo).

### T17 · O rosto da foto do cliente não recebe efeito

- **A regra e o valor.** `17`, seção 3.6: "A foto do cliente [...] Quase não se altera, e o rosto nunca: nenhum filtro, véu, grão, ampliação por IA nem restauração de rosto".
- **O que impede.** O deslocamento em shader sobre o retrato (a imagem que ondula sob o ponteiro, a troca entre retratos em canal RGB separado, a lente). O outro agente cobre a imagem; aqui, só o efeito técnico.
- **A evidência no estudo.** `03-fundos.md`, ficha 4.2 ("o vidro sobre a foto de uma pessoa real é filtro sobre o rosto, vedado").
- **Lei/ética.** Ética (a pessoa real não se deforma; na saúde, a norma do conselho). Não se afrouxa.
- **Gravidade e alívio.** **Baixa.** Contornar: o shader na passagem (a máscara, a dissolução em grão, o recorte que avança), nunca na deformação do rosto; o deslocamento livre no objeto, no lugar e na textura.
- **Marca.** C.

### T18 · Fora pela licença: o runtime do Spline, o Unicorn Studio, os shaders do Shadertoy, a LYGIA e o Book of Shaders

- **A regra e o valor.** `13`, seções 1, 9.4 e 10.0; `componentes/README.md`, seções 4 e 6 (o Shadertoy em CC BY-NC-SA 3.0 por padrão; a LYGIA, Prosperity; o Book of Shaders "veda o uso em qualquer produto").
- **O que impede.** A cena feita no Spline com o runtime dele; os fundos de shader prontos; as funções de ruído e de cor das bibliotecas de shader mais usadas.
- **A evidência no estudo.** `03-fundos.md`, seção 7 ("o sinal de template dos catálogos de shader prontos", entre o que o kit não cobre).
- **Lei/ética.** **Legal** (a licença). Não se afrouxa.
- **Gravidade e alívio.** **Baixa**, contornável: a cena desenhada no Blender (na lista) e exportada em glTF para o three.js; uma biblioteca própria de trechos GLSL com licença permissiva conferida no dia (L8).
- **Marca.** C.

### T19 · Nenhum pedido a outro domínio

- **A regra e o valor.** `15`, seções 2.1 e 5.12; `13`, seção 3.8, regra 2; `17`, seção 4; a régua: **0** pedido externo, falha.
- **O que impede.** O vídeo do Vimeo ou do Mux, a fonte comercial servida por assinatura (Adobe Fonts), a cena hospedada no Spline, o mapa 3D de terceiros, a CDN de imagem.
- **A evidência no estudo.** Não tratado.
- **Lei/ética.** **Privacidade** (o IP do visitante sai do país sem base declarada: `13`, seção 1; `17`, seção 4). Não se afrouxa.
- **Gravidade e alívio.** **Baixa**, contornável: tudo servido do domínio, com a licença de hospedagem própria da fonte comprada e o vídeo preparado (T10). O custo real é a falta das peças de T1 e de L7.
- **Marca.** C.

### T20 · Medidas de diagnóstico que pesam contra o 3D sem ganho

- **A regra e o valor.** `15`, seção 2.2 e seção 7: "Notas do perfil padrão: Desempenho ≥ 90 [...] Abaixo de 90, a causa fica registrada"; o Lighthouse desenha o WebGL em software ("a barbearia de exemplo, 87 a 89, pela compilação do 3D no desenho em software"; `08-desempenho.md`, seção 8: "O palco 3D da barbearia foi medido no SwiftShader, o desenho em software, que é o pior caso").
- **O que impede.** Nada reprova, mas o aviso do relatório de QA acusa todo site com 3D, por um custo que o aparelho com GPU não tem.
- **Lei/ética.** Escolha do Atlas.
- **A medida.** Penaliza sem ganho (o desenho em software não é o do visitante).
- **Gravidade e alívio.** **Baixa.** Medir o Lighthouse do site com 3D duas vezes, com a cena e com a reserva forçada, e registrar a diferença como custo da cena, e não como defeito.
- **Marca.** C.

### Outros, de gravidade baixa

| # | O limitante | Onde | A evidência | O alívio | Marca |
|---|---|---|---|---|---|
| T21 | A mola "superamortecida" da peça grande usa `bounce: -0.2`; o Motion limita a razão de amortecimento a 1, e o valor negativo vira amortecimento crítico | `base/lib/movimento.ts`, `mola.peca` | O comentário: "a peça grande, superamortecida" | `stiffness` e `damping` explícitos (ζ acima de 1), com teste | I (o limite do Motion, não conferido na versão) |
| T22 | O 3D carrega "com o navegador ocioso" numa regra, e "no primeiro sinal de intenção, não com o navegador ocioso" noutra | `09`, seção 7, condição 2; contra `13`, seção 3.1, regras 2 e 3, e `15`, seção 5.3 | A exceção da `13`, regra 3 ("só para o que é certo de ser usado") não diz se a cena de capa é "certa" | Escrever: a cena da primeira tela e a da próxima carregam no ocioso; as demais, pela aproximação da tela | C |
| T23 | O catálogo veda o `countUp.js` e o `odometer` porque "escrevem o texto a cada quadro"; a esteira manda o `lib/contar.ts`, que faz o mesmo e não existe na base (já na 03, A10) | `componentes/README.md`, seção 6; `13`, seção 3.9, item 5 | — | O `lib/contar.ts` na base, e o veto do catálogo trocado pela medida | C |
| T24 | Até duas famílias de fonte e `display: optional` quando a troca tardia pesa; a capa pode ficar na fonte do sistema na primeira visita (o outro agente cobre a tipografia) | `15`, seção 5.6, itens 2 e 5 | O caso do Inter (`15`, seção 5.6) | `optional` só no corpo; a fonte da capa em `swap` com `size-adjust` na reserva | C |

---

## B. O que não se afrouxa, e como se contorna

| A obrigação | Onde o kit a guarda | A técnica que parece barrada | Como se faz sem afrouxar |
|---|---|---|---|
| A pausa do que se move sozinho por mais de 5 s (WCAG 2.2.2; NBR 17225, 5.15.1) | `09`, seção 5, item 4; `14-funcionalidades/01-base-de-todo-site.md`, seção 15 | O laço contínuo do WebGL, do Rive e do vídeo | O laço lê `ambiente-pausado` e `data-fora` (`gestos/README.md`, passo 3) |
| Nada pisca mais de três vezes por segundo (2.3.1; 5.15.4) | `09`, seção 15.7 | A troca rápida de luz e o estroboscópio | A opacidade nunca a zero em menos de 600 ms (`09`, seção 14) |
| A versão reduzida de todo movimento (2.3.3, adotado; NBR 5.15.2) | `09`, seções 5, item 3, e 15.7; régua, bloco 2 | A cena presa, a inércia, o 3D | O estado final, a cena solta, a pose parada; o arraste 1:1 fica |
| O contraste no que se desenha (1.4.3; Lei 13.146/2015, art. 63) | `02-regua.md`, bloco 4 | O texto sobre vídeo e WebGL | Medido no pior trecho; ver a lacuna L5 (o movimento normal não se mede) |
| Nenhum pedido a outro domínio (privacidade) | `13`, seção 3.8; régua, bloco 5 | O vídeo hospedado fora, a fonte por assinatura, a cena do Spline | Tudo servido do domínio, com a política de T1 |
| A licença (direito autoral) | `componentes/README.md`, seções 3 e 4 | O shader do Shadertoy, o runtime do Spline | O Blender e o glTF; os trechos GLSL de licença permissiva |
| O rosto real sem efeito (ética; norma do conselho) | `17`, seção 3.6 | O shader de deslocamento no retrato | O efeito na passagem, nunca no rosto |
| Nenhum som automático (1.4.2) | `16`, seção 3.12; `08-peca-assinatura.md`, seção 6 | A trilha da marca | O som ligado pela pessoa, com pausa e volume |

---

## C. As medidas que penalizam o premium sem ganho para quem visita

| Medida | Onde | Por que penaliza | O ajuste | Marca |
|---|---|---|---|---|
| A navegação a 3 batidas, que conta o commit do roteador | `15`, seções 2.4 e 5.18; `08-desempenho.md`, seção 11 | A página densa reprova sem efeito nenhum; a cortina que cobre o commit não conta | O pior intervalo com a cortina, ou 4 batidas só no quadro do commit (decisão dos sócios) | C/I |
| O pé da tela no celular conta como quadro parcial | `08-desempenho.md`, seção 11, item 8 | Defeito do Chrome sem janela, e não do site | Descartar o `Swap skipped.` sozinho | C |
| A régua dos quadros cega à GPU | `02-regua.md`, seção 12 | Não penaliza: deixa passar o shader caro, e o celular paga | O tempo de GPU do rastro como aviso; o aparelho real com ferramenta | C |
| A política de conteúdo sem o bloco do WASM e do `blob:` | `13`, seção 5 | Reprova o recurso do próprio domínio, sem dizer a causa | O bloco por técnica (T1) | C/I |
| A conferência da escala contra o tamanho calculado pela largura | `02-regua.md`, seção 15, falha (a) | Reprova a técnica do título que enche a linha | O token de razão (T14) | C |
| O alvo medido pela caixa | `16`, seção 3.6; régua, bloco 1 | Reprova a área de acerto ampliada | Medir a área de acerto (T16) | C/I |
| O armazenamento zero, inclusive da preferência pedida | Régua, bloco 5 | Reprova o recurso de acessibilidade que a pessoa ligou | A chave de preferência após interação (T9) | C |
| O Lighthouse com WebGL em software | `15`, seções 2.2 e 7 | O aviso acusa o custo que o aparelho com GPU não tem | A medida com e sem a cena (T20) | C |

**O que não penaliza, e fica:** a ausência de teto de bytes (`15`, seção 2.1); a barreira do travamento no aparelho médio (uma tarefa acima de 1 s, 3 s de bloqueio somado, 10% dos quadros da rolagem acima de 100 ms, a primeira tela em 10 s; `regua.mjs`, linha 64), que conta o 3D carregado no ocioso porque espera 3 s depois do `load` (linha 357), o que é o custo real para quem visita; e o título legível no primeiro quadro (`09`, seção 2; `15`, seção 5.1), que a evidência sustenta: "uma entrada que começa do vazio entrega ao visitante, nos primeiros 50 ms, um papel em branco" (`04-percepcao-e-lacunas.md`, A1). O pré-carregador com contagem e o título que se revela do nada continuam fora, por evidência, e não por veto.

---

## D. As lacunas: o que falta para fazer essas técnicas com segurança

| # | A lacuna | Por que faz falta | Onde entraria | Marca |
|---|---|---|---|---|
| L1 | **O bloco da política de conteúdo por técnica**, com o caso na autoconferência da régua (T1) | O primeiro Rive, o primeiro `.glb` comprimido e o primeiro HLS reprovam sem pista | `13`, seção 5; `base/next.config.ts`; `base/ferramentas/gerar-htaccess.mjs`; `qualidade/regua/autoconferencia.html` | C/I |
| L2 | **As peças de base das técnicas liberadas:** a ilha da cena 3D (o `Canvas` com o `frameloop` ligado à pausa e ao `data-fora`, a perda de contexto, a reserva no lugar), o provedor do Lenis (as âncoras, o `data-lenis-prevent`, o teclado), o esqueleto da cena presa em `gsap.matchMedia` (o reduzido, a tela baixa, o zoom de 200%), a ilha do vídeo (a pausa, o fora da tela, o `saveData`, o pôster) e o `ControleDoMovimento`, hoje só em `gestos/`. A base não traz nenhuma (`base/components/ilhas/`: `ao-topo`, `entrada-da-pagina`, `menu-celular`, `navegacao`, `revelacao`); `13`, seção 10.0: "Nenhum entra na base" | Cada site escreve de novo, em prosa, o que a `09`, seção 15, descreve; e a ferramenta de unicidade conta como cópia o esqueleto levado de um site a outro, porque só desconta "o que é de fábrica (a base do kit)" (`base/ferramentas/unicidade.mjs`, cabeçalho): na base, ele não contaria | `base/components/ilhas/`, sem dependência instalada (o `import()` dinâmico só no site que usa) | C |
| L3 | **A transição de página com saída**, a receita e o pacote na lista aprovada, medidos (T2) | Hoje não há mecanismo para a técnica que o kit libera | `09`, seção 15.4; `13`, seções 3.7 e 10.0 | C |
| L4 | **A medida no aparelho real com ferramenta:** o `quadros.mjs` num Android pela depuração remota e o tempo de GPU do rastro como aviso (T4) | O que pesa na GPU passa no laboratório; o aparelho real é uma lista de conferência à mão | `qualidade/regua/quadros.mjs`; `08-desempenho.md`, seção 8 | C/I |
| L5 | **O contraste sobre mídia em movimento:** as passagens que medem o contraste (2 e 3) rodam com movimento reduzido (`02-regua.md`, seção 4), com o vídeo no pôster e o 3D na pose final; o texto sobre o vídeo que toca não se mede | O 1.4.3 é lei, e o pior quadro do vídeo pode ficar abaixo de 4,5:1 sob o título | Uma sonda que fotografa N quadros da cena com movimento normal e mede o pior trecho, em `qualidade/regua/contraste.mjs` | C (as passagens); I (o risco) |
| L6 | **O pôster assado da cena:** a captura da cena WebGL no build como reserva, no mesmo tamanho (T13) | A reserva dobra o trabalho de cada cena, e o único precedente é de um site | `base/ferramentas/`, com o Playwright da régua | C |
| L7 | **O preparo do vídeo:** o `ffmpeg` na lista para o site (não só para as capturas), as versões por largura, o pôster, a versão de rolagem e o HLS do próprio domínio (T10) | Sem ele, o vídeo de capa no celular é o arquivo inteiro, e o vídeo de rolagem não se faz | `08-imagem-e-fotografia.md`, seção 9; `ferramentas/` | C |
| L8 | **Os trechos de shader com licença conferida** (o ruído, o grão, a dissolução, a correção de cor) e a receita do pós-processamento medido (T18) | Os acervos de shader mais usados estão vetados pela licença, e cada site reescreve o ruído | `componentes/` ou `base/lib/glsl/`, com o `LICENCA-<origem>.txt` | I (a licença de cada trecho, a conferir no dia) |
| L9 | **Os tokens e o esqueleto da cena:** a base só tem os tokens da interface; a cena tem "a duração e a curva do roteiro" (`09`, seção 2), sem modelo de linha do tempo, de faixa de duração nem de curva da marca | A coreografia sai do zero em cada site, sem o sistema que o estudo pede para a interface | `base/app/movimento.css` (um bloco "cena"); `esteira/modelos/identidade.md`, o roteiro de movimento | C |
| L10 | **A receita do som** (a Web Audio, o arquivo sob demanda, o volume, a pausa, a preferência lembrada) e a biblioteca na lista, se houver (T11; já na 02, L7, como regra que falta) | A técnica fica implicitamente vedada fora do Completo | `09`, uma seção 15.8; `13`, seção 10.0 | C |
| L11 | **O utilitário de arraste próprio** (o gesto 1:1, o elástico, a soltura pela velocidade), para quem não usa o Motion completo (T6, T7) | A `09`, seção 16, pede o gesto, e nem a base nem o Motion mínimo o fazem | `base/lib/movimento.ts` ou `base/lib/arraste.ts`, com teste | C |
| L12 | **A calibração da régua dos quadros com técnicas premiadas:** a régua foi calibrada com o site do Atlas e as demos; nenhuma célula com GSAP ligado à rolagem, Lenis, three.js com React Three Fiber ou Rive (as demos usam motores próprios) | O limiar de 95% e o de 3 batidas não têm medida com as técnicas liberadas em 08.11.2026 | `02-regua.md`, seção 6; uma página de teste por técnica na autoconferência | C (a calibração lida); I (a falta de casos) |

---

## E. A contagem

- **Limitantes:** 24 (T1 a T24). **C, 16** (T3, T5, T7, T10, T11, T12, T13, T14, T15, T17, T18, T19, T20, T22, T23, T24); **C/I, 7** (T1, T2, T4, T6, T8, T9, T16); **I, 1** (T21).
- **Lacunas:** 12 (L1 a L12). **C, 7** (L2, L3, L6, L7, L9, L10, L11); **C/I, 4** (L1, L4, L5, L12); **I, 1** (L8).
- **Total:** 36 itens; **23 C**, **11 C/I** e **2 I**.
- **Não conferido:** o comportamento de cada navegador e de cada biblioteca sob a política de T1 (a conferir no protocolo de risco, no Chrome, no Safari e no Firefox do piso: `13`, seção 1); o limite da razão de amortecimento do Motion na versão instalada (T21); a leitura jurídica da preferência gravada (T9), a confirmar com advogado.
