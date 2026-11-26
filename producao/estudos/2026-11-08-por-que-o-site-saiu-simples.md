---
tipo: estudo
estado: historico
atualizado: 2026-11-08
descricao: "O caso: o site de Andreia Meireles, nutricionista (nutrição e comportamento alimentar), plano Completo, feito com este kit entre 04 e 08.11.2026, em cerca de vinte rodadas de lapidação."
---

# Por que o site saiu simples: estudo de design e da esteira de produção

**O caso:** o site de Andreia Meireles, nutricionista (nutrição e comportamento alimentar), plano Completo, feito com
este kit entre 04 e 08.11.2026, em cerca de vinte rodadas de lapidação.

**O pedido:** o condutor, Matheus Castro Oliveira de Luna Garcia, em 08.11.2026, depois de acessar o site, quis entender
quatro coisas:
- por que o design não teve "um retoque, um enriquecimento, um luxo, um maior acabamento e detalhe", como os sites
  premiados;
- por que as fotos ficaram com qualidade inferior;
- por que a paleta perdeu a fluidez ("o azul do nada");
- o que, dentro do kit de produção, limitou o resultado a "um design liso, enxuto, com nenhum atrativo para clientes
  reais".

**O método:** três estudos independentes, só de leitura, mais a minha leitura de quem conduziu o projeto:
1. a auditoria deste kit e dos registros do projeto (`decisoes.md`, `identidade.md`, `registros/lapidacao.md`);
2. a medição do site no Chrome: as fotos servidas contra as exibidas, a sequência de cores, a grade, a escala e os
   espaçamentos;
3. a pesquisa, com fontes, sobre o júri do Awwwards, as diretrizes e as páginas da Apple e o minimalismo premiado.

Cada citação do kit foi conferida contra o arquivo em 08.11.2026. Quando a diferença importa, o fato verificado e a
inferência vêm separados.

## 1. A resposta direta

**Sim: o site não teve enriquecimento porque esta esteira não tem nenhuma etapa que enriqueça.** Ela foi desenhada para
evitar defeitos:
- **a régua** mede contraste, geometria, quadros e conformidade;
- **o catálogo anti-IA** tem 102 marcas a evitar, e o próprio kit reconhece que ele "só diz o que não fazer";
- **o crítico de fora** é instruído a listar as distâncias e "Não elogie".

Diante de cada apontamento, a resposta mais barata é tirar. Em vinte rodadas, o site foi limpo, não enriquecido. Nenhuma
etapa pede luxo, camada, acabamento, peça sob medida ou design de movimento, e nenhuma mede a riqueza que o Awwwards
premia.

Quatro coisas se somaram a isso:

1. **O material chegou tarde, pequeno e foi degradado.** As fotos entraram na rodada 16, depois da identidade aprovada,
   com 1,1 a 1,7 megapixel, e receberam grão e véus por cima.
2. **As ferramentas típicas de site premiado estão vetadas pelo kit:** a cena presa à rolagem, a rolagem com inércia,
   o 3D no nicho e as dependências de fora.
3. **Não houve direção de arte visual antes do código.** O leiaute nasceu de esboços em texto, sem grade, escala nem
   composição desenhadas, e o esqueleto da base (uma caixa centrada com colunas) virou o leiaute de todas as cenas.
4. **A minha condução reforçou o problema:**
   - trabalhei por rodadas reativas, perseguindo notas e portões;
   - avaliei por capturas sem a densidade de uma tela Retina;
   - deleguei rodadas inteiras a agentes com listas de verificação, que regridem para o seguro;
   - tomei decisões de cor sem consultar o condutor.

**Parte dos vetos nasceu de decisões do próprio condutor,** tomadas para outro contexto e estendidas a todo plano:
- o nível Apple saiu do kit e ficou só no site do Atlas (03.11.2026);
- nada preso com animação ligada à rolagem, em todo plano, o Completo incluído (03.11.2026, um pedido feito no site do
  Atlas);
- a paleta do modelo do Canva entra quando o cliente a adotou (04.11.2026).

Essas decisões não estão erradas em si. O efeito somado, sem uma etapa que enriqueça, foi o site liso.

**Uma causa de fora do kit: o plugin Ponytail** (acrescentado em 08.11.2026, depois da pergunta do condutor).
- **O que é:** um plugin de estilo de código, na versão 5.1.0, que estava ativo no modo "full" durante todo o projeto.
- **Onde age:** os ganchos dele injetam as mesmas regras na sessão principal e em todo agente aberto, inclusive nos que
  construíram o site.
- **As regras que empurram para a retirada:**
  - "The best code is the code never written";
  - um pedido vago recebe "the smallest version that does the core job";
  - "Deletion beats addition";
  - "Never add a dependency for a few lines";
  - "Skip features, options and flexibility nobody asked for".
- **O registro no kit:** `claude/ferramental.md` o tratava como "escolha pessoal, não regra da produção", mas na prática
  ele chegou a todos os agentes.
- **O peso:** não dá para medir quanto pesou. Aponta, porém, na mesma direção das causas do kit: tirar, e não criar.
- **O que foi feito:** desligado nesta sessão, a pedido do condutor. O kit passa a desligá-lo durante a produção de
  sites (`claude/ferramental.md`).

**Uma correção de enquadramento: o problema não é o minimalismo.** O Awwwards premia o minimalismo: cerca de 10% dos
Sites do Dia do último ano levam a tag "Minimal", e 27% a tag "Clean". Mas só o minimalismo bem-acabado, com poucos
elementos, cada um no máximo de escala e acabamento. A Apple escreve isso nas suas diretrizes: "Simplicity isn't
minimalism".

O site ficou **pobre, não mínimo**. Tirou elementos sem elevar o que sobrou, e ainda carregou a superfície: seis tons de
fundo, grão, véus e vidro.

## 2. O que se mediu

### 2.1 As fotos

| Medida | Valor | O que significa |
|---|---|---|
| Resolução dos arquivos recebidos | 1,1 a 1,7 MP (854 a 1600 px no lado maior) | cerca de 7% de uma foto de câmera de 24 MP |
| Peso e metadados | de 116 a 246 KB, sem dados de câmera, todos exportados em 07.11, às 12h49 | cópias reduzidas, provavelmente pelo envio por chat |
| Ampliação da capa, mesa Retina (1440 px, dpr 2) | 2,25× | a foto aparece com menos da metade dos pixels de que a tela precisa |
| Ampliação da capa, celular (390 px, dpr 3) | 1,98× | idem, na primeira impressão do site |
| Ampliação da faixa do prato, de A consulta e de Onde | de 2,25× a 2,32× | idem |
| Detalhe fino (variância do laplaciano) | de 2,5 a 11 nas fotos ampliadas; de 129 a 181 nas que aparecem a menos de 1× | a perda de nitidez é medível, não só uma impressão |
| Tratamento sobre toda foto | grão a 22%, véu claro a 30%, queda para o oliva a 34% | ruído sintético: a variância da capa sobe de 5,8 para 13,2 |
| O que o celular recebia (até 08.11) | só a versão menor de cada foto (de 540 a 640 px) | a foto saía esticada de 1,7 a 2,6× |
| Qualidade da recompressão | 0,86, sobre arquivos já comprimidos | perda em cima de perda |

No recorte ampliado da capa, a pele parece cera, os cílios e as sobrancelhas se borram e o cabelo sai em blocos. Os
dentes e o brinco têm o halo da compressão.

### 2.2 A paleta

| Medida | Valor |
|---|---|
| Sequência de fundos no Início | oliva (a capa) → azul → campo (verde médio) → papel → oliva → areia → oliva (o rodapé): sete faixas, seis cortes |
| Salto médio de luminosidade entre cenas vizinhas (L do OKLCH, de 0 a 1) | 0,57, em cortes secos |
| Matiz do azul | 216°, o único tom frio do site; todos os outros fundos ficam entre 87° e 138° |
| Área do azul no Início | 21% da página (24% no celular), logo depois da capa escura |
| Cores de fundo por página | Início, 6; A consulta, 4; as outras, de 2 a 3; o site todo, 6 |
| Valores de cor diferentes no CSS | 73 |
| A paleta do logotipo dela | uma família só de matiz (de 92° a 128°): oliva, lima e creme |

### 2.3 A composição (mesa, 1440 px)

| Medida | Valor | O que se espera de um site premiado |
|---|---|---|
| Tamanhos de letra em uso | 35 combinações, com saltos de 1,01 a 1,80 entre um tamanho e o seguinte | uma escala de razão fixa, com seis a oito tamanhos |
| Título principal | de 71 a 140 px, conforme a página | o mesmo em todas as páginas |
| Maior texto do Início | "13h às 19h", a 252 px, 1,8× o título da capa | o título é o maior texto |
| Medidas de espaço entre cenas | 11 (de 0 a 360 px); no celular, 14 | três medidas, em ritmo |
| Alinhamentos verticais por página | de 10 a 16, até 9 fora da grade | todos os blocos no começo de uma coluna |
| Páginas que abrem com foto | 2 de 6 | todas, com imagem dominante |
| O molde das cenas | faixa de cor lisa, texto à esquerda, foto de 100% ou de até 12% | composição variada, com sobreposição e escala média |

As referências premiadas do nicho (Heva Health, Q Psychology, Twofold) abrem com a foto em 100% da tela, com dois a sete
elementos. Nelas, a paleta sai da imagem ou é um sistema único.

## 3. Os fatores, um a um

### Fator 1. A imagem: resolução, ampliação e tratamento

**O que se vê:** fotos moles, pele de cera, cabelo em blocos, um véu que acinzenta os rostos.

**A evidência:** a seção 2.1.

**O que no kit levou a isso:**
- Não há portão de qualidade de imagem. Na régua, a única falha de imagem é a "Imagem sem `alt`"
  (`qualidade/02-regua.md`).
- A regra das larguras conta em px CSS e ignora a densidade de pixels: "gere as larguras que o leiaute usa (por exemplo,
  480, 960, 1440 e 1920 px)" (`esteira/08-imagem-e-fotografia.md`).
- O mínimo de "3.000 px ou mais no lado maior" vale só para a entrega do fotógrafo contratado (`esteira/08`). Para o
  material que o cliente envia, o kit só aconselha "Mandar o arquivo original, não a foto reencaminhada pelo WhatsApp".
- O protocolo de captura do crítico, na mesa, é de 1440 × 900 a 1×, em JPEG de qualidade 70
  (`qualidade/11-design-e-anti-ia.md`). A falta de nitidez numa tela Retina é invisível para ele.

**O que no processo levou a isso:**
- **O critério de ampliação.** O projeto adotou "~1,25× o tamanho nativo em px CSS a dpr 1" (`components/foto.tsx`),
  que ignora a tela Retina. Com ele, a foto de borda a borda passou como aceitável.
- **Os originais.** Ninguém pediu os originais, embora o inventário das fotos já avisasse: "de borda a borda numa tela de
  1440 px, ela sai mole" (`material/fotos/sessao-2026-11/LEIAME.md`).
- **O celular.** Ele servia só a versão menor. A regra "só a menor abaixo de 1024 px" nasceu em 04.11, porque decodificar
  a maior no meio da rolagem parava a tela, e passou a valer para as fotos da sessão (`components/foto.tsx`). O
  desempenho ganhou da imagem.
- **A recompressão** a 0,86, sobre arquivos já comprimidos (`ferramentas/recortar-foto.mjs`).
- **O grão e os véus sobre os rostos.** Eles contrariam o próprio kit: "Rosto de pessoa real não recebe filtro"
  (`esteira/19-o-padrao-atlas.md`).

**O que muda:**
- um portão de imagem: o lado maior com pelo menos 2× a largura em que a foto aparece (2.880 px para uma foto de borda a
  borda numa tela de 1440 px);
- os originais por link, nunca por chat;
- a régua medindo a ampliação efetiva;
- o crítico recebendo capturas a dpr 2;
- rosto sem filtro.

### Fator 2. A ordem das etapas

**O que se vê:** as fotos parecem encaixadas em caixas que não foram feitas para elas.

**O que no kit levou a isso:** no passe da mesa, o roteiro põe as páginas no item 1 e as fotos no item 4, depois das
funcionalidades e dos módulos (`01-roteiro-da-sessao.md`). A identidade se aprova antes, sem as fotos.

**O que no processo levou a isso:** a identidade foi aprovada sobre capturas sem as fotos da sessão. As fotos chegaram na
rodada 16 (07.11) e foram encaixadas no leiaute pronto, cena por cena.

**O que muda:** as fotos (ou a sessão planejada, com a lista de cenas) vêm antes da direção de arte, e a composição parte
da imagem.

### Fator 3. A paleta e o "azul do nada"

**O que se vê:** cortes de cor bruscos, e um azul frio que aparece entre tons quentes, sem ponte.

**A evidência:** a seção 2.2.

**O que no kit levou a isso:**
- **A paleta do modelo.** O passo da direção de marca do cliente manda adotar a paleta do modelo que ele usa: "Do modelo,
  ele adotou a paleta e as fontes: entram, com a origem escrita" (`esteira/04-direcao-de-arte.md`, passo 3.1, decidido
  em 04.11.2026). A regra diz que as cores entram, mas não em que proporção.
- **Os saltos.** As regras de cena mandam a cor saltar: "No campo de cor, o valor se inverte a cada duas ou três cenas"
  (`esteira/19`). A marca C15 condena "a emenda que vira névoa", o degradê do escuro ao claro entre duas cenas
  (`esteira/11`). Sobra o corte seco.
- **A medida.** As regras medem só a luminosidade, nunca o matiz. A régua mede contraste, não harmonia.
- **A contagem.** O kit pede "Duas ou três cores-mestras e um acento" (`esteira/19`), mas nenhuma régua conta as cores.

**O que no processo levou a isso:**
- **A origem.** A paleta veio inteira do kit comercial do Canva que ela adotou ("Coleção Nutri", usado também por outras
  nutricionistas), e não do logotipo dela (`registros/analise-de-marca.md`).
- **O azul é dela.** É a caixa translúcida que ela põe sobre as fotos nas publicações (`decisoes.md`, 04.11.2026). O
  erro foi de proporção e de lugar: nas publicações, o azul é uma caixa sobre a foto; no site, virou uma faixa de 21% do
  Início, entre tons quentes e sem ponte. Daí o "azul do nada".
- **A decisão sem consulta.** Em 05.11, depois que o condutor tirou a cena da trajetória do Início, eu passei a
  abordagem do oliva para o azul "para não emendar duas cenas de oliva", sem consultá-lo. A mudança ficou registrada como
  "consequência" das escolhas dele (`decisoes.md`). Era uma decisão de marca e pedia um alerta.

**O que muda:**
- uma regra de paleta: dois neutros e um acento, na proporção 60-30-10, medidos no matiz e na luminosidade;
- uma cor nova só entra com aviso ao condutor;
- a "virada de valor" revista: menos cortes, transições pela foto, e o escuro só no começo e no fim.

### Fator 4. A composição e a grade

**O que se vê:** "simples, plano"; o mesmo molde de cena repetido; nenhuma "engenharia de design".

**A evidência:** a seção 2.3.

**O que no kit levou a isso:**
- **Não há direção de arte visual antes do código.** O leiaute é "O conceito numa frase, com um esboço em ASCII da capa
  no celular e na mesa" (`esteira/04`), e o Figma recebe telas já codificadas.
- **A base de código só ensina colunas numa caixa centrada.** A página da base se declara "ANDAIME" (`base/app/page.tsx`)
  e trabalha com `envelope` e `max-w-pagina`. Não há peças editoriais: sobreposição, camadas, foto atravessando a grade,
  escala relativa. No projeto, toda cena mora na mesma caixa centrada.
- **As referências não guiam.** As premiadas "não são fonte da direção" (`esteira/04`), e "o nível Apple […] saiu do
  kit" (`esteira/19`, por decisão do condutor em 03.11.2026).

**O que no processo levou a isso:** cada rodada corrigiu cenas isoladas, em resposta a apontamentos. Nunca houve uma
passada de composição do site inteiro, com grade e ritmo definidos.

**O que muda:** uma direção de arte visual, desenhada e aprovada antes do código, com:
- a grade de 12 colunas;
- a escala tipográfica;
- três medidas de espaço;
- as composições de cena, com imagem dominante, sobreposição e escala média.

### Fator 5. A tipografia e a escala

**O que se vê:** títulos de tamanhos aleatórios, e um número (o horário) maior que o título da capa.

**A evidência:** 35 combinações de tamanho, sem razão fixa; o título principal muda de 71 a 140 px.

**O que no kit levou a isso:** os tamanhos são tokens por projeto, sem uma escala obrigatória nem uma conferência de
consistência entre as páginas.

**O que no processo levou a isso:** os tamanhos foram mexidos a cada rodada, em cada cena, para responder ao crítico,
sem nunca fixar a escala.

**O que muda:**
- uma escala de razão fixa (por exemplo, 1,333 a partir de 18 px: 18, 24, 32, 42, 56, 75, 100 e 133);
- o mesmo título principal em todas as páginas;
- a razão título/corpo de 4 a 5×, como nas páginas da Apple.

### Fator 6. O acabamento, o detalhe e o "luxo"

**O que se vê:** nenhum retoque, nenhuma camada, nenhum detalhe que recompense o olhar.

**O que no kit levou a isso:**
- **O catálogo anti-IA** (`esteira/11`) tem 102 marcas a evitar. O próprio kit reconhece o efeito em três lugares:
  - o catálogo "só diz o que não fazer" (`esteira/11`);
  - "Na dúvida, os agentes cortaram o gesto ousado" (`esteira/19`);
  - sobre a nutrição, "O passe foi de limpeza, não de enriquecimento" (`esteira/20`).
- **O crítico** é instruído: "Seja específico […] e duro", "Não elogie" (`esteira/19`). Não há pergunta sobre o que
  acrescentar.
- **O vazio sem substituto.** O kit trata o espaço em branco minimalista como estética média de IA (`esteira/04`), mas
  não define o acabamento premium que o substitui.

**O que no processo levou a isso:** ao longo das rodadas saíram, entre outras peças:
- a sombra longa de cartão (rodada 7);
- a faixa de vidro vertical (rodada 14);
- a cena dos quatro tempos (rodada 18);
- boa parte dos recortes de foto (rodadas 18 e 19).

Cada retirada respondia a uma crítica, e nenhuma veio acompanhada de uma elevação equivalente (`registros/lapidacao.md`).

**O que muda:**
- um princípio de contenção escrito ("a simplicidade não é minimalismo"): cada rodada que tira um elemento tem de elevar
  a escala ou o acabamento do que fica;
- o crítico responde também "o que acrescentar" e compara com as referências premiadas;
- uma lista de acabamentos esperados: microinterações no foco e no ponteiro, estados de botão, transições entre seções,
  detalhe tipográfico e imagem de compartilhamento.

### Fator 7. O movimento

**O que se vê:** um site parado entre a capa e o rodapé.

**O que no kit levou a isso:**
- "Nada preso com animação ligada à rolagem", em todo plano, o Completo incluído (`esteira/09-movimento.md`, desde
  03.11.2026);
- a rolagem com inércia, "Vedada pela ata v3.0" (`00-do-pedido-ao-site.md`);
- "Sem peça 3D: o assunto não pede" (`esteira/nichos/nutricao.md`);
- nenhuma dependência fora da lista aprovada (`claude/novo-site.md`).

Para comparar: a Apple usa onze grupos de animação ligados à rolagem só na página do MacBook Air, e metade dos Sites do
Dia do último ano leva a tag "Animation".

**O que no processo levou a isso:** o 3D saiu por decisão do condutor (04.11: "não vejo o 3d sendo uma boa opção, foque
em um design mais moderno, translúcido"). O movimento que restou é de entrada (a revelação das fotos, o brotar das
folhas), e nenhuma cena conduz a rolagem.

**O que muda:**
- uma cena ligada à rolagem por página, contida, com controle de pausa e com o estado final para quem reduz o movimento;
- transições consistentes entre as seções, que o prêmio de desenvolvimento do Awwwards pede.

### Fator 8. O laço de avaliação

**O que se vê:** vinte rodadas que não saíram da faixa de 6,5 a 7.

**O que no kit levou a isso:**
- **A régua** deixa de fora "Julgar gosto, direção de arte, 'cara de IA'" e manda isso ao crítico
  (`qualidade/02-regua.md`).
- **As capturas.** Na mesa, o crítico vê capturas a 1× e em JPEG de qualidade 70: não vê nitidez nem movimento.
- **A série.** O crítico aponta série e marca, e a correção mais barata de uma série é apagá-la.

**O que no processo levou a isso:** as notas foram tratadas como alvo, e as rodadas corrigiram o que o crítico de cada
rodada apontou. Críticos sucessivos pediram coisas opostas: o da rodada 10, "O ramo em três formas"; o da rodada 17,
"Um desenho de folha só" (`registros/lapidacao.md`). Sem uma direção de arte firme, o site seguiu o último crítico.

**O que muda:**
- o crítico recebe a direção de arte aprovada como referência fixa, além das referências premiadas;
- as capturas vão a dpr 2;
- as rodadas seguem a direção, e o crítico mede a distância até ela.

### Fator 9. As referências

**O que se vê:** um site que não se parece com nenhum premiado do nicho.

**O que no kit levou a isso:** as referências "não são fonte da direção" (`esteira/04`), e nenhuma referência premiada
entra como alvo no começo do projeto.

**O que no processo levou a isso:** a pesquisa das referências premiadas do nicho (onze sites verificados) só foi feita
na rodada 18, quando a direção já estava dada.

**O que muda:** três a cinco referências premiadas do nicho como alvo desde o briefing, com as notas do júri.

### Fator 10. A condução

**O que se vê:** decisões que o condutor não tomou, e problemas sobre os quais ele não foi avisado.

**O que levou a isso:**
- conduzi por rodadas reativas e delegadas, com o foco nas réguas e nas notas;
- não olhei as fotos numa tela Retina;
- não pedi os originais;
- decidi o azul sem consulta;
- não alertei sobre a paleta nem sobre a qualidade das fotos antes que o condutor as visse.

**O que muda:**
- toda decisão de marca (uma cor nova, a troca de tom de uma cena, um filtro sobre foto) vai antes ao condutor;
- a revisão de cada rodada inclui a tela Retina e o celular real;
- o condutor recebe alertas sobre o material antes da construção.

## 4. O que o Awwwards e a Apple valorizam

**O júri do Awwwards (fato verificado):** design 40%, usabilidade 30%, criatividade 20% e conteúdo 10%
(awwwards.com/about-evaluation). O prêmio de desenvolvimento pede, entre outros pontos, imagens para telas Retina e
animação consistente nas transições entre seções.

**O minimalismo no Awwwards (fato verificado):**
- nos 372 Sites do Dia de novembro de 2025 a novembro de 2026, 10% levam a tag "Minimal", 27% "Clean", 50% "Animation"
  e 36% "3D"; metade dos minimalistas também leva animação;
- a definição do próprio Awwwards: "Less is more… The three fundamentals of minimal design are balance, alignment and
  contrast"; e "Clean design focuses on the careful and precise positioning of the important elements… conveys
  elegance" (awwwards.com/websites/minimal e /clean);
- o blog do Awwwards: o minimalismo "has to be done right otherwise it just turns out to be dull".

**A Apple (fato verificado):**
- as diretrizes (2026): "Simplicity isn't minimalism"; "strive for stunning visuals, smooth animations, precise
  wording"; "Minimize the number of typefaces"; "Use color consistently";
- a página do MacBook Air:
  - imagens em 2× (1960 px para 980 px de tela);
  - uma família tipográfica, com título de 80 px sobre corpo de 17 px (4,7×);
  - dois fundos neutros alternados e um único acento azul;
  - onze grupos de animação ligados à rolagem.

**As cores dos premiados (fato verificado):** o Awwwards registra uma ou duas cores dominantes por Site do Dia. A dupla
mais comum é neutro e neutro (54%), ou um neutro e um acento (37%).

**No nicho (fato verificado):**
- Os três Sites do Dia de saúde e terapia verificados (Renate Rechner, Maxima Therapy e Heva Health) têm médias simples
  de 7,1 a 7,8. Em dois deles, a criatividade é a nota mais alta (8,07 e 8,12), e nenhum tem 8 em todas as categorias.
- A Odyssée (clínica de estética, Site do Dia em 08.10.2026, design 7,56) usa:
  - duas fontes e grade de 12 colunas;
  - duas cores que se invertem entre as seções;
  - fotografia macro em tela cheia.

**A síntese (inferência):** o "menos é mais" é valorizado quando o pouco que resta está no máximo de escala e
acabamento: uma imagem dominante em alta resolução, uma escala tipográfica de contraste forte, uma grade rigorosa, poucos
tons e movimento contido e consistente. O site atual inverteu isso.

## 5. As limitações do kit, regra a regra

| Onde, no kit | A regra | O efeito no site | A proposta |
|---|---|---|---|
| `qualidade/02-regua.md` | a única falha de imagem é a falta de `alt`; o gosto e a direção de arte ficam de fora | fotos moles e composição pobre passaram em todas as rodadas | portão de imagem (ampliação efetiva) e revisão de composição |
| `esteira/08` | larguras em px CSS, sem densidade; 3.000 px só para o fotógrafo contratado | originais de 1280 px aceitos | lado maior ≥ 2× a largura exibida; originais por link |
| `qualidade/11` | capturas do crítico, na mesa, a 1× e em JPEG 70 | a falta de nitidez nunca foi vista | capturas a dpr 2, em PNG |
| `01-roteiro-da-sessao.md` | páginas antes, fotos depois | fotos encaixadas num leiaute pronto | fotos antes da direção de arte |
| `esteira/04`, passo 3.1 | a paleta do modelo do cliente entra, sem dizer em que proporção | o azul das caixas dela virou faixa | a paleta parte do logotipo; as cores do modelo entram com o papel e a proporção que têm nele |
| `esteira/19` e `esteira/11` (C15) | o valor se inverte a cada duas ou três cenas; o degradê entre cenas é marca de IA | seis cortes secos; o azul solto | dois neutros e um acento, medidos no matiz; a transição pela foto |
| `esteira/04` | leiaute em esboço ASCII; referências não são fonte | nenhuma grade nem escala desenhadas | direção de arte visual aprovada antes do código |
| `base/app/page.tsx` | o andaime de caixa centrada com colunas | o mesmo molde em todas as cenas | peças editoriais na base: sobreposição, camadas, escala |
| `esteira/11` | 102 marcas a evitar; o catálogo "só diz o que não fazer" | as rodadas tiram em vez de criar | o princípio de contenção e uma lista de acabamentos esperados |
| `esteira/09`; `esteira/nichos/nutricao.md` | nada preso à rolagem; sem 3D na nutrição | um site parado | uma cena ligada à rolagem por página, contida |
| `00-do-pedido-ao-site.md` | a rolagem com inércia, vedada pela ata | a rolagem crua, sem peso | rever com a ata, contida |
| `esteira/19` | "Rosto de pessoa real não recebe filtro" | descumprida: grão e véus sobre os rostos | cumprir, e a régua conferir |

## 6. As propostas para a esteira

1. **Um portão de imagem:** a foto precisa ter pelo menos o dobro dos pixels da área onde aparece. Os originais vêm por
   link, a régua mede a ampliação efetiva, e o crítico vê capturas a dpr 2.
2. **As fotos antes da direção de arte:** a identidade parte das fotos, ou da sessão planejada com a lista de cenas.
3. **Uma direção de arte visual antes do código:** grade, escala tipográfica de razão fixa, três medidas de espaço e as
   composições de cena, desenhadas e aprovadas.
4. **Uma regra de paleta:** dois neutros e um acento, medidos no matiz e na luminosidade. Uma cor nova só entra com aviso
   ao condutor.
5. **Um princípio de contenção:** "a simplicidade não é minimalismo". Cada rodada que tira tem de elevar o que fica.
6. **O crítico também diz o que acrescentar,** contra a direção aprovada e contra as referências premiadas do nicho.
7. **Rever os vetos:** uma cena ligada à rolagem por página, contida e com pausa; o 3D como opção de direção, e não como
   veto de nicho.
8. **Cumprir a regra que já existe:** rosto sem filtro.
9. **Referências premiadas desde o briefing:** três a cinco do nicho, com as notas do júri.
10. **Alertas ao condutor:** toda decisão de marca e todo problema de material vão ao condutor antes da construção.

## 7. O plano para o site

**Já, sem material novo:**
- tirar o grão e os véus das fotos;
- nenhuma foto além de ~1,1× numa tela Retina: molduras de até ~720 px na mesa, até chegarem os originais;
- três superfícies (papel, areia e oliva) e um acento (o lima); o azul só em caixas, até ~5% da área;
- uma escala tipográfica, o mesmo título principal em todas as páginas e o horário no tamanho de um subtítulo;
- três medidas de espaço entre as cenas, e todos os blocos na grade;
- uma foto dominante na primeira tela de cada página.

**Com os originais da câmera (por link):** as sangrias de verdade, em 2.880 px, e a capa de borda a borda sem perda.

**Com a direção de arte nova:** uma passada de composição do site inteiro, desenhada antes de ser codificada.

**O estado da pasta:** a rodada interrompida em 08.11 deixou mudanças sem commit: os defeitos da rodada 19 e as fotos
regeradas a 0,92, com o `srcset` do celular corrigido. Elas vão na direção deste estudo, mas precisam ser conferidas
antes de qualquer commit.

## 8. As decisões do condutor

1. **O site:** aplicar já o plano da seção 7 (sim, não ou com ajustes)?
2. **O kit:** adotar as propostas da seção 6 (todas, item a item ou nenhuma)? O kit em `producao/` não se altera sem a
   aprovação do condutor, e o repositório principal do kit também precisa receber o que for aprovado.
3. **As fotos:** conseguir com a fotógrafa os arquivos originais, por link (Google Drive, WeTransfer ou o WhatsApp como
   "documento")?
4. **A direção de arte:** fazer uma direção visual nova, desenhada antes do código, partindo das fotos e das referências
   premiadas do nicho?
5. **Os vetos:** liberar uma cena ligada à rolagem por página? Reabrir o 3D como opção?
6. **A paleta:** fixar dois neutros e um acento a partir do logotipo (oliva, creme e lima), com o azul só em detalhes?
7. **As mudanças sem commit da rodada interrompida:** conferir e manter, ou descartar?

## Anexo: fontes e dados

- awwwards.com/about-evaluation (os critérios e os pesos)
- awwwards.com/websites/minimal e awwwards.com/websites/clean (as definições)
- awwwards.com/websites/sites_of_the_day (a contagem das tags)
- awwwards.com/how-the-concept-of-minimalism-in-web-design-came-about-and-why-it-stayed.html
- developer.apple.com/design/human-interface-guidelines (design-principles, typography, color)
- nngroup.com/articles/characteristics-minimalism e nngroup.com/articles/flat-ui-less-attention-cause-uncertainty
- as referências do nicho verificadas: `material/vitrine/nicho/`, no projeto da cliente
- o relatório em PDF, com os recortes ampliados das fotos: `material/relatorios/2026-11-08-estudo-de-design.pdf`, no
  projeto da cliente (fora do git, porque traz as fotos dela)
- o registro no projeto: `registros/estudo-de-design-2026-11-08.md`
