# Quadro de referências · ramo "agência / estúdio web" (o site do Atlas)

**Leitura:** 14.11.2026, pelas páginas públicas do Awwwards, do Recent (ex-Godly) e do SiteInspire, lidas por WebFetch (texto da página, sem navegador). **Formato:** `esteira/12-inspiracao-e-referencias.md`, §6.1 (a ficha) e §6.2 (os quatro passos); `esteira/22-repertorio.md`, §1.3 e §9.

**Marcação:** [V] conferido na URL citada, no dia; [I] inferência minha (a técnica provável, a tradução); **não confirmado** quando a fonte não fecha.

**O que este quadro NÃO tem (e o §6.1 pede):**
- **as capturas a 1440 e a 390 px, a densidade 2, e os vídeos do "momento":** a tarefa vetou as ferramentas de captura do repo. Logo, todo "momento" abaixo vem do nome e das marcações do "Element" no Awwwards, ou da descrição da galeria. A mecânica precisa ser vista no navegador antes de qualquer decisão (`node producao/ferramentas/estudar-referencia.mjs <endereço>`, §6, passo 2);
- **a norma** (§6, passo 4): são todas agências estrangeiras, sem norma de conselho. O que seria infração aqui fica anotado na ficha (o cookie, o recurso de terceiro, a falta de movimento reduzido).

**As restrições do Atlas que filtram as traduções** (do brief e da memória do projeto):
- a estrutura das sete páginas não muda;
- ficam as fontes Archivo Black, Archivo e Inter, o A com a mão que ergue o globo, o globo, a esfera de arame e a paleta navy, creme e bronze;
- o movimento só usa transform e opacity; o shader ou o canvas entram só se a direção os justificar;
- a pausa e o movimento reduzido param tudo; 60 FPS;
- zero cookies e nenhum recurso de terceiro em tempo de execução;
- e, dos ajustes de 02 e 03.11 e das regras do kit: nenhum código à vista, nenhuma parte presa na rolagem, nenhum desfoque durante a rolagem, nenhum efeito em série dentro do site.

---

## 1. As referências-alvo (cinco)

Os pesos são os do júri: design 40%, usabilidade 30%, criatividade 20%, conteúdo 10% (https://www.awwwards.com/about-evaluation/, já citado no kit, §3.7).

| # | Site | Prêmio [V] | Geral | Des. | Usab. | Criat. | Cont. | Dev | Papel no quadro |
|---|---|---|---|---|---|---|---|---|---|
| A1 | Immersive Garden (immersive-g.com) | SOTD 07.01.2025; **SOTM jan. 2025** | 8,00 | 8,09 | 7,51 | **8,40** | 8,34 | 7,50 | criatividade ≥ 8; matéria e relevo |
| A2 | Lusion v3 (lusion.co) | SOTD 02.10.2023; **SOTY 2023** (ver a ficha) | 8,25 | 8,26 | 7,95 | **8,65** | 8,26 | 8,41 | criatividade ≥ 8; um mundo 3D numa só cor |
| A3 | Locomotive (locomotive.ca) | SOTD 30.03.2023 | 8,20 | **8,44** | 7,74 | 8,32 | 8,38 | 8,34 | design ≥ 8 em duas cores, o ofício sério |
| A4 | Akaru (akaru.fr) | SOTD 01.04.2024; **SOTM abr. 2024** | 7,91 | 8,04 | 7,61 | 7,98 | 8,11 | 7,48 | a agência de sites vitrine e de loja, o par de negócio do Atlas |
| A5 | Igloo Inc (igloo.inc) · **fora do ramo** | SOTD 23.07.2024; Site do Ano (ver a ficha) | 7,92 | 8,05 | 7,50 | **8,31** | 7,91 | 7,66 | um mundo-matéria (o gelo) em cinza e azul-ardósia |

**Média dos cinco** [I, calculada]: geral 8,06; design 8,18; usabilidade 7,66; criatividade 8,33; conteúdo 8,20. Os cinco estão acima do décimo superior do ano (7,63; §3.7). **Os cinco são alvos de direção, e não metas de nota**: as metas ficam em `qualidade/11-design-e-anti-ia.md`, §11.8.

**O padrão comum** [V, pelas cores declaradas em cada página]: os cinco declaram **duas cores**. A1 usa #000000 e #c2c2c2; A2, #1a2ffb e #f0f1fa; A3, #000 e #FFF; A4, #F1EFEB e #0E0E0E; A5, #b6bac5 e #383e4e. Isso confirma o §3.6: a paleta curta, elevada pelo acabamento. O navy e o creme do Atlas, com o bronze como terceira tinta, cabem nisso.

### A1 · Immersive Garden — o baixo-relevo
- **Página do prêmio:** https://www.awwwards.com/sites/immersive-garden-website [V]. O SOTM de janeiro de 2025 consta da lista https://www.awwwards.com/websites/sites_of_the_month/ [V].
- **Marcações:** Experimental, Animation, 3D, Gestures / Interaction, Project Page, Contentful [V].
- **Elements:** Contact, Projects Listing, Sections, **Bas-relief** (homepage, 3D, background, detail: https://www.awwwards.com/inspiration/bas-relief-immersive-garden-website), Rapid Scroll feature, **Menu Transition** (https://www.awwwards.com/inspiration/menu-transition-immersive-garden-website) [V].
- **O momento:** um fundo em baixo-relevo, matéria esculpida que a luz revela, por trás do conteúdo da página inicial. A mecânica exata (luz pelo ponteiro ou pela rolagem) está **não confirmada**: precisa do vídeo.
- **A técnica provável** [I]: WebGL, com a malha em relevo ou o mapa de normais e uma luz que se move.
- **A tradução para o Atlas** [I]:
  - **abstrair:** "o fundo é uma matéria em relevo que a luz revela devagar; o conteúdo flutua à frente";
  - **trocar a matéria:** o relevo da costa de Niterói e da boca da baía (os morros, a Pedra do Índio, o Morro do Morcego), em navy sobre navy, com o realce em bronze;
  - **combinar:** com a luz do cursor que o Atlas já tem (`components/ilhas/luz-do-cursor.tsx`) e com a cartografia em relevo sombreado (o mapa físico do mundo real);
  - **a distância:** o assunto é outro (a geografia real, e não a escultura abstrata) e o meio também (a imagem pré-renderizada com uma máscara de luz, e não a malha 3D).
- **O que não se toma:** o modelo, a textura e a composição da página inicial.

### A2 · Lusion v3 — um mundo 3D numa cor só
- **Página do prêmio:** https://www.awwwards.com/sites/lusion-v3 [V]. As marcações são Design Agencies, Animation, Clean, 3D e About Page; as cores, #1a2ffb e #f0f1fa [V].
- **Site do Ano de 2023:** consta como "SOTY, 2023" na coleção https://www.awwwards.com/awwwards/collections/agency-portfolios/ [V]. A página anual (https://awwwards.com/annual-awards-2023/site-of-the-year) devolveu 404 na leitura; o título também é citado pela própria Lusion na Codrops (https://tympanus.net/codrops/2026/04/13/lusion-where-digital-craft-meets-ambitious-experimentation/). Na página do Awwwards, está **não confirmado**.
- **Elements:** Project Page, Home Page, About Page, **Scroll animation**, **Reactive cursor interaction** [V]. O Dev Award deu 10,00 em animações e transições [V].
- **O momento:** uma cena 3D na página inicial que reage ao ponteiro e conduz a rolagem. Os detalhes estão **não confirmados** sem vídeo.
- **A técnica provável** [I]: three.js ou WebGL próprio, com a física leve sob o ponteiro.
- **A tradução para o Atlas** [I]:
  - **abstrair:** "o site inteiro é um objeto só, em uma cor dominante, e o ponteiro o toca";
  - **trocar a matéria:** a esfera de arame é o objeto, o navy é o campo, e o bronze aparece só onde o ponteiro toca. O toque inclina a esfera alguns graus com transform, sem física;
  - **combinar:** com o globo da marca (a mão que ergue) e com a esfera armilar dos instrumentos náuticos;
  - **a distância:** na Lusion, a cena muda a cada seção; no Atlas, um só objeto atravessa o site, contido e sem cenas.
- **O que não se toma:** as cenas, os modelos e o azul #1a2ffb.

### A3 · Locomotive — o rigor em preto e branco
- **Página do prêmio:** https://www.awwwards.com/sites/locomotive-r [V]. As marcações são Business & Corporate, Design Agencies, Portfolio, About Page e Microinteractions [V].
- **SOTM de março de 2023:** consta como "SOTM, Mar 2023" na coleção de portfólios de agência [V]. A página do site lista só o SOTD, e a lista de SOTM lida chega só a abr. 2024: **não confirmado**.
- **Elements:** Color scheme (o menu: https://www.awwwards.com/inspiration/scroll-interaction-locomotive-r; o endereço e o nome estão trocados na própria página), Featured projects, Scroll interaction, Career hero, Team [V].
- **O momento:** o menu troca o esquema de cor do site inteiro, e a rolagem dá ritmo aos projetos em destaque. A mecânica exata está **não confirmada**.
- **A técnica provável** [I]: variáveis de CSS trocadas por uma classe na raiz e a rolagem suave (a Locomotive é a autora do Locomotive Scroll [I]).
- **A tradução para o Atlas** [I]:
  - **abstrair:** "o rigor da grade e a tipografia grande fazem a autoridade; a cor é uma decisão do leitor";
  - **trocar a matéria:** o Archivo Black em escala de cartaz, sobre a grade de meridianos e paralelos, que é a grade do atlas;
  - **combinar:** com a prancha de atlas impresso (a legenda, a escala, a rosa dos ventos);
  - **a distância:** a matéria do Atlas é a cartografia, e não o neutro suíço.
- **O que não se toma:** a frase de marca ("Freshness guaranteed"), a grade de projetos e o menu.

### A4 · Akaru — a agência de sites que vende o ofício
- **Página do prêmio:** https://www.awwwards.com/sites/akaru-2 [V]. O SOTM de abril de 2024 está na lista de SOTM [V] e no blog https://www.awwwards.com/new-akaru-identity-and-website.html (citado pela busca, não aberto).
- **A descrição:** "a web agency specializing in creating showcase and e-commerce websites. Tailored sites with personality" [V]. É o mesmo negócio do Atlas, numa escala maior.
- **Marcações:** E-Commerce, Colorful, Unusual Navigation, Filters and Effects, About Page; cores #F1EFEB e #0E0E0E [V].
- **Elements:** Hover effect (galeria), Homepage animation, Menu animation, Lateral slider [V].
- **O momento:** a animação da página inicial e o menu animado. Os detalhes estão **não confirmados**.
- **A técnica provável** [I]: o WebGL e os filtros sobre as imagens dos projetos.
- **A tradução para o Atlas** [I]:
  - **abstrair:** "uma agência de sites para pequenos e médios negócios pode ganhar o júri com personalidade, sem falar de tecnologia";
  - **trocar a matéria:** a voz simples para o cliente (a regra de 03.11), o ofício mostrado pelo resultado, e não pelo código;
  - **combinar:** com a Locomotive (A3), no rigor;
  - **a distância:** sem o colorido nem os filtros da Akaru.
- **O que não se toma:** a paleta, o slider e os textos.

### A5 · Igloo Inc — fora do ramo: o mundo-matéria
- **Página do prêmio:** https://www.awwwards.com/sites/igloo-inc [V]. É a holding da Pudgy Penguins; os criadores são abeto e Bureaux [V].
- **Site do Ano:** a lista de SOTM (https://www.awwwards.com/websites/sites_of_the_month/) a dá como Site do Ano [V]. O ano de 2024 é inferido da data do SOTD: **não confirmado**.
- **Marcações:** Infinite Scroll, Transitions, 3D; cores #b6bac5 e #383e4e, um azul-ardósia vizinho do navy [V]. O Dev Award deu 9,60 em animações [V].
- **Elements:** Content Page, Links (o rodapé) [V].
- **O momento:** o site é um mundo de gelo que se atravessa com a rolagem. Os detalhes estão **não confirmados**.
- **Por que fora do ramo** (§6.1): resolve a linguagem da marca. Uma matéria única (o gelo) vira o mundo inteiro, em duas cores frias.
- **A tradução para o Atlas** [I]:
  - **abstrair:** "uma matéria só, tirada do nome da marca, vira o ambiente de todas as páginas";
  - **trocar a matéria:** a do Atlas é o papel-mapa e o metal do instrumento: o bronze do astrolábio e o navy da carta náutica. **Cuidado:** o bege e o papel estão vetados desde 02.11, e o "papel-mapa" aqui é a linha e a gravura, nunca o fundo bege;
  - **combinar:** com A1 (o relevo);
  - **a distância:** sem 3D em tempo real, sem a rolagem infinita e sem gelo.
- **O que não se toma:** as cenas, os personagens e a rolagem infinita.

---

## 2. As referências de detalhe (dez, de três fontes)

As fontes são o Awwwards (os "Elements" e as Menções Honrosas), o Recent (ex-Godly) e o SiteInspire.

| # | O detalhe | O site e a fonte | O prêmio [V] | O momento (o princípio) | A técnica provável [I] | A tradução para o Atlas [I] |
|---|---|---|---|---|---|---|
| D1 | **404** | 14islands V4; https://www.awwwards.com/inspiration/404-14islands-v4, com a página real em https://www.14islands.com/404 | SOTD 31.12.2023: 7,26 (des. 7,33 · usab. 7,27 · criat. 7,01 · cont. 7,45); https://www.awwwards.com/sites/14islands-v4 | A 404 é um momento da marca, e não um erro: preta, mínima, com uma distorção de água (as marcações: webgl, water, distortion) | Um shader de distorção | **"Fora do mapa":** a esfera de arame perde os meridianos um a um (opacity) e fica só o equador. O texto: "Este endereço não está no nosso atlas", com a volta ao início. Sem shader |
| D2 | **O rodapé que reage ao ponteiro** | 14islands V4; https://www.awwwards.com/inspiration/watercolor-interaction-14islands-v4 | O mesmo SOTD | O rodapé reage ao ponteiro com aquarela (as marcações: mouse interaction, colorful, creative footer) | Um canvas ou WebGL de fluido | **As linhas de rumo:** uma rosa dos ventos no rodapé; o ponteiro acende, em bronze, as linhas de rumo (os loxodromos dos portulanos), já desenhadas e que se apagam (opacity). Fica só no rodapé, sem repetir em outra seção |
| D3 | **O baixo-relevo de fundo** | Immersive Garden; https://www.awwwards.com/inspiration/bas-relief-immersive-garden-website | SOTM jan. 2025 (A1) | Ver A1 | A malha 3D com a luz | Ver A1 e a ideia I4 |
| D4 | **A transição do menu** | Immersive Garden; https://www.awwwards.com/inspiration/menu-transition-immersive-garden-website | SOTM jan. 2025 | O menu abre como uma mudança de cena, e não como uma gaveta (**não confirmado** sem vídeo) | A máscara com clip ou transform | O menu do celular abre como uma carta que se desdobra: dois painéis navy em scaleY, com os meridianos de fundo. Só transform |
| D5 | **A abertura que nasce do logotipo** | Lama Lama; https://www.awwwards.com/inspiration/intro-animation-from-our-icon-logo-lama-lama-1 | SOTD 20.07.2026: 7,51 (des. 7,64 · usab. 7,36 · criat. 7,52 · cont. 7,39); https://www.awwwards.com/sites/lama-lama-2 | A animação de entrada parte do ícone da marca (as marcações: animation, icon, transition) | O SVG com transform | **A mão ergue o globo:** uma vez por sessão, o globo sai da mão do A e cresce até o lugar do globo da capa (FLIP, só transform). Ver I2 |
| D6 | **O pedido de orçamento em passos** | Lama Lama; https://lamalama.com/ e https://www.awwwards.com/inspiration/we-ve-put-it-all-in-one-deck-no-sales-pitch-lama-lama-1 | O mesmo SOTD | O "Start a project" em passos (Back, Next, Submit): o tipo, o nome, o e-mail, a empresa e a mensagem. A confirmação diz "Now let's see what we can make together" [V, lido na página]. O "deck, no sales pitch" junta tudo num só lugar | Um formulário em etapas | **O orçamento como uma rota:** cada passo é um ponto da rota, numa linha de navegação; o envio é "a chegada", com uma frase na voz do Atlas. A página `/orcamento` continua a mesma; muda só o acabamento interno |
| D7 | **A troca de esquema de cor no menu** | Locomotive; https://www.awwwards.com/inspiration/scroll-interaction-locomotive-r | SOTD 30.03.2023 (A3) | O leitor escolhe o tom do site | As variáveis de CSS na raiz | **Dia e noite na baía:** navy (a noite) e creme (o dia), escolhidos à mão ou pela hora de Niterói. Pede o aval, porque mexe na identidade |
| D8 | **O relógio vivo da cidade do estúdio** | Porto Rocha; https://recent.design/i/t2nnldv-porto-rocha (categoria Agency; as marcações: Typographic, Big Background Image, Editorial) | Sem prêmio do Awwwards conferido. O Recent o registra com 117,3 mil impressões [V] | A data e a hora ao vivo da cidade do estúdio ("Friday, November 13 London, 16:53:21", lido em https://www.portorocha.com/) [V]. Se o relógio corre ao vivo: **não confirmado** (a leitura foi estática) | `Intl.DateTimeFormat` com `timeZone` e um intervalo de 1 s | **"Niterói, 14:32":** a hora local no rodapé, calculada no aparelho, sem API. Ver I3 |
| D9 | **O globo como índice de lugares** | Discovery Builders (por Outpost); https://www.awwwards.com/inspiration/webgl-globe-discovery-builders | Menção Honrosa em 09.06.2023; só votos da comunidade, sem nota do júri; https://www.awwwards.com/sites/discovery-builders | O globo é o menu dos destinos (as marcações: map, globe, interactive, immersive) | WebGL | O globo do Atlas aponta Niterói (a coordenada real, 22,9° S e 43,1° O) quando o texto fala do lugar. É uma única rotação programada com transform, e não um menu |
| D10 | **O mapa como índice de coleções** | The Khalili Collections; https://www.awwwards.com/inspiration/interactive-3d-map-the-khalili-collections | Menção Honrosa em 28.03.2024; só votos da comunidade; https://www.awwwards.com/sites/the-khalili-collections | Oito coleções dispostas sobre um mapa 3D animado | WebGL | **"Para quem" como uma carta de regiões:** cada nicho é uma "região" de um mapa imaginário (traço de gravura), sem lugar real nem cliente fictício. O hover acende a região com opacity |
| D11 | **O carregamento a 24 quadros** | The Line Studio; https://www.awwwards.com/sites/thelinestudio-com (o Element "Loading 24FPS") | SOTD 05.11.2024: 7,76 (des. 8,02 · usab. 7,40 · criat. 7,78 · cont. 7,77). O SOTM de nov. 2024 está na lista de SOTM [V] | Um carregamento em cadência de animação tradicional, de quadro a quadro, como uma assinatura do ofício (o estúdio é de animação) | A sequência de sprites a 24 fps | **O ofício de construir:** na escada ou no montador (`components/ilhas/montador.tsx`), as peças entram em degraus de 1/12 s, com `steps()` no CSS, em vez da curva lisa. Esse ritmo fica num só lugar do site |
| D12 | **A tipografia de agência, em grade** | Made Thought; https://www.siteinspire.com/website/8347-made-thought (Agencies & Consultancies, Design & Art Direction; publicado em 10.11.2026; crédito: Kaleido Grafik) | Sem prêmio conferido | **O momento não confirmado:** a ficha do SiteInspire não descreve o site, e é preciso abri-lo no navegador | — | Fica como o par do Locomotive (A3) na varredura tipográfica, a decidir depois da captura |

**Reservas** (lidas, mas não entraram):
- Unseen Studio: SOTD 06.02.2023, com 7,99 (des. 8,04 · usab. 7,57 · criat. 8,40 · cont. 8,27); os Elements "Suspicious Loader" e "World Page - Infinite Grid"; https://www.awwwards.com/sites/unseen-studio [V];
- Noomo Agency: SOTD 21.09.2023, com 7,72, e o Users' Choice de 2023 pela busca, **não confirmado**; https://www.awwwards.com/sites/noomo-agency [V];
- Preymaker: SOTD 14.11.2026, com 7,26, e a "Mask Transition" [V];
- AUGE Experience: SOTD 12.11.2026, com 7,33 [V];
- Bigpicture Company: o letreiro corrido gigante, https://recent.design/i/8lvbztg-bigpicture-company. Fica fora: o letreiro corrido tende ao efeito em série.

---

## 3. As ideias de enriquecimento (sete)

Todas mantêm as sete páginas. As regras valem para todas:
- **pausa e movimento reduzido:** a ideia fica estática no estado final, e o controle do movimento (`components/ilhas/controle-do-movimento.tsx`) a para;
- **o movimento:** só transform e opacity, a 60 FPS;
- **a privacidade:** zero cookies, nenhum pedido a terceiros e nenhuma fonte ou biblioteca nova em tempo de execução;
- **nenhuma ideia se repete em série:** cada uma vive em um só lugar.

| # | A ideia | De onde (duas fontes ou mais) | Onde fica | Como, dentro das regras [I] | O risco e o aval |
|---|---|---|---|---|---|
| I1 | **A 404 "fora do mapa"** | D1 + a cartografia antiga (a terra incógnita) + a esfera de arame | `app/not-found.tsx` | Os meridianos da esfera somem em sequência (opacity) e o globo gira devagar (rotate). O texto é simples e leva de volta ao início | Baixo. É a página que o júri olha e que quase ninguém acaba (§3.4) |
| I2 | **A mão que ergue o globo, uma vez por sessão** | D5 + A2 (um objeto que atravessa o site) | O início, na entrada | O globo do logotipo voa até o globo da capa (FLIP: translate e scale, ≤ 700 ms). `sessionStorage` lembra que já passou e não é cookie; sem armazenamento, a capa abre estática. A página continua a abrir no topo | Médio. Não pode atrasar o LCP: o texto da capa aparece desde o primeiro quadro |
| I3 | **O relógio de Niterói** | D8 + o globo (o lado do dia e da noite) | O rodapé, e talvez a seção "o Atlas" | A hora local, calculada no aparelho (`Intl`, `America/Sao_Paulo`). Opcional: o lado iluminado do globo, como uma máscara que gira (rotate), calculada pela hora | **Pede o aval:** a "camada viva" com dados reais foi DESCONTINUADA em 22.10. Aqui é só o relógio, ou nada |
| I4 | **O baixo-relevo da baía** | A1/D3 + A5 (o mundo-matéria) + o mapa físico com relevo sombreado + a luz do cursor que já existe | Um só fundo, na seção "o Atlas" ou no fim do início | A imagem AVIF pré-renderizada do relevo da costa de Niterói, navy sobre navy; uma máscara de luz em bronze segue o ponteiro (translate) e, no celular, pousa parada. Sem WebGL | Médio. A fonte do relevo (SRTM, IBGE) e a licença: **não confirmado**, a ler no dia (`22-repertorio.md`, §1.5) |
| I5 | **O rodapé das linhas de rumo** | D2 + a rosa dos ventos dos portulanos + o bronze | `components/secoes/rodape.tsx` | Uma rosa dos ventos em SVG com dezesseis rumos já desenhados. O ponteiro acende o rumo mais próximo (opacity), que se apaga em 1,2 s; no toque, um só por toque | Baixo. Não pode repetir em outra seção (o efeito em série) |
| I6 | **"Para quem" como carta de regiões** | D10 + D9 + o atlas impresso (a legenda, a escala) | A página `para-quem` | Os nichos viram regiões de um mapa imaginário em traço de gravura. O hover ou o foco acende a região e a legenda (opacity), e o teclado percorre na mesma ordem | Médio. O mapa não pode parecer uma cidade real nem sugerir clientes que não existem |
| I7 | **O orçamento como rota** | D6 + A4 (o ofício claro, sem jargão) | A página `orcamento` | A barra de progresso vira uma linha de navegação com os pontos de passagem (scaleX numa linha e opacity nos pontos). O envio é "a chegada", com a frase na voz do Atlas | Baixo. A ordem dos campos e as validações do formulário atual não mudam |

**A transição entre as páginas** (A2, A3 e D4: a folha do atlas que vira) foi deixada de fora de propósito. A memória registra que a transição só foi trocada com o aval do condutor (27.10), e mexer nela pede um novo aval.

---

## 4. O que conferir antes de decidir
1. Estudar no navegador A1, A2, A3, A4, A5, D1, D4 e D5: o vídeo do momento e as capturas a 1440 e a 390 px (§6, passos 1 e 2). Sem isso, o "momento" acima é hipótese.
2. Confirmar na página anual do Awwwards: o Site do Ano de 2023 da Lusion, o de 2024 da Igloo e o SOTM de mar. 2023 da Locomotive.
3. Fazer o teste de distância (§6.2, passo 4) de cada ideia adotada, lado a lado e sem logotipo.
4. Para I4, ler no dia a licença da fonte de relevo.
