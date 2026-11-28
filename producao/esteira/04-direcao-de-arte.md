---
tipo: regra
estado: vigente
atualizado: 2026-11-26
descricao: "A etapa principal da esteira (`00-principios.md`, seção 7.1): o processo que transforma o negócio, o ponto de vista do cliente, o objetivo da marca e a dor do público numa direção de arte visual desenhada — o conceito, as referências, os…"
---

# 04 · Direção de arte e identidade própria

> **Para que serve.** A etapa principal da esteira (`00-principios.md`, seção 7.1): o processo que transforma o negócio, o ponto de vista do cliente, o objetivo da marca e a dor do público numa direção de arte visual **desenhada** — o conceito, as referências, os style tiles, as telas-chave da mesa, o protótipo de movimento e o sistema —, aprovada pelo condutor num caderno em PDF, com as imagens, **antes de qualquer linha de código**; e as provas de que ela atrai o público, não é genérica e não é igual à de outro cliente. Os detalhes de cada eixo estão em `05-tipografia.md`, `06-cor-forma-e-superficie.md`, `07-composicao.md`, `08-imagem-e-fotografia.md` e `09-movimento.md`; o repertório, em `22-repertorio.md`; o método de julgamento, em `11-anti-ia.md`; como o caderno se faz e passa ao código, em `../03-da-identidade-ao-codigo.md`.
>
> **Estado.** RATIFICADO em 08.10.2026. Base: o padrão de design de 08.10.2026, os estudos sobre sites com cara de IA, o `shadcn create` e a experiência dos três sites de exemplo, que saíram "sem parentesco" a pedido do usuário em 01.10.2026.
>
> **REVISTO em 08.11.2026, pelo condutor** (Matheus Castro Oliveira de Luna Garcia), depois do site de Andreia Meireles, que saiu "liso, enxuto, sem atrativo" (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`). O pedido dele: "o primordial para a criação de qualquer site é a necessidade de ser formulada uma direção de arte visual de acordo com o comércio e pontos de vista do cliente, o objetivo da marca, sua composição e derivados. Essa deve ser a parte mais crítica das análises e com maior esforço dentro da produção dos sites, pois quero sites que sejam atrativos não apenas ao cliente, mas também para aqueles que possuem as dores de não ter um site especializado. As partes da esteira que neguem ou que vão contra isso devem ser retiradas imediatamente." Saíram: o leiaute em esboço ASCII; a aprovação por capturas da base repintada; as referências premiadas que "não são fonte da direção"; o Essencial com "o sistema do nicho ajustado" no lugar de uma direção; o Figma obrigatório. No lugar: as fases dos estúdios premiados, as telas desenhadas, o protótipo, a medida com o público e o caderno (`../estudos/2026-11-08-direcao-de-arte-e-tipografia.md`; o registro em `../estudos/2026-11-08-integracao-1-processo.md`). Revisto de novo no mesmo dia, na integração 6 (`../estudos/2026-11-08-integracao-6-voz-e-fidelidade.md`): a voz do site de cliente é a do cliente, fixada na folha de voz do caderno (passos 1.1 e 6.4, critério 1); o teste com o público, sem acesso a ele, registra o motivo e o que o substituiu, e o júri simulado não o substitui por inteiro (passo 6.3); o `data-pagina` das telas-chave, para a conferência de fidelidade (passo 6.1).

---

## 1. O princípio

**A direção de arte é a etapa principal, e se faz antes do código.** Ela decide como o site será; o código só a executa. Nenhum site começa a ser programado sem ela aprovada, e ela se aprova por imagens, e não por texto (`00-principios.md`, seção 7.1). É a etapa de maior esforço de todo plano (`03-planos.md`, seção 10).

**A identidade sai do negócio e do assunto, não do catálogo.** O ponto de vista do dono, o objetivo da marca, a dor de quem procura o serviço, o material, o vocabulário e os objetos do ofício são de onde vêm as escolhas visuais:
- o latão e o couro da barbearia;
- o papel de receita da nutrição;
- a etiqueta de obra do depósito.

A skill de design da Anthropic diz o mesmo: "The subject's industry, subject matter, materials, and vernacular are where distinctive visual choices come from" [V]. O contrário também foi descrito: pedido amplo tende a render uma estética globalmente média (espaço em branco minimalista, sans-serif padrão), e, num exemplo do artigo, o modelo justificou como "preferência cultural" um leiaute minimalista que passou por cima da preferência regional por leiautes densos no design web japonês (Shin et al., 2026, seções 2.1 e 5.3.1, https://arxiv.org/abs/2603.13036) [FU].

O que caberia em qualquer site é marca de IA (`11-anti-ia.md`).

**O mínimo premiado não é o vazio.** O espaço em branco "médio" que a pesquisa acima descreve é o vazio: tirar sem elevar. O minimalismo que o Awwwards premia é a redução com elevação: o que fica sobe de escala, de resolução e de acabamento (`12-inspiracao-e-referencias.md`, seção 3.6).

**As duas audiências.** O site atrai quem procura o serviço do cliente (o público e a dor dele, medidos no passo 6.3) e também quem o vê como vitrine: o dono de negócio que sente a falta de um site especializado e quer um igual (pedido do condutor, 08.11.2026). Por isso o nível é o dos premiados, e não o da média do ramo.

**As referências são fonte da direção** (desde 08.11.2026, pela diretriz do condutor): o mundo físico do cliente dá a matéria; as referências premiadas e o repertório de inspiração dão a ambição, a linguagem e o ofício (passos 3 e 3.2). O que se veda é a cópia de um site, e não a fonte. A Apple deixa de ser referência dos sites de marca; o júri do Awwwards é a régua das avaliações (`12-inspiracao-e-referencias.md`).

**Objetivo.** Um ativo distintivo vale por fama vezes unicidade (Ehrenberg-Bass): o que todo concorrente também tem não distingue ninguém, e o ativo famoso que o concorrente também usa cai no quadrante "evitar". No Atlas, distinguem o globo do logotipo, a esfera da capa e as fichas de latão da barbearia; não distinguem a tarja num título nem o número grande com legenda (`11-anti-ia.md`, seção 1.3). E a primeira impressão favorece o simples e o familiar (Tuch et al., 2012) [V]. Por isso:

**A regra de ouro: a navegação convencional; todo o resto sai da direção.** Menu no alto, ação à vista e rodapé com contato e WhatsApp são convenções que o visitante espera, e quebrá-las piora a primeira impressão. A convenção diz **onde** as coisas ficam, e não **como** elas são: a composição de cada cena, a grade, a escala, a imagem e a forma de cada componente saem da direção de arte desenhada (`07-composicao.md`, seção 1; `19-o-padrao-atlas.md`, seções 3 e 4).

**Uma só ideia ousada, levada a toda a página** (revisto em 09.10.2026; antes, "um elemento memorável por site; o resto, quieto e disciplinado"). A ideia é o mundo da marca (`19-o-padrao-atlas.md`, seção 3), e ela pode ter muitos efeitos, desde que todos saiam da mesma matéria e da mesma luz, como o bronze do Atlas e o latão da barbearia: um sistema, e não efeitos espalhados (M2). Em cada cena, um ponto focal (`07-composicao.md`, seção 4). Vários efeitos espalhados, cada um de uma origem, leem como gerados; um sistema orquestrado, não. Antes de dar por pronto, tire o acessório que não sai da matéria da marca (o conselho de Chanel, na skill de design da Anthropic), nunca o que é dela, **e eleve o que fica:** cada retirada leva a escala, o acabamento ou o detalhe do que sobra um degrau acima (pedido do condutor, 08.11.2026: "não basta retirar"). Levar a ideia a toda a página não é aplicar o mesmo efeito em toda seção: dentro do site, cada efeito fica onde é o momento, e nada se aplica em série (DECIDIDO em 14.10.2026, `20-repeticao-dentro-do-site.md`).

**O que fica, em toda direção** (a lei e a privacidade não se negociam): a norma do conselho do cliente (`nichos/<nicho>.md`; `00-principios.md`, princípio 2), a verdade sobre o cliente (princípio 1), a privacidade (princípio 3), as licenças das fontes, das imagens e das peças (`05-tipografia.md`, seção 3; `08-imagem-e-fotografia.md`; `../componentes/README.md`), o direito de imagem (Código Civil, art. 20) e a acessibilidade exigida em lei (Lei 13.146/2015; `16-acessibilidade.md`). Premiado não é gabarito de acessibilidade nem de norma.

---

## 2. As fases, as paradas e o que o plano muda

**A ordem.** As fases da mesa vêm primeiro e fecham na aprovação do caderno; as telas do celular se desenham no começo do passe do celular, com a mesma aprovação por imagens (`00-principios.md`, seção 5). No roteiro (`../01-roteiro-da-sessao.md`, etapa 4), as fases são as sub-etapas N1 a N5.

| # | Fase | Os passos (seção 3) | O que sai | A parada do condutor |
|---|---|---|---|---|
| 1 | **A imersão** (N1) | 1, 2, 3 e 3.1 | A página de imersão: o negócio, o ponto de vista, o vocabulário, o inventário do material (as fotos conferidas no recebimento) e a marca que o cliente já tem | **O material basta?** Se não, os originais ou a sessão se pedem agora, antes de qualquer direção |
| 2 | **A estratégia e a narrativa** (N2) | 1.1 | A página de estratégia: o objetivo da marca, o público e a dor, as duas audiências, a tarefa de cada página, a história da página inicial cena a cena, a folha de voz e o rascunho dos textos-chave, já nela | **A história, a estrutura e a voz** |
| 3 | **As referências, o conceito e as rotas** (N3) | 3.2, 4, 5 e 6 | O quadro de referências; o conceito e as rotas; um style tile por rota; a colagem de elementos | **A escolha da rota**, sobre os style tiles, em PDF |
| 4 | **As telas-chave da mesa** (N4) | 6.1, 7, 8 e 9 | As telas acabadas a 1440 × 900 e dpr 2, com o sistema; os testes do prompt parecido, do desconhecido e de unicidade | — (seguem para o caderno) |
| 5 | **O protótipo de movimento e o de risco** (N5) | 6.2 | O vídeo do momento-assinatura e da transição; a peça de risco medida | — (seguem para o caderno) |
| 6 | **A medida e a aprovação** (fim da etapa 4) | 6.3, 6.4 e 10 | A medida da atratividade; o caderno em PDF; o registro | **A aprovação do caderno**, pelos doze critérios do passo 6.4. Nenhuma linha de código do site antes dela |
| 7 | **As telas do celular** (no começo do passe do celular, N7) | 6.1 | As mesmas telas a 390 × 844, com a versão de toque de cada momento; o passe parte das telas do celular que o caderno já traz (a capa e, no [P] e no [C], mais duas; desde 10.11.2026, P9), e as que faltam se desenham no começo dele | **A aprovação das telas do celular**, antes do código do celular |

**Cada parada** é uma mensagem do Claude Code ao condutor, com os arquivos (os PDF e os PNG), e só a resposta dele abre a fase seguinte. O condutor pode juntar paradas, por escrito; a aprovação do caderno não se junta à construção.

**O que o plano muda: a extensão da direção, nunca a existência nem a profundidade dela** (REVISTO em 08.11.2026, pelo condutor; antes, o Essencial recebia "o sistema do nicho ajustado" e um painel só):

| | [E] | [P] | [C] |
|---|---|---|---|
| Ponto de partida | O negócio, o ponto de vista e a dor; a marca do cliente; as referências premiadas; o sistema do nicho como uma das referências, nunca como resultado | Idem | Idem |
| Briefing visual e estratégia | ✓ | ✓ | ✓ |
| Adjetivos por pares de opostos | ✓ | ✓ | ✓ |
| Referências do mundo físico | ✓ (mínimo cinco, fotografadas no briefing) | ✓ (idem) | ✓ (idem) |
| Quadro de referências premiadas | ✓ (de três a cinco referências-alvo, com as notas do júri, e de seis a doze de detalhe) | ✓ (idem) | ✓ (idem) |
| Rotas, nos style tiles ou nas stylescapes | Duas | Três | Três |
| Colagem de elementos | ✓ | ✓ | ✓ |
| Tipografia | Escolhida para a marca, com a escala fixa do caráter (`05-tipografia.md`, seção 6.0) e a licença conferida | Idem | Idem |
| Telas-chave da mesa (e, no passe do celular, as do celular) | 3 (a capa do Início, uma cena do Início, a ação); e, no caderno, a capa do celular | 5 (e mais duas, uma delas de página interna de decisão); e, no caderno, a capa e duas telas do celular (uma cena do Início e a ação) | 7, mais a peça-assinatura; e, no caderno, a capa e duas telas do celular (uma cena do Início e a ação) |
| Protótipo de movimento | O momento da capa e uma transição | A capa e uma transição | A capa, as transições e a peça-assinatura |
| Medida da atratividade com o público | ✓ | ✓ | ✓ |
| Peça-assinatura sob medida | — | — | ✓ (`14-funcionalidades/08-peca-assinatura.md`) |
| Teste de unicidade | Contra os outros clientes do mesmo nicho | + três concorrentes locais | Idem, com captura lado a lado |

**O tempo.** A direção tem o maior bloco de horas do plano (`03-planos.md`, seção 10) e, desde 15.11.2026, dois tempos no calendário do cliente (`01-processo.md`, seção 3): **a direção curta**, da imersão ao caderno curto (a rota, a capa e uma página interna, na mesa e no celular), aprovada pelo condutor no meio do dia do MVP (D+1), antes do código dele; e **a direção completa** (as telas-chave de todas as páginas e o protótipo de movimento), aprovada pelo condutor até D+4 e pelo cliente na primeira checagem (D+5). Revoga o prazo próprio de 2, 3 ou 5 dias úteis, de 08.11.2026.

**Objetivo.** O site de Andreia Meireles teve a direção de arte em texto, com um esboço em ASCII, aprovada por capturas da base com os tokens novos, em duas a três horas: o código preencheu o vazio com o andaime, e o site saiu liso (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`, fatores 2, 4 e 10). Os estúdios premiados começam pelo objetivo, pelo conceito e pelo quadro de referências, alinham barato (o esboço, a tela em cinza, a "Proposed art direction") e validam o movimento com protótipo antes de executar (`../estudos/2026-11-08-direcao-de-arte-e-tipografia.md`, seção 2) [V].

---

## 3. O processo, passo a passo

### Passo 1 · A imersão e o briefing visual

**Regra.** A direção não começa sem estas entradas, lidas por inteiro:

| Entrada | De onde vem | Para que serve |
|---|---|---|
| **O negócio e o ponto de vista do cliente** | O briefing, Bloco 6 (`02-briefing.md`), nas palavras do dono | Da frase do dono sai o conceito |
| **O objetivo da marca** | Idem | Dele sai a tarefa de cada tela-chave |
| **O público e a dor dele** | Idem, e as perguntas que o cliente mais recebe | Dele sai o critério de atratividade (passo 6.3) |
| **A marca que o cliente já tem** | O logotipo, o que ele publica, o kit que usa (passo 3.1) | É o ponto de partida da cor, da forma e da peça-assinatura |
| **As fotos, ou a sessão planejada com a lista de cenas** | Os originais, por link ou como Documento, conferidos no recebimento (`node ferramentas/conferir-fotos.mjs`; `08-imagem-e-fotografia.md`) | A composição parte da imagem: foto encaixada num leiaute pronto sai como caixa que não foi feita para ela (diagnóstico de 08.11.2026, fator 2) |
| **As normas do conselho** | A etapa 3, que vem antes desta (`nichos/<nicho>.md`) | O que a direção não pode mostrar nem prometer. Na nutrição: nada de paciente, de corpo nem de prato de "resultado" (CFN 599/2018, art. 58) [V] |
| **Os concorrentes locais** | O briefing | A base do teste de unicidade |
| **Os artefatos do ofício, no original, e a luz do lugar** ([P][C]; desde 10.11.2026, P10) | O briefing, Blocos 6 e 7: o receituário, o carimbo, a folha timbrada, a embalagem, em branco e sem dado de pessoa; o vídeo da luz do lugar, sem gente | A peça-assinatura e a matéria da marca saem do objeto real, e não da reconstrução; a luz real alimenta o sistema de fundo |
| **A ousadia aceita**, de 1 a 5 (desde 10.11.2026, P10) | O briefing, Bloco 6, pela ficha da ousadia | Entra na estratégia (passo 1.1): diz até onde a rota-desafiante pode ir e quem a sustentará diante do cliente; não poda as rotas |

**Como fazer.**
1. **O inventário do material:** cada foto com o lado maior, a origem (original da câmera ou cópia de aplicativo), a luz e o que mostra; o que falta fotografar; o que não serve. A foto que não aguenta a moldura que a direção quer (o dobro dos pixels da área, em tela Retina) se diz já, com o pedido dos originais ou da sessão (`08-imagem-e-fotografia.md`; `../qualidade/regua/conferir-imagem.mjs`).
2. **O vocabulário do ofício:** as palavras do dono, os objetos, os materiais, os rituais do atendimento.
3. **O briefing visual**, em `identidade.md`, antes de qualquer outra coisa:
   1. **O assunto:** o que é o negócio, com as palavras do dono.
   2. **O ponto de vista:** o que o dono pensa do ofício e quer que todo cliente saiba; o que faz de diferente.
   3. **O público e a dor:** quem chega ao site, de onde (cartão, busca, indicação) e o que procura sem achar, numa frase ("procuro X e não acho Y").
   4. **A tarefa principal da página:** a ação única do briefing.
   5. **Três adjetivos da marca:** dos pares de opostos do briefing (passo 2).
   6. **O único elemento memorável:** o que este site terá e nenhum outro.

**Objetivo.** Sem isso não há como separar assinatura de padrão na avaliação anti-IA, e o agente não tem por onde fugir da resposta mais típica (a "convergência distributiva"). Os estúdios premiados dizem o objetivo antes de qualquer desenho: "Our main objective, from the logo to the live website, was to showcase the photographer's work" (Obys, Estúdio do Ano 2023 no Awwwards, https://www.awwwards.com/case-study-olga-prudka-site.html) [V].

**Como conferir.** A página de imersão do caderno (o negócio, o ponto de vista, o vocabulário e o inventário) e o briefing visual no `identidade.md`. **Parada do condutor:** o material basta?

### Passo 1.1 · A estratégia e a narrativa

**Regra.** Antes da forma, escreve-se o que o site precisa fazer:
1. **O objetivo da marca**, em duas linhas: como o dono quer que falem do negócio daqui a dois anos; que cliente o site precisa trazer, e qual não.
2. **O público e a dor:** o que essa pessoa já tentou, que dúvida ou medo traz, o que procura na internet e não acha, por onde chega e o que a faz desistir.
3. **As duas audiências:** quem procura o serviço; e quem, vendo o site, quer um igual para o próprio negócio (seção 1).
4. **A proposta de valor que se entende em 10 segundos**: o que é, para quem é e o que fazer, com a ação (NN/g, https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/) [V].
5. **O mapa das páginas do plano** e a tarefa de cada uma.
6. **A história da página inicial, cena a cena:** o que o visitante entende e sente em cada uma (o roteiro de cenas de `19-o-padrao-atlas.md`, seção 4, ainda sem desenho).
7. **A folha de voz** (REVISTO em 08.11.2026, pelo condutor; antes, o texto do cliente saía no registro impessoal da casa): a voz do site é a do cliente, tirada do briefing, das publicações dele (passo 3.1, item 2) e das frases dele, e fixada numa página do caderno, com o tom numa frase, de três a quatro eixos entre dois polos (formal ou próximo, sóbrio ou caloroso, técnico ou leigo, contido ou entusiasmado), de três a cinco frases de exemplo do próprio cliente, com a origem, a pessoa e o tratamento, e o que nunca se diz. Dentro do que fica em qualquer voz: a norma do conselho, nenhum superlativo sem prova, a linguagem clara e simples para o público dele, a LGPD e o Código de Defesa do Consumidor (`10-texto-e-conteudo.md`, seção 1.2; a forma, `modelos/identidade.md`, seção 1.2).
8. **O rascunho dos textos-chave**, na voz da folha e com a origem de cada fato no briefing (`10-texto-e-conteudo.md`), para as telas-chave já levarem o texto real.
9. **O que a norma veda**, da etapa 3, posto ao lado da dor: a dor orienta a composição e a hierarquia, mas não autoriza promessa de resultado, depoimento nem imagem de paciente (`nichos/<nicho>.md`).

**Objetivo.** A narrativa vem antes da forma nos premiados ("We started by shaping the story") [FU], e o texto real nas telas evita o leiaute desenhado para um texto que não existe. A estratégia é o critério para escolher entre as rotas: a rota que responde melhor à dor ganha.

**Como conferir.** A página de estratégia do caderno, com a frase do público; a folha de voz, com as frases do cliente e a origem de cada uma; e o `conteudo/ROTEIRO.md` em rascunho. **Parada do condutor:** a história, a estrutura e a voz. O texto que depende do cliente vai a ele pelo sócio de vendas.

### Passo 2 · Os adjetivos, por pares de opostos

Os pares perguntados no briefing:
- tradicional ou moderno;
- sóbrio ou caloroso;
- popular ou exclusivo;
- técnico ou acolhedor;
- discreto ou expressivo.

Cada adjetivo escolhido vira uma consequência escrita. Por exemplo, "sóbrio" leva a uma paleta de pouca saturação, ao caráter Sereno ou Editorial da escala (`05-tipografia.md`, seção 6.0) e a um acento só na ação.

**Objetivo.** Perguntados por opostos, os adjetivos saem utilizáveis (Warren, *Style Tiles*) [V]; perguntados soltos, todo dono diz "moderno e acolhedor".

### Passo 3 · As referências do mundo físico

No mínimo cinco, fotografadas no briefing:
- o letreiro, a fachada e os materiais;
- as ferramentas, o uniforme, a embalagem;
- o cardápio impresso, o receituário, o talão.

Delas saem a cor, a textura, a forma e às vezes a tipografia: o letreiro pintado à mão da barbearia, o estêncil do depósito, a serifa do receituário.

**Objetivo.** O mundo físico dá a matéria da marca; as referências premiadas e o repertório dão a direção da linguagem e do nível: a composição, a escala, a imagem, o movimento e o detalhe que o júri do Awwwards premia (`12-inspiracao-e-referencias.md`, seções 1 e 6). As três fontes entram juntas, antes do conceito (passo 3.2). O risco de copiar — o "efeito moodboard" (Alex Murrell, "The Age of Average", https://www.alexmurrell.co.uk/articles/the-age-of-average) [FU] e a "fixação de projeto" (Jansson e Smith, 1991) [FU] — se trata com método, e não com proibição: várias referências, de mais de um ramo, cada uma com o princípio que se tira dela (e não o objeto), traduzidas para o mundo do cliente e postas à prova pelo teste do prompt parecido (passo 7), pelo de unicidade (passo 9) e pelo teste de distância (`12-inspiracao-e-referencias.md`, seção 6.2).

### Passo 3.1 · Quando o cliente já tem direção de marca (o logotipo, um kit do Canva, o perfil)

DECIDIDO em 04.11.2026, pelo condutor Matheus Castro Oliveira de Luna Garcia, no site da Andreia Meireles ("vamos redirecionar o modelo do site [...] considerando, além do formulário, [...] a direção de marca, como ela utiliza e derivados, [...] feito com base na apresentação do Canva, então considere também cores, e que a logo dela seria a anexada"; "você tem minha permissão para adicionar isso dentro da esteira de produção"). Quando o cliente manda a apresentação de marca que usa (um kit de modelos do Canva, um manual, o perfil da rede), ela entra **na imersão**, antes do conceito:
1. **Separar o que é dele do que é do modelo.** O kit comprado no Canva traz a persona de exemplo, os textos "insira aqui" e fotos de banco; outras empresas do mesmo ramo usam o mesmo kit. É dele: o logotipo, as cores do logotipo, o que ele já publica (o perfil), a voz das frases dele e o rosto dele. Do modelo, ele **adotou** a paleta e as fontes:
   - **a paleta entra adaptada**, pelo método de `06-cor-forma-e-superficie.md`, seção 2.1, com a origem, o papel e a área de cada cor escritos. As cores do logotipo mandam; as do modelo se ajustam a elas. Uma cor do modelo pode ficar fora da composição, ou só em detalhe, quando não tem ponte com a família da marca. Isso vai ao condutor como decisão;
   - **a fonte entra só depois de conferida a licença de web comercial e de hospedagem própria da família**, na fundição dela (muitas fontes de kit são do Google Fonts, com a OFL). A licença do editor do kit não basta: o uso dentro do Canva não autoriza o uso no site (`05-tipografia.md`, seção 3).
2. **Ler o kit inteiro**, página por página (ou por inventário com agente, quando são muitas), e anotar: a paleta com os hex exatos (o `read-design` do Canva os dá), as fontes, os gestos tipográficos (a palavra em itálico, a caixa alta espaçada), os elementos gráficos recorrentes, o tom dos textos de exemplo e o estilo das fotos.
3. **Conferir contra a norma e o kit do Atlas:** o tom de venda do modelo ("sua melhor versão", emagrecimento) e as fotos de corpo **não entram**; as fotos de banco do próprio modelo também não (circulam nos perfis de outras empresas do ramo, e a licença delas fora do programa do modelo não foi conferida); o repertório de banco do site sai da direção de arte (`08-imagem-e-fotografia.md`, seção 2.2); a fonte que o catálogo anti-IA marca (T4, T5) entra só porque é do cliente, com o motivo escrito (seção 5).
4. **O logotipo é a fonte mais forte:** a peça-assinatura e a forma saem dele quando ele tem um elemento do ofício (no site da Andreia Meireles, o ramo de folhas do monograma).
5. **O relatório da análise** (`registros/analise-de-marca.md`), com as perguntas de design ao condutor antes do conceito, no PDF de decisões (`12-inspiracao-e-referencias.md`, seção 6.4).
6. **Devolver ao Canva o principal**, depois da aprovação do condutor: páginas novas logo depois da capa do kit do cliente (o logotipo e o conceito, a paleta por função com o contraste, a tipografia, a voz e as imagens, o site), feitas como imagem com as fontes da marca e com a indicação "Página criada pela Atlas Digital". A gravação no Canva só depois da aprovação explícita (a ferramenta exige); o resto do kit não se toca.

### Passo 3.2 · O quadro de referências premiadas e o repertório (fonte da direção, desde 08.11.2026)

DECIDIDO em 08.11.2026, pelo condutor ("quero que sua direção também se inspire em sites que foram considerados os melhores"; "não se inspire na Apple, e sim nos melhores sites dentro do Awwwards, sempre").

**Regra.** No mesmo momento das referências do mundo físico, e antes do conceito:
1. **O quadro do projeto** (`12-inspiracao-e-referencias.md`, seção 6.1), na seção 3.1 do `identidade.md`:
   - **de três a cinco referências-alvo**, que dão a direção: pelo menos duas premiadas do nicho ou do ramo vizinho, com as notas do júri; pelo menos uma premiada de fora do ramo, que resolva a linguagem da marca; uma de criatividade alta (8 ou mais no Awwwards), cuja ideia se traduza para o negócio;
   - **de seis a doze referências de detalhe**, que dão o acabamento: um componente, uma transição, um estado, um fluxo.
2. **O quadro de cada rota** (passo 4), de 12 a 20 imagens de pelo menos três fontes: um premiado do nicho, um de fora do nicho e do repertório, e o mundo físico do cliente. As fontes do repertório: o Awwwards (Site do Dia, do Mês e do Ano, e os "Elements"), o Behance, o Dribbble, o SiteInspire, o Land-book, o Godly, o Lapa Ninja, o Collect UI, o Lookup.design e o Mobbin para os fluxos; as fotos de banco e o material de terceiros como repertório, com a licença (`22-repertorio.md`; `08-imagem-e-fotografia.md`, seção 2.2).
3. **A ficha de cada referência:** o site e a página do prêmio, o prêmio, a data e as notas; o que se toma, como princípio e sem o objeto ("a foto em tela cheia faz o papel do título"); a tradução para esta marca; o que não se toma (o texto, a imagem, o código, o logotipo); a norma sob a qual a referência opera; e **o momento** (desde 10.11.2026, F4): o que ela faz em movimento e só se vê nele (a transição, a cena ligada à rolagem, a resposta ao ponteiro, a 404), estudado pela ferramenta comum, que grava a tira, o vídeo e as medidas e para diante do desafio de robô sem contorná-lo (`node producao/ferramentas/estudar-referencia.mjs <endereço>`; `12-inspiracao-e-referencias.md`, seções 6 e 6.1). Nunca a página inteira de outro site.
4. **O quadro vai ao condutor com o conceito** (passo 4) e vira o alvo das avaliações: o crítico de fora e o teste da vitrine comparam o site com ele, nota a nota (`19-o-padrao-atlas.md`, seções 8.5 e 8.6; `../qualidade/11-design-e-anti-ia.md`).

As capturas das referências ficam em `material/referencias/`, fora do git: são obra de terceiros. Os estúdios premiados começam assim: "We always start the design part of work with a mood board" (Obys, Estúdio do Ano 2023 no Awwwards, https://www.awwwards.com/case-study-olga-prudka-site.html) [V].

**Objetivo.** No site de Andreia Meireles, as referências premiadas só entraram na rodada 18, quando a direção já estava dada, e o site não se parecia com nenhum premiado do nicho (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`, fator 9).

**Como conferir.** O quadro do projeto está no `identidade.md`, e o de cada rota no caderno, com as fichas. Nenhuma tela-chave reproduz a composição inteira de uma referência: o crítico de fora as compara lado a lado, e o teste de distância fica registrado (`12-inspiracao-e-referencias.md`, seção 6.2).

**O que fica.** Premiado não é gabarito de acessibilidade nem de norma: o foco visível, o movimento reduzido, o contraste e as vedações do conselho vêm desta esteira (`19-o-padrao-atlas.md`, seção 4.1; `00-principios.md`, princípio 2). E a cópia da expressão de outro site (a imagem, o texto, o código, o logotipo) é vedada pela Lei 9.610/1998 (`12-inspiracao-e-referencias.md`, seção 6.2).

### Passo 4 · O conceito, as rotas e o plano de design

**Os conceitos, e uma rota por conceito** (REVISTO em 10.11.2026, pelo condutor; correção P2 de `../estudos/2026-11-10-limitantes-de-design/correcoes/05-P-processo.md`; antes, um conceito só e as rotas como "leituras" dele, e as três rotas de 09.11.2026 ficaram numa faixa de 0,3 no júri). Cada rota é um conceito próprio, e não uma leitura de um conceito comum: o mundo da marca numa frase (`19-o-padrao-atlas.md`, seção 3), saída do negócio (o ponto de vista, o objetivo, a dor) e do quadro de referências, com a referência de onde partiu e **a aposta**, numa linha: o que esta rota arrisca e o que ela ganha se der certo. [E] duas rotas; [P][C] três. Por exemplo, nos premiados: "Photos are the main element on the site" (Obys); "a font rather than a logo" (Locomotive) [V]. As rotas diferem de verdade: na escala (o caráter de `05-tipografia.md`, seção 6.0), no valor e na cor, na composição e na imagem — e não só na cor.

**A rota-desafiante** ([P][C]; no [E], quando o condutor pedir): uma das rotas é "a que o nicho nunca fez": nenhuma das referências do nicho no quadro do projeto tem a capa, o sistema de fundo ou a peça dela. Ela cumpre a norma do conselho, a lei e a navegação convencional como as outras (seção 1, "a regra de ouro"); o que ela quebra é só o hábito do ramo.

**As miniaturas antes dos style tiles.** Antes de escolher quais conceitos viram style tile, quem desenha faz de 20 a 30 miniaturas em cinza (a capa e uma cena de cada conceito candidato, só valor e massa, sem cor nem texto real), fora da grade, numa página do caderno (`direcao/miniaturas.html`; a peça e o formato são a lacuna G2). Delas saem os dois ou três conceitos que viram rota: os mais distantes entre si, e não os mais seguros. As miniaturas descartadas ficam na página, com o motivo.

**As peças da divergência** (desde 10.11.2026, pelo condutor; G2, G14, F5 e F6 de `../estudos/2026-11-10-limitantes-de-design/correcoes/06-F-G-ferramentas-e-lacunas.md`):
1. **As folhas de contato** (`modelos/miniaturas.html`, que o `novo-site` copia para `direcao/miniaturas.html`): doze miniaturas por folha de 1440 × 900, cada uma a tela inteira desenhada na medida real e reduzida a 320 × 200, com `data-conceito` e `data-tipo-de-capa`; só três cinzas, a fonte do sistema, blocos e o título real numa linha; nenhuma cor da marca nem foto. Pelo menos seis miniaturas por conceito e pelo menos três tipos de capa por conceito. Exportam-se por `npm run direcao -- --caderno=miniaturas.html`, em PNG e PDF, em `material/direcao/`.
2. **A página "Os conceitos"**, no começo do caderno das rotas: para cada conceito, a frase, a referência de criatividade de onde partiu (`12-inspiracao-e-referencias.md`, seção 6.1, item 1), **o risco declarado** (o que pode não funcionar, numa linha) e o que a norma veta nele; um deles marcado **desafiante**.
3. **As candidatas de fora do agente que desenha:** o `new-work` do Impeccable, com o briefing anônimo como única entrada (`modelos/briefing-anonimo.md`, conferido antes da chamada; `../qualidade/15-revisao-do-impeccable.md`, seção 1.3), e o `/prototype`, lido como procedimento, com três variantes da capa de cada conceito atrás do seletor, em `direcao/prototipos/capa-<conceito>/` (`../claude/skills/prototype/SKILL.md`, a nota de precedência). As candidatas entram na página "Os conceitos" com a origem.
4. **A prancha livre** da capa de cada conceito (passo 6.1, "Como fazer").

O condutor escolhe o conceito sobre as folhas de contato, as pranchas e o seletor; só o escolhido se desdobra em rotas.

**A origem, e não a poda, na N3** (desde 10.11.2026, P6). Nas miniaturas e nas rotas, cada escolha diz a sua origem (o negócio, o mundo físico, a marca do cliente, a referência e o princípio tirado dela); a tabela da seção 5 e a varredura das marcas de IA começam nas telas-chave da rota escolhida (passo 6.1). Os vedados de fato da seção 5 (a paleta do Atlas, a imagem que engana, o que a norma veda) valem desde aqui, porque são lei ou verdade, e não gosto.

**A rota escolhida se desdobra na N4:** as variações da rota escolhida (a escala, o corte, a luz) se resolvem nas telas-chave, e não na N3.

**O tipo de capa, um por rota** (desde 10.11.2026, pelo condutor; o estudo `../estudos/2026-11-10-percepcao-premium/00-relatorio.md`, recomendação 2). Há seis tipos: a **tipográfica** (o título é a imagem), a **de objeto** (uma peça do ofício, grande, isolada), a **de foto de borda a borda**, a **de interação** (a capa responde à mão e conta o serviço), a **de vídeo** e a **de cena** (um lugar composto, com profundidade). Cada rota usa um tipo diferente; a rota que repete o tipo de outra se refaz. A razão: o juízo de apelo se forma em cerca de 50 ms, antes da leitura (Lindgaard et al., 2006 [V]); três rotas com a mesma capa são uma rota só no primeiro quadro, e foi o que mais segurou as notas da direção da Andreia Meireles (as três tinham duas metades, o retrato e o mesmo lide). Sem os originais das fotos (passo 1), a capa de foto de borda a borda sai das opções.

**O fundo com uma tarefa** (desde 10.11.2026): cada rota escreve, no roteiro de cenas, a tarefa do fundo (o documento, a luz, o lugar, o impresso, a óptica, a atmosfera, o sinal, a medida ou o espaço), e não só a matéria; os sistemas que funcionaram, exemplos e não catálogo fechado, estão em `06-cor-forma-e-superficie.md`, seção 9.2.

**O plano de design**, por rota, no caderno; o da rota escolhida, no `identidade.md`. Cada linha cita a referência e a tradução para o mundo da marca:

| Item | Forma |
|---|---|
| **Paleta e valor** | 4 a 6 cores nomeadas **pela função** (fundo, superfície, campo, tinta, ação, acento, estado, borda), mais os neutros tingidos, em OKLCH, com a origem, o papel, a área prevista e o contraste medido de cada par de texto; o **mapa de valor** da página inicial (o valor de cada cena, os cortes e as emendas), desenhado antes do código (`06-cor-forma-e-superficie.md`, seções 2.1 e 9.1; `19-o-padrao-atlas.md`, seção 5) |
| **Tipos** | As famílias e os papéis (título, texto e, com função, o dado), a postura (exibição plena ou serena; toda capa tem o momento de exibição), **o caráter da escala, a razão e os oito papéis** (`05-tipografia.md`, seção 6.0) e a licença de cada família |
| **Acabamento** | As sete camadas do acabamento (`00-principios.md`, seção 9) e os efeitos da identidade derivados da matéria da marca (`09-movimento.md`, seção 12), na tabela "O acabamento" do `identidade.md`; as referências-alvo para o teste da vitrine |
| **Leiaute** | O conceito numa frase e as telas-chave desenhadas (passo 6.1), com a grade de 12 colunas e as linhas de sangria, as três medidas de espaço entre cenas e a regra de alinhamento (esquerda por padrão; centralizado só em bloco de até três linhas) (`07-composicao.md`) |
| **Forma** | Os cantos da direção (o canto vivo, o arredondado, o chanfro ou a mistura com hierarquia; nunca um raio para tudo), as bordas, a sombra (uma luz), a textura |
| **Ícones** | Um conjunto por site, com o peso ou o traço acertado ao texto ao lado, a origem e a licença; o que se desenha à parte (`../03-da-identidade-ao-codigo.md`, seção 6.1) |
| **Movimento** | O roteiro de movimento: o momento-assinatura, o gesto da marca, as cenas coreografadas na medida do plano, a técnica de cada uma, o que não se move, a versão reduzida (`09-movimento.md`) |
| **Imagem** | A lista de fotos por tela, a direção (a luz, o ângulo, o recorte), a moldura de cada foto contra o original, o repertório de banco que entra e o que é proibido; as fotos do cliente quase não se alteram (`08-imagem-e-fotografia.md`, seções 2.2 e 5.1) |
| **Princípios** | Três frases que dizem o que torna este site único e o que ele nunca faz |

### Passo 4.1 · A divergência livre: os esboços de capa e de cena [todos] (desde 10.11.2026)

> **DECIDIDO em 10.11.2026,** pelo condutor (Matheus Castro Oliveira de Luna Garcia); antes, todo desenho nascia na grade e na escala do sistema, e nada se explorava fora delas antes de o sistema se fixar.

**Regra.**
- **O que é:** esboços rápidos da capa e das cenas-chave, **fora** da grade, da escala e do `h1` fixo, a 1440 × 900, em HTML e CSS soltos (`direcao/esbocos/esboco-NN.html`), em cinza ou com duas cores, com o texto real do lide e a foto real (ou a moldura marcada "foto"), e uma frase de intenção em cada um (`<meta name="intencao">`; o tipo, capa ou cena, em `<meta name="tipo">`; a restrição do lote, em `<meta name="restricao">`).
- **Quantos:** [E] 12, [P] 18 e [C] 24 de capa, mais seis de cena-chave em todo plano.
- **Como:** em lotes paralelos, como manda a pesquisa (Dow et al., TOCHI 2010, citado em `11-anti-ia.md`, passo 6): três agentes ao mesmo tempo, cada um com uma restrição diferente (os seis tipos de capa do passo 4, mais "a quebra da grade" e "o dado do negócio" como curingas), sem ver os esboços dos outros.
- **A folha de contato:** `node ferramentas/exportar-direcao.mjs --esbocos --plano=<E|P|C>` grava os PNG em `material/direcao/esbocos/` e a folha em `material/direcao/esbocos.pdf`, quatro por três por página, com a intenção de cada um; falha o esboço sem intenção e avisa o que falta para o mínimo do plano.
- **A escolha:** de três a seis esboços seguem para as rotas, escolhidos por comparação aos pares (Pollitt, 2012, citado em `11-anti-ia.md`, passo 6) pelo condutor ou pelos críticos de fora às cegas. Os outros ficam no caderno, com o motivo.
- **Com as miniaturas do passo 4:** as miniaturas são o valor e a massa, sem texto nem cor; os esboços, a capa e a cena com o texto e a foto reais. As miniaturas escolhidas podem ser a restrição de um dos lotes de esboços; os dois são a divergência antes do sistema.
- **Depois dele, o sistema:** a escala do caráter e a grade se escolhem para o esboço escolhido, e não o contrário; o que a escala não comporta pede o display ou o papel cartaz (`05-tipografia.md`, seção 6.0) e a quebra declarada (`07-composicao.md`, seção 2.1).
- **O que não entra:** a imagem de pessoa gerada por IA, mesmo como rascunho (`08-imagem-e-fotografia.md`, seção 2.1). O esboço não se publica; a tela-chave aprovada continua na grade, na escala e com a lei medida (passo 6.4, critério 9).

**No roteiro:** a N3, item 1a, depois do quadro de referências e antes do conceito e das rotas; o tempo estimado, de 1,5 h [E] a 3 h [C], cabe no prazo da direção (`../01-roteiro-da-sessao.md`, seção 3) [I: a medir no primeiro site].

**Objetivo.** As rotas deixam de sair já presas ao sistema; o tipo de capa de cada rota (passo 4) escolhe-se entre muitas, e não entre três. As alternativas em paralelo antes da crítica dão um resultado melhor e mais diverso (Dow et al., 2010) [V]. A abeto, Site do Ano de 2024, trabalha com "grey mockups and sketches" antes da tela final (passo 6.1) [V].

### Passo 5 · Os style tiles ou as stylescapes, um por rota [todos]

**O que é cada um:** o tipo já na escala do caráter (`05-tipografia.md`, seção 6.0), a cor com a proporção, a imagem, a textura, um botão, um cartão e o gesto, sem página (Warren, https://alistapart.com/article/style-tiles-and-how-they-work/) [V]. A stylescape — "moodboards taken to the next level" (The Futur, https://thefutur.com/content/what-are-stylescapes) [V] — serve quando a rota depende mais da imagem que da interface.

**Quantos:** um por rota: dois no [E], três no [P] e no [C], em direções diferentes (por exemplo, uma mais editorial e uma mais expressiva).

**Objetivo.** Decidir a direção barato, antes das telas; o style tile fica entre o moodboard ("vago demais") e a tela pronta ("literal demais").

**Como fazer.** Páginas do próprio caderno (`direcao/caderno.html`; `../03-da-identidade-ao-codigo.md`, seção 0), uma por rota, com as fontes, as cores e as fotos de cada uma, exportadas em PNG a dpr 2 e no PDF das rotas, em `material/direcao/`. A rota escolhida entra no `identidade.md`; as recusadas ficam com o motivo. **Parada do condutor:** a escolha da rota.

**A rota não se mistura** (desde 10.11.2026, pelo condutor; correção P3). Tomar de outra rota uma peça só (uma cor, uma luz, um componente) é ajuste da escolhida e se registra. Tomar duas peças ou mais, ou a espinha de uma e o sistema de outra, é **uma rota nova**: ela ganha a sua frase de conceito e a sua aposta (passo 4), passa sozinha pelo júri e vai ao condutor ao lado das rotas de origem, com as três capas lado a lado. A combinação proposta pelos críticos é proposta, e não recomendação: o condutor a vê como mais uma rota. A razão: a combinação de três rotas faz a média das identidades, e o elemento ousado, que por natureza divide, é o primeiro a sair dela (Mueller, Melwani e Goncalo, Psychological Science, 2012, https://doi.org/10.1177/0956797611421018) [V].

### Passo 6 · A colagem de elementos [todos]

As peças soltas da interface na rota escolhida, sem montar a página:
- o cabeçalho, a ação principal;
- um cartão de serviço, o rodapé;
- um campo de formulário;
- os estados: o hover, o foco, o desabilitado, o erro e o esqueleto.

Referência: Mall, *Element Collages*, https://v3.danmall.com/articles/rif-element-collages/ [V].

**Objetivo.** Ver a identidade em uso antes da página, e corrigir a forma antes de repeti-la em dez componentes.

### Passo 6.1 · As telas-chave da mesa

**Regra.** Na rota escolhida, as telas acabadas a 1440 × 900 e a dpr 2: [E] a capa do Início, uma cena do Início e a ação; [P] e mais duas, uma delas de página interna de decisão; [C] sete, mais a peça-assinatura. Cada tela é um **desenho acabado**, e não um esquema:
- as fotos reais, escolhidas e recortadas para a tela (ou as da sessão planejada, marcadas como provisórias), em molduras que o original aguenta;
- o texto real do rascunho da estratégia (passo 1.1);
- a grade de 12 colunas, com as sangrias (`07-composicao.md`);
- a escala do caráter, com o mesmo h1 em todas as telas (`05-tipografia.md`, seção 6.0);
- a cor no papel e na área do plano de design, e o mapa de valor;
- os estados (o hover, o foco, o erro, a espera) onde a tela tem controle;
- o roteiro de movimento de cada cena, anotado.

**Como fazer.** **Duas vias, nesta ordem** (desde 10.11.2026, pelo condutor; F1). **A prancha livre** vem primeiro: em cada rota, a capa e a cena-chave se compõem fora da grade, como colagem, sobreposição, recorte ou gesto à mão, em SVG livre (`direcao/prancha/<rota>-<tela>.svg`, aberto no navegador) ou no Penpot auto-hospedado, quando o teste dele o aprovar (`../claude/ferramental.md`, seção 4); exporta-se em PNG a 2880 × 1800 para `material/direcao/prancha/`. **O caderno** vem depois: a prancha escolhida se traduz em HTML e CSS, em `direcao/caderno.html`, com o `app/identidade.css` e as fontes do site, os `data-ancora` e o `data-pagina`, porque é o caderno que a construção mede. A tradução preserva o gesto da prancha: a sangria, a sobreposição e o recorte entram com `grid-area` sobreposta, `clip-path` derivado da própria imagem e camadas com `z-index`, e não voltam à coluna. **Em cada rota, pelo menos uma tela-chave sai da grade de 12 colunas** (a sangria que atravessa, o título sobre a imagem, o recorte que invade a cena seguinte), e a tira das aberturas (acréscimo 2) mostra a prancha ao lado da tela traduzida.

As telas do caderno, em HTML e CSS, com o `app/identidade.css` do site e as fontes do site, exportadas por `node ferramentas/exportar-direcao.mjs` em PNG (2880 × 1800) e no caderno em PDF, em `material/direcao/`, fora do git (`../03-da-identidade-ao-codigo.md`, seção 0). Cada bloco leva um `data-ancora`, que o site repete, e cada tela-chave, o `data-pagina` da página que desenha: é o que a conferência de fidelidade mede na construção (`node ferramentas/conferir-fidelidade.mjs`; `../03-da-identidade-ao-codigo.md`, seções 0 e 1, item 8). A conferência da escala roda sobre as telas antes da aprovação, com o caderno servido por http (`npm run direcao -- --servir=<porta>`; pelo `file://`, ela não lê as folhas: `../03-da-identidade-ao-codigo.md`, seção 0). O desenho livre é o da prancha, acima. O Figma é espelho opcional das telas aprovadas, e nunca recebe a página da base repintada (REVISTO em 08.11.2026, pelo condutor; era obrigatório desde 03.11.2026).

**Objetivo.** O código segue uma imagem aprovada, e não um texto. Os estúdios desenham e validam antes de executar: a abeto, Site do Ano 2024, usa "grey mockups and sketches" e desenha "directly in the browser" (https://www.awwwards.com/igloo-inc-case-study.html) [V]. E as telas usam o mesmo arquivo de tokens do site: o que se ajusta na aprovação já está no código.

**As telas do celular** se desenham do mesmo jeito, a 390 × 844, no começo do passe do celular (`00-principios.md`, seção 5): cada cena recomposta, e não encolhida, com a versão de toque de cada momento. Aprovam-se por imagens, antes do código do celular. **A exceção, desde 10.11.2026: a capa do celular se desenha aqui, na N4, junto com a da mesa,** porque a primeira impressão também se dá no celular, onde chega a maior parte do tráfego de serviço local; a mesa continua a ser construída antes do celular.

**Os acréscimos das telas-chave** (desde 10.11.2026, pelo condutor; o estudo `../estudos/2026-11-10-percepcao-premium/`):
1. **O teste de memória de 5 segundos na capa:** a capa aparece por 5 segundos a quem não conhece o projeto, que diz o que o negócio faz e lembra um elemento. Quem não lembra nada aponta uma capa a refazer. **O júri simulado faz a sua leitura da capa sozinha, registrada como "júri simulado", e ela nunca conta como o teste de 5 s:** sem pessoa, o item fica "não feito" (REVISTO em 10.11.2026, pelo condutor; correção P11; antes, "vale também com o júri simulado"). Com uma pessoa de fora do projeto, pela ferramenta do passo 6.3 (`ferramentas/teste-de-cinco-segundos.html`; G4).
2. **A tira das aberturas:** as primeiras telas de todas as páginas, lado a lado, numa página do caderno. Nenhuma repete o esqueleto da anterior (o título de um lado, a foto do outro, por exemplo), salvo o esqueleto declarado como sistema (`20-repeticao-dentro-do-site.md`, seção 2.3); de cada quatro aberturas, pelo menos duas têm esqueleto próprio. Cada abertura diz o seu dispositivo (`05-tipografia.md`, seção 6.0, item 5a), e duas páginas vizinhas na navegação não usam o mesmo; a ficha das aberturas vai ao `identidade.md`, e a tira se monta por `node ferramentas/fotografar.mjs --aberturas` sobre as telas servidas, ou à mão no caderno (desde 10.11.2026).
3. **O mapa de pico e fim de cada fluxo:** o pior momento e o fim de cada fluxo se desenham como tela, e não se deixam para a construção: a confirmação da reserva ou do contato, o e-mail, o lembrete, o erro, a página 404 e o rodapé. A lembrança de uma experiência pesa mais pelo pico e pelo fim do que pela duração (a regra pico-fim; Alaybek et al., 2022, metanálise [V]).
4. **A complexidade da primeira tela, olhada antes do código:** o número de blocos, de cores e de tipos de elemento da capa; a complexidade alta é o que mais derruba o apelo, e quem tem mais de 45 anos prefere a baixa (Reinecke et al., CHI 2013 [V]). O limite fica a calibrar no primeiro site (`../qualidade/11-design-e-anti-ia.md`, seção 12, item 3).
5. **A sessão de fotos planejada pelas telas:** quando faltam fotos, as telas se desenham com molduras provisórias, marcadas, e a lista de planos, a luz e o enquadramento saem delas, e não de uma lista genérica; o caderno só se aprova com as fotos da sessão no lugar, ou por decisão escrita do condutor (`08-imagem-e-fotografia.md`, seções 3 e 6). Cada plano que falta ganha uma **folha de luz** (`modelos/folha-de-luz.md`; desde 10.11.2026): a luz, o ângulo, a lente e o fundo que a tela pede, com a planta de luz; na sessão dirigida, a luz construída, o contraluz e a zenital entram por ela (`08-imagem-e-fotografia.md`, seção 5). A sessão tem data e dono no prazo da direção: agendada na N1 e N2, feita de D+2 a D+3 no [P] e de D+3 a D+4 no [C], pelo sócio do briefing, no local (`../01-roteiro-da-sessao.md`, seção 3; desde 10.11.2026, P9).

### Passo 6.2 · O protótipo de movimento e o de risco

**Regra.**
1. **O protótipo de movimento:** o momento-assinatura e a transição entre cenas, em HTML com CSS ou script de verdade, gravados em vídeo pelo Playwright (`recordVideo`) e acompanhados dos quadros do estado com o movimento reduzido; para os críticos, que não veem vídeo, a tira de quadros densa de cada momento e o protótipo servido, que eles navegam (desde 10.11.2026, P4; `../qualidade/11-design-e-anti-ia.md`, seção 11.3, item 4). No [E], o momento da capa e uma transição (seção 2). A via à mão, a testar (desde 10.11.2026, F2): o condutor anima um momento no Figma e o `get_motion_context` devolve as curvas, que entram pelos tokens de `app/movimento.css` (`../claude/ferramental.md`, seção 4); sem foto do cliente no Figma sem a autorização dele. A abeto faz "previs", animações simples, para o que as telas paradas não mostram (fonte acima) [V].
2. **O protótipo de risco:** se a direção tem 3D, cena presa, rolagem com inércia ou outra técnica pesada, a peça se constrói isolada e se mede antes do resto do site: os quadros (a régua dos quadros), o LCP, o teclado, a versão reduzida e a reserva sem script (`09-movimento.md`; `15-desempenho.md`). Se a medida reprova, o condutor escolhe entre a versão mais leve e a troca da técnica.

**Objetivo.** O movimento que só aparece no código chega tarde demais para mudar a direção; e a técnica que trava só se descobre medindo.

### Passo 6.3 · A medida da atratividade

**Regra.** Antes da aprovação, as telas-chave passam por cinco pessoas do público com a dor e pelo júri simulado:
1. **Quem:** cinco pessoas do público com a dor (na nutrição, pessoas que procuram ajuda com a alimentação), que não sejam do projeto nem parentes do cliente. O cliente pode indicar contatos, mas não conduz o teste.
2. **Os cinco segundos:** a capa por cinco segundos, em tela cheia, a 1440 px, e as perguntas "O que é este site? Para quem é? O que você faria a seguir?" (Perfetti, https://articles.centercentre.com/five_second_test/) [V].
3. **As palavras:** cada pessoa escolhe cinco de uma lista de 20, em ordem sorteada, metade positiva e metade negativa ou neutra, com os adjetivos da marca, os sinônimos e os contrários ("genérico", "frio", "barato", "confuso") (NN/g, https://www.nngroup.com/articles/microsoft-desirability-toolkit/) [V].
4. **A preferência**, se o condutor quiser, entre as rotas dos style tiles, com o motivo.
5. **A pergunta da dor:** "Se você procurasse [o serviço] e achasse este site, entraria em contato?", de 1 a 7.
6. **O júri simulado:** os três críticos de fora (`../qualidade/11-design-e-anti-ia.md`) pontuam as telas pelos critérios do Awwwards (design 40%, usabilidade 30%, criatividade 20%, conteúdo 10%), ao lado das referências-alvo, e dizem o que manter, o que acrescentar e o que tirar. Respondem também pela segunda audiência: o dono de negócio sem site especializado quereria um igual? Desde 10.11.2026 (correções P1, P3 e P4): o objeto do júri é **o caderno servido**, navegado pelo crítico e acompanhado das tiras de quadros do movimento (`../qualidade/11-design-e-anti-ia.md`, seção 11.3, item 4), e não só as telas paradas; nenhum pedido diz de onde veio a solução julgada, e cada rodada usa agentes novos (seção 11.4, item 6); o que divide o painel vai ao condutor como polarizador, e não sai nem fica parado (seção 11.6.5, síntese, item 7).
7. **A rodada de elevação, uma por caderno, antes da aprovação** (desde 10.11.2026, pelo condutor; correções P8 e G12). Na última rodada do painel, cada crítico entrega, além das notas, **uma única mudança ousada**: a que ele defenderia diante do cliente, que muda o que a rota arrisca (a capa, a peça-assinatura, o sistema de fundo, o mundo de uma cena), com a referência que a mostra e o critério que subiria. Um dos três recebe o papel de advogado da ousadia: a mudança dele é a mais distante da rota que ele conseguir defender dentro da norma. Quem desenha faz o protótipo das três (a tela com a mudança, e a tira, se for movimento), e elas vão ao condutor numa página do caderno, "A elevação", ao lado da rota como está. O condutor escolhe nenhuma, uma ou mais; as recusadas vão à página "O que ficou de fora, e por quê" (passo 6.4). O pedido, a conta no teto de rodadas e a volta ao conceito estão em `../qualidade/11-design-e-anti-ia.md`, seção 11.6.6.

**Os limites:** quatro das cinco pessoas acertam o ofício e o público nos cinco segundos; na média, três das cinco palavras no conjunto desejado, e nenhuma palavra negativa em mais de uma pessoa; a mediana da pergunta da dor em 6 ou mais; o júri simulado na meta do caderno do plano, com a margem e até três rodadas (`../qualidade/11-design-e-anti-ia.md`, seção 11.8). Para comparar: a menção honrosa pede 6,5 ou mais, e os 24 Sites do Dia amostrados em 07.10.2026 tiveram de 7,22 a 8,18 (`12-inspiracao-e-referencias.md`) [V].

**Como fazer** (desde 10.11.2026, pelo condutor; F8 e G4). O teste se aplica pela ferramenta local `ferramentas/teste-de-cinco-segundos.html`, aberta no Chrome pelo `file://`: mostra a capa por 5 s em tela cheia, sorteia as 20 palavras para cada pessoa (`direcao/palavras.json`: dez do conjunto desejado, tiradas dos adjetivos e da "sensação" do Bloco 6, e dez negativas ou neutras) e grava as respostas sem nome, num CSV por pessoa, em `material/direcao/teste/`; o resumo, com os limites acima, sai de `node ferramentas/resumir-teste.mjs`, para a página da medida. Presencial (o notebook virado para a pessoa) ou por chamada (a tela compartilhada, sem enviar o arquivo), cerca de 30 minutos para as cinco pessoas (a medir no primeiro site). A ferramenta não faz pedido a outro domínio nem guarda nada no navegador.

**A privacidade e a lei:** o teste é de percepção, sem dado de saúde nem nome completo, e o convite diz para que serve. As telas com o rosto de alguém só se mostram com a autorização de imagem assinada (Código Civil, art. 20; `02-briefing.md`). A leitura cautelosa: o teste ao vivo, local ou por chamada, com o PDF; um serviço de terceiro (Lyssna, Maze) só com a autorização do cliente para isso, porque leva as telas, e o rosto dele, para fora do domínio (A CONFIRMAR com quem os sÃ³cios definirem para a parte legal (decisÃ£o 55)). Quem convida as cinco pessoas o condutor decide.

**Sem acesso ao público** (REVISTO em 08.11.2026, pelo condutor; antes, "sem as cinco, o caderno diz que o teste não se fez, e a aprovação é do condutor"). O teste com as cinco pessoas continua opcional quando não há como chegar a elas: o cliente não indica contatos, a autorização de imagem não chegou, o prazo não comporta. A falta não passa calada, e o caderno registra, na página da medida:
1. **o motivo**, com a data e o que se tentou (quem se procurou, o que faltou);
2. **o mínimo que se faz sempre** (REVISTO em 10.11.2026, pelo condutor; correção P11): o teste dos cinco segundos e das palavras com **de três a cinco pessoas de fora do projeto**, mesmo que não sejam do público com a dor (ditas como tal), presencialmente ou por chamada, em até 30 minutos no total, pela ferramenta local do teste (G4). Quando houver um polarizador (`../qualidade/11-design-e-anti-ia.md`, seção 11.6.5, síntese, item 7), as pessoas veem também as duas versões dele, 5 s cada, em ordem sorteada, e dizem de qual se lembram. Ao lado, se couber: as perguntas que o cliente mais recebe, respondidas pelas telas, uma a uma; a leitura das telas pelo sócio de vendas, que conhece o público. Com zero pessoas, o caderno diz "não feito", com o motivo, e nunca "feito pelo júri". As pessoas informam o condutor, e não votam no lugar dele: de três a cinco não fazem estatística;
3. **o que ficou sem medir**, e quando se mede: no rascunho, com o público, se o acesso vier.

**O júri simulado não substitui o teste por inteiro.** Os três críticos medem o nível da direção contra o júri do Awwwards, e não a reação de quem tem a dor: os cinco segundos (se a pessoa entende o que é, para quem é e o que fazer), as palavras que ela escolhe e a pergunta da dor ficam sem medida própria. O substituto do item 2 cobre parte disso, e o caderno diz qual. A aprovação, então, é do condutor, com o registro à vista (passo 6.4, critério 11).

**Objetivo.** O condutor quer sites "atrativos não apenas ao cliente, mas também para aqueles que possuem as dores de não ter um site especializado". A primeira impressão se forma em milissegundos (Tuch et al., 2012) [V]; a beleza muda a percepção do uso (o efeito estética-usabilidade, NN/g) [V]. Cinco pessoas não fazem estatística, mas pegam o erro grosso ("The best results come from testing no more than 5 users": https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/) [V]: o teste calibra a direção e não prova a conversão.

### Passo 6.4 · O caderno e a aprovação

**Regra.** O caderno da direção, em PDF de páginas de 1440 × 900, traz, nesta ordem:
1. a capa;
2. o negócio e o ponto de vista, e a folha de voz (REVISTO em 08.11.2026, pelo condutor);
3. o objetivo da marca;
4. o público e a dor, e as duas audiências;
5. a tarefa do site e o que a norma veda;
6. o conceito e as rotas;
7. o quadro de referências;
8. os style tiles ou as stylescapes, e a rota escolhida;
9. as telas-chave da mesa;
10. o sistema, uma página cada: a grade (as 12 colunas, a medida, as sangrias, o espaço entre colunas, as três medidas de espaço entre cenas); a escala tipográfica (os papéis, os tamanhos, as entrelinhas e os espaçamentos entre letras); a cor (os papéis, as áreas e o mapa de valor); a imagem (a direção e a lista de fotos por tela); o movimento (as durações, as curvas, o momento e o estado reduzido); as peças-assinatura (o desenho, onde moram e o teste do desconhecido); os ícones;
11. o protótipo de movimento, em quadros, com o caminho do vídeo;
12. os testes (o prompt parecido, o desconhecido, a unicidade) e a medida da atratividade, com os números;
12.1. **a elevação** (desde 10.11.2026; passo 6.3, item 7): as três mudanças ousadas da rodada de elevação, cada uma com o protótipo ao lado da tela como está, os votos da comparação às cegas e as respostas de teto da rodada;
12.2. **o que ficou de fora, e por quê** (desde 10.11.2026; correção G8): a tabela 5.1 do `identidade.md` ("O ousado, aceito e recusado"), com o PNG de cada protótipo ao lado da tela aprovada correspondente, os polarizadores (`../qualidade/11-design-e-anti-ia.md`, seção 11.6.5, síntese, item 7) e a lista "O teto" (item 8 da mesma síntese);
13. as perguntas ao condutor.

O PDF e os PNG ficam em `material/direcao/` (fora do git: levam as fotos do cliente); o HTML e o CSS, em `direcao/`, com o git.

**A anotação do condutor volta sobre a imagem**, e não em texto solto (desde 10.11.2026, pelo condutor; F8): no próprio PDF do caderno, pela Pré-Visualização do macOS (as formas e as notas), gravado em `material/direcao/anotado/<data>.pdf`, ou nos comentários do Penpot, se o teste dele o aprovar (`../claude/ferramental.md`, seção 4); o Claude Code lê o PDF anotado e responde a cada nota, com a tela e a mudança.

**Os critérios de aprovação** (o condutor aprova quando todas as respostas são sim):
1. **O ponto de vista e a voz:** o caderno diz o negócio e o ponto de vista do cliente, e o conceito sai deles, numa frase; a folha de voz diz como o site fala, com as frases do próprio cliente, e o texto das telas-chave está nela (REVISTO em 08.11.2026, pelo condutor).
2. **A dor:** a capa responde à dor do público: diz o que é, para quem é e o que fazer, a ação incluída.
3. **O desenho acabado:** cada tela-chave é um desenho acabado, na grade e na escala do sistema, ou na quebra desenhada e conferida pela seção 2.1 de `07-composicao.md` (desde 10.11.2026), com as fotos reais ou da sessão planejada, marcadas como provisórias.
4. **As referências:** a tela aguenta o lado a lado com as referências-alvo, e o caderno diz, em cada uma, o que se tirou dela.
5. **A tipografia:** a escala fixa do caráter, o mesmo h1 em todas as telas, e a conferência da escala sem falha.
6. **A composição:** duas cenas seguidas mudam pelo menos duas de quatro coisas, e há pelo menos uma sangria além da capa (`19-o-padrao-atlas.md`, seção 4).
7. **A peça-assinatura** existe e passa no teste do desconhecido (passo 8).
8. **O movimento** está prototipado, com o estado com o movimento reduzido.
9. **A lei:** nada que a norma do conselho vede; o contraste do texto de 4,5:1 (3:1 no grande) medido nas telas; o alvo de toque previsto; nenhuma fonte sem a licença de web conferida; nenhuma imagem sem a origem e a licença registradas.
10. **O júri simulado** nos limites do passo 6.3.
11. **O público** nos limites do passo 6.3; ou, sem acesso ao público, o motivo e o que o substituiu, registrados no caderno pelo passo 6.3 (REVISTO em 08.11.2026, pelo condutor).
11.1. **O ousado à vista** (desde 10.11.2026, pelo condutor; correção G8): toda proposta que dividiu o painel e as três mudanças da rodada de elevação estão na página "O que ficou de fora, e por quê", com o protótipo e a decisão; nenhuma foi descartada sem o condutor ver.
12. **A aprovação** é escrita, com a data e o nome, e registrada no `identidade.md`.

**Objetivo.** A aprovação por imagens é o contrato da construção: o código segue as telas, e o crítico mede a distância até elas, em vez de seguir o último apontamento (`../03-da-identidade-ao-codigo.md`, seção 1, item 8; `19-o-padrao-atlas.md`, seção 8). No site de Andreia Meireles, "sem uma direção de arte firme, o site seguiu o último crítico" (diagnóstico de 08.11.2026) [V].

**Como conferir.** O `identidade.md` traz a aprovação do caderno, com a data, o nome e o caminho do PDF. Sem ela, o `/construir` não começa.

### Passo 7 · O teste do prompt parecido

1. Imaginar — ou gerar, de fato — a página padrão para um pedido parecido ("site de nutricionista de bairro"). Gerar de fato pede um contexto que não leu esta identidade: um subagente novo do Claude Code, ou uma sessão nova aberta pelo usuário. Sem os dois, o teste é imaginado, e o `identidade.md` diz que foi imaginado (`11-anti-ia.md`, passo 3).
2. Comparar com as telas-chave e o plano de design.
3. **Tudo o que coincidir é revisto ou justificado por escrito.** A correção é elevar ou trocar pelo que a marca pede, e não só tirar.

**Objetivo.** O padrão é o que sai quando ninguém escolhe. Se o desenho coincide com ele, ninguém escolheu.

### Passo 8 · O teste do desconhecido

Para cada peça visual — a peça-assinatura, o ícone, o gesto, a textura, a ilustração — a pergunta não é "está bem desenhado?", é **"o que alguém que não sabe diria que isto é?"**.

**Origem.** Em setembro de 2026, um manômetro desenhado para a oficina passou na inspeção e foi retirado com uma palavra: *relógio*. Doze graduações em volta de um ponteiro central se leem como relógio antes de qualquer outra coisa. Quem desenhou sabe o que desenhou, e por isso não enxerga o erro de leitura.

**Como conferir.** Mostrar a peça, fora de contexto, a alguém que não participou, e anotar a primeira palavra.

### Passo 9 · O teste de unicidade

Sem o logotipo, a capa a 1440 px (e, no passe do celular, a 390 px), lado a lado com:
- **[todos]** os outros clientes do Atlas no mesmo nicho;
- **[P][C]** três concorrentes locais (do briefing).

**Perguntas:**
- alguém reconhece a marca sem o logotipo?
- o par de fontes, a paleta ou a forma repetem as de outro cliente do mesmo nicho?

**Regra:** dois clientes do mesmo nicho dividem no máximo um dos três: o par tipográfico, a paleta ou a forma. O segundo muda pelo menos dois (seção 6; decisão do usuário de 08.10.2026, que desfez a leitura "nunca os três ao mesmo tempo"). Desde 10.11.2026, a escala entra como o quarto (seção 6, item 2): a escala com os mesmos valores conta como repetida.

**Objetivo:** o sistema do nicho é uma referência comum, e dois clientes podem coincidir num eixo (a mesma família, por exemplo). Nos três ao mesmo tempo, a vitrine e a busca mostram o mesmo site duas vezes, e o segundo cliente compra um modelo, não uma identidade.

**RATIFICADO, automação** (`../qualidade/11-design-e-anti-ia.md`): semelhança perceptual entre as capturas e diferença de tokens — a distância de cor da paleta (ΔE), o par de fontes, o raio —, calibradas nos três sites de exemplo, que já são sem parentesco.

### Passo 10 · O registro

O caderno da direção (passo 6.4) aprovado por Matheus Castro Oliveira de Luna Garcia (ou outro sócio de desenvolvimento), e o `identidade.md` preenchido (modelo em `modelos/identidade.md`) com o caminho do caderno e das telas, a data e o nome de quem aprovou, e:
- a imersão, o briefing visual e a estratégia, com a folha de voz;
- os adjetivos e as consequências;
- as referências do mundo físico e o quadro de referências premiadas;
- o conceito, as rotas e a escolhida, com o motivo das recusadas;
- o plano de design da rota escolhida, com a escala, a paleta por papel e área, o mapa de valor e os ícones;
- as telas-chave e o roteiro de movimento;
- a peça-assinatura [C];
- os testes feitos e o resultado, e a medida da atratividade;
- **o que é proibido nesta marca** (as escolhas que a deixariam genérica ou que a norma veda).

---

## 4. Como a identidade vira código

**Quando.** O `app/identidade.css` nasce na direção, porque as telas-chave o usam (passo 6.1); a tradução para os componentes vem só depois da aprovação do caderno (`../03-da-identidade-ao-codigo.md`).

### 4.1 · Os tokens, por função

Os tokens nomeiam a **função**, nunca a cor: `--background`, `--foreground`, `--primary`, `--primary-foreground`, `--accent`, `--muted-foreground`, `--border`, `--ring`, `--card`. São os nomes do shadcn, o que permite usar os componentes sem traduzir. Os tamanhos nomeiam o **papel** (`05-tipografia.md`, seção 6.0).

Nenhum hexadecimal em componente: a cor vem do token, e o tom da superfície vem do atributo `data-tom`.

```css
/* app/globals.css — a identidade do cliente em tokens (exemplo de uma marca escura com acento de latão) */
@import "tailwindcss";

/* Tipos: as famílias do cliente, carregadas por next/font/local em app/fontes.ts, entram no @theme inline de
   05-tipografia.md, seção 4.1: --font-sans e --font-display, lidas de --font-texto e --font-titulo, com reserva
   dentro do var(). Um nome só no kit inteiro: outra grafia aqui deixaria o site na fonte padrão do navegador. */

@theme {
  /* A escala do caráter (05-tipografia.md, seção 6.0): um token por papel, com a entrelinha e o espaçamento. */
  --text-corpo: clamp(1rem, 0.9536rem + 0.1905vw, 1.125rem); /* degrau 0: 16 → 18 px */
  --text-corpo--line-height: 1.6;
  --text-h1: clamp(2.986rem, 1.7508rem + 5.0675vw, 6.3115rem); /* escala Editorial, 1,333 na mesa e 1,2 no celular, degrau 6: 101 px sobre 18 (5,6) */
  --text-h1--line-height: 1;
  --text-h1--letter-spacing: -0.03em;
  /* A largura da página. */
  --container-pagina: 76rem;
}

/* O tom de cada superfície: os mesmos nomes, valores diferentes. */
[data-tom="noite"] {
  --background: oklch(0.17 0.01 60);
  --foreground: oklch(0.95 0.02 85);
  --primary: oklch(0.74 0.11 80);            /* latão: fundo da ação */
  --primary-foreground: oklch(0.2 0.02 60);  /* contraste medido: anotar aqui */
  --accent: oklch(0.8 0.1 82);               /* latão claro: texto pequeno de destaque */
  --muted-foreground: oklch(0.75 0.02 80);
  --border: oklch(0.95 0.02 85 / 0.14);
  --ring: oklch(0.8 0.1 82);
}
```

**Objetivo.**
- **Uma fonte da verdade da cor e da escala:** trocar a identidade é trocar os valores, não os componentes; e as telas-chave e o site leem o mesmo arquivo.
- **O contraste se anota no token:** a régua o mede de novo no que se desenha.
- **Atenção às cores calculadas:** o Tailwind 4 calcula as cores em `oklab`. Qualquer ferramenta que leia `getComputedStyle` precisa converter pela tela (a régua faz isso por um canvas).

### 4.2 · A estrutura muda, não só a cor (o aprendizado do `shadcn create`)

O `shadcn create` (dezembro de 2025) nasceu do mesmo problema do Atlas — "somewhere along the way, all apps started looking the same" — e o resolve mudando a **estrutura** dos componentes, não só os tokens:
- cada componente usa **marcadores** (`cn-button`, `cn-button-size-sm`);
- cada estilo é uma folha que liga o marcador a utilitários: forma, densidade, tipo e espaçamento de cada peça. A do estilo Nova tem 1.748 linhas.

**No Atlas, RATIFICADO** (`13-tecnologia-e-estrutura.md`, seção 8):

| Camada | O quê | Onde |
|---|---|---|
| A peça sem identidade | Marcadores semânticos (`at-acao`, `at-cartao`, `at-cabecalho`) e a estrutura acessível | A base comum |
| A folha de estilo do cliente | Forma, densidade, tipo e espaçamento de cada marcador, em `@layer components`, para que um `className` pontual ainda vença | `identidade/estilo.css` do cliente |
| Os tokens | Cor, fonte, escala, raio, sombra | `app/globals.css` do cliente |

**Objetivo.** Dois clientes com a mesma peça e folhas diferentes não se parecem. É o que os três sites de exemplo já fazem à mão: a nutrição em folha impressa, o depósito em ficha técnica de obra, a barbearia em noite e latão.

### 4.3 · A forma, por hierarquia

- **Raio:** quando a forma é arredondada, um raio por nível — pílula na ação, raio médio no cartão, raio pequeno na marcação, nenhum na faixa de largura total —, nunca um raio só para tudo (o "kit de SaaS" da lista de marcas de IA).
- **A forma da marca:** a da direção de arte (o canto vivo, o arredondado, o chanfro ou a mistura com hierarquia). REVISTO em 08.11.2026, pelo condutor: o arredondado, preferência do usuário de 03.10.2026 ("priorizar arredondamentos na interface"), continua no site do Atlas e deixa de ser o padrão dos clientes (`06-cor-forma-e-superficie.md`, seção 6).
- **A forma registrada:** a escolha e o motivo ficam no `identidade.md`; o canto vivo do depósito (de cantos retos e botão chanfrado) deixa de ser exceção a registrar em `decisoes.md` e passa a ser a forma daquela marca.

### 4.4 · O logotipo e as cores do cliente

- **Com logotipo:** usa-se o do cliente. Nunca se redesenha a marca do cliente sem contrato; ajustar (versão de uma cor, recorte para o cabeçalho, o vetor redesenhado sobre o original para a nitidez) se registra.
- **Sem logotipo:** um letreiro tipográfico com o nome de fachada, na fonte de título da identidade; registrado como provisório.
- **As cores do cliente** entram quando têm contraste suficiente no papel que recebem. Se a cor da marca não passa como texto, ela vai para o fundo da ação ou para o acento, e o texto ganha uma variação escurecida ou clareada, registrada. As cores do logotipo mandam sobre as de um kit adotado (passo 3.1).

---

## 5. O que não entra por omissão numa identidade de cliente

**Vedados de fato:** a paleta do Atlas, a imagem que engana sobre o cliente (`00-principios.md`, princípio 1) e o que a norma do conselho veda. **O resto da tabela** entra quando a direção o escolhe pela marca, com o motivo escrito e as cinco perguntas de `11-anti-ia.md`, seção 6; a correção de uma marca por omissão é elevar ou trocar pelo que a marca pede, e não só tirar (REVISTO em 08.11.2026, pelo condutor; antes, "o que nunca entra").

**Quando a tabela se aplica** (desde 10.11.2026, pelo condutor; correção P6): às telas-chave da rota escolhida (N4) e à construção. Nas miniaturas e nas rotas da N3, cada escolha diz a origem, e a tabela não poda (passo 4); os vedados de fato valem desde a N3.

| Não entra por omissão | Por quê |
|---|---|
| A paleta do Atlas (navy, creme, bronze) | **Vedada:** o site é do cliente; a vitrine do Atlas mostraria parentesco entre os clientes |
| As famílias por omissão da lista de `11-anti-ia.md`, T4 e T5 (a lista é uma só, lá, com o vernáculo premiado; REVISTO em 10.11.2026, pelo condutor: esta linha deixou de repetir os nomes) | São as escolhas que todo gerador faz (Impeccable; Anthropic) [V]; entram com motivo escrito, quando a direção ou o cliente as escolhe |
| Os agrupamentos de 2026, por omissão: creme com serifa de alto contraste e acento terracota; quase-preto com um acento ácido; o "jornal" de filetes finos e raio zero | São os visuais que a IA produz quando ninguém escolhe (skill de design da Anthropic, setembro de 2026) [V]; com a origem na marca do cliente (o creme do logotipo, por exemplo), entram |
| Degradê roxo-azul, ciano sobre escuro, texto em degradê, halo radial, holofote, brilho colorido de deslocamento zero, por omissão | Marcas de IA da lista (`11-anti-ia.md`); o degradê, a luz e o brilho que saem da matéria da marca, com a direção da luz, são da direção (`06-cor-forma-e-superficie.md`, seção 9) |
| Faixa zebrada, papel quadriculado, monoespaçada como fantasia de "técnico" | Clichês que a lista acusa; o depósito de exemplo os tem e está na linha de base da avaliação |
| Ilustração improvisada pelo agente | Ilustração é ofício. Em setembro, dez figuras desenhadas foram recusadas (panela, mesa de tosa, tesoura, elevador, manômetro); só o globo, medido do cartão impresso com 94,9% de sobreposição, passou. A ilustração de biblioteca de licença livre, transformada pela marca, não é improvisada: segue `08-imagem-e-fotografia.md`, seção 2.3 |
| Foto de banco como prova do cliente, e imagem de IA fora da exceção marcada | **Vedadas:** `00-principios.md`, princípio 1. O banco como repertório, com a licença, em `08-imagem-e-fotografia.md`, seção 2.2 |

---

## 6. Dois clientes do mesmo nicho

O sistema do nicho é uma referência comum para todos os clientes do ramo. **Os sites não podem sair iguais.**

1. **Registro:** a primeira identidade do nicho fica registrada no repositório do Atlas, numa lista de identidades por nicho (RATIFICADO: `documentacao/atlas--identidades-por-nicho.md`, a criar com o primeiro cliente).
2. **Para o segundo cliente do mesmo nicho,** muda pelo menos dois de quatro: o par tipográfico, a família de cor, a forma, **a escala** (a razão, o corpo e o degrau do `h1`, como um conjunto: `05-tipografia.md`, seção 6.0, item 1; desde 10.11.2026, pelo condutor; até então, dois de três, sem a escala).
3. **O teste de unicidade** (passo 9) compara os dois lado a lado, sem logotipo.
4. **[ex] Os sites de exemplo não têm parentesco entre si** (pedido do usuário de 01.10.2026, "deixe-os mais diferentes entre si"; `web/CLAUDE.md`, no repositório do Atlas): identidade de ponta a ponta — paleta, fontes de exibição e de texto, forma, o desenho da navegação e o movimento —, e nenhum repete a organização das páginas do outro. O mesmo efeito, traduzido para a matéria de cada um, pode aparecer em dois sites (14.10.2026, `20-repeticao-dentro-do-site.md`, seção 1): o que não se repete é a forma. A **posição** da navegação continua a convencional (seção 1): muda o desenho, não o lugar. Cada um tem só o que o seu plano inclui, inclusive o número de páginas (3, 6, sem limite).

**Objetivo.** Na vitrine do Atlas e na rua, dois clientes vizinhos com o mesmo site seriam a prova de que o Atlas vende modelo, que é o contrário do que vende.

---

## 7. A conferência da direção de arte

- [ ] A imersão: o negócio, o ponto de vista, o vocabulário e o inventário do material, com as fotos conferidas no recebimento; a parada do condutor sobre o material.
- [ ] O briefing visual (o assunto, o ponto de vista, o público e a dor, a tarefa, os adjetivos, o elemento memorável) e a estratégia (o objetivo, as duas audiências, a proposta de valor, a tarefa de cada página, a história da página inicial).
- [ ] A folha de voz: o tom, os eixos, as frases de exemplo do próprio cliente com a origem, a pessoa e o tratamento, o que nunca se diz; o texto das telas-chave nela.
- [ ] Os adjetivos por pares de opostos, cada um com a consequência.
- [ ] As referências do mundo físico (mínimo cinco, em todo plano).
- [ ] O quadro de referências premiadas (de três a cinco referências-alvo, com as notas do júri e a ficha de cada uma, e de seis a doze de detalhe), aprovado com o conceito.
- [ ] O conceito e as rotas ([E] duas; [P][C] três), cada uma com o quadro e o style tile; a rota escolhida pelo condutor.
- [ ] O plano de design da rota: a paleta por papel e área, com o mapa de valor; a escala do caráter; a forma; os ícones; o movimento; a imagem; os princípios.
- [ ] As telas-chave da mesa ([E] 3; [P] 5; [C] 7 e a peça-assinatura), em HTML com o `app/identidade.css`, exportadas em PNG a dpr 2 e no PDF; a conferência da escala sem falha sobre elas.
- [ ] O protótipo de movimento, com o estado reduzido; o protótipo de risco, quando a técnica o pede.
- [ ] Teste do prompt parecido feito, e as coincidências revistas ou justificadas.
- [ ] Teste do desconhecido em cada peça visual.
- [ ] Teste de unicidade contra os clientes do mesmo nicho ([P][C]: e contra três concorrentes).
- [ ] A medida da atratividade (o público e o júri simulado) nos limites do passo 6.3; ou, sem acesso ao público, o motivo, o que o substituiu e o que ficou sem medir, no caderno.
- [ ] Nada da lista da seção 5 por omissão.
- [ ] O caderno aprovado pelos doze critérios, com a data e o nome no `identidade.md`; nenhuma linha de código do site antes disso.
