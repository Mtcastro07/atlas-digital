---
tipo: regra
estado: vigente
atualizado: 2026-11-26
descricao: "O que faz um site do Atlas parecer premiado, e como se constrói isso em todo plano: o mundo da marca, as cenas, a cor, a interface, a assinatura, a unicidade entre os sites, o que o plano restringe e o método de construção."
---

# 19 · O padrão Atlas: o acabamento de todo site

> **Para que serve.** O que faz um site do Atlas parecer premiado, e como se constrói isso em todo plano: o mundo da marca, as cenas, a cor, a interface, a assinatura, a unicidade entre os sites, o que o plano restringe e o método de construção. Traz o diagnóstico medido de seis sites e os vícios que tiraram da faixa premium os dois sites de exemplo de 09.10.2026.
>
> **Decisão.** DECIDIDO em 09.10.2026, a partir dos pedidos do usuário:
> - "nossos clientes querem sites tão trabalhados como o Atlas, independente do plano, apenas restringindo algumas coisas para manter a hierarquia, mas ainda assim, ter nosso toque de qualidade";
> - "faça um estudo profundo sobre design também, uso de cores, interfaces e derivados";
> - "estou sentindo uma repetição de efeitos entre páginas, e partes da UI... precisamos tornar cada site mais único, como aconteceu com os 3 sites".
>
> Vale também a decisão de Gabriel Ribeiro Ota Yida (CEO): "o tamanho do site não importa, e sim só seu design" (`15-desempenho.md`, seção 2).
>
> **Atualizado em 08.11.2026,** pelo condutor, Matheus Castro Oliveira de Luna Garcia, na reforma da esteira depois do site de Andreia Meireles (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`): as referências premiadas passam a fonte da direção, com o quadro de referências do projeto como alvo e o Atlas como piso (seções 1, 4.2 e 8.6); a Apple deixa de ser modelo em qualquer lugar do kit (seção 4.2); a cor passa ao mapa de valor desenhado, e as três estratégias viram exemplos (seção 5); os críticos de fora passam a três, com a nota do júri calibrada e sem o "Não elogie" (seções 8.4 e 8.5); e o plano decide a quantidade, nunca a técnica (seção 9). O registro: `99-rastreabilidade.md`, seção 17, e `../estudos/2026-11-08-integracao-3-avaliacao.md`.
>
> **Leia com.**
> - `00-principios.md`, seção 9: as sete camadas do acabamento;
> - `04-direcao-de-arte.md`, `05-tipografia.md`, `06-cor-forma-e-superficie.md`, `07-composicao.md`;
> - `09-movimento.md`, seções 4, 11 e 12;
> - `11-anti-ia.md`, seções 5.10, 5.11 e 6, e o passo 6 (a ficha da troca);
> - `12-inspiracao-e-referencias.md`, seções 3.6, 3.7 e 6: o "menos é mais" premiado, o júri como gabarito e o quadro de referências;
> - `../qualidade/11-design-e-anti-ia.md`, seção 9: a unicidade medida; seção 11: os três críticos e a régua do júri;
> - `20-repeticao-dentro-do-site.md`: nenhum efeito nem molde em série dentro do site, com a contagem que o prova e o estudo de 14 a 16.10.2026.
>
> **O código para estudar:**
> - `../referencias/atlas/`: o site do próprio Atlas, com o CSS das técnicas;
> - `../referencias/sites-de-exemplo/`: a barbearia, o depósito e a nutrição.

---

## 1. O que o cliente compra

**Regra.** Todo site de marca, de qualquer plano e de qualquer nicho, mira o nível das referências-alvo do quadro do projeto, os premiados do Awwwards com as notas do júri (`12-inspiracao-e-referencias.md`, seção 6.1), e nunca sai abaixo do **piso**, o do júri: a média 6,5 do painel de direção de arte, a da Menção Honrosa do Awwwards (`../qualidade/11-design-e-anti-ia.md`, seção 11.2). A comparação é só com o repertório, o Awwwards primeiro; o site do Atlas e os sites de exemplo não entram nela.

REVISTO em 08.11.2026, pelo condutor: até então, as referências do Atlas eram o alvo, e o cliente nunca passava do Atlas. REVISTO em 25.11.2026, pelo condutor: "retire do kit o fator comparar com os sites de nicho, deixei direcionado 100% para os sites do repertorio de sites, em principal o awwwards"; até então, o piso era o acabamento das referências do Atlas (o próprio site do Atlas e o exemplo do plano: a nutrição, o depósito e a barbearia).

O plano restringe poucas coisas (seção 9), e o "toque Atlas" é de todos.

**O site do Atlas e os exemplos ensinam o método; os premiados dão a direção.** Entre os sites do Atlas, nada se repete: cada site tem o seu mundo, a sua cor e a sua interface, e o que se repete entre eles é o método, não o resultado (seção 7). A direção de cada um parte do negócio do cliente e do quadro de referências premiadas, de que se toma o princípio, e nunca a expressão (`12-inspiracao-e-referencias.md`, seções 6.1 e 6.2).

**Objetivo.** O Atlas vende "um produto entregue muito acima do padrão" (contexto comercial, §1). O cliente compara o site dele com o que vê de melhor, e quem procura um site especializado também: se o site sai abaixo dos premiados do ramo, o Atlas vendeu um modelo. Por isso o alvo é o quadro de referências premiadas do projeto, e o piso é o do júri que as premiou (seção 8.6).

**Como conferir.** O teste da vitrine, na porta de cada passe da construção (seção 8.6).

---

## 2. O diagnóstico de 09.10.2026

**O que se mediu.** Seis sites, nas capturas da página inicial inteira a 1440 px, com o movimento normal:
- **a cor, linha a linha, em OKLab:** a parte escura (L < 0,4) e a clara (L > 0,85); as viradas de valor, isto é, as trocas entre escuro e claro que duram 120 px ou mais; e a área com cor (croma acima de 0,04);
- **a razão do título**, pela régua;
- **o código**, lido por dois agentes sem o histórico da construção.

| Site | Plano | Razão do título da capa | Escuro · claro | Viradas de valor | Área com cor | A assinatura | A página inicial |
|---|---|---|---|---|---|---|---|
| **Atlas** | — | 4,7 no teto (80 px sobre 17) | 54% · 42% | **7** | **55%** (o azul-marinho como campo) | A esfera e o globo: na capa, no logotipo, em O Atlas, na faixa e no rodapé | Sete cenas que alternam o tom e o tipo de peça: o título sozinho, os dados que se movem, a pilha, a ferramenta, o cartão único, a grade, a atmosfera |
| **Barbearia** | [C] | 8,5 | **100%** · 0% | 0 | 3% (o latão) | As fichas de latão em WebGL, atrás de todas as seções e páginas, que trocam de metal, de forma e de lado | A capa (112 vh) e três cenas de 125 vh, uma ideia por tela; a informação densa fica nas páginas internas |
| **Nutrição** | [E] | 8,0 | 0% · 93% | 0 | 0,5% | A folha impressa em todo componente: o cabeçalho de jornal, o sumário com numerais romanos e números de cartaz, a capitular, a nota de rodapé, o colofão | Cada seção é um dispositivo editorial diferente |
| **Depósito** | [P] | 7,0 | 47% · 20% | 2 | 7,4% | A ficha técnica: o papel de projeto, o talão, o estado da loja ao vivo | O escuro e o papel se alternam |
| **Odontologia** (09.10) | [C] | ~4,9 (86 px em peso 300) | 0% · **97%** | **0** | **0,1%** | A placa de cerâmica em WebGL, só na capa e nas páginas de tratamento | Seis seções densas, empilhadas: nenhuma tem uma tela para si |
| **Restaurante** (09.10) | [P] | ~6,5 (113 px) | 0% · 89% | 0 | 0,5% | A lousa, só na capa | O mesmo esqueleto da odontologia, com 31% do CSS igual ao dela |

**O que os números dizem:**
1. **O efeito, sozinho, não faz o premium.** A odontologia tem WebGL próprio, o halo do refletor que segue o cursor, a cena ligada à rolagem e a inclinação dos cartões. Mesmo assim, fica abaixo da barbearia, porque o resto da página é um documento claro e empilhado.
2. **Há três caminhos para o premium, e os sites novos ficaram entre eles.**
   - **O Atlas** é o campo de cor.
   - **A barbearia** é a cena imersiva.
   - **A nutrição** é a folha clara extrema: tipografia de cartaz, textura e o mundo da folha em todo componente.

   A odontologia e o restaurante são claros e quase sem cor (0,1% e 0,5% de área com cor), mas sem a escala nem o mundo da nutrição (seção 5).
3. **A escala cai depois da capa.** Os títulos das seções medem de 47 a 53 px, contra 56 a 112 px na barbearia.
4. **A assinatura fica presa à capa.** A ficha da barbearia e a esfera do Atlas atravessam a página; a lousa e a cerâmica, não. No celular, a cerâmica sai da primeira tela.
5. **A interface é a da base, repintada:**
   - a pílula escura;
   - o vínculo sublinhado;
   - três placas iguais;
   - a fila de cartões;
   - os passos 1, 2 e 3;
   - a grade 2 × 2 de "o que não se faz aqui";
   - o mapa com o horário;
   - a chamada em cartão;
   - o rodapé em três colunas.
6. **Houve clone e repetição.**
   - **Entre os sites:** o restaurante foi clonado da odontologia: componentes renomeados, a biblioteca de horário da clínica importada e a mesma escala. Os dois repetiram o rodapé com o nome em escala de cartaz, que a barbearia e o depósito já tinham, o que o transforma em cromo de modelo.
   - **Dentro de cada site:** a mesma entrada de título e a mesma revelação em todas as páginas e seções (M1).

**As causas de construção:**
1. **A ordem da página estava prescrita, e a construção mandava "adaptar as de fábrica".** A ordem vinha das seções "na ordem" de cada nicho e de `07-composicao.md`. O acabamento entrou como camada de superfície sobre o esqueleto da base.
2. **A página chapada se propagou por cópia.** Ela foi da referência do teste do zero para a odontologia, e da odontologia para o restaurante.
3. **O kit pedia para frear e para enriquecer ao mesmo tempo.**
   - **Os freios:**
     - "uma só ousadia";
     - um gesto de marca;
     - uma cena de rolagem por página;
     - um catálogo anti-IA que marca a luz, o vidro e a faixa que o próprio Atlas usa.
   - **O contrapeso:** as sete camadas do acabamento.

   Na dúvida, os agentes cortaram o gesto ousado.
4. **A hierarquia tirava do Profissional o que o Atlas tem:** o ambiente, a inclinação e o vidro, até 09.10.2026.
5. **A porta que pegaria isso ficou aberta.** O teste da vitrine ficou "pendente" nos dois sites, e o restaurante foi comparado com o depósito, não com o Atlas.
6. **Quem construiu também avaliou.** O mesmo agente fez o site e julgou as marcas de IA; um olhar de fora teria visto o creme, o kit de cartões e o esqueleto da base.

**Fontes.** As capturas e a medição de cor desta sessão (a ferramenta `ferramentas/medir-cor.mjs`); o inventário do acabamento do Atlas e da barbearia e o diagnóstico da construção dos dois sites, feitos por agentes sem o histórico, em 09.10.2026 [FU].

---

## 3. O mundo da marca, não a pele

**Regra** (REVISTO em 10.11.2026, pelo condutor; antes, o mundo só como matéria: "a folha impressa, a ficha técnica, o latão e o couro, o bronze e o navy"). Todo site declara o seu **conceito numa frase** e o mundo de onde tudo sai, e **traduz cada componente da página para esse mundo**. O mundo tem quatro fontes, e o conceito diz qual ou quais usa:
- **a matéria** (a folha impressa, a ficha técnica, o latão e o couro, o bronze e o navy);
- **o comportamento do ofício** (o ritmo da consulta, a escuta, a respiração, o tempo do preparo);
- **o dado do negócio** (a agenda, a lotação, o tempo a pé, a medida);
- **a ideia** escrita no conceito (a passagem, o limiar, o campo).

A linguagem que sai do comportamento, do dado ou da ideia é mundo, e não pele, quando passa em três testes: o do desconhecido (`04-direcao-de-arte.md`, passo 8) dá a palavra pretendida; o da troca de nome, em que o recurso perde o sentido no site de um concorrente do mesmo ramo; e o do pedido parecido (`11-anti-ia.md`, passo 3), que não o produz. O método da linguagem não material está na seção 3.1.

A fonte e a cor da marca aplicadas sobre os componentes genéricos são a pele, não o mundo. A tradução fica na tabela "O mundo da marca" do `identidade.md`, com a coluna "A fonte" (matéria, comportamento, dado ou ideia).

**As referências:**

| Componente | O genérico | A nutrição (a folha impressa) | A barbearia (o latão e o couro) | O depósito (a ficha técnica) | O Atlas (o bronze e o navy) |
|---|---|---|---|---|---|
| Cabeçalho | Nome, vínculos, pílula | O cabeçalho de jornal, centrado, com filetes duplos | A barra de vidro escuro, os capítulos com o ponto de latão | A barra do balcão, com o estado ao vivo ("aberto agora · pedido até 15h sai hoje · faltam 3h16") e a faixa de sinalização | O vidro líquido que troca de tinta conforme o fundo |
| A ação | Pílula escura | Pílula de tinta laranja, discreta | O botão de latão com as letras que rolam e o ímã | O botão chanfrado, no laranja de sinalização | A pílula de bronze, com o brilho e a faixa de luz |
| Os passos | 1 · 2 · 3 | O sumário com numerais romanos e notas na margem | Os capítulos | A linha do metro quadrado ao caminhão, com os marcos em quadrado | As caixas empilhadas que recuam |
| Os números | Número com legenda | "60 MIN", "30 DIAS" em escala de cartaz, com a unidade em versalete | O preço e o ano em latão | A ficha da casa, pendurada, com o código de barras (F-01 a F-04) | Os números de bronze que contam |
| O aviso da norma | Grade de texto | A nota de rodapé com o número sobrescrito | — | — | — |
| A passagem de página | "Ver mais" | "Continua em // Valores →" | A ficha que vira como moeda | O balcão, página por página (o índice de 01 a 05) | A transição de página com o cabeçalho ancorado |
| O rodapé | Três colunas | O colofão ("composto em Fraunces e Newsreader, sobre papel de cor palha") | O nome em escala de cartaz e o selo que gira | O nome em escala de cartaz e a ficha de contato em monoespaçada, depois da faixa laranja | O globo |

**Como fazer.**
1. **Liste os componentes** da página inicial e das páginas internas (a tabela do `identidade.md`).
2. **Para cada um, pergunte:** "como isto existe no mundo da marca?". A resposta é específica e passa no teste do desconhecido (`04-direcao-de-arte.md`, passo 8). "Um cartão com sombra" não é resposta; "a ficha de anamnese com o campo pautado" é.
3. **Não force:** o que não tem tradução fica sóbrio e bem feito (o formulário, o texto legal). O mundo está nos componentes que o visitante vê e lembra.

**Objetivo.** A diferença entre a nutrição e o restaurante não está na cor (os dois são claros e quase sem cor), mas no mundo: na nutrição, cada peça é da folha impressa; no restaurante, só a lousa da capa é do restaurante.

**Como conferir: o teste da troca de pele.** As capturas com a pele neutra: a fonte do sistema, o texto escuro e o fundo branco, por `node ferramentas/fotografar.mjs --sem-pele`. Se o que sobra é a página da base, o site tinha pele, e não mundo.

### 3.1 · O mundo pela ideia: o comportamento, o dado e o gesto (desde 10.11.2026)

**Regra.** Ao lado da matéria, o mundo da marca pode sair de três fontes não materiais, cada uma com a origem escrita numa frase no `identidade.md`:

| Fonte | O que é | Exemplo | O que se escreve |
|---|---|---|---|
| **O comportamento do ofício** | O ritmo, o tempo ou o gesto do trabalho, traduzido em forma e tempo | A escuta de 60 minutos como o ciclo de um campo que respira | O comportamento, a medida real dele e a tradução |
| **O dado do negócio** | Um número real que muda a forma (já no sistema "o fundo como medida", `06-cor-forma-e-superficie.md`, seção 9.2) | A lotação da semana que adensa o campo | A fonte do dado e a frequência |
| **O gesto gráfico** | Uma linha, um feixe ou um traço que é o conceito, e não um objeto | O traço que nasce do logotipo e atravessa o título | O conceito que ele diz e onde mora |

**A ficha do sistema generativo** (no `identidade.md`, "O mundo da marca", uma por peça não material):
1. **A semente fixa por página:** a mesma imagem a cada visita, o que permite o pôster assado e o LCP estável.
2. **Os parâmetros fechados:** a forma, o ritmo (pelos tokens de movimento, `09-movimento.md`), as cores dos tokens, a densidade.
3. **O que o dado ou o ponteiro muda,** e o que nunca muda.
4. **A reserva sem script** (o pôster), a versão reduzida (a pose parada) e a pausa.
5. **O custo medido** (a régua dos quadros; o tempo de GPU).
6. **Os trechos de shader,** só os de licença conferida no catálogo (`../componentes/README.md`).

**A tipografia cinética como sistema:** uma cinética por site, só no display e no `h1`; o texto inteiro no documento e as partes com `aria-hidden` (`09-movimento.md`, seção 15.1, item 4); a variação de `font-variation-settings` só pela medida (`11-anti-ia.md`, T5).

**O freio continua:** o teste do desconhecido (`04-direcao-de-arte.md`, passo 8), o da troca de nome e o do pedido parecido (`11-anti-ia.md`, passo 3), da seção 3; na saúde, nada que sugira corpo, resultado ou "prato ideal" (`nichos/<nicho>.md`). O que se move sozinho por mais de 5 s tem pausa (WCAG 2.2.2), nada pisca mais de três vezes por segundo (2.3.1), o movimento reduzido para no quadro final (`09-movimento.md`, seção 15.7), há reserva sem script e nenhum terceiro.

**No roteiro:** na N3, item 2, a rota pode declarar o mundo pela ideia, com a ficha; na N5, o protótipo da peça generativa, com a medida (`../01-roteiro-da-sessao.md`, etapa 4).

**Objetivo.** O gesto gráfico, o campo generativo e a tipografia cinética sustentam Sites do Dia de saúde (Maxima Therapy, 7,73, com o feixe que atravessa o título; demophorius, 7,51, mínima com WebGL; `../estudos/2026-11-10-percepcao-premium/04-percepcao-e-lacunas.md`, B0.1) e viravam marca de IA por falta de origem escrita. A ficha dá a eles um método tão exigente quanto o da matéria.

---

## 4. A página em cenas (o roteiro de cenas)

**Regra.** A página inicial é uma **sequência de cenas**, e não um documento empilhado:
1. **Uma ideia por cena,** com a tela para si: na mesa, **o que a cena mostra** ocupa de 80 a 125% da altura da tela (a barbearia: a capa com 112 vh, as cenas com 125 vh). A distância de rolagem da cena presa não conta aqui: segue `09-movimento.md`, seção 15.2 (até três alturas de curso) (REVISTO em 10.11.2026, pelo condutor).
2. **A informação densa sai da página inicial,** salvo **a cena-índice declarada:** uma cena densa por página (o índice editorial, a lista de preços, o sumário, como os capítulos da barbearia), quando a direção a desenha e a complexidade da primeira tela fica dentro do limite (`../qualidade/11-design-e-anti-ia.md`, seção 12, item 3). No público de saúde e acima de 45 anos, a densidade fica fora da primeira tela (`00-principios.md`, seção 9, o desempate) (REVISTO em 10.11.2026, pelo condutor). A tabela inteira, a lista de tratamentos, o cardápio e o horário completo vão para as páginas internas, ou para a cena-índice. A ordem do que se informa continua a de `07-composicao.md`, seção 7 (o quê, onde, quando, quanto, contato): o que muda é que cada informação vira cena.
3. **Duas cenas seguidas mudam pelo menos duas de quatro coisas:**
   - o valor do fundo;
   - a composição: o alinhamento, as colunas, a sangria;
   - a escala do evento tipográfico;
   - a peça: o tipo de imagem ou objeto.

   O Atlas alterna o tom a cada seção e muda a peça (o título sozinho, os dados, a pilha, a ferramenta, o cartão, a grade, a atmosfera). A barbearia mantém o tom e troca o metal, a forma e o lado da ficha.
4. **Toda cena tem um evento tipográfico.** O título da seção fica em escala de exibição: na mesa, pelo menos três vezes o corpo (o Atlas, de 32 a 56 px; a barbearia, de 56 a 112 px). A escala não cai depois da capa.
5. **Pelo menos uma cena de sangria total** além da capa: a imagem, o campo de cor ou o objeto de ponta a ponta.
6. **De cinco a nove cenas** na página inicial, como ponto de partida; no celular, a régua avisa acima de 16 telas (REVISTO em 08.11.2026, pelo condutor: era cota).
7. **A capa mostra o objeto mais característico do negócio** (o lugar, o produto, o gesto, ou a imagem construída quando não há foto), em sangria total, e o título fica sobre ele ou o atravessa, em vez de ocupar uma coluna ao lado. A capa em duas colunas, com o texto à esquerda e o cartão à direita, é o esqueleto da base.
8. **O preço e o serviço em lista tipográfica,** com os algarismos tabulares, como os preços da barbearia CRISP em três listas; o cartão só quando cada item tem foto própria. A grade de cartões iguais é a marca L3.

**Como fazer.** O roteiro de cenas do `identidade.md`: para cada cena, a tarefa, a tela-chave desenhada (a da mesa na direção de arte; a do celular no começo do passe do celular: `04-direcao-de-arte.md`), o fundo, o evento tipográfico, a imagem, o efeito da identidade e o movimento. O esboço em ASCII saiu em 08.11.2026: a direção não tinha desenho, e o código preenchia o vazio com a base (`../estudos/2026-11-08-direcao-de-arte-e-tipografia.md`, seção 6). Leia o roteiro como uma tira de quadrinhos: se dois quadros seguidos são iguais, um deles muda.

**Objetivo.** Os dois sites de 09.10.2026 tinham seis seções densas, com a mesma composição (o título à esquerda e o cartão à direita), o mesmo fundo e a mesma escala. A barbearia, com metade do texto na página inicial, parece maior e mais cara: uma ideia por tela, cada uma com a sua peça.

**Como conferir.** O roteiro aprovado com a direção de arte, antes do código, e a tira das capturas de cada cena no teste da vitrine.

### 4.1 · O que os premiados de negócio físico fazem (2026)

Nove sites premiados no Awwwards entre junho e outubro de 2026, lidos pelo CSS e pelo HTML publicados, em 09.10.2026 [FU]:

| Site | Ramo, prêmio | A cor | A interface | A composição |
|---|---|---|---|---|
| Tengile Malamala | Hospedagem; Site do Dia, 03.10 | Creme e oliva; o oliva é o fundo do rodapé, a cortina entre páginas e o estado ativo | 76 regras de `:focus-visible` | Vídeo, manifesto, hospedagens, história desde 1927, conservação, comunidade, a viagem |
| White Desert | Expedições; Site do Dia, 11.09 | Navy e cogumelo; o laranja só no que é interativo | Vidro de 15 px; 27 regras de hover sob `(hover: hover) and (pointer: fine)` | Capa com névoa, cinco roteiros com preço, acampamentos, dados de voo, seis passos |
| Vander | Hotel; Menção Honrosa, 29.08 | Três fundos: o claro, o escuro e o marrom | Uma família; título em 6vw, entrelinha 1; raio 0 | Imagens alternadas, o hotel, o restaurante, os eventos, o terraço, a galeria |
| Tandjung Sari | Hotel; Menção Honrosa, 05.08 | Vermelho, creme e areia | Caslon e Optima; raio 0 | A página na horizontal; a história dos anos 1960; a reserva |
| Studenterkilden | Restaurante; Menção Honrosa, 11.08 | Seções claras e cinza-escuras; o grão do papel a 9% no rodapé | Uma família; h1 de 40 a 100 px, entrelinha 0,9 | Os ingredientes da estação, a casa de 1854, três ofertas com foto, a história |
| Ballena | Alta cozinha; Menção Honrosa, 17.06 | O mar e a terra: creme, terracota, sálvia e azul | Cabeçalho de vidro de 25 px | "Shaped by sea", o encontro, os sabores, o restaurante na natureza, os eventos |
| Burrito Madre | Comida rápida; Menção Honrosa, 09.07 | Pêssego e vermelho em campo; o texto em marrom, não em preto | Duas famílias | O produto, oito categorias com foto, blocos só de imagem, a história |
| CRISP | Barbearia; Menção Honrosa, 11.08 | Preto e bege | Título de 92 px, entrelinha 1; menu em `mix-blend-mode: exclusion` | Foto de sangria, a história, as fotos, as unidades, os preços em lista, o título partido por uma foto |
| South Cliff Dental | Odontologia; Menção Honrosa, 16.06 | Ouro e ardósia | Cena 3D que se arrasta; o único com `prefers-reduced-motion` no CSS | Título com selos, tratamentos, emergência, números, equipe, unidades |

**O que se repete neles:**
- **A abertura:** seis dos nove abrem com a foto ou o vídeo do lugar ou do ofício, na largura toda.
- **O título como imagem:** de 80 a 100 px na mesa, com entrelinha de 0,9 a 1 e espaçamento de −0,02 a −0,05 em; no celular, com piso de 40 a 56 px, por `clamp`.
- **As famílias:** uma ou duas.
- **O ritmo:** a inversão do tema entre as seções.
- **A assinatura que atravessa a página:** a cortina oliva entre as páginas, o cabeçalho que se inverte, o grão e a faixa sazonal.
- **A disposição:** nenhuma capa em duas colunas com um cartão ao lado.

**O que não se copia deles:** as omissões. Premiado não é gabarito de acessibilidade. Nas notas de desenvolvimento conferidas, a acessibilidade é a menor nota; só um dos oito CSS declara o movimento reduzido; dois pintam a seleção de texto com contraste de 2,55 e 3,69:1. Leve deles a direção; o foco visível, o movimento reduzido e o contraste vêm desta esteira.

### 4.2 · O nível de site premiado: a régua dos sites de cliente

> **DECIDIDO** em 03.11.2026, pelo usuário: o nível dos sites de cliente e de exemplo é o dos sites premiados no Awwwards; **o nível Apple fica só no site do Atlas** e saiu do kit ("No caso, seria nível os sites como o Awwwards, o Apple seria apenas para o site principal do Atlas"). Até então, valia aqui o nível Apple de 02.11.2026, com faixas medidas na Apple, na Stripe, na Linear, na Raycast e na GitHub; o texto dele está no histórico do repositório do Atlas (`99-rastreabilidade.md`, seção 14). Vale em todo plano: é composição, e não recurso.
>
> **DECIDIDO** em 08.11.2026, pelo condutor, Matheus Castro Oliveira de Luna Garcia: **a Apple não é modelo em lugar nenhum do kit,** nem no nível nem no estilo ("não se inspire na Apple, e sim nos melhores sites dentro do Awwwards, sempre"). REVISTO em 08.11.2026, pelo condutor, o "nível Apple fica só no site do Atlas" de 03.11.2026: para os sites de cliente e de exemplo, o modelo são os melhores do Awwwards, os Sites do Ano, os Sites do Mês e os premiados do nicho, com as notas do júri (`12-inspiracao-e-referencias.md`, seções 3.6, 3.7 e 6.1); a regra de 03.11.2026 continua só no site do Atlas. As diretrizes da Apple citadas como fonte técnica (o alvo de toque, a cor por função, o peso dos símbolos) ficam como fonte, com a WCAG à frente, e nunca como modelo de estilo.

**A referência** são os premiados de negócio físico da seção 4.1, os premiados que o arquivo do nicho estuda (`nichos/<nicho>.md`, seção 8) e o quadro de referências do projeto (`12-inspiracao-e-referencias.md`, seção 6.1). Eles são **fonte da direção**, ao lado do negócio do cliente: a composição, a escala, a imagem, o movimento e o detalhe partem deles e se traduzem para o mundo da marca; a expressão deles nunca se copia (`12-inspiracao-e-referencias.md`, seção 7). REVISTO em 08.11.2026, pelo condutor: antes, "Eles calibram o ofício, nunca a direção".

| # | Regra | De onde |
|---|---|---|
| 1 | **A abertura mostra o lugar ou o ofício,** na largura toda, com a foto ou o vídeo do próprio cliente; sem foto, a tipografia em escala faz o papel (`08-imagem-e-fotografia.md`) | Seis dos nove premiados da seção 4.1 |
| 2 | **O título é imagem:** de 80 px para cima na mesa, na escala da direção (`05-tipografia.md`, seção 6.0), com a entrelinha de 0,9 a 1 e o espaçamento de −0,02 a −0,05 em; no celular, piso de 40 a 56 px, por `clamp`. Os premiados de 2026 medidos em 08.11.2026 abrem de 104 a 172,8 px, com a razão título/corpo de 4,5 a 18 (`12-inspiracao-e-referencias.md`, seção 3.6) | Seção 4.1; o estudo de 08.11.2026 |
| 3 | **Duas famílias por padrão,** com a escala da letra mantida depois da capa; a terceira, com papel e motivo escritos no `identidade.md` (`05-tipografia.md`) | Seção 4.1; `05-tipografia.md` |
| 4 | **O ritmo pelo valor, desenhado:** o mapa de valor do `identidade.md` (seção 5) diz onde o tema se inverte e por que emenda; a inversão é um evento da página, e não um intervalo fixo | Seção 4.1; `../estudos/2026-11-08-cor-e-harmonia.md` |
| 5 | **Uma assinatura atravessa a página** (a cortina entre páginas, o cabeçalho que se inverte, o grão, a faixa da estação), em três cenas ou mais | Seção 4.1; seção 3 |
| 6 | **Nenhuma capa em duas colunas com um cartão ao lado** (marca L1) | Seção 4.1; `11-anti-ia.md` |
| 7 | **Nenhum trecho parece documento por omissão** (marca P4). A página de leitura em que o texto é o assunto, declarada no roteiro de cenas, segue a contenção de `05-tipografia.md`, seção 6.3 (REVISTO em 10.11.2026, pelo condutor). Fora dela, a página seca vira tabela de ofício ou cena, e o esqueleto "rótulo e parágrafo" em série volta a ser molde | `11-anti-ia.md`; `20-repeticao-dentro-do-site.md` |
| 8 | **O detalhe em todo controle:** a resposta de cada papel, o foco visível, a pausa do que se move | `09-movimento.md`, seção 13; `16-acessibilidade.md` |
| 9 | **Zero terceiros e zero cookies** | `00-principios.md` |

**O que não se copia dos premiados:** as omissões. Nos premiados lidos, a acessibilidade é a menor nota, o movimento reduzido quase nunca é declarado e a seleção de texto tem contraste baixo (seção 4.1). O sequestro da rolagem continua vedado (`11-anti-ia.md`, M8); a rolagem com inércia e a cena presa entram nas condições de `09-movimento.md`, seção 15, sempre com o caminho de movimento reduzido (REVISTO em 08.11.2026, pelo condutor: antes, "continuam vedadas").

> **DEPENDE DOS SÓCIOS.** A ata v3.0, V, diz: "Rolagem com inércia | Descartada em definitivo" (DECIDIDO). **Até a revisão da ata pelos três sócios, vale o texto da ata nos contratos em curso.**

**Como conferir.** O painel de direção de arte (seção 8.5; `../qualidade/11-design-e-anti-ia.md`, seção 11) dá, por página, as quatro notas que o júri do Awwwards daria, contra as âncoras reais e as referências-alvo do quadro do projeto, com o motivo de cada uma; diz qual peça sustenta o conjunto, o que falta para chegar à referência e o que acrescentar; aponta o trecho que parece documento e a capa que continua o molde. A régua (bloco 6) já avisa a capa com o título abaixo de 4× o corpo.

**Rosto de pessoa real não recebe filtro.** Duotônico, normalização e correção de luz mudam o tom da pele, e quase sempre mudam mais no rosto mais escuro (no site do Atlas, +33% em nível de cinza; medido e desfeito em 02.11.2026). Para unificar retratos, só o recorte, e o cinza do rosto medido antes e depois. O que une de verdade é uma foto nova, com a mesma luz e o mesmo fundo. Também não se aplicam ao rosto, nem à pessoa inteira, o grão, o véu, a ampliação por IA nem a restauração de rosto (GFPGAN, CodeFormer e afins), que redesenham os traços (`08-imagem-e-fotografia.md`, seção 8.1). No site de Andreia Meireles, o grão e os véus sobre os rostos descumpriram esta regra (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`, fator 1).

### 4.3 · O código como tema de luxo, quando o nicho admitir

> **DECIDIDO** para o site do Atlas em 27.10.2026, pelo aprovador ("algumas tematicas de programacao codigo"), com o melhor acerto de direção da crítica de 01.11.2026. Para sites novos, **é opção da direção de arte, decidida no `identidade.md`, e nunca obrigação:** entra quando o nicho admite (um ofício técnico, de precisão ou de medida) e sai onde o tom do ofício ou o conselho não o querem. Vale em todo plano: é HTML e 0 byte.
>
> **Retirado do site do Atlas em 03.11.2026,** a pedido do usuário: saíram o trecho de cada página, o mapa em XML, a moldura graduada e o colofão com a medida da régua (commit `2029e99`; `components/secoes/rodape.tsx`). A regra abaixo fica como registro e como opção para os sites novos, nos termos acima. Os sites de nicho nunca tiveram o código como tema, e nada muda para eles.

**Regra.**
1. **Um trecho verdadeiro por página,** do próprio site, com o arquivo e a linha na origem. Código inventado, de prova ou decorativo não entra. Se o valor pode mudar, o trecho se lê do arquivo no build e, se o arquivo faltar, o build para.
2. **A frase para o leigo ao lado,** e conferida: ela não promete o que o trecho não faz.
3. **Um recipiente único** no site, o mesmo componente: sem barra de janela, sem número de linha e sem cursor. O código é conteúdo de um objeto, nunca textura (marca T10).
4. **A mono do sistema, 0 byte:** `ui-monospace, "SF Mono", "Cascadia Code", "Roboto Mono", Menlo, monospace`, em `--font-mono`, sem `@font-face`. Não é família nova (`05-tipografia.md`, seção 2, item 4).
5. **A medida:** 15/24 px na mesa e 14/22 px no celular, sem espaçamento e sem ligaduras, quebrando (`white-space: pre-wrap`), para não sair da tela com a letra a 200%. As tintas vêm da paleta: a da máquina no nome e na pontuação, o acento no valor do negócio. O contraste se mede como o de qualquer texto.
6. **A dose:** uma linha nas páginas de compra (de 1,1% a 2,5% do texto visível) e até duas nas que explicam (de 3,7% a 8,1%). A régua da fita: coberto o código, a página continua inteira. Nada de código na primeira tela, salvo dentro da figura.
7. **O número sobre o próprio site (o colofão) é medido ou não entra.** Vem de um relatório real, copiado sem edição para o repositório (`conteudo/medidas/`) e lido no build, com a data da medida. Sem o arquivo ou sem a medida da página, a frase sai sem o número, e o build segue. Com o arquivo corrompido, o build para: é melhor não publicar que publicar número errado. A frase é para leigo e fica curta: o colofão longo vira jargão no rodapé.

**Objetivo.** Nas marcas premium medidas, a mono só aparece onde o conteúdo é código; as que a gastam em rótulos em caixa-alta caem nas marcas T3 e T10. O que nenhuma referência estrangeira mostra a um brasileiro é o código do próprio site, em português, que se confere ali.

**Como conferir.** A captura; a contagem dos caracteres em mono contra o texto visível; cada frase contra o trecho; e, no colofão, o número da página contra o relatório.

---

## 5. A cor: o mapa de valor

**Regra** (REVISTO em 08.11.2026, pelo condutor; antes, "O site escolhe **uma** estratégia de cor e de valor [...] e a leva até o fim", entre as três da tabela). O site desenha o seu **mapa de valor**, no `identidade.md`, antes de distribuir a cor:
- o valor dominante;
- onde fica o escuro (a capa, o clímax, o rodapé) e por quê;
- quantos fundos e quantos cortes secos cada página tem;
- a emenda de cada passagem (`06-cor-forma-e-superficie.md`, seção 9.1);
- o orçamento de área por papel.

As três estratégias medidas em 09.10.2026 são **exemplos de mapas de valor que funcionaram**, e não um cardápio fechado. O site pode seguir uma delas, misturá-las ou desenhar outra, desde que a tira da página em cinza leia como estrutura. O que fazia esses sites funcionarem era a estrutura de valor levada até o fim, e não a etiqueta.

Três mapas de valor medidos em 09.10.2026:

| Estratégia | Como é | A referência, medida | O que ela exige |
|---|---|---|---|
| **O campo de cor** | A cor da marca ocupa grandes áreas, como campo, e as cenas viram de valor | O Atlas: 55% da área com cor, 54% escura, 7 viradas | A cor da marca com profundidade (a luz, o degradê com direção, o grão); o acento só na ação e na luz |
| **A cena imersiva** | Um valor dominante, escuro ou saturado, em 80% ou mais da página, iluminado pela matéria | A barbearia: 100% escura; a cor (3%) é a do latão, que brilha | A luz da matéria (o metal, o reflexo, o halo, a vinheta, o grão); o claro só no texto e na ação |
| **A folha clara extrema** | O claro dominante, com a tipografia em escala de cartaz e a textura do material | A nutrição: 93% clara, razão de 8 no título | O título com razão de 7 ou mais; a textura (o grão do papel); o mundo da marca em todo componente; um bloco de cor forte em pelo menos uma cena |

**O meio-termo é a página sem cor:** claro, com a tipografia moderada, sem textura e sem campo de cor. A odontologia de 09.10.2026 mediu 0,1% de área com cor; o restaurante, 0,5%; nenhum dos dois tem uma virada de valor. A nutrição mede quase o mesmo (0,5%, sem virada) e é premium: o que a separa deles é a tipografia de cartaz, a textura e o mundo da folha em todo componente. É a marca P2 de `11-anti-ia.md`, seção 5.10.

**As regras da cor, em todo site:**
- **A paleta sai da matéria e do lugar,** não do ramo: o latão, a cerâmica, o azulejo, a lousa, a fachada. A clínica não é azul por ser clínica (C13).
- **Os tons em OKLCH, por função** (`06-cor-forma-e-superficie.md`): o fundo, a tinta, a ação, a luz, a superfície funda. As rampas variam a luminosidade (L) com o mesmo matiz, para a profundidade sair da mesma família.
- **Os fundos de cenas vizinhas se distinguem:** a diferença de L entre duas cenas seguidas é de pelo menos 0,04 em OKLab. A odontologia usava três fundos a cerca de 3 pontos de L* um do outro, que se leem como um só. No outro extremo, o corte seco que muda o valor e o matiz ao mesmo tempo (ΔL de 0,35 ou mais e Δh de 45° ou mais, o "salto duplo") só entra desenhado, com emenda ou com motivo (`06-cor-forma-e-superficie.md`, seção 9.1). O Início de Andreia Meireles, em 08.11.2026, ia da capa escura ao azul com ΔL 0,49 e Δh 91°, medido por `../qualidade/regua/conferir-cor.mjs`.
- **O acento é escasso e tem função:** a ação, a luz da marca, o estado ao vivo. O acento em toda parte apaga a hierarquia.
- **A cor como luz:** o degradê com direção (de onde vem a luz da cena), o halo com queda, o reflexo no material, o grão que tira a cara de vetor. O degradê sem direção nem origem, aplicado igual em todo cartão, é a lavagem do kit de cartões de SaaS (C12; antes citada na C9, a fonte corrigida em 08.11.2026).
- **O contraste medido:** 4,5:1 no texto e 3:1 no texto grande e nos controles (`16-acessibilidade.md`); a régua mede.

### 5.1 · A cor, pelo que os premiados e os sistemas de design fazem

O estudo de 09.10.2026: nove premiados, lidos pelo CSS publicado, mais os sistemas de cor do Linear, do Stripe, do Material, do Radix, do Geist e da Apple. As fontes estão no fim deste documento.

1. **Poucas cores dominantes, cada uma com papel e área.**
   - **As cores-mestras:** um neutro claro, a cor da marca e uma tinta escura com o matiz da marca, e não `#111`, que é a marca C7. O Burrito Madre escreve o texto em marrom, não em preto.
   - **No total,** de quatro a seis cores nomeadas, cada uma com a origem registrada no material ou na foto do negócio [V].
   - **Nos premiados,** o par registrado no Awwwards é quase sempre uma estrutura de valor: em 15 páginas lidas em 08.11.2026 (dez Sites do Dia recentes e cinco de saúde), 12 registram um claro e um escuro; nenhuma registra uma complementar, e nenhuma registra três cores [V]. A terceira cor, quando existe, é detalhe.
   - **A conferência conta as cores:** os fundos distintos e a área de cada um, por `../qualidade/regua/conferir-cor.mjs`.
2. **A cor da marca em campo,** com pelo menos uma área de sangria total por página: uma cena, o rodapé ou a cortina de transição. O oliva do Tengile é o fundo do rodapé, a cortina entre as páginas e o estado ativo [FU].
3. **Os tokens por cena.** Cada cena redefine `--fundo`, `--tinta`, `--borda` e `--acento`, e o texto se inverte sozinho sobre o fundo escuro, como fazem o Studenterkilden e a Relume [V]. Onde e como o valor se inverte é decisão do mapa de valor (seção 5), com a emenda de cada passagem; o escuro costuma morar no começo, num clímax e no fim. REVISTO em 08.11.2026, pelo condutor: a regra "no campo de cor, o valor se inverte a cada duas ou três cenas", somada ao corte seco, gerou os seis cortes do Início de Andreia Meireles.
4. **O acento só no que é interativo:** a ação principal, o estado ativo, o foco e a seleção; nunca no texto corrido nem em peça inerte. No White Desert, o laranja marca só o que se toca; a Apple pede não usar a mesma cor para coisas diferentes [V].
5. **As rampas em OKLCH,** de 10 a 12 degraus, cada degrau com um papel fixo: o fundo, o componente, a borda, o sólido e o texto, como no Radix e no Geist [V].
   - **O hover** é o mesmo tom, com o L de 0,05 a 0,10 abaixo, pela cor relativa (`oklch(from var(--acao) calc(l - 0.08) c h)`).
   - **O modo escuro** troca o valor das variáveis, e não o componente.
   - **Numa rampa perceptual, o contraste se lê pelo número do degrau.** No Stripe, cinco degraus de distância garantem texto pequeno; no Material, uma diferença de tom de 50 garante 4,5:1 [V].
6. **O contraste.**
   - **A porta é o WCAG 2:** 4,5:1 no texto; 3:1 no texto de 24 px ou mais e nos controles. A régua mede.
   - **O APCA é a conferência, não a porta:** Lc 75 ou mais no corpo, 60 nos rótulos, 45 nos títulos. O algoritmo do WCAG 3 ainda não foi decidido (rascunho de 10.09.2026) [V].
   - **O meio-tom quente** (a terracota sobre creme, cerca de 3,5:1) só em texto de 24 px ou mais, ou como campo com texto claro e grande. Medido nos premiados: a terracota do Ballena sobre creme dá 3,60:1, e o marrom do Vander, 3,69:1.
7. **A luz só com motivo.**
   - **O degradê:** tem direção (de onde vem a luz) e é interpolado em OKLab ou OKLCH: o CSS Color 4 interpola os hexadecimais em sRGB, e as cores modernas em OKLab [V].
     - **O espaço de cor evita a zona cinza entre matizes distantes, mas não entre duas pontas quase neutras.** Aí, o que tira a névoa é a parada de croma (`06-cor-forma-e-superficie.md`, seção 9.1) [V: medido em 08.11.2026; `conferir-cor`, autoteste].
     - Com `in oklch`, o matiz anda pelo caminho mais curto (`shorter hue`, o padrão) e pode atravessar matizes inesperados: confira na captura.
   - **O grão:** `feTurbulence` a 5 a 10%, em `multiply` ou `soft-light` [FU].
   - **A sombra é luz:** de duas a cinco camadas, tingidas com o matiz do fundo, e nunca preto translúcido, que dessatura [V].
   - **O vidro:** de 10 a 25 px de desfoque, só sobre camada real (o cabeçalho, o menu, o diálogo) [V].
   - **O que é marca de IA:** o halo radial sem fonte de luz e o vidro sem camada por trás (C6, C10). A versão da marca passa nas cinco perguntas de `11-anti-ia.md`, seção 6.
8. **O trio "de IA"** (o creme, a serifa de alto contraste e a terracota) só quando a origem material está declarada. O Tandjung Sari e o Ballena foram premiados com essa família de cores, e nos dois a cor vem do lugar [V]. Na dúvida, o teste do pedido parecido (`11-anti-ia.md`, passo 3).

**Como conferir.**
- `node producao/qualidade/regua/conferir-cor.mjs --base=<endereço> --pagina=<cada página> --fundos=N --cortes=N`, com o site servido, a 1440 e a 390 px: os fundos distintos, a área de cada um, os saltos de L e de matiz entre as cenas e o tipo de cada emenda (corte seco, degradê, névoa, foto sobre a divisa), contra o mapa de valor (`../qualidade/02-regua.md`, seção 14). Só avisa, até a calibração;
- `node ferramentas/medir-cor.mjs material/capturas/<página>-1440.png` continua para a leitura do escuro, do claro, das viradas e da área com cor numa captura.

---

## 6. A interface no mundo da marca

**Regra.** Os componentes da interface (o botão, o vínculo, o cabeçalho, o menu, o cartão, o formulário, os números, os ícones) são desenhados para a marca, no mundo dela (seção 3), com todos os estados. A interface da base é andaime, como a composição (seção 8.1).

**O que o Atlas e a barbearia fazem** (inventário de 09.10.2026; o código em `../referencias/`):
- **O botão:**
  - **no Atlas,** a pílula de 48 px em bronze, com o texto em navy. No hover, o bronze clareia, com o brilho e a faixa de luz que cruza em 900 ms, só na entrada. Ao pressionar, `scale(.97)`; desabilitado, opacidade de 0,45 e o cursor `not-allowed`;
  - **na barbearia,** o latão de 56 px, com as letras que rolam e o ímã que anda até 7 px, e o reflexo em `skewX(−18°)` que cruza no hover.
- **O vínculo:** o sublinhado que acende no hover, com a seta que avança 3 px (no Atlas); o sublinhado de latão sempre visível (na barbearia).
- **O cabeçalho:** o vidro líquido do Atlas, que lê a cor de 13 pontos sob ele e troca a tinta, e recolhe ao rolar para baixo; a barra de vidro escuro da barbearia, com o ponto de latão sob o capítulo atual.
- **Os detalhes:**
  - a seleção de texto na cor da marca;
  - o foco de 2 px, afastado 3 px;
  - os algarismos tabulares;
  - o `text-wrap: balance`;
  - o toque sem o realce azul do sistema;
  - o esqueleto que pulsa no que carrega tarde.
- **A profundidade:** as sombras longas (no Atlas, `0 26px 70px` a 42%; na barbearia, `0 40px 80px` a 90%), o vidro e a refração, as caixas que recuam, o 3D por trás do vidro.

**O vínculo no texto corrido** (DECIDIDO em 10.11.2026, pelo condutor). No texto corrido de um site de cliente, o vínculo tem o sublinhado em repouso, desenhado pela marca (a espessura em `em`, o deslocamento de cerca de 0,3 em, a cor), e o hover o adensa: o vínculo distinguível sem a cor é o WCAG 1.4.1. O que é vício (seções 2 e 10) é o sublinhado de fábrica, e não o sublinhado.

### 6.1 · A interface, pelo que os premiados e os guias fazem

1. **O alvo:** 44 × 44 px no toque e 24 × 24 px em qualquer ponteiro (WCAG 2.5.8; Apple; Vercel) [V].
2. **Os seis estados de todo botão:**
   - **o repouso;**
   - **o hover:** só sob `(hover: hover) and (pointer: fine)` [V];
   - **o foco:** por contorno, e não só pela cor, por `:focus-visible`, nunca encoberto pelo cabeçalho preso [V];
   - **o pressionado:** em até 100 ms, com `scale(0.97)`;
   - **o desabilitado:** esmaecido, mas legível e focável, com `aria-disabled`;
   - **o carregando:** o rótulo fica, e o indicador aparece depois de 150 a 300 ms e dura pelo menos 300 a 500 ms, para não piscar [V].
3. **O vínculo:** o sublinhado com `text-underline-offset` de cerca de 0,3 em e a espessura em `em`, para acompanhar o zoom [FU].
4. **O cabeçalho.**
   - **O que recolhe:** volta quando o visitante sobe alguns pixels e entra em 300 a 400 ms (NN/g) [FU].
   - **O vidro:** só sobre o fundo de contraste garantido, como o do Atlas, que lê a cor sob ele; senão, opaco.
   - **A troca de cor conforme a cena:** pela variante de cena dos tokens ou pelo modo de mistura (a CRISP usa `mix-blend-mode: exclusion`) [V].
5. **A navegação.**
   - **Na mesa, os vínculos à vista:** a navegação escondida foi usada em 27% dos casos, contra 48% da visível, e deixou as tarefas pelo menos 39% mais lentas (NN/g, 179 pessoas) [FU].
   - **No celular,** até quatro vínculos à vista; acima disso, o menu de tela cheia com `overscroll-behavior: contain`.
6. **O formulário:**
   - o rótulo fora do campo;
   - a fonte de 16 px ou mais;
   - `autocomplete`, `inputmode` e `enterkeyhint`;
   - o mínimo de campos (`14-funcionalidades/02-formulario.md`) [V].
7. **O raio por hierarquia, e concêntrico.**
   - **O raio interno** é igual ao externo menos o recuo [V].
   - **A pílula** fica no botão, e o raio é menor no conteúdo; nunca o mesmo raio para tudo.
   - **Nos premiados de hotelaria,** o raio vai de 0 a 12 px. A forma é a da direção de arte de cada marca (o canto vivo, o arredondado, o chanfro ou a mistura com hierarquia; `06-cor-forma-e-superficie.md`); a preferência por cantos arredondados de 03.10.2026 vale para o site do Atlas (REVISTO em 08.11.2026, pelo condutor; `../estudos/2026-11-08-limitadores-e-conducao.md`, M-17).
8. **A sombra e a borda:** de duas a cinco camadas tingidas, com o deslocamento vertical maior que o horizontal; a sombra em camadas não se anima, e a borda é semitransparente. Nunca o filete fino com a sombra larga (C12) [V].
9. **Os detalhes.**
   - **Os números:** algarismos tabulares nos preços e nos horários.
   - **A rolagem:** `scrollbar-gutter: stable`, que evita o salto quando a barra aparece.
   - **A seleção de texto:** na cor da marca, só com contraste de 4,5:1 ou mais; nos premiados, a seleção na cor do acento reprovou (2,55 e 3,69:1).
   - **Os ícones:** com o peso do texto ao lado; nos símbolos da Apple, a fonte técnica, cada peso corresponde a um peso da fonte [V]. No site, o peso sai do `weight` do Phosphor ou do `strokeWidth` do Lucide, do Iconoir e do Heroicons; ele fica no `identidade.md` e entra por um componente só (`../03-da-identidade-ao-codigo.md`, seção 6.1). Os conjuntos, a licença e o pacote de cada um: `22-repertorio.md`, seção 2.
10. **As microinterações:**
    - de 100 a 300 ms;
    - a saída mais curta que a entrada;
    - o ease-out exponencial, como `cubic-bezier(.16, 1, .3, 1)` no White Desert e no Ballena e `(.19, 1, .22, 1)` no Tengile;
    - a origem no gatilho;
    - a escala inicial de 0,9 ou mais, nunca 0;
    - a mola com `bounce` de 0 a 0,15;
    - nada animado na ação frequente nem na do teclado;
    - o compositor por padrão (`09-movimento.md`, seção 5), interrompível, e o movimento reduzido sempre [V].

    Os tokens de `09-movimento.md`, seções 2 e 3, já cumprem isso.

**Tudo o que se toca responde, e cada papel do seu jeito** (`09-movimento.md`, seção 13): a ação, o vínculo, o item de lista, a peça, a imagem e a navegação, com a resposta que sai da matéria da marca. No Completo, toda cena tem pelo menos uma coisa que responde à mão além das ações.

**O sistema se repete; o momento, não.**
- **O que se repete dentro do site,** porque é coerência: o botão, o vínculo, o cabeçalho, a transição.
- **O que não se repete de uma página para outra:** o momento de cada página. Cada abertura de página interna tem o dispositivo que sai do conteúdo dela: o cardápio que se desdobra, o mapa que se desenha, a ficha que vira. O `h1` fixo é o sistema, e o momento sai de um dos dispositivos de `05-tipografia.md`, seção 6.0, item 5a (o display da página, a composição do `h1`, o `h1` com objeto, a cinética, a imagem como título), que não mudam o tamanho do `h1`; duas páginas vizinhas na navegação não usam o mesmo, e a ficha das aberturas do `identidade.md` e a tira de `ferramentas/fotografar.mjs --aberturas` o conferem (desde 10.11.2026). Uma entrada de título comum, discreta, pode ser do sistema, como a transição. Mas quando ela e a mesma revelação são o único movimento de todas as páginas e seções, é a marca M1, e o site parece uma página só, repetida.
- **O que não se repete dentro de uma página** (DECIDIDO em 14.10.2026, pedido do usuário: "parecendo que você está spamando os mesmos componentes"): o efeito e o molde. Nenhum efeito vai a toda seção, todo cartão, todo título ou toda ação, e nenhum molde abre e arruma todas as cenas; cada cena tem o seu momento. A regra e a contagem que a prova estão em `20-repeticao-dentro-do-site.md`.

**Objetivo.** A interface é o que o visitante toca. Quando ela é a da base repintada, o site inteiro parece modelo, por mais rica que seja a capa.

**Como conferir.**
- A tabela "O mundo da marca" do `identidade.md`, com cada componente traduzido.
- As capturas dos estados: o hover da ação, o foco, o menu aberto.
- A unicidade entre os sites (seção 7).

---

## 7. A unicidade: cada site com o seu mundo

**Regra.** Nenhum site copia de outro site do Atlas os componentes de identidade, o CSS de superfície, a escala, o vocabulário de classes ou as assinaturas:
- os sites de exemplo;
- o próprio Atlas;
- os clientes.

Os sites do Atlas se estudam pela técnica (como a luz anda, como a ficha vira) e se refazem para o mundo do site novo. As referências premiadas são outra coisa: são fonte da direção, pelo método de `12-inspiracao-e-referencias.md`, seção 6.2.

**O efeito pode repetir-se entre os sites** (DECIDIDO em 14.10.2026, `20-repeticao-dentro-do-site.md`, seção 1): a mesma mecânica, traduzida para a matéria de cada um. Esta seção veda a forma copiada; dentro de um site, o que se veda é a série.

**O que já se repetiu e não se repete mais:**
- **O rodapé com o nome em escala de cartaz.** A barbearia e o depósito já o têm, cada um no seu mundo (o selo que gira; a ficha em monoespaçada depois da faixa de sinalização). Repetido nos dois sites de 09.10.2026, virou cromo de modelo: nenhum site novo o usa.
- **A barra, o filete sob a aba, a chamada em placa e o trio "copiar, ver no mapa, como chegar"**, iguais na odontologia e no restaurante.
- **A escala com os mesmos valores entre dois sites do mesmo nicho** (a razão, o corpo e o degrau do `h1` iguais): a razão do caráter pode repetir-se, o conjunto não (desde 10.11.2026; o corpo e o degrau do `h1` na faixa de `05-tipografia.md`, seção 6.0, item 1).
- **A biblioteca de um site importada por outro** (o restaurante importava o horário da clínica).

**A impressão digital do código** (`npm run unicidade`; `../qualidade/11-design-e-anti-ia.md`, seção 9). A ferramenta mede quanto do CSS e dos componentes do site é igual ao de cada outro site, sem o que é de fábrica e com o prefixo das classes normalizado. Ela avisa a partir de 15% e reprova a partir de 30%. Calibração de 09.10.2026:
- **entre os três exemplos sem parentesco:** no máximo 11%;
- **o restaurante clonado da odontologia:** 31% do CSS e 19% dos componentes.

**Objetivo.** Na vitrine do Atlas, dois sites com a mesma interface provam que o Atlas vende modelo. Os três sites de exemplo de 01.10.2026 nasceram sem parentesco, a pedido do usuário ("deixe-os mais diferentes entre si"); os dois de 09.10.2026 nasceram um do outro.

**Como conferir.** `npm run unicidade` sem falha, na etapa 7 e antes de publicar, e o teste de unicidade das capas (`04-direcao-de-arte.md`, passo 9).

---

## 8. Como se constrói

### 8.1 · A base é andaime

**Regra.** Da base (`../base/`) ficam as **funções**:
- os componentes do horário, do endereço, do mapa e do WhatsApp;
- as páginas legais;
- os metadados, a régua e as ferramentas.

Nunca fica a **composição** nem a **interface**:
- a ordem das seções;
- a capa em duas colunas com o cartão à direita;
- o fundo claro único;
- a grade "o que não se faz aqui";
- o rodapé em três colunas;
- a pílula escura.

O conteúdo obrigatório (as ausências, o horário, o endereço) continua obrigatório; a forma dele sai do roteiro de cenas e do mundo da marca.

### 8.2 · O roteiro antes do código

**Regra.** Antes do primeiro componente, o `identidade.md` traz, aprovados com a direção de arte:
- **o mundo da marca:** o conceito numa frase e a tabela dos componentes;
- **a estratégia de cor;**
- **o roteiro de cenas** da página inicial;
- **o acabamento:** as sete camadas e os efeitos da identidade (`09-movimento.md`, seção 12).

O passe da mesa constrói cena por cena, pelo roteiro.

### 8.3 · As referências de código

**Regra.** Antes de construir um efeito, leia como as referências o fizeram (a mecânica, o desempenho, a acessibilidade) e refaça-o para o mundo do site novo. As técnicas e onde estão:

| Técnica | Onde estudar |
|---|---|
| A esfera da capa e os globos que giram | `../referencias/atlas/components/marca/esfera.tsx`, `components/ilhas/esfera-viva.tsx`, `components/ilhas/giro-do-globo.tsx` |
| O vidro líquido que troca de tinta e o cabeçalho que recolhe | `../referencias/atlas/components/ilhas/vidro-liquido.tsx`, `components/ilhas/cabecalho-retratil.tsx`, `app/vidro.css` |
| As caixas empilhadas que recuam | `../referencias/atlas/components/secoes/passos.tsx`, `components/ilhas/pilha-de-passos.tsx` |
| A chamada final: a cena, o grão e o reflexo | `../referencias/atlas/components/secoes/fim.tsx` |
| A faixa de luz e o brilho do botão | `../referencias/atlas/components/ui/button.tsx`, `app/vidro.css` |
| O orbe sob o cursor, a aresta de luz e o botão magnético | `../referencias/atlas/components/ilhas/luz-do-cursor.tsx`, `app/vidro.css` |
| O título que se compõe e as letras que rolam | `../referencias/atlas/components/secoes/capa.tsx`, `components/texto-rolante.tsx`, `app/movimento.css` |
| A faixa que corre, com as pontas apagadas | `../referencias/atlas/components/secoes/faixa.tsx` |
| O titânio do celular e a inclinação | `../referencias/atlas/components/aparelho/celular.tsx`, `components/ui/spell/tilt-card.tsx` |
| O palco 3D em WebGL (as fichas de latão) | `../referencias/sites-de-exemplo/components/ilhas/demos/palco-3d*` |
| As cenas ligadas à rolagem | `../referencias/sites-de-exemplo/components/ilhas/demos/cena-de-rolagem.tsx` |
| O selo que se desenha e gira; a faixa do poste; o latão | `../referencias/sites-de-exemplo/components/demos/barbearia/pecas.tsx`, `app/demos/barbearia/barbearia.css` |
| O grão do papel e a folha impressa | `../referencias/sites-de-exemplo/app/demos/nutricao/nutricao.css` |

**A mecânica se estuda; a forma não se copia** (seção 7). A ferramenta de unicidade compara também com `../referencias/`.

**As peças de terceiros** (desde 13.10.2026) estão no catálogo do kit (`../componentes/catalogo.md`), com a licença conferida para site vendido: dezenas de peças prontas por função, para trazer adaptadas ao mundo do site (`09-movimento.md`, seção 6.4). Valem as mesmas regras das referências:
- **a mecânica vem pronta, a forma sai da marca;**
- **a mesma peça,** adaptada do mesmo jeito em dois sites, conta na impressão digital do código.

### 8.4 · As rodadas de lapidação

**Regra** (revista em 08.11.2026, pelo condutor). Cada passe (a mesa, depois o celular) tem **no mínimo três rodadas de lapidação** depois de construído, e mais enquanto a distância até a direção aprovada e até as referências-alvo pedir. Em cada rodada:
1. **As capturas** pelo protocolo de `../qualidade/11-design-e-anti-ia.md`, seção 11.3: `node ferramentas/fotografar.mjs --movimento`, a densidade 2 na mesa e 3 no celular, uma por cena, a página inteira e a primeira tela, mais o hover da ação; os recortes 1:1 das fotos (`node producao/qualidade/regua/conferir-imagem.mjs --recortes=<pasta>`); a tira de quadros do movimento.
2. **A vitrine ao lado:** as capturas do quadro de referências premiadas do projeto (`identidade.md`, o quadro de referências), com as notas do júri; e só elas, sem os sites do Atlas.
3. **Os três críticos de fora** (seção 8.5).
4. **As dez maiores distâncias, cada uma com a proposta,** ordenadas pelo ganho estimado no júri: cada marca com a ficha da troca (`11-anti-ia.md`, passo 6); cada distância com duas ou três propostas e a recomendada, a camada do acabamento e a seção deste documento; o que acrescentar ou elevar, e não só o que corrigir; e a lista do que está no nível e fica, protegida na rodada seguinte.
5. **A troca,** e o registro da rodada em `registros/lapidacao.md`: as fichas, a nota do painel (a média e a faixa por critério), o desvio de calibração de cada crítico, o que mudou, com as capturas de antes e de depois, e a comparação às cegas de cada troca e de cada retirada.

**Objetivo.** O Atlas chegou ao nível dele em mais de dez rodadas de pedido do usuário, de 01 a 05.10.2026, entre elas a dos efeitos de identidade que tinham saído e voltaram ("coloque de volta"; as decisões do `CLAUDE.md` do repositório do Atlas). Um passe só entrega o rascunho do premium, não o premium. Mas a rodada que só tira empobrece: em vinte rodadas, o site de Andreia Meireles perdeu peças a cada crítica e saiu "liso" (`11-anti-ia.md`, princípio 9).

### 8.5 · Os críticos de fora

**Regra** (REVISTO em 08.11.2026, pelo condutor: "Veja como melhorar o crítico de IA, de qualidade e da direção de arte, para que a avaliação seja a mais justa possível"; antes, um crítico só, instruído a ser "duro" e a não elogiar). A avaliação do acabamento é de **três críticos de fora**, cada um num agente novo, sem o histórico da construção, sem as notas anteriores, sem a nota que se espera e sem o nome de quem construiu:
- **o crítico de IA,** em duas instâncias: as marcas, cada uma com a ficha da troca;
- **o crítico de qualidade,** em duas instâncias: os defeitos, a imagem, o movimento e o acabamento que falta;
- **o crítico de direção de arte,** num painel de três, calibrado contra as âncoras do júri do Awwwards: a nota, com a média e a faixa.

Quem construiu não julga o próprio site sozinho. **Quem julga também não sabe de onde veio a solução** (desde 10.11.2026, pelo condutor; correção P1): o pedido não diz se a tela, a rota ou a troca veio de quem desenhou, de um crítico anterior ou do condutor; o subagente que propôs uma solução nunca a julga, e cada rodada usa agentes novos; todo parecer abre com a linha "Modelo: <nome e versão>" (`../qualidade/11-design-e-anti-ia.md`, seção 11.4, itens 1 e 6). Os críticos recebem:
- as capturas do site pelo protocolo de `../qualidade/11-design-e-anti-ia.md`, seção 11.3;
- as capturas das referências-alvo do quadro do projeto (de três a cinco premiadas, com o prêmio e a nota do júri de cada uma), e só elas;
- **como referência fixa,** o caderno da direção aprovado pelo condutor (`04-direcao-de-arte.md`, passo 6.4: as telas-chave, o sistema e os doze critérios de aprovação), o `identidade.md` aprovado (o mundo da marca, o mapa de valor, a escala, a grade, as composições de cena) e a lista "Decidido" do `decisoes.md`: o crítico mede a distância até elas, e não segue o apontamento da rodada anterior;
- este documento, `11-anti-ia.md` (seções 5, 5.11 e 6), `12-inspiracao-e-referencias.md` (seções 3.6 e 3.7) e a contagem de cada efeito e de cada molde por página (`20-repeticao-dentro-do-site.md`, seção 3).

E respondem, cada um no seu papel (os textos prontos estão em `../qualidade/11-design-e-anti-ia.md`, seção 11.6):
1. onde o site está abaixo da direção aprovada e das referências, cena por cena, e o que falta em cada uma das sete camadas, sempre com duas ou três propostas e a recomendada;
2. se o site é mínimo (a redução com elevação) ou vazio, pelos seis princípios de `12-inspiracao-e-referencias.md`, seção 3.6;
3. o que é genérico ou se repete em série, com a ficha da troca de cada marca (`11-anti-ia.md`, passo 6), e o que foi copiado, na forma, de outro site do Atlas ou de uma referência;
4. a cor: a página em tons de cinza lê como estrutura (onde está o escuro, e por quê)? Alguma cor aparece uma vez, em área grande, sem eco nem ponte? Algum corte junta o salto de valor e o de matiz? A paleta conversa com a luz das fotos?
5. o que acrescentar: as adições de maior ganho no júri, com a referência que as mostra;
6. o que está no nível e fica, com a prova;
7. a nota do júri (só o painel de direção de arte), com a média, a faixa e o desvio de calibração;
8. a pergunta de teto (só o painel, à parte das notas e sem meta): o que separa a direção das âncoras de criatividade 8 ou mais (desde 10.11.2026; `../qualidade/11-design-e-anti-ia.md`, seção 11.6.3, item 9).

**Nenhum apontamento sem proposta.** A proposta que muda a direção aprovada ou desfaz um item "Decidido" vai ao condutor como "proposta de direção", e não à rodada; desfazer um item decidido só entra na rodada com defeito demonstrado (o contraste abaixo da lei, por exemplo). O "Não elogie" e o "duro" do pedido antigo saíram: o crítico diz o que está no nível e fica, e é exigente na proposta, e não no tom.

**Objetivo.** Os dois sites de 09.10.2026 passaram nas avaliações feitas por quem os construiu. O creme, o kit de cartões e o esqueleto da base estavam nas capturas, mas quem construiu não os via. Em 08.11.2026, o site de Andreia Meireles mostrou o outro lado: um crítico só, sem âncora, sem a direção como referência fixa e instruído a não elogiar fez cada rodada tirar, e críticos sucessivos pediram coisas opostas, o ramo em três formas e, depois, um desenho de folha só (`../estudos/2026-11-08-anti-ia-e-criticos.md`, seção 5.1). A crítica específica e positiva é a mais útil para quem desenha (Yuan et al., CSCW 2016, https://doi.org/10.1145/2818048.2819953) [V], e a crítica de vários avaliadores, agregada, se aproxima da do especialista (Luther et al., CSCW 2015, https://doi.org/10.1145/2675133.2675283) [V].

**O custo e o mínimo.** Cada rodada passa de um crítico a sete agentes (dois de IA, dois de qualidade, três de direção de arte), mais a comparação às cegas de cada troca. Onde o tempo apertar, o mínimo é o painel de três de direção de arte com a calibração: é ele que dá a nota e protege a direção.

### 8.6 · O teste da vitrine (o protocolo)

**Regra.**
1. **As capturas:** a capa e duas páginas internas, a 1440 px e depois a 390 px, com o movimento normal, pelo protocolo de `../qualidade/11-design-e-anti-ia.md`, seção 11.3.
2. **A vitrine:** lado a lado com as referências-alvo do quadro do projeto (de três a cinco premiadas, do repertório, o Awwwards primeiro), e só com elas: nem o site do Atlas nem os sites de exemplo (REVISTO em 25.11.2026, pelo condutor). O piso é a média 6,5 do painel, a da Menção Honrosa (`../qualidade/11-design-e-anti-ia.md`, seção 11.2). O veredito traz as quatro notas do júri dadas pelo painel de direção de arte, com a média e a faixa, e a distância até cada referência (`12-inspiracao-e-referencias.md`, seção 3.7).
3. **O veredito,** com o nome e a data: "na faixa das referências", "acima do piso e abaixo das referências" ou "abaixo do piso"; e as distâncias, cada uma com a proposta.
4. **Quem julga:** o condutor, e, antes dele, o painel de direção de arte, com a nota contra as âncoras do júri e a faixa.
5. **"Pendente" não abre a porta.** Sem o veredito, o passe não termina.

### 8.7 · O celular

A assinatura aparece na primeira tela do celular, na versão de toque (`09-movimento.md`, seção 11). A cerâmica da odontologia de 09.10.2026 saía da primeira tela abaixo de 1024 px, e o celular ficava só com o texto.

### 8.8 · A construção em partes, por contrato

**Regra.** Quando uma construção se divide entre agentes (um redesenho, várias páginas de uma vez), as etapas são separadas, e quem faz uma não faz a outra:
1. **O contrato antes do código.** Um documento só, com cada decisão ligada ao arquivo que a cumpre, o dono de cada parte, o que cada um pode tocar, os limites medidos e os testes. Ele passa por crítica antes de valer. Onde o contrato e a decisão divergem, vale a decisão, e a divergência se registra.
2. **Os patches por parte sobre uma árvore fixa.** Uma parte comum primeiro (o sistema); depois, cada parte numa cópia própria, a partir da mesma árvore, entregando um patch. Nenhum arquivo aparece em dois patches.
3. **A integração.** Um só junta tudo (`git apply --3way`, na ordem do contrato), apaga os órfãos, compila e roda a régua dos quadros no site montado, com a máquina sem outro Chrome. Cada corte de desempenho nasce de uma hipótese medida em A/B intercalado.
4. **A crítica,** sem consertar nada: as portas do `../qualidade/15-revisao-do-impeccable.md`.
5. **A conferência das decisões,** sem consertar nada: cada decisão do aprovador, contra o site servido.
6. **A revisão do código,** sem consertar nada: segue o código ligado ao patch, e confere o que usa o componente comum (as demos, onde houver), o deploy sem `.git` e os segredos.
7. **Os consertos,** reproduzidos antes de agir e medidos de novo. O que muda decisão ou mundo aprovado vai ao aprovador.

**Objetivo.** No primeiro redesenho feito assim (01.11.2026), a integração não teve conflito nenhum; e as três etapas separadas acharam o que ela não via: a contagem que passava sem as passivas se verem, o texto contra a fonte e o componente comum que quebrou as demos.

**Varia por.** Um site novo de um agente só segue o roteiro (`../01-roteiro-da-sessao.md`); este método entra quando há partes em paralelo.

**Como conferir.** O patch se aplica numa cópia limpa e dá a árvore que foi medida.

---

## 9. O que o plano restringe

**Regra.** O toque Atlas é de todo plano:
- **o mundo da marca;**
- **as cenas;**
- **a estratégia de cor;**
- **a tipografia de exibição;**
- **a matéria, a luz e a profundidade;**
- **a imagem construída;**
- **os efeitos da identidade;**
- **a assinatura da capa em movimento;**
- **a técnica de movimento e o 3D** (desde 08.11.2026): o plano muda quantas cenas são coreografadas, e não a técnica;
- **a inclinação e o vidro;**
- **a entrada orquestrada;**
- **as transições;**
- **as passivas** (`09-movimento.md`, seção 14);
- **o nível de site premiado** (seção 4.2);
- **a interface no mundo da marca;**
- **o detalhe.**

**O plano decide a quantidade, nunca a técnica** (DECIDIDO em 08.11.2026, pelo condutor: a esteira não pode limitar "a direção criativa [...] dentro dos clientes"; REVISTO em 08.11.2026, pelo condutor, a tabela de 09.10.2026, que guardava a cena ligada à rolagem, o objeto em WebGL e as interações de conteúdo para os planos de cima). A técnica de movimento, o 3D, a rolagem ligada, a cena presa e o gesto são da direção de arte, em todo plano (`09-movimento.md`); o que o cliente compra ao subir continua visível: mais páginas, mais cenas coreografadas, a peça-assinatura sob medida, as funcionalidades e a fotografia.

O plano restringe só:

| O que o plano restringe | [E] | [P] | [C] |
|---|---|---|---|
| As cenas com movimento sob medida na página inicial (a rolagem ligada, a cena presa, o 3D, o Rive, o Lottie, o vídeo), com qualquer técnica da lista aprovada (`13-tecnologia-e-estrutura.md`, seção 10.0) | Até duas | Até quatro | Sem limite |
| A peça-assinatura sob medida (`14-funcionalidades/08-peca-assinatura.md`) | — | — | ✓ |
| A galeria de deslizar | — | ✓ | ✓ |
| O estado ao vivo e a resposta à ação útil (copiar, espera) | — | ✓ | ✓ |
| As funcionalidades do ofício | — | Uma | Duas |
| As páginas | Até três | Até seis | Sem limite |
| A fotografia | A do cliente, pela régua da imagem (`../qualidade/02-regua.md`, seção 13) | A sessão guiada | A sessão ampliada e o vídeo |

Os números de cenas são um ponto de partida comercial, sem medida, a fixar pelos sócios.

> **DEPENDE DOS SÓCIOS.** A ata v3.0, IV.2.1, "O que cada plano entrega", linha "Movimento", diz: "Revelação e transições" (Essencial); "Galeria, vidro e navegação viva" (Profissional); "Camada completa" (Completo) (RATIFICADO EM 08.10.2026). A tabela acima é a regra da esteira desde 08.11.2026, por decisão do condutor, e vai à próxima reunião dos três sócios, com a proposta de `../estudos/2026-11-08-limitadores-e-conducao.md`, seção 7.2; a divergência está registrada em `13-tecnologia-e-estrutura.md`, seção 9.1. **Até a revisão da ata pelos três sócios, vale o texto da ata nos contratos em curso.**

O material de cada nicho (o azulejo, a louça, o latão, a cerâmica) é de todo plano (`nichos/README.md`). A tabela do movimento está em `09-movimento.md`, seção 4.

**Objetivo.** O cliente do Essencial compra um site pequeno com o acabamento do Atlas; o do Completo compra o site grande, que trabalha pelo negócio e se move com o visitante. A diferença se vê na vitrine, sem que o Essencial pareça inacabado.

---

## 10. Os vícios de 09 e de 14.10.2026 (não repetir)

| Vício | Onde apareceu | A regra |
|---|---|---|
| O esqueleto da base, repintado | Os dois sites | Seção 8.1 |
| A página inicial como documento empilhado | Os dois | Seção 4 |
| O claro sem cor, sem escala de cartaz e sem textura | Os dois | Seção 5 |
| A escala que cai depois da capa (h2 de 47 a 53 px) | Os dois | Seção 4, item 4 |
| A assinatura só na capa; fora da primeira tela no celular | Os dois | Seções 7 e 8.7 |
| A interface da base: a pílula, o sublinhado, as placas iguais, a fila de cartões | Os dois | Seção 6 |
| O clone de um site para o outro | O restaurante | Seção 7 |
| O rodapé com o nome em escala de cartaz, tirado da barbearia e do depósito | Os dois | Seção 7 |
| A mesma entrada e a mesma revelação em todas as páginas e seções | Os dois | Seção 6 |
| A curva que ultrapassa o destino (a lousa que "pendura", 1,3) | O restaurante | `09-movimento.md`, seção 3 |
| O material mais característico guardado para o Completo (o azulejo) | O restaurante | Seção 9 |
| A vitrine "pendente", ou feita contra um site do Atlas no lugar do repertório | Os dois | Seção 8.6 |
| Quem construiu também julgou | Os dois | Seção 8.5 |
| A retirada sem substituição: cada rodada tirou, e o site saiu "liso, enxuto, sem atrativo" | O site de Andreia Meireles, rodadas 1 a 20 (08.11.2026) | `11-anti-ia.md`, princípio 9 e passo 6 |
| O crítico sem âncora, instruído a não elogiar, sem a direção como referência fixa: críticos sucessivos pediram coisas opostas, e a meta de "8 em tudo" era a do Site do Ano | O site de Andreia Meireles, rodadas 10 a 19 | Seção 8.5; `../qualidade/11-design-e-anti-ia.md`, seção 11 |
| As capturas a 1× e em JPEG: a foto da capa ampliada 2,25× numa tela de densidade 2, sem que ninguém visse | O site de Andreia Meireles | `../qualidade/11-design-e-anti-ia.md`, seção 11.3; `../qualidade/02-regua.md`, seção 13 |
| A inversão de tema a intervalo fixo: seis cortes secos e um salto duplo no Início | O site de Andreia Meireles | Seção 5; `../qualidade/02-regua.md`, seção 14 |
| O mesmo efeito em série dentro do site (toda seção, todo cartão, todo título, toda ação); depois de corrigido, o mesmo molde de seção ou de cena | Os sete sites do Atlas, em 14.10.2026 | `20-repeticao-dentro-do-site.md` |
| Muitas peças boas e pequenas, e nenhuma cena que tome a tela | O site do Atlas, em 01.11.2026 | Seção 4.2 |
| As passivas contadas, mas fora da vista | O site do Atlas, em 01.11.2026 | `09-movimento.md`, seção 14 |

---

## 11. Lista de conferência

- [ ] O conceito numa frase e a tabela "O mundo da marca", com cada componente traduzido; o teste da troca de pele.
- [ ] O mapa de valor desenhado e medido (`conferir-cor`, `../qualidade/02-regua.md`, seção 14): os fundos e os cortes dentro do orçamento; nenhum salto duplo sem motivo; nenhuma névoa; os fundos de cenas vizinhas com ΔL de 0,04 ou mais.
- [ ] O roteiro de cenas aprovado antes do código: uma ideia por cena; duas cenas seguidas mudam duas de quatro coisas; o evento tipográfico em toda cena; uma cena de sangria além da capa.
- [ ] A assinatura em três cenas ou mais e na primeira tela do celular.
- [ ] O nível de site premiado (seção 4.2): a abertura com o lugar ou o ofício, o título como imagem, a assinatura que atravessa a página, nenhum trecho que pareça documento, o lado a lado com as referências-alvo do quadro do projeto; nenhuma referência da Apple como modelo. Se o nicho admitir, o código da seção 4.3.
- [ ] As passivas onde um objeto do ofício as pede, sem cota (`09-movimento.md`, seção 14); a cobertura, lida como aviso.
- [ ] A interface no mundo da marca, com todos os estados; o vocabulário de interação, uma resposta por papel; no Completo, algo que responde à mão em toda cena; o momento de cada página, sem a mesma entrada em todas; nenhum efeito nem molde em série, com a contagem por página (`20-repeticao-dentro-do-site.md`).
- [ ] Três rodadas de lapidação em cada passe, no mínimo, com os três críticos de fora (o painel de direção de arte calibrado), a ficha da troca de cada marca, nenhuma retirada sem prova e o registro com a nota, a faixa e o que fica.
- [ ] As capturas a densidade 2 na mesa e 3 no celular, os recortes 1:1 das fotos e a régua da imagem sem falha (`../qualidade/02-regua.md`, seção 13).
- [ ] O teste da vitrine com o veredito, nunca "pendente": as referências-alvo do repertório como alvo, a Menção Honrosa (6,5) como piso.
- [ ] `npm run unicidade` sem falha.
- [ ] O plano: só as restrições da seção 9 (a quantidade, nunca a técnica).

---

## 12. O site do Atlas desde 14.11.2026: as regras próprias revogadas

**DECIDIDO em 14.11.2026, pelo condutor** ("Quero revogar as regras antigas do atlas e manter ele atualizado, mas [...] quero que a estrutura do atlas continue do jeito que está, apenas quero enriquecer e ajeitar fatores dentro dele, deixando mais identitário [...] e mantenha as fontes ditas, e as marcas atuais").

**Precedência.** O site do Atlas segue o kit comum, como um site de marca do plano Completo. Onde um documento do kit disser "no site do Atlas vale, continua, mantém ou fica" uma regra mais estrita que a comum, vale esta seção; o texto antigo fica como histórico.

**Revogadas no site do Atlas:**
- a ata v3.0, V.1, na letra "uma sans só (Inter, SF ou Geist) e fundos slate" (D14 dos limitantes de design); a ratificação na ata fica com os sócios;
- o teto de duas famílias e a fonte de sistema como alternativa;
- os cantos arredondados e a simetria como preferência obrigatória: passam a ser escolha da direção, peça a peça;
- a regra 3 das Diretrizes no Atlas (fundo liso, nenhum degradê decorativo novo, sombra só curta): vale a superfície comum (06, seções 2.1 e 9.2);
- "nada ligado à rolagem" e "nada preso": valem as técnicas comuns (09, seção 15), com a versão reduzida e os 60 quadros;
- o teto de peso (180 KB de script, 90 KB de fontes, 1,5 MB): o Atlas mede como os sites de marca, e reprova a barreira do travamento (`ferramentas/regua/regua.mjs`, `ORCAMENTOS.atlas`);
- "celular primeiro": a mesa antes do celular, em dois passes (00, seção 5);
- "nível Apple": o alvo são os premiados (seção 1), como em todo site; a regra de 03.11.2026 da seção 4.2 sai.

**Constantes (não mudam sem novo pedido):**
- **a estrutura:** as sete páginas, as seções de cada uma e a ordem delas; o redesenho enriquece por dentro (matéria, luz, tipografia, cor, movimento, detalhe), sem trocar a arquitetura;
- **as fontes:** Archivo Black, Archivo e Inter (decisão de Gabriel Ribeiro Ota Yida, 05.10.2026; 05, seção 2.1);
- **as marcas:** o logotipo, o globo, a esfera de arame e a paleta navy, creme e bronze do manual v3.1;
- **a voz:** o registro impessoal da casa (10, seção 1.1);
- **a página no topo** em toda chegada (13, seção 3.7, regra 9), e a rolagem com o Lenis (09, seção 15.3), com "Reduzir movimento" no rodapé (14-funcionalidades/01, seção 15);
- **os sites de demonstração** (`/demos`) não mudam com o site do Atlas.

**O que entrou no mesmo dia** (`decisoes` no 99, seção 23): o Next 16.4.5 com as versões fixas; a troca de página pela entrada por CSS (sem `<ViewTransition>`); o "Reduzir movimento"; a régua do kit em `ferramentas/regua/`.

## Fontes citadas

- O inventário do acabamento do site do Atlas e da barbearia, e o diagnóstico da construção da odontologia e do restaurante de 09.10.2026, feitos por agentes sem o histórico, sobre o código do `web/` e da cópia de implantação [FU].
- A medição de cor e de valor das páginas iniciais (OKLab, a partir das capturas a 1440 px), 09.10.2026 [FU].
- A régua (`../qualidade/02-regua.md`): a razão do título, 08 e 09.10.2026.
- A ferramenta de unicidade (`../base/ferramentas/unicidade.mjs`), calibrada em 09.10.2026.
- Os estudos de 08.11.2026: `../estudos/2026-11-08-anti-ia-e-criticos.md` (os críticos e a troca), `../estudos/2026-11-08-referencias-e-menos-e-mais.md` (as referências e o "menos é mais"), `../estudos/2026-11-08-cor-e-harmonia.md` (o mapa de valor) e `../estudos/2026-11-08-limitadores-e-conducao.md` (o plano e a técnica).
- Yuan et al., a crítica de design com rubrica, CSCW 2016: https://doi.org/10.1145/2818048.2819953; Luther et al., a crítica agregada, CSCW 2015: https://doi.org/10.1145/2675133.2675283.
- O estudo de cor, interface e composição de 09.10.2026, feito por um agente sobre as fontes primárias e o CSS e o HTML publicados de nove premiados, sem a página renderizada:
  - **cor:**
    - Evil Martians, "OKLCH in CSS": https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl;
    - Linear, "How we redesigned the Linear UI": https://linear.app/now/how-we-redesigned-the-linear-ui;
    - Stripe, "Designing accessible color systems": https://stripe.com/blog/accessible-color-systems;
    - Radix Colors: https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale;
    - Vercel Geist: https://vercel.com/geist/colors;
    - APCA: https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell;
    - W3C, WCAG 3.0 (rascunho de 10.09.2026): https://www.w3.org/TR/wcag-3.0/;
    - Apple HIG, Color e Materials: https://developer.apple.com/design/human-interface-guidelines/color;
    - Josh W. Comeau, sombras e degradês: https://www.joshwcomeau.com/css/designing-shadows/ e https://www.joshwcomeau.com/css/make-beautiful-gradients/;
    - CSS-Tricks, "Grainy Gradients": https://css-tricks.com/grainy-gradients/;
    - Relume, esquemas de cor: https://resources.relume.io/resources/docs/understanding-color-schemes-with-relume;
    - Anthropic, skill `frontend-design`: https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md;
    - Impeccable: https://impeccable.style/slop;
  - **interface:**
    - Rauno Freiberg, "Invisible Details of Interaction Design": https://rauno.me/craft/interaction-design;
    - Emil Kowalski: https://emilkowal.ski/ui/7-practical-animation-tips;
    - Vercel, Web Interface Guidelines: https://vercel.com/design/guidelines;
    - NN/g:
      - duração da animação: https://www.nngroup.com/articles/animation-duration/;
      - estados do botão: https://www.nngroup.com/articles/button-states-communicate-interaction/;
      - cabeçalho preso: https://www.nngroup.com/articles/sticky-headers/;
      - menu escondido: https://www.nngroup.com/articles/hamburger-menus/;
    - W3C, alvo mínimo (2.5.8) e aparência do foco (2.4.13);
    - Cloud Four, raios concêntricos: https://cloudfour.com/thinks/the-math-behind-nesting-rounded-corners/;
    - Motion, mola: https://motion.dev/docs/spring;
  - **composição:**
    - NN/g, "Scrolling and Attention": https://www.nngroup.com/articles/scrolling-and-attention/;
    - Utopia, tipo fluido: https://utopia.fyi/blog/designing-with-fluid-type-scales/;
    - os nove premiados: https://www.awwwards.com/websites/restaurant-hotel/, com as páginas de cada um (Tengile Malamala, White Desert, Vander, Tandjung Sari, Studenterkilden, Ballena, Burrito Madre, CRISP e South Cliff Dental Group).
