---
tipo: estudo
estado: historico
atualizado: 2026-11-09
descricao: "Em 08.11.2026, o condutor do projeto, Matheus Castro Oliveira de Luna Garcia, mandou reformar a esteira depois do site de Andreia Meireles, que saiu \"liso, enxuto, sem atrativo\" (`2026-11-08-por-que-o-site-saiu-simples.md`)."
---

# A integração 1: o processo e a direção de arte (registro de 08.11.2026)

**O pedido.** Em 08.11.2026, o condutor do projeto, Matheus Castro Oliveira de Luna Garcia, mandou reformar a esteira depois do site de Andreia Meireles, que saiu "liso, enxuto, sem atrativo" (`2026-11-08-por-que-o-site-saiu-simples.md`). As diretrizes dele mandam sobre qualquer regra antiga do kit:
- a esteira não limita a criação; o que limitar sai ou muda, e o que sai é trocado por algo melhor;
- a direção de arte visual, feita a partir do negócio, do ponto de vista e do objetivo da marca, é a etapa primordial, a mais crítica e a de maior esforço; o site atrai também quem tem a dor de não ter um site especializado;
- a escala tipográfica é fixa em cada projeto, pela direção, com critérios;
- as referências premiadas e o repertório de inspiração são fonte da direção; a Apple deixa de ser referência; o júri do Awwwards é a régua;
- a mesa primeiro, inteira; o celular depois; antes de programar, a direção em PDF e imagens, para a aprovação do condutor;
- ficam a lei (a norma do conselho, a LGPD, as licenças e os direitos de imagem, a acessibilidade exigida em lei) e a privacidade;
- o banco de imagens e o material de terceiros, liberados como repertório; as fotos do cliente quase não se alteram;
- instalar programas e acrescentar dependências à lista aprovada, liberados.

**O escopo desta integração.** O processo e a direção de arte: `producao/README.md`, `CLAUDE.md`, `00` a `04`; `esteira/00`, `01`, `02`, `03`, `04`, `05`, `07` e `10`; `esteira/modelos/`; `claude/`; o texto de `exemplo/` que contradiz a regra nova; os comentários e a documentação de `base/`. Os outros arquivos são de outros integradores, que trabalharam ao mesmo tempo.

**O método.**
1. A leitura da seção "Mudanças no kit" dos sete estudos de 08.11.2026 e, para o porquê, do corpo do principal (`2026-11-08-direcao-de-arte-e-tipografia.md`, 75 mudanças) e do roteiro novo (`2026-11-08-limitadores-e-conducao.md`, seção 6.5).
2. Uma folha de decisões comuns (as âncoras, os nomes, os textos escolhidos e a forma do quadro DEPENDE DOS SÓCIOS), para que todo arquivo citasse as mesmas seções. O trabalho se dividiu em três frentes, com a mesma folha: os arquivos centrais (o integrador); `claude/` e o modelo do `CLAUDE.md` do projeto (o fork A); `esteira/02`, `03`, `05`, `07`, `10` e os outros modelos (o fork B).
3. O teste, nesta máquina, da via das telas-chave (seção 6).
4. A conferência dos vínculos internos escritos (seção 6).

**As marcas.** "DA" é o estudo da direção de arte e da tipografia (M01 a M75); "LIM", o dos limitadores e da condução (M-01 a M-23); "REF", o das referências e do "menos é mais" (M1 a M33); "COR", o da cor e da harmonia (C-01 a C-39); "IMG", o da imagem e da qualidade (M1 a M33); "IA", o da anti-IA e dos críticos (as mudanças 1 a 47); "REP", o do repertório de ícones e de ilustrações (as mudanças 1 a 21).

---

## 1. As decisões comuns (a folha da integração)

| Tema | A regra adotada | De onde |
|---|---|---|
| **O princípio** | `esteira/00-principios.md`, seção 7.1: nada se programa sem a direção aprovada; é a etapa de maior esforço em todo plano; aprova-se por imagens; o código segue as telas com os mesmos tokens; as duas audiências; a esteira não limita a criação | DA M01 |
| **As fases da direção** | `esteira/04-direcao-de-arte.md`, seção 3: os passos 1 (imersão e briefing visual), 1.1 (estratégia e narrativa), 2, 3, 3.1, 3.2 (quadro de referências), 4 (conceito, rotas e plano de design), 5 (style tiles, um por rota), 6 (colagem), 6.1 (telas-chave da mesa), 6.2 (protótipo de movimento e de risco), 6.3 (medida da atratividade), 6.4 (caderno e aprovação, os doze critérios), 7, 8, 9 e 10. As âncoras antigas (passos 1, 3.1, 7, 8, 9; seções 1, 3, 4.1, 4.2, 5 e 6) foram mantidas, porque 37 vínculos do kit as citam | DA M14 a M27; REF M13 a M15, M33; LIM M-19 |
| **O roteiro** | As etapas 2 a 13 mantêm os números. A etapa 4 é feita das sub-etapas N1 (imersão), N2 (estratégia e narrativa), N3 (referências, conceito e rotas), N4 (telas-chave da mesa) e N5 (protótipo), e fecha com a medida e o caderno; a etapa 6, de N6 (mesa), N7 (o celular desenhado antes de construído) e N8 (polimento); a etapa 7, de N9 (avaliação, com a nota do júri). Nenhum comando novo | LIM M-19 (a numeração), DA M44 a M51 |
| **As paradas do condutor** | N1 (o material basta?), N2 (a história), N3 (a rota), a aprovação do caderno (nenhuma linha de código antes dela), N7 (as telas do celular, antes do código dele). O condutor pode juntar paradas, por escrito | LIM 6.5; DA 3.4 |
| **O caderno** | O HTML e o CSS em `direcao/` (com o git), compilados pelo mesmo Tailwind do site; o PDF (1440 × 900) e os PNG (2880 × 1800) em `material/direcao/` (fora do git); a exportação por `ferramentas/exportar-direcao.mjs`, criado pelo site pela receita de `03-da-identidade-ao-codigo.md`, seção 0 | DA 3.5, 3.9, M75 |
| **A escala** | `esteira/05-tipografia.md`, seção 6.0, com a conferência por `producao/qualidade/regua/conferir-escala.mjs` (de outro integrador) | DA M31 |
| **O relógio das 24 horas** | A direção tem prazo próprio (2, 3 e 5 dias úteis), contado do briefing completo e dos originais; as 24 horas do rascunho contam da aprovação do caderno; quadro DEPENDE DOS SÓCIOS | DA 3.10, saída A (escolha na seção 3) |
| **As horas de sócio** | A imersão e a direção de arte, 6 a 10 h [E], 10 a 16 h [P], 16 a 30 h [C], a medir; quadro DEPENDE DOS SÓCIOS | LIM M-18 (escolha na seção 3) |
| **O movimento por plano** | O plano decide a quantidade de cenas coreografadas (até duas, até quatro, sem limite), nunca a técnica; o gesto não tem plano; a funcionalidade continua tendo; quadro DEPENDE DOS SÓCIOS | LIM M-04 |
| **O Figma** | REVISTO em 08.11.2026, pelo condutor: opcional, espelho das telas aprovadas | DA M73 |
| **As dependências e os programas** | A lista única em `esteira/13-tecnologia-e-estrutura.md`, seção 10.0 (de outro integrador), entra sem novo pedido; o Claude Code instala os programas da lista de instalação (`claude/ferramental.md`, seção 1.1); o que pede conta, compra ou senha, o usuário instala | LIM M-13, M-14; DA M04 |
| **A imagem** | O banco e o material de terceiros como repertório, com a licença, nunca como prova; a imagem de IA vedada, salvo a exceção marcada; as fotos do cliente quase não se alteram; os originais por link ou como Documento | IMG M13, M15, M18, M19; LIM M-21 |
| **As regras do site do Atlas** | "nada ligado à rolagem", "nada preso", os cantos arredondados, o botão que não anda, "no máximo duas famílias", a simetria e o nível Apple continuam no site do Atlas e deixam de valer para os clientes | Diretriz da integração |

---

## 2. As mudanças aplicadas, arquivo a arquivo

### 2.1 `esteira/00-principios.md` (o integrador)

| Seção | Antes | Depois | Item |
|---|---|---|---|
| Cabeçalho, "Estado" | Ratificado em 08.10.2026 | Mais a nota "REVISTO em 08.11.2026, pelo condutor": a direção de arte como etapa principal; as diretrizes de 08.11.2026 mandam sobre as regras antigas | Diretriz |
| 1 · Verdade | "nenhuma foto de banco de imagens nem imagem gerada por IA" | Nenhuma foto de banco apresentada como do cliente nem IA fora da exceção marcada; o banco e o material de terceiros como repertório, com a licença; e o item novo: as fotos do cliente quase não se alteram (seção 5.1 de `08`) | IMG M13 (escolhido sobre LIM M-21: seção 3) |
| 5 · A mesa primeiro | As portas: "as capturas aprovadas" | A mesa desenhada antes na direção e construída depois; a porta com as capturas a dpr 2 ao lado das telas, a fidelidade e a escala; o celular começa pelas telas desenhadas e aprovadas | DA M06; LIM M-19 |
| 7 · Como conferir | "nenhuma marca de IA de peso alto" | Idem, e a marca se troca, e não só se tira | IA (a nota da mudança 26: a frase fica) |
| **7.1 · nova** | — | "A direção de arte visual é a etapa principal": as seis regras, o objetivo e a conferência | DA M01 |
| 9 · O plano | O plano decidia "a profundidade da direção de arte e a camada de movimento" | O plano decide a quantidade (páginas, rotas e telas, cenas coreografadas, a peça, as funcionalidades, a fotografia), nunca a qualidade, a técnica nem a existência da direção | DA M02; LIM M-04 |
| 9 · As sete camadas | "As referências são o site do Atlas e o da barbearia"; "o movimento orquestrado da camada do plano"; a imagem sem a resolução | As referências do quadro do projeto, com o Atlas e a barbearia como o código; o movimento da direção; a foto na resolução que a moldura pede | REF M20; LIM M-04 |
| 9 · O teste da vitrine | Lado a lado com o Atlas e o exemplo do plano | Ao lado das telas aprovadas e das referências-alvo, com o Atlas e o exemplo como piso, e a distância nota a nota pelo júri | REF M20 |
| 9 · O efeito é da marca | "o componente do Spell UI como gesto da marca, um por site" | O gesto no ponto de decisão, nunca em série | LIM M-08 |
| 9 · A hierarquia | "a profundidade da identidade" e "a camada de movimento" por plano; "Um gesto de um degrau acima, num degrau abaixo, segue vedado" | A extensão da direção por plano; as cenas coreografadas por plano; o gesto e a técnica sem plano; quadro DEPENDE DOS SÓCIOS (IV.2.1) | DA M03; LIM M-04 |
| 11 · Código | "nenhuma dependência sem pedido explícito" | Nenhuma fora da lista aprovada sem pedido; a da lista entra com o motivo, a licença e o custo no `decisoes.md` | DA M04; LIM M-14 |
| 13 · O repositório | "Commit, push, dependência nova e publicação só com pedido explícito" | Commit, push, dependência fora da lista e publicação só com pedido; a dependência da lista e o programa da lista de instalação entram sem novo pedido, registrados; o que pede conta, compra ou senha, o usuário instala | DA M04; LIM M-14 |
| 14 · As Diretrizes | Regra 1, "até duas famílias"; regra 2, "sem colchetes"; regra 3, "nenhum degradê decorativo novo e nenhuma sombra pesada" | Regra 1, duas por padrão e a terceira com papel; regra 2, o espaço em tokens, inclusive os fluidos da direção, com quadro DEPENDE DOS SÓCIOS (V.1); regra 3, no site do Atlas como estava, e nos sites de marca a superfície da direção (como a própria ata diz) | LIM M-17; DA M28 |

### 2.2 `esteira/01-processo.md` (o integrador)

| Seção | Antes | Depois | Item |
|---|---|---|---|
| Estado | — | A nota da revisão de 08.11.2026 | Diretriz |
| 1 · Os papéis | O Claude Code "propõe a direção" | O condutor decide a rota e aprova o caderno; o Claude Code propõe e desenha, e não programa antes da aprovação | DA M05 |
| Etapa 0, o método | "Rascunho em 24 horas" | A direção com prazo próprio e o rascunho em 24 horas depois dela; quadro DEPENDE DOS SÓCIOS (IV.4), com o que fazer num contrato em curso | DA M07; LIM M-19 (linha 68) |
| Etapa 1 | O material "no mesmo dia"; o relógio começa no briefing | As fotos e o logotipo em original; o prazo da direção começa no briefing e nos originais, e as 24 horas, na aprovação do caderno | IMG M19; DA M07 |
| Etapa 2 | — | A base de fábrica não se mostra como direção | LIM 6.4 |
| Etapa 3 | "nenhuma linha de texto antes desta lista" | A lista entra na imersão; nenhuma linha de texto nem de direção antes dela | Coerência |
| Etapa 4 | O briefing visual, o plano de design "com um esboço em ASCII", os painéis ([E]: "o sistema do nicho ajustado"), a aprovação do `identidade.md` com as capturas | Reescrita: as sub-etapas N1 a N5, com as paradas; o caderno; a porta dos doze critérios; nenhuma linha de código antes; o prazo | DA M05; LIM M-19; M-17 (linha 119) |
| Etapa 5 | Os textos a partir do briefing | Também do rascunho da N2 e do texto das telas aprovadas | LIM 6.4 |
| Etapa 6 | O passe da mesa "com a identidade" e as fotos; "no mínimo três rodadas de lapidação"; o celular "a partir da tabela" | N6 pelas telas aprovadas, com as âncoras, a fidelidade e a escala; N7 com as telas do celular aprovadas antes do código; N8, o polimento com os críticos que dizem o que manter, acrescentar e tirar | DA M06; LIM M-19, M-20 |
| Etapa 7 | A régua e a anti-IA | N9: mais a escala, a cor e a imagem; a anti-IA com a troca; a nota do júri (meta de 7,5, nenhum critério abaixo de 7) | LIM M-19, M-20 |
| Etapa 8 | O rascunho navegável | Construído pelo caderno; as 24 horas contam da aprovação | DA M07 |
| 3 · O relógio | As 24 horas hora a hora, com a direção em H+1 a H+4 | A direção de D0 à aprovação, por plano; o rascunho de H0 (o caderno aprovado) a H+24; o polimento nas rodadas; quadro DEPENDE DOS SÓCIOS | DA M07; LIM M-18 |
| 4 · O que interrompe | "nunca banco de imagens nem IA"; "Dependência nova necessária" | O pedido dos originais no dia, a moldura que o original aguenta, o repertório de banco, nunca o banco como prova; a dependência fora da lista; a linha nova "Código pedido antes da aprovação do caderno" | IMG M18; LIM M-14 |
| 5 · O registro | — | As linhas de `direcao/`, `material/direcao/` e `registros/licencas-de-imagem.md`; a aprovação do caderno no `identidade.md` | DA 3.5; IMG M33 |

### 2.3 `esteira/04-direcao-de-arte.md` (o integrador; reescrito)

| Seção | Antes | Depois | Item |
|---|---|---|---|
| Cabeçalho | "O processo que transforma o briefing numa identidade visual própria" | A etapa principal; o "REVISTO em 08.11.2026", com o pedido do condutor e o que saiu | DA M14 |
| 1 · O princípio | "estrutura e navegação convencionais; a diferença vai para a camada da marca"; "tire o acessório" | A direção antes do código; o mínimo premiado não é o vazio; as duas audiências; as referências como fonte; a navegação convencional e todo o resto da direção; tirar e elevar o que fica; o que fica (a lei) | DA M15, M16; REF M33; diretriz |
| 2 · As fases | "Quanto de direção de arte cada plano recebe": o [E] com "o sistema do nicho ajustado" e um painel | A tabela das fases, das sub-etapas e das paradas; o que o plano muda (a extensão: rotas, telas-chave, protótipo); o quadro de referências em todo plano; o tempo, com quadro DEPENDE DOS SÓCIOS (IV.4) | DA M17, 3.4; REF M15; LIM M-17 |
| Passo 1 | O briefing visual em cinco linhas | A imersão (as entradas, o inventário do material com `conferir-fotos`, o vocabulário) e o briefing visual em seis linhas (com o ponto de vista e a dor); a parada | DA 3.2; LIM N1 |
| Passo 1.1 · novo | — | A estratégia e a narrativa: o objetivo, a dor, as duas audiências, a proposta de valor em 10 s, o mapa das páginas, a história da página inicial, o rascunho dos textos, o que a norma veda; a parada | DA 3.4; LIM N2 |
| Passo 3 | "As referências de sites premiados [...] não são fonte da direção" | O mundo físico dá a matéria, e as premiadas e o repertório dão a direção; o risco de copiar se trata com método | DA M18; REF M13; COR C-28 (escolha na seção 3) |
| Passo 3.1 | A paleta e as fontes do kit "entram, com a origem escrita"; "as fotos de corpo e as de banco não entram"; "o ramo [...] virou o objeto em 3D" | A paleta adaptada, com origem, papel e área; a fonte só com a licença de web conferida na fundição; as fotos de banco do próprio modelo não entram (a licença), o repertório sai da direção; sai o registro do 3D | COR C-26; DA M20; IMG M15; LIM M-12 |
| Passo 3.2 · novo | — | O quadro do projeto (três a cinco referências-alvo e seis a doze de detalhe), o quadro de cada rota (12 a 20 imagens, três fontes), a ficha, o alvo das avaliações, o que fica | DA M19; REF M14 (fundidos) |
| Passo 4 | "O plano de design", com o leiaute "em ASCII" e a paleta sem área | O conceito, as rotas (duas ou três, diferentes de verdade) e o plano de design: a paleta e o valor (C-27), os tipos com a escala, o leiaute pelas telas, a forma da direção, os ícones, o roteiro de movimento, a imagem com a moldura | DA M21; COR C-27; REP 3 |
| Exemplo em ASCII | O esboço da capa no celular | Retirado | DA M22 |
| Passo 5 | "Os painéis de estilo [P][C]"; [E] "um, o sistema do nicho ajustado" | Os style tiles ou as stylescapes, um por rota [todos]; como páginas do caderno; a parada da rota | DA M23; LIM M-17 |
| Passo 6 | A colagem [P][C] | Em todo plano, com os estados | DA M23 |
| Passos 6.1 a 6.4 · novos | — | As telas-chave da mesa (desenho acabado, HTML com os tokens do site, PNG e PDF, âncoras, o Figma opcional, as do celular no passe dele); o protótipo de movimento e o de risco; a medida da atratividade (o teste com cinco pessoas, os limites, a privacidade); o caderno (13 páginas) e os doze critérios | DA M24; LIM N4, N5 |
| Passos 7 a 9 | Sobre o plano | Sobre as telas; a correção é elevar ou trocar | DA 3.4; IA |
| Passo 10 | O `identidade.md` aprovado | O caderno aprovado e o `identidade.md` com o caminho, a data e o nome | DA M25 |
| 4 · Código | "a tradução" no começo; o exemplo com `--text-display` | O `identidade.css` nasce na direção; o exemplo com o `--text-h1` da escala Editorial | DA M26 |
| 4.3 · Forma | "Preferência do usuário: cantos arredondados" | A forma da direção; o arredondado continua no site do Atlas | LIM M-17 |
| 5 | "O que nunca entra" | "O que não entra por omissão": vedados de fato (a paleta do Atlas, a imagem que engana, a norma); o resto com motivo e as cinco perguntas; a ilustração de biblioteca transformada; o banco como prova | LIM M-15; IMG M15; REP 20 |
| 7 · Conferência | Com o "leiaute em ASCII" e os painéis [P][C] | As quinze verificações da direção nova | DA M27; REF M15 |

### 2.4 `01-roteiro-da-sessao.md` (o integrador)

| Seção | Antes | Depois | Item |
|---|---|---|---|
| Cabeçalho | Atualizado em 08.10.2026 | A nota de 08.11.2026 e o quadro do roteiro novo (as etapas, as sub-etapas N1 a N9 e as paradas) | LIM M-19 |
| 1 · Antes de começar | "o que faltar, o usuário instala" | A lista de instalação pelo Claude Code; o Figma deixou de bloquear | LIM M-14; DA M73 |
| Etapa 4 | O `identidade.md` com o roteiro "em esboço"; a tradução em código; os painéis [P][C]; as capturas da base repintada; o Figma obrigatório | Reescrita: N1 a N5 e o fecho, com as paradas, os comandos (`conferir-fotos`, `exportar-direcao`, `conferir-escala` sobre as telas), a porta e o prazo; o Figma opcional e o Penpot a testar | DA M44 a M48; LIM M-19; IMG M21; REF M22 |
| Etapa 5 | A partir do briefing | Também do caderno e do rascunho da N2 | LIM 6.4 |
| Etapa 6 | "adaptar as de fábrica"; as fotos no item 4; "no mínimo três" rodadas; as capturas ao Figma | N6 pelas telas aprovadas, das de fábrica só as funções; as fotos já escolhidas, com `conferir-imagem` e as licenças; o movimento do protótipo; a fidelidade e a escala a cada página; N8 com os críticos e as referências; N7 com as telas do celular antes do código | DA M49, M50; LIM M-19, M-20; IMG M21; REF M22 |
| Etapa 7 | Os nove itens | Os nove e o item 10, a nota do júri; as conferências da direção (escala, cor, imagem) | LIM M-19 |
| 3 · O relógio | As 24 horas do briefing | O prazo da direção e as 24 horas da aprovação; quadro DEPENDE DOS SÓCIOS | DA M51 |
| 4 · As ferramentas | — | `conferir-fotos`, `exportar-direcao`, `conferir-escala`, `conferir-cor`, `conferir-imagem`; `fotografar --movimento` | DA M75; IMG M25; COR C-36 |
| 6 · Quando dá errado | — | Três linhas: o caderno sem a escala, o h1 que muda, o desvio da tela aprovada | Do teste da seção 6 |

### 2.5 `03-da-identidade-ao-codigo.md` (o integrador; reescrito)

| Seção | Antes | Depois | Item |
|---|---|---|---|
| Cabeçalho | "Na etapa 4, depois de o `identidade.md` estar escrito" | Na etapa 4, para o caderno e os tokens; na etapa 6, para a fidelidade | DA M52 |
| **0 · nova** | — | O caderno da direção em HTML: os arquivos, o `direcao/caderno.css` e o `ferramentas/exportar-direcao.mjs`, **testados em 08.11.2026** (seção 6), as âncoras, o desenho livre e o que o caderno não faz | DA 3.8, 3.9 |
| 1 · A ordem | O `identidade.md` antes do código; a conferência pelas capturas; "a base de fábrica serve de bancada para os tokens" | O caderno aprovado antes do código; o item 8, a conferência de fidelidade (as âncoras, a tolerância, o esboço, a fidelidade e a escala); a bancada é o caderno; o contrato é a tela | DA M53, 3.8; LIM M-19 |
| 2 · Os tokens | Os sete degraus; "ajuste a luminosidade, nunca o matiz"; "Proibido: cor nova para dar vida; degradê decorativo; sombra pesada" | Os oito papéis; o campo de cor; `conferir-cor`; o L, depois o C, e o matiz do kit gira até 15°; a cor nova sem papel e o degradê sem razão; o degradê, a sombra e a textura da direção | COR C-29, C-30; LIM M-17 |
| 3 · A escala | "Sete degraus"; "Contenção: o display mais perto de 3 vezes o corpo"; a faixa de 320 a 1440 px | Os oito papéis; **como o projeto gera os tokens da direção** (o bloco da escala Editorial, os apelidos dos nomes antigos durante a direção, o h1 único na folha global, a troca dos usos, o display); a postura sem a contradição; a faixa de 390 a 1440 px; a conferência; o utilitário `grade` | DA M54, M59, M60 (descritos, e não aplicados na base) |
| 4 · As fontes | "no máximo duas famílias"; "recortar pede ferramenta nova" | Duas por padrão e a terceira com papel; o recorte pela lista ou pela regra de tecnologia; a fonte de kit só com a licença da fundição; o `fonts.googleapis.com` vedado; as fontes no caderno | LIM M-17; DA M28, M29 |
| 5 · A forma | "Cantos arredondados por preferência do usuário"; "Toda seção nova usa `envelope`" | Os cantos da direção; o espaço em tokens, com remissão ao quadro DEPENDE DOS SÓCIOS (V.1); o `envelope` como recuo, e a cena na grade, com a sangria | LIM M-17 |
| 6.1 · nova | — | Os ícones da interface: um conjunto por site, o peso acertado ao texto, um componente só, o servidor, o ícone que falta, a conferência | REP 2 |
| 7 · O movimento | "A camada é a do plano. O gesto de um plano acima nunca desce"; a tabela por plano; "só `transform` e `opacity`"; "entrada: até 600 ms" | O roteiro de movimento e a lista aprovada; a quantidade de cenas por plano; o compositor por padrão; os tokens da interface e a cena da direção | LIM M-04, M-06, M-07 |
| 8 · A conferência visual | As capturas "com movimento reduzido" | `--movimento`; as capturas do crítico pela qualidade 11; olhar ao lado da tela aprovada | LIM M-19 (linha 170); IA 47 (só o texto) |
| 9 · O caso | — | A nota de que o exemplo é anterior à reforma | Coerência |

### 2.6 `04-construcao.md` (o integrador)

| Seção | Antes | Depois | Item |
|---|---|---|---|
| Cabeçalho | "com o `identidade.md` aprovado" | Com o caderno aprovado; sem ele, a construção não começa | DA M55 |
| 2 · Página nova | A receita com `envelope mx-auto max-w-pagina` em toda seção e `text-display` no h1 | A composição da tela aprovada; a receita na `grade`, com os `data-ancora`, o h1 sem classe e o `text-lide`; as regras novas (a caixa centrada como uma das composições; o h1 sem tamanho); a conferência com a fidelidade e a escala | DA M56; LIM M-17 |
| 2b | "A composição sai do roteiro de cenas" | Sai das telas aprovadas, com as âncoras e a fidelidade | DA M57 |
| 3 | O texto, a cor, a escala de 4 px | Mais o papel da escala, os espaços da direção e a grade; a ilustração de biblioteca transformada | DA M57; REP 6 |
| 4 · Ilha | "sem biblioteca nova" | Sem biblioteca fora da lista aprovada; o movimento do roteiro | LIM M-14 |
| 6 · As fotos | O WebP de qualidade 82; "nunca banco de imagens nem IA" | Os originais e `conferir-fotos`; as fotos escolhidas na direção; os pixels de tela da moldura; `conferir-imagem`; as fotos do cliente sem alteração; o repertório de banco com a licença; nunca o banco como prova | IMG M18, M21, M23 (só o texto); LIM M-21 |
| 7 · Os planos | "3D nas cinco condições" no [C]; "Qualquer outra pede autorização" | A peça sob medida no [C] e o 3D em todo plano; a lista aprovada | LIM M-04, M-10, M-14 |
| 9 · A cada passo | — | A fidelidade e a escala a cada página | DA 3.8 |

### 2.7 `00-do-pedido-ao-site.md` e `02-ordem-de-producao.md` (o integrador)

| Arquivo e seção | Antes | Depois | Item |
|---|---|---|---|
| `00`, cabeçalho | 08.10.2026 | A nota de 08.11.2026 | Diretriz |
| `00`, seção 4 | "3D nas cinco condições" | "sem limite de páginas nem de cenas; peça-assinatura sob medida" | LIM M-04 |
| `00`, seção 5, itens 5 e 7 | O relógio das 24 horas; as fotos "onde?" | O começo do prazo da direção, com os originais; as fotos em original, que bloqueiam a direção | DA M07; IMG M19 |
| `00`, seção 5 | "Nunca se pergunta o que é da direção de arte" | Idem, e a direção se aprova pelo caderno; o que o cliente pensa entra pelo Bloco 6 | DA M10 |
| `00`, seção 6 | "Rolagem com inércia: vedada pela ata"; "Foto de banco ou gerada por IA" | A inércia sai da lista, como opção da direção, com quadro DEPENDE DOS SÓCIOS (V); a foto de banco como se fosse do cliente, e o repertório como alternativa; o "site em 24 horas" depois da direção | LIM M-05; IMG M18 |
| `00`, seção 7, passo 0 | "o usuário instala" | A lista de instalação pelo Claude Code; o Figma opcional | LIM M-14 |
| `02`, `briefingCompletoEm` | "O relógio das 24 horas" | O começo do prazo da direção; a pendência do `novo-site`, que ainda soma 24 horas; o texto da ata nos contratos em curso | DA M07 |

### 2.8 `esteira/modelos/identidade.md` (o integrador)

| Seção | Antes | Depois | Item |
|---|---|---|---|
| Comentário e cabeçalho | "Aprovada em"; "Arquivo do Figma (o design inicial)"; o ponto de partida no sistema do nicho; as seções 5 e 6 por plano | O caderno aprovado (o PDF, os PNG, o HTML); as telas do celular aprovadas antes do código; o espelho opcional; o ponto de partida no negócio e nas referências; só a 6 por plano | DA M68; LIM M-17 |
| 1 | O briefing visual | A imersão e o briefing visual em seis linhas, o material e a parada | DA 3.2 |
| 1.1 · nova | — | A estratégia e a narrativa, com a parada | LIM N2 |
| 3.1 · nova | — | O quadro de referências premiadas, com a ficha, o conceito dos dois lados e o teste de distância | REF M25 |
| 4 · Paleta | Token, valor, papel, contraste | Mais a origem e a área; os neutros tingidos; a nota da adaptação | COR C-31 |
| 4 · Tipos e escala | "Escala (do menor ao maior degrau)" | A terceira família com função; a escala: o caráter, a razão, o corpo, os papéis com o `clamp`, a entrelinha e o espaçamento, e a conferência | DA M69 |
| 4 · Leiaute | A capa no celular e na mesa em ASCII | A grade; as telas-chave da mesa e do celular | DA M69 |
| 4 · A estratégia de cor | "Uma das três" | O mapa de valor: o dominante, o escuro, o orçamento, as emendas e a medida | COR C-32 |
| 4 · O roteiro de cenas | A coluna "O esboço" e o bloco ASCII | A coluna "A tela-chave (o PNG)", o papel da escala e o protótipo | DA M70 |
| 4 · O roteiro de movimento · novo | — | A tabela por cena, com a técnica, a versão reduzida e a pausa | LIM M-19 |
| 4 · Forma | O raio por nível | Os cantos da direção; a linha dos ícones | LIM M-17; REP 3 |
| 4 · Movimento | "Camada do plano"; "O gesto da marca (um)" | As cenas coreografadas na quantidade do plano; o gesto e o motivo | LIM M-04, M-08 |
| 4 · O acabamento | O teste da vitrine ao lado do Atlas | Ao lado das telas e das referências-alvo, com o piso | REF M20 |
| 4 · Imagem | Seção, foto, direção | A foto ou o repertório com a licença; a moldura e o original; a nota das fotos do cliente | IMG M18; diretriz |
| 5 | "Painéis de estilo [P][C]" | O conceito, as rotas e os style tiles [todos], com a escolha do condutor | DA M23 |
| 6 | A técnica | Mais o three.js e o Rive; o protótipo de risco | LIM M-10 |
| 7 · Testes | O anti-IA do plano e do resultado | Mais a escala sobre as telas, a medida da atratividade, o júri simulado e a nota do júri do site | DA 3.6 |
| 8 · nova | — | A aprovação do caderno: os doze critérios, com a prova | DA M24 (passo 6.4) |

### 2.9 `README.md` e `CLAUDE.md` do kit (o integrador)

- **`README.md`:** o "Atualizado em" com a reforma inteira; "Comece aqui", itens 3 e 4 e a entrada do Claude Code (a lista de instalação; a direção antes do código); o mapa (`estudos/`, com os estudos da reforma e este registro; `01-roteiro`; `03-da-identidade`); a seção 5, com a linha do que a reforma muda na ata e onde estão os quadros DEPENDE DOS SÓCIOS. Itens: LIM M-14 (linha 30); REP 21 (a linha dos estudos, ampliada a todos os estudos do dia).
- **`CLAUDE.md`:** a revisão de 08.11.2026; a direção antes do código; a instalação pela lista; o ferramental (o Figma opcional, o Ponytail desligado); as dependências pela lista única. Itens: LIM M-14 (linha 16); DA M73.

### 2.10 `exemplo/` e `base/` (o integrador; só o texto)

- **`exemplo/identidade.md`:** a nota "Anterior à reforma de 08.11.2026" no alto (o ASCII e o sistema do nicho ajustado não são mais a forma; o documento fica como gabarito dos tokens, do contraste e dos testes); o ponto de partida com a ressalva; "foto de banco como prova da casa". **`exemplo/README.md`:** a linha da identidade. O `exemplo/decisoes.md` não mudou: é registro datado.
- **`base/README.md`:** a base como andaime de função; a escala de fábrica que não é modelo, com a receita do `03`; as linhas da tabela do que é do cliente; as bibliotecas pela lista. **`base/app/page.tsx` e `base/app/identidade.css`:** só os comentários (o andaime e a escala). Nenhuma linha de código da base mudou (`git diff`: 3 arquivos, só comentário e documentação).

### 2.11 `claude/` e `esteira/modelos/claude-do-projeto.md` (o fork A)

- **`claude/commands/direcao-de-arte.md`, reescrito** (DA M71, M72, M73; LIM M-19; REF M22): a etapa 4 em N1 a N5, com as paradas e a retomada pelo "Estado"; `conferir-fotos`; o quadro e o repertório; as rotas e os style tiles; as telas em `direcao/caderno.html` com o `app/identidade.css`; o `exportar-direcao.mjs` pela receita do `03`, seção 0; `conferir-escala` sobre as telas; o protótipo; os testes; a medida; os doze critérios. Diz por extenso que o caderno em PDF e as telas em PNG vão ao condutor antes de qualquer código, e que o Figma é espelho opcional. Saíram o ASCII, os painéis [P][C], a tradução em código dentro da etapa e as capturas da base repintada.
- **`proxima-etapa.md`:** as sub-etapas N1 a N9, as paradas e o caderno como porta das etapas 5 e 6; a parada por dependência fora da lista e por programa fora da lista de instalação (LIM M-14).
- **`construir.md`, reescrito:** N6 pelas telas, com as âncoras, a fidelidade e a escala, o h1 sem classe; N7 com as telas do celular antes do código; N8 com os críticos e a vitrine contra as referências-alvo; as fotos com `conferir-imagem`, sem alteração, e o banco como repertório (LIM M-04, M-14, M-19, M-20, M-21; IMG M18, M21).
- **`verificar.md`:** os itens da porta, mais a escala, a cor e a imagem; o anti-IA com a troca; o item 10, a nota do júri (LIM M-19, M-20).
- **`conteudo.md`:** o rascunho da N2 e as telas aprovadas. **`normas.md`, `conformidade.md`, `manutencao.md` e `rodada.md`:** só o que contradizia (as vedações na imersão; as licenças de repertório; a foto original e sem alteração; o pedido que muda a direção vai ao condutor).
- **`ferramental.md`:** o Figma REVISTO (opcional, com os limites do Starter, e a nota de que `conferir-ambiente.mjs` ainda o trata como bloqueio); a seção 1.1 nova, a lista de instalação (LIM M-14 e IMG M27: exiftool, vips, libavif, webp, Blender, o Upscayl só para repertório; com o usuário, o Rive, o Spline, o Principle, a Creative Cloud e o Keyshape); o Penpot, a testar (seção 4); **o plugin Ponytail** ("lazy senior dev": "The best code is the code never written", "Deletion beats addition") **desligado durante a produção de sites**, porque empurra para a retirada, e ligado só em trabalho de código puro; desligado nesta sessão em 08.11.2026, a pedido do condutor (seção 5); o Impeccable 4.8.0, com o comando e o SHA-256 (IA, mudança 46); as linhas 26 e 151 (IMG M18; LIM M-14).
- **`novo-site.md`, `prompt-modelo.md` (2.1), `estudo-de-prompts.md`, `README.md` e as notas das quatro habilidades:** a instalação pela lista, os originais, a lista aprovada (o `sharp` citado pela seção 10.0), o banco como repertório, a foto do cliente sem alteração, nenhum código antes do caderno, as referências como fonte, o júri como régua, a Apple fora, o Figma opcional, a coreografia do roteiro (LIM M-07, M-14, M-22; IMG M18, M22).
- **`esteira/modelos/claude-do-projeto.md`:** saíram a proibição geral do banco, "o Claude Code nunca instala", "dependência fora das do kit", "as referências ensinam a técnica e nunca a forma" e o gesto de plano acima (REF M28; LIM M-04, M-14, M-22); entraram a etapa principal e o caderno nas fontes da verdade, a lista aprovada, a lei (a norma do conselho, o CDC, o direito de imagem), as fotos do cliente sem alteração, as licenças, o material do cliente fora de contas de terceiros, a acessibilidade, o júri como régua e o Ponytail desligado; as Diretrizes com o espaço em tokens e a forma da direção (LIM M-17). As linhas que o `novo-site.mjs` lê ficaram intactas (conferido por regex).

### 2.12 `esteira/02`, `03`, `05`, `07`, `10` e os outros modelos (o fork B)

- **`02-briefing.md`:** os originais por link ou como Documento e o `conferir-fotos` no dia (IMG M19); o relógio novo, com quadro DEPENDE DOS SÓCIOS; o Bloco 5 com os sites bonitos no quadro (DA M08); o Bloco 6 com as seis linhas da DA M10 (o ponto de vista ●, o objetivo da marca ●, o público e a dor ●, a sensação, a marca de referência, o que pode ser mostrado ●) e o limite legal; a linha 90 (REF M16 com o repertório da DA M09); o Bloco 7 (IMG M18, M20); as seções 3 e 4 (DA M11; IMG M18).
- **`03-planos.md`:** a direção própria em todo plano, com rotas e telas-chave por plano (DA M12, M03); a linha "Direção de arte, prazo próprio"; o movimento por quantidade e o gesto sem plano (LIM M-04); o acabamento com as referências-alvo (REF M22); o compositor por padrão (LIM M-06); as horas da imersão e da direção (6 a 10, 10 a 16, 16 a 30 h) e os totais refeitos (~9–14, ~17–24, ~27–45 h), com o preço por hora marcado A DECIDIR (LIM M-18); a seção 6 (IMG M18); a seção 7; a seção 9 com o caderno, a fidelidade, a escala e a nota do júri.
- **`05-tipografia.md`:** a seção 6.0 inteira (DA M31); duas famílias por padrão e a terceira com função, REVISTO (DA M28 com LIM M-17); as licenças reforçadas (DA M29: a Pangram, a Fontshare, a Velvetyne, o Adobe Fonts fora, as fontes de kit); M32 a M38 ("Sem exceção" no lugar dos colchetes; o salto entre títulos; a postura sem contradição); "Varia por" (LIM M-17); os critérios do par (DA 4.7).
- **`07-composicao.md`:** "Quando ler" (DA M39); a regra da seção 1 (DA M15, M43); a grade de 12 colunas com sangria (DA M40); os espaços da direção como tokens, com quadro DEPENDE DOS SÓCIOS (V.1); dois elementos grandes como ponto de partida (LIM M-17); os tamanhos só da escala (DA M41); a simetria salvo a assimetria decidida, REVISTO (LIM M-17); a ordem das cenas pela direção (DA M42); o celular desenhado antes do código.
- **`10-texto-e-conteudo.md`:** a Apple sai como modelo, e entra a Q Psychology (REF M27); "Quando ler" (o texto nasce na N2 e entra real nas telas da N4); quadro DEPENDE DOS SÓCIOS depois da tabela do slogan.
- **`modelos/briefing.md` e `formulario-de-briefing.html` (só o texto):** os campos da DA M10, os originais (IMG M18, M19, M20), os prazos novos; a versão do formulário continua 2.0. **`modelos/decisoes.md`, `conteudo.md`, `README.md`, `autorizacao-de-imagem.md` e `declaracao-de-acessibilidade.md`:** o que se registra agora (o caderno, a rota, os desvios, as dependências, as licenças), as cenas da direção, o item opcional da autorização para o teste com o público (A CONFIRMAR com Matheus Azevedo Abreu), a versão reduzida de cada técnica. **`modelos/licencas-de-imagem.md`, novo** (IMG M33), com a linha no `modelos/README.md`.

---

## 3. As escolhas entre estudos

| A regra | Os textos | A escolha e o porquê |
|---|---|---|
| O relógio das 24 horas | DA 3.10, saída A (a direção com prazo próprio de 2, 3 e 5 dias úteis; as 24 horas da aprovação) × LIM 7.4, opção A (em 24 horas, a primeira proposta visual em PDF; o site no prazo da publicação) | **A saída A do estudo da direção:** dá à etapa de maior esforço o tempo dela, que é a diretriz, e evita a "direção às pressas", que o próprio estudo dos limitadores aponta como a causa do site liso. A opção dos limitadores fica citada no quadro DEPENDE DOS SÓCIOS, para a reunião |
| As horas de sócio | DA M13 (6–8, 10–14, 16–24 h) × LIM M-18 (6–10, 10–16, 16–30 h, com a imersão) | **LIM M-18:** a mais completa (conta a imersão, que o roteiro novo tem) e a faixa mais larga para um número que ainda não foi medido |
| As referências em `04`, passo 3 | DA M18 × REF M13 × COR C-28 × LIM M-22 | **REF M13, com a lista do repertório da C-28 no passo 3.2:** a mais completa, com o teste de distância de `12`, seção 6.2 |
| O quadro de referências | DA M19 (12 a 20 imagens por rota, três fontes) × REF M14 (três a cinco referências-alvo e seis a doze de detalhe) | **Os dois, em níveis:** o quadro do projeto (REF, o alvo das avaliações, em `12`, seção 6.1) e o quadro de cada rota (DA, o material das rotas) |
| Princípio 1, a imagem | IMG M13 × LIM M-21 | **IMG M13:** separa a prova do repertório, como a diretriz pede; a regra das fotos do cliente entrou como item próprio |
| A terceira família | DA M28 × LIM M-17 | **Fundidas:** duas por padrão; a terceira com papel e motivo, só quando as telas aprovadas a mostram |
| A linha 86 de `07` | DA M41 × LIM M-17 | **DA M41:** a escala fixa já ordena; "três tamanhos por tela" proibiria a tela editorial |
| A linha 90 de `02` | DA M09 × REF M16 | **REF M16, com o repertório da DA M09** (o fork B) |
| A linha 56 de `03-planos` | DA M12 × LIM M-17 | **DA M12** (rotas e telas por plano), que casa com `04`, seção 2 (o fork B) |
| O porta da anti-IA nos princípios | LIM M-15 ("nenhuma marca por omissão") × IA, nota da mudança 26 ("a frase sem marca de peso alto fica") | **IA:** a frase fica, com a troca acrescentada; o texto da porta é do integrador de `11-anti-ia.md` |
| Os comandos novos | LIM M-19 (`/imersao`, `/telas`, `/prototipo`) × DA (a etapa 4 dentro do `/direcao-de-arte`) | **Nenhum comando novo:** os dez comandos e os números das etapas ficam, para não quebrar o "Estado" dos sites em curso nem as contagens citadas fora desta integração; o `/direcao-de-arte` retoma a sub-etapa pelo "Estado" |
| O item 10 da porta do rascunho | LIM M-19 (a linha 10) × `qualidade/14-ciclo-de-qa.md` ("nove itens") | **A linha 10 entrou** no roteiro e no `/verificar`, dita como acréscimo de 08.11.2026 aos nove itens da qualidade |

---

## 4. As mudanças não aplicadas, e o porquê

| Mudança | Por que não | O que falta |
|---|---|---|
| LIM M-23 em `esteira/00-principios.md`, a linha do LCP, do TBT e do INP como "meta que avisa" | Aplicada e desfeita: `esteira/15-desempenho.md`, de outro integrador, ainda diz "sem meta" (linha 28, conferida em 08.11.2026); mudar só os princípios criaria contradição. O fork B deixou a linha de `03-planos.md` como estava, pelo mesmo motivo | O integrador de `15-desempenho.md` decide; se aplicar, a linha 68 dos princípios e a seção 9 de `03-planos.md` mudam junto |
| DA M58, a falha do `npm run pronto` com o Início de andaime | Código de `base/ferramentas/conferir-pronto.mjs`, fora do escopo | O comentário novo de `base/app/page.tsx` não promete a falha; a conferência no `pronto` fica pendente |
| DA M59 e M60, a escala, o h1 único e o utilitário `grade` na base | Código da base, fora do escopo ("não mude código da base") | Descritos como receita do projeto em `03-da-identidade-ao-codigo.md`, seção 3; a troca na base é pendência |
| DA M75, `base/ferramentas/exportar-direcao.mjs` e os scripts do `package.json` | Código da base | O script está em `03-da-identidade-ao-codigo.md`, seção 0, testado; o site o cria. O `conferir-escala` ficou com outro integrador, em `qualidade/regua/` |
| DA M22, o caderno do exemplo resolvido (`exemplo/direcao/`) | O escopo de `exemplo/` é só o texto que contradiz a regra nova | `exemplo/identidade.md` e `exemplo/README.md` dizem que o exemplo é anterior à reforma; o caderno do exemplo é pendência |
| DA M73 e IMG M27 em `producao/ferramentas/conferir-ambiente.mjs` (o Figma sem bloquear; o exiftool, o avifenc e o cwebp) | Código de outro integrador | O roteiro e o ferramental dizem que o aviso do Figma se registra e não para a sessão |
| LIM M-20 e IA, mudança 47, em `base/ferramentas/fotografar.mjs` (dpr 2, o vídeo, `--reduzido`), e o comentário dele sobre os "painéis de estilo" | Código da base; o comentário fica com quem mudar a ferramenta, para não haver duas edições no mesmo arquivo | Os documentos citam `fotografar --movimento` e as capturas do crítico pela `qualidade/11` |
| `base/ferramentas/README.md` (a linha do `fotografar`, com os "painéis de estilo", e a do `conferir-fotos`) | O integrador da imagem cria o `conferir-fotos.mjs` e a linha dele; uma segunda edição ao mesmo tempo arriscava conflito | A pendência fica com o integrador da imagem |
| O "Rascunho prometido" e o "Briefing completo no grupo" que `producao/ferramentas/novo-site.mjs` grava no `CLAUDE.md` do projeto ("o relógio das 24 horas começa aqui") | Código de outro integrador | `02-ordem-de-producao.md` registra a pendência; o "Estado" corrige a data quando o caderno for aprovado |
| A cópia de `esteira/modelos/licencas-de-imagem.md` para `registros/` pelo `novo-site` | Código de `producao/ferramentas/novo-site.mjs` | Pendência registrada pelo fork B |
| O crédito "Site: Atlas Digital" no rodapé, para a segunda audiência (LIM 6.3, inferência) | Pede o aceite do cliente, mexe no contrato e precisa da conferência contra a norma de cada conselho | A decidir pelos sócios, com Matheus Azevedo Abreu |
| Os campos novos do Bloco 6 no `exemplo/briefing.md` | Conteúdo fictício novo, fora do "só o texto que contradiga"; o leitor não acusa a linha ausente, só a resposta em branco | A atualizar com o caderno do exemplo |
| A versão do formulário de briefing (2.0 → 2.1) | Arquivos fora desta integração citam "2.0" | O fork B registrou; sobe junto com esses arquivos |
| O `fonts.googleapis.com` no formulário de briefing (linha 18) | É código, e o escopo do fork B era só o texto | Pendência: a privacidade pede as fontes locais também nesse arquivo |

---

## 5. Os quadros DEPENDE DOS SÓCIOS

Todos com a forma da folha e a frase "Até a revisão da ata pelos três sócios, vale o texto da ata nos contratos em curso".

| Arquivo e lugar | O tema (a ata v3.0) | Quem escreveu |
|---|---|---|
| `esteira/00-principios.md`, seção 9 ("A hierarquia continua") | A linha "Movimento" de cada plano (IV.2.1) | O integrador |
| `esteira/00-principios.md`, seção 14 | A regra 2 das Diretrizes, o espaço (V.1) | O integrador |
| `esteira/01-processo.md`, etapa 0 | O rascunho de 24 horas (IV.4), com o que fazer num contrato em curso | O integrador |
| `esteira/01-processo.md`, seção 3 | O relógio (IV.4) | O integrador |
| `esteira/04-direcao-de-arte.md`, seção 2 ("O tempo") | O relógio (IV.4) | O integrador |
| `01-roteiro-da-sessao.md`, seção 3 | O relógio (IV.4) | O integrador |
| `00-do-pedido-ao-site.md`, seção 6 | A rolagem com inércia (V) | O integrador |
| `esteira/modelos/claude-do-projeto.md`, depois da tabela "O projeto" | O relógio (IV.4) | O fork A |
| `esteira/modelos/claude-do-projeto.md`, "Só o escopo do plano" | O movimento por plano (IV.2.1) | O fork A |
| `esteira/modelos/claude-do-projeto.md`, as Diretrizes | A regra 2, o espaço (V.1) | O fork A |
| `esteira/02-briefing.md`, seção 1 | O prazo (IV.4) | O fork B |
| `esteira/03-planos.md`, depois da tabela da seção 2 | O movimento por plano (IV.2.1) e o prazo (IV.4) | O fork B |
| `esteira/03-planos.md`, seção 10 | As horas e o preço (IV.2 e IV.3): com as horas novas, o preço por hora de sócio cai para menos da metade | O fork B |
| `esteira/07-composicao.md`, seção 3 | Os tokens de espaço (V.1, regra 2) | O fork B |
| `esteira/10-texto-e-conteudo.md`, seção 11 | O slogan e as 24 horas (IV.4) | O fork B |

**Os itens para a próxima reunião dos sócios** (o resumo): o rascunho de 24 horas (IV.4: as duas opções dos estudos); a linha "Movimento" de cada plano (IV.2.1); a rolagem com inércia (V); a leitura da regra 2 das Diretrizes (V.1); as horas de sócio e o preço (IV.2 e IV.3); o crédito "Site: Atlas Digital" no rodapé (seção 4).

---

## 6. O que se mediu e se conferiu

**A via das telas-chave, testada em 08.11.2026, nesta máquina** (fora do sandbox, numa pasta temporária, com os `node_modules` do projeto ligados e uma cópia do `app/identidade.css`, do `app/globals.css` e das fontes da base):
- carregado direto no navegador, o `app/identidade.css` perde a escala: o `@theme` só existe compilado. Por isso o `direcao/caderno.css` importa o `app/globals.css` e passa pelo `@tailwindcss/postcss` 4.3.3 da base antes do Chrome (`03-da-identidade-ao-codigo.md`, seção 0);
- compilado assim, o `h1` com a classe da escala deu 92 px a 1440 px (o valor do token de fábrica), a cor por função saiu do token (`oklch(0.46 0.15 352)`) e a fonte do site carregou pelo `@font-face` do caderno;
- o script na forma ESM documentada gravou os PNG a 2880 × 1800 e o PDF de 2 páginas de 1080 × 675 pt (1440 × 900 px a 96 ppp).
- **Não testados:** o caderno de um site inteiro; os apelidos dos nomes antigos da escala; o utilitário `grade` no Tailwind 4.3.3; a conferência de fidelidade das âncoras. Estão marcados [NV] em `03-da-identidade-ao-codigo.md`.

**Os vínculos internos.** Um script conferiu os caminhos entre crases dos arquivos do integrador: todos apontam para arquivos que existem, para os nomes dos outros integradores (`esteira/22-repertorio.md`, `base/ferramentas/conferir-fotos.mjs`, `qualidade/regua/conferir-imagem.mjs`, `conferir-cor.mjs`, `conferir-escala.mjs`, `esteira/13-tecnologia-e-estrutura.md`, seção 10.0, `qualidade/11-design-e-anti-ia.md`) ou para arquivos do site (`direcao/`, `material/`, `ferramentas/exportar-direcao.mjs`). As seções citadas nos arquivos dos outros integradores foram conferidas no disco em 08.11.2026: `08-imagem-e-fotografia.md`, seções 2.1, 2.2, 2.3, 5.1, 6.1, 6.2 e 8.1; `09-movimento.md`, seções 0, 4, 7 e 15; `12-inspiracao-e-referencias.md`, seções 3.6, 6.1 e 6.2; `06-cor-forma-e-superficie.md`, seções 2.1 e 9.1; `19-o-padrao-atlas.md`, seções 8.1 a 8.8; `13-tecnologia-e-estrutura.md`, seções 9.1 e 10.0. Os forks A e B fizeram a mesma conferência nos arquivos deles.

**O que não se fez:** nenhum commit; nenhuma leitura de `material/painel-do-prototipo.txt` nem de `.env.local`; nada no Canva; nenhuma linha de código da base nem de arquivo fora da lista desta integração.

---

## 7. As pendências, por dono

| Dono | A pendência |
|---|---|
| O integrador de `15-desempenho.md` | Decidir a LIM M-23 (as Core Web Vitals como meta que avisa) e, se entrar, avisar para a linha 68 dos princípios e a seção 9 de `03-planos.md` |
| O integrador de `qualidade/14-ciclo-de-qa.md` | A porta do rascunho com o item 10, a nota do júri |
| O integrador de `qualidade/15-revisao-do-impeccable.md` | Os comandos novos do Impeccable 4.8.0, que o ferramental cita |
| O integrador da lista aprovada (`esteira/13`, seção 10.0) | O `sharp`, que `claude/novo-site.md` cita pela lista |
| O código de `producao/ferramentas/` | `conferir-ambiente.mjs` (o Figma sem bloquear; os programas da imagem); `novo-site.mjs` (o rascunho prometido pela regra nova; a cópia do modelo de licenças) |
| O código da base | Os oito papéis no `app/identidade.css` e nas páginas; o h1 único e a `grade` no `app/globals.css`; `ferramentas/exportar-direcao.mjs` e os scripts; a falha do `pronto` com o Início de andaime; o `fotografar` a dpr 2, com o vídeo, e o comentário dele |
| O exemplo resolvido | O caderno do exemplo (`exemplo/direcao/`), o `identidade.md` pelo modelo novo e os campos do Bloco 6 no briefing fictício |
| Matheus Azevedo Abreu | A privacidade do teste com o público (um serviço de terceiro só com a autorização do cliente) e a autorização de imagem para ele; as licenças da Fontshare e das fontes de kit do Canva; o crédito do Atlas no rodapé |
| Os três sócios | Os itens da seção 5 |
| O condutor | Testar o Penpot auto-hospedado (e o MCP dele) antes de pô-lo no conjunto da produção; decidir quem convida as cinco pessoas do teste com o público |
