---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "O condutor pediu um estudo para os sites que saem da esteira: o que atrai mais atenção, passa mais valor e favorece a recomendação pelos clientes."
---

# Criatividade, usabilidade e percepção premium: o relatório (10.11.2026)

**O pedido.** O condutor pediu um estudo para os sites que saem da esteira: o que atrai mais atenção, passa mais valor e favorece a
recomendação pelos clientes. O estudo cobre:
- os 20 conceitos de tipografia e de interface;
- as 20 regras de animação, com os conflitos entre elas e os tokens de movimento;
- os 22 estilos de fundo e os sistemas de fundo;
- as lacunas fora dessas listas.

O site de Andreia Meireles continua em espera: ele foi só lido, como referência do diagnóstico.

**Os arquivos do estudo** (nesta pasta). Cada item tem, em cada arquivo, a ficha completa: o que é, o princípio, como aplicar, o efeito,
o custo, a faixa e o contexto, quando quebrar a regra, as alternativas, o veredito e as fontes.

| Arquivo | O que traz |
|---|---|
| `01-conceitos.md` | Os 20 conceitos, os derivados, as lacunas do kit e 77 fontes |
| `02-animacoes.md` | As 20 regras, 25 conflitos, os tokens de movimento em CSS e em Motion |
| `03-fundos.md` | O diagnóstico dos fundos da Andreia, os 22 estilos com 66 derivados, os 8 sistemas e os acervos abertos |
| `04-percepcao-e-lacunas.md` | A evidência sobre atenção, valor e recomendação; as 9 lacunas da esteira |
| `00-relatorio.md` | Este relatório: a síntese, a esteira nova e as decisões |

**A nota.** A nota usada é a que já estava definida: a nota Atlas, a escala do júri do Awwwards (design 40, usabilidade 30, criatividade
20, conteúdo 10), calibrada por `nota Atlas = 9 + 2 × (júri − 7,7)`, com o mínimo de 9 (`qualidade/11-design-e-anti-ia.md`, seção 11.8).
O desempenho e a acessibilidade entram como portões da régua (`qualidade/02-regua.md`). Não foi preciso recorrer à alternativa
"Lighthouse + usabilidade + impressão visual".

**A evidência, em três classes.** Todo número tem a classe ao lado:
- **[E] especificação:** W3C, WHATWG, CSS WG, Core Web Vitals, a documentação de uma API;
- **[H] heurística:** NN/g, Material, Apple HIG, Butterick, Bringhurst, e os estudos revisados por pares, marcados [PP] no arquivo 04;
- **[O] opinião:** um designer, um blog, ou uma inferência deste estudo.

O que não se abriu na fonte está marcado "não conferido" nos arquivos (22 itens; lista na seção 7).

**Como o estudo foi feito.** Quatro subagentes de pesquisa, cada um com o seu arquivo, buscaram pelo Exa e pelo `curl`, e o refcat
trouxe as referências de tela. O Firecrawl respondeu com erro 401 em todas as tentativas. Seguiram-se as regras de contexto do
`CLAUDE.md` do projeto. O caderno de anotações de design citado nele (`~/second-brain-web/wiki/index.md`) não existe nesta máquina.

---

## 1. As recomendações, em ordem de impacto

O impacto é a estimativa do efeito na nota Atlas e na recomendação pelo cliente. Onde há número, ele é dos estudos 02 e 04 e é
**opinião [O]**: nenhuma das estimativas foi medida num site. Os ganhos não se somam por inteiro.

### 1. Os originais das fotos como portão da N1, e a sessão de fotos planejada pelas telas aprovadas

- **O que é.** Os originais se pedem na imersão (N1), e a falta deles para a direção. A sessão de fotos, quando houver, se planeja a
  partir das telas já desenhadas: a lista de planos, a luz e o enquadramento que cada tela pede.
- **O princípio.** No júri, a foto própria e nítida é o que mais separa um site de serviço de um modelo. Só a foto real e o espaço têm
  evidência de "valor percebido" (Sevilla e Townsend, 2016 [PP]; NN/g [H]).
- **O efeito.** O júri da direção da Andreia apontou os originais como o que decide a folga sobre o 9, nas quatro rodadas. Estimativa:
  **+0,4 a +0,56** na nota Atlas [O].
- **O custo.** Uma diária de fotografia a orçar, ou de 1 a 2 horas com o celular, pelo protocolo `08`, seção 6.
- **Onde entra.** `esteira/08-imagem-e-fotografia.md`, seções 3 e 7; `esteira/04-direcao-de-arte.md`, entre a N3 e a N4.
- **O veredito.** **Beneficia** sempre. Sem os originais, a capa de foto de borda a borda sai das opções.

### 2. O conceito de capa: seis tipos, um tipo por rota, e o teste de memória de 5 segundos

- **O que é.** São seis tipos de capa:
  1. a tipográfica;
  2. a de objeto;
  3. a de foto de borda a borda;
  4. a de interação;
  5. a de vídeo;
  6. a de cena.

  Cada rota da N3 usa um tipo diferente. Na direção da Andreia, as três rotas tinham a mesma capa (duas metades, o retrato, o mesmo
  lide), e foi o que mais segurou as notas.
- **O princípio.** O juízo de apelo se forma em cerca de 50 ms (Lindgaard et al., 2006 [PP]), antes da leitura. A capa precisa estar
  composta inteira no primeiro quadro, e ser lembrável.
- **O teste.** Mostra-se a capa por 5 segundos a uma pessoa que não conhece o projeto. Ela precisa dizer o que o negócio faz e lembrar
  um elemento.
- **O efeito.** **+0,24 a +0,36** com os originais; **+0,1 a +0,2** sem eles [O].
- **O custo.** De 3 a 6 horas.
- **Onde entra.** `esteira/07-composicao.md`, seção 6; `esteira/04-direcao-de-arte.md`, passos 4 e 6.1.
- **O veredito.** **Beneficia.** A rota que repete o tipo de outra se refaz.

### 3. O fundo com uma tarefa, e não só com uma matéria

- **O que é.** Os fundos da Andreia (o papel, a areia e o linho) são a mesma coisa em três peles: uma foto de matéria em close,
  ladrilhada na mesma escala atrás do título, do mapa e da agenda. Trocam o grão e o valor, nunca a função.
  - A fibra medida é de papel artesanal (washi), e não de folha timbrada. Ela contradiz o conceito "a folha da consulta".
  - O defeito não é de legibilidade: o pior contraste medido foi de 5,51:1. Também não é de peso: um ladrilho AVIF de 512 px pesa 7,8 KB.
  - A causa está no kit: ele pede ao fundo uma matéria, e não uma tarefa.
- **A tela mais forte do caderno da Andreia** (Agendar) é a única em que o fundo carrega o conceito: a luz da hora escolhida.
- **Os oito sistemas,** distintos pelo que o fundo é (seção 4.3). Cada sistema junta o fundo, a tipografia e o movimento.
- **O efeito.** Estimativa não feita; pesa no design e na criatividade (60 da nota).
- **O custo.** Nenhum além da direção: a tarefa se escreve no roteiro de cenas.
- **Onde entra.** `esteira/06-cor-forma-e-superficie.md`, seção 9. A proposta de texto está no arquivo 03, seção 7.
- **O veredito.** **Beneficia.** A textura sem tarefa é **indiferente**, e em excesso **piora** (a complexidade, recomendação 7).

### 4. O mapa de pico e fim de cada fluxo

- **O que é.** Desenha-se o pior momento e o fim de cada fluxo:
  - a marcação de consulta, até o e-mail e o lembrete;
  - o erro e a 404;
  - o rodapé.
- **O princípio.** A lembrança de uma experiência pesa mais pelo momento mais forte e pelo fim do que pela duração (a regra pico-fim:
  Alaybek et al., 2022, metanálise [PP]). Numa interface, só a mudança do pico e do fim juntos alterou a preferência (Cockburn et al.,
  CHI 2015 [PP]).
- **O efeito.** **+0,04 a +0,10** na nota [O]. Pesa sobretudo na recomendação: é o fim que a cliente e o paciente contam.
- **O custo.** De 3 a 5 horas.
- **Onde entra.** `esteira/14-funcionalidades/05`; `esteira/09-movimento.md`; `esteira/04-direcao-de-arte.md`, passo 6.1.
- **O veredito.** **Beneficia.**

### 5. Os tokens de movimento na base, e a coreografia com teto

- **O que é.** A esteira manda "um token por curva, num lugar só" (`09`, §3), mas a base escreve a curva por extenso em três regras
  (`base/app/globals.css`, linhas 177–178, 213 e 228). O estudo 02 propõe os tokens:
  - a duração por tamanho e por distância;
  - 13 curvas e 11 molas;
  - as escalas de pressão, de entrada, de deslocamento e de desfoque;
  - o escalonamento com teto;
  - o comportamento de cada tipo com movimento reduzido.
- **O princípio.** A coerência do movimento é um sinal de acabamento: o design pesa 40 na nota. Sem token, cada site reinventa os valores.
- **A coreografia.** O escalonamento precisa de quatro regras escritas: o teto total por frequência, só os seis primeiros itens, o passo
  com curva e uma entrada só por recipiente.
- **O efeito.** Nenhuma regra, sozinha, sobe a nota. Juntas, tiram o desconto de "parece modelo" e dão ao momento de cada página um
  sistema em que se apoiar.
- **O custo.** Um arquivo de tokens na base e uma checagem na régua (seção 4.4, item 15).
- **O veredito.** **Beneficia.**

### 6. O sinal em repouso: o que se clica parece clicável sem o ponteiro em cima

- **O que é.** O vínculo sublinhado e o botão com forma de botão, em repouso.
- **O princípio.** Com sinal fraco, as páginas pediram 22% mais tempo e 25% mais fixações do olhar (NN/g, "flat UI" [H]).
- **O efeito.** O "limpo demais" custa usabilidade (30 da nota), e o público mais velho sente mais.
- **O custo.** Nenhum.
- **Onde entra.** `esteira/16-acessibilidade.md`; `esteira/09-movimento.md`, seção 13.
- **O veredito.** **Beneficia.** O falso sinal (o que parece botão e não é) **piora**.

### 7. A complexidade da primeira tela, medida

- **O princípio.** A complexidade visual alta é o que mais derruba o apelo de uma página, e quem tem mais de 45 anos prefere a baixa
  (Reinecke et al., CHI 2013 [PP]). A estética ajuda a usabilidade percebida (Tractinsky, 2000 [PP]), mas a usabilidade ruim derruba
  até a nota de estética (Tuch et al., 2012 [PP]).
- **A proposta.** Um aviso de complexidade da primeira tela na régua.
- **O efeito.** Cerca de 0 na nota, mas protege o público de saúde, que é mais velho.
- **O custo.** De 2 a 4 horas, uma vez só.
- **O veredito.** **Beneficia.**

### 8. As aberturas das páginas internas, vistas lado a lado

- **O que é.** Uma tira com as aberturas de todas as páginas, lado a lado; duas de cada quatro precisam mudar de esqueleto. Na Andreia,
  a capa, Onde e Agendar repetem o mesmo esqueleto: título à esquerda, foto à direita.
- **O efeito.** **+0,06 a +0,16** [O].
- **O custo.** Uma hora para a tira, mais 2 a 4 horas para as mudanças.
- **O veredito.** **Beneficia.**

### 9. O texto: as perguntas práticas da cliente e o teste da troca de nome

- **O que é.**
  - O briefing de hoje proíbe usar no texto as perguntas práticas que a cliente mais ouve. O júri pediu justamente isso.
  - O teste da troca de nome: se o título continua verdadeiro com o nome de um concorrente, ele não diz nada.
- **O princípio.** Na saúde, o design decide a rejeição do site; o conteúdo com fonte, as respostas às dúvidas práticas e a identidade de
  quem atende decidem a escolha (Sillence et al., CHI 2004 [PP]).
- **O efeito.** **+0,06 a +0,12** [O].
- **O custo.** De 1,5 a 3 horas.
- **Onde entra.** `esteira/02-briefing.md`, bloco 6; `esteira/10-texto-e-conteudo.md`, seção 8.
- **O veredito.** **Beneficia,** dentro da norma do conselho: sem depoimento e sem promessa.

### 10. A confiança sem depoimento: o que prova, dentro da norma, por nicho

- **A proposta.** Uma matriz por nicho das provas permitidas: o registro conferido, a formação com os anos, o método, o local, o
  conteúdo com fonte.
- **O efeito.** **+0,04 a +0,08** [O].
- **O custo.** Uma hora por nicho.
- **Onde entra.** `esteira/nichos/<nicho>.md`.
- **O veredito.** **Beneficia.**

### 11. A capa do celular desenhada já na N4

- **O que é.** Hoje, as telas do celular se desenham no começo do passe do celular (N7). A capa do celular passa a ser desenhada na N4,
  junto com a da mesa.
- **O princípio.** A primeira impressão também se dá no celular, onde vem a maior parte do tráfego de serviço local.
- **O efeito.** **+0,04 a +0,12** [O].
- **O custo.** De 1 a 2 horas.
- **O veredito.** **Beneficia.** A mesa continua a ser construída antes do celular.

### 12. O gesto 1:1 e o elástico nos limites

- **O que é.**
  - **O gesto 1:1:** o que o dedo arrasta segue o dedo, sem animação durante o arraste ("Don't tween while held").
  - **O elástico:** a resistência além do limite ("Rubber band past bounds").

  É o que separa o celular "premium" do "site": a galeria de deslizar, a folha que sobe e a régua do painel.
- **A referência.** O código-fonte do Vaul e do Sonner, com `transition: none` durante o arraste e a soltura que respeita a velocidade
  [E, código].
- **O efeito.** Pesa na usabilidade e no design.
- **O custo.** Baixo, dentro de uma ilha.
- **O veredito.** **Beneficia** no gesto próprio. **Piora** na rolagem da página, que fica nativa.

### 13. Os três recursos de CSS que ficaram disponíveis depois da reforma de 08.11

| Recurso | O que faz | Substitui | Disponível desde |
|---|---|---|---|
| `text-box-trim` | Centra o texto pela massa, e não pela caixa da fonte | O ajuste manual do centro óptico | Agosto de 2026 [E] |
| `sibling-index()` | Escalona uma lista sem JavaScript | O atraso escrito à mão em cada item | Agosto de 2026 [E] |
| `position-anchor` | Prende o menu ao botão que o abre | O cálculo da posição por script | Setembro de 2026 [E] |

- **Onde entra.** `esteira/13-tecnologia-e-estrutura.md`, seção 1.
- **O veredito.** **Beneficia.** Cada um tira código e acerta o detalhe.

### 14. A atualização otimista, só no que se desfaz

- **O que é.** A interface mostra o resultado antes de o servidor confirmar.
- **Na reserva da consulta: piora.** O horário pode já ter sido tomado, e o `.ics` não pode sair antes da gravação.
- **Nas ações reversíveis do painel: beneficia.** Por exemplo, um bloqueio que se desfaz.
- **Onde entra.** `esteira/14-funcionalidades/`.
- **O veredito.** **Beneficia** só no que se desfaz.

### 15. O elemento compartilhado entre páginas, com freio

- **O que é.** Um elemento que viaja de uma página para outra, como a lista que vira o detalhe.
- **O custo.**
  - O `layoutId` do Motion roda na linha principal e soma cerca de 38 kB ao pacote [E].
  - O `@view-transition` ainda não está em todos os navegadores.
  - O exemplo do guia oficial usa `<Suspense>` por seção, que o `CLAUDE.md` do projeto proíbe.
- **O veredito.** **Beneficia** como um momento só por site, fora da troca de página e medido pela régua dos quadros. **Piora** na
  navegação.

---

## 2. Os vereditos

### 2.1 · Os 20 conceitos (arquivo 01)

| Veredito | Conceitos |
|---|---|
| **Beneficia** | Kerning (`font-kerning: normal` nos títulos); tracking (fechar no título grande, abrir na caixa-alta pequena, zero no corpo; qualquer valor diferente de zero desliga as ligaduras opcionais [E, CSS Text 4]); leading (1,5 ou mais no corpo; 0,9 a 1,1 no título grande); x-height (o corpo dimensionado pela altura de x; `font-size-adjust` na fonte de reserva); line length (45 a 75 caracteres [H], nunca acima de 80); widow (`text-wrap: balance` nos títulos, `pretty` no corpo); tabular numbers (horário, preço, tabela, número que muda); optical centre; touch target (44 × 44 px no kit, acima do mínimo de 24 × 24 CSS px do WCAG 2.2, 2.5.8 [E]; o 44 × 44 é o 2.5.5, AAA [E]); safe area (`env(safe-area-inset-*)` [E]); OKLCH (dentro do sRGB, o P3 como acréscimo); affordance; progressive disclosure (um nível, no máximo dois); origin-aware animation; stagger (com teto); interruptible animation |
| **Beneficia com condição** | Shared element transition (um momento por site, medido); optimistic update (só no reversível) |
| **Indiferente** | Combobox (só para lista longa com busca, no painel; no site público, rádios, botões ou `<select>`) |
| **Piora** | O layout shift: o portão do kit é de 0,05 na carga, abaixo do limite "bom" de 0,1 do Core Web Vitals [E]; optimistic update na reserva |

### 2.2 · As 20 regras de animação (arquivo 02)

**A origem da lista:** é a narração de um vídeo de Charles Liu no Instagram, sem fonte citada. A maior parte das regras remonta a Emil
Kowalski e a Rauno Freiberg (Krehel). São **opinião de autor** [O]. As faixas da NN/g e do Material são **heurística** [H].

| Veredito | Regras |
|---|---|
| **Beneficia** | Ease-out for entrances; dropdowns de 150 a 250 ms (0 ms pelo teclado); scale to 0.97 on press (escala pelo tamanho: 0,96 no pequeno, 0,985 no grande); ease-in-out for moves; start popovers at 0.95; enter from the trigger; exit to the trigger; no bounce on everyday UI; don't tween while held; exits shorter (20 ou 25% é indiferente: a faixa heurística vai de 17 a 33%); overlap old & new states (troca no mesmo lugar); masks for reveals & colour (com a régua dos quadros); crossfade icons + blur |
| **Beneficia com condição** | Stagger list rows (o número exato é indiferente; o teto é que importa); stagger as details settle (em cena e confirmação); arcs for object movement (no momento, nunca na interface cotidiana); pulse to confirm success (uma vez, nunca em laço); rubber band past bounds (só no gesto próprio); reuse the same layoutId (fora da navegação) |
| **Indiferente** | Stretch moving knobs 12% no site de marca (beneficia na chave e no indicador do painel; os 12% não foram conferidos em nenhuma fonte primária) |
| **Piora** | O pulso em laço; o elástico na rolagem da página; o `layoutId` na troca de página; o arco na interface cotidiana |

**Os conflitos.** São 25, cada um com a solução (arquivo 02, seção 2). Os principais:

| Conflito | Solução |
|---|---|
| Sem quique × elástico | O elástico é resistência sob o dedo, e não quique |
| Ease-out × ease-in-out quando o objeto já entra se movendo | Decide o ponto de partida: o que começa invisível é entrada; o que começa à vista é movimento |
| "Nunca ease-in" × a saída por aceleração do kit | A saída que deixa a tela acelera; a que volta ao gatilho, à vista, desacelera |
| Pulso × movimento reduzido e WCAG 2.2.2 e 2.3.1 | Uma vez só; com movimento reduzido, só a cor e o texto |
| Escalonamento de 30 ms × listas longas | Teto total e só os seis primeiros itens |
| Escalonamento × menu | Uma entrada só por recipiente |

### 2.3 · Os 22 estilos de fundo (arquivo 03)

| Veredito | Estilos |
|---|---|
| **Beneficia com condição** | Single-hue landscape (com o lugar real); halftone (com motivo de impressão); grainy gradients (como luz com direção, e não como "aura"); paper texture (com função); contour lines (com o terreno real) |
| **Indiferente** | Felt texture; speckled graphite; grass texture; dithered images (piora no rosto); cloud sky; stippled gradients; squared-dot grids (beneficia como medida real); impressionist paintings (beneficia com motivo e acervo aberto) |
| **Piora por omissão** | Fluted glass, thermal gradients, blueprint grids e pixel mosaics (os quatro passam a beneficiar quando a matéria ou o dado é do cliente); water ripples; lens distortion; blurred photos (como fundo genérico); iridescent shapes; ASCII and pixels (fora da tecnologia) |

**Pinturas e fotos de fundo:** só em domínio público ou licença aberta, com a licença conferida no acervo. Os acervos conferidos:
- The Met Open Access;
- o National Gallery of Art;
- o Art Institute of Chicago: o termo foi conferido; a API está atrás da Cloudflare e não foi contornada;
- o Rijksmuseum;
- o Smithsonian;
- as texturas CC0 do Poly Haven e do ambientCG.

A licença do Unsplash não é licença aberta no sentido CC.

### 2.4 · A evidência sobre atenção, valor e recomendação (arquivo 04)

| Ponto | Fonte mais forte | Veredito para a esteira |
|---|---|---|
| A primeira impressão | Lindgaard 2006 e 2011 [PP] | **Beneficia:** a capa composta inteira no primeiro quadro |
| Estética e usabilidade | Tractinsky 2000; Tuch 2012 [PP] | **Beneficia depois do fluxo provado:** a beleza não salva a usabilidade ruim |
| Credibilidade pelo design | Fogg et al., 2003 [PP] | **Beneficia até um limiar;** o "polido demais" custa, e acima do limiar decide o conteúdo |
| Pico-fim | Alaybek 2022; Cockburn 2015 [PP] | **Beneficia:** desenhar o pior momento e o fim |
| Complexidade visual | Reinecke 2013 [PP] | **Beneficia:** medir a complexidade da primeira tela |
| Luxo percebido | Sevilla e Townsend 2016 [PP]; NN/g [H] | **O espaço e a foto real beneficiam. A serifa e o ritmo lento são convenção:** indiferentes por si |
| Recomendação | Moldovan 2011; De Angelis 2012 [PP] | **Beneficia, na ordem:** a utilidade dá o sinal positivo, a originalidade dá o volume. O site original que falha gera boca a boca negativo |
| Confiança em saúde | Sillence 2004 [PP]; Google [E] | **Beneficia:** a prova permitida pela norma |

---

## 3. O que beneficia, o que é indiferente e o que piora a produção de sites novos

| Beneficia | Indiferente | Piora |
|---|---|---|
| Os originais como portão da N1 | Os números exatos que divergem entre as fontes: 20% ou 25% na saída, 30 ou 40 ms no passo | O fundo sem tarefa (só matéria) |
| Um tipo de capa por rota e o teste de 5 s | A escolha entre feltro, papel, linho ou grafite, sem tarefa | A mesma composição de capa em todas as rotas |
| O fundo com tarefa, num dos oito sistemas | A serifa como "luxo" | Os estilos da moda dos templates sem matéria do cliente: o vidro canelado, a lente, a iridescência, o ASCII |
| O mapa de pico e fim | O combobox no site público | O `layoutId` e o elemento compartilhado na troca de página |
| Os tokens de movimento num lugar só, com o teto da coreografia | A bolinha que estica, no site de marca | A atualização otimista na reserva |
| O sinal em repouso | | O pulso em laço; o elástico na rolagem da página |
| O aviso de complexidade da primeira tela | | O "limpo demais", sem sinal de clique |
| A tira das aberturas | | A curva escrita por extenso no código |
| As perguntas práticas no texto e o teste da troca de nome | | |
| `text-box-trim`, `sibling-index()` e `position-anchor` | | |

---

## 4. A esteira nova

**O que muda.** As fases N1 a N9 continuam as mesmas; o que este estudo acrescenta vai marcado **[novo]**.

### 4.1 · As fases, os MCPs e os modelos

Os MCPs seguem a seção "MCPs por fase" do `CLAUDE.md` do projeto: a pesquisa pesada roda em subagente, que devolve no máximo 300
palavras. Os modelos são recomendação deste estudo [O], para equilibrar a qualidade e o consumo: o Opus 5.5 onde se julga, o Sonnet
5.5 onde se executa e o Haiku 5.5 onde se confere.

| Fase | O que se faz | O que é novo | MCP | Modelo |
|---|---|---|---|---|
| **N1 · A imersão** | O negócio, o material, as normas | **[novo]** Os originais como portão; a matriz de provas permitidas do nicho | refcat e exa, em subagente | Opus (o condutor); Sonnet (a pesquisa) |
| **N2 · A estratégia** | A história, a voz, os públicos | **[novo]** As perguntas práticas da cliente; o mapa de pico e fim dos fluxos | — | Opus |
| **N3 · As rotas** | As referências, o conceito, as rotas | **[novo]** Um tipo de capa por rota; um sistema de fundo por rota, com a tarefa escrita | refcat e exa (o Firecrawl, se voltar a autenticar) | Opus; Sonnet (a coleta) |
| **N4 · As telas** | As telas da mesa e os testes | **[novo]** A capa do celular; a tira das aberturas; o teste de memória de 5 s; o aviso de complexidade; a sessão de fotos planejada pelas telas | Figma, opcional | Opus (a direção); Sonnet (a exportação) |
| **N5 · O movimento** | O protótipo de movimento e o de risco | **[novo]** Só com os tokens; os conflitos da seção 2.2 resolvidos por escrito | context7 (Motion, View Transitions) | Sonnet |
| **O fecho** | O painel de três críticos às cegas, o caderno, a aprovação | — | — | Opus (os críticos) |
| **N6 · A mesa** | A construção pelas telas aprovadas | **[novo]** Os tokens da base; os três recursos de CSS novos; o sinal em repouso | context7 | Sonnet |
| **N7 · O celular** | As telas e o código do celular | **[novo]** O gesto 1:1 e o elástico; a área segura em tudo que é fixo | context7 | Sonnet |
| **N8 · O polimento** | O acabamento | **[novo]** Os fins dos fluxos: a confirmação, o e-mail, o lembrete, a 404, o rodapé | — | Sonnet |
| **N9 · A avaliação** | A régua, o painel, o relatório | **[novo]** A checagem dos itens 1 a 20 abaixo | playwright, em subagente | Haiku (a régua e a checagem); Opus (o painel) |

### 4.2 · A checagem de qualidade (acréscimos à régua e ao ciclo de QA)

**O que é medido por ferramenta [M] e o que é conferido por pessoa [P]:**

1. **[P]** As rotas têm tipos de capa diferentes; cada fundo tem uma tarefa escrita no roteiro de cenas.
2. **[P]** O teste de memória de 5 s: o desconhecido diz o que o negócio faz e lembra um elemento.
3. **[M]** O aviso de complexidade da primeira tela, com o limite a calibrar no primeiro site.
4. **[P]** A tira das aberturas: nenhuma abertura repete o esqueleto da anterior.
5. **[P]** O mapa de pico e fim: o pior momento e o fim de cada fluxo estão desenhados.
6. **[P]** O teste da troca de nome no título da capa e nos títulos de seção.
7. **[M]** Todo vínculo do texto corrido tem sublinhado em repouso; todo botão tem forma de botão.
8. **[M]** Alvo de toque de 44 × 44 px, com o espaço entre os alvos medido.
9. **[M]** Tudo que é fixo ou encosta na borda respeita `env(safe-area-inset-*)`; o foco não fica sob a barra fixa (WCAG 2.4.11 [E]).
10. **[M]** O CLS de 0,05 na carga (o portão que o kit já tem).
11. **[M]** Os algarismos tabulares em horário, preço e tabela.
12. **[M]** `text-wrap: balance` nos títulos e `pretty` no corpo; `font-kerning: normal` nos títulos.
13. **[M]** Nenhum `letter-spacing` diferente de zero onde a fonte tem ligadura opcional em uso.
14. **[M]** O contraste do texto sobre o fundo no pior ponto (o kit já mede).
15. **[M]** Nenhuma curva nem duração escrita fora dos tokens (uma busca por `cubic-bezier(` e por `ms` fora de `movimento.css`).
16. **[M]** O escalonamento respeita o teto total e escalona só os seis primeiros itens.
17. **[M]** Com movimento reduzido, cada tipo de animação vira o que a tabela do arquivo 02, seção 3.6, manda.
18. **[P]** Nenhuma atualização otimista em ação que não se desfaz.
19. **[M]** O elemento compartilhado, se houver, fora da troca de página e aprovado pela régua dos quadros.
20. **[P]** Toda pintura ou foto de terceiro com a licença aberta conferida no acervo e guardada.

### 4.3 · Os tokens de design

| Grupo | O token | De onde |
|---|---|---|
| **Tipografia** | A escala fixa pelo caráter (1,25, 1,333, 1,5 ou 1,618), já no kit; **[novo]** o corpo dimensionado pela altura de x e `font-size-adjust` na fonte de reserva; `font-kerning: normal` nos títulos | `05-tipografia.md`, seção 6.0; arquivo 01 |
| **Medida** | 45 a 75 caracteres no corpo, nunca acima de 80 [H] | Arquivo 01 |
| **Entrelinha** | 1,5 ou mais no corpo; 0,9 a 1,1 no título grande | Arquivo 01 |
| **Espaço** | Múltiplos de 4 px (já no kit) | `07-composicao.md`, seção 3 |
| **Cor** | Em OKLCH, dentro do sRGB, com o P3 como acréscimo (já no kit) | `06-cor-forma-e-superficie.md` |
| **Toque** | 44 × 44 px, com espaço entre os alvos | Arquivo 01 |
| **Fundo** **[novo]** | `--fundo-tarefa`: documento, luz, lugar, impressão, óptica, atmosfera, sinal ou medida. A escala da matéria sob o texto corrido fica abaixo do limiar de leitura (desvio de ~2 níveis de cinza, medido no site anterior) | Arquivo 03, seções 5 e 7 |

**Os oito sistemas de fundo** (arquivo 03, seção 5). Cada um junta o fundo, a tipografia e o movimento, e eles se distinguem pelo que o
fundo **é**, e não pelo grão:

| Sistema | O fundo é | Serve a |
|---|---|---|
| A matéria do ofício | A superfície do trabalho; o movimento é a marca que fica | Quem trabalha com as mãos e o papel |
| A luz do lugar | A luz pela hora real; a tarde avança com a rolagem | Quem tem um lugar com luz própria |
| A cartografia | O lugar medido: o terreno real, a planta, o traço que se desenha | Imobiliária, turismo, clínica de bairro |
| A retícula | O impresso; a escala do ponto muda com a rolagem | Editorial, gráfica, café, música |
| A óptica | Algo visto através de vidro, lente ou água | Óptica, vidraçaria, spa |
| A atmosfera | Céu, paisagem ou pintura em domínio público, com profundidade pela distância | Pousada, terapia |
| O sinal digital | Pixel, ASCII, 1 bit | Só tecnologia |
| O fundo como medida | Um dado real do negócio na cor | Agenda com lotação, academia |

### 4.4 · Os tokens de movimento

O conjunto completo, com o CSS e o Motion, está no arquivo 02, seção 3. O resumo:

**A duração por tipo e por tamanho, na mesa, em ms:**

| Tipo \ tamanho | P (até 64 px) | M (até 480 px) | G (painel, folha, diálogo) | T (tela cheia, página) |
|---|---|---|---|---|
| Pressão | 100 | 120 | 120 | — |
| Entrada | 150 | 200 | 300 | 400 |
| Saída (0,75 a 0,8 × a entrada) | 110 | 150 | 230 | 300 |
| Confirmação (uma vez) | 300 | 400 a 600 | 400 a 600 | — |
| Troca de estado | 300 (ícone) | 150 a 200 (cor) | 200 | — |

- **Pelo teclado:** 0 ms.
- **No celular:** teto de 300 ms para o tamanho G e o T.
- **Exceção a decidir:** a folha de borda inteira no celular (seção 6).

**A duração pela distância** [O, inferência deste estudo]:
- `t(d) = clamp(120 ms, 100 ms + 6 ms × √d, t_max)`, com `t_max` de 400 ms na mesa e 300 ms no celular, e mais 40 ms se a peça cobre
  mais da metade da tela.
- Usa a raiz da distância porque o olho percebe a velocidade, e não o tempo.
- O Material diz que a duração cresce com a distância e a área [H].

**As curvas, com nome:**

| Token | Valor | Para quê |
|---|---|---|
| `--mov-curva-entrada` | `cubic-bezier(0.05, 0.7, 0.1, 1)` | O que aparece |
| `--mov-curva-saida` | `cubic-bezier(0.3, 0, 0.8, 0.15)` | O que sai da tela |
| `--mov-curva-move` e `--mov-curva-recolhe` | `cubic-bezier(0.2, 0, 0, 1)` | O que começa e termina à vista, e o que volta ao gatilho |
| `--mov-curva-folha` | `cubic-bezier(0.32, 0.72, 0, 1)` | A folha que sobe da borda (a curva do Vaul) |
| `--mov-curva-cor` | `ease` | A troca de cor |
| `--mov-curva-tempo` | `linear` | O tempo que passa: segurar, progresso |

O arquivo 02 traz mais sete curvas.

**As molas no Motion:**
- **De interface,** do Material 3, com amortecimento ζ 0,9: pequena (rigidez 1.400), média (700) e grande (300).
- **De efeito,** com ζ 1: para a cor e a opacidade.
- **As da marca:**
  - o retorno, sem quique;
  - a soltura, com `bounce` de até 0,15, só depois de um gesto;
  - a peça grande, superamortecida.

**As escalas:**
- **A pressão:** de 0,96 a 0,985, pelo tamanho: encolher de 2 a 5 px.
- **A entrada:** a dica a 0,97, o menu a 0,95 e o diálogo a 0,96.
- **O deslocamento:** 4, 8 ou 16 px.
- **O desfoque:** 2 ou 4 px, com teto de 10 px.

**O escalonamento:** passo de 40 ms; teto de 0 ms na lista de uso diário, 300 ms na ocasional e 500 ms uma vez por visita; só os seis
primeiros itens.

**Com movimento reduzido:** "menos e mais suave, não zero".
- **A entrada:** vira dissolução de até 150 ms.
- **A saída:** vira dissolução de até 100 ms.
- **O que some:** o percurso, a escala e o atraso.
- **O que fica:** o arraste 1:1, porque é da pessoa.

**A tabela por tipo** está no arquivo 02, seção 3.6.

---

## 5. As redundâncias

Os derivados que se fundem a um item já existente, pela mesma implementação ou pelo mesmo efeito percebido:

**Entre as listas:**

| Funde-se | Com | Por quê |
|---|---|---|
| Stagger (conceito 18) | Stagger list rows e Stagger as details settle (regras 3 e 6) | O mesmo efeito: os itens entram um depois do outro |
| Origin-aware animation (conceito 17) | Enter from the trigger e Exit to the trigger (regras 11 e 12) | A mesma origem espacial |
| Interruptible animation (conceito 19) | Don't tween while held (regra 14) | O valor que segue a mão |
| Shared element transition (conceito 20) | Reuse the same layoutId (regra 20) e a troca de página | O mesmo objeto que viaja |

**Nas animações,** as 20 regras se reduzem a 10 ideias, mais a máscara como técnica à parte:
- a entrada pelo gatilho com a saída para ele;
- a escala de 0,97 na pressão com a de 0,95 no balão;
- os três escalonamentos com a sobreposição;
- o "não interpolar enquanto segura" com o elástico.

**Nos conceitos:**
- o kerning de caixa-alta, com o tracking;
- a altura de x da fonte de reserva e o contador, com o layout shift;
- o `text-box-trim`, com o centro óptico;
- o seletor de data, que é uma grade e não um combobox, com os algarismos tabulares e o alvo de toque;
- o sublinhado que se desenha e o detalhe no hover, com a affordance.

**Nos fundos:**
- grainy gradients com stippled gradients;
- halftone com dithered images e a risografia;
- pixel mosaics com ASCII and pixels;
- fluted glass com lens distortion e water ripples, que são o mesmo deslocamento do que está atrás;
- a iridescência parada com o degradê;
- o papel milimetrado com a grade de pontos;
- paper, felt, speckled graphite, grass e o linho, que são uma troca de grão só;
- o céu pela hora com a luz da hora;
- a paisagem de um matiz com a foto desfocada de paisagem.

**Nas lacunas:**
- a página interna, com as aberturas;
- o rodapé, os estados vazios e de erro e a 404, com os fins dos fluxos;
- o "orgulho de mostrar", com o momento compartilhável;
- a fluência, com a complexidade.

---

## 6. O que pede decisão, e o que não foi conferido

**Pede decisão do condutor, Matheus Castro Oliveira de Luna Garcia:**
1. **A folha que sobe no celular:** o kit usa 300 ms; o Vaul usa 500 ms, com uma curva íngreme que parece rápida. O estudo 02 propõe
   de 400 a 500 ms para a folha de borda inteira e cerca de 200 ms para a folha pequena.
2. **A entrada destas propostas no kit:** pelo `producao/CLAUDE.md`, o kit não se edita por cliente, e as mudanças vão ao repositório do
   Atlas. Nada foi alterado nos arquivos da norma: este estudo só propõe.
3. **Os três números do kit a corrigir:**
   - a curva `0.2, 0, 0, 1`, chamada de "emphasized" no kit e de "standard" na fonte do Material [E];
   - as molas do Material 3 Expressive, citadas no kit como amortecimento 0,8 e rigidez 380, sem conferência; a fonte do Android traz
     0,9 com 1.400, 700 e 300;
   - o passo do escalonamento, de 40 ms no kit, contra 30 ms na lista (a diferença é indiferente; falta o teto).

**Não conferido na fonte** (22 itens, marcados nos arquivos):
- **Da percepção:**
  - a primeira impressão em 50 ms no celular;
  - a proporção exata de comentários de design em Sillence;
  - o r da metanálise publicada do pico-fim;
  - o livro *Contagious*;
  - a Baymard sobre saúde;
  - as datas de dois Sites do Dia.
- **Dos conceitos:**
  - os 48 dp na página do Material 3;
  - a posição do centro óptico, que é só opinião;
  - o `pretty` no Safari 26;
  - o limiar de opções do combobox;
  - o `@view-transition` no Firefox.
- **Das animações:**
  - os 12% da bolinha;
  - o padrão do `dragElastic` do Motion;
  - as molas 0,8/380;
  - a frase da Apple na WWDC18;
  - as páginas de tokens do Material 3 e da HIG de movimento, que não renderizaram.
- **Dos fundos:** o prazo de 70 anos da Lei 9.610/1998 para o domínio público (o site do Planalto não respondeu).

---

## 7. As fontes principais

As listas completas, numeradas e com a data de acesso, estão no fim de cada arquivo:
- 77 fontes no 01;
- as do 02, do 03 e do 04.

As principais, todas acessadas em 10.11.2026:

**Especificação [E]**
- WCAG 2.2: o tamanho do alvo, mínimo (2.5.8) e ampliado (2.5.5); o contraste (1.4.3 e 1.4.11); o espaçamento de texto (1.4.12); o foco
  não encoberto (2.4.11); pausar, parar e ocultar (2.2.2); a animação por interação (2.3.3).
  https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html ·
  https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html ·
  https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html ·
  https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html ·
  https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html ·
  https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html ·
  https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html ·
  https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- O padrão combobox do WAI-ARIA APG: https://www.w3.org/WAI/ARIA/apg/patterns/combobox/
- CSS Color 4 (OKLCH): https://www.w3.org/TR/css-color-4/ · CSS Fonts 4: https://www.w3.org/TR/css-fonts-4/ · CSS Text 4:
  https://drafts.csswg.org/css-text-4/ · CSS Environment Variables: https://drafts.csswg.org/css-env-1/
- View Transitions 1 e 2: https://www.w3.org/TR/css-view-transitions-1/ · https://drafts.csswg.org/css-view-transitions-2/
- CLS (Core Web Vitals): https://web.dev/articles/cls
- MDN: https://developer.mozilla.org/en-US/docs/Web/CSS/text-box-trim ·
  https://developer.mozilla.org/en-US/docs/Web/CSS/sibling-index · https://developer.mozilla.org/en-US/docs/Web/CSS/position-anchor
- Motion (a documentação da API): https://motion.dev/docs/spring · https://motion.dev/docs/stagger ·
  https://motion.dev/docs/react-layout-animations · https://motion.dev/docs/react-reduce-bundle-size ·
  https://motion.dev/docs/react-accessibility
- O código do Vaul e do Sonner: https://github.com/emilkowalski/vaul · https://github.com/emilkowalski/sonner

**Heurística [H] e estudos revisados por pares [PP]**
- A NN/g, sobre a duração da animação, o elemento clicável e a interface plana:
  https://www.nngroup.com/articles/animation-duration/ · https://www.nngroup.com/articles/clickable-elements/ ·
  https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/
- O Material 3, sobre as curvas, as durações e os padrões de transição:
  https://m3.material.io/styles/motion/easing-and-duration/tokens-specs · https://m3.material.io/styles/motion/transitions/transition-patterns
- A Apple, nas sessões da WWDC23 sobre animação e da WWDC18 sobre movimento:
  https://developer.apple.com/videos/play/wwdc2023/10158/ · https://developer.apple.com/videos/play/wwdc2018/803/
- Butterick, *Practical Typography*: https://practicaltypography.com/line-length.html · https://practicaltypography.com/kerning.html ·
  https://practicaltypography.com/letterspacing.html · https://practicaltypography.com/line-spacing.html
- A WebKit, sobre o `text-wrap: pretty` e a área segura: https://webkit.org/blog/16547/better-typography-with-text-wrap-pretty/ ·
  https://webkit.org/blog/7929/designing-websites-for-iphone-x/
- Lindgaard et al., 2006, sobre a primeira impressão: https://doi.org/10.1080/01449290500330448
- Tuch et al., 2012, sobre a beleza e a usabilidade: https://doi.org/10.1016/j.chb.2012.03.024
- Fogg et al., 2003, sobre a credibilidade: https://dl.acm.org/doi/10.1145/997078.997097
- Alaybek et al., 2022, a metanálise do pico-fim: https://doi.org/10.1016/j.obhdp.2022.104149
- Cockburn et al., CHI 2015: https://dl.acm.org/doi/10.1145/2702123.2702139
- Reinecke et al., CHI 2013, sobre a complexidade visual: https://doi.org/10.1145/2470654.2481281
- Moldovan et al., 2011, sobre a originalidade e a utilidade no boca a boca: https://doi.org/10.1016/j.ijresmar.2010.11.003
- De Angelis et al., 2012: https://journals.sagepub.com/doi/10.1509/jmr.11.0136
- Sillence et al., CHI 2004, sobre a confiança em sites de saúde: https://dl.acm.org/doi/10.1145/985692.985776
- O Google, sobre o conteúdo útil: https://developers.google.com/search/docs/fundamentals/creating-helpful-content

**Acervos e licenças abertas**
- https://www.metmuseum.org/policies/image-resources
- https://www.nga.gov/artworks/free-images-and-open-access
- https://www.artic.edu/open-access/open-access-images
- https://polyhaven.com/license
- https://docs.ambientcg.com/license/

**Opinião [O]**
- Emil Kowalski: https://emilkowal.ski/ui/great-animations · https://emilkowal.ski/ui/7-practical-animation-tips ·
  https://github.com/emilkowalski/skill
- O vídeo de Charles Liu, origem da lista de 20 regras (sem data conferida).
