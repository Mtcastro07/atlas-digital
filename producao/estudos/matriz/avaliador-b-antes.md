---
tipo: estudo
estado: historico
atualizado: 2026-11-09
descricao: "O kit extraído em `/Users/Matheus/.claude-atlas/jobs/d6a86fbc/tmp/kit-antes/producao/`."
---

# Avaliador B · o kit de antes (08.11.2026)

**Objeto.** O kit extraído em `/Users/Matheus/.claude-atlas/jobs/d6a86fbc/tmp/kit-antes/producao/`. Os caminhos abaixo são relativos a essa pasta.

**Régua.** `producao/estudos/2026-11-08-matriz-de-maturidade.md`: notas de 0 a 4, na escala literal (0, ausente ou contrário; 1, mencionado sem obrigar; 2, regra parcial ou enfraquecida por limites; 3, regra completa sem conferência; 4, regra completa e conferida por régua, teste, portão ou parada de aprovação do condutor).

**Critério de desempate adotado.** Quando falta à regra uma das partes nomeadas no critério, a nota é 2, ainda que haja portão. A nota 3 vale para a regra completa sem conferência, ou com conferência que não alcança a parte central do critério. A nota 4 exige a regra completa e o portão sobre ela. Quando o kit manda o contrário do que o critério pede, a nota é 0 ou 1, conforme o peso do contrário.

## A tabela

| N.º | Critério | Peso | Nota | Prova (arquivo:linha, citação curta) | Justificativa |
|---|---|---|---|---|---|
| 1 | A direção de arte visual como etapa principal, antes do código, a partir do negócio, do público e do objetivo, com telas desenhadas e aprovadas | 7 | 2 | `01-roteiro-da-sessao.md:84` ("o roteiro de cenas da página inicial (cada cena com a composição em esboço…)"); `01-roteiro-da-sessao.md:94` ("Pare e pergunte: sempre, para a aprovação. Nenhum componente novo antes dela"); `claude/commands/direcao-de-arte.md:35-36` (as capturas e o Figma levam "a página inicial com a identidade nova", isto é, a base com os tokens); `04-direcao-de-arte.md:36` (painéis no [E]: "Um: o sistema do nicho ajustado") | A etapa existe antes do código, parte do briefing visual (assunto, público, tarefa) e tem parada de aprovação. Mas as telas aprovadas são o esboço em ASCII e a página de fábrica repintada, que o próprio kit chama de andaime; a composição real nasce na construção, e o Essencial recebe direção reduzida. |
| 2 | As referências premiadas e o repertório de inspiração como fonte da direção | 5 | 1 | `12-inspiracao-e-referencias.md:19` ("As referências premiadas calibram o ofício […], nunca a direção"); `04-direcao-de-arte.md:80` ("não são fonte da direção") | O kit tem um repertório largo de premiados medidos (`12`, seção 5.1; `19`, seção 4.1), mas proíbe expressamente que ele seja fonte da direção. É o contrário do critério, atenuado pelo uso das referências para calibrar o acabamento. |
| 3 | A cor: teoria, harmonia, papéis e proporção, e a adaptação de paletas oferecidas | 5 | 3 | `06-cor-forma-e-superficie.md:77` ("A paleta se constrói em OKLCH […] De quatro a seis cores nomeadas, cada uma com papel"); `06-cor-forma-e-superficie.md:94` ("Um acento, em até 10% da tela"); `19-o-padrao-atlas.md:228` ("O site escolhe uma estratégia de cor e de valor"); `04-direcao-de-arte.md:87` ("Do modelo, ele adotou a paleta e as fontes: entram, com a origem escrita"); `04-direcao-de-arte.md:265` (a cor do cliente sem contraste "vai para o fundo da ação ou para o acento") | Papéis, proporção, teoria perceptual e adaptação de paleta oferecida estão escritos, e o contraste é porta da régua (bloco 4). A harmonia só aparece como estrutura (cores-mestras e um acento, `19:250`), sem teoria de relação entre matizes, e nada a confere. |
| 4 | A tipografia: escala fixa, com critérios ligados à direção | 4 | 3 | `05-tipografia.md:332` ("Nenhum tamanho fora da escala nas páginas do site"); `05-tipografia.md:350` ("O site se compromete com uma postura tipográfica, e o identidade.md a declara"); `05-tipografia.md:54` ("Sai do briefing visual […], nunca do hábito"); `qualidade/02-regua.md:459` ("a família, a escala, a sombra e a grade são candidatas a verificação nova") | A regra é completa e ligada à direção. A escala declarada passa pela aprovação do `identidade.md`, mas o respeito a ela no código não tem verificação: a régua só avisa a razão do título (bloco 6), e os sites de exemplo admitem tamanhos em colchete (`05:334`). |
| 5 | A grade, a composição e o ritmo de espaço | 5 | 3 | `07-composicao.md:25` ("A grade sai do tipo"); `07-composicao.md:48` ("Todo espaço é múltiplo de 4 px"); `07-composicao.md:69` ("O mesmo espaço em toda parte, sem ritmo, é marca de IA"); `19-o-padrao-atlas.md:133` ("A página inicial é uma sequência de cenas"); `07-composicao.md:72-73` (a regra do ESLint "Enquanto ela não é adotada") | Grade, cenas e ritmo têm regra completa, e o roteiro de cenas se aprova antes do código. A grade e o ritmo de espaço, porém, não têm conferência adotada: o lint é plano, e a régua não mede a grade (`qualidade/02-regua.md:459`). |
| 6 | A qualidade de imagem: o recebimento dos originais, o portão de resolução e a densidade de tela | 5 | 2 | `08-imagem-e-fotografia.md:191` ("Mandar o arquivo original, não a foto reencaminhada pelo WhatsApp"); `08-imagem-e-fotografia.md:209` (fotógrafo: "3.000 px ou mais no lado maior"); `base/ferramentas/preparar-fotos.mjs:61` ("foto menor que a menor largura: sai no tamanho dela, sem ampliar") | O pedido dos originais está escrito. Não há portão de resolução (a ferramenta aceita a foto pequena e a publica como está; a triagem de `08:193` não mede pixels), e a densidade de tela não é regra, só consequência do `srcset`. |
| 7 | O acabamento e o detalhe: o que se espera de um site premiado, além da ausência de defeitos | 4 | 4 | `00-principios.md:124` ("Todo site de marca […] tem as sete camadas"); `00-principios.md:133` ("O site mais pobre que a referência do seu plano não passa, por mais correto que esteja"); `19-o-padrao-atlas.md:489` ("'Pendente' não abre a porta") | O piso das sete camadas, os estados de interface (`19`, seção 6.1) e as rodadas de lapidação formam a regra, e o teste da vitrine é porta com veredito. É exatamente o "além da ausência de defeitos". |
| 8 | O público e as dores dele: a jornada e a conversão | 6 | 2 | `04-direcao-de-arte.md:51` ("O público: quem chega ao site e de onde"); `02-briefing.md:42` ("Cliente típico", campo sem ●); `07-composicao.md:151` ("o quê → onde → quando → quanto → contato"); `07-composicao.md:132-133` (a ação até 60% e 45% da altura) | A conversão está bem tratada (a ação única, a ordem das perguntas, a posição da ação, com aviso da régua no bloco 6). O público é uma linha do briefing visual e um campo opcional; as dores do visitante e a jornada não têm método nem registro obrigatório. |
| 9 | A acessibilidade e o movimento reduzido | 5 | 4 | `00-principios.md:79` ("WCAG 2.2 nível AA em todo site"); `00-principios.md:46` ("Com prefers-reduced-motion, nada se move e nada some"); `qualidade/02-regua.md:97-98` (texto invisível e animação sem fim com movimento reduzido: "Falha") | A regra é completa e a régua a reprova (blocos 2, 3 e 4), com o axe, o roteiro de teclado e o `conferir-pausa` na porta do rascunho (`01-roteiro-da-sessao.md:148-155`). |
| 10 | O desempenho, sem sacrificar a imagem | 4 | 4 | `15-desempenho.md:22` ("não há teto de peso"); `15-desempenho.md:24` ("O que barra o design é a experiência, não o peso"); `15-desempenho.md:29` ("O peso compra o que se vê"); `00-principios.md:67` (os 60 quadros: "Porta: a régua dos quadros reprova") | O kit troca o teto de bytes pela barreira do travamento e pelo ritmo dos quadros, ambos portas da régua, e declara que o peso não corta o design nem a imagem. |
| 11 | A mesa primeiro e o celular depois, no mesmo nível | 5 | 4 | `00-principios.md:54-56` ("Dois passes, nesta ordem, cada um com foco total"); `00-principios.md:58` ("O premium chega inteiro ao celular, mais leve no gesto, nunca mais pobre"); `01-roteiro-da-sessao.md:134` (a porta do celular) | A ordem e a paridade de nível estão escritas, e cada passe tem a sua porta (capturas aprovadas, régua, anti-IA e vitrine). |
| 12 | A liberdade de técnica: a rolagem, o movimento, o 3D e as dependências | 6 | 1 | `09-movimento.md:138` ("Rolagem com inércia: vedada"); `09-movimento.md:124` ("No Essencial e no Profissional, nada ligado à posição da rolagem"); `09-movimento.md:244` (3D "Permitido só no Completo"); `13-tecnologia-e-estrutura.md:51` (three.js, Spline e Unicorn Studio "fora, de propósito"); `00-principios.md:157` ("nenhuma dependência sem pedido explícito") | O kit trata a técnica pela vedação e pelo degrau do plano, o contrário de liberdade. Sobra alguma abertura (o WebGL próprio no Completo, o catálogo de componentes), o que tira a nota de 0. |
| 13 | O anti-IA que substitui e enriquece, e não só retira | 6 | 3 | `11-anti-ia.md:97` ("Marca não é proibição"); `11-anti-ia.md:439` ("a marca é a ausência, e é a outra cara do modelo pronto"); `11-anti-ia.md:451` ("ninguém media a riqueza"); `11-anti-ia.md:235` (cada achado com "Recomendação"); `qualidade/11-design-e-anti-ia.md:81` (peso alto "Reprova") | A página chapada é marca de peso alto, e a porta a reprova: o kit pune a falta, não só o excesso. A substituição, porém, não é sistemática: o catálogo das marcas diz como reconhecer, não o que pôr no lugar, e a recomendação fica a cargo de cada veredito. |
| 14 | O repertório de recursos: ícones, ilustrações, fotos, movimento, 3D, mockups, fontes e paletas | 4 | 2 | `componentes/README.md:3-11` (o catálogo: registros, coleções, pacotes, ícones, técnicas, demos); `08-imagem-e-fotografia.md:68` ("A produção não desenha figuras"); `00-principios.md:15` ("nenhuma foto de banco de imagens nem imagem gerada por IA") | Movimento, 3D, ícones, matéria e ferramentas de paleta têm catálogo com licença conferida. Ilustração e foto de terceiro são vedadas, e mockups não aparecem: o repertório cobre só parte do critério. |
| 15 | O "menos é mais" bem-feito: a contenção com elevação da escala e do acabamento | 4 | 3 | `19-o-padrao-atlas.md:234` (a folha clara extrema: "o claro dominante, com a tipografia em escala de cartaz e a textura do material"); `04-direcao-de-arte.md:24` ("tire o acessório que não sai da matéria da marca"); `09-movimento.md:101` ("um Completo sem cena nem objeto em 3D […] não cumpre o plano") | A contenção com escala e matéria é uma das três estratégias, e a contenção pobre é marca P de peso alto. Não é princípio geral, e a camada obrigatória de cada plano força efeitos onde a contenção pediria menos. |
| 16 | A voz, o objetivo da marca e o conteúdo do cliente | 5 | 2 | `00-principios.md:22` ("Cada afirmação do texto tem origem no briefing"); `02-briefing.md:39` ("com as palavras dele, não com as de um gerador"); `10-texto-e-conteudo.md:17` ("nos sites de cliente e de exemplo, o registro impessoal vale do mesmo modo") | O conteúdo do cliente é regra conferida (o `pronto`, a tabela de afirmações, a régua no bloco 10). A voz, porém, é a da casa, imposta a todo cliente; a voz da marca só aparece no caso do kit do Canva (`04:87`). |
| 17 | A conformidade legal e a privacidade | 5 | 4 | `17-conformidade-e-normas.md:258` ("Nenhum site de cliente vai ao ar sem todos os itens marcados"); `00-principios.md:33-34` ("Nenhum pedido externo"; "Nada gravado no aparelho do visitante"); `qualidade/02-regua.md:240-251` (o bloco 9) | A lei, os conselhos e a LGPD estão escritos, com a porta de publicação, a etapa 10 com o sócio responsável e a régua (blocos 5 e 9). |
| 18 | Os críticos justos: a calibração, as capturas a dpr 2, a direção como referência fixa e a pergunta "o que acrescentar" | 6 | 2 | `19-o-padrao-atlas.md:464` ("O que um diretor de arte cortaria, e o que ele acrescentaria?"); `19-o-padrao-atlas.md:476-477` ("Seja específico […] e duro […] Não elogie"); `qualidade/11-design-e-anti-ia.md:65` ("Mesa: 1440 × 900 a 1×"); `base/ferramentas/fotografar.mjs:57` (contexto sem `deviceScaleFactor`); `qualidade/15-revisao-do-impeccable.md:54` ("Vence o identidade.md aprovado") | Há o crítico de fora, a pergunta do que acrescentar e o `identidade.md` como referência no Impeccable, cujo detector tem calibração registrada (`15:101-105`). O crítico de design não é calibrado (o pedido manda ser duro e não elogiar), e as capturas da mesa saem a 1×. |
| 19 | O modelo de condução: a ordem das etapas, e os alertas e as decisões de marca com o condutor | 5 | 4 | `01-roteiro-da-sessao.md:36` ("Cada etapa só começa com a porta da anterior aberta"); `01-roteiro-da-sessao.md:93` (quem decide a identidade é o condutor); `01-roteiro-da-sessao.md:259-266` (o relatório de cada etapa, com o pendente e a porta); `04-direcao-de-arte.md:91` ("as perguntas de design ao condutor antes de reconstruir") | A ordem é fixa e tem portas; as paradas ("Pare e pergunte") e o relatório de cada etapa levam os alertas ao condutor, e a decisão de marca é dele. |
| 20 | O júri do Awwwards como régua final das avaliações | 4 | 2 | `19-o-padrao-atlas.md:183` ("o nível dos sites de cliente e de exemplo é o dos sites premiados no Awwwards"); `19-o-padrao-atlas.md:201` ("se o conjunto aguenta o lado a lado com os premiados do nicho"); `00-principios.md:133` (a vitrine: "lado a lado com o site do Atlas e com o site de exemplo do mesmo plano") | O nível premiado é regra, e o crítico de fora o confere. Mas a régua final é a vitrine do Atlas e do exemplo do plano; os critérios e os pesos do júri só se descrevem (`12-inspiracao-e-referencias.md:60`) e não pontuam nenhuma avaliação. |

## O índice

**A fórmula:** Σ (peso × nota) ÷ 4.

| N.º | Peso | Nota | Peso × nota |
|---|---|---|---|
| 1 | 7 | 2 | 14 |
| 2 | 5 | 1 | 5 |
| 3 | 5 | 3 | 15 |
| 4 | 4 | 3 | 12 |
| 5 | 5 | 3 | 15 |
| 6 | 5 | 2 | 10 |
| 7 | 4 | 4 | 16 |
| 8 | 6 | 2 | 12 |
| 9 | 5 | 4 | 20 |
| 10 | 4 | 4 | 16 |
| 11 | 5 | 4 | 20 |
| 12 | 6 | 1 | 6 |
| 13 | 6 | 3 | 18 |
| 14 | 4 | 2 | 8 |
| 15 | 4 | 3 | 12 |
| 16 | 5 | 2 | 10 |
| 17 | 5 | 4 | 20 |
| 18 | 6 | 2 | 12 |
| 19 | 5 | 4 | 20 |
| 20 | 4 | 2 | 8 |
| **Soma** | **100** | | **269** |

**O cálculo:** 269 ÷ 4 = **67,25**.

**Por grupo:**
- **Design (35):** 14 + 5 + 15 + 12 + 15 + 10 + 16 = 87; 87 ÷ 4 = 21,75 de 35 (62%).
- **Usabilidade (20):** 12 + 20 + 16 + 20 = 68; 68 ÷ 4 = 17,00 de 20 (85%).
- **Criatividade (20):** 6 + 18 + 8 + 12 = 44; 44 ÷ 4 = 11,00 de 20 (55%).
- **Conteúdo (10):** 10 + 20 = 30; 30 ÷ 4 = 7,50 de 10 (75%).
- **Condução e avaliação (15):** 12 + 20 + 8 = 40; 40 ÷ 4 = 10,00 de 15 (67%).

**Onde o kit de antes é mais fraco:** onde ele manda o contrário do critério (a referência premiada fora da direção, n.º 2; a técnica vedada ou presa ao plano, n.º 12), e onde a regra existe sem a parte central (as telas desenhadas antes do código, n.º 1; o portão de resolução e a densidade, n.º 6; o público e as dores, n.º 8; a voz da marca, n.º 16; o crítico calibrado e a captura a dpr 2, n.º 18; o júri como régua, n.º 20). **Onde é mais forte:** nos portões da régua (acessibilidade, desempenho, conformidade), nos dois passes e no teste da vitrine.
