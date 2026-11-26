---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "A revisão do kit (`producao/`), feita só por leitura, de um ponto específico: o que, no processo e nas ferramentas, impede chegar a interfaces no nível dos sites premiados (Awwwards, FWA, Site do Dia)."
---

# Limitantes de design · frente 3: o processo e as ferramentas (10.11.2026)

> **O que é.** A revisão do kit (`producao/`), feita só por leitura, de um ponto específico: o que, no **processo** e nas **ferramentas**, impede chegar a interfaces no nível dos sites premiados (Awwwards, FWA, Site do Dia). Interessam aqui a ordem das etapas, o tempo do design, quem cria e quem julga, como se julga, o material de entrada e as ferramentas. A leitura parte do estudo de percepção premium (`../2026-11-10-percepcao-premium/00-relatorio.md` e `04-percepcao-e-lacunas.md`).
>
> **O que se leu:**
> - `01-roteiro-da-sessao.md`;
> - `esteira/00-principios.md`, `01-processo.md`, `02-briefing.md`, `04-direcao-de-arte.md` (o processo: as seções 1 a 3, 5 e 7) e `12-inspiracao-e-referencias.md` (seções 1, 2, 3.5 a 3.7, 6 e 8);
> - `qualidade/01-metodologia.md` (seções 3 e 10), `11-design-e-anti-ia.md` (inteiro), `14-ciclo-de-qa.md` (seções 3 e 4) e `15-revisao-do-impeccable.md` (seções 1.2 a 4);
> - em `claude/`: `ferramental.md` (seções 1, 1.1, 2, 2.1, 4 e 5), `prompt-modelo.md`, `commands/direcao-de-arte.md`, `commands/construir.md` e `skills/prototype/SKILL.md`;
> - `ferramentas/README.md` e as listas de `base/ferramentas/` e `qualidade/regua/`.
>
> **A evidência** vem do site parado, só lido: `../../../direcao/README.md`, `../../../direcao/combinada/notas.md` (seções 0, 5, 6, 7, 9 e 10), `../../../direcao/juri/critico-2-combinada-4.md`, a busca em `../../../direcao/juri/` e trechos de `../../../registros/lapidacao.md`. Nada foi alterado no site nem no kit.
>
> **O que não se repete.** A revisão anterior (`../2026-11-10-limitantes/00-relatorio.md`, `01-processo-e-prazo.md` e `05-o-que-atrasou-de-fato.md`) já cobre:
> - a meta da nota, o ruído e o cegamento quebrado;
> - os dois relógios e a janela da verificação;
> - o condutor como aprovador único;
> - o custo das rodadas;
> - o material tardio;
> - o laço de crítica reativa.
>
> Quando um item daqui toca um desses, ele vem marcado "já na 00/01/05, item X", e o texto trata só do efeito sobre o **teto de design**.
>
> **As marcas:**
> - **C:** conferido lendo, no arquivo e na seção citados.
> - **C/I:** a regra e a evidência conferidas; o efeito sobre o teto é inferência, com o raciocínio dito.
> - **I:** inferência.
>
> Em cada item, **"Lei/ética"** diz se a regra protege obrigação legal ou ética (e então não se afrouxa) ou se é **escolha do Atlas**. Nenhum número foi estimado aqui: todos vêm das fontes citadas.

---

## 1. A tese, em quatro linhas

1. **A reforma de 08.11.2026 tirou o teto baixo** (o código antes do desenho). Mas a ousadia continua sem dono.
2. **Quem cria é um agente com persona de engenheiro, e quem julga são agentes do mesmo tipo.** Eles julgam imagens paradas, contra uma meta que todos conhecem e que é o teto do nicho, e as escolhas sobrevivem por consenso.
3. **Esse arranjo premia o que é correto, mensurável e consensual,** e é bom em subir de 7,5 para 7,7. Nada nele empurra de 7,7 para 8, que é onde estão a criatividade dos Sites do Mês e o "mundo que se percorre" (`esteira/12-inspiracao-e-referencias.md`, seção 3.7).
4. **As ferramentas reforçam o mesmo viés:**
   - o desenho se faz em HTML e CSS;
   - não há espaço de desenho livre testado;
   - o estudo das premiadas é só da primeira tela parada;
   - as ferramentas que geram divergência existem no kit e nunca foram chamadas.

---

## 2. Os limitantes do processo

### P1 · Quem cria e quem julga são agentes do mesmo tipo, e a persona de quem cria é a de engenheiro

- **A regra.**
  - Pelo `esteira/01-processo.md`, seção 1, o Claude Code "propõe e desenha a direção de arte".
  - O prompt de abertura o define como "engenheiro de software sênior e arquiteto de sistemas web, com foco em design de sites", e diz que "a arquitetura é a menor que serve ao plano" (`claude/prompt-modelo.md`, o prompt).
  - Os três críticos, o crítico de IA e o de qualidade são subagentes (`qualidade/11-design-e-anti-ia.md`, seção 2). O uso de modelos diferentes vale só "quando o ambiente deixar escolher" (seção 11.4, item 1).
  - O próprio kit admite que o modelo "do not yet match the performance of human evaluators" (seção 11.7, Duan et al., 2024).
  - Nenhum passo põe um designer humano para criar ou para julgar. O condutor é o sócio de desenvolvimento.
- **Como baixa o teto.**
  - A "convergência distributiva", que o kit diz combater (`esteira/00-principios.md`, seção 7), age duas vezes: na criação e no julgamento. O juiz do mesmo tipo tende a premiar o que o criador do mesmo tipo faz bem, e a não ver o que nenhum dos dois imagina.
  - A persona de engenheiro, somada a "a menor que serve", põe a economia como virtude no mesmo texto que pede ousadia [I].
- **A evidência.**
  - O crítico 3 da direção combinada escreve: "Fui um dos críticos que propuseram esta combinação" (`direcao/juri/critico-3-combinada.md`, linha 20). Quem julgava era coautor do que julgava.
  - O teste do desconhecido foi feito por um agente: "o observador é um agente, e não uma pessoa do público" (`direcao/combinada/notas.md`, seção 7).
  - Nenhum parecer do júri registra o modelo usado, e não há sinal de duas famílias de modelo no painel [I, pela busca em `direcao/juri/`].
- **Lei/ética:** escolha do Atlas.
- **A severidade:** alta.
- **O alívio:**
  1. a persona do prompt passa a ser a de diretor de arte e designer de interação, e a economia de código fica restrita ao código;
  2. um designer humano de fora (contratado por caderno no [C], ou por amostragem nos outros planos) entra como quarto jurado, e numa crítica de estúdio de 30 minutos antes da escolha da rota;
  3. as duas famílias de modelo no painel passam a ser obrigatórias quando houver acesso, e o parecer registra o modelo;
  4. o crítico que propôs uma solução não a julga na rodada seguinte.
- **A marca:** C/I.

### P2 · Um conceito só, e as rotas como "leituras" dele, feitas num dia

- **A regra.**
  - "O conceito. O mundo da marca numa frase [...]. As rotas. De duas a três leituras diferentes do conceito" (`esteira/04-direcao-de-arte.md`, passo 4).
  - No cronograma, a N3 inteira cabe em "D+1" (`01-roteiro-da-sessao.md`, seção 3).
  - Não há etapa de esboço divergente (miniaturas em cinza) antes dos style tiles: o caminho vai do quadro de referências direto ao conceito e às rotas (passos 3.2, 4 e 5).
- **Como baixa o teto.**
  - A divergência acontece depois de a ideia central já estar escolhida, em texto e antes de qualquer desenho. A alternativa realmente ousada, que seria outro conceito, nunca chega a ser desenhada.
  - O acréscimo de 10.11.2026 (um tipo de capa por rota) diversifica a composição, e não a ideia [I].
- **A evidência.**
  - As três rotas de 09.11.2026 "eram a mesma composição" (`../2026-11-10-percepcao-premium/04-percepcao-e-lacunas.md`, B1).
  - As notas do júri delas ficaram numa faixa de 0,3: A 7,02, B 7,32 e C 7,17 (`CLAUDE.md` do site, "Estado", 08 e 09.11.2026).
- **Lei/ética:** escolha do Atlas.
- **A severidade:** alta.
- **O alívio:**
  1. a N3 abre com dois a três **conceitos** diferentes, cada um com a frase e o risco declarado, e só o escolhido se desdobra em rotas;
  2. uma rota-desafiante obrigatória, "a que o nicho nunca fez", com a norma e a lei mantidas;
  3. antes dos style tiles, de 20 a 30 miniaturas de capa e de cena em cinza, baratas, para a escolha.
- **A marca:** C/I.

### P3 · A combinação de rotas e o consenso dos críticos levam à média

- **A regra.**
  - A comparação às cegas conta "só a preferência que se repete nas duas ordens", e "a retirada passa se pelo menos dois dos três preferem" (`qualidade/11-design-e-anti-ia.md`, seção 11.6.4).
  - Na síntese, "a que só um fez é conferida nas capturas" (seção 11.6.5).
  - O júri da N3 diz "o que manter, o que acrescentar e o que tirar" (`esteira/04-direcao-de-arte.md`, passo 6.3, item 6).
  - Nenhuma regra impede misturar as rotas depois do júri.
- **Como baixa o teto.**
  - O elemento ousado é, por natureza, o que divide os jurados. Uma regra de consenso o descarta, ou o deixa parado à espera do condutor, enquanto o que todos aceitam entra.
  - Juntar três rotas numa só faz a média das identidades. É o "design por comitê" [I].
- **A evidência.**
  - O condutor escolheu "a combinação que os três críticos propuseram (a B como espinha, com a passagem de cor e a luz da hora da C, e a semana da A)" (`direcao/README.md`).
  - Na iteração 4, a regra foi aplicada à risca: "Só os itens em que os três críticos concordam [...]. Não se fez, porque os críticos discordam": a faixa âmbar, a luz das lâminas e o risco nos horários (`direcao/combinada/notas.md`, seção 0, e seção 9, "do condutor", item 12).
- **Lei/ética:** escolha do Atlas.
- **A severidade:** alta.
- **O alívio:**
  1. a rota escolhida não se mistura com outra sem uma nova rodada de conceito;
  2. o elemento que divide o painel é tratado como sinal ("polarizador"): vai ao condutor com o protótipo dele e com uma defesa, e não fica parado à espera;
  3. um dos três críticos recebe o papel de advogado da ousadia, e o parecer dele entra separado.
- **A marca:** C/I.

### P4 · O júri julga imagens paradas; o movimento chega em tira de quadros, e o vídeo vai só ao condutor

- **A regra.**
  - "A tira de quadros [...] para os críticos; e o vídeo da rolagem de cada página [...] para o condutor" (`qualidade/11-design-e-anti-ia.md`, seção 11.3, item 4).
  - O júri da N3 e da N4 "pontua as telas" (`esteira/04-direcao-de-arte.md`, passo 6.3, item 6).
  - O caderno é um PDF de páginas de 1440 × 900 (passo 6.4).
  - O protótipo de movimento do [E] é só "o momento da capa" (seção 2, tabela).
- **Como baixa o teto.**
  - A criatividade acima de 8 vem de "um conceito [...] que vira um mundo que se percorre" (`esteira/12-inspiracao-e-referencias.md`, seção 3.7). Um mundo que se percorre não se lê numa imagem parada, e nem numa tira de oito quadros.
  - O painel acaba otimizando o que a captura mostra: o recorte, o contraste, o pixel de sobreposição [I].
- **A evidência.**
  - A criatividade do painel parou em 7,9, 7,8 e 7,8 na iteração 3 e na 4, com a justificativa "A peça-assinatura [...] não mudou. O título pousado na foto é composição, e não ideia nova" (`direcao/juri/critico-2-combinada-4.md`).
  - A iteração 4 mexeu em detalhes de pixel: "O título desce 25 px e a foto sobe 20 px" (`notas.md`, seção 0, item 2).
  - O caderno "é uma tela fixa de 1440 px, e a 1920 a tela para a 480 px da borda" (`notas.md`, seção 0).
  - O crítico 2 interagiu com o protótipo pelo Playwright, mas isso foi iniciativa dele, e não regra (`critico-2-combinada-4.md`, "O que medi de novo").
- **Lei/ética:** escolha do Atlas.
- **A severidade:** alta.
- **O alívio:**
  1. o objeto do júri passa a ser o caderno **servido e navegável** (o HTML vivo), com o vídeo de cada momento, e não o PDF;
  2. cada crítico recebe a ordem de interagir pelo Playwright (rolar, passar o ponteiro, usar o teclado);
  3. a nota de criatividade só se dá depois de ver o protótipo de movimento;
  4. no [E], o protótipo cobre também uma transição.
- **A marca:** C/I.

### P5 · A meta conhecida vira alvo, e o alvo é o teto do nicho, e não o dos premiados

Já na 00, 2.1: os três valores, o ruído e o cegamento quebrado. Aqui, o efeito sobre o teto.

- **A regra.**
  - "Todo crítico dá as duas notas: a do júri real [...] e a nota Atlas" (`qualidade/11-design-e-anti-ia.md`, seção 11.8). Portanto todo crítico sabe que 9, isto é, 7,7, é a linha.
  - O alvo em todo plano é "a faixa do Site do Dia do nicho". A do Site do Mês fica só "no Completo, quando o conceito pedir" (`esteira/12-inspiracao-e-referencias.md`, seção 3.7).
  - Há uma contradição interna: "Uma verificação só bloqueia [...] se o sinal dela for determinístico" (`qualidade/01-metodologia.md`, seção 3), mas o painel de modelos de linguagem bloqueia o rascunho abaixo de 9 (`qualidade/14-ciclo-de-qa.md`, seção 3, item 11).
- **Como baixa o teto.**
  - O trabalho para no limiar: a meta é ao mesmo tempo o piso e o fim.
  - Quem desenha estima a própria nota contra a meta e ajusta a ela.
  - Nada no processo pergunta o que faltaria para o Site do Mês, ou para o nível fora do nicho [I].
- **A evidência.**
  - "O meu voto cruza o 9 por 0,04" e "Do que é só nosso, já não sobra nada de peso para a mesa" (`critico-2-combinada-4.md`).
  - Quem desenhou acompanhou a nota do painel: "A minha conta tem ficado de 0 a 0,09 acima do painel" (`notas.md`, seção 10).
- **Lei/ética:** escolha do Atlas.
- **A severidade:** média-alta.
- **O alívio:**
  1. o crítico não recebe a meta nem a conversão para a nota Atlas: a conversão fica com quem sintetiza;
  2. o painel responde a uma "pergunta de teto": o que levaria esta direção ao Site do Mês, com âncoras de fora do nicho;
  3. a nota do painel passa a aviso registrado, e o bloqueio fica com a decisão humana (pela regra da `01`, seção 3).
- **A marca:** C.

### P6 · A varredura anti-IA e a regra do "familiar" chegam cedo demais

Já na 05, item 7: as regras que empurravam para o seguro. Aqui, o momento em que se aplicam.

- **A regra.**
  - O prompt manda: "Sobre o primeiro resultado de cada etapa visual, nomeie as marcas que encontrar contra a lista do kit" (`claude/prompt-modelo.md`, `<design_e_engenharia>`).
  - A avaliação anti-IA diz: "O que não é objetivo. Ser estranho. A primeira impressão (17 a 50 ms) favorece o simples e o familiar" (`qualidade/11-design-e-anti-ia.md`, seção 1).
  - A seção 5 de `esteira/04-direcao-de-arte.md` lista os agrupamentos de 2026 (por exemplo, "creme com serifa de alto contraste e acento terracota").
- **Como baixa o teto.**
  - A autocensura começa no primeiro esboço, antes de a ideia amadurecer.
  - A citação de Tuch, que trata da prototipicidade de um site do gênero, é estendida da estrutura (onde ela vale) à camada da marca. Isso contradiz a rubrica da criatividade, em que 9 a 10 é "uma ideia que o nicho nunca viu" (seção 11.2) [I].
- **A evidência.** O crítico de fora resumiu o site anterior como "um modelo de nutrição em creme, Playfair e sálvia", embora a paleta e as fontes viessem do kit da própria cliente (`registros/lapidacao.md`, rodadas 7 e 8).
- **Lei/ética:** escolha do Atlas. A navegação convencional fica, porque protege a usabilidade.
- **A severidade:** média.
- **O alívio:**
  1. a varredura anti-IA passa a rodar só sobre a rota escolhida (N4), e não sobre as rotas da N3;
  2. escrever na `qualidade/11`, seção 1, que a prototipicidade vale para a navegação e a estrutura, e que a camada da marca se julga pela criatividade.
- **A marca:** C/I.

### P7 · A fidelidade às telas congela a direção no que um PNG mostra

- **A regra.**
  - "O que se afastar da tela aprovada (uma cor, um corte, uma cena) vai ao condutor antes de ficar" (`01-roteiro-da-sessao.md`, etapa 6, N6, item 6).
  - O `conferir-fidelidade.mjs` mede as âncoras contra as telas (`claude/commands/construir.md`, item 6).
- **Como baixa o teto.**
  - O que só se descobre construindo não tem canal de entrada a não ser o desvio: a interação, a escala acima de 1440, o ritmo da rolagem, o acaso feliz do código.
  - A regra protege contra a deriva das 19 rodadas, mas fixa o teto no nível do desenho parado [I].
- **A evidência.** As notas da direção combinada já preveem "Exigência da construção, e não da direção" para a capa a 1920 px (`notas.md`, seção 0).
- **Lei/ética:** escolha do Atlas, com bom motivo (05, item 3).
- **A severidade:** média.
- **O alívio:** uma via de "melhoria emergente". A versão construída pode superar a tela quando a comparação às cegas (`qualidade/11`, seção 11.6.4) a prefere nas duas ordens. A mudança fica registrada, sem uma parada do condutor a cada caso.
- **A marca:** C/I.

### P8 · Depois da aprovação, não há caminho de volta ao conceito, só polimento em micropassos

Já na 05, item 3: o laço reativo. Aqui, o inverso dele.

- **A regra.**
  - "A rodada persegue a direção, e não a nota". A proposta que muda a direção "não entra na rodada e vai ao condutor" (`qualidade/11-design-e-anti-ia.md`, seção 11.5, itens 2 e 3).
  - Do Impeccable, `bolder` e `overdrive` entram só "dentro da direção aprovada" (`qualidade/15-revisao-do-impeccable.md`, seção 1.3).
- **Como baixa o teto.** A reforma trocou a deriva pelo congelamento. O teto de criatividade passa a ser decidido inteiro entre a N3 e a N4 e, depois disso, só se refina [I].
- **A evidência.** Nas quatro iterações da direção combinada, a nota foi 7,51, 7,64, 7,67 e 7,72, com as duas últimas dentro da margem. A criatividade ficou plana (`notas.md`, seção 10; `critico-2-combinada-4.md`).
- **Lei/ética:** escolha do Atlas.
- **A severidade:** média-alta.
- **O alívio:**
  1. uma "rodada de elevação" por caderno, antes da aprovação, em que cada crítico propõe uma única mudança ousada com o protótipo, e o condutor escolhe;
  2. quando duas iterações seguidas ficarem dentro da margem, o próximo passo é o conceito, e não mais polimento.
- **A marca:** C.

### P9 · O tempo de design comprimido onde o teto se decide: a N3, o celular e a sessão de fotos

Já na 01, itens C7 e C12. Aqui, o efeito sobre o teto.

- **A regra.**
  - A N3 vai em "D+1" (`01-roteiro-da-sessao.md`, seção 3).
  - As telas do celular, a aprovação delas e a construção do celular cabem em "H+12 a H+18" (mesma seção).
  - A capa do celular entra na N4, e o resto do celular só na N7 (`esteira/04-direcao-de-arte.md`, passo 6.1).
  - Nenhuma linha do cronograma traz a sessão de fotos planejada pelas telas.
- **Como baixa o teto.**
  - Os três pontos que mais pesam na nota recebem o menor tempo: a divergência da N3 (P2), o celular (onde se formam os 50 ms do visitante, pelo B8 do estudo de percepção) e a foto.
- **A evidência.**
  - "O celular continua esboço" (`critico-2-combinada-4.md`). O celular inteiro vale +0,06 no júri, e os originais da capa, de +0,12 a +0,18 (`notas.md`, seção 10). São estimativas do painel.
- **Lei/ética:** escolha do Atlas. O prazo, porém, é promessa contratual, e a ata vale nos contratos em curso.
- **A severidade:** alta.
- **O alívio:**
  1. no [P] e no [C], o caderno leva a capa e duas telas do celular;
  2. a sessão planejada ganha data e dono no cronograma (D+2 a D+4);
  3. o prazo da N3 passa a dois dias no [C].
- **A marca:** C.

### P10 · O material de design chega por segunda mão, e o briefing não colhe a ousadia nem os artefatos

- **A regra.**
  - "Quem preenche é o vendedor", em 30 a 60 minutos. No [P] e no [C], as fotos são do sócio do briefing, no local (`esteira/02-briefing.md`, seção 1).
  - "'Não sei' [...] significa que o Atlas decide" (mesma seção).
  - Quem desenha, o Claude Code, nunca fala com o cliente (`esteira/01-processo.md`, seção 1).
  - O Bloco 6 não pergunta quanto o dono aceita de incomum, e não pede os artefatos do ofício a escanear (`02-briefing.md`, seção 2).
- **Como baixa o teto.**
  - O ponto de vista, os rituais e o vocabulário chegam filtrados por outra pessoa.
  - As peças-assinatura que saem dos objetos do cliente são reconstruídas, e não tiradas do original.
  - Sem saber até onde o dono aceita ir, a direção se protege no meio [I].
- **A evidência.** O carimbo, a folha timbrada, o vídeo da luz da janela e a sala vazia foram pedidos depois de a direção estar desenhada (`notas.md`, seção 9, itens 1, 2 e 7). "O carimbo segue reconstrução" pesa contra a criatividade (seção 10).
- **Lei/ética:**
  - escolha do Atlas;
  - o direito de imagem (Código Civil, art. 20) e a LGPD regem o que se colhe, e ficam.
- **A severidade:** alta.
- **O alívio:**
  1. no Bloco 6, dois campos: "os artefatos do ofício a escanear" (o carimbo, o receituário, a embalagem), e "a ousadia aceita", de 1 a 5, mostrada com três capas premiadas como exemplo;
  2. o vídeo curto da luz do lugar, feito na visita;
  3. no [C], uma conversa de imersão de 30 minutos do condutor com o cliente antes da N2.
- **A marca:** C/I.

### P11 · Sem pessoas, a ousadia não tem quem a defenda

Já na 01, item C11. Aqui, o efeito sobre o teto.

- **A regra.**
  - O teste com cinco pessoas é opcional sem acesso ao público, e "o júri simulado não substitui o teste por inteiro" (`esteira/04-direcao-de-arte.md`, passo 6.3).
  - O teste de 5 s "vale também com o júri simulado" (passo 6.1, acréscimo 1).
- **Como baixa o teto.**
  - O único sinal que sobra é o do painel de modelos, que o próprio kit diz não igualar o humano (P1).
  - Uma escolha incomum que o público entenderia não tem prova contra o "não é típico" [I].
- **A evidência.** "O teste com cinco pessoas [...] não feito" (`notas.md`, seção 9, condutor, item 10). O observador do teste do desconhecido foi um agente (seção 7).
- **Lei/ética:**
  - escolha do Atlas;
  - a privacidade do teste (o convite, nenhum dado de saúde) fica.
- **A severidade:** média-alta.
- **O alívio:** a ferramenta do teste de 5 s e das palavras (G4), para fazer o teste em 30 minutos, presencialmente ou por chamada. Sem pessoa, o item fica "não feito", e não "feito pelo júri".
- **A marca:** C.

### P12 · A aprovação da direção tem um só olhar, que não é o de um designer

Já na 05, item 15, e na lacuna L17; na 00, 2.5.

- **A regra.** O caderno é aprovado por "Matheus Castro Oliveira de Luna Garcia ou outro sócio de desenvolvimento" (`01-roteiro-da-sessao.md`, etapa 4, "Porta"). A cliente entra só no rascunho.
- **Como baixa o teto.**
  - Uma direção ousada precisa de quem a sustente diante do cliente.
  - Sem contraditório de design na porta do caderno, a escolha tende ao que o painel propõe (P3) [I].
- **A evidência.** O condutor escolheu a combinação proposta pelos críticos (`direcao/README.md`).
- **Lei/ética:** escolha do Atlas.
- **A severidade:** média.
- **O alívio:** o designer externo de P1 lê o caderno antes da aprovação, e o parecer dele entra no caderno.
- **A marca:** I.

---

## 3. Os limitantes das ferramentas

### F1 · O desenho se faz em HTML e CSS pelo agente; o espaço de desenho livre nunca foi testado

- **A regra.**
  - As telas-chave se fazem "em HTML e CSS, em `direcao/caderno.html`, com o `app/identidade.css`". O desenho livre "pode passar pelo Penpot auto-hospedado, a testar" (`esteira/04-direcao-de-arte.md`, passo 6.1).
  - Sobre o Penpot: "Não testado nesta máquina" (`claude/ferramental.md`, seção 4).
- **Como baixa o teto.**
  - O que é fácil de escrever em código domina: a caixa, a grade e o título de um lado com a foto do outro.
  - A colagem, a sobreposição, o recorte livre e o gesto à mão custam mais, e por isso aparecem menos [I].
- **A evidência.** "As três aberturas repetem a mesma composição": o título no alto, à esquerda, e a peça à direita (`../2026-11-10-percepcao-premium/04-percepcao-e-lacunas.md`, B0).
- **Lei/ética:** escolha do Atlas. Manter as fotos da cliente na máquina (a vantagem do Penpot local) protege o direito de imagem e fica.
- **A severidade:** média-alta.
- **O alívio:**
  1. testar agora o Penpot, com o MCP dele, pela regra da seção 1 do `ferramental`;
  2. na N3, as miniaturas de P2 feitas em SVG livre, fora da grade, antes do HTML.
- **A marca:** C/I.

### F2 · O Figma ficou como espelho no plano Starter, e as ferramentas de movimento e de shader dele nunca passaram pela triagem

- **A regra.**
  - O Figma é "opcional desde 08.11.2026", no plano Starter: "3 total Figma Design [...] files" e "20 tool calls / month" (`claude/ferramental.md`, seção 2).
  - As ferramentas do servidor de movimento, de vídeo, de shader e de imagem (por exemplo `get_motion_context`, `export_video`, `create_shader`, `generate_image`) não aparecem em nenhum documento do kit [C, pela busca em `esteira/`, `claude/` e `qualidade/`].
- **Como baixa o teto.**
  - O condutor revê PDFs, sem uma tela comum para comentar e iterar à mão.
  - O kit não sabe se essas ferramentas aceleram o protótipo de movimento e a exploração da luz e da matéria [I].
- **A evidência.** O canal de aprovação do Figma parou no limite do plano (já na 05, item 12).
- **Lei/ética:**
  - escolha do Atlas (o custo);
  - levar as fotos da cliente a um servidor de terceiro pede a autorização dela, e isso fica.
- **A severidade:** média.
- **O alívio:**
  1. a triagem dessas ferramentas pela regra de `claude/ferramental.md`, seção 1, usando só material sem o rosto ou o lugar da cliente;
  2. orçar o plano pago, ou adotar o Penpot.
- **A marca:** C.

### F3 · A imagem gerada por IA fica vedada também na exploração interna, por ambiguidade

- **A regra.**
  - "Nenhuma imagem gerada por IA, em site de cliente ou de exemplo" (`esteira/08-imagem-e-fotografia.md`, seção 2.1).
  - Entre o que nunca entra: "ferramenta que gere imagem por IA **para o site** fora da exceção marcada" (`claude/ferramental.md`, seção 1).
  - Nenhum texto trata a imagem de estudo dentro do caderno interno.
  - A sessão planejada pelas telas usa "molduras provisórias, marcadas" (`esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 5).
- **Como baixa o teto.**
  - O júri e o condutor julgam caixas cinzentas onde entraria a capa de borda a borda.
  - A capa que os originais permitiriam nunca é vista antes de as fotos chegarem, e a direção se acomoda à foto que existe [I].
- **A evidência.**
  - "A imagem continua sem sangria [...] O teto do design segue preso aos originais" (`critico-2-combinada-4.md`).
  - O retrato de borda a borda foi avaliado só como estimativa, em "+0,12" (mesmo parecer).
- **Lei/ética:**
  - A vedação **no site** protege a verdade (o CDC, art. 37; a CFN 856/2026, art. 69) e **não se afrouxa**.
  - O uso **interno**, como estudo, é escolha do Atlas. A leitura de que a norma do conselho não alcança o estudo interno é inferência [I], A CONFIRMAR com Matheus Azevedo Abreu.
- **A severidade:** média.
- **O alívio:** a "imagem de estudo", com estas condições:
  - só no caderno interno;
  - marcada nos pixels ("estudo: não é foto");
  - nunca com o rosto, o corpo ou o lugar do cliente;
  - nunca enviada ao cliente como promessa;
  - usada só para planejar a sessão e para o júri ver o tipo de capa.
- **A marca:** C (a regra); I (a leitura legal).

### F4 · As premiadas se estudam pela primeira tela parada, e a ferramenta de estudo se perdeu

- **A regra.**
  - "Os scripts da medição de setembro se perderam [...]. Até haver ferramenta própria, mede-se pelo DevTools" (`esteira/12-inspiracao-e-referencias.md`, seção 6, item 2).
  - As referências deveriam ser capturadas pelo mesmo protocolo do site, com a tira e o vídeo (`qualidade/11-design-e-anti-ia.md`, seção 11.3, item 6).
  - O refcat, o catálogo de telas e fluxos usado no estudo de percepção, não está no kit [C, pela busca em `esteira/` e `claude/`].
- **Como baixa o teto.**
  - O que o júri premia além da capa não entra no quadro: a transição, a cena de rolagem, os "Elements" (o menu, a 404, o carregamento).
  - A ficha registra um princípio parado, e a direção herda esse limite (P4) [I].
- **A evidência.** Em `direcao/referencias/`, há 12 arquivos `*-1440.png`, só a primeira tela de cada referência (C, pela listagem). O estudo de percepção também capturou a 1440 × 900 (`04-percepcao-e-lacunas.md`, método).
- **Lei/ética:**
  - escolha do Atlas;
  - fica o respeito ao bloqueio de robôs e a guarda das capturas de terceiros fora do git (`12`, seção 6).
- **A severidade:** média.
- **O alívio:**
  1. uma ferramenta `estudar-referencia.mjs`: o vídeo e a tira da rolagem, as bibliotecas detectadas, o h1, as imagens e a primeira ação, a 1440 e a 390 px;
  2. o refcat e o Exa na lista do `ferramental`, com a citação da captura.
- **A marca:** C.

### F5 · O gerador de variantes (`/prototype`) só se chama à mão, tem a régua da interface de produto e nunca foi usado

- **A regra.**
  - `disable-model-invocation: true`.
  - "Every variant individually meets Emil Kowalski's standards — [...] sub-300ms UI motion".
  - Sem projeto, "a restrained default look" (`claude/skills/prototype/SKILL.md`).
  - O comando `/direcao-de-arte` não o cita (`claude/commands/direcao-de-arte.md`).
- **Como baixa o teto.**
  - A única ferramenta do kit feita para divergir não dispara na etapa que precisa de divergência.
  - Quando dispara, mede o momento da marca pela régua do componente de interface [I].
- **A evidência.** Nenhuma ocorrência de "prototype" em `direcao/`, em `registros/lapidacao.md` nem em `decisoes.md` (C, pela busca).
- **Lei/ética:** escolha do Atlas.
- **A severidade:** média-baixa.
- **O alívio:**
  1. o `/direcao-de-arte` pede ao condutor que chame `/prototype` na N3, para a capa e uma cena;
  2. a nota de precedência da habilidade libera a duração do roteiro de cena (`esteira/09-movimento.md`), e não só os 300 ms da interface.
- **A marca:** C.

### F6 · A metade geradora do Impeccable está prevista e não é chamada

- **A regra.**
  - O `new-work` "entra na etapa de direção de arte como gerador de candidatas", e `bolder` e `overdrive` entram no "o que acrescentar" (`qualidade/15-revisao-do-impeccable.md`, seções 1.3 e 2).
  - Os comandos não o mencionam (C, pela busca em `claude/commands/`).
- **Como baixa o teto.** A previsão fica no papel. O próprio documento diz que o kit "usava do Impeccable a metade que aponta [...] e não a que gera alternativas" (seção 1.2, item 3).
- **A evidência.** Nenhum uso registrado em `direcao/` nem em `registros/` (C, pela busca).
- **Lei/ética:** escolha do Atlas. Fica a regra de nenhum dado do cliente na chamada ao catálogo (LGPD; seção 1.1 de `15`).
- **A severidade:** média-baixa.
- **O alívio:** um passo explícito da N3 no `/direcao-de-arte`: o `new-work` só com o briefing anonimizado, e as candidatas dele entram no quadro de rotas.
- **A marca:** C.

### F7 · As ferramentas autorais pedem compra, e o fluxo de ilustração e de 3D encomendados não existe

Já na 00, seção 3, "A direção e o design", em parte.

- **A regra.**
  - Rive, Spline, Principle, Creative Cloud e Keyshape: "**O usuário:** pedem conta ou compra" (`claude/ferramental.md`, seção 1.1).
  - "Ilustração e 3D: ilustrador ou artista 3D, orçado e repassado ao cliente", sem fluxo (`esteira/12-inspiracao-e-referencias.md`, seção 8).
- **Como baixa o teto.**
  - O protótipo de movimento só se faz em código.
  - A ilustração, que a seção 3.7 de `12` aponta como um dos dois caminhos à criatividade acima de 8 sem 3D (a Maxima Therapy), fica fora do alcance [I].
- **A evidência.** Cinco peças de WebGL feitas e descartadas no site anterior (já na 05, item 4). Nenhuma ilustração encomendada.
- **Lei/ética:** escolha do Atlas.
- **A severidade:** média.
- **O alívio:**
  1. uma linha de orçamento de ferramentas e de encomenda por plano, decidida pelos sócios;
  2. o fluxo da ilustração encomendada, com o briefing a partir das telas.
- **A marca:** C.

### F8 · Faltam as ferramentas de medir com pessoas e de comentar a imagem

- **A regra.** As ferramentas da base e da régua não incluem nenhuma que monte o teste de 5 s e das palavras, nem a anotação do condutor sobre a tela. As listas de `base/ferramentas/` e `qualidade/regua/` foram conferidas.
- **Como baixa o teto.** O teste com o público e a crítica visual precisa do condutor ficam caros, e não se fazem (P11) [I].
- **A evidência.** O teste com cinco pessoas não foi feito (`notas.md`, seção 9). O condutor recebeu PDFs de 17 e 43 páginas (`direcao/README.md`).
- **Lei/ética:** escolha do Atlas. Fica a privacidade do teste: local, sem serviço de terceiro sem autorização (`esteira/04`, passo 6.3).
- **A severidade:** média.
- **O alívio:** G4 e G7, abaixo.
- **A marca:** C.

---

## 4. As lacunas do processo e das ferramentas

| # | A lacuna | De onde vem | Onde entraria | O esforço |
|---|---|---|---|---|
| G1 | **Um designer humano de fora** como quarto jurado e crítico de estúdio, por caderno no [C] e por amostragem nos outros planos | P1, P12 | `esteira/04`, passos 4 e 6.3; `qualidade/11`, seção 11.4 | Decisão e custo: dos sócios |
| G2 | **A fase de divergência antes da convergência:** dois a três conceitos, 20 a 30 miniaturas em cinza e a rota-desafiante | P2 | `esteira/04`, passos 4 e 5; o roteiro, N3 | Baixo na regra; o tempo por site não foi medido |
| G3 | **O júri sobre o protótipo navegável:** o caderno servido, o vídeo de cada momento, a interação pelo Playwright e a criatividade dada depois do movimento | P4 | `qualidade/11`, seções 11.3 e 11.6.3 | Baixo |
| G4 | **A ferramenta do teste de 5 s e das palavras:** um HTML local que mostra a capa por 5 s, sorteia as 20 palavras e grava as respostas sem nome | P11, F8 | `base/ferramentas/`; `esteira/04`, passo 6.3 | Baixo |
| G5 | **O estudo de referência em movimento** (`estudar-referencia.mjs`) e o refcat na lista do ferramental | F4 | `ferramentas/`; `esteira/12`, seção 6 | Médio |
| G6 | **A imagem de estudo (previs) com regra própria:** só no caderno interno, marcada, sem o rosto nem o lugar do cliente | F3 | `esteira/08`, seção 2.1; `claude/ferramental.md`, seção 1 | Baixo; o parecer de Matheus Azevedo Abreu |
| G7 | **Um espaço de desenho livre testado** (o Penpot com o MCP, ou o Figma pago), com a anotação do condutor sobre a tela | F1, F2, F8 | `claude/ferramental.md`, seções 2 e 4 | Médio |
| G8 | **O registro do ousado recusado:** cada proposta ousada, com o protótipo, quem a recusou e por quê, mostrada ao condutor no caderno | P3, P8 | `esteira/04`, passo 6.4 (uma página do caderno) | Baixo |
| G9 | **A ousadia aceita e os artefatos no briefing,** e a conversa de imersão no [C] | P10 | `esteira/02-briefing.md`, Bloco 6 e Bloco 7 | Baixo |
| G10 | **A pergunta de teto, separada do piso:** as âncoras de fora do nicho (Site do Mês e Site do Ano) e "o que levaria isto ao Site do Mês", sem a meta à vista do crítico | P5 | `qualidade/11`, seções 11.2, 11.6.3 e 11.8 | Baixo |
| G11 | **A melhoria emergente na construção,** pela comparação às cegas, sem parada a cada desvio | P7 | `01-roteiro-da-sessao.md`, N6, item 6; `03-da-identidade-ao-codigo.md`, seção 1, item 8 | Baixo |
| G12 | **A rodada de elevação antes da aprovação,** e a regra de voltar ao conceito depois de duas iterações dentro da margem | P8 | `qualidade/11`, seção 11.6.5; `esteira/04`, passo 6.3 | Baixo |
| G13 | **O orçamento de ferramentas e de encomenda** (ilustração, 3D, fotografia) por plano | F7 | `esteira/03-planos.md`; `claude/ferramental.md`, seção 1.1 | Decisão dos sócios |
| G14 | **Os chamados explícitos de `/prototype` e do `new-work`** no `/direcao-de-arte` | F5, F6 | `claude/commands/direcao-de-arte.md`, N3 | Baixo |
| G15 | **A persona do prompt de diretor de arte,** com a economia restrita ao código | P1 | `claude/prompt-modelo.md` | Baixo |

---

## 5. A contagem

| | C | C/I | I | Total |
|---|---|---|---|---|
| **O processo** (P1 a P12) | 4 (P5, P8, P9, P11) | 7 (P1, P2, P3, P4, P6, P7, P10) | 1 (P12) | 12 |
| **As ferramentas** (F1 a F8) | 6 (F2, F4, F5, F6, F7, F8) | 2 (F1; F3, em que a regra é C e a leitura legal, I) | 0 | 8 |
| **Ao todo** | **10** | **9** | **1** | **20 limitantes** e **15 lacunas** |

- **Os que tocam a revisão anterior:** P5, P6, P8, P9, P11 e P12, e em parte F2 e F7. Cada um vem marcado com o item de origem, e aqui trata só do efeito sobre o teto de design.
- **O que protege a lei e a ética, e não se afrouxa:**
  - a vedação da imagem de IA **no site** (F3);
  - o direito de imagem e a LGPD no que se colhe e no que vai a terceiros (P10, F2, F6);
  - a privacidade do teste com pessoas (P11, F8);
  - o respeito ao bloqueio de robôs no estudo de referências (F4);
  - a navegação convencional, pela usabilidade (P6).

  Todo o resto é escolha do Atlas.
- **O que não se conferiu:**
  - o modelo usado por cada crítico: os pareceres não o registram;
  - se as ferramentas de movimento, de shader e de imagem do servidor do Figma servem ao kit (não foram testadas);
  - o custo em horas das propostas: nenhuma foi estimada aqui.
