---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "A quarta parte do estudo de 10.11.2026 sobre a percepção premium dos sites da esteira."
---

# 04 · A percepção premium: a evidência e as lacunas da esteira (10.11.2026)

**O que é.** A quarta parte do estudo de 10.11.2026 sobre a percepção premium dos sites da esteira. As outras três (os conceitos de tipografia e
de interface, as regras de animação e os fundos) ficaram com outros agentes. Esta parte cobre:
- **A.** o que se sabe, na fonte, sobre a atenção, o valor percebido e a recomendação;
- **B.** as lacunas da esteira fora das três listas, que limitam a nota.

**A medida.** A nota Atlas: o júri do Awwwards (design 40, usabilidade 30, criatividade 20, conteúdo 10), calibrada por
`nota Atlas = 9 + 2 × (júri − 7,7)` (`../../qualidade/11-design-e-anti-ia.md`, seção 11.8). Um ganho de 0,05 no júri vale 0,1 na nota Atlas.

**O método.**
- Cada fonte foi aberta em 10.11.2026: o resumo, ou o texto, quando estava aberto.
- O que não abriu está marcado como **não conferido**.
- O site da cliente (`app/`, `components/`, `direcao/`) foi só lido. As três telas da direção combinada (`material/direcao/combinada/03-inicio-capa@2x.png`,
  `10-onde@2x.png` e `12-agendar@2x.png`) foram vistas a dpr 2.
- As capturas de três sites premiados do nicho foram feitas no Chrome (1440 × 900) e ficaram fora do projeto.

**As classes.**

| Classe | O que é |
|---|---|
| **[PP]** | Estudo revisado por pares |
| **[PM]** | Pesquisa de mercado ou de fornecedor, com dados próprios |
| **[HC]** | Heurística de consultoria (NN/g, Google), com observação, sem controle experimental |
| **[OP]** | Opinião ou prática declarada |

Em cada número, entre parênteses: **esp.** (dado medido e publicado na fonte), **heur.** (regra prática) ou **opin.** (estimativa ou juízo,
inclusive os do painel do Atlas).

---

## Parte A · A evidência

### A1. A primeira impressão em ~50 ms

**O princípio.** O apelo visual de uma página se forma em uma fração de segundo e se mantém.

**A evidência.**
- **Lindgaard et al. (2006)** [PP]: três estudos. As notas de apelo visual dadas a 50 ms se correlacionaram fortemente com as dadas a
  500 ms (esp.): "visual appeal can be assessed within 50 ms" [1].
- **Lindgaard et al. (2011)** [PP]: com os mesmos estímulos e o mesmo tempo, os juízos de confiabilidade e de usabilidade percebida também
  são "largely driven by visual appeal". Eles são, porém, processados de modo "qualitativamente diferente" e dependem de outros atributos
  visuais [2].
- **Tuch et al. (2012)**, no resumo do Google Research [HC sobre PP]: entre 17 e 50 ms (esp.), a página de baixa complexidade e alta
  prototipicidade (com cara de site do gênero) é julgada mais bonita. A complexidade alta piora a nota mesmo no desenho familiar, e o desenho
  pouco típico piora mesmo quando simples [3].

**A faixa em que vale.**
- Vale para capturas paradas, vistas de relance, sem tarefa.
- Não mede a conversão, a marcação nem a lembrança uma semana depois.

**O que muda por público e dispositivo.**
- A prototipicidade é relativa ao gênero: o "típico" de um consultório não é o de um estúdio premiado.
- Não foi achado estudo de 50 ms em celular (**não conferido**).

**Quando a regra se quebra.** Quando a pessoa chega com intenção forte, como a indicação de uma amiga pelo WhatsApp. Aí o conteúdo pesa mais
(A8, Sillence).

**O que a esteira já tem.** Cita Lindgaard e Tuch (`11-anti-ia.md`, seção 1.3; `07-composicao.md`, seção 1). Pede o título e a ação legíveis
no primeiro quadro (`09-movimento.md`, linha da entrada da capa). A conferência confirma as duas citações.

**O veredito: beneficia, com uma condição.** O primeiro quadro pintado é a impressão. A capa precisa estar composta inteira no primeiro
quadro (a imagem, o título, a ação), e não só legível: uma entrada que começa do vazio entrega ao visitante, nos primeiros 50 ms, um papel em
branco.

### A2. O efeito estética-usabilidade

**A evidência.**
- **Kurosu e Kashimura (1995)** [PP, resumo estendido do CHI]: 26 leiautes de um caixa eletrônico, avaliados por 252 pessoas (esp.). A
  usabilidade aparente é "strongly affected by the aesthetic aspects rather than the inherent usability" [4].
- **Tractinsky, Katz e Ikar (2000)** [PP]: um caixa eletrônico simulado. A estética afetou a percepção de estética e de usabilidade depois do
  uso; a usabilidade real não teve esse efeito [5].
- **Tuch et al. (2012)** [PP]: 80 participantes, quatro versões de uma loja, com a estética e a usabilidade manipuladas em separado (esp.).
  - A estética **não** afetou a usabilidade percebida, nem antes nem depois do uso.
  - A usabilidade ruim **baixou** a nota de estética depois do uso, pela frustração.
  - Nas palavras dos autores, "what is beautiful is usable" pode se inverter [6].
- **NN/g (Moran, 2024)** [HC]: a beleza faz perdoar problemas pequenos, não grandes. Um participante elogiou as fotos de tela cheia e, depois
  de falhar nas tarefas, passou a achá-las incômodas [7].

**A faixa em que vale.** Vale para a primeira impressão e para tarefas curtas. Numa tarefa com atrito real, como uma marcação que falha, o
efeito se inverte.

**O veredito: beneficia, com uma condição.** A estética não compra a usabilidade. A esteira já aprendeu isso no protótipo de Agendar, em que os
críticos acharam o botão que não recebia o clique (`../2026-11-09-a-esteira-nova.md`, seção 9, item 6). O acabamento entra depois do fluxo
provado, nunca no lugar dele.

### A3. A credibilidade pelo design (Stanford, Fogg et al., 2003)

**A evidência.**
- **Fogg et al. (2003)** [PP, DUX]: 2.684 pessoas compararam dois sites reais do mesmo tema; 100 sites ao todo, em dez categorias.
  - **A aparência é o que mais se comenta:** o "design look" aparece em **46,1% dos comentários** (esp.). É fração de comentários, como a
    esteira já diz. O relatório da Consumer WebWatch escreve "nearly half of all consumers", que mistura as duas leituras; vale o resumo
    revisado [8][9].
  - **Na saúde, um pouco menos:** a fração cai para **41,8%** (esp.). Os especialistas em saúde do estudo paralelo deram mais peso à
    profundidade e à qualidade da informação [9].
  - **O polido demais também custa:** os sites "slick" receberam comentários negativos, como "It looks like it's designed by a marketing
    team" [9].
  - **Um limiar, segundo os autores:** depois que o site passa do "professional look", entram os outros critérios. É uma especulação deles,
    escrita como tal [9].

**O que muda por nicho.** Na saúde, o design é a porta de entrada, e o conteúdo decide. O "polido de agência" pode virar suspeita (A8).

**O veredito: beneficia até o limiar profissional.** Acima dele, o ganho vem do conteúdo e da verdade, e não de mais polimento. Isso sustenta a
regra de não inventar e a de não usar a estética de anúncio.

### A4. A regra pico-fim aplicada à marcação

**A evidência.**
- **Kahneman, Fredrickson, Schreiber e Redelmeier (1993)** [PP]: a mão em água a 14 °C por 60 s, contra 60 s mais 30 s com a água subindo a
  15 °C.
  - O resultado: "a significant majority" escolheu repetir o ensaio mais longo [10].
  - Os 80% que a NN/g cita não estão no resumo; não foram conferidos no texto [11].
- **Alaybek et al. (2022)** [PP, metanálise, OBHDP]: o efeito pico-fim é "large and robust" e mais forte que o da duração, do começo e da
  tendência [12].
  - O número publicado: na tese que deu origem à metanálise, r = 0,57, com 85 estudos de pico e 95 de fim (esp.; resumo da tese [13]).
  - A conferir: o número da versão publicada não foi lido (**não conferido**).
- **Cockburn, Quinn e Gutwin (2015)** [PP, CHI]: duas sequências de interface com o mesmo esforço total (25 controles em cinco páginas).
  Mudar só o pico ou só o fim não mudou a preferência; mudar os dois juntos mudou [14].

**A faixa em que vale.** Na memória de uma experiência que tem começo e fim. Uma marcação de consulta é exatamente isso.

**Quando a regra se quebra.**
- A interface: no estudo de Cockburn, um só dos dois ajustes não bastou.
- A duração: ela continua contando quando a experiência é de escolha repetida (o NN/g e a metanálise falam em "duration neglect", não em
  duração nula para toda decisão).

**O que muda.**
- **O pico negativo da marcação** é o horário que some durante o preenchimento, ou o erro que apaga os dados.
- **O fim** não é a tela de "Horário reservado": é o e-mail, o lembrete e a própria consulta.

**O veredito: beneficia, com duas condições.**
- **Desenhar o pior momento**, e não só o melhor: o horário tomado oferece o próximo e guarda os dados.
- **Desenhar o fim inteiro:** a confirmação, o e-mail com o `.ics` e o lembrete, na mesma matéria da marca.

A tela 12 da direção combinada já faz da confirmação um pico, com o carimbo. O e-mail e o lembrete não têm direção desenhada (lacuna B5).

### A5. A fluência de processamento e a complexidade visual

**A evidência.**
- **Reber, Schwarz e Winkielman (2004)** [PP, revisão teórica]: quanto mais fluente o processamento, mais positiva a resposta estética. A
  simetria, o contraste figura-fundo, a repetição e a prototipicidade agem por esse caminho [15].
- **Reinecke et al. (2013)** [PP, CHI]: 450 sites e 548 voluntários (esp.).
  - **A complexidade e a idade:** o modelo final explica **48% da variância** do apelo dado a 500 ms (esp.). A complexidade alta é a que
    mais derruba o apelo; a baixa e a média são igualmente bem-vistas. Quem tem mais de 45 anos prefere a complexidade baixa.
  - **O colorido** tem "only a minor role". Os doutores foram os mais penalizados pelo colorido alto.
  - **Os premiados:** os 20 sites premiados no Webby tiveram médias de 4,21 a 6,57, numa escala de 9 pontos, com dispersão alta. Até o
    premiado desagrada a muitos [16].

**O que muda por público.** A paciente de nutrição costuma ser adulta (`../../esteira/nichos/nutricao.md`: "adulto que quer mudar a
alimentação"). Para quem tem mais de 45 anos, a contenção pesa mais.

**Quando a regra se quebra.** A fluência explica o agrado, não a lembrança. O Awwwards premia a criatividade (20%), e o júri é de designers. O
dado do Webby avisa que a nota do júri e o agrado do público podem divergir. A esteira tem a medida da atratividade com o público
(`04-direcao-de-arte.md`, passo 6.3), e ela deve continuar a pesar contra a nota.

**O veredito: beneficia.** A contenção é o caminho seguro. A complexidade pode ser medida na primeira tela; o colorido importa menos.

### A6. O prestígio ou luxo percebido: o que é evidência e o que é convenção

| Sinal | A evidência | Classe | O veredito |
|---|---|---|---|
| **Espaço** | **Sevilla e Townsend (2016)**: mais espaço entre os produtos expostos aumenta o apelo estético e o prestígio percebido da loja; o efeito aparece nas vendas, em laboratório e em campo. Os autores descartaram a escassez, a popularidade e a bagunça como explicações [17]. O estudo é de exposição física; a transferência para a tela é inferência. **Pracejus, Olsen e O'Guinn (2006)**: o sentido do espaço em branco é histórico e compartilhado por criativos e consumidores [18]; o resumo não diz a direção do efeito (**não conferido** no texto). **Olsen, Pracejus e O'Guinn (2012)**: 31 diretores de criação dizem usar o branco para chamar a atenção e transmitir prestígio; metade dos clientes teme "pagar por espaço vazio" [19] | [PP] para Sevilla; [OP] declarada, em [PP], para Olsen | **Beneficia**, com a condição do Fator 6 do estudo de 08.11: o espaço eleva o que fica, e não substitui o que falta |
| **Serifa** | **Henderson, Giese e Cote (2004)**: a impressão do tipo vem de seis dimensões (elaborado, harmonia, natural, floreio, peso e condensado); a serifa não aparece como sinal de luxo [20]. **Doyle e Bottomley (2006)**: a letra adequada ao produto aumenta a escolha, inclusive num anúncio de lista telefônica [21] | [PP] | **Indiferente por si.** Beneficia quando é congruente com o negócio. A serifa como "luxo" é **convenção** |
| **Ritmo lento** | Nenhum estudo achado que ligue a velocidade da animação ao valor percebido | — | **Convenção (não conferido).** Piora quando atrasa a tarefa (A2) |
| **Contenção de cor** | O colorido tem papel menor no apelo, e o colorido alto penaliza parte do público [16]. Nos Sites do Dia, a dupla de cor mais comum é neutro e neutro (54%; medida da esteira, estudo de 08.11.2026) | [PP] e medida interna | **Beneficia pouco**: protege mais do que distingue |
| **Fotografia própria** | **NN/g (Nielsen, 2010; revista em 2026)**, em rastreamento ocular: as fotos de pessoas reais são examinadas, e as de banco, ignoradas. Num exemplo, o tempo nos retratos superou em 10% o tempo nas biografias, que ocupavam 316% mais espaço (esp.) [22] | [HC] com dados observacionais | **Beneficia muito**, e é também a norma (o depoimento e o resultado vedados deixam a pessoa real como a prova principal) |

**A síntese.** Há evidência para o espaço e para a foto real. Para a congruência do tipo, também, mas não para a serifa em si. O ritmo lento é
convenção. O "luxo" de um consultório não se mede em sinais isolados, e sim no limiar profissional (A3) sem cara de anúncio.

### A7. O que leva a recomendar (o boca a boca)

**A evidência.**
- **Berger e Milkman (2012)** [PP]: três meses de artigos do New York Times.
  - **O que se compartilha mais:** o positivo, mais que o negativo, e o que provoca emoção de ativação alta, como o espanto (awe), a raiva e
    a ansiedade.
  - **O que se compartilha menos:** a tristeza.
  - **Os controles:** o surpreendente, o interessante e o útil também aumentam o compartilhamento, e o efeito se mantém depois de
    controlá-los [23].
- **STEPPS** (Berger, *Contagious*, 2013): seis alavancas, a moeda social, os gatilhos, a emoção, o público, o valor prático e as histórias.
  A moeda social é "we talk about things that make us look good" [24][25]. Lido no material do autor e na entrevista; o livro não foi lido
  (**não conferido** no texto).
- **Moldovan, Goldenberg e Chattopadhyay (2011)** [PP], em quatro estudos, de laboratório e de campo:
  - **a quantidade:** a originalidade aumenta o volume do boca a boca;
  - **o sinal:** a utilidade decide se ele é positivo ou negativo;
  - **o risco:** o produto original e pouco útil gera **mais boca a boca negativo** que o comum e igualmente pouco útil [26].
- **De Angelis et al. (2012)** [PP]: a necessidade de se valorizar leva a **gerar** boca a boca positivo sobre a própria experiência e a
  **transmitir** o negativo sobre a dos outros [27].
- **Norton, Mochon e Ariely (2012)** [PP], o efeito IKEA:
  - **o que se valoriza:** o que se ajudou a fazer;
  - **a condição:** só quando a tarefa se completa. Quem montou e desmontou, ou não terminou, perdeu o efeito [28].
- **Kumar, Petersen e Leone (2013)** [PP]: no mercado entre empresas, o valor da referência de um cliente depende do tempo de relação, do
  porte do cliente, do formato da referência e da afinidade com quem a recebe. O cliente que mais indica não é o que mais fatura [29].

**Para a agência (inferência a partir das fontes).** A cliente recomenda:
1. **o que a faz parecer bem:** a moeda social, ou a valorização de si;
2. **sobre a própria experiência:** a geração, e não a transmissão, de boca a boca;
3. **quando o site funciona:** a utilidade é o que dá o sinal positivo.

O site original que falha na marcação gera boca a boca negativo amplificado (Moldovan). A participação dela nas escolhas aumenta o apego, se
o projeto termina bem (IKEA).

**O veredito: beneficia, nesta ordem.** Primeiro a utilidade provada, depois a originalidade que amplifica, por fim um momento que ela queira
mostrar (lacuna B7).

### A8. A confiança em sites de saúde (YMYL), sem violar a norma

**A evidência.**
- **Sillence et al. (2004)** [PP, CHI]: 15 mulheres diante de uma decisão de saúde de risco (a terapia hormonal), observadas por quatro
  semanas.
  - **O modelo em etapas:** "design appeal predicted rejection (mistrust)", e a credibilidade da informação e a personalização
    "predicted selection (trust)".
  - **O que levou à rejeição rápida:** a cara corporativa; o patrocínio farmacêutico; os anúncios e as janelas de pesquisa; as cores "clinical,
    so pasty".
  - **O que levou à escolha:** as perguntas frequentes, as dicas, a informação com fonte de pesquisa e o site que reflete a identidade de quem
    lê [30][31].
  - A proporção exata dos comentários sobre design não foi lida na tabela (**não conferido**).
- **NN/g (Harley, 2016)** [HC]: os quatro fatores de Nielsen (1999) seguem valendo: a qualidade do design, a transparência antecipada, o
  conteúdo completo, correto e atual, e a ligação com o resto da web [32].
- **Google** [especificação de plataforma]:
  - entre os aspectos do E-E-A-T, "trust is most important";
  - os temas de saúde são YMYL e pedem conteúdo "highly accurate and consistent with established expert consensus";
  - o avaliador procura saber quem é o responsável pelo site [33][34].

**A norma do nicho.** Vedados o depoimento, a promessa e a garantia de resultado, o antes e depois, a imagem corporal e o preço como chamariz
(CFN 599/2018, arts. 56 a 58; CFN 856/2026; `../../esteira/nichos/nutricao.md`).

**O que substitui o depoimento, dentro da norma (inferência sobre as fontes):**
- a autora identificada e a credencial conferível: o número do CRN com vínculo para a consulta pública;
- o método explicado, sem promessa;
- as perguntas práticas respondidas;
- o conteúdo com fonte e data;
- a foto real do lugar e da pessoa;
- nenhum anúncio nem janela por cima.

**Um contraexemplo vivo.** O Heva Health, Site do Dia citado pela esteira, abre hoje (10.11.2026) com uma janela de "30% off" sobre a página
inteira. É exatamente o que Sillence associa à rejeição.

**O veredito: beneficia**, e a norma não é obstáculo: as provas permitidas são as mesmas que a pesquisa liga à escolha.

### Tabela-resumo da Parte A

| # | Ponto | A fonte mais forte | Classe | O que se aplica | O veredito para a esteira |
|---|---|---|---|---|---|
| A1 | Primeira impressão | Lindgaard 2006 e 2011; Tuch 2012 | [PP] | Juízo de apelo em 50 ms, também da confiança | **Beneficia**, com a capa composta inteira no primeiro quadro |
| A2 | Estética-usabilidade | Tractinsky 2000; Tuch 2012 | [PP] | O efeito existe e se inverte com a usabilidade ruim | **Beneficia**, depois do fluxo provado |
| A3 | Credibilidade pelo design | Fogg 2003 | [PP] | 46,1% dos comentários; 41,8% na saúde; o polido demais custa | **Beneficia até o limiar**; acima dele, o conteúdo |
| A4 | Pico-fim | Alaybek 2022; Cockburn 2015 | [PP] | O pico e o fim juntos mudam a preferência | **Beneficia**: desenhar o pior momento e o fim inteiro |
| A5 | Fluência e complexidade | Reinecke 2013; Reber 2004 | [PP] | A complexidade alta derruba; quem tem mais de 45 anos prefere a baixa | **Beneficia**: medir a complexidade da primeira tela |
| A6 | Luxo percebido | Sevilla e Townsend 2016; NN/g 2010 | [PP], [HC] | O espaço e a foto real têm evidência; a serifa e o ritmo lento são convenção | **Espaço e foto: beneficiam. Serifa: indiferente. Lento: convenção** |
| A7 | Recomendação | Moldovan 2011; De Angelis 2012; Norton 2012 | [PP] | A utilidade dá o sinal, a originalidade dá o volume | **Beneficia**, na ordem utilidade, originalidade, momento |
| A8 | Confiança em saúde | Sillence 2004; Google | [PP], especificação | O design rejeita; o conteúdo com fonte seleciona | **Beneficia**: a prova permitida é a que funciona |

---

## Parte B · As lacunas da esteira

### B0. O que se viu nas três telas da direção combinada

| Tela | O que funciona | O que limita |
|---|---|---|
| **03 · a capa** | "Livre de dieta." com o risco é uma ideia tipográfica própria. O lide é específico ("Consulta de uma hora […] O planejamento alimentar sai por escrito, na mesma hora") | É o molde "título, texto, botões e foto à direita": o retrato num painel, porque a foto de 1280 px não alcança a borda a borda (`../../esteira/08-imagem-e-fotografia.md`, seção 3, o orçamento de moldura). O "CRN-4 n.º a conferir" no cabeçalho é honesto no caderno, mas no ar seria erro visível (A3) |
| **10 · Onde** | O mapa desenhado é o momento da página; o acesso sem degrau é um fato útil | O mesmo esqueleto da capa: o título serifado grande no alto, à esquerda, o texto à esquerda e a peça à direita. A foto do consultório fica pequena, na borda. "O estacionamento fica nas proximidades" diz pouco |
| **12 · Agendar** | A semana como pauta, o horário circulado à caneta e o carimbo na confirmação: o pico do fluxo está desenhado. A luz de janela no cartão | Mais uma vez, o título no mesmo lugar e a peça à direita. O fim do fluxo acaba na tela: o e-mail e o lembrete não têm direção |

As três aberturas repetem a mesma composição. A regra das cenas, "duas cenas seguidas mudam pelo menos duas de quatro coisas", só vale dentro da
página inicial (`../../esteira/19-o-padrao-atlas.md`, seção 4, item 3), e não entre as aberturas das páginas.

### B0.1. As referências consultadas

**Os Sites do Dia de saúde e bem-estar no Awwwards** (as notas lidas na página de cada um, em 10.11.2026):

| Site | O que é | Júri | Design · Usab. · Criat. · Cont. | A capa | Fonte |
|---|---|---|---|---|---|
| Maxima Therapy | Apoio a neurodivergentes | 7,73 | 7,8 · 7,38 · 8,12 · 7,76 | Tipográfica, com um gesto gráfico animado (o feixe) atravessando o título; a página 404 interativa é um dos "elementos" destacados | [35] |
| Praxis Leandra Isler | Consultório individual de naturopatia, Zurique | 7,39 | 7,51 · 7,17 · 7,38 · 7,58 | Tipográfica com objeto: o título em três linhas escalonadas, uma urtiga recortada atravessando as letras, duas cores (creme e oliva) e a ação só no cabeçalho | [36][37] |
| Vibrant Wellness | Exames de laboratório | 7,31 | — | De interação: o corpo em 3D navegável | [38][39] |
| demophorius | Marca médica para hospitais | 7,51 | — | Mínima, com WebGL | [38] |
| Moooor | Superalimentos | 7,51 | — | Tipográfica, com 3D e duas cores | [38] |

A Praxis Leandra Isler é o caso mais próximo da Andreia Meireles: uma profissional sozinha, com consultório, e o creme com o oliva. A nota mais
alta dela é a do conteúdo (7,58). A página "Über mich" tem a formação com os anos, o registro e o "Auf einen Blick", com o horário e o prazo de
resposta de 24 horas [37].

**As capas no refcat** (plataforma web, fluxo "Home", padrão "Hero Section"):

| App | Captura | O tipo de capa | O que ensina |
|---|---|---|---|
| Function | 21.04.2026 | Foto de borda a borda e título serifado em itálico | A faixa de três fatos no pé da capa; o preço como chamariz não serve à nutrição (CFN 599/2018, art. 57) |
| Superpower | 07.05.2026 | Retrato com luz construída (um disco de luz atrás do perfil) | A luz como cena: a foto vira composição sem precisar de lugar |
| Seed | 14.01.2026 | Objeto em luz de janela (os potes numa mesa) | O objeto do ofício fotografado de perto dispensa o retrato. A promoção na capa não serve à norma |
| Oevra | 07.04.2026 | Campo de cor desfocado e tipografia escalonada | O risco: o degradê genérico é marca de IA (`../../esteira/11-anti-ia.md`) |
| Calmind | 11.10.2026 (fluxo "Landing page") | O contraexemplo: título, botões e rosto de banco à direita; os depoimentos em estrelas | O molde que a esteira quer evitar, e que a norma veda no nicho |

### B1. O conceito de capa: a tipologia e o teste de memória

**O que falta.** A esteira tem uma só prescrição de capa: "o objeto mais característico, em sangria, com o título sobre ele"
(`19-o-padrao-atlas.md`, seção 4, item 7). Faltam:
- **um catálogo de tipos de capa**, com o pré-requisito de material de cada um;
- **a obrigação de as rotas usarem tipos diferentes.** As três rotas de 09.11 "eram a mesma composição" (`../2026-11-09-a-esteira-nova.md`,
  seção 9, item 1);
- **um teste de memória.**

Quando o material não alcança a sangria, a capa cai no molde de duas colunas, como na tela 03.

**Onde.** `../../esteira/07-composicao.md`, seção 6 (a primeira tela), e `../../esteira/04-direcao-de-arte.md`, passos 4 e 6.1.

**A proposta.**
1. **Os seis tipos**, cada um com o material de que precisa, o risco e uma referência:

   | Tipo | O material de que precisa | O risco | A referência |
   |---|---|---|---|
   | Tipográfica | — | — | Maxima |
   | Tipográfica com objeto recortado | Um objeto fotografado em alta resolução | — | Leandra Isler |
   | Foto de borda a borda | Lado de ≥ 2.880 px | — | Function |
   | Retrato com luz construída | Sessão com luz controlada | — | Superpower |
   | Objeto em luz natural | Natureza-morta, que o celular faz bem | — | Seed |
   | Interação ou vídeo | Prova de desempenho | Peça de risco (N5) | Vibrant Wellness |

2. **Uma regra:** as rotas da N3 usam tipos de capa diferentes, e o tipo sai do inventário de material da N1.
3. **O teste de memória**, na medida da atratividade (passo 6.3): a capa vista por 5 s; depois, "o que você lembra?" e "do que é este
   site?". Passa se a maioria diz o ofício e um elemento próprio (o risco em "dieta", por exemplo).

**O efeito esperado.**
- Os três críticos estimaram o retrato de borda a borda em +0,12 a +0,18 no júri (opin.; `direcao/juri/critico-{2,3}-combinada-4.md`). Isso
  dá **+0,24 a +0,36 na nota Atlas**.
- A capa de objeto, sem os originais, fica em +0,05 a +0,10 no júri (opin.).

**O custo.** De 3 a 6 horas na N3 e na N4. O teste de memória leva 30 minutos com cinco pessoas.

### B2. A direção de imagem: a sessão planejada pela tela

**O que falta.** A esteira tem a lista de fotos por categoria do Google, a direção da luz e o protocolo do celular (`08-imagem-e-fotografia.md`,
seções 3, 5 e 6). Faltam três coisas:
- **a lista de fotos escrita a partir das telas aprovadas:** o recorte, o lado vazio onde entra o título, a hora da luz, a roupa na paleta, os
  objetos de cena e a sala vazia;
- **a segunda sessão como etapa do Completo**, depois da rota escolhida;
- **a decisão sobre o que fazer só com o celular.** O celular não é o problema: uma foto de 12 MP tem 4.032 px no lado maior, e o orçamento de
  moldura dá 2.016 px CSS (seção 3). O problema é o canal que reduz e o assunto difícil: o retrato em plano aberto com pouca luz. A natureza-morta
  em luz de janela sai bem no celular.

O painel concluiu que "o teto vem do material do cliente" (`../2026-11-09-a-esteira-nova.md`, seção 9, item 3).

**Onde.** `../../esteira/08-imagem-e-fotografia.md`, seções 3 e 7, e `../../esteira/04-direcao-de-arte.md`, entre a N3 e a N4.

**A proposta.**
- **Depois da rota escolhida:** a "folha de direção da sessão", uma linha por tela-chave, com a moldura em px CSS, o lado mínimo do arquivo, o
  lado vazio, a hora, a luz, a roupa e os objetos.
- **Sem originais grandes:** a capa troca de tipo (B1), para o objeto ou o tipográfico, e nunca estica a foto pequena.
- **O pedido dos originais:** sobe da recomendação para uma porta da N1, com o alerta ao condutor.

**O efeito esperado.**
- O retrato, a foto maior de Onde e o carimbo escaneado somam **+0,2 a +0,28 no júri** (opin., estimativas do painel), ou **+0,4 a +0,56 na
  nota Atlas**.
- É a lacuna de maior efeito.

**O custo.** A diária de fotografia, de R$ 654 a R$ 1.343 como piso, a orçar (`08`, seção 7, [FU]). Ou de 1 a 2 horas de sessão guiada no
celular.

### B3. A composição entre páginas: a tira das aberturas

**O que falta.** A regra da variação entre cenas vale só dentro da página inicial. As aberturas das páginas internas podem repetir o mesmo
esqueleto, como se vê na seção B0: o título no mesmo ponto e a peça à direita. A tensão (a assimetria, a sobreposição, a escala relativa) não
tem conferência entre páginas.

**Onde.** `../../esteira/19-o-padrao-atlas.md`, seção 4 (estender o item 3), e `../../esteira/20-repeticao-dentro-do-site.md`, seção 3 (a
contagem).

**A proposta.**
- **A tira das aberturas:** a primeira tela de cada página, lado a lado, no caderno.
- **A regra:** duas aberturas quaisquer mudam pelo menos duas de quatro coisas: a posição do título, a peça, a sangria e o valor do fundo.
- **O que pode repetir:** o título no mesmo lugar, como assinatura deliberada, se estiver escrito como tal na direção.

**O efeito esperado.** De +0,03 a +0,08 no júri (opin.), ou de +0,06 a +0,16 na nota Atlas, sobretudo no design e na criatividade.

**O custo.** Uma hora para montar a tira. O redesenho de duas aberturas leva de 2 a 4 horas.

### B4. A copy: as perguntas práticas, o título que só ela diria e o microtexto

**O que falta.**
- **As perguntas.** O briefing veda o uso das perguntas do público no texto ("servem à direção, e não ao texto": `02-briefing.md`, bloco 6).
  A razão é boa: a dor não autoriza promessa. Mas a regra também barra as **perguntas práticas** (quanto dura, o que levar, se há retorno, se
  atende a distância), que são justamente o que Sillence liga à escolha de um site de saúde (A8). O painel as pediu como o maior acréscimo de
  conteúdo (`critico-1-combinada-4.md`, 4.2, item 1).
- **O título.** Falta um teste do título que só ela diria. A esteira tem o "teste do prompt parecido" para a direção (`04`, passo 7), mas não
  para o título de cada cena.

**Onde.** `../../esteira/02-briefing.md`, bloco 6, e `../../esteira/10-texto-e-conteudo.md`, seção 8.

**A proposta.**
1. **No briefing, um campo separado:** "As cinco perguntas práticas que a pessoa faz antes de marcar", respondidas pelo cliente com as palavras
   dele. Elas entram no texto pelo filtro da norma. A dor continua só na direção.
2. **O teste da troca de nome:** trocar o nome dela pelo de outra nutricionista. Se o título continua verdadeiro, ele é genérico. "Livre de
   dieta." passa, porque é o domínio e a bandeira dela. "O estacionamento fica nas proximidades" não diz nada: o texto diz o lugar, ou sai.
3. **O inventário do microtexto por fluxo:** cada rótulo, erro, vazio, espera e confirmação numa tabela, na voz dela, antes do código.

**O efeito esperado.**
- O conteúdo sobe de +0,1 a +0,3, e a usabilidade, até +0,1 (opin. do painel): de +0,03 a +0,06 no júri.
- Na nota Atlas, de +0,06 a +0,12.

**O custo.** De 30 a 60 minutos com a cliente, pelo sócio de vendas. O inventário leva de 1 a 2 horas.

### B5. Os fins: a confirmação, o e-mail, o lembrete, o erro, a 404 e o rodapé

**O que falta.** A esteira tem o texto dos estados (`10-texto-e-conteudo.md`, seção 8), o esqueleto de carregamento (`16-acessibilidade.md`) e
a funcionalidade da Agenda (`14-funcionalidades/05-agenda.md`). Falta a regra de que **o fim de cada fluxo e de cada página é uma cena desenhada**
na matéria da marca (A4). Os casos:
- o e-mail de confirmação e o de lembrete, que são o fim real da marcação;
- o pior momento: o horário que some e os dados guardados;
- a 404, com um gesto próprio: a Maxima a tem como "elemento" destacado [35];
- o rodapé como fecho da página.

**Onde.**
- `../../esteira/14-funcionalidades/05-agenda.md` (o e-mail e o pior momento);
- `../../esteira/09-movimento.md`, a tabela dos papéis (o fim);
- `../../esteira/04-direcao-de-arte.md`, passo 6.1: o e-mail de confirmação e a 404 entre as telas-chave do Completo.

**A proposta.** O mapa de pico e fim de cada fluxo, com quatro colunas: o pior momento e como se recupera, o pico, o fim e a peça da marca em
cada um. O e-mail sai em HTML na matéria da marca, com o carimbo, e com o texto puro ao lado.

**O efeito esperado.** De +0,02 a +0,05 no júri (opin.), ou de +0,04 a +0,10 na nota Atlas. O efeito na memória da paciente é maior que o na
nota, mas não foi medido.

**O custo.** De 3 a 5 horas.

### B6. A confiança sem depoimento: a matriz de provas permitidas

**O que falta.** A esteira lista os sinais de confiança em geral (`07-composicao.md`, seção 6) e as vedações de cada nicho
(`nichos/<nicho>.md`). Não diz, por nicho, **o que entra no lugar do depoimento**.

**Onde.** `../../esteira/nichos/<nicho>.md`, numa seção nova: "O que prova, dentro da norma".

**A proposta.** Para a nutrição:
- o CRN com o vínculo para a consulta pública do conselho, conferido antes do rascunho;
- a formação com os anos, como na "Über mich" da Leandra Isler [37];
- as perguntas práticas (B4);
- as notas da Biblioteca com fonte e data;
- a foto real do consultório;
- nenhuma janela por cima (A8).

**O efeito esperado.** De +0,02 a +0,04 no júri (opin.), ou de +0,04 a +0,08 na nota Atlas. É um ganho maior na conversão real, que não foi
medido.

**O custo.** Uma hora por nicho, uma vez.

### B7. O momento compartilhável e a recomendação pela cliente

**O que falta.**
- **Na entrega**, a esteira manda o resumo e abre o estudo de caso (`01-processo.md`, etapa 12). Nenhuma etapa desenha o momento em que a
  cliente **mostra** o site, que é o que a faz recomendar (A7: a moeda social, a geração de boca a boca).
- **O cartão do WhatsApp** é "capturado da primeira tela" (`10-texto-e-conteudo.md`, seção 10), e não desenhado.

**Onde.** `../../esteira/01-processo.md`, etapa 12; `../../esteira/18-publicacao-e-manutencao.md`; `../../esteira/10-texto-e-conteudo.md`,
seção 10.

**A proposta.**
1. **O cartão de compartilhamento desenhado** por página, como peça da direção: para a Andreia, o carimbo e o título.
2. **O vídeo curto do site** para ela postar, saído do protótipo de movimento da N5.
3. **A entrega como evento:** a apresentação ao vivo, com a cliente vendo as escolhas dela no site pronto (o efeito IKEA, que pede a tarefa
   completa).
4. **A ordem:** a utilidade antes. A pergunta de indicação só vem depois de a Agenda funcionar no ar (Moldovan: o original que falha gera boca a
   boca negativo).

**A norma.** O site dela não leva depoimento de paciente. A fala dela sobre a agência, no site do Atlas, não é depoimento de paciente e cabe
no estudo de caso, com autorização.

**O efeito esperado.** Nenhum na nota do júri; um pouco no conteúdo, se o cartão for avaliado. O efeito na recomendação não foi medido.

**O custo.** De 2 a 4 horas por cliente.

### B8. O celular na primeira impressão

**O que falta.** A esteira desenha a mesa primeiro e o celular depois (`../2026-11-09-a-esteira-nova.md`, princípio 3). A paciente indicada
chega pelo link do WhatsApp, no celular, e é aí que se formam os 50 ms dela (A1). A capa do celular só se desenha na N7, depois do código da
mesa.

**Onde.** `../../esteira/04-direcao-de-arte.md`, passo 6.1.

**A proposta.** A capa do celular entra na N4, ao lado da capa da mesa, só ela. O resto do celular fica na N7.

**O efeito esperado.** De +0,02 a +0,06 no júri, pela usabilidade (opin.; o painel estimou o celular inteiro em +0,06). Na nota Atlas, de
+0,04 a +0,12.

**O custo.** De 1 a 2 horas na N4.

### B9. A complexidade medida na primeira tela

**O que falta.** A régua mede o contraste, a geometria, a imagem, a cor e a escala, mas não a complexidade visual, que é o preditor mais forte
do apelo à primeira vista (A5).

**Onde.** `../../qualidade/02-regua.md`, como aviso.

**A proposta.** Uma medida de complexidade da primeira tela, por exemplo a densidade de bordas ou o tamanho comprimido da captura (é uma
aproximação, **não validada** contra o modelo de Reinecke). O aviso compara a página com as aberturas do próprio site e com as referências do
nicho.

**O efeito esperado.** Indiferente na nota do júri. Protege o público com mais de 45 anos (A5).

**O custo.** De 2 a 4 horas para escrever o script e calibrar.

### Tabela-resumo da Parte B

| # | Lacuna | Onde, na esteira | A proposta, em uma linha | O efeito na nota Atlas (opin.) | O custo |
|---|---|---|---|---|---|
| B2 | A direção de imagem | `08`, seções 3 e 7; `04`, entre N3 e N4 | A sessão planejada pela tela; os originais como porta da N1 | **+0,4 a +0,56** | Diária a orçar, ou 1 a 2 h no celular |
| B1 | O conceito de capa | `07`, seção 6; `04`, passos 4 e 6.1 | Seis tipos, um por rota, e o teste de memória de 5 s | **+0,24 a +0,36** (com os originais); +0,1 a +0,2 (sem eles) | 3 a 6 h |
| B3 | As aberturas entre páginas | `19`, seção 4; `20`, seção 3 | A tira das aberturas; duas de quatro mudanças | **+0,06 a +0,16** | 1 h, mais 2 a 4 h |
| B4 | A copy | `02`, bloco 6; `10`, seção 8 | As perguntas práticas no texto; o teste da troca de nome; o microtexto | **+0,06 a +0,12** | 1,5 a 3 h |
| B8 | O celular na primeira impressão | `04`, passo 6.1 | A capa do celular na N4 | **+0,04 a +0,12** | 1 a 2 h |
| B5 | Os fins dos fluxos | `14/05`; `09`; `04`, passo 6.1 | O mapa de pico e fim; o e-mail e a 404 desenhados | **+0,04 a +0,10** | 3 a 5 h |
| B6 | A confiança sem depoimento | `nichos/<nicho>.md` | O que prova, dentro da norma | **+0,04 a +0,08** | 1 h por nicho |
| B7 | O momento compartilhável | `01`, etapa 12; `10`, seção 10; `18` | O cartão desenhado, o vídeo, a entrega como evento | ~0 na nota; o efeito na recomendação não foi medido | 2 a 4 h por cliente |
| B9 | A complexidade medida | `qualidade/02-regua.md` | Um aviso de complexidade da primeira tela | ~0 na nota; protege o público | 2 a 4 h, uma vez |

Os efeitos não se somam por inteiro: B1 e B2 disputam o mesmo ganho, o da capa.

---

## Redundâncias (as fusões)

| Fundido | Em | Por quê |
|---|---|---|
| A página interna | B3 (as aberturas) | A lacuna da página interna é a repetição do esqueleto da abertura; o resto já está em `19`, seção 4 |
| O rodapé, os estados vazios e de erro, a 404 | B5 (os fins) | São todos o fim de uma página ou de um fluxo; a mesma regra de pico e fim cobre os quatro |
| O "orgulho de mostrar" e a recomendação pela agência | B7 | O mesmo mecanismo (a moeda social, a geração de boca a boca) e a mesma etapa (a entrega) |
| A fluência e a complexidade | A5, com o eco em A1 | Tuch 2012 aparece nos dois; a medida proposta é uma só (B9) |
| A capa "quando só há foto de celular" | B1 e B2 | A escolha do tipo de capa depende do material; as duas lacunas citam uma à outra, mas ficam separadas porque uma é composição e a outra é produção |
| A serifa como luxo | A6 | Fundida com a congruência do tipo; a outra parte do estudo (a tipografia) trata da escolha da fonte |
| O primeiro quadro dos 50 ms | A1 | A esteira já pede o título e a ação no primeiro quadro (`09-movimento.md`); a condição nova é só a composição inteira, sem lacuna à parte |

---

## O que não foi conferido

- **Sillence et al. (2004):** a proporção exata dos comentários de rejeição ligados ao design (a tabela 2 não estava no texto lido).
- **Pracejus et al. (2006):** a direção do efeito do espaço em branco; o resumo não a traz.
- **Os 80% do estudo da água fria:** estão na NN/g, não no resumo original.
- **O r = 0,57 do pico-fim:** é o da tese de 2020; o número da metanálise publicada não foi lido.
- **O livro *Contagious*:** só o material do autor e a entrevista.
- **O ritmo lento como sinal de luxo:** nenhum estudo achado.
- **A primeira impressão em 50 ms no celular:** nenhum estudo achado.
- **A Baymard:** nada específico sobre sites de saúde foi achado; não foi usada.
- **As datas do Site do Dia da Praxis Leandra Isler e da Maxima Therapy:** não aparecem na página lida. A do Vibrant Wellness, 20.02.2026, vem
  da lista de indicados.
- **O estado do Heva Health no dia do prêmio:** a janela de desconto é de 10.11.2026.
- **A busca do Firecrawl** respondeu com erro 401. As buscas foram feitas pelo Exa, e as capturas, pelo Chrome.
- **Todos os efeitos na nota da Parte B são estimativas (opin.):** as do painel do Atlas, quando citadas, ou as deste estudo.

---

## Fontes (acessadas em 10.11.2026)

1. Lindgaard, G.; Fernandes, G.; Dudek, C.; Brown, J. *Attention web designers: You have 50 milliseconds to make a good first impression!*
   Behaviour & Information Technology, 2006. https://doi.org/10.1080/01449290500330448
2. Lindgaard, G. et al. *An exploration of relations between visual appeal, trustworthiness and perceived usability of homepages.* ACM TOCHI
   18(1), 2011. https://dl.acm.org/doi/10.1145/1959022.1959023
3. Bargas-Avila, J. *Users love simple and familiar designs* (sobre Tuch et al., 2012). Google Research, 29.08.2012.
   https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/
4. Kurosu, M.; Kashimura, K. *Apparent usability vs. inherent usability.* CHI 1995, resumo estendido. https://doi.org/10.1145/223355.223680
5. Tractinsky, N.; Katz, A. S.; Ikar, D. *What is beautiful is usable.* Interacting with Computers 13(2), 2000.
   https://academic.oup.com/iwc/article-abstract/13/2/127/898608
6. Tuch, A. N. et al. *Is beautiful really usable?* Computers in Human Behavior, 2012. https://doi.org/10.1016/j.chb.2012.03.024; texto:
   https://cpb-us-e1.wpmucdn.com/wp.wwu.edu/dist/8/2868/files/2018/04/Tuch-et-al-2012-Is-Beautiful-Usable-2don1em.pdf
7. Moran, K. *The Aesthetic-Usability Effect.* NN/g, 2024. https://www.nngroup.com/articles/aesthetic-usability-effect/
8. Fogg, B. J. et al. *How do users evaluate the credibility of Web sites?* DUX 2003. https://dl.acm.org/doi/10.1145/997078.997097
9. Fogg, B. J. et al. *How Do People Evaluate a Web Site's Credibility?* Relatório para a Consumer WebWatch, 2002.
   https://credibility.stanford.edu/pdf/How_Do_People_Evaluate_a_Web_Site%27s_Credibility_v37.pdf
10. Kahneman, D.; Fredrickson, B. L.; Schreiber, C. A.; Redelmeier, D. A. *When more pain is preferred to less: adding a better end.*
    Psychological Science 4(6), 1993. https://doi.org/10.1111/j.1467-9280.1993.tb00589.x
11. Kane, L. *The Peak–End Rule.* NN/g, 2018. https://www.nngroup.com/articles/peak-end-rule/
12. Alaybek, B. et al. *All's well that ends (and peaks) well? A meta-analysis of the peak-end rule and duration neglect.* OBHDP 170, 2022.
    https://doi.org/10.1016/j.obhdp.2022.104149
13. Alaybek, B. *A Meta-analysis of the Peak-End Rule and its Boundary Conditions* (resumo da tese). George Mason University, 2020.
    https://psychology.gmu.edu/defenses/1259
14. Cockburn, A.; Quinn, P.; Gutwin, C. *Examining the Peak-End Effects of Subjective Experience.* CHI 2015.
    https://dl.acm.org/doi/10.1145/2702123.2702139
15. Reber, R.; Schwarz, N.; Winkielman, P. *Processing fluency and aesthetic pleasure.* PSPR 8(4), 2004. https://pubmed.ncbi.nlm.nih.gov/15582859
16. Reinecke, K. et al. *Predicting users' first impressions of website aesthetics with a quantification of perceived visual complexity and
    colorfulness.* CHI 2013. https://doi.org/10.1145/2470654.2481281; texto: https://eecs.harvard.edu/~kgajos/papers/2013/reinecke13aesthetics.pdf
17. Sevilla, J.; Townsend, C. *The Space-to-Product Ratio Effect.* Journal of Marketing Research 53(5), 2016.
    https://journals.sagepub.com/doi/10.1509/jmr.13.0601
18. Pracejus, J. W.; Olsen, G. D.; O'Guinn, T. C. *How Nothing Became Something: White Space, Rhetoric, History, and Meaning.* Journal of
    Consumer Research 33(1), 2006. https://doi.org/10.1086/504138
19. Olsen, G. D.; Pracejus, J. W.; O'Guinn, T. C. *Print advertising: White space.* Journal of Business Research 65(6), 2012.
    https://doi.org/10.1016/j.jbusres.2011.01.007
20. Henderson, P. W.; Giese, J. L.; Cote, J. A. *Impression Management using Typeface Design.* Journal of Marketing 68(4), 2004.
    https://doi.org/10.1509/jmkg.68.4.60.42736
21. Doyle, J. R.; Bottomley, P. A. *Dressed for the Occasion: Font-Product Congruity in the Perception of Logotype.* Journal of Consumer
    Psychology 16(2), 2006. https://doi.org/10.1207/s15327663jcp1602_2
22. Nielsen, J. *Photos as Web Content.* NN/g, 2010 (revisto em 13.08.2026). https://www.nngroup.com/articles/photos-as-web-content/
23. Berger, J.; Milkman, K. L. *What Makes Online Content Viral?* Journal of Marketing Research 49(2), 2012.
    https://journals.sagepub.com/doi/10.1509/jmr.10.0353
24. Berger, J. *Crafting Contagious Workbook.* https://jonahberger.com/wp-content/uploads/2013/03/Crafting-Contagious-Workbook.pdf
25. *Q&A with Jonah Berger.* Penn Today, 18.04.2013. https://penntoday.upenn.edu/2013-04-18/interviews/qa-jonah-berger
26. Moldovan, S.; Goldenberg, J.; Chattopadhyay, A. *The different roles of product originality and usefulness in generating word-of-mouth.*
    IJRM, 2011. https://doi.org/10.1016/j.ijresmar.2010.11.003; texto: https://business.columbia.edu/sites/default/files-efs/pubfiles/5697/ijrm_wp_final.pdf
27. De Angelis, M. et al. *On Braggarts and Gossips.* Journal of Marketing Research 49(4), 2012. https://journals.sagepub.com/doi/10.1509/jmr.11.0136
28. Norton, M. I.; Mochon, D.; Ariely, D. *The IKEA effect: When labor leads to love.* Journal of Consumer Psychology 22(3), 2012.
    https://www.hbs.edu/faculty/Pages/item.aspx?num=41121
29. Kumar, V.; Petersen, J. A.; Leone, R. P. *Defining, Measuring, and Managing Business Reference Value.* Journal of Marketing 77(1), 2013.
    https://journals.sagepub.com/doi/10.1509/jm.11.0424
30. Sillence, E.; Briggs, P.; Fishwick, L.; Harris, P. *Trust and mistrust of online health sites.* CHI 2004.
    https://dl.acm.org/doi/10.1145/985692.985776
31. White Rose Research Online, registro do mesmo artigo. https://eprints.whiterose.ac.uk/id/eprint/9909/
32. Harley, A. *Trustworthiness in Web Design: 4 Credibility Factors.* NN/g, 2016. https://www.nngroup.com/articles/trustworthy-design/
33. Google Search Central. *Creating Helpful, Reliable, People-First Content.*
    https://developers.google.com/search/docs/fundamentals/creating-helpful-content
34. Google. *Search Quality Rater Guidelines: An Overview.* https://services.google.com/fh/files/misc/hsw-sqrg.pdf
35. Awwwards. *Maxima Therapy*, Site do Dia. https://www.awwwards.com/sites/maxima-therapy; captura do site em 10.11.2026:
    https://www.maximatherapy.com/
36. Awwwards. *Praxis Leandra Isler*, Site do Dia. https://www.awwwards.com/sites/praxis-leandra-isler
37. Praxis Leandra Isler: a página inicial (captura em 10.11.2026) e "Über mich". https://www.leandra-isler.ch/;
    https://www.leandra-isler.ch/uber-mich
38. Awwwards, páginas dos Sites do Dia: https://www.awwwards.com/sites/vibrant-wellness; https://www.awwwards.com/sites/demophorius;
    https://www.awwwards.com/sites/moooor
39. Awwwards. Lista de indicados, "wellness" (o Vibrant Wellness, Site do Dia em 20.02.2026). https://www.awwwards.com/websites/wellness/
40. Heva Health, captura da página inicial em 10.11.2026 (a janela de desconto). https://www.hevahealth.com/
41. refcat, plataforma web, fluxo "Home", padrão "Hero Section": Function (captura de 21.04.2026), Superpower (07.05.2026), Seed (14.01.2026) e
    Oevra (07.04.2026); e fluxo "Landing page": Calmind (11.10.2026).
42. Os documentos do kit e do projeto lidos:
    - `../2026-11-08-por-que-o-site-saiu-simples.md`;
    - `../2026-11-09-a-esteira-nova.md`;
    - `direcao/juri/critico-{1,2,3}-combinada-4.md`, as seções "o que acrescentar" e "o que tirar";
    - `../../esteira/` (`02`, `07`, `08`, `09`, `10`, `11`, `19`, `20` e `nichos/nutricao.md`).
