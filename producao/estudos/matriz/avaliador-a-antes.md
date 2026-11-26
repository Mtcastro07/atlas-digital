---
tipo: estudo
estado: historico
atualizado: 2026-11-09
descricao: "O que se mediu. O kit de produção extraído em `kit-antes/producao/` (o commit `aa82b25`), pela régua de `producao/estudos/2026-11-08-matriz-de-maturidade.md`: vinte critérios, pesos que somam 100 e notas de 0 a 4."
---

# A matriz de maturidade · o kit de antes · avaliador A

**O que se mediu.** O kit de produção extraído em `kit-antes/producao/` (o commit `aa82b25`), pela régua de
`producao/estudos/2026-11-08-matriz-de-maturidade.md`: vinte critérios, pesos que somam 100 e notas de 0 a 4.

**A data.** 08.11.2026.

**A independência.** O avaliador A não leu as notas nem os arquivos do avaliador B, nem os estudos da reforma.

**As provas.** Todo caminho é relativo a `kit-antes/producao/`, no formato `arquivo:linha`.

## A escala aplicada

| Nota | O que significa |
|---|---|
| 0 | Ausente, ou o kit manda o contrário |
| 1 | Mencionado, sem regra que obrigue; ou tratado ao contrário em parte do critério |
| 2 | Regra parcial, ou enfraquecida por limites |
| 3 | Regra completa sem conferência; ou quase completa, conferida, com uma lacuna nomeada |
| 4 | Regra completa e conferida por régua, teste, portão ou parada de aprovação |

## As notas

| N.º | Critério | Peso | Nota | Prova (arquivo:linha, citação curta) | Justificativa |
|---|---|---|---|---|---|
| 1 | A direção de arte como etapa principal, antes do código, a partir do negócio, do público e do objetivo, com telas desenhadas e aprovadas | 7 | 2 | `esteira/04-direcao-de-arte.md:51`: "O público: quem chega ao site e de onde"<br>`01-roteiro-da-sessao.md:91-94`: "As capturas a 1440 px da página inicial com a identidade nova [...] Pare e pergunte: sempre, para a aprovação"<br>`esteira/19-o-padrao-atlas.md:388-395`: "A base é andaime [...] Nunca fica a composição" | Há uma etapa com parada de aprovação antes dos componentes, e ela parte do briefing visual (o assunto, o público e a tarefa). Mas as telas levadas ao Figma são capturas da página da base, que é andaime, repintada pelos tokens já escritos em código. O desenho da página se resume ao esboço em ASCII, e a composição real nasce na construção. A etapa também não é a principal: ocupa de H+1 a H+4 no relógio (`01-roteiro-da-sessao.md:227-228`). |
| 2 | As referências premiadas e o repertório de inspiração como fonte da direção | 5 | 1 | `esteira/12-inspiracao-e-referencias.md:19`: "As referências premiadas calibram o ofício [...] nunca a direção"<br>`esteira/04-direcao-de-arte.md:80`: "mas não são fonte da direção" | O kit trata o critério ao contrário: a regra veda o premiado como fonte da direção. O repertório existe e é medido (`12-inspiracao-e-referencias.md:182-201`; `19-o-padrao-atlas.md:157-169`), mas serve só para calibrar o ofício, e por isso a nota é 1, e não 0. |
| 3 | A cor: teoria, harmonia, papéis e proporção, e a adaptação de paletas oferecidas | 5 | 3 | `esteira/06-cor-forma-e-superficie.md:77`: "A paleta se constrói em OKLCH [...] cada uma com papel"<br>`esteira/06-cor-forma-e-superficie.md:94`: "Um acento, em até 10% da tela"<br>`esteira/04-direcao-de-arte.md:87`: "Do modelo, ele adotou a paleta e as fontes: entram, com a origem escrita"<br>`esteira/19-o-padrao-atlas.md:234`: "A folha clara extrema" | O kit cobre e confere quase tudo:<br>- a teoria perceptual: o OKLCH, as rampas e as três estratégias de valor;<br>- os papéis, nos tokens por função;<br>- a proporção, com o acento até 10% e a área medida por `medir-cor`;<br>- a adaptação do kit do cliente;<br>- o contraste, medido pela régua.<br><br>Falta a harmonia: nenhuma regra de relação entre os matizes (a busca por "harmoni", "complementar" e "análog" não acha regra). Essa lacuna impede o 4. |
| 4 | A tipografia: escala fixa, com critérios ligados à direção | 4 | 4 | `esteira/05-tipografia.md:314`: "os outros degraus saem de uma razão escolhida"<br>`esteira/05-tipografia.md:332`: "Nenhum tamanho fora da escala nas páginas do site"<br>`esteira/05-tipografia.md:350`: "O site se compromete com uma postura tipográfica, e o `identidade.md` a declara"<br>`qualidade/02-regua.md:220`: a régua avisa a capa abaixo de 4 vezes o corpo | A escala é escrita e fixa, e a família e a postura saem dos adjetivos e do mundo da marca. A conferência vem de três lados:<br>- a aprovação do `identidade.md`;<br>- a régua, que mede a razão do título;<br>- a lista de 22 itens, nos itens 4 e 5 (`qualidade/11-design-e-anti-ia.md:113-114`). |
| 5 | A grade, a composição e o ritmo de espaço | 5 | 4 | `esteira/07-composicao.md:25`: "A grade sai do tipo"<br>`esteira/07-composicao.md:48`: "Todo espaço é múltiplo de 4 px"<br>`esteira/07-composicao.md:69`: "O mesmo espaço em toda parte, sem ritmo, é marca de IA"<br>`esteira/19-o-padrao-atlas.md:136`: "Duas cenas seguidas mudam pelo menos duas de quatro coisas"<br>`esteira/19-o-padrao-atlas.md:153`: "O roteiro aprovado com a direção de arte, antes do código" | A grade, a hierarquia, o espaço na escala de 4 px e o ritmo das cenas são regras completas. O roteiro de cenas é aprovado antes do código e julgado no teste da vitrine e pela marca L6. |
| 6 | A qualidade de imagem: o recebimento dos originais, o portão de resolução e a densidade de tela | 5 | 2 | `esteira/08-imagem-e-fotografia.md:191`: "Mandar o arquivo original, não a foto reencaminhada pelo WhatsApp"<br>`esteira/08-imagem-e-fotografia.md:209`: "3.000 px ou mais no lado maior"<br>`esteira/08-imagem-e-fotografia.md:261`: "o arquivo maior que a tela não melhora nada que se veja" | Só o recebimento dos originais tem regra. Não há portão de resolução: o `preparar-fotos` só deixa de ampliar (`base/ferramentas/preparar-fotos.mjs:14`), e a régua não confere a imagem contra a largura de uso. Não há regra de densidade de tela, e a frase da linha 261 ignora as telas de 2×. |
| 7 | O acabamento e o detalhe | 4 | 4 | `esteira/00-principios.md:124-133`: "o piso do acabamento [...] as sete camadas [...] O site mais pobre que a referência do seu plano não passa"<br>`esteira/19-o-padrao-atlas.md:489`: "'Pendente' não abre a porta"<br>`esteira/11-anti-ia.md:396-405`: o piso de ofício (D1 a D4) | As sete camadas do piso, os seis estados de cada controle e os detalhes do navegador são regra. A conferência vem de três portas:<br>- o teste da vitrine, que é porta;<br>- as três rodadas de lapidação com o crítico de fora;<br>- as marcas P e D. |
| 8 | O público e as dores dele: a jornada e a conversão | 6 | 2 | `esteira/02-briefing.md:42`: "Cliente típico" (campo sem ●)<br>`esteira/02-briefing.md:80`: "● Ação principal (uma só)"<br>`esteira/07-composicao.md:120`: "A primeira tela [...] diz"<br>`esteira/07-composicao.md:151`: "o quê → onde → quando → quanto → contato" | A conversão é bem tratada: a ação única, a primeira tela, a ordem da página, a confiança e o aviso da régua no bloco 6. O público, porém, é uma linha do briefing visual e um campo que não bloqueia. As dores do visitante não se levantam (o "problema de hoje", na linha 81, é a perda do dono), e a jornada é uma ordem genérica, igual para todos os nichos. |
| 9 | A acessibilidade e o movimento reduzido | 5 | 4 | `esteira/00-principios.md:79`: "WCAG 2.2 nível AA em todo site"<br>`qualidade/02-regua.md:98`: "Animação sem fim rodando [...] Falha"<br>`qualidade/02-regua.md:139`: "Vale o pior trecho [...] contra 4,5:1"<br>`01-roteiro-da-sessao.md:148`: `conferir-pausa`, "0 pixel muda" | A regra é completa: o contraste, o foco, o teclado, o alvo, os nomes, o movimento reduzido e a pausa. A conferência vem de quatro instrumentos:<br>- a régua, nos blocos 1 a 4;<br>- a `conferir-pausa`;<br>- o axe;<br>- os roteiros de teclado e de leitor de tela, na porta do rascunho. |
| 10 | O desempenho, sem sacrificar a imagem | 4 | 4 | `esteira/00-principios.md:72`: "O peso não corta o design"<br>`esteira/15-desempenho.md:22-24`: "não há teto de peso [...] O que barra o design é a experiência"<br>`esteira/00-principios.md:66-67`: a barreira do travamento e os 60 quadros, "a régua reprova" | O kit tira o teto de bytes para não cortar o design e reprova só o travamento, o CLS e o ritmo dos quadros. As duas portas são a régua e a `quadros.mjs`. |
| 11 | A mesa primeiro e o celular depois, no mesmo nível | 5 | 4 | `esteira/00-principios.md:51-58`: "Dois passes, nesta ordem [...] Nunca os dois juntos [...] mais leve no gesto, nunca mais pobre"<br>`01-roteiro-da-sessao.md:127` e `01-roteiro-da-sessao.md:134`: a porta da mesa e a porta do celular | A regra é explícita. Cada passe tem a sua porta: as capturas aprovadas, a régua, a vitrine e o anti-IA. A tabela "O premium no celular" fica no `identidade.md`. |
| 12 | A liberdade de técnica: a rolagem, o movimento, o 3D e as dependências | 6 | 1 | `esteira/09-movimento.md:138`: "Rolagem com inércia: vedada [...] descartada em definitivo"<br>`esteira/09-movimento.md:244`: "[O 3D é] permitido só no Completo"<br>`esteira/09-movimento.md:124`: "No Essencial e no Profissional, nada ligado à posição da rolagem"<br>`esteira/00-principios.md:157`: "nenhuma dependência sem pedido explícito" | O kit trata o critério, em grande parte, ao contrário. A rolagem com inércia é vedada, o 3D e a cena de rolagem ficam no Completo, e a dependência exige pedido e a regra de tecnologia. Só o movimento é amplo, pelas camadas do plano. |
| 13 | O anti-IA que substitui e enriquece, e não só retira | 6 | 3 | `esteira/11-anti-ia.md:97`: "Marca não é proibição [...] Evitar que a lista vire um catálogo de proibições"<br>`esteira/11-anti-ia.md:439` e `esteira/11-anti-ia.md:451`: a página chapada, "Pesa alto [...] ninguém media a riqueza"<br>`qualidade/11-design-e-anti-ia.md:81`: a marca de peso alto "Reprova" | O enriquecimento é regra e porta: as marcas P, as cinco perguntas que mantêm o recurso e a vitrine. A substituição não é sistemática. O catálogo das marcas (seções 5.1 a 5.7) diz o que tirar sem dizer o que pôr no lugar, e só a coluna "Recomendação" do veredito (`11-anti-ia.md:233`) e o caso da imagem construída (`11-anti-ia.md:249`) o fazem. |
| 14 | O repertório de recursos: ícones, ilustrações, fotos, movimento, 3D, mockups, fontes e paletas | 4 | 2 | `componentes/catalogo.md:51-52`: "3D, cena e vídeo interativo · 51"; "Ícones e ilustração · 22"<br>`esteira/08-imagem-e-fotografia.md:36`, `:58` e `:68`: as fotos de banco e de IA vedadas; "A produção não desenha figuras"<br>`componentes/README.md:302`: "Mockups de aparelho [...] caberiam em qualquer site (slop)" | O catálogo é largo, com cerca de 450 entradas de licença conferida em movimento, 3D, ícones, matéria e cor. Também há fontes por nicho. Mas a foto de banco e a imagem de IA são vedadas, a ilustração está suspensa e o mockup é chamado de slop. O catálogo também é só de consulta: nada obriga a usá-lo. |
| 15 | O "menos é mais" bem-feito: a contenção com elevação da escala e do acabamento | 4 | 3 | `esteira/19-o-padrao-atlas.md:234-236`: "A folha clara extrema [...] O meio-termo é a página sem cor"<br>`esteira/04-direcao-de-arte.md:24`: "tire o acessório que não sai da matéria da marca"<br>`esteira/05-tipografia.md:350`: "Exibição serena" | A contenção vale com a escala de cartaz e a textura, o que é exatamente o critério. A página chapada é marca, e o efeito espalhado (M2), também. O piso obrigatório de matéria, luz e efeitos (`00-principios.md:126`; `09-movimento.md:101`, "Cada plano vem inteiro") puxa para o acréscimo e enfraquece a contenção. |
| 16 | A voz, o objetivo da marca e o conteúdo do cliente | 5 | 2 | `esteira/10-texto-e-conteudo.md:17`: "nos sites de cliente e de exemplo, o registro impessoal vale do mesmo modo"<br>`esteira/02-briefing.md:39`: "Atividade, nas palavras do dono"<br>`01-roteiro-da-sessao.md:100` e `01-roteiro-da-sessao.md:109`: "cada fato com a sua origem no briefing"; a porta do conteúdo | O conteúdo do cliente é forte e conferido: o fato com origem, o `pronto`, a régua no bloco 10 e a tabela de afirmações. O objetivo se resume à ação principal. A voz é a do Atlas, impessoal, imposta a todo cliente: a voz da marca só aparece no kit do Canva (`04-direcao-de-arte.md:87`). |
| 17 | A conformidade legal e a privacidade | 5 | 4 | `esteira/17-conformidade-e-normas.md:258`: "Nenhum site de cliente vai ao ar sem todos os itens marcados"<br>`esteira/00-principios.md:30-40`: "Nenhum pedido externo [...] A régua (bloco 5) acusa"<br>`qualidade/02-regua.md:240`: o bloco 9, de conformidade | A regra é completa: a LGPD, o zero cookie, os conselhos na fonte primária, a autorização de imagem e o contrato de operador. Ela se confere pela porta de publicação item a item, pela régua e pela etapa 10, com quem confere. |
| 18 | Os críticos justos: a calibração, as capturas a dpr 2, a direção como referência fixa e a pergunta "o que acrescentar" | 6 | 2 | `esteira/19-o-padrao-atlas.md:454`: "um agente novo, sem o histórico da construção"<br>`esteira/19-o-padrao-atlas.md:464`: "O que um diretor de arte cortaria, e o que ele acrescentaria?"<br>`esteira/19-o-padrao-atlas.md:477`: "Não elogie"<br>`base/ferramentas/fotografar.mjs:57`: o contexto sem `deviceScaleFactor` (1×) | O crítico de fora existe, é obrigatório em cada rodada e pergunta o que acrescentar. Faltam três dos quatro elementos:<br>- a calibração do crítico: só o detector se calibra (`qualidade/15-revisao-do-impeccable.md:101-105`);<br>- as capturas a 2×: o `fotografar` as faz a 1×;<br>- a direção como referência fixa: a distância se mede contra a vitrine, e o pedido "duro, não elogie" afasta a justiça. |
| 19 | O modelo de condução: a ordem das etapas, e os alertas e as decisões de marca com o condutor | 5 | 4 | `01-roteiro-da-sessao.md:36`: "Cada etapa só começa com a porta da anterior aberta"<br>`claude/commands/proxima-etapa.md:20`: "confira a porta da anterior [...] pare e diga o que falta"<br>`qualidade/11-design-e-anti-ia.md:272`: "vai ao usuário como pergunta, com a recomendação, antes de mudar"<br>`00-do-pedido-ao-site.md:93`: "Diga isso já na entrada" | A ordem das treze etapas é fixa e conferida porta a porta. As paradas são nomeadas e as decisões vão ao `decisoes.md`. As escolhas de marca vão ao aprovador: a identidade, o que contradiz o mundo aprovado e as perguntas da análise de marca (`04-direcao-de-arte.md:91`). |
| 20 | O júri do Awwwards como régua final das avaliações | 4 | 2 | `esteira/19-o-padrao-atlas.md:183`: "o nível dos sites de cliente e de exemplo é o dos sites premiados no Awwwards"<br>`esteira/19-o-padrao-atlas.md:201`: "se o conjunto aguenta o lado a lado com os premiados do nicho"<br>`esteira/00-principios.md:133`: a vitrine, "Quem julga é o sócio de desenvolvimento" | O nível de premiado é regra e o crítico o confere, mas a régua final é a vitrine do Atlas. Os critérios e os pesos do júri (`12-inspiracao-e-referencias.md:60`) só se descrevem: nenhuma avaliação os pontua. |

## O índice

**A fórmula.** Índice = Σ (peso × nota) ÷ 4, de 0 a 100.

| N.º | Peso × nota |
|---|---|
| 1 | 7 × 2 = 14 |
| 2 | 5 × 1 = 5 |
| 3 | 5 × 3 = 15 |
| 4 | 4 × 4 = 16 |
| 5 | 5 × 4 = 20 |
| 6 | 5 × 2 = 10 |
| 7 | 4 × 4 = 16 |
| 8 | 6 × 2 = 12 |
| 9 | 5 × 4 = 20 |
| 10 | 4 × 4 = 16 |
| 11 | 5 × 4 = 20 |
| 12 | 6 × 1 = 6 |
| 13 | 6 × 3 = 18 |
| 14 | 4 × 2 = 8 |
| 15 | 4 × 3 = 12 |
| 16 | 5 × 2 = 10 |
| 17 | 5 × 4 = 20 |
| 18 | 6 × 2 = 12 |
| 19 | 5 × 4 = 20 |
| 20 | 4 × 2 = 8 |
| **Σ** | **278** |

**O índice do kit de antes:** 278 ÷ 4 = **69,5**.

**Por área:**

| Área | Peso | Σ peso × nota | Pontos | Fração da área |
|---|---|---|---|---|
| Design (1 a 7) | 35 | 96 | 24,0 | 69% |
| Usabilidade (8 a 11) | 20 | 68 | 17,0 | 85% |
| Criatividade (12 a 15) | 20 | 44 | 11,0 | 55% |
| Conteúdo (16 e 17) | 10 | 30 | 7,5 | 75% |
| Condução e avaliação (18 a 20) | 15 | 40 | 10,0 | 67% |
| **Total** | **100** | **278** | **69,5** | — |

**A leitura.** O kit de antes é forte no que se mede por máquina e por porta:
- a acessibilidade;
- o desempenho;
- a conformidade;
- a ordem mesa e celular;
- a condução.

Ele é fraco onde a régua pede abertura criativa. As referências premiadas são vedadas como fonte da direção. A técnica é restringida pela rolagem vedada, pelo 3D só no Completo e pela dependência só com pedido. O repertório e a imagem ficam limitados. E a direção de arte aprova a base repintada, e não telas desenhadas.

## As regras de decisão deste avaliador, para pontuar o kit de depois com a mesma mão

1. **O que vale como "conferido":** a nota 4 exige que algo verifique o conteúdo do próprio critério. Pode ser:
   - a régua ou uma ferramenta;
   - um teste;
   - uma porta com veredito;
   - a parada de aprovação do condutor.

   A menção genérica a "avaliação anti-IA" não basta se a avaliação não olha aquele ponto.
2. **A lacuna única:** uma regra conferida que deixa de fora um só elemento nomeado do critério recebe 3 (critérios 3, 13 e 15).
3. **A lacuna central:** a falta de um elemento central do critério, ou de dois ou mais elementos, dá 2. Por exemplo: o desenho de telas no 1, a densidade e o portão no 6, e três dos quatro elementos no 18.
4. **O contrário:** quando uma regra do kit proíbe o que o critério pede, a nota é 0 ou 1. A nota é 1 quando a parte proibida é o centro, mas o resto do critério existe (critérios 2 e 12).
5. **A prova:** toda prova cita a linha que manda, e não o histórico. Onde o kit se contradiz (`19-o-padrao-atlas.md:179`: "Leve deles a direção"), vale a regra declarada como "Regra".
