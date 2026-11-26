---
tipo: estudo
estado: historico
atualizado: 2026-11-08
descricao: "Em 08.11.2026, o condutor do projeto, Matheus Castro Oliveira de Luna Garcia, decidiu reformar a esteira de produção depois do site de Andreia Meireles, que saiu \"liso, enxuto, sem atrativo\" e foi reprovado por todos do projeto…"
---

# A direção de arte visual e a tipografia: o estudo para a reforma da esteira

**O pedido.** Em 08.11.2026, o condutor do projeto, Matheus Castro Oliveira de Luna Garcia, decidiu reformar a esteira de produção depois do site de Andreia Meireles, que saiu "liso, enxuto, sem atrativo" e foi reprovado por todos do projeto (`estudos/2026-11-08-por-que-o-site-saiu-simples.md`). Este estudo trata de dois pedidos dele, transcritos sem edição:

> "Adicione dentro da pasta de produção que o primordial para a criação de qualquer site é a necessidade de ser formulada uma direção de arte visual de acordo com o comércio e pontos de vista do cliente, o objetivo da marca, sua composição e derivados. Essa deve ser a parte mais crítica das análises e com maior esforço dentro da produção dos sites, pois quero sites que sejam atrativos não apenas ao cliente, mas também para aqueles que possuem as dores de não ter um site especializado. As partes da esteira que neguem ou que vão contra isso devem ser retiradas imediatamente."

> "Fixe a escala de tipografia dentro dos projetos de acordo com a forma como o site é dirigido na arte, mas não deixe tudo de forma randomizada, crie critérios para que seja utilizado um mesmo padrão de tipografia."

**As diretrizes do condutor que valem para todo o estudo** (08.11.2026):
- a esteira não pode limitar a criação; o que limitar a criação ou a direção criativa sai ou muda;
- as referências são fonte da direção: os melhores sites do Awwwards e o repertório de inspiração (Behance, Dribbble, SiteInspire, Land-book, Mobbin, Godly, Collect UI, Lapa Ninja, Lookup.design), e não a Apple; o júri do Awwwards (design 40%, usabilidade 30%, criatividade 20%, conteúdo 10%) continua sendo a régua das avaliações;
- não basta retirar: cada coisa retirada é substituída por algo melhor;
- ficam as questões legais (as normas do conselho do cliente, como o CFN; a LGPD; as licenças, inclusive de fontes; a acessibilidade exigida pela Lei 13.146/2015) e a privacidade;
- instalar programas e acrescentar dependências à lista aprovada está liberado; de ferramenta que exige conta, só o que é público;
- a versão de mesa vem primeiro, inteira, e só depois a do celular; antes de programar, a direção é apresentada em PDF e em imagens, para a aprovação do condutor.

**O escopo desta frente.** A direção de arte visual e a tipografia. A cor, a imagem, o movimento, os críticos e a tecnologia têm estudos paralelos: onde esta frente toca neles, eu o digo e deixo a decisão para a integração.

**O método.**
1. Li, com o número de cada linha, os arquivos pedidos (`esteira/00`, `01`, `02`, `04`, `05`, `07`; `01-roteiro-da-sessao.md`, `03-da-identidade-ao-codigo.md`, `04-construcao.md`; `base/app/page.tsx`, `base/app/identidade.css`, `base/app/globals.css`) e os que eles citam para a direção de arte (`esteira/03-planos.md`, `11-anti-ia.md`, `12-inspiracao-e-referencias.md`, `19-o-padrao-atlas.md`, `modelos/identidade.md`, `claude/commands/direcao-de-arte.md`, `claude/ferramental.md`, `ferramentas/conferir-ambiente.mjs`, `qualidade/02-regua.md` e a régua).
2. Medi o site de Andreia Meireles, servido na porta 3100 desta máquina, com o esboço da conferência da escala (seção 4.9): seis páginas, a 1440 e a 390 px, no Chrome, só lendo.
3. Testei a produção de telas-chave em HTML e CSS no Chrome, com a exportação em PNG a dpr 2 e em PDF (seção 3.9).
4. Pesquisei na web as fontes primárias, em quatro frentes: o Awwwards e os estúdios; os métodos nomeados; o repertório de fontes e de ferramentas; e os métodos de medir a atratividade. Conferi de novo, eu mesmo, as afirmações que sustentam a norma (o estudo de caso da abeto, o da Obys e os limites do Figma Starter).

**As marcas.** **[F]**: fato verificado hoje, 08.11.2026, na fonte citada (a URL, o arquivo e a linha do kit, ou uma medição minha, com o comando). **[I]**: inferência minha, recomendação ou cálculo meu sobre dados verificados. O que não consegui verificar vem escrito como **não verificado**, com o motivo. As citações em inglês vieram de páginas lidas por ferramenta, que às vezes encurta frases longas: antes de levar uma delas a um texto público, reabra a URL.

---

## 1. A resposta direta

1. **A esteira trata a direção de arte como um documento de texto, e não como um desenho.** [F] O leiaute da direção é "O conceito numa frase, com um esboço em ASCII da capa no celular e na mesa" (`esteira/04-direcao-de-arte.md`, linha 103). A identidade se aprova pelas "capturas a 1440 px da página inicial com a identidade nova", isto é, pela página da base com os tokens novos (`01-roteiro-da-sessao.md`, linha 91; `03-da-identidade-ao-codigo.md`, linhas 20 a 25), e o Figma recebe "a página inicial com a identidade nova" já codificada (`01-roteiro-da-sessao.md`, linha 92). [I] Sem telas desenhadas e aprovadas, o código não tem o que seguir, e a composição volta ao andaime da base, como aconteceu no site de Andreia Meireles.

2. **A esteira dá à direção de arte o menor tempo do projeto.** [F] No relógio das 24 horas, a verificação normativa, o briefing visual e o plano de design dividem duas horas, e a aprovação, uma (`esteira/01-processo.md`, linhas 235 e 236). Em horas de sócio, a direção de arte tem 1 h no Essencial, de 2 a 3 h no Profissional e de 4 a 6 h no Completo, contra a "Maior parte" para a construção (`esteira/03-planos.md`, linhas 415 e 416). [I] O pedido do condutor inverte essa ordem: a direção passa a ser a etapa de maior esforço.

3. **A esteira proíbe a fonte que os estúdios premiados usam.** [F] As referências premiadas "não são fonte da direção" (`esteira/04`, linha 80; `esteira/12`, linhas 19 e 37; `esteira/19`, linha 185). [F] A Obys, Estúdio do Ano de 2023 no Awwwards, escreve: "We always start the design part of work with a mood board" (seção 2). [I] O medo de copiar (a "fixação de projeto") é real, mas o remédio é o método (várias referências, de fontes diferentes, cada uma com o que se tira dela, traduzidas para o mundo do cliente e postas à prova pelo teste do prompt parecido e pelo de unicidade), e não a proibição.

4. **A escala tipográfica existe só no nome.** [F] Os sete degraus da base saltam de 1,13 a 1,77 entre um e o seguinte (cálculo meu sobre `base/app/identidade.css`, linhas 14 a 27); a regra diz que "Os números são ponto de partida, não lei" (`esteira/05-tipografia.md`, linha 314) e abre exceção para os tamanhos entre colchetes (linha 334); e a conferência "nenhum tamanho fora da escala" nunca entrou na régua (`qualidade/02-regua.md`, linha 459). [F] No site medido hoje, o h1 vai de 71,04 a 139,97 px entre as seis páginas, na mesa, e o maior texto do Início tem 252,29 px (seção 4.1).

5. **O que proponho.** [I]
   - A direção de arte visual vira a etapa principal, com dez fases: a imersão, a estratégia, o conceito, o quadro de referências, os style tiles ou stylescapes, as telas-chave da mesa, o protótipo de movimento, a medida da atratividade, o caderno em PDF e a aprovação.
   - A tipografia ganha uma escala modular de razão fixa, escolhida pelo caráter da direção. Cada um dos oito papéis tem um tamanho só, o h1 é o mesmo em todas as páginas, e uma conferência automática garante que nenhum tamanho fique fora da escala.
   - O código segue as telas aprovadas: elas usam o mesmo arquivo de tokens do site, e uma conferência de fidelidade compara o site com elas.

6. **A via das telas-chave.** [I] HTML e CSS renderizados no Chrome, exportados em PNG a dpr 2 e em PDF, testados hoje nesta máquina, com o Penpot auto-hospedado para o que pedir desenho livre. [F] O Figma deixa de ser obrigatório: no plano Starter, ele dá 3 arquivos de design e 20 chamadas do MCP por mês (seção 3.9).

---

## 2. Como os estúdios premiados fazem a direção de arte

### 2.1 Os prêmios, conferidos na fonte

**Os Sites do Ano do Awwwards de 2021 a 2025** [F], pelo Hall of Fame (https://www.awwwards.com/annual-awards/hall-of-fame/2021 a .../2025) e pela página de cada site no Awwwards, que traz o autor:

| Ano | Site do Ano | Autor | Página do site |
|---|---|---|---|
| 2021 | Prometheus Fuels | Active Theory | https://www.awwwards.com/sites/prometheus-fuels |
| 2022 | KPR | Resn | https://www.awwwards.com/sites/kpr |
| 2023 | Lusion v3 (também Site do Ano de desenvolvimento) | Lusion | https://www.awwwards.com/sites/lusion-v3 |
| 2024 | Igloo Inc (também Site do Ano de desenvolvimento) | abeto e Bureaux | https://www.awwwards.com/sites/igloo-inc |
| 2025 | Lando Norris (também a escolha dos usuários) | OFF+BRAND. | https://www.awwwards.com/sites/lando-norris |

**As agências e os estúdios do ano** [F], no mesmo Hall of Fame: Agência do Ano, a Locomotive de 2021 a 2024 e a Immersive Garden em 2025; Estúdio do Ano, o Unseen Studio (2021), o Synchronized Studio (2022), a Obys (2023), a Immersive Garden (2024) e a Malvah (2025).

**Não verificado:** a página dos Annual Awards de 2024 (https://www.awwwards.com/annual-awards-2024/) carrega o conteúdo por JavaScript e não abriu; o ano de cada vencedor vem do endereço do Hall of Fame, e não de um rótulo na página.

**O júri** [F]: "Design: 40% points", "Usability: 30% points", "Creativity: 20% points", "Content: 10% points" (https://www.awwwards.com/about-evaluation/).

### 2.2 O que cada estúdio publicou sobre o próprio processo

Dos treze estúdios pesquisados, cinco têm o prêmio conferido e o processo publicado. "A fonte não fala" quer dizer que o texto do estúdio não trata daquela fase.

| Fase | Obys | abeto | Immersive Garden | Locomotive | Lusion |
|---|---|---|---|---|---|
| **O prêmio** [F] | Estúdio do Ano 2023; Site do Mês de janeiro de 2024 (AIM) | Site do Ano 2024 (Igloo Inc, com a Bureaux) | Agência do Ano 2025; Estúdio do Ano 2024; Site do Mês de julho de 2023 (ATEN7) | Agência do Ano de 2021 a 2024; Site do Mês de março de 2023 (o próprio site) | Site do Ano 2023 |
| **A imersão** | "we looked at dozens of websites of other photographers in similar and different niches" [F] | o briefing veio da agência parceira: "Our friends at Bureaux proposed a collaboration" [F] | "Sylvan's grand vision and his upcoming game in progress "Aten7" were presented to us" [F] | "We got involved early on in the process to advise on brand identity" (Kvell) [F] | a fonte não fala |
| **A estratégia e o objetivo** | "Our main objective, from the logo to the live website, was to showcase the photographer's work and accentuate its beauty" [F] | "The main objective of this project was to highlight the company's various portfolio projects" [F] | "to craft a fascinating website that would unveil the essence of the game concept" [F] | "The goal was to convey our authenticity and showcase our team's creativity in a simple yet powerful approach" [F] | a fonte não fala |
| **O conceito** | "Photos are the main element on the site." [F] | a fonte não fala | "the captivating concept that would become the Toom Archives" [F] | "The idea of building a font rather than a logo sparked our interest." [F] | a fonte não fala |
| **O quadro de referências** | "We always start the design part of work with a mood board." [F] | "After Bureaux supplied us with moodboards to set the tone and style..." [F] | a fonte não fala | "inspiration drawn from the symbols and graphic details printed on the sides of Canadian and European trains" [F] | a fonte não fala |
| **Os style tiles ou equivalente** | a fonte não fala | a fonte não fala | a fonte não fala | uma figura com a legenda "Proposed art direction" e "a minimalistic stylesheet with only two typefaces and four styles" (Kvell) [F] | a fonte não fala |
| **As telas** | a fonte não fala | "At this stage, we prefer using grey mockups and sketches to communicate our ideas." [F] | "refined for both desktop and mobile" (HATOM) [F] | a fonte não fala | a fonte não fala |
| **O protótipo de movimento** | "we have already tried to implement this type of preloader before in a test form" [F] | "For sections that are difficult to communicate with static mocks alone, we create simple "previs" animations." [F] | a fonte não fala | "the "letter shuffle" transition worked well with our pixel lazy loader effect" [F] | a fonte não fala |
| **A aprovação** | "ensuring the final direction matched their vision" (J-Vers) [F] | a fonte não fala | "promptly validated by Sylvan's enthusiastic approval" [F] | a fonte não fala | a fonte não fala |
| **A passagem ao código** | a fonte não fala | "our next step is to start working on both the code and 3D art simultaneously, directly in the browser" [F] | a fonte não fala | a fonte não fala | design e desenvolvimento juntos: "if the design team and the development team work together" [F] |

**As fontes da tabela** [F]:
- Obys: https://www.awwwards.com/case-study-olga-prudka-site.html (15.06.2023, conferido por mim) e https://www.awwwards.com/case-study-j-vers-site.html (11.06.2025);
- abeto: https://www.awwwards.com/igloo-inc-case-study.html (31.10.2024, conferido por mim);
- Immersive Garden: https://www.awwwards.com/aten7-by-immersive-garden-wins-sotm-july-2023.html e https://www.awwwards.com/case-study-hatom-brand-new-experience.html;
- Locomotive: https://www.awwwards.com/case-study-locomotive-presents-the-kvell-journey.html e https://www.awwwards.com/case-study-reinventing-locomotive-r.html;
- Lusion: https://www.awwwards.com/case-study-for-lusion-by-lusion-winner-of-site-of-the-month-may.html.

**Não verificado:**
- Active Theory, Resn e OFF+BRAND.: o prêmio está conferido, mas não achei estudo de caso de processo.
- Unseen Studio: a entrevista e o blog devolveram erro 403.
- Hello Monday, Exo Ape, Dogstudio e Build in Amsterdam: não confirmei o prêmio nem o processo.
- O texto da Lusion no Medium sobre "concept prototyping": a página devolveu erro 403.

### 2.3 Os métodos nomeados, na literatura de processo

- **O quadro de referências (moodboard):** é o ponto de partida declarado pela Obys e o que a Bureaux entregou à abeto (seção 2.2) [F].
- **Os style tiles** (Samantha Warren, "Style Tiles and How They Work", 27.03.2012, https://alistapart.com/article/style-tiles-and-how-they-work/) [F]:
  - "Style tiles are a flexible starting point that define a style to communicate the web in a way that clients understand";
  - o moodboard "is often too vague to help clients make a clear leap from discussion to website";
  - o style tile é "less detailed than a website mockup or comp".
- **As stylescapes** (The Futur, https://thefutur.com/content/what-are-stylescapes) [F]:
  - "Stylescapes are a carefully collected combination of images, textures, typography, and colors";
  - "Think of them as moodboards taken to the next level";
  - noutra página da The Futur, a etapa existe para alinhar antes de desenhar: "nothing's been designed yet" (https://thefutur.com/content/present-to-clients-building-a-brand).
  - **Não verificado:** quem criou o método. A The Futur usa a marca "Stylescapes™", e eu não achei texto de Jacob Cass sobre ele.
- **As colagens de elementos** (Dan Mall, 13.11.2012, https://v3.danmall.com/articles/rif-element-collages/) [F]: "an assembly of disparate pieces without specific logic or order", para "document a thought at any state of realization and move on to the next".
- **A direção de arte para a web** (Andy Clarke, *Art Direction for the Web*, Smashing, 2019) [F]:
  - "The web can be more than plain rectangles and perfect circles" (https://www.smashingmagazine.com/printed-books/art-direction-for-the-web/);
  - "Every decision that we make in terms of design is an opportunity to tell a story" (https://www.smashingmagazine.com/2019/11/smashing-podcast-episode-1/).

### 2.4 O que é comum, e o que a esteira leva disso

**O que os estudos de caso mostram** [I]:
1. **Todo projeto começa por um objetivo único e explícito** ("main objective", "the goal"), dito antes de qualquer desenho.
2. **O conceito é uma frase central** que decide o resto: "Photos are the main element", "a font rather than a logo", "the Toom Archives".
3. **O quadro de referências é o ponto de partida declarado,** e as referências vêm de fora do ramo também: os trens da Locomotive, os fotógrafos "in similar and different niches" da Obys.
4. **Antes do acabamento, o estúdio busca o alinhamento barato:** os esboços e as telas em cinza da abeto, com o foco na jornada e na navegação, e a "Proposed art direction" da Locomotive.
5. **O movimento se valida cedo,** com protótipo: os "previs" da abeto e os testes de transição da Obys e da Locomotive.
6. **A passagem ao código não é tradução:** a abeto desenha "directly in the browser", e a Lusion junta design e desenvolvimento.

**O que os estudos de caso não mostram** [I]:
- Nenhum dos cinco descreve um workshop de descoberta, uma pesquisa de público ou um teste com usuários. Essas fases vêm da literatura de processo e da pesquisa de UX (seção 3.7), e não dos estúdios.
- Nenhum declara desenhar a versão de mesa primeiro. A mesa primeiro é decisão do condutor, e não prática verificada nos estúdios.
- A aprovação aparece só de passagem, nunca como etapa descrita.

**O que a esteira leva disso** [I]:
- do Awwwards e dos estúdios, a ordem: o objetivo, o conceito, o quadro de referências, o desenho barato, o movimento prototipado e o navegador como lugar do desenho;
- da literatura, as peças intermediárias (Warren, Mall, The Futur);
- da pesquisa de UX, a medida do público;
- das diretrizes do condutor, a mesa primeiro e a aprovação por PDF e imagens.

---

## 3. A direção de arte como a etapa principal da esteira

### 3.1 O princípio

[I] A direção de arte visual é a etapa principal de todo site, de qualquer plano. É ela que decide como o site será, e o código só a executa. Nenhum site começa a ser programado sem ela aprovada, e ela se aprova por imagens, e não por texto. O texto pronto para entrar em `esteira/00-principios.md` está na mudança M01 (seção 7).

### 3.2 As entradas

[I] A direção não começa sem estas entradas:

| Entrada | De onde vem | Para que serve |
|---|---|---|
| **O negócio e o ponto de vista do cliente** | O briefing ampliado (seção 3.3), nas palavras do dono | Da frase do dono sai o conceito: a direção é "de acordo com o comércio e pontos de vista do cliente" (pedido do condutor) |
| **O objetivo da marca** | O briefing ampliado | Do objetivo sai a tarefa de cada tela-chave |
| **O público e a dor dele** | O briefing ampliado e as perguntas que o cliente mais recebe | Do público sai o critério de atratividade (seção 3.7) |
| **A marca que o cliente já tem** | O logotipo, o que ele publica e o kit que usa (`esteira/04`, passo 3.1) | É o ponto de partida da cor, da forma e da peça-assinatura |
| **As fotos, ou a sessão planejada com a lista de cenas** | O briefing e o portão de imagem; a regra de resolução é da frente de imagem | A composição parte da imagem. O diagnóstico mostrou que as fotos encaixadas num leiaute pronto saem como caixas que não foram feitas para elas (`estudos/2026-11-08-por-que-o-site-saiu-simples.md`, fator 2) |
| **As normas do conselho** | A etapa 3, que passa a vir antes desta | O que a direção não pode mostrar nem prometer. No CFN, por exemplo, nada de paciente, de corpo nem de prato de "resultado" (`esteira/02-briefing.md`, linha 108) [F] |
| **As referências** | De três a cinco premiadas do nicho, com as notas do júri; o repertório de inspiração; e as cinco do mundo físico | São fonte da direção (diretriz do condutor) |
| **Os concorrentes locais** | O briefing | São a base do teste de unicidade |

### 3.3 As perguntas ao cliente

[I] Feitas na visita, conversando, como o briefing já faz (`esteira/02-briefing.md`, linha 18). Elas se somam ao Bloco 6 do briefing (mudança M10).

**O negócio e o ponto de vista:**
1. "O que a senhora faz que outros do seu ramo não fazem, ou fazem de outro jeito?"
2. "O que a senhora pensa sobre o seu ofício que gostaria que todo cliente soubesse?" É o ponto de vista, e dele sai o conceito.
3. "De que a senhora mais se orgulha no seu trabalho?"

**O objetivo da marca:**
4. "Daqui a dois anos, como a senhora quer que as pessoas falem do seu negócio?"
5. "O site precisa, acima de tudo, trazer que tipo de cliente? E qual a senhora prefere não atrair?"

**O público e a dor:**
6. "Quem procura a senhora: o que essa pessoa já tentou antes de chegar aqui?"
7. "Que dúvida ou medo essa pessoa traz na primeira conversa?"
8. "O que ela procura na internet e não acha?"
9. "Onde ela encontra a senhora hoje (Instagram, indicação, busca), e o que a faz desistir?"

**A percepção:**
10. "Que três palavras a senhora quer que a pessoa sinta ao abrir o site?" São perguntadas depois dos pares de opostos, que continuam a valer.
11. "Que marca, de qualquer ramo, tem o jeito que a senhora gostaria de ter?"

**O gosto e os limites:**
12. "Existe algum site, perfil ou revista que a senhora ache bonito?" Vira referência anotada, e não modelo.
13. "O que a senhora não quer de jeito nenhum: cor, estilo, palavra ou imagem?"

**O material:**
14. "Que fotos existem, e onde estão os arquivos originais?" Os originais vêm por link.
15. "O que a senhora pode mostrar e o que não pode?" Aqui a norma do conselho entra na conversa.

**O limite legal** [F]: a norma do conselho continua a mandar no que o site diz e mostra (`esteira/00-principios.md`, seção 2, linhas 24 a 28). As perguntas 6 a 9 servem à direção, e não ao texto. A dor do público orienta a composição e a hierarquia, mas não autoriza promessa de resultado, depoimento nem imagem de paciente.

### 3.4 As fases, em ordem

[I] As fases da mesa vêm primeiro; as do celular entram no começo do passe do celular, com a mesma aprovação por imagens (diretriz do condutor).

| # | Fase | O que se faz | O que sai |
|---|---|---|---|
| 1 | **A imersão** | Ler o briefing ampliado, o perfil e o material do cliente; ver os concorrentes locais e os premiados do nicho; anotar o vocabulário do ofício | Uma página de imersão: o negócio, o ponto de vista e o vocabulário |
| 2 | **A estratégia** | Escrever o objetivo da marca, o público e a dor, a tarefa de cada página e o que a norma veda | Uma página de estratégia, com a frase do público ("procuro X e não acho Y") |
| 3 | **O conceito** | O mundo da marca numa frase, e de duas a três rotas que o leiam de modos diferentes (`esteira/19`, seção 3) | As rotas, cada uma com a sua frase |
| 4 | **O quadro de referências** | Por rota, de 12 a 20 imagens de pelo menos três fontes (um premiado do nicho, um de fora do nicho e o mundo físico), cada uma com o que se tira dela numa frase | Um quadro por rota |
| 5 | **Os style tiles ou as stylescapes** | Por rota: o tipo, já com a escala; a cor, com a proporção; a imagem; a textura; o botão; o cartão; o gesto. O condutor escolhe a rota | Uma prancha por rota, e a escolhida |
| 6 | **As telas-chave da mesa** | Na rota escolhida, a 1440 × 900 e a dpr 2, telas acabadas (seção 3.5): a capa do Início, a sequência de cenas do Início, uma página interna de decisão e a ação | As telas e o sistema |
| 7 | **O protótipo de movimento** | O momento-assinatura e a transição entre cenas, em HTML com CSS ou script de verdade, gravados em vídeo e acompanhados do estado com o movimento reduzido | O vídeo e os quadros |
| 8 | **A medida da atratividade** | O teste do público com a dor (seção 3.7) e a nota do júri simulada pelo crítico de fora | Os resultados, com os números |
| 9 | **O caderno e a aprovação** | O PDF e as imagens, apresentados ao condutor | A aprovação escrita, com a data |
| 10 | **As telas do celular** | No começo do passe do celular, as mesmas telas a 390 × 844, com a versão de toque de cada momento | Uma segunda aprovação, também por imagens |

**O que o plano muda** [I]: a extensão da direção, nunca a existência nem a profundidade dela.

| | [E] | [P] | [C] |
|---|---|---|---|
| Rotas exploradas nos style tiles | 2 | 3 | 3 |
| Telas-chave da mesa | 3 (a capa, uma cena do Início, a ação) | 5 | 7, mais a peça-assinatura |
| Protótipo de movimento | O momento da capa | A capa e uma transição | A capa, as transições e a peça-assinatura |

### 3.5 O que se entrega

[I] **O caderno da direção**, em PDF, com páginas de 1440 × 900 px, na ordem:
1. a capa;
2. o negócio e o ponto de vista;
3. o objetivo da marca;
4. o público e a dor;
5. a tarefa do site e o que a norma veda;
6. o conceito e as rotas;
7. o quadro de referências;
8. os style tiles ou as stylescapes;
9. as telas-chave da mesa;
10. o sistema;
11. o protótipo de movimento, em quadros, com o caminho do vídeo;
12. a medida da atratividade;
13. as perguntas ao condutor.

**O sistema**, numa página cada:
- **a grade:** 12 colunas na mesa, com a medida e as linhas de sangria; o espaçamento entre colunas; as três medidas de espaço entre cenas;
- **a escala tipográfica:** os papéis, os tamanhos, as entrelinhas e os espaçamentos entre letras (seção 4);
- **a cor:** os papéis e a proporção (a regra é da frente de cor);
- **a imagem:** a direção (a luz, o ângulo, o recorte) e a lista de fotos por tela;
- **o movimento:** as durações, a curva, o momento e o estado com o movimento reduzido;
- **as peças-assinatura:** o desenho, onde moram e o teste do desconhecido.

**As imagens:** cada tela-chave em PNG a 2880 × 1800 (dpr 2), para que a nitidez das fotos e das letras se julgue como numa tela Retina.

**As fontes das telas:** o HTML de cada tela e o `identidade.css`, o mesmo arquivo de tokens que o site importa (seção 3.8).

**Onde ficam:**
- o HTML e o CSS, em `direcao/`, na raiz do site, com o git;
- o PDF e os PNG com fotos de pessoas, em `material/direcao/`, fora do git, como o relatório do estudo anterior, "porque traz as fotos dela" (`estudos/2026-11-08-por-que-o-site-saiu-simples.md`, linha 446) [F].

### 3.6 Os critérios de aprovação

[I] O condutor aprova quando todas as respostas são sim:

1. **O ponto de vista:** o caderno diz o negócio e o ponto de vista do cliente, e o conceito sai deles, numa frase.
2. **A dor:** a capa responde à dor do público. Ela diz o que é, para quem é e o que fazer, a ação incluída.
3. **O desenho acabado:** cada tela-chave é um desenho acabado, e não um esquema. Está na grade e na escala do sistema, e as fotos são reais ou da sessão planejada, marcadas como provisórias.
4. **As referências:** a tela aguenta o lado a lado com as três a cinco referências premiadas do nicho, e o caderno diz, em cada uma, o que se tirou dela.
5. **A tipografia:** a escala é a do sistema, o h1 é o mesmo em todas as telas, e nenhum tamanho fica fora dela (a conferência da seção 4.9 roda sobre as telas).
6. **A composição:** duas cenas seguidas mudam pelo menos duas de quatro coisas, e há pelo menos uma sangria além da capa (`esteira/19`, seção 4, itens 3 e 5) [F].
7. **A peça-assinatura:** ela existe e passa no teste do desconhecido (`esteira/04`, passo 8) [F].
8. **O movimento:** está prototipado, com o estado com o movimento reduzido.
9. **A lei:** nada que a norma do conselho vede; o contraste do texto de 4,5:1, medido nas telas; o alvo de toque previsto; nenhuma fonte sem licença de web conferida.
10. **O júri simulado:** o crítico de fora pontua as telas pelos quatro critérios do júri do Awwwards, e a média ponderada fica em 7,5 ou mais, sem critério abaixo de 7. Para comparar [F]: a menção honrosa pede 6,5 ou mais (`esteira/12-inspiracao-e-referencias.md`, linha 64), e os 24 Sites do Dia amostrados em 07.10.2026 tiveram de 7,22 a 8,18 (linha 78).
11. **O público:** a medida da atratividade passa nos limites da seção 3.7.
12. **A aprovação:** é escrita, com a data, e registrada no `identidade.md`.

### 3.7 Como se mede a atratividade para quem tem a dor

**O que a pesquisa estabelece** [F]:
- **A primeira impressão se forma em milissegundos.** Tuch et al. (2012) mostraram que a complexidade visual já afeta o julgamento estético com 17 ms de exposição: "websites with low VC and high PT were perceived as highly appealing" (DOI 10.1016/j.ijhcs.2012.06.003; https://research.google/pubs/pub38315/).
  - O estudo de Lindgaard et al. (2006, DOI 10.1080/01449290500330448) tem os dados bibliográficos conferidos no Crossref. **Não verificado:** o resumo, porque a página da editora devolveu erro 403; o achado dos 50 ms só aparece em fontes secundárias.
- **O teste de cinco segundos.** Na origem, Christine Perfetti: "Once the user views the entire page for 5 seconds, we remove it by either covering it up or switching to another window" (https://articles.centercentre.com/five_second_test/).
  - A NN/g o descreve como a captura da reação imediata ("gut reaction"), seguida de perguntas abertas (https://www.nngroup.com/articles/testing-visual-design/, 13.12.2024).
  - **Não verificado:** a data do artigo de origem, porque a página mostra 2007 e outras fontes citam 2005.
- **As palavras de reação (o estudo de desejabilidade).** A lista original tem 118 palavras: "There are 118 words in the full list of the product reaction words" (https://www.nngroup.com/articles/desirability-reaction-words/).
  - No método original, o participante escolhia "the five words that best described the product".
  - Para o questionário, a NN/g recomenda "Around 25 or less", e mostrar a tela estática "can reduce distractions" (https://www.nngroup.com/articles/microsoft-desirability-toolkit/).
- **O teste de preferência.** As diferenças precisam ser "significant enough to be immediately detectable to a nondesigner", e o participante pode "make up an answer". A opinião não mede o comportamento (NN/g, o mesmo guia de 2024).
- **Os questionários padronizados, gratuitos:**
  - AttrakDiff, com a qualidade pragmática, a hedônica e a atratividade: "The AttrakDiff services are free of charge" (https://www.attrakdiff.de/index-en.html);
  - UEQ, com a escala de atratividade: "Overall impression of the product"; "Everything is completely free of charge" (https://www.ueq-online.org/).
  - **Não verificado:** se a versão em português do UEQ é a brasileira. A lista oficial traz só "Portuguese".
- **O número de pessoas.**
  - No qualitativo: "The best results come from testing no more than 5 users and running as many small tests as you can afford" (https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/).
  - No quantitativo: "In most cases, we recommend 40 participants for quantitative studies" (https://www.nngroup.com/articles/summary-quant-sample-sizes/).
- **A beleza muda a percepção do uso:** "users' tendency to perceive attractive products as more usable" (https://www.nngroup.com/articles/aesthetic-usability-effect/).

**O protocolo, antes do código** [I]:
1. **Quem:** cinco pessoas do público com a dor, que não sejam do projeto nem parentes do cliente. Na nutrição, por exemplo, pessoas que procuram ajuda com a alimentação. O cliente pode indicar contatos, mas não os conduz.
2. **O que se mostra:** as telas-chave da mesa, em tela cheia, a 1440 px, uma de cada vez.
3. **Os cinco segundos:** a capa por cinco segundos; depois, três perguntas: "O que é este site? Para quem é? O que você faria a seguir?"
4. **As palavras:** uma lista de 20 palavras em português, metade positiva e metade negativa ou neutra, em ordem sorteada. Ela inclui os três adjetivos da marca, os sinônimos deles e os seus contrários ("genérico", "frio", "barato", "confuso"). Cada pessoa escolhe cinco.
5. **A preferência:** antes, se o condutor quiser, entre as duas ou três rotas dos style tiles, com o motivo da escolha.
6. **A pergunta da dor:** "Se você procurasse [o serviço] e achasse este site, entraria em contato?", numa escala de 1 a 7.
7. **Os limites de aprovação:**
   - pelo menos quatro das cinco pessoas acertam o ofício e o público nos cinco segundos;
   - na média, pelo menos três das cinco palavras escolhidas estão no conjunto desejado, e nenhuma palavra negativa aparece em mais de uma pessoa;
   - a mediana da pergunta da dor é de 6 ou mais.
8. **O júri simulado,** na mesma rodada: o crítico de fora (`esteira/19`, seção 8.5) pontua as telas pelos quatro critérios do Awwwards, ao lado das referências do nicho, e diz também o que acrescentaria.
9. **O registro:** os números e as frases, sem nome nem dado de saúde, no caderno.

**A privacidade e a lei:**
- [I] O teste é de percepção. Não se pergunta sobre a saúde da pessoa nem se guarda dado pessoal além do primeiro nome, e o convite diz para que serve o teste.
- [F] As telas com o rosto de alguém só se mostram com a autorização de imagem assinada (`esteira/02-briefing.md`, linha 100: "Código Civil, art. 20").
- [I] Levar as telas com o rosto do cliente a um serviço de terceiro (Lyssna, Maze) é tratamento de dado pessoal fora do domínio. A leitura cautelosa: fazer o teste ao vivo, local ou por chamada, com o PDF; o serviço de terceiro só com a autorização do cliente para isso. A CONFIRMAR com Matheus Azevedo Abreu.

**O limite do método** [I]: cinco pessoas não fazem estatística. O teste calibra a direção e pega o erro grosso, como um público que não reconhece o ofício; não prova a conversão.

### 3.8 Como a direção passa ao código sem se perder

[I]
1. **O contrato é a tela aprovada,** e não o `identidade.md`. O texto registra a decisão, mas é a imagem que manda.
2. **O mesmo arquivo de tokens.** As telas-chave em HTML importam o `identidade.css` (a escala, a cor, o espaço, a grade), e o site importa o mesmo arquivo, sem retradução. O que se ajustar nas telas durante a aprovação já está no código.
3. **As âncoras.** Cada bloco das telas-chave leva um `data-ancora` (`capa-titulo`, `capa-foto`, `cena-2`), e o site leva os mesmos. A conferência de fidelidade abre a tela aprovada e a página do site a 1440 × 900 e compara, âncora por âncora:
   - a caixa (x, y, largura e altura), com a tolerância de 8 px ou de 2% da tela;
   - a família, o tamanho e a entrelinha.

   O esboço está na seção 3.9.4. Ele não foi testado num site completo.
4. **O lado a lado.** A captura do site, a dpr 2, fica ao lado da tela aprovada e sobre ela, a 50% de opacidade, e o crítico e o condutor a veem assim.
5. **O desvio é decisão.** O que se afastar da tela aprovada (uma cor, um corte de foto, uma cena) vai ao condutor antes de ficar, como já propôs o estudo anterior (`estudos/2026-11-08-por-que-o-site-saiu-simples.md`, seção 6, proposta 10) [F].
6. **O crítico mede a distância até a tela aprovada.** Ele recebe as telas como referência fixa (mudança M67), e não segue o último apontamento.
7. **O celular segue o mesmo caminho:** as telas do celular, desenhadas e aprovadas no começo do passe dele, são o contrato desse passe.

### 3.9 Como produzir as telas-chave neste ambiente

**As vias, comparadas:**

| Via | A conta e o limite | A fidelidade ao código | A edição pelo condutor | A privacidade | O veredito [I] |
|---|---|---|---|---|---|
| **HTML e CSS no Chrome**, exportados em PNG e PDF pelo Playwright | Sem conta e sem limite; o Playwright 1.64.0 e o Chrome já estão no kit (`base/package.json`) [F] | Total: as fontes, os tokens e o CSS são os do site | Pelo PDF e pelos comentários na conversa; não se edita à mão | Tudo fica na máquina | **A via principal** |
| **Penpot auto-hospedado** (Docker) | Sem conta de terceiro; licença "Mozilla Public License, v. 2.0" (https://github.com/penpot/penpot) [F]; "To host a Penpot instance with Docker, it's necessary to have `docker` and `docker compose` installed" (https://help.penpot.app/technical-guide/getting-started/docker/) [F] | Alta no desenho; o CSS não é o do site | Sim: o desenho livre, os comentários e a exportação em "PNG, JPEG, WEBP, SVG, PDF" (https://help.penpot.app/user-guide/export-import/exporting-layers/) [F] | Local | **A via de apoio**, para o desenho livre e a revisão à mão |
| **Figma**, plano Starter, pelo MCP | Exige conta; "3 total Figma Design and Figma Sites files" e "3 FigJam files" (https://help.figma.com/hc/en-us/articles/13838684089751) [F]; "20 tool calls / month" no MCP (https://www.figma.com/pricing/) [F] | Média: a tela levada pelo MCP é uma cópia | Sim, com comentários | As fotos vão a um servidor de terceiro | **Espelho opcional,** dentro do limite |
| **Framer** | Exige conta; plano gratuito com "Free Framer domain, 1 GB bandwidth" (https://www.framer.com/pricing/) [F] | Baixa: o site sai do Framer, e não do Next | Sim | As fotos vão a um terceiro | Não serve às telas-chave; serve só para estudar referências |

**O limite do Figma, em detalhe** [F]:
- O servidor MCP remoto está em "All plans", mas escrever fora dos rascunhos pede "a Full seat" (https://help.figma.com/hc/en-us/articles/32132100833559).
- Segundo a página de limites, as ferramentas que escrevem (`create_new_file`, `generate_figma_design`) não contam nas 20 chamadas (https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/). **Não verificado:** se o `use_figma` conta, e o texto literal dessa página, que só li resumido.
- No próprio registro do projeto, o limite do Starter "bateu o limite de chamadas do MCP duas vezes", e o condutor pediu, em 05.11.2026, que as capturas fossem pela conversa (a memória do projeto, `figma-apos-cada-design.md`).

**A recomendação** [I]:
- **As telas-chave e o caderno, em HTML e CSS**, renderizados no Chrome pelo Playwright, a 1440 × 900 e a dpr 2, exportados em PNG e em PDF. É a única via sem limite, sem conta e com o mesmo CSS do site. E é o que a abeto descreve: o desenho "directly in the browser" (seção 2.2).
- **O Penpot auto-hospedado**, quando a rota pedir desenho livre (uma colagem, uma peça-assinatura, um recorte de foto) ou quando o condutor quiser mexer à mão. A instalação está liberada pelo condutor, e ele tem MCP próprio, que "is free and open" (https://penpot.app/penpot-mcp-server) [F]. **Não verificado:** o funcionamento do MCP do Penpot nesta máquina. É preciso testá-lo antes de adotá-lo.
- **O Figma, como espelho opcional:** um arquivo por cliente, as telas aprovadas levadas pelo `generate_figma_design`, e as leituras guardadas para quando o condutor comentar.
- **O que o kit faz com isso:** o Figma deixa de bloquear a conferência do ambiente (mudança M73).

#### 3.9.1 O teste de hoje

[F] Um HTML de duas telas, com a grade de 12 colunas e o `h1` no token `--text-h1` (seção 4.4), renderizado pelo Chrome desta máquina com o Playwright do projeto, deu:
- o PNG da primeira tela, com 2880 × 1800 px;
- o PDF, com 2 páginas de 1080 × 675 pt, que são 1440 × 900 px a 96 ppp;
- o `h1` com 100,98 px, que é o valor do token a 1440 px;
- a caixa do `h1` lida pelo próprio script (x = 64, largura = 866,7 px), que é a base da conferência de fidelidade.

O comando rodou fora do sandbox, como o kit já faz com tudo o que abre o Chrome (`01-roteiro-da-sessao.md`, linha 24).

#### 3.9.2 O esboço da exportação (`ferramentas/exportar-direcao.mjs`)

[I] É a versão do script testado, generalizada para várias telas. Ela não foi testada nesta forma.

```js
// ferramentas/exportar-direcao.mjs — as telas-chave e o caderno da direção de arte, do HTML ao PNG (dpr 2) e ao PDF.
// Uso: node ferramentas/exportar-direcao.mjs [--pasta=direcao] [--saida=material/direcao]
// Cada <section class="tela" data-tela="<nome>"> de direcao/caderno.html vira <saida>/<nome>@2x.png; o caderno
// inteiro vira <saida>/caderno.pdf, uma tela por página (o CSS: @page { size: 1440px 900px; margin: 0 }).
import { mkdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const op = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const PASTA = op("pasta") ?? "direcao";
const SAIDA = op("saida") ?? "material/direcao";
mkdirSync(SAIDA, { recursive: true });
const navegador = await chromium.launch({ channel: "chrome" });
try {
  const contexto = await navegador.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const pagina = await contexto.newPage();
  await pagina.goto(pathToFileURL(path.resolve(PASTA, "caderno.html")).href, { waitUntil: "load" });
  await pagina.evaluate(() => document.fonts.ready);
  for (const tela of await pagina.locator("section.tela[data-tela]").all()) {
    const nome = await tela.getAttribute("data-tela");
    await tela.screenshot({ path: path.join(SAIDA, `${nome}@2x.png`) });
  }
  await pagina.pdf({ path: path.join(SAIDA, "caderno.pdf"), printBackground: true, preferCSSPageSize: true });
} finally {
  await navegador.close();
}
```

#### 3.9.3 O caderno em HTML

[I]
- **A estrutura:** um `direcao/caderno.html` com uma `<section class="tela">` por página.
- **As folhas:** ele importa `../app/identidade.css`, o mesmo arquivo do site, e uma folha `direcao/caderno.css`, com a grade, o `@page` e a paginação.
- **As fontes:** são as do site, em `app/fontes/`, carregadas por `@font-face` só no caderno, que não vai ao ar.
- **As telas-chave:** são páginas do mesmo caderno, desenhadas na grade e com os papéis da escala.

#### 3.9.4 O esboço da conferência de fidelidade

[I] Não testado.

```js
// Para cada âncora: a caixa na tela aprovada (direcao/caderno.html) e na página do site, a 1440 × 900.
const caixas = (pagina) => pagina.evaluate(() => Object.fromEntries([...document.querySelectorAll("[data-ancora]")]
  .map((e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
    return [e.dataset.ancora, { x: r.x, y: r.y + scrollY, l: r.width, a: r.height, fonte: cs.fontFamily, tamanho: cs.fontSize }]; })));
// Reprova a âncora que falta no site, a caixa que se afasta mais de max(8 px, 2% da tela) e a fonte ou o tamanho diferentes.
```

### 3.10 O tempo e o esforço

[F] Hoje, a direção de arte tem duas horas no relógio das 24 horas, divididas com as normas (`esteira/01-processo.md`, linhas 235 e 236), e de 1 a 6 horas de sócio, conforme o plano (`esteira/03-planos.md`, linha 415). O prazo do rascunho em 24 horas é DECIDIDO na ata v3.0, IV.4 (`esteira/01-processo.md`, linha 6).

[I] Uma direção de arte com dez fases não cabe em duas horas. Há duas saídas, e as duas pedem a decisão dos sócios, porque o prazo é promessa comercial da ata:
- **A saída A, a recomendada:** o relógio das 24 horas do rascunho passa a contar da aprovação da direção de arte, e não do briefing. A direção ganha prazo próprio, de 2 dias úteis no Essencial, 3 no Profissional e 5 no Completo, e as horas de sócio dela sobem para a maior fatia do plano: de 6 a 8 h no [E], de 10 a 14 h no [P] e de 16 a 24 h no [C].
  - A frase "Sua empresa online em 24h" continua verdadeira para o rascunho, mas o vendedor diz ao cliente que ela conta depois da aprovação da direção.
- **A saída B:** o relógio das 24 horas continua contando do briefing, e o rascunho de 24 horas passa a ser o caderno da direção, e não um site navegável. Isso muda a definição do rascunho na ata ("rascunho navegável", IV.4).

Até a decisão, a norma diz que a direção é a etapa de maior esforço e que nenhuma linha de código começa antes dela aprovada. A tabela de horas fica marcada como A DECIDIR (mudanças M07, M13 e M51).

---

## 4. A tipografia com escala fixa e critérios

### 4.1 O que se mediu

**No site de Andreia Meireles**, servido na porta 3100, pelo esboço da seção 4.9 [F, medido em 08.11.2026]:

| Página | h1 na mesa (1440 px) | h1 no celular (390 px) | Razão h1/corpo na mesa | Tamanhos distintos na mesa | Desses, fora da escala do próprio site |
|---|---|---|---|---|---|
| `/` | 139,97 px | 70,20 px | 7,78 | 16 | 13; e um texto de 252,29 px, maior que o h1 |
| `/consulta` | 91,84 | 54,60 | 5,10 | 14 | 10 |
| `/sobre` | 111,04 | 60,45 | 6,17 | 12 | 9; e um texto de 240 px, maior que o h1 |
| `/biblioteca` | 111,04 | 58,50 | 6,17 | 11 | 8 |
| `/onde` | 97,60 | 44,07 | 5,42 | 13 | 9 |
| `/agendar` | 71,04 | 54,60 | 3,95 | 9 | 6 |

- O veredito do esboço foi "REPROVA: 107 ocorrência(s) fora da escala ou do h1 único": a soma dos tamanhos fora da escala em cada página e largura, dos textos maiores que o h1 e do h1 que muda entre as páginas. No celular, os tamanhos fora da escala vão de 5 a 11 por página.
- Os próprios tokens do site saltam de 1,00 a 3,83 entre um degrau e o seguinte, na mesa ("base" e "nota" têm o mesmo valor; de "destaque" a "titulo" o salto é de 3,83).
- O resultado confirma o diagnóstico de 08.11.2026 (o h1 "de 71 a 140 px"; o maior texto, "13h às 19h", a 252 px).

**Na base do kit** [F, sobre `base/app/identidade.css`, linhas 14 a 27; a conta é minha]: os degraus a 1440 px são 13, 15, 17, 22, 36, 52 e 92 px. Os saltos entre eles são 1,15; 1,13; 1,29; 1,64; 1,44 e 1,77: não há razão fixa.

**No kit** [F]:
- "Os números são ponto de partida, não lei" (`esteira/05`, linha 314);
- a exceção dos colchetes (linha 334);
- a lista de conferência pede "razão ≥ 5 ou ≤ 2", contra a regra da seção 6.3, que veda menos de 4 na capa (linhas 475 e 356);
- a ponte ao código diz "o display mais perto de 3 vezes o corpo" para as marcas sóbrias (`03-da-identidade-ao-codigo.md`, linha 73), o que contradiz as duas;
- a conferência da escala é "candidata a verificação nova" (`qualidade/02-regua.md`, linha 459).

### 4.2 A escala modular, escolhida pelo caráter da direção

**A definição** [F]: "A modular scale is a sequence of numbers that relate to one another in a meaningful way" (Tim Brown, 03.05.2011, https://alistapart.com/article/more-meaningful-typography/). A calculadora de Brown e Scott Kellum diz que a escala serve "like a ruler" (https://www.modularscale.com/).

**As razões** [F], como o Type Scale as nomeia (https://www.typescale.com/):

| Razão | Valor |
|---|---|
| Minor Second | 1,067 |
| Major Second | 1,125 |
| Minor Third | 1,200 |
| Major Third | 1,250 |
| Perfect Fourth | 1,333 |
| Augmented Fourth | 1,414 |
| Perfect Fifth | 1,500 |
| Golden Ratio | 1,618 |

**A regra** [I]: a razão sai do caráter da direção, escrito nos adjetivos e no conceito, e se fixa no style tile da rota escolhida. Depois disso, ela não muda sem reabrir a direção com o condutor.

**As escalas-modelo** [I, cálculo meu]. O corpo tem 18 px na mesa e 16 px no celular. Cada papel ocupa um degrau, e o valor é o corpo × razão^degrau:

| Caráter | Razão (mesa · celular) | Legenda e rótulo | Corpo | Lide | h3 | h2 | h1 | Display (opcional) | h1/corpo (mesa · celular) | h1 máx./mín. |
|---|---|---|---|---|---|---|---|---|---|---|
| **Sereno, acolhedor** (a escuta, a saúde) | 1,25 · 1,2 | 13 → 14 | 16 → 18 | 19 → 23 | 23 → 28 | 33 → 44 (degrau 4) | 57 → 86 (degrau 7) | 69 → 107 | 4,8 · 3,6 | 1,50 |
| **Editorial, literário** | 1,333 · 1,2 | 13 → 14 | 16 → 18 | 19 → 24 | 23 → 32 | 33 → 57 (degrau 4) | 48 → 101 (degrau 6) | 57 → 135 | 5,6 · 3,0 | 2,11 |
| **Expressivo, de cartaz** | 1,5 · 1,25 | 13 → 13 | 16 → 18 | 20 → 27 | 25 → 41 | 31 → 61 (degrau 3) | 49 → 91 (degrau 4; no celular, degrau 5) | 61 → 137 | 5,1 · 3,1 | 1,87 |
| **Monumental** (um só momento de cartaz) | 1,618 · 1,333 | 12 → 13 | 16 → 18 | 21 → 29 | 28 → 47 | 38 → 76 (degrau 3) | 51 → 123 (degrau 4) | 90 → 200 | 6,9 · 3,2 | 2,44 |

**Como ler a tabela** [I]:
- **A mesa e o celular usam razões diferentes,** como faz o Utopia (seção 4.3). A razão menor no celular mantém o h1 entre 40 e 64 px e o máximo de cada `clamp` em até 2,5 vezes o mínimo.
- **A faixa do título:** com o corpo de 18 px, os h1 da mesa ficam entre 86 e 123 px. É a faixa que os premiados de negócio físico medidos usam, "de 80 a 100 px na mesa" (`esteira/19`, linha 173) [F], com o Monumental acima dela, de propósito.
- **A postura da seção 6.3 continua:** o Sereno dá 4,8 (a exibição serena pede 4 ou mais), e os outros dão 5 ou mais (a exibição plena).
- **O ajuste do celular:** quando o degrau do celular dá menos de 40 px no h1, ou um `clamp` passa de 2,5×, o papel sobe um degrau da escala do celular. O valor continua na escala. No Expressivo, o h1 do celular sobe do degrau 4 (39 px) para o 5 (49 px), e o display, do 5 para o 6.
- **O piso das letras pequenas:** a legenda e o rótulo ficam no degrau −1, com o piso de 13 px na mesa e de 12 px no celular, acima do mínimo do kit para a interface, de 11 a 12 px (`esteira/05`, linha 427) [F].
- **A técnica não ganhou escala própria:** uma marca técnica fica no Sereno ou no Editorial, conforme a postura. Com a razão de 1,25, o h1 no degrau 6 dá 3,8 vezes o corpo, abaixo da exibição serena.

### 4.3 A tipografia fluida, pelo método do Utopia

**O que é o Utopia** [F]:
- "Created by James Gilyead & Trys Mudford", "Supported by Clearleft";
- "Utopia is not a product, a plugin, or a framework";
- "There's no program or dependency to install" (https://utopia.fyi/).
- A calculadora pede, para a menor e para a maior largura, "Width", "Font size" e "Type scale", e gera um `clamp()` por degrau (https://utopia.fyi/type/calculator/).
- **Não verificado:** a licença do código gerado. A página não traz nenhuma, mas o resultado é uma conta, e eu a refaço abaixo.

**A regra** [I]: cada papel é um `clamp()` entre o valor do celular, a 390 px, e o da mesa, a 1440 px, as duas larguras das telas-chave. Abaixo de 390 px, vale o mínimo; acima de 1440, o máximo. A conta, para o tamanho `a` a 390 px e `b` a 1440 px:

```
inclinação = (b − a) ÷ (1440 − 390)      →  o termo em vw = inclinação × 100
intercepto = a − inclinação × 390          →  o termo em rem = intercepto ÷ 16
--text-<papel>: clamp(a ÷ 16 rem, intercepto ÷ 16 rem + inclinação × 100 vw, b ÷ 16 rem)
```

Na escala Editorial, o h1 dá `clamp(2.986rem, 1.7508rem + 5.0675vw, 6.3115rem)`: 47,78 px a 390 px, 92,88 px a 1280 px e 100,98 px a 1440 e a 1920 px [F, calculado e medido no Chrome no teste da seção 3.9.1].

**O limite legal, que fica** [F]: "Em todo `clamp()`, o máximo é **no máximo 2,5 vezes o mínimo**", para garantir o zoom de texto do WCAG 1.4.4 (`esteira/05`, linhas 379 a 381). Todas as escalas-modelo cumprem esse limite.

### 4.4 Os papéis e o número de tamanhos

[I] São oito papéis, e cada um tem um tamanho só em cada largura. No total, o site usa de seis a oito tamanhos, contra os 35 medidos no diagnóstico.

| Papel | Token | Degrau | Onde | Quantos tamanhos |
|---|---|---|---|---|
| **Display** | `--text-display` | Um acima do h1 | O evento de cartaz da direção: a palavra, o nome ou o número que é o conceito. Nunca dado operacional (o horário, o preço, o telefone, o endereço) | 0 ou 1, no máximo uma vez por página, só onde a tela aprovada o mostra, com `data-papel="display"` |
| **h1** | `--text-h1` | Ver a tabela 4.2 | O título de toda página | 1, **o mesmo em todas as páginas** |
| **h2** | `--text-h2` | Ver a tabela 4.2 | O título de cena e de seção | 1 |
| **h3** | `--text-h3` | +2 | O subtítulo, o título de item, o número de destaque e o preço | 1 |
| **Lide** | `--text-lide` | +1 | O lide e a citação | 1 |
| **Corpo** | `--text-corpo` | 0 | O texto corrido, a interface e o campo de formulário (16 px ou mais no celular: `esteira/05`, linha 424) [F] | 1 |
| **Legenda** | `--text-legenda` | −1 | A legenda de foto, a nota, o metadado | 1, o mesmo do rótulo |
| **Rótulo** | `--text-rotulo` | −1 | O rótulo curto, o registro do conselho, a marcação | O mesmo da legenda; separa-se dela pelo peso, pela caixa e pelo espaçamento |

**Os critérios** [I]:
1. **Nenhum tamanho fora da escala:** todo texto do site tem o tamanho de um dos papéis, em todas as larguras.
2. **Um papel, um tamanho:** a hierarquia entre dois textos do mesmo papel se faz pelo peso, pela cor ou pelo estilo, nunca por um tamanho novo.
3. **Os títulos vizinhos se distinguem:** entre o h1 e o h2 e entre o h2 e o h3, o salto é de pelo menos 1,25× na mesa e de 1,2× no celular.
4. **O dado operacional tem teto:** o horário, o preço e o telefone nunca passam do h2. O diagnóstico mostrou o horário a 252 px, 1,8 vez o título da capa.
5. **O h1 é o maior texto da primeira tela de toda página.** A única exceção é o display declarado na tela aprovada.

### 4.5 O mesmo h1 em todas as páginas

[I] O h1 recebe o tamanho na folha global, e não por classe:

```css
@layer base {
  h1 { font-size: var(--text-h1); line-height: var(--text-h1--line-height); letter-spacing: var(--text-h1--letter-spacing); }
  h2 { font-size: var(--text-h2); line-height: var(--text-h2--line-height); letter-spacing: var(--text-h2--letter-spacing); }
  h3 { font-size: var(--text-h3); line-height: var(--text-h3--line-height); letter-spacing: var(--text-h3--letter-spacing); }
}
```

Nenhuma página põe classe de tamanho num `h1`. A conferência da seção 4.9 reprova o h1 que muda de uma página para outra.

**O h1 da capa não ganha um tamanho maior.** Se a capa do Início pedir mais escala, ela ganha o display, dentro das regras da seção 4.4.

### 4.6 A entrelinha e o espaçamento entre letras, por papel

[I] Os valores de partida estão abaixo. A direção os afina no espécime da fonte escolhida (a página de tipografia do caderno), e eles se fixam nos tokens `--text-<papel>--line-height` e `--text-<papel>--letter-spacing`.

| Papel | Entrelinha | Espaçamento entre letras | De onde vem |
|---|---|---|---|
| Display | 0,90 a 1,00 | −0,03 a −0,04 em | Os premiados: "entrelinha de 0,9 a 1, espaçamento de −0,02 a −0,05 em" (`esteira/19`, linha 173) [F]; o piso de −0,04 em (`esteira/05`, linha 399) [F] |
| h1 | 0,95 a 1,05 | −0,02 a −0,035 em | Idem |
| h2 | 1,05 a 1,15 | −0,015 a −0,025 em | A faixa de títulos do kit, de 1,0 a 1,1 (`esteira/05`, linha 408) [F] |
| h3 | 1,15 a 1,30 | −0,01 a −0,015 em | — |
| Lide | 1,35 a 1,45 | −0,005 a 0 em | A base de hoje usa 1,45 (`base/app/identidade.css`, linha 21) [F] |
| Corpo | 1,50 a 1,65 | 0, ou a métrica do autor da fonte (a do Inter está em `esteira/05`, linha 394) [F] | WCAG 1.4.8, "≥ 1,5" (`esteira/05`, linha 407) [F] |
| Legenda | 1,40 a 1,50 | 0 a +0,01 em | — |
| Rótulo | 1,20 a 1,40 | +0,04 a +0,08 em, só em caixa-alta curta | O "rótulo curto em caixa-alta abre", e o texto corrido nunca passa de +0,05 em (`esteira/05`, linha 400) [F] |

**Os limites legais, que ficam:**
- [F] O texto aguenta, sem corte nem sobreposição, a entrelinha de 1,5 vez o tamanho, o espaço depois do parágrafo de 2 vezes, o espaçamento entre letras de 0,12 vez e o entre palavras de 0,16 vez (WCAG 2.2, critério 1.4.12, nível AA: https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html; o teste do kit está em `esteira/16-acessibilidade.md`, linhas 325 e 335).
- [I] O display e o h1 de entrelinha 0,9 precisam passar nesse teste. É ele que decide se a entrelinha apertada fica.

### 4.7 Os pares de fontes

[I] Os critérios para escolher o par, na fase dos style tiles:
1. **O par sai do caráter e do conceito,** e não do hábito. A lista de escolhas por omissão continua valendo (`esteira/05`, seção 2.3) [F].
2. **O contraste é de estrutura,** e não de detalhe: serifa com sem serifa, ou uma superfamília com tamanho óptico. Duas sem serifa parecidas leem como erro.
3. **As proporções conversam:** a altura de x parecida e a largura média compatível. O par se julga no espécime, com o h1, o lide e o corpo lado a lado.
4. **O português está inteiro:** ã, õ, ç, é, ê, â, ô, à, ú, º e ª, e as aspas curvas.
5. **Os algarismos tabulares existem** (`tnum`), para o preço e o horário (`esteira/05`, linha 419) [F].
6. **Os pesos e os eixos de que o desenho precisa existem no arquivo.** O tamanho óptico (`opsz`) vale mais que um segundo peso.
7. **A licença de web comercial está conferida,** com a hospedagem própria (seção 4.8).
8. **No máximo duas famílias, por padrão.** Uma terceira entra só quando a tela aprovada a mostra com uma função (o dado, a medida), com o motivo escrito (mudança M28).
9. **A ferramenta ajuda, mas não escolhe:** o Fontpair e o FontBrief servem para descobrir, e o espécime no caderno decide (seção 5.1).

### 4.8 As licenças para a web comercial

| Fonte | A licença | Web comercial | Hospedagem própria | Conta | O cuidado |
|---|---|---|---|---|---|
| **Google Fonts** | "Most of the fonts in the collection use the SIL Open Font License, v1.1." / "Some fonts use the Apache 2 license." / "The Ubuntu fonts use the Ubuntu Font License v1.0." (https://github.com/google/fonts) [F] | Sim [F, pela OFL: "Can I make webpages using these fonts?" "Yes! Go ahead!", https://openfontlicense.org/ofl-faq/] | Sim: "licensed with permission to redistribute" (https://github.com/google/fonts) [F] | Não [F] | Nunca pelo `fonts.googleapis.com` (privacidade: `esteira/05`, linha 153) [F]. O recorte é modificação: "Removing any parts of the font when delivering a webfont to a browser [...] is considered modification", e com Nome de Fonte Reservado o recorte muda de nome (OFL FAQ, 2.6) [F] |
| **Fontshare** (ITF) | "ITF Free Font License", de código fechado (https://www.fontshare.com/licenses/itf-ffl) [F] | Sim: "for personal or commercial purposes, free of charge" [F] | Sim: "You may self-host the Font Software on your own servers or infrastructure for use on your own websites and applications" [F] | **Não verificado** | "You may not provide the Font Software directly to external designers, agencies, contractors"; "Any third party wishing to use the Font Software must obtain their own copy directly from Fontshare" [F]. [I] A leitura cautelosa: a cópia é baixada em nome do cliente, e o registro diz isso. A CONFIRMAR com Matheus Azevedo Abreu |
| **Velvetyne** | Por fonte; por exemplo, "This project is licensed under the SIL Open Font License 1.1" (Format 1452: https://gitlab.com/velvetyne/format-1452/-/blob/master/LICENSE.txt) [F] | Sim, com a OFL [F] | Sim, com a OFL [F] | Não | **Não verificado:** o site velvetyne.fr mostra só um aviso, e há notícia de uma exceção ("CUTE Conditions"). Confere-se a licença de cada fonte |
| **Pangram Pangram** | EULA própria (https://pangrampangram.com/pages/eula) [F] | Só com a licença paga: "free to try for personal use as long as it is not used in a commercial project" (https://pangrampangram.com/faq) [F] | **Não verificado** (a FAQ e a EULA não tratam disso) | Na compra: "You always have the option to create your account during the checkout" [F] | A licença de web é por domínio ("for each individual domain or subdomain") e "limited to a certain number of page views per month" (EULA, 2.4) [F]. Compra-se em nome do cliente |
| **Adobe Fonts** | Termos da Adobe | Só pela assinatura | **Não**, segundo o trecho de busca da página da Adobe: "The Terms of Use don't allow you to self-host the web font files" (https://helpx.adobe.com/fonts/using/webfont-licensing.html). **Não verificado:** a página devolveu erro 403 | Sim (Creative Cloud) | [I] Não serve aos sites do Atlas: o uso na web pede o código da Adobe, um pedido a terceiro que o princípio 3 veda (`esteira/00-principios.md`, linha 33) [F] |
| **As fontes de um kit do Canva** | Termos do Canva | **Não verificado** | **Não verificado** | — | [I] As páginas de licença do Canva devolveram erro 403. Uma busca devolve o EULA da coleção Fontsmith no Canva com a proibição de uso em sites públicos, mas não consegui abrir o texto. A leitura cautelosa: a fonte do kit entra só depois de conferida a licença de web da família na fundição dela (muitas são do Google Fonts e têm a OFL). Isto é legal e fica (mudança M20) |

### 4.9 A regra "nenhum tamanho fora da escala" e a conferência

**A regra** [I]:
- todo texto visível do site tem o tamanho de um dos tokens `--text-<papel>`, a 1440 e a 390 px;
- o h1 é o mesmo em todas as páginas;
- nenhum texto passa do h1, salvo o display marcado.

A conferência roda na porta da mesa e na do celular, e também sobre as telas-chave, antes da aprovação.

**O esboço, testado hoje** [F]. Ele rodou contra o site da porta 3100, nas seis páginas, e devolveu os números da seção 4.1. O texto abaixo é a versão do teste, com o `import` do projeto:

```js
// ferramentas/conferir-escala.mjs — coleta o font-size computado de todo texto visível e compara com a escala
// declarada nos tokens --text-* do próprio site, a 1440 e a 390 px; reprova o h1 que muda entre as páginas e o
// texto maior que o h1. Uso: node ferramentas/conferir-escala.mjs --base=http://localhost:3100 --pagina=/ [--pagina=/x]
import { chromium } from "playwright";

const args = process.argv.slice(2);
const op = (n) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const BASE = (op("base") ?? "http://localhost:3100").replace(/\/$/, "");
const PAGINAS = args.filter((a) => a.startsWith("--pagina=")).map((a) => a.slice(9));
if (!PAGINAS.length) PAGINAS.push("/");
const TOLERANCIA = 0.5; // px: o arredondamento do clamp
const navegador = await chromium.launch({ channel: "chrome" });
const relatorio = [];
let falhas = 0;
try {
  for (const [largura, altura] of [[1440, 900], [390, 844]]) {
    const contexto = await navegador.newContext({ viewport: { width: largura, height: altura }, reducedMotion: "reduce" });
    const pagina = await contexto.newPage();
    const h1s = new Map();
    for (const caminho of PAGINAS) {
      await pagina.goto(BASE + caminho, { waitUntil: "load" });
      await pagina.evaluate(() => document.fonts.ready);
      const r = await pagina.evaluate((tol) => {
        // 1. A escala: os tokens --text-<nome> das folhas (sem os sufixos), em px nesta largura, por uma sonda.
        const nomes = new Set();
        const varrer = (regras) => { for (const regra of regras) {
          if (regra.cssRules) varrer(regra.cssRules);
          if (regra.style) for (const p of regra.style) if (/^--text-[a-z0-9-]+$/.test(p) && !/--(line-height|letter-spacing|font-weight)$/.test(p)) nomes.add(p);
        } };
        for (const folha of document.styleSheets) { try { varrer(folha.cssRules); } catch {} }
        const sonda = document.createElement("span");
        sonda.style.position = "absolute"; sonda.style.visibility = "hidden";
        document.body.append(sonda);
        const escala = {};
        for (const n of nomes) { sonda.style.fontSize = `var(${n})`; const px = parseFloat(getComputedStyle(sonda).fontSize); if (px) escala[n.slice(7)] = +px.toFixed(2); }
        sonda.remove();
        // 2. O texto em uso: todo elemento com texto próprio, visível.
        const usos = new Map();
        const andar = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let no = andar.nextNode(); no; no = andar.nextNode()) {
          if (!no.textContent.trim()) continue;
          const el = no.parentElement; const cs = getComputedStyle(el);
          if (cs.visibility === "hidden" || cs.display === "none" || el.closest("[aria-hidden=true]") || !el.getClientRects().length) continue;
          const px = +parseFloat(cs.fontSize).toFixed(2);
          const u = usos.get(px) ?? { px, n: 0, exemplo: `${el.tagName.toLowerCase()}: "${no.textContent.trim().slice(0, 40)}"` };
          u.n++; usos.set(px, u);
        }
        const valores = Object.values(escala);
        const fora = [...usos.values()].filter((u) => !valores.some((v) => Math.abs(v - u.px) <= tol)).sort((a, b) => b.px - a.px);
        const h1 = document.querySelector("h1"); const corpo = escala.corpo ?? parseFloat(getComputedStyle(document.body).fontSize);
        return { escala, distintos: usos.size, fora, h1: h1 ? +parseFloat(getComputedStyle(h1).fontSize).toFixed(2) : null, corpo, maior: Math.max(...usos.keys()) };
      }, TOLERANCIA);
      h1s.set(caminho, r.h1);
      const ordenada = Object.entries(r.escala).sort((a, b) => a[1] - b[1]);
      const saltos = ordenada.slice(1).map(([n, v], i) => `${ordenada[i][0]}→${n} ${(v / ordenada[i][1]).toFixed(3)}`);
      relatorio.push({ largura, caminho, escala: Object.fromEntries(ordenada), saltos, distintos: r.distintos, h1: r.h1, razaoH1Corpo: r.h1 && +(r.h1 / r.corpo).toFixed(2), maiorTexto: r.maior, fora: r.fora.slice(0, 12) });
      falhas += r.fora.length;
      if (r.h1 && r.maior > r.h1 + TOLERANCIA) { falhas++; relatorio.at(-1).alerta = `um texto (${r.maior} px) maior que o h1 (${r.h1} px)`; }
    }
    if (new Set([...h1s.values()].filter(Boolean)).size > 1) { falhas++; relatorio.push({ largura, alerta: "o h1 muda entre as páginas", h1s: Object.fromEntries(h1s) }); }
    await contexto.close();
  }
} finally { await navegador.close(); }
console.log(JSON.stringify(relatorio, null, 1));
console.log(falhas ? `REPROVA: ${falhas} ocorrência(s) fora da escala ou do h1 único` : "APROVA: todo texto na escala; o mesmo h1 em todas as páginas");
process.exitCode = falhas ? 1 : 0;
```

**O que falta para virar porta** [I]:
1. **O display:** aceitá-lo só no elemento com `data-papel="display"`, uma vez por página.
2. **A entrelinha e o espaçamento:** conferi-los contra `--text-<papel>--line-height` e `--letter-spacing`.
3. **O texto decorativo:** contar também o texto com `aria-hidden="true"`, que hoje se ignora, para que o número de cartaz decorativo não escape.
4. **A calibração:** calibrar na base reescrita e nos três exemplos, pela regra de calibração do kit (`esteira/00-principios.md`, seção 10) [F].
5. **A porta:** ligar a conferência na porta da mesa e na do celular. Como a régua de hoje deixa a escala de fora, ela nasce como porta da passagem da direção ao código, e não como aviso.

---

## 5. O repertório

**O que entendo por "de ferramenta que exige conta, só o que é público"** [I]: só o plano público e gratuito, aberto a qualquer pessoa, sem contrato nem cobrança. Pela mesma diretriz, nenhum material do cliente vai a uma conta de terceiro sem a autorização dele.

### 5.1 As fontes e as ferramentas de tipografia

| Recurso | O que oferece | A licença (fontes: web comercial e hospedagem própria) | A conta | A etapa da esteira |
|---|---|---|---|---|
| **Google Fonts** | O catálogo aberto | OFL, Apache 2 ou UFL; web comercial e hospedagem própria, sim (seção 4.8) [F] | Não [F] | Os style tiles (a escolha) e a ponte ao código (o `baixar-fonte`) |
| **Fontshare** | As fontes da Indian Type Foundry | ITF FFL; comercial e hospedagem própria, sim, com a cópia obtida pelo próprio usuário (seção 4.8) [F] | **Não verificado** | Os style tiles |
| **Velvetyne** | Fontes livres, experimentais | OFL por fonte [F]; conferir cada uma | Não | O quadro de referências e os style tiles, nas direções expressivas |
| **Pangram Pangram** | Fontes comerciais | O teste grátis não serve a projeto comercial; a web é paga por domínio e por visitas (seção 4.8) [F] | Na compra [F] | Os style tiles, com a compra em nome do cliente depois da aprovação |
| **Adobe Fonts** | O catálogo da Creative Cloud | Sem hospedagem própria (seção 4.8; **não verificado** na página) | Sim | **Não entra:** fere o princípio da privacidade. Só para estudo |
| **Typewolf** | "an independent typography resource created by Jeremiah Shoaf": recomendações, o site do dia e guias; não vende fontes, e ganha "a small commission" pelos vínculos da MyFonts (https://www.typewolf.com/; /about) [F] | — (cada fonte tem a sua) | Não, para ler | O quadro de referências: como as fontes aparecem em sites reais |
| **Fontpair** | "Fonts from Google Fonts, Fontshare, Collletttivo, and more"; mais de 3.000 pares; o plano Pro custa "$10/month", "$48/year" ou "$120 once" (https://www.fontpair.co/; /pricing) [F] | A de cada fonte de origem [F] | O grátis existe ("Join for free") [F]; os pares completos ficam no Pro | Os style tiles, para descobrir pares; o espécime decide |
| **FontBrief** | "A revolutionary Font discovery tool for Branding & Editorial", com a busca por traços de personalidade; "376 fonts, and counting"; "Made by Kore" (https://fontbrief.com/) [F] | A de cada fonte | Tem cadastro; **não verificado** se é obrigatório | O conceito e os style tiles: o caráter em palavras, levado a fontes |
| **WhatFont** | "Point at any text and WhatFont tells you its name, size, weight and color"; "Free, and it works on every website"; de Chengyin Liu (https://getwhatfont.com/) [F] | — | **Não verificado** | O quadro de referências: ler a fonte e o tamanho de um premiado |
| **Type Scale** | "Create stunning typography, generate CSS", com as oito razões da seção 4.2; a de ouro marcada "(Pro)" (https://www.typescale.com/) [F] | — | **Não verificado** (o preço do Pro) | Os style tiles: ver a escala antes de fixá-la |
| **Utopia** | A escala fluida com `clamp()` entre duas larguras e duas razões, sem instalar nada (https://utopia.fyi/) [F] | **Não verificado** (a página não traz licença; a conta se refaz, seção 4.3) | Não | A escala do sistema e os tokens |
| **Modular Scale** | A calculadora de Tim Brown e Scott Kellum (https://www.modularscale.com/) [F] | — | Não | A escala do sistema |

### 5.2 As ferramentas de UI e UX

| Ferramenta | O que oferece | A licença, o preço e o limite | A conta | A etapa da esteira e o veredito [I] |
|---|---|---|---|---|
| **Penpot** | O desenho de interface aberto, auto-hospedável, com exportação em PNG, JPEG, WEBP, SVG e PDF e um MCP próprio (seção 3.9) [F] | MPL 2.0 [F]; na nuvem, "Free and fully featured. No limits, no missing tools." (https://penpot.app/pricing) [F] | Nenhuma, se auto-hospedado | As telas-chave que pedirem desenho livre; a revisão à mão. **Recomendado,** depois do teste do MCP |
| **Figma** (Starter) | O desenho, os comentários e o MCP | Proprietária; 3 arquivos de design, 3 do FigJam e 20 chamadas do MCP por mês (seção 3.9) [F] | Sim | O espelho opcional das telas aprovadas. **Deixa de ser obrigatório** |
| **FigJam** | O quadro branco do Figma; "FigJam is included with all seats on every plan"; os convidados podem "contribute to your files free for 24 hours—no login required" (https://www.figma.com/figjam/) [F] | 3 arquivos no Starter [F] | Sim | O quadro de referências com o condutor, se o arquivo couber no limite |
| **Miro** | O quadro branco, com "3 editable boards" no grátis e o MCP com "100 MCP calls" por dia (https://miro.com/pricing/) [F] | Proprietária | Sim | O quadro de referências e a imersão, como alternativa ao FigJam |
| **Framer** | O construtor de sites, com hospedagem, CMS e MCP ("Free, during preview"); o site sai "as standard HTML, CSS, JavaScript, and static assets" (https://www.framer.com/pricing/; https://www.framer.com/help/articles/porting-your-data-from-framer/) [F] | Proprietária; o domínio próprio só no pago [F] | Sim | Só o estudo das referências feitas nele. **Não produz os sites do Atlas** (a pilha é o Next.js) |
| **ProtoPie** | O protótipo de interação; no grátis, "2 prototypes, saved in Cloud", "8 scenes per prototype" (https://www.protopie.io/pricing) [F] | Proprietária; o MCP só a partir do Pro [F] | Sim | O protótipo de movimento, se o HTML não bastar. **Opcional**: o protótipo em HTML é o próprio código |
| **UXPin** | O desenho com componentes React ("Design UI with code-backed components"); depois de 14 dias de teste, um "limited Free plan" com 2 protótipos (https://www.uxpin.com/pricing) [F] | Proprietária; pago a partir de US$ 29 por mês por assento, no anual [F] | Sim | **Não entra:** o grátis é limitado, e o HTML já é código |
| **Balsamiq** | Os esboços de leiaute em baixa fidelidade, com "Export to PDF or image"; a partir de US$ 16 por mês por editor; 14 dias de teste (https://balsamiq.com/buy/) [F] | Proprietária; sem plano gratuito [F] | Sim | **Não entra:** o esboço em cinza se faz em HTML, como a abeto faz com "grey mockups" |
| **Maze** | Os testes com usuários (o de cinco segundos, o de primeiro clique); depois do teste de 30 dias ou de 4 estudos, um "Free plan with limited features" (https://help.maze.co/articles/3100125103) [F] | Proprietária; **não verificado** o limite do grátis | Sim | A medida da atratividade, com a autorização do cliente (seção 3.7) |
| **Lyssna** (antiga UsabilityHub) | Os testes de cinco segundos, de preferência e de primeiro clique em todos os planos; no grátis, "Unlimited quick studies" e "15 self-recruited test and survey responses" (https://www.lyssna.com/pricing/) [F] | Proprietária | Sim | A medida da atratividade, com a autorização do cliente. **A melhor opção paga por resposta**, se o teste ao vivo não for possível |
| **Overflow** | Os diagramas de fluxo de usuário ("User flows done right"); "$19.95 per user/month", com 14 dias de teste (https://overflow.io/pricing/) [F] | Proprietária; sem plano gratuito [F]; **não verificado** se tem atividade em 2026 | Sim | **Não entra:** o fluxo dos sites do Atlas é curto e se desenha no caderno |

---

## 6. A auditoria do kit: o que nega ou enfraquece a direção de arte

| # | Onde | O que diz [F] | O efeito [I] | A mudança |
|---|---|---|---|---|
| 1 | `esteira/04`, linha 103; `01-processo.md`, linha 116; `11-anti-ia.md`, linhas 113 e 559; `19`, linha 149; `modelos/identidade.md`, linhas 67 a 87 e 146; `claude/commands/direcao-de-arte.md`, linha 22 | O leiaute e o roteiro de cenas "em ASCII" | A direção não tem desenho, e o código preenche o vazio com a base | M21, M22, M61, M65, M69, M70 e M71 |
| 2 | `esteira/04`, linha 80; `12`, linhas 19, 26 e 37; `19`, linha 185; `02-briefing.md`, linha 90 | As referências premiadas "não são fonte da direção" | Proíbe o que os estúdios fazem primeiro (seção 2) | M09, M18, M19, M62 a M64 e M66 |
| 3 | `01-roteiro-da-sessao.md`, linhas 86 a 91; `03-da-identidade-ao-codigo.md`, linhas 13 a 25; `claude/commands/direcao-de-arte.md`, linhas 30 a 35 | A tradução em código acontece dentro da etapa 4, e a aprovação olha "a página inicial com a identidade nova", a base de fábrica como "bancada para os tokens" | Aprova-se a pele sobre o andaime, e não uma composição | M46, M47, M53 e M72 |
| 4 | `01-roteiro-da-sessao.md`, linha 92; `claude/commands/direcao-de-arte.md`, linha 36 | O Figma recebe a página já codificada | O Figma vira um álbum do código, e não o lugar do desenho | M47 e M72 |
| 5 | `01-roteiro-da-sessao.md`, linhas 117 a 123; `01-processo.md`, linha 140 | No passe da mesa, as páginas vêm no item 1, e as fotos, no item 4; e "adaptar as de fábrica" | As fotos entram num leiaute pronto | M06 e M49 |
| 6 | `01-processo.md`, linhas 235 e 236; `01-roteiro-da-sessao.md`, linhas 227 e 228; `03-planos.md`, linhas 142, 229, 312 e 415 | A direção tem de 2 a 3 horas no relógio, e de 1 a 6 horas de sócio | A etapa principal tem o menor tempo | M07, M13 e M51 (a decidir) |
| 7 | `esteira/04`, linhas 32 a 38 e 129 a 131; `01-processo.md`, linhas 117 a 119; `03-planos.md`, linha 56; `00-principios.md`, linhas 113 e 138 | No Essencial, a direção é "o sistema do nicho ajustado", com um painel e sem a colagem | O plano decide se há direção de arte | M02, M03, M12, M17 e M23 |
| 8 | `esteira/04`, linha 22; `07-composicao.md`, linha 233 | "a diferença vai para a camada da marca — tipo, cor, forma, fotografia, texto e um momento-assinatura" | Contradiz a revisão de 09.10.2026 (`07`, linha 15): a composição também sai da marca | M15 e M43 |
| 9 | `esteira/04`, linha 24 | "tire o acessório [...]" | Ensina a tirar, sem pedir o que eleva | M16 |
| 10 | `07-composicao.md`, linha 5 | A composição se lê "Depois da identidade" | A composição fica fora da direção de arte | M39 |
| 11 | `07-composicao.md`, linha 86 | "no máximo três tamanhos de tipo" por tela | Proíbe a composição editorial com o display, o h1, o lide, o corpo e a legenda na mesma tela | M41 |
| 12 | `07-composicao.md`, linha 151 | A ordem das seções "nesta sequência" | Prescreve a página antes da direção, a primeira causa do diagnóstico de 09.10.2026 (`19`, linha 85) | M42 |
| 13 | `esteira/05`, linhas 314, 334, 375 e 475; `03-da-identidade-ao-codigo.md`, linhas 69 a 74 | "ponto de partida, não lei"; a exceção dos colchetes; "razão ≥ 5 ou ≤ 2"; "o display mais perto de 3 vezes o corpo" | A escala se mexe à vontade, e as regras se contradizem | M32 a M38 e M54 |
| 14 | `base/app/identidade.css`, linhas 14 a 27 | Os sete degraus, sem razão fixa | A base ensina a escala solta | M59 |
| 15 | `base/app/page.tsx`, linhas 4 a 8, e as linhas 31, 65 e 84 | O "ANDAIME" se declara, mas a página inteira é `envelope mx-auto max-w-pagina` | É o molde que vira o leiaute de toda cena | M58 |
| 16 | `04-construcao.md`, linhas 53 a 57 | A receita de página repete a caixa centrada em toda seção | Idem | M56 |
| 17 | `qualidade/02-regua.md`, linha 459 | A escala é "candidata a verificação nova" | Nada confere a escala | M74 |
| 18 | `claude/ferramental.md`, linhas 43 e 67; `ferramentas/conferir-ambiente.mjs`, linha 57 | O MCP do Figma é obrigatório e bloqueia | A ferramenta obrigatória da direção tem 20 chamadas por mês | M73 (a decidir) |
| 19 | `esteira/05`, linha 63 | "Uma terceira família, de dados, não entra" | Fecha uma escolha de direção por regra | M28 |
| 20 | `esteira/04`, linha 87 | As fontes do kit do cliente "entram, com a origem escrita" | Não pede a licença de web, um risco legal | M20 (legal: reforça) |
| 21 | `00-principios.md`, linhas 157 e 174 | "nenhuma dependência sem pedido explícito" | Contradiz a diretriz de 08.11.2026 | M04 (com a frente de tecnologia) |

---

## 7. Mudanças no kit

**Como ler.** Cada mudança traz:
- o arquivo e a linha;
- o texto atual, copiado exato (quando a linha é longa, o trecho exato que muda, entre aspas);
- a ação (retirar, alterar ou acrescentar);
- o texto novo, pronto para entrar;
- o motivo;
- a classificação da regra tocada:
  - **legal ou de privacidade (fica):** a regra é da lei, da norma, da licença ou da privacidade; quando ela é tocada, é para reforçá-la;
  - **limitador criativo (sai ou muda):** a regra limita ou enfraquece a direção de arte;
  - **acréscimo:** regra nova, sem regra anterior tocada.

As linhas são as de 08.11.2026. Quem integrar confere de novo, porque os estudos paralelos podem mexer nos mesmos arquivos.

### 7.1 `esteira/00-principios.md`

**M01 · depois da linha 96 (o fim da seção 7) · acrescentar · acréscimo**

~~~~markdown
## 7.1 A direção de arte visual é a etapa principal

- **Regra** (DECIDIDO em 08.11.2026, pedido do condutor Matheus Castro Oliveira de Luna Garcia: "o primordial para a criação de qualquer site é a necessidade de ser formulada uma direção de arte visual de acordo com o comércio e pontos de vista do cliente, o objetivo da marca, sua composição e derivados. Essa deve ser a parte mais crítica das análises e com maior esforço dentro da produção dos sites"):
  1. **Nenhum site começa a ser programado sem a direção de arte visual aprovada.** Ela parte do negócio e do ponto de vista do cliente, do objetivo da marca, do público e das dores dele e das referências premiadas, e chega a telas desenhadas (`04-direcao-de-arte.md`, seção 3).
  2. **É a etapa de maior esforço** de todo plano: o maior bloco de horas de sócio e de tempo do projeto (`03-planos.md`, seção 10; `01-processo.md`, seção 3).
  3. **Ela se aprova por imagens, e não por texto:** o caderno em PDF e as imagens das telas-chave da mesa, com o sistema (grade, escala tipográfica, cor, imagem, movimento e peças-assinatura). As telas do celular se aprovam do mesmo jeito, no começo do passe do celular.
  4. **O código segue as telas aprovadas,** com o mesmo arquivo de tokens. O que se afastar delas volta ao condutor antes de ficar (`../03-da-identidade-ao-codigo.md`).
  5. **O site atrai quem tem a dor, e não só o cliente:** antes do código, a direção mede se o público reconhece o que é, para quem é e o que fazer (`04-direcao-de-arte.md`, passo 6.3).
  6. **A esteira não limita a criação.** O que negar a direção de arte sai, e o que sai é substituído por algo que a eleve (pedido do condutor, 08.11.2026). Ficam a lei, a norma do conselho, as licenças, a acessibilidade e a privacidade.
- **Objetivo.** O site de Andreia Meireles saiu "liso, enxuto, sem atrativo" porque não houve direção de arte visual antes do código: o leiaute nasceu de esboços em texto e do esqueleto da base (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`, fator 4). Os estúdios premiados começam pelo objetivo, pelo conceito e pelo quadro de referências, e validam o desenho e o movimento antes de executar (`../estudos/2026-11-08-direcao-de-arte-e-tipografia.md`, seção 2).
- **Como conferir.** O `identidade.md` traz a aprovação do caderno, com a data, o nome e o caminho do PDF; sem ela, o `/construir` não começa.
~~~~

- **Motivo:** é o pedido do condutor, escrito como princípio, para valer sobre as regras dos outros documentos (o `00` diz, na linha 3, que "vale o princípio").

**M02 · linha 113 · alterar · limitador criativo (muda)**
- **Atual:** "O plano contratado decide o número de páginas, as funcionalidades, a profundidade da direção de arte e a camada de movimento (`03-planos.md`). **Ele nunca decide a qualidade:** régua, acessibilidade, desempenho, conformidade e anti-IA são iguais nos três."
- **Novo:** "O plano contratado decide o número de páginas, as funcionalidades, a extensão da direção de arte (quantas rotas e quantas telas-chave) e a camada de movimento (`03-planos.md`). **Ele nunca decide a qualidade nem a existência da direção de arte:** a direção própria, a régua, a acessibilidade, o desempenho, a conformidade e a anti-IA são de todo plano (seção 7.1)."
- **Motivo:** a "profundidade" por plano autorizava o Essencial sem direção própria.

**M03 · linha 138 · alterar · limitador criativo (muda)**
- **Atual:** "  - **a profundidade da identidade:** o sistema do nicho afinado à marca (Essencial), a identidade própria com painéis de estilo (Profissional), a identidade própria com a peça-assinatura do ofício (Completo);"
- **Novo:** "  - **a extensão da direção de arte:** duas rotas e três telas-chave (Essencial); três rotas e cinco telas-chave (Profissional); três rotas, sete telas-chave e a peça-assinatura do ofício prototipada (Completo). Em todos, a direção própria, pelas fases de `04-direcao-de-arte.md`, seção 3;"
- **Motivo:** a hierarquia continua, na quantidade, e não na existência da direção.

**M04 · linhas 157 e 174 · alterar · limitador criativo (muda) · decidir com a frente de tecnologia**
- **Atual (linha 157):** "nenhuma dependência sem pedido explícito."
- **Novo:** "dependência nova entra na lista aprovada com o motivo, a licença e o custo registrados no `decisoes.md` (liberado pelo condutor em 08.11.2026)."
- **Atual (linha 174):** "Commit, push, dependência nova e publicação só com pedido explícito."
- **Novo:** "Commit, push e publicação só com pedido explícito. Dependência nova e programa instalado, liberados desde 08.11.2026, ficam registrados no `decisoes.md`."
- **Motivo:** é a diretriz do condutor. Nesta frente, ela permite o Penpot e a conferência de fidelidade sem nova autorização.

### 7.2 `esteira/01-processo.md`

**M05 · linhas 109 a 124 (a etapa 4 inteira) · alterar · limitador criativo (muda)**
- **Atual (linha 116):** "  4. **O plano de design:** 4 a 6 cores nomeadas pela função, os tipos e os papéis deles, o conceito de leiaute em uma frase com um esboço em ASCII, os princípios."
- **Atual (linhas 117 a 119):** "  5. **Painéis de estilo:**" / "     - **[P][C]:** dois ou três (tipo, cor, textura e um botão, sem página);" / "     - **[E]:** um, que é o sistema do nicho ajustado à marca."
- **Atual (linha 123):** "- **Sai:** `identidade.md` preenchido e aprovado, com as capturas da mesa (1440 px); a do celular vem no passe dele, na etapa 6 (`00-principios.md`, seção 5)."
- **Atual (linha 124):** "- **Porta:** a avaliação anti-IA do **plano** (antes do código): nenhuma escolha por omissão sem motivo escrito (`11-anti-ia.md`, passo 3)."
- **Novo (a etapa 4 inteira):**

~~~~markdown
### Etapa 4 · Direção de arte (a etapa principal: `00-principios.md`, seção 7.1)

- **Quem:** o Claude Code propõe e desenha; Matheus Castro Oliveira de Luna Garcia decide.
- **Entra:** o briefing ampliado (`02-briefing.md`, Bloco 6), a marca do cliente, as fotos ou a sessão planejada, a lista de vedações da etapa 3, as três a cinco referências premiadas do nicho e os concorrentes locais.
- **Faz** (`04-direcao-de-arte.md`, seção 3, em detalhe):
  1. **A imersão e a estratégia:** o negócio e o ponto de vista do cliente, o objetivo da marca, o público e a dor, a tarefa de cada página e o que a norma veda.
  2. **O conceito:** o mundo da marca numa frase, em duas ou três rotas.
  3. **O quadro de referências**, por rota: os premiados, o repertório e o mundo físico, cada referência com o que se tira dela.
  4. **Os style tiles ou as stylescapes**, um por rota ([E]: duas rotas; [P][C]: três), com o tipo já na escala, a cor na proporção, a imagem, a textura, um botão e um cartão. O condutor escolhe a rota.
  5. **As telas-chave da mesa**, a 1440 × 900 e a dpr 2, desenhadas em HTML e CSS com o `identidade.css` do site ([E]: 3; [P]: 5; [C]: 7, mais a peça-assinatura), e o sistema: a grade, a escala tipográfica, a cor, a imagem, o movimento e as peças-assinatura.
  6. **O protótipo de movimento** do momento-assinatura e da transição, com o estado com o movimento reduzido.
  7. **A medida da atratividade** com o público e o júri simulado (`04-direcao-de-arte.md`, passo 6.3).
  8. **O teste do prompt parecido** e o de unicidade.
  9. **O caderno da direção** em PDF, com as imagens.
  10. Registra tudo em `identidade.md`.
- **Sai:** o caderno aprovado (o PDF e os PNG em `material/direcao/`; o HTML em `direcao/`), com a data e o nome no `identidade.md`. As telas do celular vêm no começo do passe dele, na etapa 6, pela mesma via.
- **Porta:** os doze critérios de aprovação (`04-direcao-de-arte.md`, passo 6.4) e a avaliação anti-IA do plano, sobre as telas: nenhuma escolha por omissão sem motivo escrito (`11-anti-ia.md`, passo 3). Nenhuma linha de código do site antes desta porta.
~~~~

- **Motivo:** a etapa passa de texto a desenho, ganha as fases dos estúdios (seção 2) e passa a ter a mesma direção em todo plano.

**M06 · linha 140 · alterar · limitador criativo (muda)**
- **Atual:** "**O passe da mesa** (1440 px): as páginas do plano, com a estrutura do nicho (`nichos/<nicho>.md`), a identidade (`identidade.md`), as funcionalidades (`14-funcionalidades/`), as fotos (`08-imagem-e-fotografia.md`) e o movimento da camada do plano (`09-movimento.md`), acabados no computador."
- **Novo:** "**O passe da mesa** (1440 px): as páginas do plano, construídas a partir das telas-chave aprovadas e do sistema delas (`04-direcao-de-arte.md`, passos 6.1 a 6.4), com as fotos já preparadas na etapa 4, as funcionalidades (`14-funcionalidades/`) e o movimento prototipado (`09-movimento.md`), acabados no computador. A porta soma a conferência de fidelidade às telas aprovadas e a conferência da escala (`../ferramentas/conferir-escala.mjs`)."
- **Motivo:** o código segue as telas, e as fotos não chegam depois do leiaute.

**M07 · linhas 82, 235 e 236 · alterar · limitador criativo (muda) · A DECIDIR pelos sócios (ata v3.0, IV.4)**
- **Atual (linha 82):** "  - **O relógio das 24 horas só começa quando o briefing completo e o material chegam ao grupo.**"
- **Atual (linhas 235 e 236):** "| H+1 a H+3 | Verificação normativa; briefing visual; plano de design | Claude Code |" / "| H+3 a H+4 | Aprovação da direção de arte (identidade.md) | Matheus Castro Oliveira de Luna Garcia |"
- **Novo (linha 82), pela saída A da seção 3.10 do estudo:** "  - **O relógio das 24 horas do rascunho começa na aprovação da direção de arte** (etapa 4), que tem prazo próprio: 2 dias úteis no [E], 3 no [P] e 5 no [C], contados da chegada do briefing completo e do material ao grupo (A DECIDIR pelos sócios: ata v3.0, IV.4)."
- **Novo (seção 3):** a tabela passa a começar em "H0 · a direção de arte aprovada". As linhas 235 e 236 saem, e a direção vira um bloco anterior, "D0 a D+2/3/5 · Imersão, estratégia, conceito, referências, style tiles, telas-chave, movimento, medida e caderno | Claude Code; aprovação de Matheus Castro Oliveira de Luna Garcia".
- **Motivo:** duas horas para a etapa principal negam o pedido do condutor. A frase comercial das 24 horas é da ata e pede a decisão dos sócios.

### 7.3 `esteira/02-briefing.md`

**M08 · linha 83 · alterar · limitador criativo (muda)**
- **Atual:** "| **Sites que o dono acha bonitos** | Existe algum site que o senhor ache bonito? | Não precisa ser do ramo; se não souber, pular. Serve para entender o gosto, nunca como modelo a copiar |"
- **Novo:** "| **Sites, perfis e marcas que o dono acha bonitos** | Existe algum site, perfil ou marca, de qualquer ramo, que o senhor ache bonito? Por quê? | Entram no quadro de referências da direção, com o que se tira de cada um (`04-direcao-de-arte.md`, passo 3.2); nunca como modelo a copiar |"
- **Motivo:** o gosto do dono passa a ser fonte anotada, como o condutor pediu ("pontos de vista do cliente").

**M09 · linha 90 · alterar · limitador criativo (muda)**
- **Atual:** "As **referências do mundo físico** (mínimo cinco) são de onde sai a identidade, não de sites premiados (`04-direcao-de-arte.md`)"
- **Novo:** "As **referências do mundo físico** (mínimo cinco) são uma das três fontes da direção, com as premiadas do nicho e o repertório de inspiração (`04-direcao-de-arte.md`, passos 3 e 3.2)"
- **Motivo:** é a diretriz do condutor: as referências são fonte da direção.

**M10 · depois da linha 92 (o fim da tabela do Bloco 6) · acrescentar · acréscimo; a última linha é legal e fica**

~~~~markdown
| ● **O ponto de vista do dono** | "O que o senhor pensa sobre o seu ofício que gostaria que todo cliente soubesse? O que faz diferente dos outros?" | É a origem do conceito da direção (`04-direcao-de-arte.md`, passo 1) |
| ● **O objetivo da marca** | "Daqui a dois anos, como o senhor quer que falem do seu negócio? Que cliente o site precisa trazer, e qual o senhor prefere não atrair?" | Dele sai a tarefa de cada tela-chave |
| ● **O público e a dor** | "Quem procura o senhor: o que já tentou antes? Que dúvida ou medo traz na primeira conversa? O que procura na internet e não acha? Por onde chega, e o que o faz desistir?" | É o critério da atratividade, medido antes do código (`04-direcao-de-arte.md`, passo 6.3) |
| **A sensação** | "Que três palavras o senhor quer que a pessoa sinta ao abrir o site?" (depois dos pares de opostos) | Entram na lista de palavras do teste com o público |
| **A marca de referência** | "Que marca, de qualquer ramo, tem o jeito que o senhor gostaria de ter?" | Vai para o quadro de referências |
| ● **O que pode e o que não pode ser mostrado** | "O que o senhor pode mostrar no site, e o que não pode?" | Põe a norma do conselho na conversa: a dor do público orienta a direção, mas não autoriza promessa de resultado, depoimento nem imagem de paciente (`nichos/<nicho>.md`, normas) |
~~~~

- **Motivo:** a direção precisa do comércio, do ponto de vista, do objetivo e da dor, nas palavras do pedido do condutor. A última linha mantém a norma do conselho na entrada.

**M11 · linha 164 · alterar · limitador criativo (muda)**
- **Atual:** "- [ ] Três adjetivos por pares de opostos e cinco referências do mundo físico fotografadas."
- **Novo:** "- [ ] Três adjetivos por pares de opostos, o ponto de vista do dono, o objetivo da marca, o público e a dor anotados, e cinco referências do mundo físico fotografadas."

### 7.4 `esteira/03-planos.md`

**M12 · linha 56 · alterar · limitador criativo (muda)**
- **Atual:** "| **Direção de arte** | O **sistema do nicho** (paleta, tipografia e forma estudadas para o ramo), ajustado à marca do cliente | **Identidade própria:** tipografia escolhida para a marca, paleta própria, forma própria | Identidade própria **e uma peça-assinatura** do ofício (objeto 3D, mapa do bairro, ilustração encomendada) |"
- **Novo:** "| **Direção de arte** (a etapa principal: `00-principios.md`, seção 7.1) | **Direção própria,** com o sistema do nicho como uma das referências: duas rotas e três telas-chave | **Direção própria:** três rotas e cinco telas-chave | Direção própria, três rotas e sete telas-chave, **e uma peça-assinatura** do ofício prototipada (objeto 3D, mapa do bairro, ilustração encomendada) |"
- **Motivo:** o Essencial também tem direção. O sistema do nicho vira referência, e não resultado.

**M13 · linhas 142, 229, 312, 415 e 416 · alterar · limitador criativo (muda) · A DECIDIR pelos sócios (a hora de sócio muda o preço por hora)**
- **Atual:** "- direção de arte em 1 h;" (142); "- direção de arte em 2 a 3 h;" (229); "- direção de arte em 4 a 6 h;" (312); "| Direção de arte | Matheus Castro Oliveira de Luna Garcia | 1 h | 2–3 h | 4–6 h |" (415); "| Construção do rascunho (código e texto) | **Claude Code**, sob direção | Maior parte | Maior parte | Maior parte, inclusive as funcionalidades |" (416)
- **Novo:** "- direção de arte em 6 a 8 h (a maior fatia do plano);" (142); "- direção de arte em 10 a 14 h (a maior fatia do plano);" (229); "- direção de arte em 16 a 24 h (a maior fatia do plano);" (312); "| Direção de arte (a etapa principal) | Matheus Castro Oliveira de Luna Garcia, com o Claude Code | 6–8 h | 10–14 h | 16–24 h |" (415); "| Construção do rascunho (código e texto), pelas telas aprovadas | **Claude Code**, sob direção | Execução | Execução | Execução, inclusive as funcionalidades |" (416). Os totais da linha 420 e as horas por real se refazem com os novos números.
- **Motivo:** "a parte mais crítica das análises e com maior esforço" (pedido do condutor). Os números são estimativa minha e se medem no primeiro cliente de cada plano, como o kit já manda (linha 424).

### 7.5 `esteira/04-direcao-de-arte.md`

**M14 · linha 3 · alterar · limitador criativo (muda)**
- **Atual:** "O processo que transforma o briefing numa identidade visual própria do cliente — antes de qualquer componente —, a forma de registrá-la e implementá-la, e as provas de que ela não é genérica nem igual à de outro cliente."
- **Novo:** "A etapa principal da esteira (`00-principios.md`, seção 7.1): o processo que transforma o negócio, o ponto de vista do cliente, o objetivo da marca e a dor do público numa direção de arte visual desenhada (o conceito, as referências, os style tiles, as telas-chave da mesa, o protótipo de movimento e o sistema), aprovada pelo condutor num caderno em PDF com as imagens antes de qualquer linha de código; e as provas de que ela atrai o público, não é genérica e não é igual à de outro cliente."

**M15 · linha 22 · alterar · limitador criativo (muda)**
- **Atual:** "**A regra de ouro: estrutura e navegação convencionais; a diferença vai para a camada da marca** — tipo, cor, forma, fotografia, texto e um momento-assinatura. Menu no alto, ação no canto, rodapé com contato e WhatsApp à vista são convenções que o visitante espera, e quebrá-las piora a primeira impressão."
- **Novo:** "**A regra de ouro: a navegação convencional; todo o resto sai da direção.** Menu no alto, ação à vista e rodapé com contato e WhatsApp são convenções que o visitante espera, e quebrá-las piora a primeira impressão. A convenção diz onde as coisas ficam, não como elas são: a composição de cada cena, a grade, a escala, a imagem e a forma de cada componente saem da direção de arte desenhada (`07-composicao.md`, seção 1; `19-o-padrao-atlas.md`, seções 3 e 4)."
- **Motivo:** alinha o documento à revisão de 09.10.2026 (`07`, linha 15), que este parágrafo não acompanhou.

**M16 · linha 24 · alterar · limitador criativo (muda)**
- **Atual:** "Antes de dar por pronto, tire o acessório que não sai da matéria da marca (o conselho de Chanel, na skill de design da Anthropic), e nunca o que é dela."
- **Novo:** "Antes de dar por pronto, tire o acessório que não sai da matéria da marca (o conselho de Chanel, na skill de design da Anthropic), nunca o que é dela, e eleve o que fica: cada retirada leva a escala, o acabamento ou o detalhe do que sobra um degrau acima (pedido do condutor, 08.11.2026: "não basta retirar")."

**M17 · linhas 32, 36, 37 e 38 (a tabela da seção 2) · alterar e acrescentar linhas · limitador criativo (muda)**
- **Atual (32):** "| Ponto de partida | O **sistema do nicho** (`nichos/<nicho>.md`, direção de arte) | O sistema do nicho como referência, nunca como resultado | Idem |"
- **Novo (32):** "| Ponto de partida | O negócio, o ponto de vista e a dor; o sistema do nicho como uma das referências, nunca como resultado | Idem | Idem |"
- **Atual (36):** "| Painéis de estilo | Um: o sistema do nicho ajustado | Dois ou três | Dois ou três |"
- **Novo (36):** "| Rotas, nos style tiles ou nas stylescapes | Duas | Três | Três |"
- **Atual (37):** "| Colagem de elementos | — | ✓ | ✓ |"
- **Novo (37):** "| Colagem de elementos | ✓ | ✓ | ✓ |"
- **Atual (38):** "| Tipografia | Do sistema do nicho, ou uma escolha do briefing | Escolhida para a marca, com licença conferida | Idem |"
- **Novo (38):** "| Tipografia | Escolhida para a marca, com a escala fixa do caráter (`05-tipografia.md`, seção 6.0) e a licença conferida | Idem | Idem |"
- **Acrescentar, depois da 38:** "| Telas-chave da mesa (e, no passe do celular, as do celular) | 3 | 5 | 7, mais a peça-assinatura |" e "| Protótipo de movimento | O momento da capa | A capa e uma transição | A capa, as transições e a peça-assinatura |" e "| Medida da atratividade com o público | ✓ | ✓ | ✓ |"

**M18 · linhas 80 a 82 · retirar e substituir · limitador criativo (sai)**
- **Atual:** "**Objetivo.** As referências de sites premiados calibram o **ofício** (`12-inspiracao-e-referencias.md`), mas não são fonte da direção. Referência visual em excesso estreita o pensamento:" e as duas linhas seguintes, do "efeito moodboard" e da "fixação de projeto".
- **Novo:** "**Objetivo.** O mundo físico dá a matéria; as referências premiadas e o repertório dão a ambição e o ofício (passo 3.2). As três são fonte da direção. O risco de copiar (o "efeito moodboard", Alex Murrell, https://www.alexmurrell.co.uk/articles/the-age-of-average [FU]; a "fixação de projeto", Jansson e Smith, 1991 [FU]) se trata com método, e não com proibição: várias referências de fontes diferentes, cada uma com o que se tira dela, traduzidas para o mundo do cliente e postas à prova pelo teste do prompt parecido (passo 7) e pelo de unicidade (passo 9)."
- **Motivo:** a frase negava a diretriz do condutor. O risco continua tratado, agora pelo método.

**M19 · depois da linha 92 (o fim do passo 3.1) · acrescentar o passo 3.2 · acréscimo**

~~~~markdown
### Passo 3.2 · As referências premiadas e o repertório (fonte da direção, desde 08.11.2026)

**Regra.** Cada rota do conceito tem o seu quadro de referências, de 12 a 20 imagens, de pelo menos três fontes:
- **os premiados do nicho:** de três a cinco, com as notas do júri do Awwwards (`nichos/<nicho>.md`, seção 8);
- **os premiados de fora do nicho e o repertório:** o Awwwards (Site do Dia, do Mês e do Ano), o Behance, o Dribbble, o SiteInspire, o Land-book, o Godly, o Lapa Ninja, o Collect UI, o Lookup.design, e o Mobbin para os fluxos;
- **o mundo físico do cliente** (passo 3).

Ao lado de cada imagem, uma frase com o que se tira dela (a escala, a grade, a luz, o gesto) e o que não se tira. Nunca a página inteira de outro site. Os estúdios premiados começam assim: "We always start the design part of work with a mood board" (Obys, Estúdio do Ano 2023 no Awwwards: https://www.awwwards.com/case-study-olga-prudka-site.html) [V].

**Objetivo.** O site que não se parece com nenhum premiado do nicho nasceu de uma direção sem referência premiada; a pesquisa das referências foi feita só na rodada 18 (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`, fator 9).

**Como conferir.** O quadro de cada rota está no caderno, com as frases. Nenhuma tela-chave reproduz a composição inteira de uma referência: o crítico de fora as compara lado a lado.

**O que fica.** Premiado não é gabarito de acessibilidade nem de norma: o foco visível, o movimento reduzido, o contraste e as vedações do conselho vêm desta esteira (`19-o-padrao-atlas.md`, seção 4.1; `00-principios.md`, princípio 2).
~~~~

**M20 · linha 87 · alterar · legal ou de privacidade (fica, e se reforça)**
- **Atual:** "Do modelo, ele **adotou** a paleta e as fontes: entram, com a origem escrita."
- **Novo:** "Do modelo, ele **adotou** a paleta e as fontes: entram, com a origem escrita. A fonte entra só depois de conferida a licença de web comercial e de hospedagem própria da família, na fundição dela (muitas fontes de kit são do Google Fonts, com a OFL). A licença do editor do kit não basta: o uso dentro do Canva não autoriza o uso no site (`05-tipografia.md`, seção 3). A proporção da paleta é da regra de cor."
- **Motivo:** a licença de fonte é questão legal, e o texto atual não a pedia. A proporção da cor fica com a frente de cor.

**M21 · linha 103 · alterar · limitador criativo (muda)**
- **Atual:** "| **Leiaute** | O conceito numa frase, com um esboço em ASCII da capa no celular e na mesa, e a regra de alinhamento (esquerda por padrão; centralizado só em bloco de até três linhas) |"
- **Novo:** "| **Leiaute** | O conceito numa frase e as telas-chave desenhadas (passo 6.1), com a grade, a escala e a regra de alinhamento (esquerda por padrão; centralizado só em bloco de até três linhas) |"

**M22 · linhas 109 a 123 · retirar · limitador criativo (sai)**
- **Atual:** "Exemplo de esboço da capa no celular:" e o bloco em ASCII que segue, de "┌───" a "└───".
- **Novo:** nada no lugar. O exemplo passa a ser a tela-chave do exemplo resolvido (`../exemplo/direcao/`, a criar na integração).
- **Motivo:** o esboço em texto era o leiaute da direção, e ainda vinha pelo celular, o contrário da mesa primeiro.

**M23 · linhas 125 a 135 (o passo 5) · alterar · limitador criativo (muda)**
- **Atual (125):** "### Passo 5 · Os painéis de estilo [P][C]"
- **Atual (129 a 131):** "**Quantos:**" / "- **[P][C]:** dois ou três, em direções diferentes (por exemplo, uma mais editorial e uma mais técnica);" / "- **[E]:** um, o sistema do nicho ajustado."
- **Atual (137):** "### Passo 6 · A colagem de elementos [P][C]"
- **Novo (125):** "### Passo 5 · Os style tiles ou as stylescapes, um por rota [todos]"
- **Novo (129 a 131):** "**Quantos:** um por rota: duas no [E], três no [P] e no [C], em direções diferentes. Cada um mostra o tipo já na escala do caráter (`05-tipografia.md`, seção 6.0), a cor com a proporção, a imagem, a textura, um botão, um cartão e o gesto. A stylescape (The Futur: "moodboards taken to the next level", https://thefutur.com/content/what-are-stylescapes [V]) serve quando a rota depende mais da imagem que da interface. O condutor escolhe a rota sobre eles."
- **Novo (137):** "### Passo 6 · A colagem de elementos [todos]"
- **Motivo:** o Essencial também escolhe entre rotas. O style tile é barato e decide a direção antes das telas (Warren).

**M24 · depois da linha 147 (o fim do passo 6) · acrescentar os passos 6.1 a 6.4 · acréscimo**

~~~~markdown
### Passo 6.1 · As telas-chave da mesa

**Regra.** Na rota escolhida, as telas acabadas a 1440 × 900 e a dpr 2: [E] a capa do Início, uma cena do Início e a ação; [P] e mais duas, uma delas de página interna de decisão; [C] sete, mais a peça-assinatura. Cada tela é um desenho acabado, e não um esquema: as fotos reais (ou as da sessão planejada, marcadas como provisórias), o texto do briefing, a grade de 12 colunas, a escala do caráter, a cor na proporção.

**Como fazer.** Em HTML e CSS, em `direcao/caderno.html`, com o `app/identidade.css` do site e as fontes do site; exportadas por `node ferramentas/exportar-direcao.mjs` em PNG (2880 × 1800) e no caderno em PDF, em `material/direcao/`, fora do git. O desenho livre (uma colagem, um recorte, a peça-assinatura) pode passar pelo Penpot auto-hospedado (`../claude/ferramental.md`). Cada bloco leva um `data-ancora`, que o site repete (`../03-da-identidade-ao-codigo.md`).

**Objetivo.** O código segue uma imagem aprovada, e não um texto. Os estúdios desenham e validam antes de executar (a abeto, Site do Ano 2024: "grey mockups and sketches" e o desenho "directly in the browser": https://www.awwwards.com/igloo-inc-case-study.html [V]).

**As telas do celular** se desenham do mesmo jeito, no começo do passe do celular (`00-principios.md`, seção 5), e se aprovam por imagens.

### Passo 6.2 · O protótipo de movimento

**Regra.** O momento-assinatura e a transição entre cenas, em HTML com CSS ou script de verdade, gravados em vídeo pelo Playwright (`recordVideo`) e acompanhados dos quadros do estado com o movimento reduzido. A abeto faz "previs", animações simples, para o que as telas paradas não mostram (fonte acima) [V].

### Passo 6.3 · A medida da atratividade

**Regra.** Antes da aprovação, as telas-chave passam por cinco pessoas do público com a dor e pelo júri simulado:
1. **Os cinco segundos:** a capa por cinco segundos, e as perguntas "O que é? Para quem? O que você faria?" (Perfetti, https://articles.centercentre.com/five_second_test/) [V].
2. **As palavras:** cinco de uma lista de 20, sorteada, com os adjetivos da marca e os contrários (NN/g, https://www.nngroup.com/articles/microsoft-desirability-toolkit/) [V].
3. **A pergunta da dor:** "Se você procurasse [o serviço] e achasse este site, entraria em contato?", de 1 a 7.
4. **O júri simulado:** o crítico de fora pontua as telas pelos critérios do Awwwards (design 40%, usabilidade 30%, criatividade 20%, conteúdo 10%), ao lado das referências do nicho, e diz o que acrescentaria.

**Os limites:** quatro das cinco pessoas acertam o ofício e o público; na média, três das cinco palavras no conjunto desejado; a mediana da pergunta da dor em 6 ou mais; o júri simulado com média de 7,5 ou mais, sem critério abaixo de 7.

**A privacidade:** o teste é de percepção, sem dado de saúde nem nome completo; as telas com o rosto de alguém só com a autorização de imagem; nenhum serviço de terceiro sem a autorização do cliente (A CONFIRMAR com Matheus Azevedo Abreu).

**Objetivo.** O condutor quer sites "atrativos não apenas ao cliente, mas também para aqueles que possuem as dores de não ter um site especializado". Cinco pessoas não fazem estatística, mas pegam o erro grosso ("The best results come from testing no more than 5 users": https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/) [V].

### Passo 6.4 · O caderno e a aprovação

**Regra.** O caderno da direção, em PDF de páginas de 1440 × 900, traz: o negócio e o ponto de vista; o objetivo da marca; o público e a dor; a tarefa e o que a norma veda; o conceito e as rotas; o quadro de referências; os style tiles; as telas-chave; o sistema (a grade, a escala tipográfica, a cor, a imagem, o movimento e as peças-assinatura); o protótipo de movimento; a medida da atratividade; as perguntas ao condutor.

**Os critérios de aprovação** (todos sim):
1. o ponto de vista do cliente, e o conceito numa frase, saído dele;
2. a capa responde à dor: o que é, para quem e o que fazer;
3. cada tela, um desenho acabado, na grade e na escala;
4. o lado a lado com as referências do nicho, com o que se tirou de cada uma;
5. a escala fixa e o mesmo h1 em todas as telas, com a conferência da escala sem falha;
6. a composição que varia entre as cenas e uma sangria além da capa (`19-o-padrao-atlas.md`, seção 4);
7. a peça-assinatura que passa no teste do desconhecido;
8. o movimento prototipado, com o estado reduzido;
9. nada que a norma vede, o contraste de 4,5:1 medido nas telas e nenhuma fonte sem licença de web;
10. o júri simulado nos limites do passo 6.3;
11. o público nos limites do passo 6.3;
12. a aprovação escrita do condutor, com a data, no `identidade.md`.
~~~~

**M25 · linha 183 · alterar · limitador criativo (muda)**
- **Atual:** "`identidade.md` preenchido (modelo em `modelos/identidade.md`), aprovado por Matheus Castro Oliveira de Luna Garcia, com:"
- **Novo:** "O caderno da direção (passo 6.4) aprovado por Matheus Castro Oliveira de Luna Garcia, e o `identidade.md` preenchido (modelo em `modelos/identidade.md`) com o caminho do caderno e das telas, a data e o nome de quem aprovou, e:"

**M26 · linha 215 · alterar · limitador criativo (muda)**
- **Atual:** "  --text-display: clamp(3rem, 2rem + 6vw, 7.5rem); /* postura display: razão ≥ 5 sobre o corpo */"
- **Novo:** "  --text-h1: clamp(2.986rem, 1.7508rem + 5.0675vw, 6.3115rem); /* escala Editorial, 1,333 na mesa e 1,2 no celular, degrau 6: 101 px sobre 18 (5,6) */"
- **Motivo:** o exemplo passa a ensinar o papel e a escala modular (`05-tipografia.md`, seção 6.0).

**M27 · linhas 301 e 302 · alterar · limitador criativo (muda)**
- **Atual (301):** "- [ ] Plano de design: paleta em OKLCH com contraste anotado, tipos com papel e licença, leiaute em ASCII, forma, movimento, imagem, princípios."
- **Atual (302):** "- [ ] Painéis de estilo ([P][C]: dois ou três; [E]: um)."
- **Novo (301):** "- [ ] O ponto de vista, o objetivo da marca, o público e a dor; o conceito e as rotas; o quadro de referências de cada rota, com as frases."
- **Novo (302):** "- [ ] Os style tiles, um por rota ([E]: duas; [P][C]: três); as telas-chave da mesa e o sistema (a grade, a escala tipográfica, a cor, a imagem, o movimento, as peças-assinatura); o protótipo de movimento; a medida da atratividade; o caderno aprovado, com a data."

### 7.6 `esteira/05-tipografia.md`

**M28 · linha 63 · alterar · limitador criativo (muda) · decisão do condutor (revê a de 07.10.2026)**
- **Atual:** "   - **Uma terceira família, de dados, não entra:** a decisão do usuário de 07.10.2026 é "no máximo duas famílias" (`CLAUDE.md` do repositório do Atlas)."
- **Novo:** "   - **Uma terceira família entra só pela direção:** duas famílias por padrão (Butterick, acima); a terceira (a de dados, a de medida) só quando as telas-chave aprovadas a mostram com uma função própria, com o motivo e a licença no `identidade.md`. Revê a decisão de 07.10.2026 ("no máximo duas famílias"), pela diretriz de 08.11.2026: o que limita a criação muda."
- **Motivo:** a regra fechava uma escolha de direção. O critério continua: a terceira só entra com função e aprovação.

**M29 · linhas 151 e 152 · alterar e acrescentar · legal ou de privacidade (fica, e se reforça)**
- **Atual (151):** "   - **Pangram Pangram:** licença de web a partir de ~US$ 30 por família, segundo guia de terceiros (https://licenseorg.com/guide/fonts/pangram-pangram) [FU];"
- **Novo (151):** "   - **Pangram Pangram:** o teste grátis não serve a projeto comercial ("free to try for personal use as long as it is not used in a commercial project", https://pangrampangram.com/faq [V]); a licença de web é por domínio e "limited to a certain number of page views per month" (EULA, item 2.4, https://pangrampangram.com/pages/eula [V]); compra-se em nome do cliente;"
- **Atual (152):** "   - **Fontshare** (Indian Type Foundry): gratuita, inclusive para uso comercial (https://www.indiantypefoundry.com/news/introducing-fontshare) [FU]."
- **Novo (152):** "   - **Fontshare** (Indian Type Foundry): a ITF Free Font License permite o uso comercial e a hospedagem própria ("You may self-host the Font Software on your own servers", https://www.fontshare.com/licenses/itf-ffl [V]), mas proíbe repassar o arquivo a agência ou contratado ("Any third party wishing to use the Font Software must obtain their own copy directly from Fontshare"): a cópia se baixa em nome do cliente, e o registro diz isso (A CONFIRMAR com Matheus Azevedo Abreu)."
- **Acrescentar, depois da 152:** "   - **Adobe Fonts: não entra.** O uso na web passa pelo código da Adobe, sem hospedagem própria (o trecho da página da Adobe, que não abriu na conferência: "The Terms of Use don't allow you to self-host the web font files", https://helpx.adobe.com/fonts/using/webfont-licensing.html [NV]), o que fere o princípio 3 (`00-principios.md`)." e "   - **As fontes de um kit do Canva:** entram só com a licença de web da família conferida na fundição dela; o uso dentro do Canva não autoriza o site [NV: as páginas de licença do Canva não abriram em 08.11.2026]."
- **Motivo:** as licenças são legais e ficam; os dados [FU] viram [V] onde se verificou.

**M30 · linha 153 · nenhuma alteração · legal ou de privacidade (fica)**
- **Atual, que fica:** "3. **Google Fonts: nunca pelo endereço do Google** (`fonts.googleapis.com`). Baixe os arquivos e hospede-os junto ao site."
- **Motivo:** é a privacidade do visitante. A escolha de qualquer fonte do catálogo continua livre.

**M31 · antes da linha 312 (o começo da seção 6.1) · acrescentar a seção 6.0 · acréscimo**

~~~~markdown
### 6.0 · A escala fixa da direção (DECIDIDO em 08.11.2026)

**Regra** (pedido do condutor: "Fixe a escala de tipografia dentro dos projetos de acordo com a forma como o site é dirigido na arte, mas não deixe tudo de forma randomizada, crie critérios para que seja utilizado um mesmo padrão de tipografia"):
1. **A razão sai do caráter da direção** e se fixa no style tile da rota escolhida. Depois disso, ela não muda sem reabrir a direção com o condutor.

   | Caráter | Razão na mesa | Razão no celular | O h1 (corpo de 18 px na mesa e 16 px no celular) |
   |---|---|---|---|
   | Sereno, acolhedor | 1,25 (Major Third) | 1,2 | degrau 7: 86 px na mesa, 57 no celular (4,8 vezes o corpo) |
   | Editorial, literário | 1,333 (Perfect Fourth) | 1,2 | degrau 6: 101 e 48 px (5,6) |
   | Expressivo, de cartaz | 1,5 (Perfect Fifth) | 1,25 | degrau 4 na mesa e 5 no celular: 91 e 49 px (5,1) |
   | Monumental | 1,618 (Golden Ratio) | 1,333 | degrau 4: 123 e 51 px (6,9) |

   Os nomes das razões são os do Type Scale (https://www.typescale.com/) [V]. A escala modular é "a sequence of numbers that relate to one another in a meaningful way" (Tim Brown, https://alistapart.com/article/more-meaningful-typography/) [V].
2. **A escala é fluida, pelo método do Utopia** (https://utopia.fyi/) [V]: cada papel é um `clamp()` entre o valor do celular, a 390 px, e o da mesa, a 1440 px. Se o h1 do celular ficar abaixo de 40 px, ou um `clamp` passar de 2,5 vezes (seção 6.4), o papel sobe um degrau da escala do celular.
3. **Oito papéis, um tamanho cada:**

   | Papel | Token | Degrau |
   |---|---|---|
   | Display (opcional) | `--text-display` | Um acima do h1 |
   | h1 | `--text-h1` | O da tabela acima |
   | h2 | `--text-h2` | 4 no Sereno e no Editorial; 3 no Expressivo e no Monumental |
   | h3 | `--text-h3` | +2 |
   | Lide | `--text-lide` | +1 |
   | Corpo | `--text-corpo` | 0 |
   | Legenda e rótulo | `--text-legenda`, `--text-rotulo` | −1, com o piso de 13 px na mesa e 12 px no celular |

   O site usa de seis a oito tamanhos. Dois textos do mesmo papel se separam pelo peso, pela cor ou pelo estilo, nunca por um tamanho novo.
4. **O mesmo h1 em todas as páginas.** O h1 recebe o tamanho na folha global (`app/globals.css`), e nenhuma página põe classe de tamanho nele.
5. **O display** é o evento de cartaz da direção (a palavra, o nome ou o número que é o conceito), no máximo um por página, só onde a tela aprovada o mostra, com `data-papel="display"`. Nunca é dado operacional.
6. **O dado operacional tem teto:** o horário, o preço e o telefone nunca passam do h2. O h1 é o maior texto da primeira tela, salvo o display declarado.
7. **A entrelinha e o espaçamento entre letras,** por papel, nos tokens `--text-<papel>--line-height` e `--text-<papel>--letter-spacing`:

   | Papel | Entrelinha | Espaçamento |
   |---|---|---|
   | Display | 0,90 a 1,00 | −0,03 a −0,04 em |
   | h1 | 0,95 a 1,05 | −0,02 a −0,035 em |
   | h2 | 1,05 a 1,15 | −0,015 a −0,025 em |
   | h3 | 1,15 a 1,30 | −0,01 a −0,015 em |
   | Lide | 1,35 a 1,45 | −0,005 a 0 |
   | Corpo | 1,50 a 1,65 | 0, ou a métrica da fonte |
   | Legenda | 1,40 a 1,50 | 0 a +0,01 em |
   | Rótulo | 1,20 a 1,40 | +0,04 a +0,08 em, só em caixa-alta curta |

   A direção afina esses valores no espécime da fonte e os fixa. Todo texto aguenta o teste do WCAG 1.4.12 (`16-acessibilidade.md`, seção 3).
8. **Nenhum tamanho fora da escala.** `node ferramentas/conferir-escala.mjs` coleta o `font-size` computado de todo texto visível, a 1440 e a 390 px, compara com os tokens e reprova: o tamanho fora da escala, o h1 que muda entre as páginas e o texto maior que o h1 sem `data-papel="display"`. Roda sobre as telas-chave, antes da aprovação, e na porta de cada passe.

**Objetivo.** No site de Andreia Meireles, o h1 ia de 71 a 140 px entre as páginas, o maior texto do Início (o horário) tinha 252 px, e havia 35 combinações de tamanho sem razão fixa (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`, seção 2.3; medido de novo em `../estudos/2026-11-08-direcao-de-arte-e-tipografia.md`, seção 4.1).

**Como conferir.** A conferência da escala sem falha; a escala, a razão e o caráter escritos no `identidade.md` e mostrados na página de tipografia do caderno.
~~~~

**M32 · linha 314 · alterar · limitador criativo (muda)**
- **Atual:** "Os números são ponto de partida, não lei (Tim Brown, https://alistapart.com/article/more-meaningful-typography/) [V]."
- **Novo:** "A razão e o corpo são escolhidos na direção (seção 6.0) e, depois de aprovados, são lei do projeto: nenhum tamanho fora deles (Tim Brown, https://alistapart.com/article/more-meaningful-typography/) [V]."

**M33 · linha 318 · alterar · limitador criativo (muda)**
- **Atual:** "**Exemplo: os sete degraus do Atlas** (`web/app/globals.css`):"
- **Novo:** "**O registro: os sete degraus do site do Atlas** (`web/app/globals.css`). Eles não são modelo: os saltos vão de 1,17 a 1,71, sem razão fixa. O modelo dos sites de marca é a seção 6.0."

**M34 · linha 332 · alterar · limitador criativo (muda)**
- **Atual:** "**Como fazer no Tailwind 4.** Cada degrau é um token `--text-<nome>` com `--text-<nome>--line-height` no `@theme`. **Nenhum tamanho fora da escala** nas páginas do site: nada de `text-[19px]` em componente."
- **Novo:** "**Como fazer no Tailwind 4.** Cada papel é um token `--text-<papel>` no `@theme`, com `--text-<papel>--line-height` e `--text-<papel>--letter-spacing`. **Nenhum tamanho fora da escala** nas páginas do site, nem em colchete (`text-[19px]`, `text-[clamp(...)]`), nem em CSS escrito à mão: a conferência da escala reprova (seção 6.0, item 8)."

**M35 · linha 334 · retirar e substituir · limitador criativo (sai)**
- **Atual:** "**Exceção.** Os sites de marca têm a escala da sua identidade. Os sites de exemplo usam tamanhos em colchete (`text-[clamp(60px,8.6vw,140px)]`) porque cada um tem a sua escala, mas a escala precisa existir, escrita no `identidade.md`."
- **Novo:** "**Sem exceção.** Cada site, de marca ou de exemplo, tem a escala da sua direção, nos tokens dos papéis. O tamanho em colchete não entra, porque é a escala que não está escrita: em 03.10.2026, a nutrição de exemplo tinha 41 tamanhos distintos em 70 ocorrências."

**M36 · linha 375 · alterar · limitador criativo (muda)**
- **Atual:** "- **Escala achatada também denuncia.** Degraus vizinhos a menos de 1,25× um do outro deixam a hierarquia plana (Impeccable, `flat-type-hierarchy`) [FU]."
- **Novo:** "- **Escala achatada também denuncia.** Entre os papéis de título vizinhos (h1 e h2; h2 e h3), o salto é de pelo menos 1,25× na mesa e de 1,2× no celular (Impeccable, `flat-type-hierarchy`) [FU]. O lide, a legenda e o rótulo se separam do corpo também pelo peso, pela cor ou pelo estilo."
- **Motivo:** com a razão de 1,2 no celular, a regra antiga reprovaria a escala modular inteira.

**M37 · linhas 379 a 381 · nenhuma alteração · legal ou de privacidade (fica)**
- **Atual, que fica:** "**Regra.** Em todo `clamp()`, o máximo é **no máximo 2,5 vezes o mínimo**."
- **Motivo:** é o zoom de texto do WCAG 1.4.4, exigido em lei (`00-principios.md`, seção 6). Todas as escalas da seção 6.0 o cumprem.

**M38 · linhas 474 e 475 · alterar · limitador criativo (muda)**
- **Atual (474):** "8. A escala está escrita; nenhum tamanho fora dela; o `cn`, se houver, conhece a escala."
- **Novo (474):** "8. A escala do caráter está escrita e mostrada no caderno; a conferência da escala sem falha, a 1440 e a 390 px; o mesmo h1 em todas as páginas; o `cn`, se houver, conhece os papéis."
- **Atual (475):** "9. A postura está declarada (razão ≥ 5 ou ≤ 2) ou o motivo do meio está escrito; o título de exibição é curto."
- **Novo (475):** "9. A postura está declarada: a exibição plena (h1 ≥ 5 vezes o corpo, na mesa) ou a serena (≥ 4); a contenção (≤ 2) só nas páginas de leitura (seção 6.3); o título de exibição é curto."
- **Motivo:** o item 9 contradizia a seção 6.3 (linha 356: abaixo de 4 na capa "Não se usa").

### 7.7 `esteira/07-composicao.md`

**M39 · linha 5 · alterar · limitador criativo (muda)**
- **Atual:** "> **Quando ler.** Depois da identidade (`04-direcao-de-arte.md`) e da escala (`05-tipografia.md`), antes de montar as seções. De novo, na revisão."
- **Novo:** "> **Quando ler.** Na direção de arte, antes das telas-chave (`04-direcao-de-arte.md`, passo 6.1): a composição é parte da direção, desenhada e aprovada com ela. De novo, na construção e na revisão."

**M40 · linha 38 · alterar · limitador criativo (muda) · decidir com a frente de composição**
- **Atual:** "- **Coluna de leitura limitada.** No Atlas, `--container-pagina: 70rem` (1.120 px) e o envelope `mx-auto w-full max-w-pagina px-6 md:px-10`."
- **Novo:** "- **A grade da direção e a coluna de leitura.** A página tem a grade de 12 colunas da direção, de borda a borda, com as linhas de sangria nomeadas (`grid-template-columns: [sangria-inicio] minmax(var(--margem), 1fr) [conteudo-inicio] repeat(12, minmax(0, var(--coluna))) [conteudo-fim] minmax(var(--margem), 1fr) [sangria-fim]`): a foto e o campo de cor atravessam até a sangria, e o texto fica nas colunas. A coluna de leitura limitada (no Atlas, `--container-pagina: 70rem`) é uma das composições possíveis, e não a caixa de toda cena."
- **Motivo:** a caixa centrada em toda cena é o molde que o diagnóstico mediu (fator 4).

**M41 · linha 86 · alterar · limitador criativo (muda)**
- **Atual:** "- **no máximo três tamanhos de tipo**."
- **Novo:** "- **os tamanhos só da escala** (`05-tipografia.md`, seção 6.0), com um papel dominante: o h1 ou o display na abertura, o h2 na cena."
- **Motivo:** a escala fixa já impõe a ordem. O teto de três tamanhos proibia a tela editorial com o título, o lide, o corpo e a legenda.

**M42 · linha 151 · alterar · limitador criativo (muda)**
- **Atual:** "**Regra.** A ordem das seções responde, nesta sequência, ao que o visitante quer saber: **o quê → onde → quando → quanto → contato**. Celular com **no máximo 16 telas** de altura."
- **Novo:** "**Regra.** A página responde ao que o visitante quer saber (**o quê, onde, quando, quanto e contato**), e a primeira tela responde ao o quê, ao onde e à ação. A ordem das cenas é decisão da direção, desenhada nas telas-chave. Celular com **no máximo 16 telas** de altura."
- **Motivo:** a ordem prescrita foi a primeira causa de construção do diagnóstico de 09.10.2026 (`19-o-padrao-atlas.md`, linha 85). As perguntas continuam obrigatórias.

**M43 · linha 233 · alterar · limitador criativo (muda)**
- **Atual:** "1. Estrutura e navegação convencionais; a diferença está na camada da marca."
- **Novo:** "1. A navegação convencional; a composição, a grade e a escala, das telas-chave aprovadas."

### 7.8 `01-roteiro-da-sessao.md`

**M44 · linhas 78 a 82 · alterar · limitador criativo (muda)**
- **Atual:** "- **Entra:**" / "  - o `briefing.md`: adjetivos, referências, fotos, logotipo;" / "  - a direção de arte do nicho;" / "  - `producao/esteira/04` a `09` e `11`;" / "  - `03-da-identidade-ao-codigo.md`."
- **Novo:** "- **Entra:**" / "  - o `briefing.md`: o ponto de vista, o objetivo da marca, o público e a dor, os adjetivos, as referências, as fotos (os originais) e o logotipo;" / "  - a lista de vedações da etapa 3;" / "  - as três a cinco referências premiadas do nicho e a direção de arte do nicho, como referência;" / "  - `producao/esteira/04` a `09` e `11`;" / "  - `producao/estudos/2026-11-08-direcao-de-arte-e-tipografia.md`."

**M45 · linha 84 · alterar · limitador criativo (muda)**
- **Atual:** "(cada cena com a composição em esboço, o valor do fundo, o evento tipográfico, a imagem e o efeito: `producao/esteira/19-o-padrao-atlas.md`, seção 4)"
- **Novo:** "(cada cena desenhada como tela-chave, com o valor do fundo, o evento tipográfico, a imagem e o efeito: `producao/esteira/19-o-padrao-atlas.md`, seção 4; `producao/esteira/04-direcao-de-arte.md`, passo 6.1)"

**M46 · linhas 86 a 89 · alterar (mover) · limitador criativo (muda)**
- **Atual:** "  3. **A tradução em código** (`03-da-identidade-ao-codigo.md`):" e as três linhas seguintes (os tokens, as fontes, o ícone).
- **Novo:** "  3. **O caderno da direção** (`producao/esteira/04-direcao-de-arte.md`, passos 1 a 6.4): a imersão, a estratégia, o conceito e as rotas, os quadros de referências, os style tiles, as telas-chave da mesa em `direcao/caderno.html` (com o `app/identidade.css`, que já recebe a escala, a cor e a grade da rota escolhida), o protótipo de movimento e a medida da atratividade; e `node ferramentas/exportar-direcao.mjs`, que grava os PNG e o PDF em `material/direcao/`. A tradução para os componentes (`03-da-identidade-ao-codigo.md`) só vem depois da aprovação."
- **Motivo:** o código antes da aprovação levava a aprovar a base repintada.

**M47 · linhas 90 a 92 · alterar · limitador criativo (muda)**
- **Atual (90):** "  4. **[P][C]** Os **painéis de estilo**, dois ou três, cada um com tipo, cor, textura e um botão, sem página (`producao/esteira/04-direcao-de-arte.md`), e o **teste de unicidade** contra os clientes do mesmo nicho e três concorrentes locais (`identidade.md`, seções 5 e 7)."
- **Novo (90):** "  4. **[todos]** O **teste do prompt parecido** e o **de unicidade**, sobre as telas-chave, contra os clientes do mesmo nicho e, no [P] e no [C], contra três concorrentes locais (`identidade.md`, seções 5 e 7)."
- **Atual (91):** "  5. **As capturas a 1440 px** da página inicial com a identidade nova (`node ferramentas/fotografar.mjs`), para aprovar. As de 390 px são do passe do celular, na etapa 6 (`producao/esteira/00-principios.md`, seção 5)."
- **Novo (91):** "  5. **A apresentação ao condutor:** o caderno em PDF e os PNG das telas-chave a dpr 2, com a conferência da escala sobre as telas (`node ferramentas/conferir-escala.mjs --base=file://$PWD/direcao --pagina=/caderno.html`). As telas do celular vêm no começo do passe dele, na etapa 6 (`producao/esteira/00-principios.md`, seção 5)."
- **Atual (92):** "**O design inicial no Figma** (obrigatório desde 03.11.2026;" e "leve a ele os painéis de estilo e a página inicial com a identidade nova, a 1440 px, como telas."
- **Novo (92):** "  6. **O espelho no Figma, opcional** (`producao/claude/ferramental.md`, seção 2): se o condutor quiser comentar no Figma, leve a ele as telas-chave aprovadas, pelo `generate_figma_design`, num arquivo do cliente, dentro do limite do plano Starter (3 arquivos de design; 20 chamadas de leitura do MCP por mês). O Figma recebe o desenho aprovado, e nunca a página da base repintada."
- **Motivo:** aprovava-se a pele sobre o andaime, e o Figma recebia telas codificadas. Agora se aprovam desenhos, e o Figma é opcional.
- **Observação:** com a mudança, a conferência da escala precisa aceitar um `file://` como base. No esboço testado, `BASE + caminho` já forma o endereço do arquivo.

**M48 · linhas 93 e 94 · alterar · limitador criativo (muda)**
- **Atual (93):** "o `identidade.md` aprovado, com data e nome de quem aprovou."
- **Novo (93):** "o caderno da direção aprovado pelos doze critérios (`producao/esteira/04-direcao-de-arte.md`, passo 6.4), com a data e o nome no `identidade.md`."
- **Atual (94):** "- **Pare e pergunte:** sempre, para a aprovação. Nenhum componente novo antes dela."
- **Novo (94):** "- **Pare e pergunte:** na escolha da rota (sobre os style tiles) e na aprovação do caderno. Nenhuma linha de código do site antes dela."

**M49 · linhas 117, 118 e 123 · alterar · limitador criativo (muda)**
- **Atual (117):** "  1. **As páginas** do roteiro, no nível de site premiado (`producao/esteira/19-o-padrao-atlas.md`, seção 4.2) e, se o nicho admitir, com o código como tema (seção 4.3):"
- **Atual (118):** "     - adaptar as de fábrica;"
- **Novo (117 e 118):** "  1. **As páginas, a partir das telas-chave aprovadas** (`material/direcao/`), com os mesmos `data-ancora` e o mesmo `app/identidade.css`; as cenas que não têm tela própria seguem o sistema do caderno:" / "     - das páginas de fábrica, só as funções (`04-construcao.md`, seção 2b);"
- **Atual (123):** "  4. **As fotos:** por `preparar-fotos`, com o `alt` em `conteudo/`; sem foto, os substitutos (`producao/esteira/08-imagem-e-fotografia.md`)."
- **Novo (123):** "  4. **As fotos, já escolhidas e recortadas na direção** (etapa 4), preparadas por `preparar-fotos` nas medidas das telas-chave, com o `alt` em `conteudo/`."
- **Motivo:** as fotos entram antes do leiaute (diagnóstico, fator 2). A regra de resolução é da frente de imagem.

**M50 · linha 127 · alterar · limitador criativo (muda)**
- **Atual:** "**A porta da mesa:** as capturas a 1440 px aprovadas (`node ferramentas/fotografar.mjs --movimento`) e levadas ao arquivo do Figma do cliente, ao lado das da etapa 4,"
- **Novo:** "**A porta da mesa:** as capturas a 1440 px, a dpr 2, ao lado das telas-chave aprovadas e sobre elas, a 50%; a conferência de fidelidade às telas (`data-ancora`) e a da escala sem falha; o desvio, decidido pelo condutor;"

**M51 · linhas 227 e 228 · alterar · limitador criativo (muda) · A DECIDIR com M07**
- **Atual:** "| H+1 a H+3 | 3 e 4 (proposta) | As normas e o `identidade.md` proposto |" / "| H+3 a H+4 | 4 (aprovação) | A identidade aprovada |"
- **Novo:** "| D0 a D+2/3/5 | 3 e 4 | As normas; o caderno da direção, com as telas-chave, aprovado |", e o relógio das 24 horas passa a contar dele, como em `producao/esteira/01-processo.md`, seção 3.

### 7.9 `03-da-identidade-ao-codigo.md`

**M52 · linha 5 · alterar · limitador criativo (muda)**
- **Atual:** "> **Quando ler.** Na etapa 4, depois de o `identidade.md` estar escrito, e antes de qualquer componente novo."
- **Novo:** "> **Quando ler.** Na etapa 4, para montar o `app/identidade.css` que as telas-chave usam; e depois da aprovação do caderno, para levar as telas aos componentes."

**M53 · linhas 13, 20 a 23 e 25 · alterar · limitador criativo (muda)**
- **Atual (13):** "1. **O `identidade.md`, inteiro, antes do código:** briefing visual, adjetivos com consequência, cinco referências, plano de design, gesto, o teste do prompt parecido (`producao/esteira/04-direcao-de-arte.md`; `producao/esteira/11-anti-ia.md`, passo 3)."
- **Novo (13):** "1. **O caderno da direção aprovado, antes do código do site:** as telas-chave e o sistema (`producao/esteira/04-direcao-de-arte.md`, passos 1 a 6.4). O `app/identidade.css` nasce na direção, porque as telas o usam, e vem pronto daqui."
- **Atual (20 a 23):** "8. **A conferência visual:**" / "   - `npm run build`, e `npm run estatico` noutro terminal;" / "   - as capturas da página inicial a 1440 px (...)" / "   - a aprovação."
- **Novo (20 a 23):** "8. **A conferência de fidelidade:** cada página construída, a 1440 × 900 e a dpr 2, ao lado da tela-chave aprovada e sobre ela; as âncoras (`data-ancora`) na mesma caixa, com a tolerância de 8 px ou de 2% da tela, e com a mesma família e o mesmo tamanho; a conferência da escala sem falha. O que divergir vai ao condutor."
- **Atual (25):** "A base de fábrica serve de bancada para os tokens: a identidade nova se vê nas páginas de exemplo antes de o conteúdo mudar."
- **Novo (25):** "A bancada dos tokens é o caderno da direção, e não a base de fábrica: a página da base repintada não se mostra a ninguém como direção."

**M54 · linhas 69 a 75 · alterar · limitador criativo (muda)**
- **Atual (69):** "**Sete degraus**, de nomes fixos: `text-rotulo`, `text-nota`, `text-corpo`, `text-destaque`, `text-numero`, `text-titulo` e `text-display`. Os tamanhos vêm de `producao/esteira/05-tipografia.md`, seção 6."
- **Novo (69):** "**Os oito papéis**, de nomes fixos: `text-rotulo`, `text-legenda`, `text-corpo`, `text-lide`, `text-h3`, `text-h2`, `text-h1` e `text-display` (opcional). Os valores saem da escala do caráter, aprovada no caderno (`producao/esteira/05-tipografia.md`, seção 6.0). Na passagem da base, os nomes antigos correspondem assim: `nota` → `legenda`; `destaque` → `lide`; `numero` → `h3`; `titulo` → `h2`; `display` → `h1`, e o `h1` deixa de levar classe de tamanho."
- **Atual (72 e 73):** "  - **Exibição:** título grande, o display acima de 5 vezes o corpo na mesa. A base de fábrica dá 6,1, medido pela régua (`razaoDoTitulo`)." / "  - **Contenção:** marcas sóbrias, como advocacia e psicologia; o display mais perto de 3 vezes o corpo. Escolha pelo adjetivo do `identidade.md`."
- **Novo (72 e 73):** "  - **A exibição plena:** o h1 com 5 vezes o corpo ou mais, na mesa." / "  - **A exibição serena:** o h1 com 4 vezes ou mais (as marcas de escuta e de saúde). A contenção (2 ou menos) só nas páginas de leitura (`producao/esteira/05-tipografia.md`, seção 6.3)."
- **Atual (74):** "- **As faixas fluidas** (`clamp`): a ponta menor vale a 320 px, e a maior, a ~1440 px. Confira o título mais longo do site a 320 px, sem quebrar palavra."
- **Novo (74):** "- **As faixas fluidas** (`clamp`): o valor do celular a 390 px e o da mesa a 1440 px, pela conta do Utopia (`producao/esteira/05-tipografia.md`, seção 6.0); abaixo de 390 px vale o mínimo. Confira o título mais longo do site a 320 px, sem quebrar palavra."
- **Motivo:** a linha 73 contradizia a seção 6.3 da tipografia, e os nomes não diziam o papel.

### 7.10 `04-construcao.md`

**M55 · linha 9 · alterar · limitador criativo (muda)**
- **Atual:** "> **Quando ler.** Na etapa 6, com o `identidade.md` aprovado e o `conteudo/` escrito."
- **Novo:** "> **Quando ler.** Na etapa 6, com o caderno da direção aprovado (as telas-chave em `material/direcao/`), o `app/identidade.css` dele e o `conteudo/` escrito."

**M56 · linhas 53 a 57 (a receita de página) · alterar · limitador criativo (muda)**
- **Atual (linhas 53, 54 e 57):**

```tsx
         <section className="envelope mx-auto max-w-pagina pt-14 pb-10 md:pt-20">
           <h1 className="max-w-[18ch] text-display font-semibold">{pagina.titulo}</h1>
         <section className="envelope mx-auto max-w-pagina py-12">…</section>
```
- **Novo (53 a 57):**

~~~~tsx
         {/* A composição é a da tela-chave aprovada (material/direcao/equipe@2x.png); as âncoras são as dela. */}
         <section data-ancora="equipe-abertura" className="grade">
           <h1 data-ancora="equipe-titulo" className="col-[conteudo-inicio/span_8] max-w-[18ch]">{pagina.titulo}</h1>
           <p data-ancora="equipe-lide" className="col-[conteudo-inicio/span_6] mt-6 max-w-[52ch] text-lide text-muted-foreground">{equipePagina.lide}</p>
         </section>
         <section data-ancora="equipe-cena-2" className="grade">…</section>
~~~~

- **Acrescentar, nas regras da página:** "   - a composição de cada seção vem da tela-chave aprovada: a caixa centrada (`envelope mx-auto max-w-pagina`) é uma das composições, nunca a de toda seção;" e "   - o `h1` não leva classe de tamanho: o tamanho vem da folha global."
- **Motivo:** a receita ensinava a mesma caixa centrada em toda seção. O utilitário `grade` é o da mudança M60.

**M57 · linha 82 · alterar · limitador criativo (muda)**
- **Atual:** "A composição sai do roteiro de cenas do `identidade.md` (`producao/esteira/19-o-padrao-atlas.md`, seções 4 e 8.1)."
- **Novo:** "A composição sai das telas-chave aprovadas (`material/direcao/`; `producao/esteira/04-direcao-de-arte.md`, passo 6.1), com as mesmas âncoras, e se confere pela fidelidade (`03-da-identidade-ao-codigo.md`, seção 1, item 8)."

### 7.11 A base (`base/`)

**M58 · `base/app/page.tsx`, linhas 4 a 8 · alterar · limitador criativo (muda)**
- **Atual:**

```
// ANDAIME (09.10.2026): desta página ficam as funções (o WhatsApp, o horário, o endereço, o mapa, os dados
// estruturados), nunca a composição: a ordem das seções, a capa em duas colunas com o cartão à direita, o fundo claro
// único, a grade "o que não se faz aqui". A composição sai do roteiro de cenas e do mundo da marca do identidade.md
// (producao/esteira/19-o-padrao-atlas.md, seções 3, 4 e 8.1). Repintar este esqueleto foi o que tirou da faixa premium
// os sites de exemplo de odontologia e de restaurante.
```

- **Novo:**

```
// ANDAIME — NÃO VAI AO AR (08.11.2026). Esta página mostra as funções da base (o WhatsApp, o horário, o endereço, o
// mapa, os dados estruturados) e nenhuma composição: ela não é ponto de partida de leiaute nem bancada de tokens. O
// Início de um site se escreve do zero, a partir das telas-chave aprovadas no caderno da direção (material/direcao/;
// producao/esteira/04-direcao-de-arte.md, passos 6.1 a 6.4), com os mesmos data-ancora. O `npm run pronto` reprova
// o site de cliente cujo app/page.tsx ainda tem esta marca. Repintar este esqueleto foi o que tirou da faixa premium
// os sites de exemplo de odontologia e de restaurante (09.10.2026) e deixou liso o de Andreia Meireles (08.11.2026).
```

- **Acrescentar, em `base/ferramentas/conferir-pronto.mjs`:** a falha "o Início ainda é o andaime da base" quando `app/page.tsx` contém `ANDAIME — NÃO VAI AO AR` num site que não é de exemplo.
- **Motivo:** a marca de andaime existia, mas nada impedia o reuso, e as linhas 31, 65 e 84 repetem `envelope mx-auto ... max-w-pagina`, a caixa que virou o leiaute de toda cena.

**M59 · `base/app/identidade.css`, linhas 12 a 27 · alterar · limitador criativo (muda)**
- **Atual:** o bloco de "/* A escala, com a entrelinha de cada degrau. Postura de exibição: o display passa de" até "  --text-display--line-height: 1;" (os sete degraus, de `--text-rotulo: 0.8125rem;` a `--text-display: clamp(2.5rem, 1.5rem + 5vw, 5.75rem);`).
- **Novo:**

```css
  /* A escala do caráter (producao/esteira/05-tipografia.md, seção 6.0): Editorial, 1,333 na mesa (corpo de 18 px) e
     1,2 no celular (corpo de 16 px), fluida entre 390 e 1440 px pela conta do Utopia. Um tamanho por papel; o h1, o
     mesmo em todas as páginas (app/globals.css). De fábrica: o banho e tosa de exemplo, em exibição plena (5,6). */
  --text-rotulo: clamp(0.8333rem, 0.8294rem + 0.0162vw, 0.844rem); /* degrau −1: 13,3 → 13,5 px */
  --text-rotulo--line-height: 1.3;
  --text-rotulo--letter-spacing: 0.06em; /* só em caixa-alta curta */
  --text-legenda: clamp(0.8333rem, 0.8294rem + 0.0162vw, 0.844rem); /* o mesmo degrau do rótulo */
  --text-legenda--line-height: 1.45;
  --text-corpo: clamp(1rem, 0.9536rem + 0.1905vw, 1.125rem); /* degrau 0: 16 → 18 px */
  --text-corpo--line-height: 1.6;
  --text-lide: clamp(1.2rem, 1.0887rem + 0.4566vw, 1.4996rem); /* degrau 1: 19,2 → 24 px */
  --text-lide--line-height: 1.4;
  --text-h3: clamp(1.44rem, 1.2324rem + 0.8518vw, 1.999rem); /* degrau 2: 23 → 32 px */
  --text-h3--line-height: 1.2;
  --text-h3--letter-spacing: -0.01em;
  --text-h2: clamp(2.0736rem, 1.5245rem + 2.2528vw, 3.552rem); /* degrau 4: 33,2 → 56,8 px */
  --text-h2--line-height: 1.08;
  --text-h2--letter-spacing: -0.02em;
  --text-h1: clamp(2.986rem, 1.7508rem + 5.0675vw, 6.3115rem); /* degrau 6: 47,8 → 101 px (5,6 vezes o corpo) */
  --text-h1--line-height: 1;
  --text-h1--letter-spacing: -0.03em;
  --text-display: clamp(3.5832rem, 1.7892rem + 7.3601vw, 8.4132rem); /* degrau 7: 57,3 → 134,6 px; só com data-papel="display" */
  --text-display--line-height: 0.95;
  --text-display--letter-spacing: -0.035em;
```

- **Na integração:** trocar nas páginas e nos componentes da base os nomes antigos, que hoje somam 7 usos de `text-rotulo`, 15 de `text-nota`, 4 de `text-corpo`, 12 de `text-destaque`, 4 de `text-numero`, 13 de `text-titulo` e 8 de `text-display` [F, contados em `base/app`, `base/components`, `base/lib` e `base/conteudo`]. Depois, rodar o build, a régua e a conferência da escala. A legenda passa de 15 para 13,3 a 13,5 px: confira a leitura das notas.
- **Motivo:** a base ensinava a escala solta (os saltos de 1,13 a 1,77). O texto novo é a escala Editorial calculada na seção 4.2 do estudo, com o `clamp` do h1 medido no Chrome (100,98 px a 1440 px).

**M60 · `base/app/globals.css`, linhas 42 a 47 · alterar e acrescentar · acréscimo**
- **Atual:** "  h1," / "  h2," / "  h3 {" / "    font-family: var(--font-display);" / "    text-wrap: balance;" / "  }"
- **Novo:**

```css
  h1,
  h2,
  h3 {
    font-family: var(--font-display);
    text-wrap: balance;
  }
  /* O mesmo h1 em todas as páginas, o mesmo h2 e o mesmo h3 (producao/esteira/05-tipografia.md, seção 6.0):
     o tamanho vem do papel, e nenhuma página põe classe de tamanho num título. */
  h1 { font-size: var(--text-h1); line-height: var(--text-h1--line-height); letter-spacing: var(--text-h1--letter-spacing); }
  h2 { font-size: var(--text-h2); line-height: var(--text-h2--line-height); letter-spacing: var(--text-h2--letter-spacing); }
  h3 { font-size: var(--text-h3); line-height: var(--text-h3--line-height); letter-spacing: var(--text-h3--letter-spacing); }
```

- **Acrescentar, depois do `@utility envelope`:**

```css
/* A grade da direção (producao/esteira/07-composicao.md, seção 2): 12 colunas, com as linhas de sangria nomeadas, para
   a foto e o campo de cor atravessarem até a borda e o texto ficar nas colunas. No celular, 4 colunas. */
@utility grade {
  display: grid;
  column-gap: --spacing(4);
  grid-template-columns:
    [sangria-inicio] minmax(max(--spacing(6), env(safe-area-inset-left)), 1fr)
    [conteudo-inicio] repeat(4, minmax(0, 1fr))
    [conteudo-fim] minmax(max(--spacing(6), env(safe-area-inset-right)), 1fr) [sangria-fim];
  @media (width >= 64rem) {
    column-gap: --spacing(6);
    grid-template-columns:
      [sangria-inicio] minmax(--spacing(10), 1fr)
      [conteudo-inicio] repeat(12, minmax(0, 5.5rem))
      [conteudo-fim] minmax(--spacing(10), 1fr) [sangria-fim];
  }
}
```

- **Motivo:** o h1 único passa a ser garantido pela folha, e não pela memória. A grade com sangria é a peça editorial que a base não tinha (diagnóstico, fator 4). **Não testado:** o utilitário `grade` no Tailwind 4.3.3. É preciso compilá-lo na integração.

### 7.12 `esteira/11-anti-ia.md`, `12-inspiracao-e-referencias.md` e `19-o-padrao-atlas.md`

**M61 · `11-anti-ia.md`, linhas 113 e 559 · alterar · limitador criativo (muda)**
- **Atual (113):** "| **O que se julga** | O `identidade.md`: briefing visual, paleta, tipos, leiaute em ASCII, forma, movimento, imagem, princípios | O site construído, por capturas |"
- **Novo (113):** "| **O que se julga** | O caderno da direção: o conceito, as referências, os style tiles e as telas-chave, por imagens a dpr 2 | O site construído, por capturas, ao lado das telas aprovadas |"
- **Atual (559):** "2. **Plano antes do código:** a paleta, os tipos, o leiaute em ASCII e os princípios no `identidade.md`. A skill da Anthropic trabalha em dois passes pela mesma razão."
- **Novo (559):** "2. **A direção desenhada antes do código:** as telas-chave e o sistema, aprovados no caderno (`04-direcao-de-arte.md`, passos 6.1 a 6.4). A skill da Anthropic trabalha em dois passes pela mesma razão."
- **Motivo:** a regra 6 do próprio documento manda avaliar "a tela, não a intenção" (`11-anti-ia.md`, linha 102) [F], e a avaliação do plano julgava texto.

**M62 · `12-inspiracao-e-referencias.md`, linha 19 · alterar · limitador criativo (muda)**
- **Atual:** "**Regra.** As referências premiadas **calibram o ofício** — o nível de acabamento, de escala, de fotografia, de movimento —, **nunca a direção**. A direção sai do assunto do cliente: o briefing visual e as referências do mundo físico dele (`04-direcao-de-arte.md`, passos 1 a 3)."
- **Novo:** "**Regra** (desde 08.11.2026, pela diretriz do condutor). As referências premiadas e o repertório de inspiração **são fonte da direção**, com o mundo físico do cliente: dão a ambição, a escala, a composição, a fotografia e o movimento, e cada uma entra no quadro de referências com o que se tira dela (`04-direcao-de-arte.md`, passo 3.2). O que se toma é o princípio, e não a página: nenhuma tela copia a composição inteira de outro site. A Apple não é referência dos sites de marca."
- **Motivo:** é a diretriz do condutor. O risco de fixação continua tratado (seção 1 do mesmo documento e M18).

**M63 · `12-inspiracao-e-referencias.md`, linha 26 · alterar · limitador criativo (muda)**
- **Atual:** "**Como conferir.** No `identidade.md`, as referências do mundo físico vêm antes das de site; cada referência de site traz o que se aproveita dela, numa frase."
- **Novo:** "**Como conferir.** No caderno da direção, o quadro de cada rota tem de 12 a 20 referências de pelo menos três fontes (o premiado do nicho, o de fora dele e o mundo físico), cada uma com o que se aproveita dela, numa frase."

**M64 · `12-inspiracao-e-referencias.md`, linha 37 · alterar · limitador criativo (muda)**
- **Atual:** "| **Galerias de curadoria** (Godly, Siteinspire, Land-book, httpster) | Ver muito, depressa | Só para calibrar o ofício, nunca como fonte da direção: o "efeito moodboard" (seção 1) [FU] | — |"
- **Novo:** "| **Galerias de curadoria e repertório** (Behance, Dribbble, SiteInspire, Land-book, Godly, Lapa Ninja, Collect UI, Lookup.design, httpster) | O quadro de referências de cada rota | Escolher pelo princípio que a imagem ensina, anotado numa frase; misturar com o premiado do nicho e o mundo físico, para não fixar numa só fonte | — |"

**M65 · `19-o-padrao-atlas.md`, linha 149 · alterar · limitador criativo (muda)**
- **Atual:** "o esboço em ASCII (na mesa e no celular)"
- **Novo:** "a tela-chave desenhada (a da mesa na direção; a do celular no começo do passe do celular: `04-direcao-de-arte.md`, passo 6.1)"

**M66 · `19-o-padrao-atlas.md`, linha 185 · alterar · limitador criativo (muda)**
- **Atual:** "Eles calibram o ofício, nunca a direção (`12-inspiracao-e-referencias.md`): a identidade continua saindo do assunto do cliente."
- **Novo:** "Eles são fonte da direção, com o assunto do cliente (`12-inspiracao-e-referencias.md`, seção 1; `04-direcao-de-arte.md`, passo 3.2): a direção toma deles o princípio, e não a página."

**M67 · `19-o-padrao-atlas.md`, linha 457 · alterar · limitador criativo (muda) · decidir com a frente dos críticos**
- **Atual:** "- este documento, `11-anti-ia.md` (seções 5 e 6) e o `identidade.md`;"
- **Novo:** "- este documento, `11-anti-ia.md` (seções 5 e 6), o `identidade.md` e **as telas-chave aprovadas, como referência fixa** (`material/direcao/`): o crítico mede a distância até elas, e não segue o apontamento da rodada anterior;"
- **Motivo:** no diagnóstico, críticos sucessivos pediram coisas opostas, e "Sem uma direção de arte firme, o site seguiu o último crítico" (`estudos/2026-11-08-por-que-o-site-saiu-simples.md`, linha 298) [F].

### 7.13 `esteira/modelos/identidade.md`

**M68 · linhas 10 e 11 · alterar · limitador criativo (muda)**
- **Atual (10):** "- **Aprovada em:** [dia.mês.ano], por [nome completo] (a identidade e a mesa)"
- **Novo (10):** "- **O caderno da direção aprovado em:** [dia.mês.ano], por [nome completo] (o PDF em `material/direcao/caderno.pdf`; as telas da mesa em `material/direcao/*@2x.png`; o HTML em `direcao/`)"
- **Atual (11):** "- **Arquivo do Figma:** [endereço] (o design inicial, a mesa e o celular; `producao/01-roteiro-da-sessao.md`, etapa 4)"
- **Novo (11):** "- **Espelho no Figma ou no Penpot (opcional):** [endereço ou "não"]"

**M69 · linhas 65 e 67 a 87 · alterar e retirar · limitador criativo (muda e sai)**
- **Atual (65):** "Escala (do menor ao maior degrau, com a entrelinha): [ ... ] · Razão título/corpo: [ ]"
- **Novo (65):** "Escala: o caráter [sereno · editorial · expressivo · monumental] · a razão [mesa · celular] · o corpo [18 · 16 px] · os papéis (rótulo e legenda, corpo, lide, h3, h2, h1, display), cada um com o `clamp`, a entrelinha e o espaçamento · a razão h1/corpo [mesa · celular] · a conferência da escala sobre as telas: [sem falha, data]"
- **Atual (71 a 87):** "- **A capa no celular:**", o bloco em ASCII, "- **A capa na mesa:**" e o segundo bloco em ASCII.
- **Novo:** "- **As telas-chave da mesa:** [a lista, com o caminho de cada PNG em `material/direcao/`]" / "- **As telas-chave do celular** (no começo do passe do celular): [a lista e os caminhos]" / "- **A grade:** [colunas, medida, espaçamento, linhas de sangria; as três medidas de espaço entre cenas]"

**M70 · linhas 139 e 146 · alterar · limitador criativo (muda)**
- **Atual (139):** "| Cena | A tarefa (o que o visitante resolve aqui) | O esboço | O fundo (valor e cor) | O evento tipográfico | A imagem | O efeito da identidade | O movimento |"
- **Novo (139):** "| Cena | A tarefa (o que o visitante resolve aqui) | A tela-chave (o PNG) | O fundo (valor e cor) | O evento tipográfico (o papel da escala) | A imagem | O efeito da identidade | O movimento (o protótipo) |"
- **Atual (146):** "[o esboço ASCII de cada cena, na mesa e no celular]"
- **Novo (146):** "[o caminho da tela-chave de cada cena, na mesa; a do celular, no passe dele]"

### 7.14 `claude/commands/direcao-de-arte.md`

**M71 · linha 22 · alterar · limitador criativo (muda)**
- **Atual:** "   - o plano de design (4 a 6 cores por função, os tipos e os papéis deles, o leiaute em uma frase com esboço ASCII, os princípios);"
- **Novo:** "   - a imersão, a estratégia (o objetivo da marca, o público e a dor), o conceito e as rotas, e o quadro de referências de cada rota (`producao/esteira/04-direcao-de-arte.md`, passos 1 a 3.2);"

**M72 · linhas 29 a 36 · alterar · limitador criativo (muda)**
- **Atual (30):** "4. Traduza o plano em código, só depois de escrito:"
- **Atual (35):** "mostre as capturas de 1440 px da página inicial com a identidade nova."
- **Atual (36):** "**O design inicial no Figma** (obrigatório desde 03.11.2026;" e "leve a ele os painéis de estilo e a página inicial com a identidade nova, a 1440 px, como telas."
- **Novo (29 a 36):**

~~~~markdown
   - **[todos]:** os style tiles, um por rota ([E]: duas; [P][C]: três). **Pare** para o condutor escolher a rota.
4. Desenhe a direção, sem tocar no código do site:
   - o `app/identidade.css` com a escala do caráter (`producao/esteira/05-tipografia.md`, seção 6.0), a cor e a grade da rota, conferido por `npm run paleta`;
   - as fontes, por `node ferramentas/baixar-fonte.mjs` (com a licença);
   - as telas-chave da mesa em `direcao/caderno.html`, com o `app/identidade.css`, as fontes e as fotos reais, e um `data-ancora` em cada bloco;
   - o protótipo de movimento;
   - `node ferramentas/exportar-direcao.mjs` (os PNG a dpr 2 e o PDF, em `material/direcao/`) e a conferência da escala sobre as telas.
5. **A medida da atratividade** (`producao/esteira/04-direcao-de-arte.md`, passo 6.3): o teste com o público, que o condutor organiza ou autoriza, e o júri simulado pelo crítico de fora. **O espelho no Figma é opcional** (`producao/claude/ferramental.md`, seção 2), só com as telas aprovadas e dentro do limite do Starter.
~~~~

- **Motivo:** o comando traduzia em código e aprovava a página da base. Agora desenha, mede e apresenta.

### 7.15 O ferramental e a régua

**M73 · `claude/ferramental.md`, linhas 43 e 67; `ferramentas/conferir-ambiente.mjs`, linha 57 · alterar · limitador criativo (muda) · decisão do condutor (revê a de 03.11.2026)**
- **Atual (ferramental, 43):** "**Obrigatório desde 03.11.2026**"
- **Novo (43):** "**Opcional desde 08.11.2026** (era obrigatório desde 03.11.2026): no plano Starter, "3 total Figma Design and Figma Sites files" (https://help.figma.com/hc/en-us/articles/13838684089751) e "20 tool calls / month" no MCP (https://www.figma.com/pricing/); as telas-chave se fazem em HTML e CSS no Chrome, e o Penpot auto-hospedado é o apoio do desenho livre"
- **Atual (ferramental, 67):** "**O Figma é o único item desta seção que bloqueia** (a conferência do ambiente sai com código 1 sem ele no `.mcp.json`)."
- **Novo (67):** "**Nenhum item desta seção bloqueia.** O Figma e o Penpot são espelhos opcionais da direção; o que a direção exige (o Chrome e o Playwright) já está na conferência do ambiente."
- **Atual (conferir-ambiente.mjs, 57):** `["MCP do Figma no projeto (.mcp.json), obrigatório desde 03.11.2026", mcp.includes("mcp.figma.com/mcp"), true,`
- **Novo (57):** `["MCP do Figma no projeto (.mcp.json), opcional desde 08.11.2026", mcp.includes("mcp.figma.com/mcp"), false,`. O terceiro elemento é o "bloqueia" (`ferramentas/conferir-ambiente.mjs`, linha 46: `// [o quê, está pronto, bloqueia, o que fazer]`) [F]: com `false`, o Figma passa a "recomendado".
- **Acrescentar ao ferramental, seção 2:** uma linha do **Penpot auto-hospedado**: o `docker compose` da documentação oficial (https://help.penpot.app/technical-guide/getting-started/docker/), a licença MPL 2.0, a exportação em PNG, SVG e PDF e o MCP oficial (https://penpot.app/penpot-mcp-server). Entra a testar.
- **Motivo:** a ferramenta obrigatória da etapa principal não pode ter 20 leituras por mês. O registro do projeto já mostrou o limite estourado duas vezes.

**M74 · `qualidade/02-regua.md`, linha 459 · alterar · limitador criativo (muda)**
- **Atual:** "Da de diretrizes, só a rolagem lateral (bloco 1) e o erro (bloco 5) estão nesta régua; a família, a escala, a sombra e a grade são candidatas a verificação nova, pela seção 10 (nascem aviso)."
- **Novo:** "Da de diretrizes, só a rolagem lateral (bloco 1) e o erro (bloco 5) estão nesta régua. **A escala entrou em 08.11.2026,** como porta da passagem da direção ao código: `ferramentas/conferir-escala.mjs` reprova o tamanho fora dos tokens `--text-<papel>`, o h1 que muda entre as páginas e o texto maior que o h1 sem `data-papel="display"`, a 1440 e a 390 px (`../esteira/05-tipografia.md`, seção 6.0). A família, a sombra e a grade continuam candidatas, pela seção 10."

**M75 · `base/ferramentas/` · acrescentar dois arquivos · acréscimo**
- **`base/ferramentas/conferir-escala.mjs`:** o texto da seção 4.9 deste estudo, testado. Na integração, faltam as quatro coisas listadas ali (o `data-papel`, a entrelinha, o `aria-hidden` e a calibração).
- **`base/ferramentas/exportar-direcao.mjs`:** o texto da seção 3.9.2, derivado do teste.
- **Em `base/package.json`, nos `scripts`:** `"escala": "node ferramentas/conferir-escala.mjs"` e `"direcao": "node ferramentas/exportar-direcao.mjs"`.
- **Motivo:** a regra sem a conferência é pedido, e não garantia (`qualidade/13-integracao-continua.md`, seção 7, citada em `esteira/01-processo.md`, linha 26) [F].

### 7.16 As regras legais e de privacidade que esta frente toca, e que ficam

| Arquivo e linha | A regra, copiada | Por que fica |
|---|---|---|
| `esteira/05-tipografia.md`, linha 134 | "**Regra.** Nenhuma fonte entra sem licença conferida e guardada no repositório." | A licença de fonte (diretriz do condutor). Reforçada por M20 e M29 |
| `esteira/05-tipografia.md`, linha 153 | "3. **Google Fonts: nunca pelo endereço do Google** (`fonts.googleapis.com`)." | A privacidade do visitante (`00-principios.md`, seção 3) |
| `esteira/05-tipografia.md`, linha 141 | "**recortar ou converter o formato cria uma versão modificada** (FAQ 2.2 e 2.6)." | A OFL, conferida hoje: "Removing any parts of the font when delivering a webfont to a browser [...] is considered modification" (https://openfontlicense.org/ofl-faq/) |
| `esteira/05-tipografia.md`, linha 379 | "**Regra.** Em todo `clamp()`, o máximo é **no máximo 2,5 vezes o mínimo**." | O WCAG 1.4.4, exigido pela Lei 13.146/2015 (`00-principios.md`, seção 6) |
| `esteira/16-acessibilidade.md`, linha 325 | "3. **Regra:** o texto aguenta o espaçamento aumentado sem cortar nem sobrepor (1.4.12):" | O WCAG 1.4.12, nível AA, conferido hoje; decide a entrelinha apertada do display |
| `esteira/00-principios.md`, linha 33 | "  - **Nenhum pedido externo:** fontes, imagens e scripts saem do próprio domínio, sem rastreador nem analítica de terceiros." | A privacidade; por ela, o Adobe Fonts fica de fora |
| `esteira/02-briefing.md`, linha 100 | "| **Autorização de imagem** de quem aparece | Escrita, uma por pessoa | Código Civil, art. 20; sem ela, a pessoa não aparece |" | O direito de imagem; vale também para as telas-chave mostradas no teste com o público |
| `esteira/02-briefing.md`, linha 108 | "| Nutrição | Consultório, a profissional, alimentos | **Sem paciente**, sem corpo (CFN 599/2018, art. 58 [V]), sem prato de "resultado" |" | A norma do conselho; a dor do público orienta a direção, mas não autoriza promessa |
| `esteira/00-principios.md`, linha 26 | "O que a norma veda não entra, mesmo a pedido do cliente." | A norma do conselho manda sobre a direção |

---

## 8. O que depende de decisão do condutor

1. **Adotar a direção de arte como a etapa principal** (M01 a M75): todas as mudanças, item a item, ou nenhuma.
2. **O relógio e as horas** (M07, M13 e M51): a saída A (as 24 horas contam da aprovação da direção) ou a B (o rascunho de 24 horas vira o caderno). As duas mexem na ata v3.0, IV.4, e no preço por hora: pedem os três sócios.
3. **O Figma** (M73): deixá-lo opcional, revendo a decisão de 03.11.2026.
4. **A terceira família** (M28): rever a decisão de 07.10.2026.
5. **O teste com o público** (passo 6.3): quem convida as cinco pessoas (o cliente indica, o Atlas conduz?) e se um serviço de terceiro (Lyssna ou Maze) pode receber as telas, com a autorização do cliente. A privacidade fica A CONFIRMAR com Matheus Azevedo Abreu.
6. **O Penpot:** instalá-lo nesta máquina, pelo Docker, e testar o MCP antes de pô-lo no ferramental.
7. **As licenças da Fontshare e do Canva:** a leitura cautelosa (a cópia baixada em nome do cliente; a fonte do kit só com a licença da fundição) vai a Matheus Azevedo Abreu.

---

## Anexo: as fontes

**O kit** (lido em 08.11.2026, com as linhas citadas no texto): `esteira/00-principios.md`, `01-processo.md`, `02-briefing.md`, `03-planos.md`, `04-direcao-de-arte.md`, `05-tipografia.md`, `07-composicao.md`, `11-anti-ia.md`, `12-inspiracao-e-referencias.md`, `16-acessibilidade.md`, `19-o-padrao-atlas.md`, `modelos/identidade.md`; `01-roteiro-da-sessao.md`, `03-da-identidade-ao-codigo.md`, `04-construcao.md`; `base/app/page.tsx`, `base/app/identidade.css`, `base/app/globals.css`, `base/package.json`, `base/ferramentas/fotografar.mjs`; `claude/commands/direcao-de-arte.md`, `claude/ferramental.md`; `ferramentas/conferir-ambiente.mjs`; `qualidade/02-regua.md`, `qualidade/regua/regua.mjs` (linha 70, `RAZAO_DA_CAPA = 4`) e `qualidade/regua/sondas.mjs` (linha 242, a razão do título); `estudos/2026-11-08-por-que-o-site-saiu-simples.md`.

**As medições e os testes** (08.11.2026, nesta máquina, fora do sandbox, só leitura):
- a conferência da escala contra `http://localhost:3100`, nas páginas `/`, `/consulta`, `/sobre`, `/biblioteca`, `/onde` e `/agendar`, a 1440 e a 390 px;
- a exportação de duas telas de teste em PNG (2880 × 1800) e em PDF (2 páginas, 1080 × 675 pt), pelo Playwright 1.64.0 com o Chrome.

Os arquivos dos testes ficaram em `/tmp/estudo-escala/`, fora do projeto.

**O Awwwards:**
- https://www.awwwards.com/about-evaluation/
- https://www.awwwards.com/annual-awards/hall-of-fame/2021 (até .../2025)
- https://www.awwwards.com/sites/prometheus-fuels · /sites/kpr · /sites/lusion-v3 · /sites/igloo-inc · /sites/lando-norris
- https://www.awwwards.com/igloo-inc-case-study.html
- https://www.awwwards.com/case-study-olga-prudka-site.html · https://www.awwwards.com/case-study-j-vers-site.html
- https://www.awwwards.com/aim-ai-modernism-of-kharkiv-ukraine-wins-site-of-the-month-january-2024.html
- https://www.awwwards.com/aten7-by-immersive-garden-wins-sotm-july-2023.html · https://www.awwwards.com/case-study-hatom-brand-new-experience.html
- https://www.awwwards.com/case-study-locomotive-presents-the-kvell-journey.html · https://www.awwwards.com/case-study-reinventing-locomotive-r.html
- https://www.awwwards.com/case-study-for-lusion-by-lusion-winner-of-site-of-the-month-may.html

**Os métodos:**
- https://alistapart.com/article/style-tiles-and-how-they-work/
- https://thefutur.com/content/what-are-stylescapes · https://thefutur.com/content/how-to-design-brand-identity-stylescapes · https://thefutur.com/content/present-to-clients-building-a-brand
- https://v3.danmall.com/articles/rif-element-collages/
- https://www.smashingmagazine.com/printed-books/art-direction-for-the-web/ · https://www.smashingmagazine.com/2019/11/smashing-podcast-episode-1/ · https://stuffandnonsense.co.uk/blog/the-story-behind-art-direction-for-the-web/

**A atratividade:**
- https://research.google/pubs/pub38315/ (Tuch et al., 2012, DOI 10.1016/j.ijhcs.2012.06.003)
- https://api.crossref.org/works/10.1080/01449290500330448 (Lindgaard et al., 2006)
- https://articles.centercentre.com/five_second_test/
- https://www.nngroup.com/articles/testing-visual-design/ · https://www.nngroup.com/articles/desirability-reaction-words/ · https://www.nngroup.com/articles/microsoft-desirability-toolkit/ · https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ · https://www.nngroup.com/articles/summary-quant-sample-sizes/ · https://www.nngroup.com/articles/aesthetic-usability-effect/
- https://www.attrakdiff.de/index-en.html · https://www.ueq-online.org/

**A tipografia:**
- https://alistapart.com/article/more-meaningful-typography/ · https://www.modularscale.com/ · https://www.typescale.com/ · https://utopia.fyi/ · https://utopia.fyi/type/calculator/
- https://openfontlicense.org/ofl-faq/ · https://github.com/google/fonts · https://www.fontshare.com/licenses/itf-ffl · https://gitlab.com/velvetyne/format-1452/-/blob/master/LICENSE.txt · https://pangrampangram.com/faq · https://pangrampangram.com/pages/eula · https://helpx.adobe.com/fonts/using/webfont-licensing.html (não abriu)
- https://www.typewolf.com/ · https://www.fontpair.co/ · https://fontbrief.com/ · https://getwhatfont.com/
- https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html

**As ferramentas:**
- https://www.figma.com/pricing/ · https://help.figma.com/hc/en-us/articles/13838684089751 · https://help.figma.com/hc/en-us/articles/32132100833559 · https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/ · https://www.figma.com/figjam/
- https://github.com/penpot/penpot · https://help.penpot.app/technical-guide/getting-started/docker/ · https://help.penpot.app/user-guide/export-import/exporting-layers/ · https://penpot.app/pricing · https://penpot.app/penpot-mcp-server
- https://www.framer.com/pricing/ · https://www.framer.com/help/articles/porting-your-data-from-framer/ · https://www.protopie.io/pricing · https://www.uxpin.com/pricing · https://balsamiq.com/buy/ · https://help.maze.co/articles/3100125103 · https://www.lyssna.com/pricing/ · https://overflow.io/pricing/ · https://miro.com/pricing/
