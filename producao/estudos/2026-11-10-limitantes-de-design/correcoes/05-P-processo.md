---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "As correções dos doze limitantes do processo de `../03-processo-e-ferramentas.md`, seção 2, no modelo de `MODELO.md`."
---

# As correções do processo: P1 a P12 (10.11.2026)

As correções dos doze limitantes do processo de `../03-processo-e-ferramentas.md`, seção 2, no modelo de `MODELO.md`. Nada foi aplicado ao kit; as peças, as ferramentas e os modelos ficam nas lacunas G1 a G15 e nos itens F1 a F8, e aqui se remete a eles pelo ID. A gravidade "média-alta" da frente aparece como "alta", salvo no P5, que caiu para "média" com o cegamento de 10.11.2026.

### P1 · Quem cria e quem julga são agentes do mesmo tipo, e a persona de quem cria é a de engenheiro

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `claude/prompt-modelo.md`, o prompt (o primeiro parágrafo) e a versão; `qualidade/11-design-e-anti-ia.md`, seção 11.4, itens 1 e 6 (novo), e seção 11.6, o cabeçalho de cada pedido; `esteira/04-direcao-de-arte.md`, passo 6.3, item 6; `esteira/19-o-padrao-atlas.md`, seção 8.5

#### Antes
"Você é engenheiro de software sênior e arquiteto de sistemas web, com foco em design de sites: decide a arquitetura, escreve o código e desenha a interface com o mesmo rigor. [...] A arquitetura é a menor que serve ao plano contratado" (`claude/prompt-modelo.md`, o prompt). "Quando o ambiente deixar escolher o modelo do subagente, pelo menos dois modelos diferentes no painel" (`qualidade/11-design-e-anti-ia.md`, seção 11.4, item 1). O efeito: a economia entra como virtude no mesmo papel que pede ousadia, e o juiz, do mesmo tipo que o criador, tende a premiar o que esse tipo faz bem e a não ver o que nenhum dos dois imagina.

#### Depois
**1. A persona** (o texto entra pela peça G15). O primeiro parágrafo do prompt passa a ser:

> "Você é diretor de arte e designer de interação sênior, e também escreve o código do site. A direção nasce do negócio e do ponto de vista deste cliente e das referências premiadas do quadro do projeto; o código a executa. A economia vale para o código e para a arquitetura: a menor que serve ao plano contratado, nenhuma abstração antes de três usos e nenhuma dependência fora da lista aprovada sem pedido (producao/esteira/13-tecnologia-e-estrutura.md, seção 10.0). Ela nunca vale para a direção: ali, a pergunta é o que levaria cada tela ao nível das referências-alvo, e não o que a simplifica. A direção de arte é a etapa de maior esforço: nenhuma linha de código do site antes do caderno aprovado (producao/esteira/00-principios.md, seção 7.1)."

A versão do prompt sobe para 2.2, com a razão.

**2. O painel, em `qualidade/11-design-e-anti-ia.md`, seção 11.4:**

> "1. [...] **Duas famílias de modelo, sempre que houver acesso a mais de uma** (por exemplo, pelo parâmetro de modelo do subagente ou por uma segunda conta autorizada pelos sócios): pelo menos um dos três críticos é de outra família. Todo parecer abre com a linha 'Modelo: <nome e versão>'. Sem acesso, o registro da rodada diz 'uma família só', e a faixa do painel se lê com essa ressalva."
>
> "6. **Quem julga não sabe de onde veio a solução.** O pedido ao crítico (11.6) não diz se a tela, a rota ou a troca veio de quem desenhou, de um crítico anterior ou do condutor, nem cita o parecer de outro crítico. O subagente que propôs uma solução nunca é reaproveitado para julgá-la: cada rodada usa agentes novos."

**3. O olhar humano de fora:** o designer externo, como quarto jurado e crítico de estúdio, entra pela lacuna G1, com a regra de uso de P12. Esta correção fixa só onde ele entra no painel: o parecer dele vai ao lado da nota do painel, sem entrar na média, e prevalece sobre o painel como "proposta de direção" ao condutor (seção 11.5, item 2).

- **Por que melhora:** tira a "convergência distributiva" de dois pontos ao mesmo tempo (`esteira/00-principios.md`, seção 7): quem cria passa a ter o papel de quem faz direção, e quem julga deixa de reconhecer a própria família. Sobe a criatividade (20) e o design (40), pelo conceito da peça-assinatura e do mundo da marca, que pedem a pergunta de teto, e não a de economia. O risco é medido: os juízes de linguagem favorecem o que eles próprios geram, e a força dessa preferência cresce com a capacidade de se reconhecer (Panickssery, Bowman e Feng, NeurIPS 2024, https://arxiv.org/abs/2404.13076) [V, nesta pesquisa]; o kit já cita o painel de famílias diferentes como de menos viés (Verga et al., 2024) [V].
- **Referência premiada:** — (a correção é do método de julgamento, e não de uma tela).
- **Conformidade:** nada da lei muda. Se a segunda família for de outro fornecedor, as capturas com o rosto e o lugar da cliente só vão a ele com a autorização dela e com o parecer de Matheus Azevedo Abreu (o direito de imagem, Código Civil, art. 20; a LGPD, o compartilhamento com terceiro). Sem isso, o crítico de outra família recebe só as telas sem rosto.
- **Custo e risco:** pequeno na persona e na regra de cegamento (texto, nenhum agente a mais); médio na segunda família, que pode pedir conta própria. O designer de fora depende de G1 e de P12. Mede-se depois: a faixa do painel e o desvio de calibração por família, registrados em três rodadas, para saber se a segunda família abre a faixa (sinal de viés corrigido) ou só a dispersa.
- **Decisão de:** o condutor (a persona e o cegamento); os sócios (a conta de outra família e o designer de fora); Matheus Azevedo Abreu (jurídico) sobre o envio das capturas a outro fornecedor

### P2 · Um conceito só, e as rotas como "leituras" dele, feitas num dia

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `esteira/04-direcao-de-arte.md`, passo 4 ("O conceito" e "As rotas") e passo 5; `01-roteiro-da-sessao.md`, etapa 4, N3, itens 2 e 4; `claude/commands/direcao-de-arte.md`, N3; `qualidade/11-design-e-anti-ia.md`, seção 12, item 1

#### Antes
"As rotas. De duas a três leituras diferentes do conceito ([E] duas; [P][C] três), cada uma com a sua frase e o seu quadro (passo 3.2)." (`esteira/04-direcao-de-arte.md`, passo 4). No cronograma, a linha "D+1" da N3 entrega "As rotas em PDF; a rota escolhida" (`01-roteiro-da-sessao.md`, seção 3). O efeito: a ideia central se escolhe em texto, antes de qualquer desenho, e a alternativa realmente ousada, que seria outro conceito, nunca chega à tela; as três rotas de 09.11.2026 ficaram numa faixa de 0,3 no júri.

#### Depois
**O passo 4 passa a abrir assim:**

> "**Os conceitos, e uma rota por conceito.** Cada rota é um conceito próprio, e não uma leitura de um conceito comum: o mundo da marca numa frase (`19-o-padrao-atlas.md`, seção 3), saída do negócio e do quadro de referências, com a referência de onde partiu e **a aposta**, numa linha: o que esta rota arrisca e o que ela ganha se der certo. [E] duas rotas; [P][C] três.
>
> **A rota-desafiante** ([P][C]; no [E], quando o condutor pedir): uma das rotas é 'a que o nicho nunca fez': nenhuma das referências do nicho no quadro do projeto tem a capa, o sistema de fundo ou a peça dela. Ela cumpre a norma do conselho, a lei e a navegação convencional como as outras; o que ela quebra é só o hábito do ramo.
>
> **As miniaturas antes dos style tiles.** Antes de escolher quais conceitos viram style tile, quem desenha faz de 20 a 30 miniaturas em cinza (a capa e uma cena de cada conceito candidato, a 360 × 225 px, só valor e massa, sem cor nem texto real), em SVG ou HTML livre, fora da grade (F1), numa página do caderno (`direcao/miniaturas.html`). Delas saem os dois ou três conceitos que viram rota: os mais distantes entre si, e não os mais seguros. As miniaturas descartadas ficam na página, com o motivo.
>
> **A rota escolhida se desdobra na N4:** as variações da rota escolhida (a escala, o corte, a luz) se resolvem nas telas-chave, e não na N3."

A conferência do item 1 da seção 12 de `qualidade/11` ganha: "as rotas têm conceitos diferentes (a frase do mundo não se repete), e uma delas é a desafiante, no [P] e no [C]". A peça (a página das miniaturas e o modelo da aposta) é a lacuna G2.

Alternativa: manter um conceito por site, mas abrir a N3 com dois ou três conceitos numa parada própria do condutor, e só então as rotas como leituras do escolhido. Custa uma parada a mais e meio dia no cronograma.

- **Por que melhora:** a divergência passa a ocorrer antes da convergência, quando ainda é barata (a miniatura em cinza custa minutos; a tela acabada, horas), e o júri passa a escolher entre ideias, e não entre peles da mesma ideia. Sobe a criatividade (20), que acima de 8 pede "um conceito único, tirado do negócio, que vira um mundo que se percorre" (`esteira/12-inspiracao-e-referencias.md`, seção 3.7). Usa o mundo da marca, os tipos de capa (um por rota, já no passo 4) e o fundo com tarefa. A evidência experimental: quem prototipa em paralelo, e recebe a crítica sobre várias alternativas de uma vez, chega a resultados melhores e mais diversos que quem refina uma em série (Dow et al., TOCHI 2010, https://dl.acm.org/doi/10.1145/1879831.1879836) [V, nesta pesquisa].
- **Referência premiada:** o Dogstudio, no KIKK Festival, voltou da primeira fase "with five different tracks, including more arty stuff, different kinds of illustrations, macro photography, 3D environments", e a escolhida foi a menos óbvia (https://www.awwwards.com/weird-science-another-kikk-festival-case-study-by-dogstudio.html) [V o texto; NV o prêmio]; o Studio 28K, no Carlos Alcaraz (indicado ao Site do Mês, pelo próprio estudo de caso), descartou duas direções boas e "went back to the drawing board" até achar o ângulo (https://www.awwwards.com/28k-making-carlos-alcaraz.html) [V].
- **Conformidade:** a rota-desafiante quebra o hábito do nicho, nunca a norma: a CFN 599/2018 e as vedações do `nichos/<nicho>.md`, a acessibilidade e a navegação convencional (`esteira/04-direcao-de-arte.md`, seção 1, "a regra de ouro") ficam iguais para as três rotas.
- **Custo e risco:** pequeno a médio; nenhum agente a mais, de duas a três horas a mais na N3 [I, sem medida], que P9 acomoda. Depende de P9 (o tempo da N3) e de G2 (a peça); conversa com F1 (as miniaturas fora da grade). Mede-se depois: a distância entre as rotas (a semelhança perceptual entre as capas, pela automação do teste de unicidade, `esteira/04-direcao-de-arte.md`, passo 9) e a faixa da nota do júri entre elas, que deve abrir além dos 0,3 de 09.11.2026.
- **Decisão de:** o condutor

### P3 · A combinação de rotas e o consenso dos críticos levam à média

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `esteira/04-direcao-de-arte.md`, passo 5 ("A rota escolhida") e passo 6.3, item 6; `qualidade/11-design-e-anti-ia.md`, seção 11.6.5 (a síntese, itens 2 e 7 novo); `esteira/04-direcao-de-arte.md`, passo 6.4 (a página do ousado recusado, G8)

#### Antes
"Só conta a preferência que se repete nas duas ordens [...]. A retirada passa se pelo menos dois dos três preferem o depois nas duas ordens" (`qualidade/11-design-e-anti-ia.md`, seção 11.6.4); o júri da N3 diz "o que manter, o que acrescentar e o que tirar" (`esteira/04-direcao-de-arte.md`, passo 6.3, item 6). [lacuna: nenhuma regra trata a mistura de rotas nem o elemento que divide o painel]. O efeito: o elemento ousado, que por natureza divide, fica parado ou sai, enquanto o que todos aceitam entra; e a combinação de três rotas faz a média das identidades.

#### Depois
**No passo 5, depois de "A rota escolhida entra no `identidade.md`":**

> "**A rota não se mistura.** Tomar de outra rota uma peça só (uma cor, uma luz, um componente) é ajuste da escolhida e se registra. Tomar duas peças ou mais, ou a espinha de uma e o sistema de outra, é **uma rota nova**: ela ganha a sua frase de conceito e a sua aposta (P2), passa sozinha pelo júri e vai ao condutor ao lado das rotas de origem, com as três capas lado a lado. A combinação proposta pelos críticos é proposta, e não recomendação: o condutor a vê como mais uma rota."

**Na síntese (`qualidade/11`, seção 11.6.5), item 2 reescrito e item 7 novo:**

> "2. [...] O que só um crítico propôs, e os outros não comentaram, não é discordância: confere-se nas capturas e pode entrar, pela regra das fichas. **Discordância** é quando um crítico propõe e outro pede o contrário, ou quando a faixa de criatividade passa de 2 pontos sobre o mesmo elemento."
>
> "7. **O polarizador.** O elemento que divide o painel não sai nem fica parado à espera: vai ao condutor como polarizador, numa página do caderno (a do ousado recusado, G8), com o protótipo do elemento (a tela com ele e sem ele), a defesa de quem o propôs e o argumento de quem o recusa, em uma frase cada. Quando houver pessoas para o teste de 5 s (P11), elas veem as duas versões, em ordem sorteada, e o resultado vai à página. O condutor decide; a decisão e o motivo vão ao `decisoes.md`."

**O advogado da ousadia:** não entra como um dos três jurados, para não enviesar a nota calibrada. Ele é o papel da rodada de elevação (G12), uma vez por caderno, como diz P8.

- **Por que melhora:** a escolha da direção deixa de ser a interseção dos gostos e passa a ser uma decisão com a ousadia à vista; o júri continua a dar a nota, e a nota continua calibrada. Sobe a criatividade (20) e protege a estratégia de cor e a peça-assinatura de virarem a média de três. Usa a ficha da troca, a repetição como sistema (uma rota, um mundo) e o "menos é mais" (uma ideia por site). A rejeição do criativo sob incerteza é medida: quem quer reduzir a incerteza rejeita a ideia criativa e chega a não reconhecê-la (Mueller, Melwani e Goncalo, Psychological Science, 2012, https://doi.org/10.1177/0956797611421018) [V, nesta pesquisa]. O júri real também tira os extremos ("the 3 jury scores furthest from the average", https://www.awwwards.com/about-evaluation/) [V]: por isso o polarizador não muda a conta da nota, e sim o caminho até a decisão.
- **Referência premiada:** —
- **Conformidade:** o polarizador só sobe ao condutor se cumprir a norma, a lei e a WCAG 2.2 AA; elemento que fere a norma não é polarizador, é defeito, e sai pela regra de sempre (seção 11.5, item 2).
- **Custo e risco:** pequeno; nenhum agente a mais (a síntese já existe), uma página no caderno e, quando houver polarizador, o protótipo dele (de uma a duas horas [I]). Depende de G8 (a página), de G12 (o advogado) e de P11 (o teste com pessoas). O risco é o polarizador virar desculpa para não decidir: no máximo três por caderno, os de maior faixa. Mede-se depois: quantos polarizadores o condutor aceitou, e a nota de criatividade das rotas que os tinham.
- **Decisão de:** o condutor

### P4 · O júri julga imagens paradas; o movimento chega em tira de quadros, e o vídeo vai só ao condutor

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `qualidade/11-design-e-anti-ia.md`, seção 11.3, item 4, e seção 11.6.3 (o pedido do painel); `esteira/04-direcao-de-arte.md`, seção 2 (a tabela, linha "Protótipo de movimento"), passos 6.2 e 6.3, item 6; `01-roteiro-da-sessao.md`, etapa 4, N5 e "O fecho"

#### Antes
"A tira de quadros de cada transição e de cada cena ligada à rolagem (um quadro a cada 100 a 200 ms, rolando no ritmo de uma pessoa), para os críticos; e o vídeo da rolagem de cada página (o `recordVideo` do Playwright), para o condutor." (`qualidade/11-design-e-anti-ia.md`, seção 11.3, item 4). O júri da N3 e da N4 "pontuam as telas" (`esteira/04-direcao-de-arte.md`, passo 6.3, item 6), e o protótipo do [E] é "O momento da capa" (seção 2). O efeito: o "mundo que se percorre", que leva a criatividade acima de 8, não se lê numa imagem parada, e o painel otimiza o que a captura mostra (o recorte, o pixel de sobreposição).

#### Depois
**O objeto do júri passa a ser o caderno servido** (a peça e o pedido completos são a lacuna G3). Na seção 11.3, o item 4 passa a:

> "4. **O movimento, visto e tocado.** O crítico não vê vídeo: o modelo lê imagens, e não o arquivo `.webm`. Por isso:
> - **a tira de quadros densa** de cada momento do roteiro de movimento (o momento-assinatura, cada transição, cada cena ligada à rolagem): um quadro a cada 100 ms no momento-assinatura e a cada 150 a 200 ms no resto, até 16 quadros por tira, numa folha só por momento (`fotografar.mjs --quadros`), com o tempo de cada quadro escrito;
> - **a navegação pelo crítico:** com o caderno servido (`npm run direcao -- --servir=<porta>`) ou o site servido, cada crítico do painel abre a página pelo Playwright e faz, no mínimo: a rolagem inteira da página no ritmo de uma pessoa; o ponteiro sobre a ação principal e sobre a peça-assinatura; o Tab da primeira tela até a ação; uma largura de 1920 px e uma de 390 px. Ele captura o que viu e diz, no parecer, o que só apareceu na navegação;
> - **o vídeo** continua para as pessoas: o condutor, o designer de fora (G1) e o teste com o público (P11).
>
> A troca, e não a soma: com a navegação, as capturas paradas do pedido caem para uma por tela-chave e a página inteira, para o pedido caber na janela de contexto do crítico."

No pedido do painel (seção 11.6.3), antes de "Entregue:":

> "Antes das notas, navegue o caderno (ou o site) servido em <endereço>, pelo Playwright, nos cinco gestos acima. **A nota de criatividade só se dá depois de ver as tiras do momento-assinatura e das transições e de navegar a página**; a de usabilidade, depois do Tab e da largura de 390 px."

Na tabela da seção 2 de `esteira/04`, o protótipo de movimento passa a: [E] "O momento da capa e uma transição"; [P] e [C] como estão.

- **Por que melhora:** o painel passa a julgar o que o júri real julga, o site vivo, e não a captura dele; o momento de cada página, os tokens de movimento e a peça-assinatura entram na nota de criatividade (20) e de design (40), e a usabilidade (30) deixa de ser dada de olho. Tira o incentivo de otimizar o pixel de sobreposição. O júri real recebe o endereço do site, e não imagens (https://www.awwwards.com/about-evaluation/, "Submit Your Site") [V]; um jurado escreve: "I score on real devices" (Hon Tran, https://www.hontran.dev/blog/how-to-win-an-awwwards-site-of-the-day) [O].
- **Referência premiada:** o Exo Ape, Site do Mês de maio de 2022 no Awwwards (https://www.awwwards.com/exo-ape-wins-site-of-the-month-may-2022.html): "we start exploring motion concepts early in the process [...] to get UX, design and development on the same page" [V, nesta pesquisa]. É o protótipo de movimento antes da execução, julgado em movimento.
- **Conformidade:** a navegação pelo crítico confere também a versão com movimento reduzido (`reducedMotion: "reduce"`), que entra na tira; a pausa do que se move sozinho e o foco visível passam a ser vistos, e não só declarados. As capturas seguem fora do git, em `material/`.
- **Custo e risco:** médio. A navegação acrescenta chamadas de ferramenta e imagens a cada crítico (o número a registrar na primeira rodada; a revisão de 10.11.2026 mediu de 409.768 a 426.159 tokens por subagente de leitura pesada, sem navegação). A regra "a troca, e não a soma" segura o total; o risco é o crítico estourar a janela de contexto (`../../2026-11-10-limitantes/00-relatorio.md`, seção 2.6). O [E] ganha uma transição no protótipo (de uma a duas horas [I]). Depende de G3. Mede-se depois: os tokens e o tempo por crítico, e se a criatividade do painel se separa da do design (hoje andam juntas).
- **Decisão de:** o condutor

### P5 · A meta conhecida vira alvo, e o alvo é o teto do nicho, e não o dos premiados

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `qualidade/11-design-e-anti-ia.md`, seção 11.6.3 (item 9 novo do pedido do painel) e seção 11.8 (regra 6 nova); `esteira/12-inspiracao-e-referencias.md`, seção 3.7 ("O que leva a criatividade acima de 8"); `qualidade/14-ciclo-de-qa.md`, seção 3, item 11

#### Antes
"Os críticos leem a seção 11.2 e `../esteira/12-inspiracao-e-referencias.md`, seções 3.6 e 3.7, que não trazem meta nem nota anterior; nunca esta seção [...]" (`qualidade/11-design-e-anti-ia.md`, seção 11.8, regra 5, de 10.11.2026). A meta mais alta do kit é "7,7 | 9 | O melhor Site do Dia de saúde verificado" (seção 11.8, regra 1), a do caderno e da publicação do Completo (regra 2), e o painel entrega "O que acrescentar: as cinco adições de maior ganho" (seção 11.6.3, item 6). O efeito: o cegamento resolveu o crítico que conhecia a meta, mas a meta continua a ser o teto do nicho, e nada no processo pergunta o que faltaria para o Site do Mês, ou para o nível de fora do nicho.

#### Depois
**No pedido do painel (seção 11.6.3), um item 9** (o texto pronto e a página do registro são a lacuna G10):

> "9. **A pergunta de teto**, separada das notas e sem nenhuma meta: o que, nesta direção, a separa das âncoras de criatividade 8 ou mais da seção 11.2 (o Son Daven, o Maxima Therapy, o Why Zero e o Lando Norris)? Diga as três distâncias maiores, cada uma com a mudança que a fecharia, a cena, o critério que subiria e o que a mudança custaria (uma tela, uma técnica, um material que o cliente teria de dar). Separe o que cabe na direção aprovada do que pediria outra direção."

**Na seção 11.8, a regra 6:**

> "**Regra 6 · o piso, a meta e o teto.** A meta (regra 2) decide a porta; o teto não decide nada, mas se registra. Em toda rodada do caderno e da construção, a síntese anota, ao lado da nota do painel, a distância até o teto: a criatividade do painel contra 8 (a faixa dos Sites do Mês de criatividade alta, `../esteira/12-inspiracao-e-referencias.md`, seção 3.7) e as três distâncias da pergunta de teto. No [C], com a meta atingida na margem e a criatividade abaixo de 8, a próxima rodada do caderno é a de elevação (G12), e não a parada: uma vez só, dentro do teto da regra 4."

Em `esteira/12`, seção 3.7, depois de "O que leva a criatividade acima de 8": "O painel responde a isto em toda rodada, pela pergunta de teto (`../qualidade/11-design-e-anti-ia.md`, seção 11.6.3, item 9), sem saber a meta."

- **Por que melhora:** o piso e a meta continuam a proteger o prazo (a regra de parada de 10.11.2026 fica), e o processo ganha uma pergunta que olha para cima, com âncoras de fora do nicho. A meta deixa de ser ao mesmo tempo o piso e o fim. Sobe a criatividade (20), pelo conceito do "mundo que se percorre" (`esteira/12`, seção 3.7) e da peça-assinatura. A pergunta aberta, feita sem a meta, também evita que o crítico calibre a resposta ao limiar, o que o cegamento já protege na nota.
- **Referência premiada:** as âncoras já conferidas no kit (`qualidade/11`, seção 11.2) [V]: o Maxima Therapy, Site do Dia de 07.04.2026, criatividade 8,12, um mundo de ilustração em terapia; o Son Daven, Site do Mês, 8,15; o Lando Norris, Site do Ano de 2025, 8,71.
- **Conformidade:** a pergunta de teto não autoriza o que a norma veda: a distância que só se fecharia com depoimento, promessa de resultado ou imagem de paciente se registra como "fechada pela norma" e não vira proposta. O cegamento da regra 5 fica: a pergunta não traz número de meta.
- **Custo e risco:** pequeno; um item a mais no parecer de cada crítico (sem agente novo) e uma linha na síntese. A rodada de elevação no [C] custa uma rodada do painel (três agentes) e os protótipos dela, e depende de G12 e de P8. O risco é a pergunta de teto reabrir a direção a cada rodada: por isso o que pede outra direção vai separado, como proposta de direção (seção 11.5). Mede-se depois: se a criatividade do painel sobe depois da rodada de elevação, contra a faixa do painel.
- **Decisão de:** o condutor

### P6 · A varredura anti-IA e a regra do "familiar" chegam cedo demais

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `claude/prompt-modelo.md`, `<design_e_engenharia>`; `qualidade/11-design-e-anti-ia.md`, seção 1 ("O que não é objetivo") e seção 2 (a primeira linha da tabela); `esteira/04-direcao-de-arte.md`, seção 5 (a introdução) e passo 4

#### Antes
"Sobre o primeiro resultado de cada etapa visual, nomeie as marcas que encontrar contra a lista do kit e registre-as no identidade.md." (`claude/prompt-modelo.md`, `<design_e_engenharia>`). "O que não é objetivo. Ser estranho. A primeira impressão (17 a 50 ms) favorece o simples e o familiar (Tuch et al., 2012 [...]). A estrutura e a navegação seguem a convenção." (`qualidade/11-design-e-anti-ia.md`, seção 1). O efeito: a autocensura começa nas miniaturas e nas rotas, antes de a ideia amadurecer, e a prototipicidade, que vale para a estrutura, é lida também na camada da marca.

#### Depois
**No prompt, a frase passa a:**

> "Na N3, cada escolha das rotas diz a sua origem (o negócio, o mundo físico, a marca do cliente, a referência e o princípio tirado dela); a varredura das marcas de IA contra a lista do kit começa nas telas-chave da rota escolhida (N4), e o resultado vai ao identidade.md."

**Em `qualidade/11`, seção 1, o parágrafo "O que não é objetivo" passa a:**

> "**O que não é objetivo: o estranho na estrutura.** A primeira impressão (17 a 50 ms) favorece o site que se parece com um site do gênero na estrutura e na navegação (Tuch et al., 2012) [FU]: o menu no alto, a ação à vista, o rodapé com o contato. Essa prototipicidade vale para onde as coisas ficam. **Na camada da marca** (o tipo, a cor, a fotografia, o texto, a composição de cada cena e o momento-assinatura), o critério é a criatividade da régua do júri (seção 11.2), em que 9 e 10 são 'uma ideia que o nicho nunca viu': ali, o familiar por omissão é a marca de IA, e o incomum com origem na marca é a assinatura."

**Na seção 2, a primeira linha** passa a dizer "Fim de cada passe de design, **a partir das telas-chave (N4)**"; na N3, vale só a pergunta da origem. **Em `esteira/04`, seção 5,** a introdução ganha: "A tabela se aplica às telas-chave da rota escolhida (N4) e à construção; nas miniaturas e nas rotas da N3, cada escolha diz a origem, e a tabela não poda."

- **Por que melhora:** a ideia chega a ser desenhada antes de ser julgada, o que a divergência de P2 pede; a varredura continua, no momento em que ela acha a escolha por omissão, e não a ideia em formação. Sobe a criatividade (20) sem tocar a usabilidade (30), porque a convenção da navegação fica. Usa o mundo da marca, a ficha da troca (na N4) e a rota-desafiante (P2). Desfaz a contradição entre a seção 1 e a rubrica da criatividade.
- **Referência premiada:** —
- **Conformidade:** a navegação convencional fica, porque protege a usabilidade e a acessibilidade (WCAG 2.2 AA, `esteira/16-acessibilidade.md`); os vedados de fato da seção 5 de `esteira/04` (a paleta do Atlas, a imagem que engana, o que a norma veda) valem desde a N3, porque são lei ou verdade, e não gosto.
- **Custo e risco:** pequeno; texto, nenhum agente. O risco é uma rota da N3 levar uma marca de peso alto até a N4: o teste do prompt parecido (passo 7) e a varredura a pegam ali, antes do caderno. Mede-se depois: quantas marcas de peso alto a varredura da N4 acha na rota escolhida, contra o caderno de 09.11.2026.
- **Decisão de:** o condutor

### P7 · A fidelidade às telas congela a direção no que um PNG mostra

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `01-roteiro-da-sessao.md`, etapa 6, N6, itens 6 e 8; `03-da-identidade-ao-codigo.md`, seção 1, item 8; `claude/commands/construir.md`, a introdução e o item 6; `esteira/00-principios.md`, seção 7.1, item 4

#### Antes
"O que se afastar da tela aprovada (uma cor, um corte, uma cena) vai ao condutor antes de ficar." (`01-roteiro-da-sessao.md`, etapa 6, N6, item 6; o mesmo em `claude/commands/construir.md` e em `03-da-identidade-ao-codigo.md`, seção 1, item 8). O efeito: o que só se descobre construindo (a interação, a escala acima de 1440, o ritmo da rolagem, o acaso feliz do código) não tem canal de entrada a não ser o desvio, e o teto fica no nível do desenho parado.

#### Depois
**O item 6 da N6 passa a ter duas vias** (o protocolo e o registro são a lacuna G11):

> "O que se afastar da tela aprovada segue uma de duas vias:
> 1. **O desvio** (a construção não alcançou a tela, ou mudou o que é **invariante da direção**: o conceito, a paleta e os papéis da cor, as famílias e a escala, o mapa de valor, a peça-assinatura e a lista 'Decidido'): vai ao condutor antes de ficar, como hoje.
> 2. **A melhoria emergente** (a versão construída faz melhor o que a tela pedia, sem tocar os invariantes: a interação que a tela não mostrava, a composição a 1920 px, o ritmo da rolagem, o detalhe de um estado): entra se a comparação às cegas (`qualidade/11-design-e-anti-ia.md`, seção 11.6.4) a preferir nas duas ordens, por dois dos três críticos, contra a tela aprovada. Fica no `decisoes.md` e em `registros/lapidacao.md`, com a tela, a captura e o resultado da comparação, e o condutor a vê **em lote na porta da mesa** (item 8), sem parada a cada caso. Ele pode desfazê-la ali.
>
> As melhorias de uma página vão à comparação num lote só: um pedido por crítico, com os pares de todas elas."

No item 8 (a porta da mesa), acrescenta-se: "a lista das melhorias emergentes, com o antes e o depois, que o condutor confirma ou desfaz". Em `esteira/00-principios.md`, seção 7.1, item 4: "O que se afastar delas volta ao condutor antes de ficar, salvo a melhoria emergente, provada às cegas e confirmada na porta da mesa (`../01-roteiro-da-sessao.md`, etapa 6, N6, item 6)."

- **Por que melhora:** a construção deixa de ser só cópia do PNG e passa a poder elevar a direção dentro dela, com prova e sem a deriva das 19 rodadas (os invariantes e a lista "Decidido" seguram o conceito). Menos paradas do condutor dentro das 24 horas. Sobe o design (40) e a usabilidade (30), no que o PNG não mostra: a interface desenhada para a marca, os tokens de movimento, o momento de cada página.
- **Referência premiada:** o Studio 28K, no Carlos Alcaraz (indicado ao Site do Mês): "Keeping the book open and the designs flexible enables the story to evolve beyond the original draft while staying true to the concept and intended design" (https://www.awwwards.com/28k-making-carlos-alcaraz.html) [V, nesta pesquisa].
- **Conformidade:** a melhoria emergente passa pela régua, pela régua dos quadros e pela fidelidade da escala como qualquer página; nada que toque a norma, a acessibilidade ou o direito de imagem (o corte de uma foto com o rosto da cliente, por exemplo, segue a regra de `esteira/08-imagem-e-fotografia.md`, seção 5.1) entra por esta via.
- **Custo e risco:** pequeno a médio; cada lote custa uma comparação do painel (três críticos, nas duas ordens: seis respostas, ou três se cada crítico vê as duas ordens no mesmo pedido). O risco é a deriva voltar disfarçada de melhoria: os invariantes e a confirmação na porta da mesa a contêm. Depende de G11. Mede-se depois: quantas melhorias o condutor confirmou e quantas desfez, e a fidelidade das âncoras (`conferir-fidelidade.mjs`) nas que ficaram.
- **Decisão de:** o condutor

### P8 · Depois da aprovação, não há caminho de volta ao conceito, só polimento em micropassos

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `qualidade/11-design-e-anti-ia.md`, seção 11.6.5 (o passo 3.1 novo da rodada) e seção 11.8, regra 4, item 3; `esteira/04-direcao-de-arte.md`, passo 6.3 (o item 7 novo) e passo 6.4 (a página da elevação); `qualidade/15-revisao-do-impeccable.md`, seção 1.3

#### Antes
"A rodada persegue a direção, e não a nota." (`qualidade/11-design-e-anti-ia.md`, seção 11.5, item 3). "Ao parar sem a meta: acima do piso, o condutor escolhe entre o envio com ressalva e uma rodada a mais, uma só." (seção 11.8, regra 4, item 3). `bolder` e `overdrive` entram "dentro da direção aprovada; a mudança de direção continua indo ao condutor" (`qualidade/15-revisao-do-impeccable.md`, seção 1.3). O efeito: o teto de criatividade se decide inteiro entre a N3 e a N4 e, depois, só se refina; na direção combinada, a nota foi 7,51, 7,64, 7,67 e 7,72, com a criatividade plana.

#### Depois
**A rodada de elevação** (o pedido pronto e a página do caderno são a lacuna G12). No passo 6.3 de `esteira/04`, um item 7:

> "7. **A rodada de elevação, uma por caderno, antes da aprovação.** Na última rodada do painel, cada crítico entrega, além das notas, **uma única mudança ousada**: a que ele defenderia diante do cliente, que muda o que a rota arrisca (a capa, a peça-assinatura, o sistema de fundo, o mundo de uma cena), com a referência que a mostra e o critério que subiria. Um dos três recebe o papel de advogado da ousadia (P3): a mudança dele é a mais distante da rota que ele conseguir defender dentro da norma. Quem desenha faz o protótipo das três (a tela com a mudança, e a tira, se for movimento), e elas vão ao condutor numa página do caderno, 'A elevação', ao lado da rota como está. O condutor escolhe nenhuma, uma ou mais; as recusadas vão à página do ousado recusado (G8)."

**Em `qualidade/11`, seção 11.8, regra 4, item 3,** passa a:

> "3. **Ao parar sem a meta:** acima do piso, o condutor escolhe entre o envio com ressalva, uma rodada a mais, uma só, e, **quando o relatório disser que o que sobe o teto é a direção** (item 2), a volta ao conceito: a rota-desafiante da N3 (P2), ou a mudança da rodada de elevação, desenhada nas telas-chave e julgada numa rodada. A volta ao conceito conta no teto de rodadas do caderno."

Na construção, nada muda no polimento: a proposta de direção continua indo ao condutor (seção 11.5). A diferença é que a ousadia tem uma hora marcada antes da aprovação, e uma saída quando o polimento estaciona.

- **Por que melhora:** troca o congelamento por uma janela controlada de ousadia, sem reabrir a deriva das 19 rodadas: uma vez por caderno, com protótipo, e com o condutor decidindo. Sobe a criatividade (20) onde ela estacionou. Usa a peça-assinatura, a ficha da troca (a mudança vem com a referência e o ganho), o "não basta retirar" (`esteira/00-principios.md`, seção 7.1, item 6) e a regra de parada de 10.11.2026, que passa a oferecer a direção como saída, e não só a ressalva.
- **Referência premiada:** —
- **Conformidade:** a mudança ousada cumpre a norma do conselho, a lei, a WCAG 2.2 AA e o movimento reduzido como a rota; a que não cumpre não chega ao condutor.
- **Custo e risco:** médio; nenhum agente a mais (as três mudanças saem da rodada do painel que já existe), três protótipos por caderno (de duas a seis horas [I], sem medida) e nenhuma parada nova (a página vai junto da aprovação). A volta ao conceito custa uma rodada do painel e as telas da rota-desafiante, dentro do teto de três rodadas da regra 4. Depende de G12, de G8 e de P2 (a rota-desafiante pronta). Mede-se depois: a criatividade do painel antes e depois da elevação, contra a faixa do painel, e quantas mudanças o condutor aceitou.
- **Decisão de:** o condutor

### P9 · O tempo de design comprimido onde o teto se decide: a N3, o celular e a sessão de fotos

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `01-roteiro-da-sessao.md`, seção 3 (a tabela) e etapa 4 ("O prazo"); `esteira/01-processo.md`, seção 3; `esteira/04-direcao-de-arte.md`, seção 2 (a tabela, linha "Telas-chave da mesa") e passo 6.1, acréscimo 5; `esteira/08-imagem-e-fotografia.md`, seção 3

#### Antes
Na tabela do prazo, a linha "D+1", da etapa "4 (N3)", entrega "As rotas em PDF; a rota escolhida", e a linha "H+12 a H+18", da etapa "6 (N7)", entrega "As telas do celular aprovadas e o celular construído" (`01-roteiro-da-sessao.md`, seção 3). [lacuna: nenhuma linha do cronograma traz a sessão de fotos planejada pelas telas, com data e dono]. O efeito: os três pontos que mais pesam na nota (a divergência da N3, o celular e a foto) recebem o menor tempo; o júri estimou os originais da capa em +0,12 a +0,18 e o celular inteiro em +0,06 (estimativas do painel).

#### Depois
**A tabela da seção 3 passa a repartir o prazo da direção por plano, sem mudá-lo** (2, 3 e 5 dias úteis):

| Quando | [E] | [P] | [C] | Saída |
|---|---|---|---|---|
| D0 a D+1 | N1 e N2 | N1 e N2 | N1 e N2 | A imersão e a estratégia; **a sessão de fotos agendada**, se faltam originais |
| N3 | D+1 | D+1 a D+2 | D+1 a D+3 | As miniaturas (P2), as rotas em PDF, a rota escolhida |
| N4, N5 e o fecho | D+1 a D+2 | D+2 a D+3 | D+3 a D+5 | As telas-chave da mesa, **a capa e duas telas do celular** ([P][C]; no [E], a capa), o protótipo, o caderno aprovado |
| **A sessão de fotos planejada** | — (o cliente envia, pelo protocolo) | D+2 a D+3 | D+3 a D+4 | A lista de planos sai das telas-chave em rascunho; quem fotografa é o sócio do briefing (Gabriel Ribeiro Ota Yida), no local; os originais entram nas telas antes do fecho |

E, no mesmo lugar: "O celular da N7 parte das telas do celular do caderno; as que faltam se desenham no começo do passe, como hoje." Na tabela da seção 2 de `esteira/04`, a linha das telas-chave ganha: "[P][C]: e a capa e duas telas do celular (uma cena do Início e a ação)".

- **Por que melhora:** o tempo vai para onde a nota se decide, sem esticar o prazo vendido: a N3 ganha um dia no [P] e dois no [C], para a divergência de P2; o celular, onde chega a maior parte do tráfego de serviço local, entra no caderno e não só depois da mesa; a foto, que é o que mais separa um site de serviço de um modelo (estudo de percepção, recomendação 1), ganha data e dono. Sobe o design (40), pela foto e pelos tipos de capa, e a usabilidade (30), pelo celular desenhado.
- **Referência premiada:** —
- **Conformidade:** a sessão segue o protocolo de `esteira/08-imagem-e-fotografia.md`, seção 6, com a autorização de imagem escrita de quem aparece (Código Civil, art. 20) e, na nutrição, sem paciente nem corpo (CFN 599/2018, art. 58).
- **Custo e risco:** médio; nenhum agente a mais, mas o mesmo prazo com mais trabalho na N3 e duas telas do celular a mais no caderno (de duas a quatro horas [I], sem medida); a sessão custa o deslocamento e de uma a duas horas do sócio de vendas, já previstas em `esteira/03-planos.md`, seção 10. O risco é o prazo: a ata v3.0, IV.4, vale nos contratos em curso, e esta tabela só vale onde o prazo da direção já foi vendido. Depende de P2 e de G2; conversa com C2 e C7 de `../../2026-11-10-limitantes/01-processo-e-prazo.md`. Mede-se depois: as horas reais de cada sub-etapa no próximo cliente de cada plano, pelo "Estado" com a hora (L7 da mesma revisão).
- **Decisão de:** os sócios (o prazo vendido e a revisão da ata); o condutor (a repartição dentro do prazo)

### P10 · O material de design chega por segunda mão, e o briefing não colhe a ousadia nem os artefatos

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `esteira/02-briefing.md`, seção 1, Bloco 6 (dois campos novos), Bloco 7 (o vídeo da luz) e seção 3 (a conferência); `esteira/modelos/briefing.md` e `esteira/modelos/formulario-de-briefing.html`; `01-roteiro-da-sessao.md`, etapa 4, N1 (o item 5 novo, no [C]); `esteira/04-direcao-de-arte.md`, passo 1 (a tabela das entradas)

#### Antes
"Quem preenche é o vendedor, conversando com o dono, no estabelecimento." e "'Não sei' é resposta útil: significa que o Atlas decide." (`esteira/02-briefing.md`, seção 1). Quem desenha, o Claude Code, faz "Ler a esteira e o briefing, propor e desenhar a direção de arte" e nunca fala com o cliente (`esteira/01-processo.md`, seção 1). [lacuna: o Bloco 6 não pergunta quanto o dono aceita de incomum nem pede os artefatos do ofício a escanear]. O efeito: o ponto de vista chega filtrado, as peças-assinatura que saem dos objetos do cliente são reconstruídas (o carimbo da direção combinada), e, sem saber até onde o dono aceita ir, a direção se protege no meio.

#### Depois
**No Bloco 6, dois campos** (a ficha da ousadia e o roteiro da conversa são a lacuna G9):

| Campo | Como perguntar | Por quê |
|---|---|---|
| ● [P][C] **Os artefatos do ofício, no original** | "O senhor tem algum papel, carimbo ou objeto que use no atendimento? Posso escanear ou fotografar agora?" O receituário, o carimbo (num papel em branco), a folha timbrada, a embalagem, o cardápio, a ficha de atendimento **sem dados de pessoa**. Fotografados de frente, planos, sob luz difusa, com o celular a 1×, ou escaneados a 600 ppp; o objeto pequeno, emprestado e devolvido | A peça-assinatura e a matéria da marca saem do objeto real, e não da reconstrução (`esteira/04-direcao-de-arte.md`, passo 3; `14-funcionalidades/08-peca-assinatura.md`) |
| ● **A ousadia aceita**, de 1 a 5 | O vendedor mostra a ficha da ousadia: os pontos 1 a 3 com os sites de exemplo do Atlas e o site do Atlas, impressos (são do Atlas); os pontos 4 e 5 abertos no celular, nos sites premiados do quadro do nicho, ao vivo, sem imprimir. "Até onde o senhor iria?" "Não sei" vale 3 | Diz à direção até onde a rota-desafiante (P2) pode ir e quem a defenderá diante do cliente (P12); a resposta não limita as rotas, mas entra na estratégia (passo 1.1) |

**No Bloco 7, uma linha:** "**O vídeo da luz do lugar** ([P][C]): de 10 a 15 s, sem som, na horizontal, o espaço vazio de gente, em duas horas do dia (a da manhã e a da tarde), com o celular parado. Serve à direção (a luz, a cor das paredes, a hora), e não ao site."

**No roteiro, N1, item 5 ([C]):** "**A conversa de imersão:** 30 minutos do condutor com o cliente, por chamada, antes da parada da N2, pelo roteiro de G9 (o ponto de vista, os rituais, as palavras, o que ele não quer). O condutor anota; não se grava sem o consentimento escrito do cliente. As notas entram em `material/imersao/` e na página de imersão do caderno."

- **Por que melhora:** o material da direção passa a chegar na primeira mão (o objeto, a luz real, a voz do dono) e antes do conceito, e não depois de a direção estar desenhada. Sobe a criatividade (20), pela peça-assinatura tirada do original, e o conteúdo (10), pela voz do cliente na folha de voz. A ousadia aceita dá à direção um limite conhecido, em vez do meio por precaução. Usa o mundo da marca, o fundo com tarefa (a luz do lugar) e a imersão do passo 1.
- **Referência premiada:** o Exo Ape, no Studio D (Site do Dia e Developer Award no Awwwards; Site do Dia no FWA), começou por um questionário prévio e uma oficina com o cliente, "where ideas were exchanged, priorities were set and a strategic roadmap was crafted - together" (https://dutchdigital.design/cases/studio-d-outstanding-online-presence) [V, nesta pesquisa]; o Bonhomme descreve "an immersion phase in the brand's universe, including an analysis of existing communication materials, user experience workshops, and ideally, strategic interviews" (https://www.awwwards.com/awwards-interview-bonhomme.html) [V o texto; NV o prêmio].
- **Conformidade:** o artefato não leva dado de pessoa (a ficha em branco, o receituário sem nome de paciente: a LGPD e o sigilo profissional); o vídeo é do espaço vazio, sem paciente (CFN 599/2018, art. 58), e quem aparecer por acaso assina a autorização ou sai do quadro (Código Civil, art. 20); a conversa só se grava com o consentimento escrito; as capturas dos premiados não se imprimem nem se entregam (obra de terceiro, `esteira/12-inspiracao-e-referencias.md`, seção 6), e por isso os pontos 4 e 5 da ficha se mostram ao vivo.
- **Custo e risco:** pequeno a médio; de 10 a 15 minutos a mais na visita [I], a ficha impressa uma vez, e no [C] 30 minutos do condutor, mais o tempo de marcar a chamada. Depende de G9. O risco é a ousadia aceita virar teto: a regra diz que ela informa a estratégia e não poda as rotas. Mede-se depois: quantos artefatos chegaram no original e entraram nas telas, e se a peça-assinatura do caderno sai deles.
- **Decisão de:** o condutor (os campos); os sócios (o tempo a mais da visita); Matheus Azevedo Abreu (jurídico) sobre o termo de consentimento da gravação e o empréstimo do objeto

### P11 · Sem pessoas, a ousadia não tem quem a defenda

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 1, e passo 6.3 ("Sem acesso ao público"); `qualidade/11-design-e-anti-ia.md`, seção 12, item 2; `01-roteiro-da-sessao.md`, etapa 4, "O fecho", item 1

#### Antes
"O teste de memória de 5 segundos na capa: a capa aparece por 5 segundos a quem não conhece o projeto [...]. Vale também com o júri simulado, que vê a capa sozinha antes das outras telas." (`esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 1). "O teste com as cinco pessoas continua opcional quando não há como chegar a elas" (passo 6.3). O efeito: o único sinal que sobra é o do painel de modelos, que o kit diz não igualar o humano, e uma escolha incomum que o público entenderia não tem prova contra o "não é típico".

#### Depois
**No passo 6.1, o acréscimo 1 termina assim:**

> "[...] Quem não lembra nada aponta uma capa a refazer. **O júri simulado faz a sua leitura da capa sozinha, registrada como 'júri simulado', e ela nunca conta como o teste de 5 s:** sem pessoa, o item fica 'não feito'."

**No passo 6.3, em "Sem acesso ao público", o item 2 passa a:**

> "2. **o mínimo que se faz sempre:** o teste dos cinco segundos e das palavras com **de três a cinco pessoas de fora do projeto**, mesmo que não sejam do público com a dor (ditas como tal), presencialmente ou por chamada, em até 30 minutos no total, pela ferramenta local do teste (G4). Quando houver um polarizador (P3), as pessoas veem também as duas versões dele, 5 s cada, em ordem sorteada, e dizem de qual se lembram. Com zero pessoas, o caderno diz 'não feito', com o motivo, e nunca 'feito pelo júri'."

Na seção 12 de `qualidade/11`, o item 2 ganha a mesma frase: "o júri simulado não conta".

- **Por que melhora:** a ousadia passa a ter uma prova humana barata contra o "não é típico": se três pessoas de fora entendem o que é, para quem é e lembram o elemento incomum, ele fica com motivo; se não entendem, sai com motivo. Desfaz a contradição entre o acréscimo 1 do passo 6.1 ("vale também com o júri simulado") e o passo 6.3 ("o júri simulado não substitui o teste por inteiro"). Sobe a criatividade (20) com a usabilidade (30) protegida, pela capa composta e lembrável no primeiro quadro (os tipos de capa; Lindgaard et al., 2006 [V, no kit]).
- **Referência premiada:** —
- **Conformidade:** o teste é de percepção, sem dado de saúde nem nome completo, e o convite diz para que serve; as telas com o rosto da cliente só se mostram com a autorização de imagem assinada (Código Civil, art. 20); a ferramenta roda local, sem serviço de terceiro (a leitura cautelosa do passo 6.3, A CONFIRMAR com Matheus Azevedo Abreu, fica).
- **Custo e risco:** pequeno; nenhum agente, de 30 a 60 minutos de pessoa por caderno [I] (achar as pessoas e conduzir a chamada). Depende de G4 (a ferramenta) e de F8. O risco é a amostra de três pessoas de fora decidir sozinha: ela informa o condutor, não vota no lugar dele, e cinco pessoas não fazem estatística (o próprio passo 6.3). Mede-se depois: em quantos cadernos o teste com pessoas foi feito, e quantas capas ele mandou refazer.
- **Decisão de:** o condutor

### P12 · A aprovação da direção tem um só olhar, que não é o de um designer

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `01-roteiro-da-sessao.md`, etapa 4, "Porta"; `esteira/04-direcao-de-arte.md`, passo 6.4 (a página 12.1 nova do caderno e o critério 13 novo) e passo 10; `esteira/01-processo.md`, seção 1; `esteira/modelos/identidade.md` (a linha da aprovação)

#### Antes
"Quem decide é Matheus Castro Oliveira de Luna Garcia ou outro sócio de desenvolvimento; nunca Gabriel Ribeiro Ota Yida sozinho" (`01-roteiro-da-sessao.md`, etapa 4, "Porta"). A cliente entra só no rascunho. O efeito: uma direção ousada precisa de quem a sustente diante do cliente, e sem contraditório de design na porta do caderno a escolha tende ao que o painel propõe (P3); o condutor escolheu a combinação dos críticos.

#### Depois
**No passo 6.4, uma página e um critério:**

> "12.1. **A leitura de fora** ([C] sempre; [E][P] por amostragem, pela regra de G1): o parecer do designer de fora (G1), que leu o caderno servido e o PDF antes da aprovação, em uma página: o que se sustenta, o que é tímido, a aposta da rota (P2) e se ele a defenderia diante do cliente; e a mudança que ele faria, uma só. Sem designer de fora, a página diz por quê, e traz a leitura de 5 s de um sócio que não desenhou (Gabriel Ribeiro Ota Yida ou Matheus Azevedo Abreu), registrada como tal: ele lê, não decide."
>
> "13. **A aposta e quem a defende:** o caderno diz, numa frase, o que a rota escolhida arrisca, e quem a sustenta diante do cliente no rascunho (o condutor, com a leitura de fora à vista); as recusas ousadas estão na página do ousado recusado (G8)."

**A porta continua com o condutor:** a frase da etapa 4 fica, e ganha: "com a leitura de fora no caderno (página 12.1), que ele pode seguir ou não, com o motivo no `identidade.md`".

- **Por que melhora:** a aprovação deixa de ter um olhar só sem tirar a decisão de quem responde por ela; a ousadia chega à porta com um defensor de ofício e um registro, e não só com o consenso do painel. Sobe a criatividade (20) e o design (40), e protege a direção nas rodadas com o cliente (a etapa 9), quando o pedido de "mais seguro" costuma chegar. Usa a ficha da troca (a mudança única do designer de fora), a peça-assinatura e o registro do ousado recusado.
- **Referência premiada:** o Bonhomme descreve os dois sócios como "a point of reference for our clients and a bulwark for our teams", da relação com o cliente à direção criativa (https://www.awwwards.com/awwards-interview-bonhomme.html) [V o texto; NV o prêmio]: é o papel que a página 12.1 dá a quem defende a direção.
- **Conformidade:** o designer de fora vê as fotos e o rosto da cliente: só com o termo de confidencialidade assinado e com a autorização da cliente para a revisão por parceiro, no contrato dela ou em termo à parte (o direito de imagem, Código Civil, art. 20; a LGPD, o compartilhamento com terceiro), A CONFIRMAR com Matheus Azevedo Abreu. Sem isso, ele lê o caderno com as fotos substituídas por molduras marcadas.
- **Custo e risco:** médio; o custo é o do designer de fora (de uma a duas horas por caderno, mais a crítica de estúdio de 30 minutos de G1 [I]), a orçar pelos sócios; sem ele, a leitura de um sócio custa 15 minutos. Depende de G1, de G8 e de P2 (a aposta). O risco é o designer de fora virar um segundo aprovador: a regra diz que ele lê e propõe, e o condutor decide. Mede-se depois: quantas mudanças da leitura de fora o condutor aceitou, e se as rodadas da etapa 9 desfizeram a aposta.
- **Decisão de:** os sócios (o designer de fora, o custo e a cláusula da ata v3.0, I.3, "Todos os sócios podem atuar no desenvolvimento"); Matheus Azevedo Abreu (jurídico) sobre o termo de confidencialidade e a autorização da cliente
