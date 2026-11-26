---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "Estudo da esteira do Atlas Digital, 10.11.2026."
---

# 01 · Os vinte conceitos de ofício e a percepção premium

> Estudo da esteira do Atlas Digital, 10.11.2026. Escopo: vinte conceitos de tipografia, leiaute, cor, interação e movimento, lidos para os sites de pequenos negócios (saúde, beleza, serviços locais) feitos em Next.js 16.3.8, React 19.2.8 e Tailwind CSS 4.3. Pergunta: o que cada conceito faz pela atenção, pelo valor percebido, pela usabilidade e pela recomendação, quanto custa, e se o kit já o cobre.
>
> **Como ler os números.** Cada número leva a fonte numerada (seção "Fontes", no fim) e a classe:
> - **(E) especificação:** W3C, WHATWG, CSS WG, Core Web Vitals, WCAG, e a documentação do padrão e da implementação (MDN, com os dados de compatibilidade; os guias dos navegadores; a documentação do Next.js, do React e do Tailwind sobre o próprio comportamento);
> - **(H) heurística:** manuais de estilo, Bringhurst, Butterick, NN/g, Material, HIG; a pesquisa revisada por pares entra aqui, marcada "pesquisa";
> - **(O) opinião:** blog, designer, habilidade de terceiros.
>
> Todo número foi lido na fonte aberta nesta pesquisa, em 10.11.2026. O que não se conseguiu abrir está marcado **não conferido**. Os números que o kit já traz e que não foram reabertos aqui aparecem como "número do kit".
>
> **A nota de referência** é a nota Atlas: o júri do Awwwards (design 40, usabilidade 30, criatividade 20, conteúdo 10), com `nota Atlas = 9 + 2 × (júri − 7,7)` (`producao/qualidade/11-design-e-anti-ia.md`, seção 11.8). O desempenho e a acessibilidade não entram na conta: são portões da régua (`producao/qualidade/02-regua.md`). Em cada conceito, "critério do júri" diz onde ele pesa.
>
> **Nada foi alterado** no projeto além deste arquivo. O site da cliente (`app/`, `components/`, `direcao/`) só foi lido, e só no `app/layout.tsx`, para conferir o `viewportFit`.

---

## Tabela-resumo

| # | Conceito | Veredito | Condição | Critério do júri | Coberto pelo kit? |
|---|---|---|---|---|---|
| 1 | Kerning | **Beneficia** | `font-kerning: normal` nos títulos de exibição; o par manual só no logotipo e no título da capa | Design | **Parcial:** o recurso `kern` sobrevive ao recorte (`05-tipografia.md`, seção 5); não há regra de `font-kerning` nem de ajuste manual |
| 2 | Tracking | **Beneficia** | Fechar no título grande, abrir na caixa-alta pequena, zero no corpo; nunca abrir minúscula corrida | Design | **Sim** (`05-tipografia.md`, seção 7; `16-acessibilidade.md`, seção 3.8). Lacuna: o espaçamento desliga as ligaduras opcionais |
| 3 | Leading | **Beneficia** | 1,5 ou mais no corpo; 0,9 a 1,1 no título grande, com o teste do WCAG 1.4.12 | Design, usabilidade | **Sim** (`05-tipografia.md`, seções 6.0 e 7) |
| 4 | x-height | **Beneficia** | Escolher e dimensionar o corpo pela altura de x, e não pelo `font-size`; casar a reserva por `font-size-adjust` | Usabilidade, design | **Parcial:** só no pareamento (`05-tipografia.md`, seção 2.2, item 3) |
| 5 | Line length | **Beneficia** | 45 a 75 caracteres no corpo; nunca acima de 80 | Usabilidade, conteúdo | **Sim** (`05-tipografia.md`, seção 8; a régua conta letra a letra) |
| 6 | Widow | **Beneficia** | `text-wrap: balance` nos títulos, `pretty` nos parágrafos; nunca `<br>` fixo | Design | **Sim** (`05-tipografia.md`, seção 8) |
| 7 | Tabular numbers | **Beneficia** | Em horário, preço, tabela e número que muda; nunca em número solto no texto | Usabilidade, design | **Sim** (`05-tipografia.md`, seções 2.2 e 8; `claude/skills/break-ui/CATALOG.md`) |
| 8 | Optical centre | **Beneficia** | A capa centrada um pouco acima do meio; o ícone e o texto do botão centrados pela massa | Design | **Lacuna** (o kit só trata do tamanho óptico da fonte) |
| 9 | Layout shift | **Piora** (o deslocamento) | Evitar sempre: CLS de 0,05 na carga (o portão do kit) | Usabilidade (e portão) | **Sim** (`15-desempenho.md`, seções 2.1 e 5.10) |
| 10 | Touch target | **Beneficia** | 44 × 44 px em todo alvo de 320 a 1024 px, com o espaço entre alvos | Usabilidade (e portão) | **Sim** (`16-acessibilidade.md`, seções 2 e 3.6). Lacuna: o espaço entre alvos e a largura medida à mão |
| 11 | Safe area | **Beneficia** | Com `viewportFit: "cover"`, recuo `env(safe-area-inset-*)` em tudo que é fixo ou encosta na borda | Usabilidade, design | **Parcial** (`13-tecnologia-e-estrutura.md`, seção 6; `07-composicao.md`, seção 3) |
| 12 | OKLCH | **Beneficia** | A paleta e as variações de estado em OKLCH, dentro do sRGB, com o P3 só como acréscimo | Design | **Sim** (`06-cor-forma-e-superficie.md`, seções 2 e 9) |
| 13 | Affordance | **Beneficia** | Todo controle parece controle sem o ponteiro em cima: o vínculo sublinhado, o botão com forma | Usabilidade, design | **Parcial** (`09-movimento.md`, seção 13; os estados em `16-acessibilidade.md`); falta a regra do sinal em repouso |
| 14 | Combobox | **Indiferente** | Só para lista longa com busca (o painel); no site público, rádios, botões ou `<select>` | Usabilidade | **Lacuna** (o formulário usa rádios ou `<select>`: `14-funcionalidades/02-formulario.md`) |
| 15 | Progressive disclosure | **Beneficia** | Um nível, no máximo dois; o essencial à vista, o detalhe atrás de um `<details>` ou de um passo | Usabilidade, conteúdo | **Parcial** (`16-acessibilidade.md`, seções 3.1 e 3.14; `09-movimento.md`, seção 11) |
| 16 | Optimistic update | **Piora** na reserva; **beneficia** no painel | Só em ação reversível e de baixo risco; nunca na confirmação da consulta | Usabilidade | **Lacuna** |
| 17 | Origin-aware animation | **Beneficia** | O que abre cresce do gatilho; o modal, do centro | Design, usabilidade | **Sim** (`09-movimento.md`, seção 3; `claude/skills/review-animations/`) |
| 18 | Stagger | **Beneficia** | Grupos pequenos, intervalo curto, total curto, uma vez por visita e nunca bloqueando a ação | Criatividade, design | **Sim** (`09-movimento.md`, seção 2; `review-animations/STANDARDS.md`) |
| 19 | Interruptible animation | **Beneficia** | Transição de CSS ou mola em tudo que a mão dispara; keyframe só na entrada | Usabilidade, design | **Sim** (`09-movimento.md`, seção 5, item 12, e seção 8; `review-animations/`) |
| 20 | Shared element transition | **Beneficia**, com freio | Um momento por site (a lista que vira o detalhe), com `default="none"` e a régua dos quadros | Criatividade, design | **Parcial** (`09-movimento.md`, seção 8; `13-tecnologia-e-estrutura.md`, seção 3.7; `15-desempenho.md`, seção 5.15): não há receita do elemento compartilhado |

---

## Parte I · A letra

### 1. Kerning (o ajuste entre pares de letras)

- **O que é.** O ajuste do espaço entre pares específicos de letras (o "AV", o "Te", o "LT"), gravado pelo desenhista na tabela de pares da fonte. Difere do tracking, que muda todos os pares (Butterick [13], H).
- **O princípio.** O olho lê a cor da linha, a densidade uniforme de preto e branco. Um par com folga desigual vira um buraco, e o buraco cresce com o corpo: no título de 120 px, um "Te" sem ajuste lê como duas palavras.
- **Como aplicar.**
  - O padrão do CSS é `font-kerning: auto`, e a especificação deixa o motor decidir ([16], E). A MDN registra que "some browsers will disable kerning on small fonts" ([18], E). Nos títulos, declare `font-kerning: normal` (obriga o uso da tabela).
  - O recorte da fonte mantém o recurso `kern` (o comando do kit em `05-tipografia.md`, seção 5).
  - Butterick: "Always use kerning" ([13], H).
- **Derivados.**
  - **Kerning de exibição, à mão.** No título da capa e no logotipo em texto, o par problemático se corrige com um `<span>` e `margin-inline` em `em` (o kit permite ajuste tipográfico em `em`, `07-composicao.md`, seção 3). Efeito distinto: só aparece em 80 px ou mais, e é onde o júri olha.
  - **Kerning com caixa-alta.** O par de maiúsculas ("AVA") se resolve melhor pelo tracking positivo do rótulo (conceito 2), e não por par: **funde-se** ao tracking.
- **Efeito no site.** Pequeno no corpo, visível no título grande: o título "Livre de dieta." a 140 px com um par aberto parece amador para o jurado de design. Pesa no valor percebido, não na conversão.
- **Custo e risco.** Nenhum de desempenho. O ajuste manual quebra quando o texto muda (a manutenção do cliente) e não acompanha a troca de fonte.
- **Contexto.** Vale em todo título de exibição, na mesa e no celular. Indiferente no corpo de 16 a 18 px.
- **Quando quebrar.** Nunca se desliga (`none`) em texto latino; só em fonte monoespaçada de dado, onde o par muda o alinhamento.
- **Veredito: beneficia**, com `font-kerning: normal` nos títulos e o ajuste manual só no título da capa e no logotipo em texto.
- **Critério do júri:** design (40).
- **Kit:** parcial. Proposta: uma linha em `05-tipografia.md`, seção 8, com `font-kerning: normal` nos papéis de exibição e o ajuste do par na conferência do espécime.

### 2. Tracking (o espaçamento entre letras)

- **O que é.** O espaço acrescentado ou tirado entre todas as letras de um trecho (`letter-spacing`). Butterick: "Unlike kerning, which affects only designated pairs of letters, letterspacing affects every pair" ([12], H).
- **O princípio.** A fonte é espaçada para um corpo de leitura; ampliada, a folga cresce na mesma proporção e o título fica frouxo; reduzida, as letras se encostam. Daí o tracking que acompanha o tamanho: a fórmula do autor do Inter é `a + b × e^(c × z)`, com a = −0,0223, b = 0,185, c = −0,1745 e z = o corpo em px ([24], H, do autor da fonte).
- **Como aplicar.**
  - Um token por papel, `--text-<papel>--letter-spacing` no `@theme`, como o kit já faz (`05-tipografia.md`, seção 6.0, item 7).
  - Os utilitários do Tailwind 4: `tracking-tight` vale −0,025 em, `tracking-tighter` −0,05 em ([74], E).
  - Teste de piso: o WCAG 1.4.12 exige que nada se perca com o espaçamento entre letras de 0,12 vez o corpo ([4], E).
- **Derivados.**
  - **Tracking negativo em título grande.** Fecha de −0,01 a −0,03 em conforme a fonte (a fórmula do Inter dá ~−0,022 em acima de 32 px [24]). Efeito: o título vira bloco, a "cara de cartaz" dos premiados. O piso do kit, −0,04 em, é número do kit (Impeccable), não conferido aqui.
  - **Tracking positivo em caixa-alta e versalete.** Butterick: "always add 5–12% extra letterspacing to text in all caps or small caps", no CSS "0.05em to 0.12em" ([12], H). Efeito distinto: o rótulo pequeno (o sobretítulo, o "CRN-4") ganha ar de selo e se lê.
  - **Tracking em minúscula corrida.** Butterick: "Lowercase letters don't ordinarily need letterspacing" ([12], H). É o erro típico do "premium de template" (o subtítulo espaçado). **Piora.**
  - **O efeito colateral nas ligaduras.** A CSS Text 4: quando o espaço efetivo entre dois caracteres não é zero, por `letter-spacing`, "user agents should not apply optional ligatures" ([17], E). Num título com tracking negativo, o "fi" e o "fl" da fonte somem. Implementação distinta: se a fonte da marca tem ligadura de desenho que a direção quer ver no título, use `font-feature-settings: "liga" 1` no papel, que tem precedência ([17], E). Lacuna do kit.
- **Efeito no site.** Alto no valor percebido: o título bem fechado e o rótulo bem aberto são os dois sinais mais baratos de tipografia cuidada.
- **Custo e risco.** Nenhum de desempenho. Risco de acessibilidade se o espaço do usuário (1.4.12) quebra o título fechado (o texto que transborda); risco de "cara de template" no sobretítulo em caixa-alta espaçada repetido em toda cena (a marca M1 do kit, `09-movimento.md`, seção 5, item 13, vale também para a tipografia).
- **Contexto.** A San Francisco abre no título, o Inter fecha (a tabela da Apple citada pelo kit, `05-tipografia.md`, seção 7; não reaberta aqui). No celular, o título menor pede menos fechamento: o token fluido acompanha o `clamp()`. Público idoso: nunca fechar o corpo.
- **Quando quebrar.** A fonte de exibição já espaçada para o grande (com eixo `opsz` ou instância "Display") não pede tracking: o tamanho óptico faz o trabalho (`05-tipografia.md`, seção 5).
- **Veredito: beneficia**, fechado no título, aberto na caixa-alta pequena, zero no corpo.
- **Critério do júri:** design (40).
- **Kit:** sim (`05-tipografia.md`, seção 7). Lacuna: a regra das ligaduras.

### 3. Leading (a entrelinha)

- **O que é.** A distância vertical entre as linhas (`line-height`). O nome vem das tiras de chumbo entre as linhas na composição em metal (Butterick [11], H).
- **O princípio.** A entrelinha guia o olho de volta ao começo da linha seguinte; curta, as linhas se confundem; longa, o parágrafo se desfaz em linhas soltas.
- **Os números.**
  - Butterick: "between 120% and 145% of the point size" ([11], H).
  - WCAG 1.4.8 (AAA): "at least space-and-a-half within paragraphs" ([3], E).
  - WCAG 1.4.12 (AA): o conteúdo sobrevive à entrelinha de 1,5 vez o corpo e ao espaço depois do parágrafo de 2 vezes ([4], E).
  - O autor do Inter: "line height = 1.4 × z" na métrica dinâmica ([24], H).
- **Como aplicar.** O token `--text-<papel>--line-height` (o kit, `05-tipografia.md`, seção 6.0); `leading-none` vale 1 no Tailwind 4, e `leading-<n>` é múltiplo da escala de espaço ([77], E). A unidade `lh` (coberta pelo piso do kit, `13-tecnologia-e-estrutura.md`, seção 1) amarra o ritmo vertical à entrelinha.
- **Derivados.**
  - **Entrelinha apertada no título grande** (0,9 a 1,1). Efeito distinto: o título vira massa, e as ascendentes e descendentes quase se tocam, o desenho dos premiados. O teste do 1.4.12 decide se fica.
  - **Entrelinha aberta na leitura longa** (1,6 ou mais na página de A consulta, na Biblioteca). Efeito: conforto, e pesa no público idoso.
  - **O corte do espaço acima e abaixo da linha** (`text-box-trim`, Baseline 2026, desde agosto de 2026 [21], E). Implementação distinta: tira a meia-entrelinha que sobra acima da primeira e abaixo da última linha, e o texto alinha pela altura das maiúsculas ou pela altura de x com a borda da caixa ou da foto. **Funde-se** ao centro óptico (conceito 8) quando o uso é centrar o rótulo no botão.
- **Efeito no site.** Usabilidade direta na leitura longa; design no título.
- **Custo e risco.** Nenhum de desempenho. Entrelinha de título abaixo de 1 corta acento do português (o "Ê" maiúsculo na linha de baixo encosta no "g" de cima): conferir com o texto real, nunca com o "Lorem".
- **Contexto.** A fonte de altura de x grande pede entrelinha maior (conceito 4). A medida longa pede entrelinha maior (conceito 5).
- **Quando quebrar.** No título de uma palavra só, a entrelinha não existe: vale o ajuste óptico da caixa (`text-box-trim`).
- **Veredito: beneficia.**
- **Critério do júri:** design (40) e usabilidade (30).
- **Kit:** sim (`05-tipografia.md`, seções 6.0 e 7). Lacuna menor: `text-box-trim`, que ficou Baseline depois da reforma de 08.11.2026.

### 4. x-height (a altura de x)

- **O que é.** A altura das minúsculas sem ascendente nem descendente, medida pelo "x". A "fração de altura de x" é a razão entre ela e o corpo.
- **O princípio.** O tamanho percebido de uma fonte é o da altura de x, e não o do `font-size`: duas fontes a 16 px podem parecer de tamanhos diferentes.
- **Os números (pesquisa).**
  - Legge e Bigelow (2011): a faixa de leitura fluente vai de ~0,2° a 2° de altura de x; a 40 cm, de 1,4 mm a 14 mm; o consenso do tamanho crítico de leitura é 0,2° de altura de x ([25], H, pesquisa).
  - A mesma revisão relata Sheedy e colegas (2005): Verdana (fração 0,55) a mais legível e Times New Roman (0,45) a menos, no mesmo corpo ([25], H, pesquisa).
  - Sawyer e colegas (2025, resumo): o corpo pesou na velocidade; a altura de x só ajudou no corpo pequeno (248 contra 232 palavras por minuto) ([26], H, pesquisa; só o resumo lido).
- **Como aplicar.**
  - Escolher o corpo pela altura de x: compare as candidatas no espécime com a mesma altura de x, e não com o mesmo `font-size`.
  - `font-size-adjust` (Baseline 2024, desde julho de 2024 [19], E): `font-size-adjust: ex-height 0.5` ou `from-font` normaliza a altura de x entre a fonte da marca e a reserva. Com o `next/font/local`, a reserva métrica já é ajustada (`05-tipografia.md`, seção 4.3); o `font-size-adjust` serve quando a página mistura duas famílias no mesmo papel (a citação em serifada no meio do texto sem serifa).
  - A unidade `ex` mede a altura de x: um ícone em linha de `1ex` acompanha a minúscula.
- **Derivados.**
  - **Altura de x no corpo** (usabilidade): fração alta ajuda no celular e no público idoso; vale no corpo pequeno ([26]).
  - **Altura de x no pareamento** (design): duas famílias com altura de x parecida conversam (o kit, `05-tipografia.md`, seção 2.2, item 3). Efeito distinto: harmonia, e não legibilidade.
  - **Altura de x na reserva** (desempenho percebido): a reserva com outra altura de x faz o texto "crescer" na troca da fonte. **Funde-se** ao Layout shift (conceito 9).
- **Efeito no site.** Usabilidade para o público de saúde (idoso, leitura no celular); valor percebido no pareamento.
- **Custo e risco.** Nenhum de desempenho. Fonte de altura de x muito grande perde elegância no título (a serifada de luxo tem fração baixa de propósito): a regra vale para o corpo, não para o título.
- **Contexto.** Corpo de 16 px com fração 0,45 lê menor que 16 px com 0,53: no público idoso, suba o corpo ou escolha fração maior.
- **Quando quebrar.** No título de exibição, a fração baixa é escolha de caráter.
- **Veredito: beneficia**, no corpo e no pareamento.
- **Critério do júri:** usabilidade (30) e design (40).
- **Kit:** parcial. Proposta: na seção 2.2 de `05-tipografia.md`, comparar as candidatas de corpo pela altura de x medida.

### 5. Line length (a medida da linha)

- **O que é.** O número de caracteres por linha de texto corrido.
- **O princípio.** Na volta da linha longa, o olho perde a linha seguinte; na curta, a volta frequente quebra o ritmo.
- **Os números.**
  - Bringhurst: "Anything from 45 to 75 characters is widely regarded as a satisfactory length […] The 66-character line […] is widely regarded as ideal. For multiple column work, a better average is 40 to 50 characters" ([9], H).
  - Butterick: 45 a 90 caracteres, ou de duas a três vezes o alfabeto ([10], H).
  - WCAG 1.4.8 (AAA): "Width is no more than 80 characters or glyphs" ([3], E).
- **Como aplicar.** `max-w-[62ch]` é o ponto de partida do kit, com o aviso de que `ch` é a largura do zero e não de um caractere médio (`05-tipografia.md`, seção 8); a régua conta letra a letra e avisa acima de 80. A propriedade lógica `max-inline-size` vale para qualquer idioma ([22], E, o guia do Chrome a usa).
- **Derivados.**
  - **A medida do lide** (40 a 50, a medida das colunas múltiplas de Bringhurst [9]): o lide mais curto e maior lê como frase de cartaz. Efeito distinto: hierarquia.
  - **A medida no celular.** A 390 px, com corpo de 17 px, a linha fica em ~40 caracteres: abaixo do mínimo, e não há o que fazer além de não diminuir o corpo. Implementação: nunca reduzir o corpo para "caber mais".
  - **A medida da legenda e da nota** (curta, 30 a 40): **funde-se** à medida do lide.
- **Efeito no site.** Usabilidade de leitura e valor percebido de "editorial": a coluna estreita com margem larga é o desenho dos sites de revista.
- **Custo e risco.** Nenhum. Risco de composição: a coluna de 62ch numa tela de 1440 px sobra 60% de branco, que a direção precisa usar (a foto, a nota na margem), senão vira "o template centrado".
- **Contexto.** Leitura longa: 60 a 70. Compra rápida: a medida importa menos que a hierarquia.
- **Quando quebrar.** A frase de cartaz de uma linha (a capa) não é texto corrido.
- **Veredito: beneficia.**
- **Critério do júri:** usabilidade (30) e conteúdo (10).
- **Kit:** sim.

### 6. Widow (a viúva)

- **O que é.** Na composição impressa, a última linha de um parágrafo que cai sozinha no alto da página seguinte; Butterick nota que a viúva pode ter qualquer tamanho, "even a single word" ([15], H). Na web, o uso corrente é a palavra sozinha na última linha de um título ou parágrafo (a rigor, a "runt").
- **O princípio.** A linha de uma palavra quebra a forma do bloco e puxa o olho para o fim; no título, muda o sentido ("Livre de / dieta.").
- **Como aplicar.**
  - `text-wrap-style` (Baseline 2024, desde outubro de 2024 [20], E) aceita `auto | balance | stable | pretty | avoid-short-last-line` na CSS Text 4 ([17], E). A especificação: `pretty` e `avoid-short-last-line` são para o corpo, `balance` para títulos e legendas ([17], E).
  - O Chromium só equilibra até seis linhas: "it only works for six wrapped lines and under" ([22], E).
  - Tailwind: `text-balance` e `text-pretty` ([75], E).
  - Butterick: na web, a paginação não existe, e a viúva de página não é questão ([15], H).
- **Derivados.**
  - **Título equilibrado** (`balance`): as linhas ficam de tamanho parecido. Efeito: o título lê como bloco desenhado.
  - **Parágrafo sem a última linha curta** (`pretty`): acabamento de livro. A WebKit anunciou o `pretty` primeiro na Technology Preview ([23], E); o suporte no Safari 26, que o kit afirma, **não foi conferido** aqui.
  - **A quebra decidida pelo sentido.** No título da capa, a quebra é da direção: `<br>` só no texto fixo da capa da mesa, com o `balance` no celular. Implementação distinta, efeito distinto (o sentido, e não a forma).
  - **A órfã e a viúva de página** (`orphans`, `widows`): só na impressão e nas colunas. **Indiferente** num site de cliente.
- **Efeito no site.** Design: o título bem quebrado é sinal de cuidado que o jurado vê na primeira tela.
- **Custo e risco.** O `balance` em tudo custa no desenho da página; o guia do Chrome recomenda só nos títulos ([22], E). O `<br>` fixo quebra no celular e na tradução.
- **Contexto.** Todo título, todo dispositivo.
- **Quando quebrar.** O título que a direção quer em escada (a primeira linha curta e a segunda longa) não leva `balance`.
- **Veredito: beneficia.**
- **Critério do júri:** design (40).
- **Kit:** sim (`05-tipografia.md`, seção 8).

### 7. Tabular numbers (os algarismos tabulares)

- **O que é.** Algarismos de largura fixa, em oposição aos proporcionais: "Tabular figures are set on a fixed width" ([14], H). No CSS, `font-variant-numeric: tabular-nums` ([16], E; `tabular-nums` no Tailwind [76], E).
- **O princípio.** Em coluna, os algarismos se alinham na vertical; no número que muda, a largura não salta. Butterick: a escolha de figuras é separada da de lining ou oldstyle ([14], H).
- **Como aplicar.** No papel do dado (`--text-numero`), não no corpo. A fonte precisa ter o recurso `tnum`, e o recorte o mantém (`05-tipografia.md`, seções 5 e 8).
- **Derivados.**
  - **Horários da Agenda.** "13:00", "13:30", "14:00" alinhados na régua do dia e nos botões de horário. Efeito: a lista lê como grade, a escolha fica rápida.
  - **Preços e tabela de valores.** As casas decimais alinhadas. Efeito: confiança no número.
  - **Contador e número que muda** (o total que conta, a contagem regressiva). Sem `tnum`, a largura salta a cada quadro. **Funde-se** ao Layout shift (conceito 9) no efeito, e à região viva do `16-acessibilidade.md`, seção 3.11.
  - **Número grande de exibição** (o "32" de Quem atende). Aqui o tabular **piora**: a figura proporcional tem o desenho e o kerning certos. Implementação distinta: `proportional-nums` no papel de exibição.
  - **Data no texto corrido.** Indiferente; se a fonte tiver oldstyle, as figuras de estilo antigo no meio de minúsculas (o kit, `05-tipografia.md`, seção 8).
- **Efeito no site.** Usabilidade (a escolha do horário) e valor percebido (a precisão).
- **Custo e risco.** Nenhum. O risco é a fonte sem `tnum`: o utilitário não faz nada, e só a medida no navegador mostra (a régua do kit avisa).
- **Contexto.** Todo site com Agenda, preço ou tabela.
- **Quando quebrar.** No número de exibição solto.
- **Veredito: beneficia**, no dado; **piora** no número de exibição.
- **Critério do júri:** usabilidade (30) e design (40).
- **Kit:** sim.

---

## Parte II · O espaço e a tela

### 8. Optical centre (o centro óptico)

- **O que é.** O ponto que o olho lê como centro de uma área, que fica um pouco acima do centro geométrico. "The optical center of a rectangular region […] is slightly above the geometric center. (This is why mat board for photographs and artwork is usually slightly wider at the bottom.)" ([27], H).
- **O princípio.** Percepção: o objeto no meio exato de um quadro parece afundado. A causa não está assentada; o efeito é estável.
- **Os números.** Nenhuma especificação nem manual de estilo aberto aqui dá porcentagem. Um texto de ofício propõe o centro do bloco a ~45% da altura e o triângulo de "play" deslocado de 5 a 8% da largura para a direita ([28], **O**). Tratar como ponto de partida a ajustar no olho.
- **Como aplicar.**
  - **A capa centrada:** `padding-bottom` maior que o `padding-top` no bloco do título, ou `translate: 0 -5%` no conjunto, sempre na escala de 4 px do kit (`07-composicao.md`, seção 3).
  - **O texto no botão:** `text-box-trim: trim-both` com `text-box-edge: cap alphabetic` (Baseline 2026 [21], E) tira a folga da entrelinha e centra o rótulo pela altura das maiúsculas; sem ele, o rótulo parece baixo, sobretudo nas fontes com descendente longa.
  - **O ícone no botão redondo:** centrar a massa, e não a caixa (a seta, o "play", o "+" de traço desigual).
- **Derivados.**
  - **Centro óptico da página** (a capa, a 404, a tela de confirmação da reserva). Efeito: equilíbrio sem rigidez.
  - **Centro óptico do componente** (o rótulo e o ícone no botão, a letra no selo de 44 px). Implementação distinta (`text-box-trim`, o deslocamento do ícone); efeito distinto (o acabamento de produto que o jurado nota ao passar o ponteiro).
  - **A margem do livro** (a de baixo maior): **funde-se** ao centro óptico da página.
- **Efeito no site.** Design: é um dos sinais que separam o site "construído" do site "montado".
- **Custo e risco.** Nenhum de desempenho. O ajuste à mão em cada ícone é manutenção; o deslocamento de 5% aplicado em série vira marca (`09-movimento.md`, seção 5, item 13, aplicado ao leiaute).
- **Contexto.** Composição centrada (capa simétrica, confirmação). Na composição assimétrica dos premiados, vale a tensão, e o centro óptico entra só no componente.
- **Quando quebrar.** A composição que quer tensão põe o foco longe do centro (o próprio [27] trata do equilíbrio assimétrico).
- **Veredito: beneficia**, no componente sempre; na página, quando a composição é centrada.
- **Critério do júri:** design (40).
- **Kit:** **lacuna**. Proposta: em `07-composicao.md`, uma regra do centro óptico (a página e o componente) e o `text-box-trim` nos botões, na base.

### 9. Layout shift (o deslocamento de leiaute)

- **O que é.** O movimento inesperado de um elemento visível depois de desenhado. O CLS (Cumulative Layout Shift) é a maior "janela de sessão" de deslocamentos: deslocamentos com menos de 1 s entre si e até 5 s de janela ([7], E).
- **Os números.**
  - "Good CLS values are 0.1 or less. Poor values are greater than 0.25", medido no percentil 75 das cargas, mesa e celular separados ([7], E).
  - O deslocamento até 500 ms depois de uma entrada do usuário leva `hadRecentInput` e fica fora da conta ([7], E; o algoritmo na Layout Instability API [8], E).
  - O portão do kit é mais duro: 0,05 na carga (`15-desempenho.md`, seção 2.1).
- **O princípio.** O visitante mira e o alvo foge: toque no lugar errado, leitura perdida. O conteúdo que pula lê como site quebrado.
- **Como aplicar.**
  - Dimensão declarada em toda imagem e incorporação; `aspect-ratio` no contêiner.
  - A fonte com a reserva métrica ajustada (`next/font`); `font-display` do kit (`05-tipografia.md`, seção 4.2).
  - Animação só por `transform`: "use transform: scale()" e "transform: translate()" em vez de `width`, `height`, `top` ([7], E).
  - O que carrega tarde reserva o espaço com o esqueleto (`08-imagem-e-fotografia.md`, seção 8).
- **Derivados.**
  - **Na carga** (portão do kit, 0,05). Efeito: a primeira impressão.
  - **Na rolagem** (aviso do kit). Imagem preguiçosa sem dimensão.
  - **Na interação** (o acordeão, o "ver mais", o erro do formulário). Fica fora da conta pelos 500 ms ([7]), mas o visitante sente: o erro que aparece acima do botão empurra o botão para fora do dedo. Implementação distinta: o espaço do erro reservado, ou o erro abaixo do campo.
  - **Na fonte** (a troca da reserva): **funde-se** ao derivado da altura de x (conceito 4).
  - **No número que muda**: **funde-se** aos algarismos tabulares (conceito 7).
  - **Na barra do navegador do celular** (`100vh` que salta): `svh` e `dvh` (`13-tecnologia-e-estrutura.md`, seção 1). **Funde-se** à área segura (conceito 11) no efeito de "a tela que muda de tamanho".
- **Efeito no site.** Usabilidade direta; o júri de desenvolvimento lê o desempenho; a busca usa o CLS ([7]).
- **Custo e risco.** Evitar custa pouco; o risco é o efeito decidido que a régua lê como deslocamento (a entrada de cena com `top`).
- **Contexto.** Todo site; mais grave no celular, com rede lenta.
- **Quando quebrar.** O deslocamento pedido pelo usuário (abrir um `<details>`) é esperado; ainda assim, sem empurrar o alvo que ele vai tocar em seguida.
- **Veredito:** o deslocamento **piora**; a disciplina contra ele **beneficia**.
- **Critério do júri:** usabilidade (30); portão da régua.
- **Kit:** sim (`15-desempenho.md`, seções 2.1 e 5.10).

### 10. Touch target (o alvo de toque)

- **O que é.** A área que aceita o toque ou o clique de um controle.
- **Os números.**
  - WCAG 2.5.8 (AA): "at least 24 by 24 CSS pixels", com exceções, entre elas o espaçamento (o círculo de 24 px centrado no alvo pequeno não cruza outro alvo) e o vínculo no meio do texto ([1], E).
  - WCAG 2.5.5 (AAA): "at least 44 by 44 CSS pixels" ([2], E).
  - Apple: tamanho padrão 44 × 44 pt e mínimo 28 × 28 pt no iOS; "about 12 points of padding around elements that include a bezel", "about 24 points" sem moldura ([29], H); "a button needs a hit region of at least 44x44 pt" ([30], H).
  - Android: "at least 48dp x 48dp. Larger is even better" ([32], H). A página do Material 3 sobre o alvo **não foi conferida**; vale a do Android.
  - NN/g: "at least 1cm × 1cm (0.4in × 0.4in)" ([33], H).
- **O princípio.** Fitts: o tempo para acertar cresce com a distância e cai com o tamanho. O dedo cobre 1 cm; o erro de toque vira frustração e abandono da reserva.
- **Como aplicar.** `min-h-11 min-w-11` (44 px); o ícone pequeno no centro do botão de 44 px; a lista em linha com `-my-2.5 py-2.5` (o kit, `16-acessibilidade.md`, seção 3.6).
- **Derivados.**
  - **O alvo do botão de ícone** (o fechar, o menu, o WhatsApp do cabeçalho). Implementação: o botão tem 44 px, o desenho não.
  - **O espaço entre alvos** (os dias e os horários da Agenda em grade). A Apple pede folga, não só tamanho ([29]). Implementação distinta: `gap-2` ou mais entre botões vizinhos. **Lacuna do kit:** a régua mede só a altura da caixa.
  - **O alvo do vínculo em texto corrido.** Dispensado pelo 2.5.8 ([1]); ainda assim, no celular, o vínculo isolado numa linha própria ganha a altura de 44 px.
  - **A zona do polegar** (a ação no terço de baixo da tela do celular). Efeito distinto (o alcance, e não o tamanho); o kit já pôs a ação da capa a 78% da primeira tela (Estado do `CLAUDE.md`, rodada 1 do celular). Não há número aberto aqui sobre a zona: **não conferido**.
  - **A área de toque invisível por pseudoelemento.** O kit a veda porque a régua mede a caixa (`16-acessibilidade.md`, seção 3.6). **Funde-se** ao alvo do botão de ícone.
- **Efeito no site.** Usabilidade e conversão na Agenda; o público idoso e o toque com uma mão.
- **Custo e risco.** Nenhum de desempenho. Risco de desenho: o botão de 44 px em todo lugar pesa a composição na mesa; o kit limita a regra a 320–1024 px.
- **Contexto.** Celular e toque, sempre. Mesa com ponteiro fino: 24 px basta pelo AA ([1]), e o kit o permite acima de 1024 px.
- **Quando quebrar.** Nunca abaixo de 24 px; o vínculo no meio do texto é a exceção da norma.
- **Veredito: beneficia.**
- **Critério do júri:** usabilidade (30); portão da régua.
- **Kit:** sim; lacuna no espaço entre alvos e na largura (conferida à mão).

### 11. Safe area (a área segura)

- **O que é.** O retângulo da tela que não fica sob o recorte da câmera, os cantos arredondados, a barra de início e as barras do sistema. A Apple: "Respecting the safe area is essential to make sure system UI and hardware features like the Dynamic Island don't obstruct content and controls" ([31], H).
- **A especificação.**
  - As quatro variáveis `safe-area-inset-top`, `-right`, `-bottom` e `-left`, do tipo `<length>` ([34], E; CSS Environment Variables 1, rascunho de 03.11.2026).
  - `viewport-fit` na meta de viewport (CSS Round Display [35], E). Sem `cover`, o Safari deixa a página dentro da área segura, com faixas nas bordas; com `cover`, a página vai de borda a borda e o autor responde pelos recuos ([36], E).
  - `env()` é Baseline, amplamente disponível ([37], E).
  - `interactive-widget` (`resizes-visual`, `resizes-content`, `overlays-content`) diz o que o teclado virtual faz com a viewport ([38], E); o Next aceita `interactiveWidget` e `viewportFit` no `export const viewport` ([39], E). O site da cliente já declara `viewportFit: "cover"` (`app/layout.tsx`, linha 30).
- **O princípio.** A peça de borda a borda (a foto em sangria, o campo de cor) é o desenho premium no celular; sem o recuo, o texto e o botão passam sob o recorte ou sob a barra de início.
- **Como aplicar.** `padding-inline: max(1.5rem, env(safe-area-inset-left))` no envelope (o kit, `13-tecnologia-e-estrutura.md`, seção 6); na barra fixa do pé, `padding-bottom: max(1rem, env(safe-area-inset-bottom))`; no cabeçalho fixo, `env(safe-area-inset-top)`.
- **Derivados.**
  - **A barra de ação fixa no pé** (o "Agendar a consulta" do celular). Implementação: o recuo de baixo. Efeito: o botão não briga com o gesto de voltar ao início. Ligado ao WCAG 2.4.11, que pede o foco não encoberto por inteiro por conteúdo do autor ([5], E): a barra fixa não pode cobrir o campo focado.
  - **A sangria lateral na horizontal** (o recorte do iPhone na lateral). Implementação: os recuos de esquerda e direita, que o kit marca como pendentes no Atlas (`13-tecnologia-e-estrutura.md`, seção 6).
  - **O teclado virtual e o formulário** (`interactive-widget`). Efeito distinto: o campo e o botão de enviar continuam à vista com o teclado aberto. Lacuna do kit.
  - **A cor por trás da área segura** (`themeColor`, o fundo do `<html>`): **funde-se** às superfícies do navegador do kit (`06-cor-forma-e-superficie.md`, seção 11).
- **Efeito no site.** Design (a sangria verdadeira no celular) e usabilidade (o botão alcançável).
- **Custo e risco.** Nenhum de desempenho. Risco: esquecer um elemento fixo; só se confere no aparelho ou no simulador com recorte.
- **Contexto.** iPhone com recorte e Android com barra de gestos; na mesa, as variáveis valem 0.
- **Quando quebrar.** Sem `viewportFit: "cover"`, a área segura é do navegador, e os recuos são inúteis; a escolha é da direção: ou a sangria com os recuos, ou nenhum dos dois.
- **Veredito: beneficia**, com `cover` e os quatro recuos onde há peça fixa ou de borda.
- **Critério do júri:** usabilidade (30) e design (40).
- **Kit:** parcial. Lacuna: a barra do pé, o teclado (`interactive-widget`) e o foco não encoberto pela barra fixa.

### 12. OKLCH

- **O que é.** Um espaço de cor cilíndrico sobre o Oklab: luminosidade (L), croma (C) e matiz (h), na função `oklch()` do CSS Color 4 ([40], E; Candidate Recommendation Draft de 03.11.2026).
- **O princípio.** A luminosidade é perceptual: mudar o matiz quase não muda a claridade aparente, e os degraus de uma rampa ficam previsíveis (o kit, `06-cor-forma-e-superficie.md`, seção 2). O algoritmo de mapeamento de gama do CSS Color 4 trabalha em OkLCh ([40], E).
- **Os números.** `oklch()` é Baseline amplamente disponível, "available across browsers since May 2023" ([41], E). O Tailwind 4 publica a paleta em `oklch()` ([43], E). O OKLCH escreve cores P3 que o sRGB não tem ([42], O).
- **Como aplicar.** Os tokens em `oklch()` no `@theme`; os estados pela cor relativa (`oklch(from var(--acao) calc(l - 0.08) c h)`); o degradê `in oklch` (o kit, seção 9).
- **Derivados.**
  - **A rampa de neutros tingidos** (o creme ao oliva). Efeito: a página "da marca", sem o cinza neutro de template.
  - **As variações de estado** (hover, pressionado, desabilitado) pela cor relativa. Implementação distinta, efeito de coerência. **Funde-se** em parte à affordance (conceito 13), pelo estado visível.
  - **A cor P3** (o acento mais saturado nos aparelhos que o mostram), com `@media (color-gamut: p3)` e a reserva sRGB. Efeito distinto: a cor que "salta" no iPhone. Risco: a cor fora da gama vira outra no monitor sRGB, e o contraste medido muda.
  - **O degradê sem a faixa cinza do meio** (`in oklch` ou `in oklab`). **Funde-se** às texturas e degradês do kit (`06-cor-forma-e-superficie.md`, seção 9).
- **Efeito no site.** Design: a paleta com claridade coerente lê como sistema; a cor de marca fiel ao logotipo.
- **Custo e risco.** Nenhum de desempenho. Risco de contraste: o contraste do WCAG se mede em sRGB; a cor P3 precisa do par medido na reserva.
- **Contexto.** Todo site.
- **Quando quebrar.** A cor do logotipo em hexadecimal, dada pela cliente, entra como veio e é medida em OKLCH; não se "corrige" a marca.
- **Veredito: beneficia.**
- **Critério do júri:** design (40).
- **Kit:** sim.

---

## Parte III · A interação

### 13. Affordance (o convite à ação) e o sinal

- **O que é.** A propriedade de um objeto que sugere como usá-lo; na interface, o que conta é o **sinal** (signifier) que mostra que algo é clicável: a borda, a cor, o sublinhado, a forma, a posição e a convenção ([45], H).
- **O princípio e os números.** Num estudo de rastreamento ocular da NN/g, as páginas com sinal fraco pediram, em média, 22% mais tempo e 25% mais fixações que as de sinal forte ([44], H). O desenho "limpo" demais (o vínculo sem sublinhado, o botão fantasma, o texto que é botão) cobra tempo e dúvida.
- **Como aplicar.**
  - O vínculo no texto corrido sublinhado em repouso (`underline decoration-1 underline-offset-4`), não só no hover.
  - O botão com forma (preenchido ou com contorno de 3:1), e a ação principal com um só estilo no site.
  - Os estados do kit: hover, foco visível, desabilitado, esqueleto (`CLAUDE.md`, diretrizes, regra 4; `16-acessibilidade.md`, seções 3.3, 3.4).
  - O item indisponível fica à vista e acinzentado, não some: "any items that cannot be selected should remain in view" ([50], H).
- **Derivados.**
  - **O sinal em repouso** (o que se vê antes de qualquer gesto). Efeito: a pessoa sabe o que tocar no celular, onde não há hover. É o principal.
  - **O sinal de resposta** (o hover, o `:active`, o foco). Implementação distinta (os estados); efeito de "a página responde à mão" (`09-movimento.md`, seção 13).
  - **O sinal do arrasto e da rolagem lateral** (a borda cortada do último cartão, que mostra que há mais). Efeito distinto: descobre-se o conteúdo escondido. **Funde-se** à divulgação progressiva (conceito 15) quando o conteúdo está atrás de um toque.
  - **O falso sinal** (a palavra sublinhada que não é vínculo, o cartão com sombra que não abre). **Piora**: o kit já veda o detalhe escondido sem caminho (`09-movimento.md`, seção 11).
- **Efeito no site.** Usabilidade direta; a recomendação depende de a pessoa conseguir marcar sem ajuda.
- **Custo e risco.** Nenhum de desempenho. O risco é estético: o sublinhado e a borda parecem "menos premium" ao designer; a resposta é desenhá-los (a espessura, o deslocamento, a cor da marca), não removê-los.
- **Contexto.** Público idoso e compra rápida: sinal forte. Site de portfólio para público de design: o sinal pode ser mais sutil, nunca ausente.
- **Quando quebrar.** No menu de navegação e no cartão inteiro clicável, a convenção substitui o sublinhado.
- **Veredito: beneficia.**
- **Critério do júri:** usabilidade (30) e design (40).
- **Kit:** parcial. Lacuna: a regra do sinal em repouso (o vínculo sublinhado, o falso sinal), com o número da NN/g.

### 14. Combobox

- **O que é.** "A combobox is an input widget that has an associated popup. The popup enables users to choose a value for the input from a collection. The popup may be a listbox, grid, tree, or dialog" ([46], E, WAI-ARIA APG).
- **O princípio.** Junta a busca e a escolha: serve quando a lista é longa demais para ser mostrada e a pessoa sabe o que procura.
- **A mecânica exigida** ([46], E): `role="combobox"` com `aria-expanded` (falso com o popup oculto, verdadeiro com ele visível); o foco do DOM fica no campo e o foco da tecnologia assistiva anda na lista por `aria-activedescendant`; `Alt + seta para baixo` abre o popup sem mover o foco (opcional).
- **Como aplicar no Next 16 + Tailwind 4.**
  - Antes de tudo, o nativo: `<select>` (lista curta), rádios ou botões (escolha visível). O `<datalist>` não é Baseline ([49], E).
  - O `<select>` personalizável (`appearance: base-select`) chegou no Chrome 135 ([47], E); o `::picker()` ainda não é Baseline ([48], E). Usar como melhoria progressiva, com o `<select>` comum como reserva.
  - Componente pronto só pelo catálogo do kit (`producao/componentes/`): a Base UI está na pilha quando o plano pede (`CLAUDE.md`, pilha).
- **Derivados.**
  - **A busca de paciente no painel** (o "Dados de uma pessoa"). Lista longa, quem usa sabe o nome. **Beneficia.**
  - **O campo de serviço ou de bairro no site público.** Lista curta: rádios ou botões visíveis convertem melhor que o popup; a NN/g chama as listas suspensas de "overused and clunky" ([50], H). **Piora** em relação aos rádios.
  - **O seletor de data e hora.** Não é combobox: é grade (a semana e os horários em botões). O kit já fez assim (Agendar, rodada 17). **Funde-se** aos algarismos tabulares e ao alvo de toque.
- **Efeito no site.** Pequeno no site público; real no painel.
- **Custo e risco.** Alto de acessibilidade e manutenção se feito à mão (o teclado, o anúncio, o foco); o script do componente pesa na ilha.
- **Contexto.** Lista acima de ~10 itens com busca: combobox. O limiar numérico não foi achado em fonte aberta: **não conferido**.
- **Quando quebrar.** Sempre que as opções cabem na tela, mostre-as.
- **Veredito: indiferente** no site público (prefira rádios e botões); **beneficia** no painel, com a lista longa.
- **Critério do júri:** usabilidade (30).
- **Kit:** lacuna (o formulário usa rádios ou `<select>`, `14-funcionalidades/02-formulario.md`).

### 15. Progressive disclosure (a divulgação progressiva)

- **O que é.** "Progressive disclosure defers advanced or rarely used features to a secondary screen, making applications easier to learn and less error-prone" ([51], H).
- **O princípio.** A atenção é finita: o essencial à vista diminui a escolha e o erro; o detalhe fica a um gesto. O limite: "designs that go beyond 2 disclosure levels typically have low usability because users often get lost" ([51], H).
- **Como aplicar.**
  - `<details>` e `<summary>` para as dúvidas (funciona sem script; o kit, `16-acessibilidade.md`, seções 3.1 e 3.14).
  - A abertura animada pela altura (`interpolate-size: allow-keywords` e `::details-content`) ainda não é Baseline ([53], E): melhoria progressiva, como o kit já trata (`13-tecnologia-e-estrutura.md`, seção 1).
  - O formulário em passos (Agendar: a modalidade, o dia, a hora, os dados, o resumo).
- **Derivados.**
  - **As dúvidas em acordeão.** A NN/g: o acordeão "diminish[es] content visibility and increase[s] interaction cost" na mesa, e vale quando a pessoa não precisa abrir vários ([52], H). Efeito: página curta, mas com custo de abrir. Na mesa, prefira mostrar as três primeiras abertas.
  - **O formulário em passos.** Efeito distinto: menos campos por tela, a sensação de progresso. O resumo antes de reservar (o kit, rodada 19) fecha o ciclo.
  - **O "ver mais" da biografia e da formação.** Efeito: a página de Quem atende curta, com o currículo atrás de um toque. Risco: o conteúdo escondido não é lido pelo jurado de conteúdo.
  - **O detalhe no hover.** **Piora** no toque; o kit o veda sem caminho (`09-movimento.md`, seção 11). **Funde-se** à affordance.
- **Efeito no site.** Usabilidade e clareza (o conteúdo do júri). Recomendação: a pessoa que marca sem se perder indica.
- **Custo e risco.** O conteúdo escondido some para quem não abre e, às vezes, para a busca; a animação de altura sem `interpolate-size` cai em script.
- **Contexto.** Celular: mais divulgação. Mesa e leitura longa: menos. Idoso: um nível só.
- **Quando quebrar.** O que decide a compra (o preço, o horário, o endereço, o CRN) nunca fica escondido.
- **Veredito: beneficia**, em um nível, no máximo dois.
- **Critério do júri:** usabilidade (30) e conteúdo (10).
- **Kit:** parcial (falta o limite de dois níveis e a regra do que nunca se esconde).

### 16. Optimistic update (a atualização otimista)

- **O que é.** Mostrar o resultado de uma ação antes da confirmação do servidor e desfazer se ela falhar. No React, `useOptimistic`: "a React Hook that lets you optimistically update the UI" ([54], E); o Next a recomenda com as Server Actions ([55], E).
- **O princípio.** O limite de 0,1 s para a sensação de reação instantânea, 1 s para o fluxo do pensamento e 10 s para a atenção ([56], H). A atualização otimista põe a resposta abaixo de 0,1 s mesmo com a rede lenta.
- **A mecânica** ([54], E): o estado otimista só se segura dentro de uma Action ou de `startTransition`; fora dela, "the optimistic state will briefly appear and then immediately revert"; na falha, a interface "automatically rolls back".
- **Como aplicar.** `"use client"` só numa ilha (`components/ilhas/`), a Server Action como fonte da verdade, a mensagem de erro numa região viva que já existe (`16-acessibilidade.md`, seção 3.11).
- **Derivados.**
  - **A reserva da consulta no site público.** O horário pode já ter sido tomado; a confirmação otimista seguida de "não deu" é pior que um 1 s de espera com a barra de progresso. E o e-mail com o `.ics` só sai depois da gravação. **Piora.** Use o estado pendente (`useFormStatus`, o botão desabilitado com "Reservando…") e a confirmação real.
  - **As ações do painel** (bloquear um horário, registrar a reserva do WhatsApp, remover um bloqueio). Reversíveis, de uma pessoa só, sem concorrência real. **Beneficia**: o painel parece imediato.
  - **A remoção** (o "Remover de vez"). O kit já pede a confirmação antes; o otimista depois da confirmação é aceitável, com o desfazer.
  - **O rollback que desloca** (o item que volta e empurra a lista): **funde-se** ao Layout shift (conceito 9).
- **Efeito no site.** Usabilidade percebida no painel; risco de confiança no site público.
- **Custo e risco.** Script de cliente (o kit quer servidor por padrão); a divergência entre a tela e o banco se a falha não for tratada; sem script, a ação precisa funcionar como POST comum (o kit, `14-funcionalidades/02-formulario.md`).
- **Contexto.** Ação frequente, reversível, de baixo risco: otimista. Ação com dinheiro, horário ou dado de saúde: pessimista.
- **Quando quebrar.** Sempre que a falha custa mais que a espera.
- **Veredito: piora** na reserva da consulta; **beneficia** nas ações reversíveis do painel.
- **Critério do júri:** usabilidade (30).
- **Kit:** **lacuna**. Proposta: em `14-funcionalidades/`, a regra "otimista só no reversível, nunca na reserva", com o padrão do estado pendente.

---

## Parte IV · O movimento

### 17. Origin-aware animation (a animação que nasce do gatilho)

- **O que é.** O elemento que abre (o menu, o balão, o popover) cresce a partir do controle que o abriu, e não do centro de si mesmo.
- **O princípio.** Causalidade espacial: o olho liga o efeito à causa; o menu que nasce do botão diz "isto veio daqui", e o fechamento devolve para lá.
- **Como aplicar.**
  - `transform-origin` no ponto de ancoragem. A Base UI expõe `--transform-origin`, "the coordinates that this element is anchored to. Used for animations and transitions" ([58], E); a Radix, `--radix-popover-content-transform-origin`, "computed from the content and arrow positions" ([59], E).
  - Sem biblioteca: `popover` (Baseline amplamente disponível [61], E) com o posicionamento por âncora (`position-anchor`, Baseline 2026, desde setembro de 2026 [60], E), e a entrada por `@starting-style` (Baseline 2024 [64], E).
  - A escala parte de 0,9 a 0,97 com opacidade, nunca de 0 (o kit, `09-movimento.md`, seção 3; `review-animations/STANDARDS.md`).
- **Derivados.**
  - **O popover e o menu suspenso.** A origem no gatilho. Efeito: causalidade.
  - **O modal.** Exceção: "Modals are exempt — they appear centered in the viewport, keep `transform-origin: center`" ([65], O).
  - **O menu de tela cheia do celular** (o menu no oliva). Implementação distinta: o `clip-path: circle()` que se abre do botão do menu. Efeito de assinatura; custo de pintura (o kit pede a régua dos quadros para `clip-path`, `09-movimento.md`, seção 5, item 1).
  - **O sublinhado que se desenha da esquerda** (`scaleX` com a origem à esquerda; o kit, `09-movimento.md`, seção 13). **Funde-se** à affordance (o sinal de resposta).
  - **A transição de página que nasce do vínculo tocado**: **funde-se** à transição de elemento compartilhado (conceito 20).
- **Efeito no site.** Design (o acabamento de produto) e usabilidade (a orientação).
- **Custo e risco.** Nenhum, se for `transform` e `opacity`. O risco é a origem errada, que lê como defeito.
- **Contexto.** Todo controle que abre algo; mais visível na mesa, com o ponteiro.
- **Quando quebrar.** O modal; e, com movimento reduzido, a dissolução de até 150 ms sem deslocamento (o kit, `09-movimento.md`, seção 2).
- **Veredito: beneficia.**
- **Critério do júri:** design (40) e usabilidade (30).
- **Kit:** sim.

### 18. Stagger (o escalonamento)

- **O que é.** Os itens de um grupo entram um depois do outro, com um atraso fixo entre eles.
- **O princípio.** O grupo lido como sequência mostra a ordem e a hierarquia; o olho segue a onda. Em excesso, faz esperar: a NN/g põe o grosso das animações de interface entre 100 e 500 ms ([62], H).
- **Os números.** Nenhuma especificação nem manual de estilo aberto aqui dá o intervalo. A habilidade de Kowalski no kit: "30–80ms between items. Longer delays feel slow. Stagger is decorative — never block interaction while it plays" ([65], **O**). O kit: 40 a 60 ms por item, até 500 ms no total, marcado [NV] (`09-movimento.md`, seção 2). As duas faixas são compatíveis.
- **Como aplicar.**
  - Sem script: `transition-delay: calc(sibling-index() * 50ms)`. O `sibling-index()` é Baseline 2026, desde agosto de 2026 ([63], E); antes dele, a variável `--i` escrita no HTML pelo servidor (`style={{ "--i": i }}`).
  - A entrada por `@starting-style` ou pela classe que o `IntersectionObserver` põe, uma vez por visita (o kit, `09-movimento.md`, seção 5, item 6).
  - Teto do total: o último item não espera mais que o total da coreografia; com movimento reduzido, nada se desloca.
- **Derivados.**
  - **A lista de interface** (os horários que aparecem ao escolher o dia). 30 a 50 ms; efeito: a resposta que "conta" as opções.
  - **A coreografia da capa** (o título por linha, o lide, a ação). Efeito de cena. Freio do kit: o título legível no primeiro quadro, porque ele é o LCP (`09-movimento.md`, seção 5, item 11). **Funde-se** ao Layout shift e à regra do LCP (`15-desempenho.md`, seção 5.1).
  - **O escalonamento por letra.** Efeito de assinatura, alto risco de marca de IA e de leitor de tela (cada letra num `<span>`); só com o texto inteiro acessível e as cópias `aria-hidden` (`16-acessibilidade.md`, seção 3.1).
  - **O escalonamento ligado à rolagem** (`animation-timeline: view()` com atraso por item): **funde-se** à animação ligada à rolagem do kit (`09-movimento.md`, seção 15.1).
- **Efeito no site.** Criatividade e design: a entrada orquestrada é sinal de "site feito" para o júri.
- **Custo e risco.** O escalonamento em tudo é a marca M1 do kit ("nada em série", `09-movimento.md`, seção 5, item 13); a entrada que esconde o conteúdo atrasa a leitura e o LCP; o escalonamento a cada visita irrita.
- **Contexto.** Compra rápida: curto ou nenhum. Leitura longa: na abertura da cena, nunca no meio do texto. Celular: mais curto que na mesa.
- **Quando quebrar.** Na ação de teclado (0 ms, o kit) e na lista que a pessoa filtra várias vezes seguidas.
- **Veredito: beneficia**, em grupos pequenos, uma vez por visita, sem bloquear a ação.
- **Critério do júri:** criatividade (20) e design (40).
- **Kit:** sim. Proposta: acrescentar o `sibling-index()` à receita, que agora é Baseline.

### 19. Interruptible animation (a animação interrompível)

- **O que é.** A animação que, interrompida no meio por uma nova ação, muda de rumo a partir do estado em que está, sem voltar ao começo nem terminar antes de obedecer.
- **O princípio.** A Apple: "we want to allow for constant redirection and interruption. This one's big" ([67], H). A interface que obriga a esperar o fim da animação parece lenta, mesmo curta.
- **A especificação.** A CSS Transitions mantém, para cada transição em curso, o "reversing-adjusted start value" e o "reversing shortening factor": a transição revertida no meio volta do ponto atual, e mais rápido ([66], E). A animação por `@keyframes` recomeça do zero (o kit cita o mesmo em `review-animations/STANDARDS.md`, [65], O).
- **Como aplicar.**
  - Hover, toque, abrir e fechar: `transition` de CSS, nunca `@keyframes`; nunca `transition: all` (o kit, `09-movimento.md`, seção 5, item 12).
  - Gesto de arrasto (a folha do painel no celular): mola, que carrega a velocidade (o Motion, quando o plano pede; o kit, `09-movimento.md`, seção 3).
  - Web Animations API quando o script precisa controlar e reverter (`animation.reverse()`, `updatePlaybackRate`).
  - WCAG 2.3.3: o movimento disparado pela interação se pode desligar ([6], E).
- **Derivados.**
  - **O hover e o toque** (a transição que reverte). Efeito: a página que responde à mão.
  - **O menu e o diálogo** (abrir e fechar rápido). Efeito: o menu que fecha no meio da abertura, sem esperar.
  - **O arrasto com mola** (a folha que se puxa). Efeito distinto: a física. Só no celular, só com gesto.
  - **A transição de página do navegador.** O kit registra que ela "não se interrompe" e manda mantê-la curta (`09-movimento.md`, seção 8). **Funde-se** à transição de elemento compartilhado (conceito 20).
- **Efeito no site.** Usabilidade e a sensação de qualidade ao toque (o "premium no toque" do kit, `09-movimento.md`, seção 11).
- **Custo e risco.** Nenhum com CSS; a mola em script custa linha principal e pede a régua dos quadros.
- **Contexto.** Tudo que a mão dispara várias vezes. A entrada de cena, que roda uma vez, pode ser keyframe.
- **Quando quebrar.** A ação destrutiva só no soltar (o kit, `09-movimento.md`, seção 5, item 12).
- **Veredito: beneficia.**
- **Critério do júri:** usabilidade (30) e design (40).
- **Kit:** sim.

### 20. Shared element transition (a transição de elemento compartilhado)

- **O que é.** Um elemento que existe nas duas telas (a foto do cartão e a foto da página de detalhe) se transforma de uma posição e tamanho para a outra na troca, em vez de a página trocar inteira. O Material chama de "container transform": "Of all transition patterns, this one creates the strongest relationship between elements. It's also perceived to be the most expressive" ([73], H).
- **A especificação.**
  - View Transitions nível 1 (o mesmo documento, `view-transition-name`, `document.startViewTransition()`), Candidate Recommendation Draft de 28.03.2024 ([68], E). `startViewTransition()` é Baseline 2025, desde outubro de 2025 ([70], E).
  - O nível 2 (entre documentos, `@view-transition`, as classes e os tipos) é Editor's Draft de 31.08.2026 ([69], E); o `@view-transition` ainda não é Baseline ([71], E).
  - No Next 16: o `<ViewTransition>` do React, com o mesmo `name` nos dois lados; `share="morph"` com `default="none"`, para que só o par se mova; o guia avisa que a integração usa recursos do Chromium 125+ e de versões recentes do Safari e do Firefox, e que sem suporte a troca é imediata ([72], E).
- **O princípio.** Continuidade de objeto: "when an object persists across a cut, it communicates continuity" ([72], E). A pessoa não se pergunta onde está.
- **Como aplicar no kit.**
  - O kit tirou o `<ViewTransition>` do React da troca de página porque a captura do cabeçalho reprovava os 60 quadros no celular, e passou à entrada por CSS (`09-movimento.md`, seção 8; `15-desempenho.md`, seção 5.15). A morfose de um par só, com `default="none"` e o cabeçalho fora (sem nome), é outro caso, e precisa da sua própria medida na régua dos quadros.
  - O padrão do guia que usa `<Suspense>` para o esqueleto **não se aplica**: o `<Suspense>` por seção é proibido no `CLAUDE.md`.
  - Nunca um `view-transition-name` num ancestral do vidro (o kit, `09-movimento.md`, seção 8).
  - Com movimento reduzido, a dissolução curta, sem a morfose (o guia mostra o `@media (prefers-reduced-motion: reduce)` [72], E).
- **Derivados.**
  - **A lista que vira o detalhe** (a nota da Biblioteca, do índice à página). Efeito: o momento de assinatura mais forte de criatividade; o júri o reconhece.
  - **O horário escolhido que vira o resumo** (Agendar, o botão do horário que se transforma na linha do resumo). Mesma página: `startViewTransition()` Baseline ([70]). Efeito distinto: a confirmação visual do que se escolheu.
  - **A troca de página inteira** (o esmaecido). **Funde-se** à transição entre páginas do kit (`09-movimento.md`, seção 8).
  - **A morfose entre documentos** (`@view-transition`, sem script). Ainda não é Baseline ([71]); funcionaria como melhoria progressiva num site estático. Mesmo efeito do primeiro derivado: **funde-se** a ele.
- **Efeito no site.** Criatividade e design; a continuidade ajuda a orientar (usabilidade).
- **Custo e risco.** Desempenho (a captura de tela inteira no celular, o que o kit já mediu); a transição não se interrompe (o kit); o elemento grande e pesado (a foto) congela se a página nova demora; "cara de template" se toda troca morfa.
- **Contexto.** Mesa e celular de gama média; nunca na troca que leva a outra hierarquia sem objeto em comum.
- **Quando quebrar.** Quando não há objeto em comum; com movimento reduzido; quando a régua dos quadros reprova.
- **Veredito: beneficia**, num momento por site, com `default="none"`, o cabeçalho fora e a régua dos quadros aprovando.
- **Critério do júri:** criatividade (20) e design (40).
- **Kit:** parcial. Proposta: uma receita em `09-movimento.md`, seção 15.4, para o par compartilhado (distinta da troca de página), com a medida.

---

## Redundâncias (as fusões)

Os derivados abaixo não ganharam item próprio porque repetem a implementação ou o efeito percebido de outro.

| Derivado | Funde-se a | Por quê |
|---|---|---|
| Kerning em caixa-alta | Tracking positivo em caixa-alta (2) | A mesma correção (abrir as maiúsculas), pelo `letter-spacing` |
| Altura de x na reserva da fonte | Layout shift na fonte (9) | O mesmo efeito: o texto que cresce na troca |
| `text-box-trim` para centrar o rótulo | Centro óptico do componente (8) | A mesma implementação; aparece também na entrelinha (3) |
| Medida da legenda e da nota | Medida do lide (5) | A mesma faixa curta e o mesmo efeito de hierarquia |
| Órfã e viúva de página (`orphans`, `widows`) | Indiferente na web (6) | Só vale na impressão e nas colunas |
| Margem do livro (a de baixo maior) | Centro óptico da página (8) | O mesmo princípio, a mesma implementação (o `padding` desigual) |
| Contador e número que muda | Layout shift (9) e região viva (`16-acessibilidade.md`, seção 3.11) | O efeito percebido é a largura que salta |
| Área de toque por pseudoelemento | Alvo do botão de ícone (10) | Mesmo fim; o kit veda a forma |
| Seletor de data e hora | Tabular (7) e alvo de toque (10) | É grade de botões, não combobox |
| Barra do navegador e `dvh` | Área segura (11) e Layout shift (9) | O efeito é a tela que muda de tamanho |
| Cor por trás da área segura | Superfícies do navegador (`06-cor-forma-e-superficie.md`, seção 11) | Já coberto pelo `themeColor` |
| Degradê em OKLCH | Texturas e degradês do kit (`06-cor-forma-e-superficie.md`, seção 9) | Já coberto |
| Variações de estado por cor relativa | Affordance, sinal de resposta (13) | O efeito é o estado visível |
| Sinal da rolagem lateral | Divulgação progressiva (15) | O conteúdo atrás de um gesto |
| Detalhe no hover | Affordance (13) e divulgação progressiva (15) | O kit já o veda sem caminho |
| Rollback que desloca a lista | Layout shift (9) | O mesmo efeito |
| Sublinhado que se desenha da esquerda | Affordance, sinal de resposta (13) | A origem é detalhe do sinal |
| Transição de página que nasce do vínculo | Elemento compartilhado (20) | A mesma API e o mesmo efeito de continuidade |
| Coreografia da capa (o escalonamento) | Regra do LCP (`15-desempenho.md`, seção 5.1) e Layout shift (9) | O freio é o mesmo: o título legível no primeiro quadro |
| Escalonamento ligado à rolagem | Animação ligada à rolagem do kit (`09-movimento.md`, seção 15.1) | Mesma técnica, já com receita |
| Transição de página do navegador (não interrompível) | Elemento compartilhado (20) | A mesma API; o freio (curta) já está no kit |
| Morfose entre documentos (`@view-transition`) | A lista que vira o detalhe (20) | Mesmo efeito, outra porta de entrada |
| "Stagger" na lista de animações (`review-animations`) | Stagger (18) | O mesmo conceito, as faixas compatíveis (30–80 ms e 40–60 ms) |
| "Origin" e "Interruptibility" do `review-animations` | Conceitos 17 e 19 | As mesmas regras; o kit as tem em `09-movimento.md`, seções 3 e 5 |

---

## O que muda por tipo de site, aparelho e público (consolidado)

| Contexto | O que sobe | O que desce |
|---|---|---|
| Saúde, público idoso | Altura de x e corpo (4), entrelinha (3), alvo e espaço entre alvos (10), sinal em repouso (13), um nível de divulgação (15) | Escalonamento (18), tracking negativo fora do título (2) |
| Leitura longa (Biblioteca, A consulta) | Medida (5), entrelinha (3), `pretty` (6) | Movimento no meio do texto |
| Compra rápida (Agendar) | Tabular (7), alvo (10), área segura da barra do pé (11), estado pendente honesto (16) | Combobox (14), otimista na reserva (16), coreografia |
| Celular e toque | Alvo (10), área segura (11), sinal em repouso (13), interrompível no gesto (19) | Hover, morfose de página inteira (20) |
| Mesa com ponteiro | Centro óptico do componente (8), origem (17), elemento compartilhado (20) | Alvo de 44 px acima de 1024 px |
| Painel do dono | Combobox na busca (14), otimista no reversível (16) | Coreografia |

---

## Lacunas do kit (propostas, sem alteração feita)

1. **Centro óptico** (8): nova regra em `07-composicao.md` (a página e o componente), com `text-box-trim` na base.
2. **Atualização otimista** (16): em `14-funcionalidades/`, "só no reversível; nunca na reserva".
3. **Combobox** (14): em `14-funcionalidades/02-formulario.md`, quando usar (lista longa com busca), o padrão do APG e o `<select>` personalizável como melhoria progressiva.
4. **Ligaduras e tracking** (2) e **`font-kerning: normal`** (1): duas linhas em `05-tipografia.md`, seções 7 e 8.
5. **Espaço entre alvos** (10): em `16-acessibilidade.md`, seção 3.6, e na régua, a distância entre caixas vizinhas.
6. **Área segura** (11): a barra do pé, o `interactive-widget` e o foco não encoberto pela barra fixa (2.4.11).
7. **Sinal em repouso** (13): a regra do vínculo sublinhado e do falso sinal, com o número da NN/g.
8. **Elemento compartilhado** (20): a receita do par, distinta da troca de página, com a medida na régua dos quadros.
9. **Recursos que ficaram Baseline depois da reforma de 08.11.2026:** `text-box-trim` (agosto de 2026 [21]), `sibling-index()` (agosto de 2026 [63]), `position-anchor` (setembro de 2026 [60]). Entram no piso de `13-tecnologia-e-estrutura.md`, seção 1.

Pela regra do `CLAUDE.md`, o kit em `producao/` não se edita por cliente: as propostas vão ao repositório do Atlas.

---

## Não conferido

- A página do Material 3 sobre o alvo de toque de 48 dp (vale a do Android, [32]).
- Uma porcentagem do centro óptico em especificação ou manual de estilo (só opinião, [28]).
- O intervalo do escalonamento em especificação ou sistema de design (só opinião, [65], e o [NV] do kit).
- O suporte de `text-wrap: pretty` no Safari 26 (a WebKit anunciou na Technology Preview, [23]).
- O valor exato do `slate-900` em `oklch()` citado pelo kit (vi a paleta do Tailwind em `oklch()`, [43], mas não o degrau).
- O limiar de quantidade de opções a partir do qual o combobox vence os rádios.
- A tabela de tracking da San Francisco e o piso de −0,04 em (números do kit, não reabertos).
- O suporte do Firefox ao `@view-transition` entre documentos (só o "não é Baseline", [71]).
- Nenhuma captura do refcat foi usada: os conceitos são de mecânica, e nenhuma tela de referência foi citada.

---

## Fontes (acesso em 10.11.2026)

1. W3C, *Understanding SC 2.5.8 Target Size (Minimum)*, WCAG 2.2. https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html (E)
2. W3C, *Understanding SC 2.5.5 Target Size (Enhanced)*. https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html (E)
3. W3C, *Understanding SC 1.4.8 Visual Presentation*. https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html (E)
4. W3C, *Understanding SC 1.4.12 Text Spacing*. https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html (E)
5. W3C, *Understanding SC 2.4.11 Focus Not Obscured (Minimum)*. https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html (E)
6. W3C, *Understanding SC 2.3.3 Animation from Interactions*. https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html (E)
7. web.dev, *Cumulative Layout Shift (CLS)*. https://web.dev/articles/cls (E, Core Web Vitals)
8. WICG, *Layout Instability API*. https://wicg.github.io/layout-instability/ (E)
9. Bringhurst, *The Elements of Typographic Style*, 2.1.2, via Rutter. http://webtypography.net/2.1.2 (H)
10. Butterick, *Line length*. https://practicaltypography.com/line-length.html (H)
11. Butterick, *Line spacing*. https://practicaltypography.com/line-spacing.html (H)
12. Butterick, *Letterspacing*. https://practicaltypography.com/letterspacing.html (H)
13. Butterick, *Kerning*. https://practicaltypography.com/kerning.html (H)
14. Butterick, *Alternate figures*. https://practicaltypography.com/alternate-figures.html (H)
15. Butterick, *Widow and orphan control*. https://practicaltypography.com/widow-and-orphan-control.html (H)
16. W3C, *CSS Fonts Module Level 4* (`font-kerning`, `font-variant-numeric`, `font-optical-sizing`). https://www.w3.org/TR/css-fonts-4/ (E)
17. CSS WG, *CSS Text Module Level 4* (`text-wrap-style`; o espaçamento e as ligaduras opcionais). https://drafts.csswg.org/css-text-4/ (E)
18. MDN, *font-kerning*. https://developer.mozilla.org/en-US/docs/Web/CSS/font-kerning (E)
19. MDN, *font-size-adjust* (Baseline 2024). https://developer.mozilla.org/en-US/docs/Web/CSS/font-size-adjust (E)
20. MDN, *text-wrap-style* (Baseline 2024). https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap-style (E)
21. MDN, *text-box-trim* (Baseline 2026). https://developer.mozilla.org/en-US/docs/Web/CSS/text-box-trim (E)
22. Chrome for Developers, *CSS text-wrap: balance* (o limite de seis linhas). https://developer.chrome.com/docs/css-ui/css-text-wrap-balance (E)
23. WebKit, *Better typography with text-wrap pretty* (08.04.2025). https://webkit.org/blog/16547/better-typography-with-text-wrap-pretty/ (E)
24. Rasmus Andersson, *Inter, Dynamic Metrics* (arquivo da v3). https://d.rsms.me/inter-website/v3/dynmetrics/ (H, do autor da fonte)
25. Legge e Bigelow, *Does print size matter for reading?*, Journal of Vision, 2011. https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264/ (H, pesquisa)
26. Sawyer e colegas, *Font Size, X-Height, and Readability*, Journal of Vision 25(9), 2025 (só o resumo). https://jov.arvojournals.org/article.aspx?articleid=2809535 (H, pesquisa)
27. Duke University, *Design Principles: Graphic Design Principles* (o centro óptico). https://sites.math.duke.edu/education/ccp/resources/write/design/graphic7.html (H)
28. Addaly, *Weight is not area, and centre is not the middle*. https://addaly.com/learn/design-foundations/visual-weight-and-the-optical-centre (O)
29. Apple, *Human Interface Guidelines: Accessibility* (44 × 44 pt, 28 × 28 pt, a folga de 12 e 24 pt), lida pelo JSON da página. https://developer.apple.com/design/human-interface-guidelines/accessibility (H)
30. Apple, *Human Interface Guidelines: Buttons*. https://developer.apple.com/design/human-interface-guidelines/buttons (H)
31. Apple, *Human Interface Guidelines: Layout* (as áreas seguras). https://developer.apple.com/design/human-interface-guidelines/layout (H)
32. Android Developers, *Make apps more accessible* (48 dp). https://developer.android.com/guide/topics/ui/accessibility/apps (H)
33. NN/g, Harley, *Touch Targets on Touchscreens* (2019). https://www.nngroup.com/articles/touch-target-size/ (H)
34. CSS WG, *CSS Environment Variables Module Level 1* (Editor's Draft, 03.11.2026). https://drafts.csswg.org/css-env-1/ (E)
35. CSS WG, *CSS Round Display Level 1* (`viewport-fit`). https://drafts.csswg.org/css-round-display/ (E)
36. WebKit, *Designing Websites for iPhone X*. https://webkit.org/blog/7929/designing-websites-for-iphone-x/ (E)
37. MDN, *env()*. https://developer.mozilla.org/en-US/docs/Web/CSS/env (E)
38. MDN, *Viewport meta tag* (`interactive-widget`). https://developer.mozilla.org/en-US/docs/Web/HTML/Viewport_meta_tag (E)
39. Next.js 16.3.8, `node_modules/next/dist/lib/metadata/types/extra-types.d.ts` (`viewportFit`) e `node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-viewport.md` (`interactiveWidget`), lidos no projeto. (E)
40. W3C, *CSS Color Module Level 4* (Candidate Recommendation Draft, 03.11.2026). https://www.w3.org/TR/css-color-4/ (E)
41. MDN, *oklch()*. https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch (E)
42. Sitnik e Turner, Evil Martians, *OKLCH in CSS: why we moved from RGB and HSL*. https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl (O)
43. Tailwind CSS, *Colors*. https://tailwindcss.com/docs/colors (E)
44. NN/g, Moran, *Flat UI Elements Attract Less Attention and Cause Uncertainty* (2017). https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/ (H)
45. NN/g, Loranger, *Beyond Blue Links: Making Clickable Elements Recognizable* (2015). https://www.nngroup.com/articles/clickable-elements/ (H)
46. W3C WAI, *ARIA Authoring Practices Guide: Combobox Pattern*. https://www.w3.org/WAI/ARIA/apg/patterns/combobox/ (E)
47. Chrome for Developers, Argyle, *The customizable select* (24.03.2025). https://developer.chrome.com/blog/a-customizable-select (E)
48. MDN, *::picker()*. https://developer.mozilla.org/en-US/docs/Web/CSS/::picker (E)
49. MDN, *<datalist>*. https://developer.mozilla.org/en-US/docs/Web/HTML/Element/datalist (E)
50. NN/g, Li, *Dropdowns: Design Guidelines* (2017). https://www.nngroup.com/articles/drop-down-menus/ (H)
51. NN/g, Nielsen, *Progressive Disclosure* (2006). https://www.nngroup.com/articles/progressive-disclosure/ (H)
52. NN/g, Wang, *Accordions on Desktop: When and How to Use* (2023). https://www.nngroup.com/articles/accordions-on-desktop/ (H)
53. MDN, *interpolate-size*. https://developer.mozilla.org/en-US/docs/Web/CSS/interpolate-size (E)
54. React, *useOptimistic*. https://react.dev/reference/react/useOptimistic (E)
55. Next.js 16.3.8, guia *Forms* (`useOptimistic`), `node_modules/next/dist/docs/01-app/02-guides/forms.md`, lido no projeto. (E)
56. NN/g, Nielsen, *Response Times: The 3 Important Limits*. https://www.nngroup.com/articles/response-times-3-important-limits/ (H)
57. NN/g, Tankala, *Skeleton Screens 101* (revisto em 02.09.2026). https://www.nngroup.com/articles/skeleton-screens/ (H)
58. Base UI, *Popover* (`--transform-origin`). https://base-ui.com/react/components/popover (E)
59. Radix Primitives, *Popover* (`--radix-popover-content-transform-origin`). https://www.radix-ui.com/primitives/docs/components/popover (E)
60. MDN, *position-anchor* (Baseline 2026). https://developer.mozilla.org/en-US/docs/Web/CSS/position-anchor (E)
61. MDN, *popover*. https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/popover (E)
62. NN/g, *Executing UX Animations: Duration and Motion Characteristics* (100 a 500 ms). https://www.nngroup.com/articles/animation-duration/ (H)
63. MDN, *sibling-index()* (Baseline 2026). https://developer.mozilla.org/en-US/docs/Web/CSS/sibling-index (E)
64. MDN, *@starting-style* (Baseline 2024). https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style (E)
65. Kowalski, habilidade *review-animations*, `producao/claude/skills/review-animations/STANDARDS.md` e `SKILL.md`, no kit. (O)
66. W3C, *CSS Transitions Level 1* (a transição revertida). https://www.w3.org/TR/css-transitions-1/ (E)
67. Apple, WWDC 2018, sessão 803, *Designing Fluid Interfaces* (transcrição). https://developer.apple.com/videos/play/wwdc2018/803/ (H)
68. W3C, *CSS View Transitions Module Level 1* (Candidate Recommendation Draft, 28.03.2024). https://www.w3.org/TR/css-view-transitions-1/ (E)
69. CSS WG, *CSS View Transitions Module Level 2* (Editor's Draft, 31.08.2026). https://drafts.csswg.org/css-view-transitions-2/ (E)
70. MDN, *Document: startViewTransition()* (Baseline 2025). https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition (E)
71. MDN, *@view-transition*. https://developer.mozilla.org/en-US/docs/Web/CSS/@view-transition (E)
72. Next.js 16.3.8, guia *View Transitions*, `node_modules/next/dist/docs/01-app/02-guides/view-transitions.md`, lido no projeto. (E)
73. Material Design 3, *Transitions* (container transform). https://m3.material.io/styles/motion/transitions/transition-patterns (H)
74. Tailwind CSS, *letter-spacing*. https://tailwindcss.com/docs/letter-spacing (E)
75. Tailwind CSS, *text-wrap*. https://tailwindcss.com/docs/text-wrap (E)
76. Tailwind CSS, *font-variant-numeric*. https://tailwindcss.com/docs/font-variant-numeric (E)
77. Tailwind CSS, *line-height*. https://tailwindcss.com/docs/line-height (E)

Os arquivos do kit citados (`producao/esteira/05-tipografia.md`, `06-cor-forma-e-superficie.md`, `07-composicao.md`, `08-imagem-e-fotografia.md`, `09-movimento.md`, `13-tecnologia-e-estrutura.md`, `14-funcionalidades/02-formulario.md`, `15-desempenho.md`, `16-acessibilidade.md`, `producao/qualidade/11-design-e-anti-ia.md`, `producao/claude/skills/`) foram lidos por busca, nos trechos indicados.
