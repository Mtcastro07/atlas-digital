---
tipo: estudo
estado: historico
atualizado: 2026-11-09
descricao: "A reforma do kit mandada pelo condutor, Matheus Castro Oliveira de Luna Garcia, em 08.11.2026, depois de o site de Andreia Meireles sair \"liso, enxuto, sem atrativo\" (`2026-11-08-por-que-o-site-saiu-simples.md`)."
---

# A integração 3: a avaliação (o anti-IA, os críticos, as referências e a régua) · 08.11.2026

**O pedido.** A reforma do kit mandada pelo condutor, Matheus Castro Oliveira de Luna Garcia, em 08.11.2026, depois de o site de Andreia Meireles sair "liso, enxuto, sem atrativo" (`2026-11-08-por-que-o-site-saiu-simples.md`). Esta integração aplicou, nos arquivos da avaliação, as mudanças dos sete estudos de 08.11.2026, pelas diretrizes do condutor, que mandam sobre qualquer regra antiga do kit: a esteira criativa, e não limitante; o catálogo anti-IA que troca em vez de tirar ("Não se pode apenas retirar, mas melhorar"); os críticos o mais justos possível; as referências premiadas e o repertório como fonte da direção, a Apple fora, o júri do Awwwards como régua; o "menos é mais" bem-feito; a direção de arte como etapa primordial; a lei e a privacidade intactas.

**Os arquivos desta integração** (só estes foram tocados):
- `esteira/11-anti-ia.md`, `12-inspiracao-e-referencias.md`, `19-o-padrao-atlas.md`, `20-repeticao-dentro-do-site.md`, `99-rastreabilidade.md`, `README.md`;
- `qualidade/02-regua.md`, `11-design-e-anti-ia.md`, `14-ciclo-de-qa.md`, `15-revisao-do-impeccable.md`, `README.md`, `modelos/relatorio-de-qa.md`, `modelos/checklist-de-publicacao.md`;
- `qualidade/regua/README.md` e as ferramentas novas `conferir-imagem.mjs`, `conferir-cor.mjs` e `conferir-escala.mjs`;
- `referencias/README.md`.

**Nenhum commit.** O Impeccable não foi instalado; o Canva não foi tocado; `material/painel-do-prototipo.txt` e `.env.local` não foram lidos. O site servido na porta 3100 foi só lido pelas três ferramentas.

**As marcas.** As do kit (`esteira/README.md`, seção 3): o fato verificado nos estudos na fonte (as páginas do Awwwards, as capturas, as medidas) entrou como **[V]**; o que veio da leitura do kit de 09.10.2026 (as siglas K·nove), **[FU]**; a inferência que sustenta uma regra, **[NV]**.

---

## 1. As mudanças aplicadas

As siglas dos estudos: **AC** `2026-11-08-anti-ia-e-criticos.md` (as mudanças 1 a 47); **RM** `2026-11-08-referencias-e-menos-e-mais.md` (M1 a M33); **CH** `2026-11-08-cor-e-harmonia.md` (C-01 a C-39); **IQ** `2026-11-08-imagem-e-qualidade.md` (M1 a M33); **DT** `2026-11-08-direcao-de-arte-e-tipografia.md` (M01 a M75); **LC** `2026-11-08-limitadores-e-conducao.md` (M-01 a M-23); **RI** `2026-11-08-repertorio-icones-e-ilustracoes.md` (as mudanças 1 a 21).

### 1.1 · `esteira/11-anti-ia.md`

| Seção | Antes | Depois | Item |
|---|---|---|---|
| Cabeçalho, "Para que serve" | "a disciplina para não produzi-la" | Mais: "trocá-la por um recurso que enriquece o site, nunca só retirá-la" | AC 1 |
| Cabeçalho, "Quando usar" e "Depende de" | A avaliação do plano de design | A avaliação da direção desenhada; dependências novas: `12`, `22-repertorio.md`, os três críticos | DT M61; RI |
| Cabeçalho, "Atualizado em" | 18.10.2026 | 08.11.2026: a função nova do catálogo, com a fala do condutor e os estudos | AC; LC M-15 |
| 1.4, a fonte da skill | O histórico no repositório `claude-code` | O endereço novo (`claude-plugins-official`, desde 26.10.2026) e a outra metade da fonte ("Open with the most characteristic thing") | AC 2 |
| 2, princípio 1 | "Só a segunda se corrige" | "Só a segunda se troca", nunca a retirada pura | AC 3 |
| 2, princípio 2 | "tirar o acessório que não sai da matéria" | Conferir cada acessório: trocar; a retirada só com a prova; a metade "Open with" | AC 4 |
| 2, princípio 9 (novo) | — | **Trocar, não só tirar** (DECIDIDO em 08.11.2026), com o objetivo no site de Andreia | AC 5 |
| 3, a tabela das duas avaliações | O plano em ASCII; a porta "nenhuma marca de peso alto"; o [E] "sobre o sistema do nicho ajustado" | A direção desenhada a densidade 2; a porta "nenhuma marca de peso alto sem a troca" e "nenhuma camada do acabamento faltando"; o [E] com a direção própria | DT M61; LC M-15 e M-17; AC 26 (nota) |
| Passo 1, as capturas | 390 e 1440 px, a 1× | Densidade 2 e 3, PNG, por cena, os recortes 1:1 (por `conferir-imagem --recortes`), a tira de quadros; o protocolo em `qualidade/11`, seção 11.3 | AC 6; IQ M29 |
| Passo 2, o Impeccable | "59 padrões", `impeccable@4.1.0` | 62 padrões na 4.8.0, a versão do kit desde 08.11.2026, com o pacote conferido; o Impeccable como instrumento, e não a nota | AC 7 |
| Passo 4, a unicidade | Três premiadas "para calibrar o ofício" | As referências-alvo do quadro do projeto | RM M21 |
| Passo 6, inteiro | "O veredito e o registro", a coluna "Recomendação" livre ("ou nenhum") | **A ficha da troca** (o diagnóstico com a função, duas ou três substituições, a escolhida pelos quatro filtros), **a proibição de retirar sem substituir** com a prova em quatro passos, o formulário da ficha e a tabela do veredito nova; os pesos e as exceções ficam | AC 8; estudo AC, seções 2.4, 4.1 a 4.3 |
| Passo 7 | "nos lugares corrigidos" | Os lugares trocados, e a comparação às cegas de cada troca e de cada retirada | AC 9 |
| 5, abertura | — | **"Como se usa este catálogo"**: a marca é um sinal que se diagnostica e se troca, e não um veto | LC M-15; AC seção 2.2 |
| 5.1, T2, T5, T7, T8 | A marca no recurso | A marca na omissão: o selo de fato (Heva), a itálica escolhida (Heva), a razão baixa com imagem dominante (Floema, IH), o título sobre a imagem (QP) | AC 10 a 13 |
| 5.2, C9 e C12 | "lavagens de degradê" citada na C9 | A citação passa à C12 (o kit de cartões de SaaS) | CH C-22 |
| 5.2, C14 | — | A caixa fria translúcida sobre a pele acinzenta o rosto; sobre a pessoa, só opaca | CH C-23 |
| 5.2, C15 | A névoa descrita em px | A névoa medida (40%, 60 px, L e croma); o degradê com parada de croma é a emenda recomendada; `conferir-cor` avisa | CH C-24 |
| 5.2, as exceções | "C2, C3, só pelo briefing" | C1, C2, C3 e C7 pela origem material escrita (LN, Ballena); **a cor do logotipo do cliente nunca conta como marca** | AC 14; CH C-25 |
| 5.5, M8 | "Rolagem com inércia; sequestro da rolagem", "Vedada pela ata" | Só o sequestro da rolagem; a inércia e a cena presa nas condições de `09-movimento.md`, seções 15.2 e 15.3; **o quadro "DEPENDE DOS SÓCIOS"** | AC 15; LC M-05 (o texto escolhido, seção 2) |
| 5.7, I1 e as exceções | "Banco de imagens, ilustração genérica" | A foto de banco crua e a figura como veio; as exceções do repertório de banco e da ilustração de biblioteca transformada, apontadas para `08`, seções 2.2 e 2.3, e `22-repertorio.md`, seções 5 e 6 | IQ M14; RI 5; integração 4, seção 4, item 3 |
| 5.8, D4 | "num traço e num peso", sem lugar | Acertados ao texto ao lado, um conjunto por site, registrados; onde se faz: `19`, seção 6.1, `22-repertorio.md`, seção 2, `03-da-identidade-ao-codigo.md`, seção 6.1 | RI 4 |
| 5.10, P7, o objetivo e o "Como conferir" | "Mais pobre que a vitrine" do Atlas | Abaixo das referências-alvo, do piso do Atlas ou da média 6,5 do painel; a seção 5.11 e o painel medem a riqueza | AC 16 e 17; RM M21 |
| 5.11 (nova) | — | **O catálogo de substituições das 102 marcas**, de 5.11.1 a 5.11.10: as siglas dos premiados com as notas, a função, as saídas, o exemplo e o que não pode virar, por família; ajustes: as marcas do kit, as remissões relativas, as substituições de cor do estudo de cor (C1, C7, C14, C15 com a parada de croma), as de repertório (K5, I1, I3 com o `22`) e a P6 pela quantidade de cenas | AC 18; CH; RI; LC M-04 |
| 6 | — | "O que a marca do cliente já tem" (o logotipo, as cores, a letra) e "a escolha da direção com a origem material"; a pergunta 5 só entre os sites do Atlas; as premiadas são fonte | CH C-25; RM M21 |
| 8, a disciplina | O mundo físico "antes de qualquer referência de site"; "Plano antes do código" em ASCII; "Um gesto do Spell UI só, um por site"; "tirar um acessório" | O mundo físico e o quadro juntos; a direção desenhada; o gesto onde é o momento, sem cota; conferir cada acessório e perguntar o que falta | RM M3 e M12; DT M61; LC M-08; AC 19 |
| 9, a manutenção | — | Rever as âncoras do júri e as siglas; marca nova só com a linha dela no catálogo de substituições | AC seção 7 |
| 10, a lista de conferência | As capturas a 1×; a vitrine do Atlas; a tabela de veredito | A densidade 2 e 3; as referências-alvo e o piso; a ficha da troca, nenhuma retirada sem prova, a nota do painel | AC 20; RM M21 |
| Fontes | — | Dow, Tohidi, Pollitt, Zheng; os premiados do catálogo; o estudo | AC |

### 1.2 · `esteira/12-inspiracao-e-referencias.md`

| Seção | Antes | Depois | Item |
|---|---|---|---|
| Cabeçalho | A direção "vem do assunto, não daqui"; ler depois das referências do mundo físico | As referências como fonte da direção; ler no briefing, na direção e em cada rodada; dependências: `22-repertorio.md`, `qualidade/11`; "REVISTO em 08.11.2026, pelo condutor" | RM M4; DT M62 |
| 1, a regra | "calibram o ofício [...] nunca a direção" | **Fonte da direção**, com o quadro de referências (três a cinco premiadas com as notas, seis a doze de detalhe), o princípio e não a página, a expressão nunca; **a Apple não é modelo** | RM M1; DT M62; LC M-22 (o texto escolhido, seção 2) |
| 1, o objetivo | "Copiar fixa" como motivo da proibição | O site compete com os melhores; o risco de fixação se trata pelo método; o painel de referências não decide sozinho | RM M2 |
| 1, o "Como conferir" | O mundo físico antes do site | O quadro no `identidade.md`, de pelo menos três fontes | RM M3; DT M63 |
| 2, a tabela | O Awwwards como "teto"; as galerias "só para calibrar o ofício" | O Awwwards como fonte principal e gabarito; **o repertório de inspiração numa linha só, que aponta para `22-repertorio.md`, seção 9**, sem repetir a tabela dele; o catálogo dá a mecânica, e a direção vem do quadro | RM M5; DT M64; integração 4 (o pedido do coordenador) |
| 2, "A pergunta que vale mais" | "a segunda pergunta vale mais" | "As duas perguntas valem" | RM M6 |
| 3.3, 3.4, 3.5 | "só `transform` e `opacity`"; "um acento, em até 10%" | O compositor por padrão; as cores com papel e área no mapa de valor, `conferir-cor`; a escala fixa, `conferir-escala`; a 3.5 como título | LC M-06; CH; DT |
| 3.6 (nova) | — | **O "menos é mais" que o júri premia:** a redução com elevação, os seis princípios, os números dos premiados | RM M7 |
| 3.7 (nova) | — | **O júri como gabarito:** os pesos, as faixas (Menção Honrosa, os Sites do Dia de saúde, a mediana e o décimo superior do ano, o Site do Mês, o Site do Ano), **a calibração (~7,1 a ~7,7 no nicho; 8 em tudo é Site do Ano)**, o alvo e o piso, a meta do rascunho de 7,5 | RM M7; AC seção 5.2; integração 1 (a meta) |
| 4, lição 3 | "comum entre os premiados e vedada no Atlas" | 15 dos 25 medidos; opção da direção (`09-movimento.md`, seção 15.3); **o quadro "DEPENDE DOS SÓCIOS"** | RM M9 |
| 4, lição 4 | "O premiado calibra o acabamento" | "dá a direção e calibra o acabamento" | RM |
| 5.1 e 5.3 | A nutrição sem os premiados de saúde; a inércia "Vedada no Atlas" | O Heva, o Maxima e o Q Psychology; a inércia como opção | RM M30 (a parte que cabe aqui); RM M9 |
| 6, os passos 1 e 7 | As capturas sem densidade | A densidade 2; as capturas em `material/referencias/` | RM M8 |
| 6.1 e 6.2 (novas) | — | **O quadro de referências** (os dois níveis, de onde, a ficha, o conceito dos dois lados, quando) e **da referência à decisão própria** (abstrair, trocar a matéria, combinar, medir a distância; a Lei 9.610/1998, arts. 7º, 8º, 29 e 46) | RM M8 |
| 7 | A inércia na lista do que "nunca se copia" | Só o que a lei, a norma e a acessibilidade proíbem; o princípio dos premiados se aproveita; o objetivo com a lei | RM M9 e M10 |
| 8, as lacunas | A inércia "vedada pela ata" | As decisões de técnica revistas; a ata vai aos sócios | LC M-04 e M-05 |
| 9, item 1 | Rever no Awwwards e no CSSDA | Com as notas, o repertório e as faixas do ano | RM M11 |
| 10, a lista | O mundo físico antes; a inércia vedada | O quadro com a ficha; a lei, a norma e a acessibilidade; nenhuma Apple; o "menos é mais" | RM M12 |
| Fontes | — | As plataformas (pelo `22`), as marcações do Awwwards, a Lei 9.610, o estudo | RM |

### 1.3 · `esteira/19-o-padrao-atlas.md`

| Seção | Antes | Depois | Item |
|---|---|---|---|
| Cabeçalho | — | "Atualizado em 08.11.2026"; "Leia com" ganha `11` (5.11, passo 6), `12` (3.6, 3.7, 6) e `qualidade/11`, seção 11 | AC; RM |
| 1, a regra e o objetivo | As referências do Atlas como o nível; "A referência ensina o nível, nunca a forma" | **O alvo é o quadro de referências premiadas; o Atlas é o piso**; o site do Atlas ensina o método, os premiados dão a direção; "REVISTO em 08.11.2026" | RM M18 e M19 |
| 4, item 6 | "no máximo 16 telas" | Ponto de partida; a régua avisa | LC M-17 |
| 4, "Como fazer" | O esboço em ASCII | A tela-chave desenhada (`04-direcao-de-arte.md`) | DT M65 |
| 4.2, a decisão | O nível Apple só no site do Atlas (03.11.2026) | **DECIDIDO em 08.11.2026: a Apple não é modelo em lugar nenhum do kit**, "REVISTO em 08.11.2026, pelo condutor"; a Apple só como fonte técnica | RM M17 |
| 4.2, a referência | "Eles calibram o ofício, nunca a direção" | Fonte da direção, ao lado do negócio; a expressão nunca se copia | RM M17 (o texto escolhido; DT M66 e LC M-22 diziam o mesmo, mais curto) |
| 4.2, regras 2, 3 e 4 | O título de 80 a 100 px; "uma ou duas famílias"; "o ritmo pela inversão do tema" | De 80 px para cima na escala da direção (`05-tipografia.md`, seção 6.0); duas famílias por padrão, a terceira com motivo; **o ritmo pelo valor, desenhado** | AC (a rubrica); LC M-17; CH C-12 |
| 4.2, "O que não se copia" | A inércia e a seção presa "continuam vedadas" | O sequestro vedado; a inércia e a cena presa pela seção 15 de `09`; **o quadro "DEPENDE DOS SÓCIOS"** | LC M-05 (o texto escolhido); RM M24 |
| 4.2, "Como conferir" | O crítico de fora | O painel de direção de arte, com as notas contra as âncoras e as referências-alvo, o que falta e o que acrescentar | AC 29; RM M23 (os dois juntos) |
| 4.2, o rosto | — | Nem grão, nem véu, nem ampliação por IA nem restauração de rosto (`08`, seção 8.1) | IQ M31 |
| 5, o título e a regra | "três estratégias de valor", "uma, levada até o fim" | **O mapa de valor**, desenhado antes; as três estratégias como exemplos, e não cardápio; "REVISTO em 08.11.2026" | CH C-13 |
| 5, as regras da cor | Só o salto mínimo de L; o degradê sem direção como C9 | O salto duplo (ΔL 0,35 e Δh 45°), com a medida do Início de Andreia; a lavagem como C12 | CH C-14 e C-15 |
| 5.1, itens 1, 3 e 7 | "Duas ou três cores-mestras e um acento"; o valor a cada duas ou três cenas; o `in oklch` que evita a zona cinza | Poucas cores com papel e área, os pares do Awwwards de 08.11.2026, a contagem por `conferir-cor`; o mapa de valor decide; o espaço de cor e a parada de croma | CH C-16 a C-18 |
| 5, "Como conferir" | `medir-cor` | `conferir-cor` (a seção 14 da régua), e o `medir-cor` para a leitura | CH C-19 |
| 6.1, itens 7, 9 e 10 | "A preferência da casa por cantos arredondados"; os ícones só com a Apple; "só `transform` e `opacity`" | A forma da direção de arte (o arredondado é do site do Atlas); o peso pelo `weight` e pelo `strokeWidth`, um componente só, o `22`; o compositor por padrão | LC M-17; RI 7; LC M-06 |
| 7 | "As referências se estudam pela técnica" | "Os sites do Atlas se estudam pela técnica"; as premiadas, pelo método da `12` | RM M18 |
| 8.4 | O mínimo de três rodadas; as capturas a 1×; a vitrine do Atlas; "as dez maiores distâncias" | O mínimo de três, e mais enquanto a distância pedir; o protocolo novo; as referências-alvo e o piso; **as distâncias com a proposta, o que acrescentar e o que fica**; o registro com a nota e a faixa | AC 30 e 31; RM M19; LC M-20 (a parte aceita, seção 2) |
| 8.5 | Um crítico só, "duro", **"Não elogie"**, o pedido para copiar | **Os três críticos de fora**, sem histórico; a referência fixa (o caderno da direção aprovado, o `identidade.md`, a lista "Decidido"); as sete perguntas (a cor e o "mínimo ou vazio" incluídos); nenhum apontamento sem proposta; as propostas de direção ao condutor; o custo e o mínimo. **Sai o "Não elogie"**; os textos prontos vão a `qualidade/11`, seção 11.6 | AC 32; RM M23; DT M67; CH C-20; integração 1 (o caderno) |
| 8.6 | A vitrine do Atlas; "um sócio de desenvolvimento" julga | As referências-alvo e o piso; o veredito com as notas; o condutor julga, depois do painel | RM M19; AC 33 |
| 9 | A técnica por plano (a cena ligada à rolagem e o WebGL só no Completo) | **O plano decide a quantidade, nunca a técnica**: as cenas coreografadas (até duas, até quatro, sem limite), a peça-assinatura sob medida, a galeria, o estado ao vivo, as funcionalidades, as páginas, a fotografia; **o quadro "DEPENDE DOS SÓCIOS"** (ata IV.2.1) | LC M-04 |
| 10 | — | Quatro vícios novos do site de Andreia Meireles (a retirada sem substituição, o crítico sem âncora, as capturas a 1×, a inversão a intervalo fixo) | AC; CH |
| 11 | A estratégia de cor; três rodadas com o crítico | O mapa de valor medido; as referências-alvo; sem Apple; três rodadas com os três críticos; a densidade 2 e a régua da imagem; a quantidade, nunca a técnica | CH C-21; AC 34 |
| Fontes | — | Os estudos; Yuan; Luther | AC |

### 1.4 · `esteira/20-repeticao-dentro-do-site.md`

| Seção | Antes | Depois | Item |
|---|---|---|---|
| Cabeçalho | — | "Atualizado em 08.11.2026" | AC 35 e 36; LC M-08 |
| 1 e 2.1, item 1 | "um gesto de marca, uma ou duas vezes por página" | Onde é o momento, nunca em série; a cota saiu ("REVISTO em 08.11.2026") | LC M-08 (a consistência com `09`, seção 6.1) |
| 3, item 1 | "fica no lugar dele, ou o registro diz por que é sistema" | Fica no lugar dele, e as outras ocorrências recebem o momento de cada cena, nunca o vazio; a ficha da troca | AC 35 |
| 3, "Como conferir" | O crítico de fora recebe a contagem | Os críticos de IA e de direção de arte, com a ficha da troca de cada série | AC 36 |
| 6, a lista | O gesto uma ou duas vezes; o crítico de fora | Sem cota; o momento no lugar; os dois críticos com a ficha | AC; LC |

### 1.5 · `esteira/99-rastreabilidade.md` e `esteira/README.md`

| Arquivo, seção | Antes | Depois | Item |
|---|---|---|---|
| 99, seção 3, linha 26 (a regra 60-30-10) | "Conferência de área nos sites de marca" | A proporção por papel, medida por `conferir-cor` | CH C-39 |
| 99, seção 17 (nova) | — | **O registro da reforma inteira de 08.11.2026** (pedido do coordenador, depois de as integrações 1, 2 e 4 terminarem): a origem; os estudos; **as quatro integrações**, com a frente, os arquivos e o registro de cada uma (`2026-11-08-integracao-1-processo.md`, `-2-cor-imagem-movimento.md`, `-3-avaliacao.md`, `-4-repertorio.md`); **o arquivo novo `22-repertorio.md`**; a seção 17.1, o que esta integração mudou, com as decisões revistas; a seção 17.2, **todos os quadros "DEPENDE DOS SÓCIOS" das quatro integrações** (19 linhas: os 15 quadros da integração 1, agrupados em 11 linhas por arquivo, 4 da 2 e 4 da 3; a 4 não escreveu quadro), com os itens para a próxima reunião dos sócios; e o que se conferiu | RM M32 (ampliado à reforma inteira) |
| README, cabeçalho | — | "Atualizado em 08.11.2026", com as diretrizes; os estudos no kit em volta | RM M29 |
| README, seção 1, a ordem de leitura | A `12` depois da direção, junto da `11` | A `12` e o **`22-repertorio.md`** antes da direção; a `11` como a troca | RM M29; integração 4, seção 4, item 6 |
| README, seção 2, o mapa | Sem o `22`; a `19` com o nível Apple; sem `../estudos/` | **A linha do `22-repertorio.md`**, depois da `21`; a `11` e a `12` descritas de novo; a `19` sem Apple; **a linha de `../estudos/`**, com os registros das integrações | RM M29; integração 4; o pedido do coordenador |
| README, seção 4, o glossário | — | A ficha da troca, o quadro de referências, o painel de direção de arte; a régua com as réguas à parte | AC; RM |
| README, seção 5 | As listas que envelhecem | Mais o catálogo de substituições, as faixas do júri, as âncoras, o repertório | AC; RM |

### 1.6 · `qualidade/11-design-e-anti-ia.md`

| Seção | Antes | Depois | Item |
|---|---|---|---|
| Cabeçalho | — | Os três críticos, a régua do júri, o protocolo e a ficha; "Revisto em 08.11.2026" | AC 28 |
| 2, a tabela | "O crítico de fora" único, que lista as distâncias | **Os três críticos**, cada apontamento com a proposta; a síntese e a troca | AC 21 |
| 3, passos 1, 2b, 4, 4b, 6 e 7 | A 1×; "fica no lugar dele"; três referências do nicho; a vitrine do Atlas; a tabela com "recomendação" | O protocolo da 11.3; o momento no lugar do vazio; as referências-alvo; a vitrine com o piso, a nota do painel e a P7 a 6,5; **a troca e o veredito**; a comparação às cegas | AC 22 e 23; RM M22; AC 35 |
| 3, o protocolo de 07.10.2026 | A 1× e em JPEG 70 | Fica como registro; desde 08.11.2026, o da seção 11.3 | AC 24 |
| 3, a classe e a porta | "Só esta se corrige"; a marca alta "reclassificada como assinatura" | **"Só esta se troca"**; a marca alta até ser trocada, com a prova; **a média do painel abaixo de 6,5 reprova; a retirada sem prova não conta** | AC 25 e 26 |
| 5, os 22 itens: 1, 4, 5, 9, 10, 11, 13 e 15 | Cotas e vetos antigos (três tamanhos; "até duas famílias"; "um acento em até 10%"; "nem banco, nem IA"; "entradas até 600 ms"; "só `transform` e `opacity`"; "nada ligado à rolagem") | O ponto de partida; a escala por `conferir-escala`; a terceira família com motivo; o mapa de valor por `conferir-cor`; a régua da imagem por `conferir-imagem`; a coreografia do roteiro; o compositor por padrão; a seção 15 de `09` | CH C-34; LC M-03, M-06, M-07, M-17; IQ M13 e M14; DT |
| 7, o registro | A "decisão" livre | As colunas da ficha (a função, as substituições, a escolhida, a prova); "trocar" e "tirar" com a regra | AC 8 |
| 8 | "'Não gostei' não é achado" | Mais: nenhum achado sem duas ou três propostas; o que está no nível e fica | AC 27 |
| 11 (nova) | — | **Os três críticos e a régua do júri:** 11.1 o que tornava a avaliação injusta; 11.2 a rubrica ancorada, as âncoras reais, **a calibração (~7,1 a ~7,7; 8 em tudo é Site do Ano)**, o alvo, o piso e a meta de 7,5; 11.3 **o protocolo das capturas** (PNG a densidade 2 e 3, por cena, **os recortes 1:1 dentro do limite do modelo**, a tira de quadros, o vídeo, os estados, as referências na mesma régua, o trecho de código; a privacidade e as licenças); 11.4 **o painel às cegas e calibrado**, com a média e a faixa; 11.5 **a direção aprovada e a lista "Decidido" como referência fixa** (o caderno da direção aprovado pelos doze critérios); 11.6 **os textos prontos** (o crítico de IA, o de qualidade, o painel, a comparação às cegas, a rodada e a síntese), com "o que manter, o que acrescentar e o que tirar" e **sem o "Não elogie"**; 11.7 os riscos | AC 28 (o texto das seções 5.1 a 5.6 do estudo); IQ M29; RM M23; CH C-20; LC M-20; integração 1 |

### 1.7 · `qualidade/02-regua.md`, `qualidade/regua/README.md` e as ferramentas

| Arquivo, seção | Antes | Depois | Item |
|---|---|---|---|
| 02, "Estado" | A régua dos quadros à parte | As três réguas de 08.11.2026 | IQ M28; CH C-35; DT M74 |
| 02, seção 9, passo 1 | — | As três réguas rodam do kit (`node producao/qualidade/regua/...`) até o `portar-regua` as copiar | Integração (o `portar-regua` não é desta lista) |
| 02, seção 11 | "Julgar gosto, direção de arte" fora; a escala "candidata" | A nota do júri e a ficha em `11`, seção 11; **a escala entrou como porta** | AC 37; DT M74 |
| 02, seção 13 (nova) | A única falha de imagem era o `alt` | **A régua da imagem** (`conferir-imagem.mjs`): a conta, os perfis, as classes, os recortes 1:1, a conferência de 08.11.2026 | IQ M28 (o nome da ferramenta é o do pedido, e não o `ampliacao.mjs` do estudo) |
| 02, seção 14 (nova) | Nenhuma verificação de cor além do contraste | **A conferência da cor** (`conferir-cor.mjs`): as medidas, os avisos, só aviso até a calibração | CH C-35 e C-36 (a ferramenta nesta pasta, e não em `base/ferramentas/`) |
| 02, seção 15 (nova) | — | **A conferência da escala** (`conferir-escala.mjs`): as falhas e os avisos | DT M74 e M75 (idem) |
| `regua/README.md` | — | As três ferramentas na tabela e a nota de 08.11.2026 | IQ; CH; DT |
| `regua/conferir-imagem.mjs` (nova) | — | O esboço da seção 5.4 de IQ, com: o `currentSrc` numa imagem nova; o diagnóstico do `sizes`; o aviso da `<img>` que não carregou; a imagem de fundo como aviso; **os recortes 1:1 com `--recortes`**, dentro do limite do modelo; `--perfil`; o autoteste de dez casos | IQ seção 5.4; AC seção 5.3 |
| `regua/conferir-cor.mjs` (nova) | — | O código da seção 6.2 de CH, com: a análise numa função; o relatório em `.regua/cor.json`; o autoteste de 14 casos | CH seção 6.2 |
| `regua/conferir-escala.mjs` (nova) | — | O esboço da seção 4.9 de DT, com três dos quatro pendentes: o `data-papel="display"` (uma vez por página), a entrelinha contra o token (aviso) e o texto `aria-hidden` contado; fora o texto de SVG e o só para leitor de tela; o autoteste de 22 casos | DT seção 4.9 |

### 1.8 · `qualidade/14-ciclo-de-qa.md`, `15-revisao-do-impeccable.md`, `README.md` e os modelos

| Arquivo, seção | Antes | Depois | Item |
|---|---|---|---|
| 14, cabeçalho e seção 2, item 4 | — | "Atualizado em 08.11.2026"; a ficha da troca na autoconferência | AC |
| 14, seção 3, itens 1 e 2 | A régua, os quadros e as passivas; a avaliação a 1440 e 390 px, a vitrine do Atlas | Mais as réguas da imagem e da escala (falha) e da cor (aviso); o protocolo das capturas, a ficha da troca, nenhuma retirada sem prova, as referências-alvo | AC; IQ; CH; DT |
| 14, seção 3, item 10 | O Impeccable | Mais: a nota de Nielsen como insumo da usabilidade | AC 41 |
| 14, seção 3, item 11 (novo) | — | **A nota do júri pelo painel**: a meta de 7,5, nenhum critério abaixo de 7; o piso de 6,5 | Integração 1 (o roteiro); AC; RM |
| 14, seções 10 e 11 | — | A nota do painel e as réguas novas no aceite; a assinatura do relatório | AC |
| 15, cabeçalho | — | "Revisto em 08.11.2026" | AC 38 a 45 |
| 15, seção 1 | 4.1.0; a habilidade 4.5.2 | **4.8.0**, motor 0.1.18, as somas SHA-256; a instalação sempre pelo pacote conferido | AC 38, 39 e 40 |
| 15, seção 1.1 (nova) | — | **A atualização para a 4.8.0:** por que, **o comando do estudo (não rodado)**, a conferência do motor, a cópia manual, o que fica (os ganchos, os 7 dias, a telemetria, nada do cliente no `new-work`) | AC seção 6.5; integração 1 (o pedido do coordenador) |
| 15, seção 1.2 (nova) | — | **A avaliação rigorosa:** o que o Impeccable cobre e o que não cobre, critério a critério do júri, e o veredito | AC seções 6.3 e 6.4 |
| 15, seção 1.3 (nova) | — | **O uso ao lado dos críticos:** o `critique` e o `audit` no crítico de qualidade; o detector depois dos críticos; `bolder`, `delight` e `overdrive` na troca; `generate` e `live` nas variantes; `new-work` na direção de arte | AC seção 6.5 |
| 15, seção 2, a tabela | `bolder` e afins "só quando apontados"; `live` e `generate` "oferecidos ao aprovador"; sem `new-work` | Na troca e no "o que acrescentar"; na troca de marca alta; **`new-work` na direção de arte**, sem dado do cliente | AC 41 a 44 |
| 15, seções 6 e 7 | — | Os três críticos ao lado das avaliações A e B; a calibração de 08.11.2026 | AC 45 |
| `qualidade/README.md` | — | O cabeçalho, a tabela de ligação, a ordem de leitura, as camadas, os papéis (os três críticos) e o mapa | AC; IQ; CH; DT |
| `modelos/relatorio-de-qa.md` | — | As três réguas na seção 1; as fichas da troca e a tabela da nota do painel na seção 8 | AC |
| `modelos/checklist-de-publicacao.md` | "Avaliação anti-IA sem marca de peso alto" | Com a ficha e sem retirada sem prova; a nota do painel e as réguas da imagem e da escala | AC |

### 1.9 · `referencias/README.md`

| Antes | Depois | Item |
|---|---|---|
| A identidade "sai do briefing e da direção de arte do ramo"; o site do Atlas como "a referência de nível de todo site"; o canto reto "só com motivo"; a marca "não leve" | A identidade sai do negócio e do quadro de referências premiadas; os exemplos ensinam o método e são o piso, e não o alvo; a marca achada se troca; a forma é a da direção de arte | RM M18 e M19; AC; LC M-17 |

---

## 2. As escolhas entre textos divergentes

| A regra | Os textos | A escolha e o porquê |
|---|---|---|
| A M8 (a rolagem com inércia) | AC 15 (com a lista de premiados que usam a Lenis) e LC M-05 (com o sequestro descrito e as condições da `09`, seção 15.3) | A união: a definição do sequestro de LC (mais completa) e a prova dos premiados de AC; a referência à seção 15.3 de `09`, que o integrador 1 escreveu |
| A porta do resultado (`11-anti-ia.md`, seção 3) | AC 26 ("sem marca de peso alto" continua certa) e LC M-15 ("nenhuma marca por omissão" e "nenhuma camada faltando") | A união: "nenhuma marca de peso alto sem a troca", as cinco perguntas e "nenhuma camada do acabamento faltando" |
| A seção 1 da `12` | RM M1, DT M62 e LC M-22 | RM M1, a mais completa (o quadro, a ficha, a expressão), com a frase da Apple de DT M62 |
| O "Como conferir" da `12`, seção 1, e as quantidades do quadro | RM M3 e M8 (três a cinco alvos, seis a doze de detalhe) e DT M63 (12 a 20 por rota, de três fontes) | As quantidades de RM, que dizem quais premiadas e com as notas, e as "três fontes" de DT; cada rota da direção toma do quadro as suas |
| A linha das galerias na `12`, seção 2 | RM M5 (sete linhas, uma por plataforma) e DT M64 (uma linha) | Uma linha só, que aponta para `22-repertorio.md`, seção 9, onde as plataformas já estão: o pedido do coordenador, para não repetir a tabela do `22` |
| O crítico de fora (`19`, seção 8.5) | AC 32 (os três críticos; os textos em `qualidade/11`), RM M23 (um pedido com as notas e o "mínimo ou vazio"), LC M-20 (o pedido com "manter, acrescentar, tirar" e as seis categorias do Developer Award), DT M67 (as telas aprovadas como referência fixa), CH C-20 (a cor) | AC 32 como estrutura (os três críticos, os textos num lugar só, `qualidade/11`, seção 11.6), com as perguntas de RM M23 (o "mínimo ou vazio"), de CH C-20 (a cor), de LC M-20 (as seis categorias como observação, fora do total) e a referência fixa de DT M67, que o integrador 1 deu como o caderno da direção |
| O número de rodadas (`19`, seção 8.4) | AC 34 ("três rodadas") e LC M-20 ("as que a distância pedir, no mínimo duas") | **O mínimo de três**, e mais enquanto a distância pedir: em dúvida, o mais completo; o mínimo é esforço, e não limite à criação |
| As capturas do crítico | AC 6 e seção 5.3 (PNG, nunca JPEG; a densidade 2 e 3) e IQ M29 (o PNG na primeira tela e nos recortes; o JPEG 90 na página inteira; o limite de leitura do modelo) | O PNG por cena e nos recortes (AC); a página inteira em PNG ou JPEG 90, só para o ritmo (IQ); o limite do modelo nos recortes (IQ) |
| A meta da nota | AC (a calibração e o piso de 6,5), RM M7 (o alvo na faixa do Site do Dia, a usabilidade a 7,4) e o roteiro do integrador 1 (7,5, nenhum critério abaixo de 7) | As três juntas, sem contradição: o piso de 6,5 reprova (P7); o alvo é a faixa do Site do Dia do nicho; a meta da porta do rascunho é a do roteiro, 7,5, dentro dessa faixa |
| O título da `19`, seção 4.2, regra 2 | "de 80 a 100 px" (09.10.2026) e a rubrica de AC ("a exibição a 100 px ou mais") | "de 80 px para cima, na escala da direção": a faixa fechada limitava, e os premiados de 2026 vão de 104 a 172,8 px |
| A I1 e a ilustração | IQ M14 (a foto de banco crua) e RI 5 (a ilustração transformada) | As duas, com as condições resumidas e a remissão a `08`, seções 2.2 e 2.3, e ao `22`, seções 5 e 6, sem repetir as tabelas (o pedido do coordenador) |
| O lugar das ferramentas novas | CH C-36 e DT M75 (em `base/ferramentas/`) e IQ (em `qualidade/regua/`) | Em `qualidade/regua/`, pelo pedido desta integração; rodam do kit até o `portar-regua` as copiar |

---

## 3. O que não se aplicou, e por quê

| Mudança | Por que não |
|---|---|
| AC 46 (`claude/ferramental.md`) e AC 47 (`base/ferramentas/fotografar.mjs`, a densidade 2 e 3, `--cenas`, `--quadros`, `--video`) | Fora da lista desta integração. Os textos que dependem deles dizem o que fazer sem eles: o trecho de código da seção 11.3 de `qualidade/11` e os recortes 1:1 por `conferir-imagem --recortes`. A cargo de quem mantém a base e o ferramental |
| A lista do `portar-regua` (`ferramentas/portar-regua.mjs`) com as três ferramentas novas | Fora da lista. As ferramentas rodam do kit (`node producao/qualidade/regua/<ferramenta>.mjs`); `02-regua.md`, seção 9, e o `regua/README.md` o dizem |
| CH C-36 e DT M75 (os scripts `cor` e `escala` no `base/package.json`); CH C-37 (a mensagem de `base/ferramentas/medir-cor.mjs`); CH C-38 (as bibliotecas de cor) | Fora da lista (a base) |
| AC, seção 4.5 (o exemplo da sombra longa, no site de Andreia) | Fica no estudo: é exemplo, e a ficha do passo 6 já traz um caso |
| LC M-20, "no mínimo duas" rodadas | Ver a seção 2: ficou o mínimo de três |
| LC M-20, a nota "nas seis categorias do Developer Award" no total | Entrou como observação, fora do total: o júri do Awwwards dá a nota do site pelos quatro critérios, e o Developer Award é outro prêmio |
| As mudanças dos estudos em arquivos de outros integradores (`00`, `01`, `02`, `03`, `04`, `05`, `06`, `07`, `08`, `09`, `10`, `13`, `nichos/`, `modelos/` da esteira, `componentes/`, `claude/`, a base) | Fora da lista; cada uma tem o seu integrador. Esta integração cita os textos deles onde já existem: `04-direcao-de-arte.md`, passos 3.2 e 6.4; `05-tipografia.md`, seção 6.0; `06-cor-forma-e-superficie.md`, seções 2.1 e 9.1; `08-imagem-e-fotografia.md`, seções 2.2, 2.3 e 8.1; `09-movimento.md`, seções 0, 7 e 15; `13-tecnologia-e-estrutura.md`, seções 9.1 e 10.0; `03-da-identidade-ao-codigo.md`, seção 6.1; `01-roteiro-da-sessao.md`, etapa 7; `22-repertorio.md`; `base/ferramentas/conferir-fotos.mjs` |
| A calibração das três ferramentas em dez rodadas e nos sites de exemplo (`02-regua.md`, seção 10) | Não feita nesta integração: as três rodaram uma vez no site de Andreia e nos autotestes. A da cor continua só aviso até ela |
| A instalação do Impeccable 4.8.0 | Fora do pedido ("Não instale o Impeccable agora"); o comando está em `qualidade/15`, seção 1.1, e não foi rodado |

---

## 4. Os quadros "DEPENDE DOS SÓCIOS"

Todos com o texto da ata e a frase "até a revisão da ata pelos três sócios, vale o texto da ata nos contratos em curso":

| Onde | A ata | A regra nova da esteira |
|---|---|---|
| `esteira/11-anti-ia.md`, seção 5.5, a M8 | V: "Rolagem com inércia \| Descartada em definitivo" (DECIDIDO) | Só o sequestro é marca; a inércia é opção da direção (`09-movimento.md`, seção 15.3). A proposta de texto para a ata: `2026-11-08-limitadores-e-conducao.md`, seção 7.1; a divergência, em `13-tecnologia-e-estrutura.md`, seção 9.1 |
| `esteira/12-inspiracao-e-referencias.md`, seção 4, lição 3 | Idem | A inércia, comum entre os premiados, como opção da direção |
| `esteira/19-o-padrao-atlas.md`, seção 4.2, "O que não se copia" | Idem | O sequestro vedado; a inércia e a cena presa pela seção 15 de `09` |
| `esteira/19-o-padrao-atlas.md`, seção 9 | IV.2.1, a linha "Movimento": "Revelação e transições" / "Galeria, vidro e navegação viva" / "Camada completa" (RATIFICADO EM 08.10.2026) | O plano decide a quantidade de cenas coreografadas, nunca a técnica. A proposta: `2026-11-08-limitadores-e-conducao.md`, seção 7.2 |

---

## 5. Os testes das três ferramentas

As três usam o Playwright do site (1.64.0, na raiz) com o Chrome instalado (`channel: "chrome"`), sem dependência nova. Os autotestes servem páginas sintéticas por rota interceptada (uma origem falsa), como o da `conferir-passivas`. O site foi lido na porta 3100, já servido, com as saídas na pasta temporária da sessão (fora do repositório: as capturas levam as fotos da cliente).

| Ferramenta | O autoteste | No site de Andreia Meireles (porta 3100, seis páginas: `/`, `/consulta`, `/sobre`, `/onde`, `/biblioteca`, `/agendar`) |
|---|---|---|
| `conferir-imagem.mjs` | **10 de 10:** a foto certa passa nos cinco perfis; a esticada reprova nos cinco; o `sizes` que mente reprova na mesa, com a causa dita; o `contain` vale o menor eixo; a foto um pouco pequena dá aviso a densidade 2 e 3; o `data-ampliacao-livre` e o SVG ficam de fora; o fundo dá aviso; a sangria de 3.000 px passa, e o recorte dela a densidade 2 sai com 1.920 × 1.800 px, pelo miolo (conferido no arquivo PNG) | **REPROVA, 9 fotos acima de 1,25×:** a capa da mesa, 2,25× a densidade 2 (o número do diagnóstico); o retrato da capa do celular, 1,98× a densidade 3; A consulta, 2,32×; Onde, 2,25×; Quem atende, 1,80×; a estante da Biblioteca, 1,91×. Dez recortes 1:1 gravados |
| `conferir-cor.mjs` | **14 de 14** (sete casos a 1440 e a 390 px): o corte seco; a névoa do degradê de duas paradas (136 px cinzentos em 192 px); o degradê com a parada de sálvia (sem névoa); o salto duplo (ΔL 0,44, Δh 92°); a foto sobre a divisa; o mesmo fundo; o orçamento (quatro fundos e três cortes, com os dois avisos) | **9 avisos, saída 0:** no Início, 6 fundos e 5 cortes a 1440 px (6 a 390), o salto médio de L de 0,57 e um salto duplo, do oliva ao azul (ΔL 0,49, Δh 91°): os números do estudo de cor, iguais. Nenhuma névoa |
| `conferir-escala.mjs` | **22 de 22** (onze casos a 1440 e a 390 px): a página certa, com o h1 e o display em `clamp`; o tamanho à mão; o texto maior que o h1 sem o `data-papel`; dois displays; o número decorativo fora da escala; o SVG e o só para leitor de tela de fora; a entrelinha fora do token; a página sem tokens; o h1 que muda entre páginas, e o que não muda. Na primeira rodada, um caso do autoteste estava mal escrito (o h1 com o tamanho de outro token e a entrelinha do h1): a ferramenta acertou o aviso, e o caso foi corrigido | **REPROVA, 110 ocorrências:** oito tokens e de 9 a 16 tamanhos em uso por página; tamanhos fora da escala em todas (17, 20, 22, 23, 24 e 44 px, entre outros); o h1 em cinco tamanhos entre as seis páginas, na mesa (de 71 a 140 px) e no celular (de 44 a 70 px); um h2 maior que o h1 em Onde, a 390 px; 138 avisos de entrelinha |

**Um tropeço do ambiente, para registro:** o Python 3.9.6 da máquina recusou um dos scripts de edição desta integração (linhas longas com acento, sem a declaração de codificação: "Non-UTF-8 code starting with '\xc3'"). Com `# -*- coding: utf-8 -*-` no alto, passou. Não toca o kit.

---

## 6. A coordenação com as outras integrações

- **A integração 4 (o repertório).** O `esteira/22-repertorio.md` entrou no índice de `esteira/README.md` (seção 2, depois da `21`) e na ordem de leitura (seção 1). Da seção 4 do registro dela (`2026-11-08-integracao-4-repertorio.md`): o item 3 (a exceção da I1 para a ilustração de biblioteca) está em `11-anti-ia.md`, seção 5.7, com a remissão às condições de `08`, seção 2.3, e ao `22`, seção 6; o item 2 (o banco), na exceção da I1 e na I1 revista, com a remissão ao `22`, seção 5; o item 6 (o índice), feito. As marcas de ícone (D4, K5) apontam para o `22`, seção 2, e as plataformas de inspiração da `12` apontam para o `22`, seção 9, sem repetir a tabela dele. Os outros itens dela (o crédito, o unDraw, a lista aprovada, as telas-chave, a ponte dos ícones) são de arquivos de fora desta lista.
- **A integração 1 (a direção de arte e o roteiro).** A nota do júri pelo painel entrou no ciclo de QA: em `qualidade/14-ciclo-de-qa.md`, seção 3, ela é o **item 11**, porque o item 10 já era a revisão do Impeccable; o roteiro (`01-roteiro-da-sessao.md`, etapa 7) chama a mesma verificação de "item 10" da tabela dele e fala em "os nove itens" de `14`, seção 3, que tem dez. **A decidir por quem mantém o roteiro:** acertar o número (o item 11 de `14`) ou a frase. A meta de 7,5 do roteiro foi adotada em `12`, seção 3.7, e em `qualidade/11`, seção 11.2. Os comandos do Impeccable 4.8.0, com o pacote conferido por SHA-256, estão em `qualidade/15-revisao-do-impeccable.md`, seção 1.1. A referência fixa dos críticos passou a ser o caderno da direção aprovado pelos doze critérios (`04-direcao-de-arte.md`, passo 6.4), em `qualidade/11`, seções 11.5 e 11.6, e em `19`, seção 8.5.
- **A integração 2 (a tecnologia).** A divergência com a ata está em `13-tecnologia-e-estrutura.md`, seção 9.1, e os quadros desta integração apontam para ela.
- **O registro da reforma inteira.** Terminadas as integrações 1, 2 e 4, o coordenador pediu que `esteira/99-rastreabilidade.md` (desta lista) registrasse a reforma inteira: a seção 17 traz as quatro integrações, com os registros, o `22-repertorio.md` e, na seção 17.2, os quadros "DEPENDE DOS SÓCIOS" que cada registro lista (os da integração 1, seção 5 do registro dela; os da 2, seção 4; os desta, seção 4 acima).

---

## 7. O que fica pendente, e o que depende de decisão

1. **Os sócios:** os quatro quadros da seção 4 (a ata v3.0, V e IV.2.1).
2. **A calibração** das três réguas nos sites de exemplo e em dez rodadas (`qualidade/02-regua.md`, seção 10); a da cor continua só aviso até ela.
3. **O `portar-regua`** passar a copiar as três ferramentas; e a `fotografar.mjs` da base ganhar a densidade 2 e 3, as cenas e a tira de quadros (AC 47).
4. **A primeira rodada com o painel de três críticos:** registrar a faixa e o desvio de calibração, para saber se a nota ficou mais estável (`qualidade/11`, seção 11.7).
5. **A instalação do Impeccable 4.8.0** no fechamento do site, pelo comando de `qualidade/15`, seção 1.1, e a reavaliação da 4.8.1 a partir de 15.11.2026.
6. **O número do item da nota do júri** entre o roteiro e `14-ciclo-de-qa.md` (seção 6).
7. **O site de Andreia Meireles**, que as três réguas reprovaram (a imagem e a escala) e avisaram (a cor): o conserto é do site, e não desta integração.

---

## 8. A conferência dos vínculos

Os caminhos entre crases dos arquivos desta integração foram conferidos por script contra o disco: todo vínculo novo aponta para um arquivo que existe (este registro incluído) ou para um da lista combinada (`22-repertorio.md`, `base/ferramentas/conferir-fotos.mjs`, `13-tecnologia-e-estrutura.md`, seção 10.0, `01-roteiro-da-sessao.md`, `04-direcao-de-arte.md`, `05-tipografia.md`), e as seções citadas dos arquivos dos outros integradores (`04`, passos 3.2 e 6.4; `05`, seção 6.0; `06`, seções 2.1 e 9.1; `08`, seções 2.2, 2.3 e 8.1; `09`, seções 0, 7, 15, 15.2 e 15.3; `13`, seções 9.1 e 10.0; `03`, seção 6.1; o roteiro, etapa 7) existem no estado de 08.11.2026. O que o script apontou como ausente são os caminhos do repositório do Atlas e os nomes de arquivo sem pasta, já existentes antes desta integração.
