---
tipo: estudo
estado: historico
atualizado: 2026-11-09
descricao: "O que é este documento. É a descrição, num lugar só, da esteira de produção depois da reforma de 08.11.2026, pedida pelo condutor (Matheus Castro Oliveira de Luna Garcia), e do que o primeiro uso dela, a direção do site novo de Andreia…"
---

# A esteira nova de produção (09.11.2026)

**O que é este documento.** É a descrição, num lugar só, da esteira de produção depois da reforma de 08.11.2026, pedida pelo condutor
(Matheus Castro Oliveira de Luna Garcia), e do que o primeiro uso dela, a direção do site novo de Andreia Meireles, ensinou em 09.11.2026.
Ele resume e aponta; a norma continua nos arquivos que cita. Quando este resumo e um desses arquivos divergirem, vale o arquivo.

**Por que houve reforma.** O site anterior de Andreia Meireles saiu "liso, enxuto, sem atrativo", e foi desaprovado por todos do projeto.
O estudo achou dez causas na própria esteira: a direção de arte em texto, aprovada por capturas da base; a escala de tipos sem critério;
as fotos de 1280 px sem portão de qualidade; a cor sem teoria; a anti-IA que só removia; as referências tratadas como risco; e regras que
limitavam a criação (`estudos/2026-11-08-por-que-o-site-saiu-simples.md`).

---

## 1. Os princípios

1. **A direção de arte visual é a etapa principal e a de maior esforço**, em todo plano. Ela é desenhada em telas, aprovada pelo condutor
   num caderno em PDF e só então vira código. Nenhuma linha de código do site antes da aprovação (`esteira/00-principios.md`, seção 7.1).
2. **A esteira não limita a criação.** O que limitava saiu ou foi trocado por algo melhor. Ficam seis limites: a lei, a norma do
   conselho do nicho, as licenças, o direito de imagem, a acessibilidade e a privacidade.
3. **A mesa primeiro, inteira; o celular depois.** A mesa se desenha, se aprova e se constrói antes do celular, que também se desenha e
   se aprova antes do código dele (`esteira/04-direcao-de-arte.md`, seção 2).
4. **As referências são fonte, não risco.** As referências premiadas e o repertório de inspiração orientam a direção. O júri do
   Awwwards é a medida, sem se limitar a ele; a Apple deixou de ser referência (`esteira/12-inspiracao-e-referencias.md`;
   `esteira/19-o-padrao-atlas.md`; `esteira/22-repertorio.md`).
5. **A anti-IA troca e enriquece, e não só tira.** Cada marca de "site feito por IA" sai com a ficha da troca: o que entra no lugar,
   tirado do mundo da marca (`esteira/11-anti-ia.md`, princípio 9, passo 6 e seção 5.11).
6. **O material do cliente vem antes da direção.** Os originais das fotos se pedem na imersão, e não depois do site pronto
   (`esteira/08-imagem-e-fotografia.md`, seções 6.1 a 6.3).
7. **Medido, não estimado.** Toda afirmação de qualidade cita a medição da régua ou o parecer do painel.

## 2. O fluxo, etapa por etapa

Os números das etapas 2 a 13 não mudaram, para não quebrar os comandos nem o "Estado" dos sites em curso. O que mudou está dentro
delas, nas sub-etapas N1 a N9 (`01-roteiro-da-sessao.md`).

| Etapa | Comando | O que se faz | A parada do condutor |
|---|---|---|---|
| 2 · Abertura | (o `novo-site`) | O repositório compilando, a régua rodando, o ambiente conferido (`ferramentas/conferir-ambiente.mjs`) e as fotos conferidas no recebimento (`base/ferramentas/conferir-fotos.mjs`) | — |
| 3 · Normas | `/normas` | A norma do conselho e a LGPD, lidas na fonte primária | — |
| 4 · Direção de arte | `/direcao-de-arte` | **N1** a imersão; **N2** a estratégia e a narrativa; **N3** as referências, o conceito e as rotas; **N4** as telas-chave da mesa; **N5** o protótipo de movimento e o de risco; o fecho: a medida e o caderno | O material (N1); a história e a voz (N2); a rota (N3); **a aprovação do caderno** |
| 5 · Conteúdo | `/conteudo` | O roteiro e os textos, a partir do rascunho da N2, cada fato com a origem no briefing | — |
| 6 · Construção | `/construir` | **N6** a mesa, lado a lado com as telas aprovadas; **N7** o celular: as telas desenhadas e aprovadas, depois o código; **N8** o polimento | As telas do celular, antes do código dele |
| 7 · Verificação | `/verificar` | **N9** a avaliação: a régua, o `pronto`, a anti-IA, o painel do júri e o relatório de QA | A nota |
| 8 a 13 | `/publicar`, `/rodada`, `/conformidade`, `/manutencao` | O rascunho, as rodadas, a conformidade, a publicação, a entrega e a manutenção | Como antes |

## 3. A direção de arte, em detalhe

**As fases** (`esteira/04-direcao-de-arte.md`, seções 2 e 3):

| Fase | Os passos | O que sai |
|---|---|---|
| N1 · A imersão | 1, 2, 3 e 3.1 | O negócio, o ponto de vista, o vocabulário, o inventário do material e a marca que o cliente já tem |
| N2 · A estratégia | 1.1 | O objetivo da marca, os públicos e as dores, a tarefa de cada página, a história do Início cena a cena e a folha de voz |
| N3 · As rotas | 3.2, 4, 5 e 6 | O quadro de referências premiadas, com as notas do júri; o conceito; um style tile por rota; a colagem de elementos |
| N4 · As telas | 6.1, 7, 8 e 9 | As telas acabadas a 1440 × 900, dpr 2; os testes do prompt parecido, do desconhecido e de unicidade |
| N5 · O movimento | 6.2 | O vídeo do momento-assinatura e das transições; a peça de risco, medida |
| O fecho | 6.3, 6.4 e 10 | A medida da atratividade com o público; o caderno em PDF; os doze critérios da aprovação; o registro |
| N7 · O celular | 6.1 | As mesmas telas a 390 × 844, no começo do passe do celular |

**O que o plano muda é a extensão, nunca a existência nem a profundidade.** O Essencial faz duas rotas e três telas; o Profissional, três
rotas e cinco telas; o Completo, três rotas, sete telas e a peça-assinatura (`esteira/04-direcao-de-arte.md`, seção 2).

## 4. Os pilares da direção

| Pilar | A regra nova | Onde | A régua |
|---|---|---|---|
| Imagem | Os originais na imersão; a foto do cliente quase não se altera, e o rosto, nunca; nenhuma foto acima de 1,25× de ampliação efetiva a dpr 2; o banco e o material de terceiros como repertório, com a licença guardada | `esteira/08-imagem-e-fotografia.md`, seções 2.2, 5.1, 6.1 a 6.3 e 8.1; `esteira/modelos/licencas-de-imagem.md` | `qualidade/regua/conferir-imagem.mjs`; `base/ferramentas/conferir-fotos.mjs`; SSIMULACRA 2 |
| Cor | A teoria e a harmonia, os papéis e a proporção de cada cor; a paleta do cliente adaptada, e não só copiada; a passagem entre cenas sem corte seco | `esteira/06-cor-forma-e-superficie.md`, seções 2.0, 2.1 e 9.1 | `qualidade/regua/conferir-cor.mjs` |
| Tipografia | A escala fixa pelo caráter da marca (1,25, 1,333, 1,5 ou 1,618), com o critério escrito | `esteira/05-tipografia.md`, seção 6.0 | `qualidade/regua/conferir-escala.mjs`; `npm run escala` |
| Movimento | Livre, pela direção; o protótipo antes do código; pausa e movimento reduzido sempre | `esteira/09-movimento.md`, seções 0 e 15 | A régua dos quadros |
| Texto e voz | A voz do cliente, decidida na N2; toda frase nova na voz dele vai a ele antes de publicar | `esteira/10-texto-e-conteudo.md`, seções 1.1 e 1.2 | `npm run fidelidade` |
| Anti-IA | Trocar e enriquecer, com a ficha da troca | `esteira/11-anti-ia.md` | A avaliação anti-IA |
| Repertório | Ícones, paletas, movimento, banco, ilustrações, fontes, UI e UX, inspiração, mockups e 3D, com o uso de cada fonte estudado | `esteira/22-repertorio.md` | — |
| Dependências | A lista única aprovada entra sem novo pedido, com a razão no `decisoes.md` do site | `esteira/13-tecnologia-e-estrutura.md`, seção 10.0 | — |

## 5. A avaliação: o painel e a nota Atlas

- **O painel:** três críticos às cegas, que não leem as notas uns dos outros nem a estimativa do autor. Cada um avalia como jurado do
  Awwwards (design 40, usabilidade 30, criatividade 20, conteúdo 10), pela rubrica ancorada e pelo protocolo das capturas
  (`qualidade/11-design-e-anti-ia.md`, seções 11.2 a 11.5).
- **A nota Atlas** (desde 09.11.2026; seção 11.8): `nota Atlas = 9 + 2 × (nota do júri − 7,7)`, limitada entre 0 e 10. O 9 equivale a
  7,7 no júri real, o melhor Site do Dia de saúde; o 10, a 8,2, o nível do Site do Ano.
- **O mínimo para aceitar o site é 9 na média do painel** (`qualidade/14-ciclo-de-qa.md`, item 11, bloqueante desde 09.11.2026).
- **O ciclo:** o painel aponta o que fica, o que acrescentar e o que tirar; o construtor corrige só isso; o painel avalia de novo. Ele
  para quando chega ao mínimo ou quando estagna (a subida fica dentro da margem de erro dos críticos). Na estagnação, o condutor fica
  sabendo o que eleva o teto.
- **A revisão do Impeccable** (versão 4.8.0) entra como mais uma leitura (`qualidade/15-revisao-do-impeccable.md`).

## 6. As ferramentas novas

| Ferramenta | O que faz |
|---|---|
| `qualidade/regua/conferir-imagem.mjs` | Mede a ampliação efetiva de cada foto na tela; reprova acima de 1,25× a dpr 2 |
| `qualidade/regua/conferir-cor.mjs` | Mede os fundos, a proporção de cada cor, os cortes secos e a névoa nas passagens |
| `qualidade/regua/conferir-escala.mjs` | Confere os tamanhos de texto contra a escala fixa |
| `base/ferramentas/conferir-fidelidade.mjs` (`npm run fidelidade`) | Confere a fidelidade da implementação à direção aprovada |
| `base/ferramentas/exportar-direcao.mjs` | Exporta as telas da direção em PNG @2x e em PDF |
| `base/ferramentas/conferir-fotos.mjs` | Confere as fotos no recebimento |
| `base/ferramentas/preparar-fotos.mjs` (sobre o `sharp`) e `base/ferramentas/gerar-escala.mjs` | Preparam as fotos nas medidas das telas e geram a escala (`app/escala.ts` → `app/escala.css`) |
| Instalados na máquina | SSIMULACRA 2 (`jpeg-xl`), Real-ESRGAN e o ffmpeg do Playwright |

O ferramental do Claude Code: o Figma passou a opcional, e o plugin Ponytail fica desligado durante a produção de sites
(`claude/ferramental.md`).

## 7. O prazo

A direção de arte tem prazo próprio, contado do briefing completo com os originais no grupo: 2 dias úteis no Essencial, 3 no Profissional
e 5 no Completo. O relógio das 24 horas do rascunho começa na aprovação do caderno (`01-roteiro-da-sessao.md`, seção 3). Nenhum dos dois
foi cronometrado num cliente real.

> **DEPENDE DOS SÓCIOS.** A ata v3.0 conta as 24 horas a partir do briefing completo (IV.4) e trata do movimento por plano (IV.2.1), da
> rolagem com inércia (V) e da regra 2 das Diretrizes (V.1). A esteira escreveu a regra nova, em 52 quadros "DEPENDE DOS SÓCIOS" em 23
> arquivos; até a revisão da ata pelos três sócios, vale o texto da ata nos contratos em curso.

## 8. A medida da reforma

A matriz de maturidade, fixada antes de qualquer mudança, com 20 critérios (design 35, usabilidade 20, criatividade 20, conteúdo 10,
condução 15) e dois avaliadores às cegas: **de 68,4 para 95,4** (`estudos/2026-11-08-matriz-de-maturidade.md`; o relatório em
`material/relatorios/2026-11-08-reforma-da-esteira.pdf`, no projeto da Andreia). O que falta para 100 depende só da revisão da ata.
O índice mede o quanto a esteira manda fazer e confere o que os premiados fazem; não prevê a nota de um site.

## 9. O que o primeiro uso ensinou (a direção de Andreia Meireles, 09.11.2026)

1. **As rotas, sozinhas, não bastaram.** As três rotas ficaram entre 7,02 e 7,32 no júri real, e as três capas eram a mesma composição.
   Os três críticos chegaram, cada um por si, à mesma combinação, e foi ela que o condutor escolheu.
2. **O ciclo funciona, e estagna.** A combinada foi de 7,51 a 7,64, 7,67 e 7,72 no júri (nota Atlas 8,61 → 8,87 → 8,94 → 9,04). As duas
   primeiras rodadas corrigiram defeitos e a norma, e subiram fora da margem; as duas últimas ficaram dentro da margem de ±0,1 de cada
   crítico.
3. **O teto vem do material do cliente.** Com as fotos de 1280 px, nenhum crítico vê o 9 com folga: os originais (o retrato de borda a
   borda), o carimbo escaneado e as perguntas que a cliente mais ouve somam a folga (~7,9 no júri, estimado). O pedido dos originais
   na N1 é a regra que mais pesa na nota.
4. **A norma antes da estética, também nas fotos.** O painel achou marcas de terceiros nas fotos (o adesivo, a capa de um livro, o pires).
   Elas saem só por recorte, e o recorte que esconde a pessoa ou põe as lombadas no centro custa nota: a sala vazia, numa sessão de
   fotos, resolve melhor.
5. **Nenhum dado como fato antes da conferência.** O número do registro profissional e o cadastro de teleconsulta aparecem "a conferir"
   até serem conferidos. A frase citada como sendo do cliente é literal, ou não leva a atribuição.
6. **O protótipo vivo pega o que a tela parada esconde.** Foi no protótipo de Agendar que os críticos acharam o botão que não recebia o
   clique, a reserva vazia aceita e o círculo que não seguia a escolha.
7. **Bloqueio de robô não se contorna.** Quando um site recusa o navegador automatizado (o Unsplash, com HTTP 403), a página da licença se
   salva à mão, por uma pessoa.
8. **Os scripts do Playwright fora do projeto** rodam a partir da raiz do projeto (`node --input-type=module - < script.mjs`), para achar
   os módulos instalados.

## 10. Onde ler mais

- O caminho de entrada do kit: `README.md`, "Comece aqui".
- O roteiro da sessão, de N1 a N9: `01-roteiro-da-sessao.md`.
- A direção de arte: `esteira/04-direcao-de-arte.md`.
- A avaliação e a nota Atlas: `qualidade/11-design-e-anti-ia.md`, seções 11 e 11.8; `qualidade/14-ciclo-de-qa.md`.
- Os estudos e os registros da reforma: `estudos/2026-11-08-*.md`.
- O registro de cada mudança no kit: `esteira/99-rastreabilidade.md`, seção 17.
