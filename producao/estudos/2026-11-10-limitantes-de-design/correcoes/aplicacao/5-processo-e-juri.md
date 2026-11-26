---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "A aplicação ao kit das correções P1 a P12 e G1, G8, G10, G12 e G15, pela regra de `BRIEF.md`: o que é só do condutor (Matheus Castro Oliveira de Luna Garcia) entrou inteiro; o que é dos sócios ou de Matheus Azevedo Abreu ficou fora do…"
---

# Lote 5 · o processo e o júri: a aplicação (10.11.2026)

A aplicação ao kit das correções P1 a P12 e G1, G8, G10, G12 e G15, pela regra de `BRIEF.md`: o que é só do condutor (Matheus Castro Oliveira de Luna Garcia) entrou inteiro; o que é dos sócios ou de Matheus Azevedo Abreu ficou fora do kit, com a linha "Pendente de decisão" onde a regra aplicada ficaria incompleta sem ela, e está na seção 2. Nenhum arquivo de código foi criado nem alterado: as mudanças são de texto, nos documentos do kit e nos modelos (o formulário de briefing em HTML é um modelo de impressão, sem script).

**Três ajustes ao texto de hoje, sem mudar o que se aplica:**
- **A seção 11.8 de `qualidade/11-design-e-anti-ia.md`** recebeu só a regra 6 (P5), como manda o pedido do lote. O que P8 e G12 pediam na regra 4 (a volta ao conceito no item 3; a parada antecipada que abre a elevação no item 2) entrou na subseção nova 11.6.6, que remete à regra 4 e se lê dentro dela: a volta ao conceito é a forma que a "rodada a mais, uma só" do item 3 pode tomar, e não abre rodada além dela. O teto de três rodadas do caderno fica como está; a rodada de elevação conta nele.
- **As páginas novas do caderno** (`esteira/04-direcao-de-arte.md`, passo 6.4) ficaram numeradas 12.1 ("A elevação", P8 e G12) e 12.2 ("O que ficou de fora, e por quê", G8); o critério novo de G8 é o 11.1. A página "A leitura de fora" de P12, em espera, entraria como 12.3, e o critério 13 de P12 como 11.2 (seção 2).
- **Os campos do briefing de P10** entraram como P10 os escreve (os artefatos no Bloco 6; o vídeo da luz no Bloco 7). G9, do lote 6, descreve os mesmos campos com outra forma (os artefatos no Bloco 7, a ousadia por três capas): os campos já estão no kit, e G9 entrega a ficha da ousadia e o roteiro da conversa, remetendo a eles. O parágrafo da navegação no pedido do painel (`qualidade/11`, seção 11.6.3, "Antes das notas, navegue") é o texto de P4; o de G3, do lote 6, é a peça (`fotografar.mjs --percurso`) e deve remeter a ele, e não somar outro parágrafo.

## 1. A tabela

| ID | Aplicado | Arquivos e seções mudados | Como foi conferido |
|---|---|---|---|
| P1 | Em parte (a persona e o cegamento) | `claude/prompt-modelo.md`, o prompt (primeiro parágrafo) e a "Versão" (2.2); `qualidade/11-design-e-anti-ia.md`, 11.4, item 1 (a linha "Modelo:", o registro "uma família só" e a linha de pendência) e item 6 (novo), 11.6 (a introdução) e 11.6.3 (a linha "Modelo:" no pedido); `esteira/04-direcao-de-arte.md`, passo 6.3, item 6; `esteira/19-o-padrao-atlas.md`, seção 8.5 | Leitura das regiões depois de cada edição; `grep -c` de cada trecho novo depois das edições concorrentes (1 ocorrência cada); `npm test` em `base/`, 52 de 52 |
| P2 | Inteiro | `esteira/04-direcao-de-arte.md`, passo 4 ("Os conceitos, e uma rota por conceito", "A rota-desafiante", "As miniaturas antes dos style tiles", "A rota escolhida se desdobra na N4"); `01-roteiro-da-sessao.md`, etapa 4, N3, item 2; `claude/commands/direcao-de-arte.md`, item 4 (N3); `qualidade/11-design-e-anti-ia.md`, seção 12, item 1; `esteira/modelos/identidade.md`, seção 5 (as colunas do conceito, da aposta e da desafiante) | Idem; a peça das miniaturas é G2, do lote 6, e o texto remete a ela pelo ID |
| P3 | Inteiro | `esteira/04-direcao-de-arte.md`, passo 5 ("A rota não se mistura") e passo 6.3, item 6; `qualidade/11-design-e-anti-ia.md`, 11.6.5, síntese, item 2 (a discordância) e item 7 (o polarizador, novo, com o máximo de três por caderno); `esteira/modelos/identidade.md`, seção 5 (a nota da rota nova) | Idem |
| P4 | Inteiro | `qualidade/11-design-e-anti-ia.md`, 11.1 (a linha do movimento), 11.3, item 4 (a tira densa, a navegação pelo crítico, o vídeo para as pessoas, a troca e não a soma) e 11.6.3 (o parágrafo da navegação antes de "Entregue:"); `esteira/04-direcao-de-arte.md`, seção 2 (o protótipo do [E] com uma transição), passo 6.2, item 1, e passo 6.3, item 6; `01-roteiro-da-sessao.md`, etapa 4, N5, item 1, e o fecho, item 1; `claude/commands/direcao-de-arte.md`, item 7; `claude/commands/verificar.md`, item 10 | Idem; o caderno servido e o percurso são G3, do lote 6. A medida pedida (os tokens e o tempo por crítico) ficou escrita como registro da primeira rodada |
| P5 | Inteiro | `qualidade/11-design-e-anti-ia.md`, 11.6.3, item 9 (a pergunta de teto, junto com G10) e 11.8, regra 6 (nova); `esteira/12-inspiracao-e-referencias.md`, seção 3.7; `qualidade/14-ciclo-de-qa.md`, seção 3, item 11; `esteira/19-o-padrao-atlas.md`, seção 8.5, item 8; `claude/commands/verificar.md`, item 10 | Idem; conferido que a frase nova da seção 3.7 de `esteira/12`, que os críticos leem, não traz número de meta (o cegamento da regra 5) |
| P6 | Inteiro | `claude/prompt-modelo.md`, `<design_e_engenharia>`; `qualidade/11-design-e-anti-ia.md`, seção 1 ("O que não é objetivo") e seção 2 (a primeira linha da tabela); `esteira/04-direcao-de-arte.md`, seção 5 ("Quando a tabela se aplica") e passo 4 ("A origem, e não a poda, na N3") | Idem |
| P7 | Inteiro | `01-roteiro-da-sessao.md`, etapa 6, N6, item 6 (as duas vias) e item 8 (a lista das emergentes na porta da mesa); `03-da-identidade-ao-codigo.md`, seção 1, item 8; `claude/commands/construir.md`, a introdução, o item 6 e a porta da mesa; `esteira/00-principios.md`, seção 7.1, item 4 | Idem; o registro em `direcao/emergentes.json` e a opção `--emergentes` são G11, do lote 6, e o texto remete a eles |
| P8 | Inteiro (com o ajuste da regra 4, acima) | `qualidade/11-design-e-anti-ia.md`, 11.6.5, passo 3.1 (novo) e 11.6.6 (nova, com G12); `esteira/04-direcao-de-arte.md`, passo 6.3, item 7 (novo), e passo 6.4, item 12.1; `qualidade/15-revisao-do-impeccable.md`, seção 1.3 | Idem |
| P9 | Em parte (a repartição dentro do prazo) | `01-roteiro-da-sessao.md`, seção 3 (a tabela e o parágrafo "A repartição dentro do prazo da direção", com a linha de pendência), etapa 4, N4, item 4, e etapa 6, N7, item 1; `esteira/01-processo.md`, seção 3 (a tabela da direção e a linha de pendência); `esteira/04-direcao-de-arte.md`, seção 2 (a linha das telas-chave e a fase 7) e passo 6.1, acréscimo 5; `esteira/08-imagem-e-fotografia.md`, seção 3; `claude/commands/direcao-de-arte.md`, item 5 | Idem; conferido que a sessão guiada pelo sócio no local já é regra (`esteira/08`, seção 6) e que os totais de 2, 3 e 5 dias úteis não mudaram |
| P10 | Em parte (os campos) | `esteira/02-briefing.md`, Bloco 6 (os artefatos e a ousadia aceita), Bloco 7 (o vídeo da luz) e seção 3 (a conferência); `esteira/modelos/briefing.md`, seções 6 e 7 e a conferência; `esteira/modelos/formulario-de-briefing.html`, Blocos 6 e 7 e a conferência; `esteira/04-direcao-de-arte.md`, passo 1 (a tabela das entradas) | Idem; `camposBloqueantesEmBranco` (`base/ferramentas/briefing.mjs`) lê os dois campos ● novos no modelo (35 campos ● em branco no modelo vazio, os dois novos entre eles); o formulário não tem script nem exportação a mudar |
| P11 | Inteiro | `esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 1, e passo 6.3, "Sem acesso ao público", item 2; `qualidade/11-design-e-anti-ia.md`, seção 12, item 2; `01-roteiro-da-sessao.md`, etapa 4, N4, item 4, e o fecho, item 1; `claude/commands/direcao-de-arte.md`, item 7; `esteira/modelos/identidade.md`, seção 8, critério 11 | Idem; a ferramenta do teste é G4, do lote 6 |
| P12 | Em espera | Nenhum (seção 2) | — |
| G1 | Em espera | Nenhum, salvo a linha de pendência em `qualidade/11-design-e-anti-ia.md`, 11.4, item 1, comum a P1 (seção 2) | — |
| G8 | Inteiro | `esteira/modelos/identidade.md`, seção 5.1 (nova) e seção 8, critério 11.1; `esteira/04-direcao-de-arte.md`, passo 6.4, item 12.2 e critério 11.1; `qualidade/11-design-e-anti-ia.md`, 11.6.5, síntese, item 4; `01-roteiro-da-sessao.md`, etapa 4, o fecho, item 2; `claude/commands/direcao-de-arte.md`, item 8 | Idem; a coluna "Quem propôs" da tabela 5.1 não lista o designer de fora (G1, em espera) |
| G10 | Inteiro | `qualidade/11-design-e-anti-ia.md`, 11.6.3, item 9, e 11.6.5, síntese, item 8 (a lista "O teto"); `esteira/modelos/identidade.md`, seção 7 (a linha do teto) | Idem; o texto do item 9 junta P5 (as três distâncias, o que cabe na direção e o que pede outra) e G10 (duas âncoras de teto que variam por rodada, a mudança de conceito e não de pixel, o que a norma veta) |
| G12 | Inteiro (com o ajuste da regra 4, acima) | `qualidade/11-design-e-anti-ia.md`, 11.6.6 (nova: quando, o pedido, o advogado da ousadia, os protótipos, a comparação às cegas, a escolha do condutor, a volta ao conceito, o custo); `esteira/04-direcao-de-arte.md`, passo 6.3, item 7; `esteira/modelos/identidade.md`, seção 7 (a linha da elevação) | Idem |
| G15 | Inteiro | `claude/prompt-modelo.md`, o prompt e a "Versão" (2.2, com o que revoga); `claude/estudo-de-prompts.md`, seção 2 (a linha do papel) e seção 4 (a linha da persona, com a medida a fazer) | Idem; o primeiro parágrafo é o de G15 com a frase de P1 "Ela nunca vale para a direção [...]" |

**Os números:** 12 inteiros (P2, P3, P4, P5, P6, P7, P8, P11, G8, G10, G12 e G15), 3 em parte (P1, P9, P10) e 2 em espera (P12, G1). `npm test` em `producao/base`: 52 de 52, antes do relatório. O `npx tsc --noEmit`, o build e a régua não rodaram: nenhum código mudou.

## 2. A parte em espera

### P1 · Quem cria e quem julga são agentes do mesmo tipo (a parte em espera)

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas; obrigação (o direito de imagem e a LGPD no envio das capturas a outro fornecedor): contorna-se, não se afrouxa
- **Onde:** `qualidade/11-design-e-anti-ia.md`, seção 11.4, item 1, e seção 11.6.5 (a síntese)

#### Antes
"Todo parecer abre com a linha 'Modelo: <nome e versão>', e o registro da rodada diz 'uma família só' quando todos os críticos forem da mesma família [...]. Um crítico de outra família de modelo, por uma segunda conta, e o designer humano de fora ao lado do painel: pendente de decisão dos sócios (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`, P1 e G1); até lá, vale o que já vale: dois modelos diferentes quando o ambiente deixar escolher, e o condutor como o único olhar humano." (`qualidade/11-design-e-anti-ia.md`, seção 11.4, item 1). O efeito: o painel continua, na prática, de uma família só, e o juiz tende a premiar o que a própria família gera.

#### Depois
**Para os sócios:** autorizar (ou não) uma segunda conta de outra família de modelo para o painel. Com a autorização, o item 1 passa a: "**Duas famílias de modelo, sempre que houver acesso a mais de uma** (pelo parâmetro de modelo do subagente ou pela segunda conta autorizada pelos sócios em <data>): pelo menos um dos três críticos é de outra família." Decidir também o designer de fora como leitor ao lado do painel (G1): o parecer dele vai ao lado da nota, sem entrar na média, e prevalece sobre o painel como "proposta de direção" ao condutor (seção 11.5, item 2).

**Para Matheus Azevedo Abreu:** dizer se as capturas com o rosto e o lugar da cliente podem ir a um fornecedor de modelo diferente, e com que documento (a autorização da cliente, no contrato ou em termo à parte). Até o parecer, o crítico de outra família recebe só as telas sem rosto.

- **Por que melhora:** tira a convergência distributiva do julgamento: o juiz deixa de reconhecer a própria família (Panickssery, Bowman e Feng, NeurIPS 2024, https://arxiv.org/abs/2404.13076) [V]; o painel de famílias diferentes tem menos viés (Verga et al., 2024) [V]. Sobe a confiança na nota de criatividade (20) e de design (40).
- **Referência premiada:** —
- **Conformidade:** o direito de imagem (Código Civil, art. 20) e a LGPD (o compartilhamento com terceiro): sem o parecer, nenhuma captura com rosto sai para outro fornecedor.
- **Custo e risco:** médio; a conta própria e o custo por rodada, a orçar; depende de G1 (o designer). Mede-se a faixa do painel e o desvio de calibração por família, em três rodadas.
- **Decisão de:** os sócios (a conta de outra família e o designer de fora); Matheus Azevedo Abreu (o envio das capturas a outro fornecedor)

### P9 · O tempo de design comprimido onde o teto se decide (a parte em espera)

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `01-roteiro-da-sessao.md`, seção 3 (o quadro DEPENDE DOS SÓCIOS); `esteira/01-processo.md`, seção 3; `esteira/04-direcao-de-arte.md`, seção 2; a ata v3.0, IV.4

#### Antes
"A N3 ganha um dia no [P] e dois no [C], para a divergência [...]; o caderno passa a trazer a capa do celular e, no [P] e no [C], mais duas telas do celular [...]; a sessão de fotos ganha data e dono. [...] O prazo vendido e a revisão da ata: pendente de decisão dos sócios (`producao/estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`, P9); até lá, vale o quadro abaixo." (`01-roteiro-da-sessao.md`, seção 3). E: "Até a revisão da ata pelos três sócios, vale o texto da ata nos contratos em curso" (o quadro DEPENDE DOS SÓCIOS). O efeito: a repartição nova vale só onde o prazo da direção (2, 3 e 5 dias úteis) já foi vendido; nos contratos que seguem a ata, o rascunho sai em 24 horas do briefing completo e a repartição não cabe.

#### Depois
**Para os sócios:**
1. **O prazo vendido:** confirmar os 2, 3 e 5 dias úteis da direção como o que o vendedor diz ao cliente, com as 24 horas do rascunho contadas da aprovação do caderno, ou fixar outros números.
2. **A revisão da ata v3.0, IV.4,** para que "Sua empresa online em 24h" diga a direção antes do relógio; até a revisão, o quadro DEPENDE DOS SÓCIOS continua.
3. **O tempo do sócio de vendas na sessão de fotos** dentro do prazo (de D+2 a D+3 no [P], de D+3 a D+4 no [C]), já previsto como sessão guiada (`esteira/08-imagem-e-fotografia.md`, seção 6), mas agora com data marcada.

Com a decisão, o parágrafo da repartição perde a linha de pendência, e o quadro DEPENDE DOS SÓCIOS das seções 3 do roteiro e de `esteira/01` sai ou se reescreve com a ata nova.

- **Por que melhora:** o tempo vai para onde a nota se decide (a N3, o celular, a foto) sem esticar o prazo vendido; sobe o design (40) e a usabilidade (30).
- **Referência premiada:** —
- **Conformidade:** o Código de Defesa do Consumidor (o prazo dito antes, por escrito); a sessão com a autorização de imagem de quem aparece (Código Civil, art. 20) e, na nutrição, sem paciente nem corpo (CFN 599/2018, art. 58).
- **Custo e risco:** médio; o risco é o contrato em curso, que a ata protege até a revisão. Mede-se o tempo real de cada sub-etapa no próximo cliente de cada plano, pelo "Estado" com a hora.
- **Decisão de:** os sócios

### P10 · O material de design chega por segunda mão (a parte em espera)

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas; obrigação (a LGPD, o sigilo e o consentimento da gravação): contorna-se, não se afrouxa
- **Onde:** `esteira/02-briefing.md`, seção 1 (o tempo da visita) e Bloco 6 (o empréstimo do objeto); `01-roteiro-da-sessao.md`, etapa 4, N1 (o item 5, a conversa de imersão no [C]); um termo novo em `esteira/modelos/`

#### Antes
"● [P][C] **Os artefatos do ofício, no original** [...] O receituário, o carimbo (num papel em branco), a folha timbrada, a embalagem, o cardápio, a ficha de atendimento **sem dados de pessoa**. Fotografados de frente, planos, sob luz difusa, com o celular a 1×, ou escaneados a 600 ppp [...], e enviados como Documento." e "● **A ousadia aceita**, de 1 a 5 [...] O vendedor mostra a ficha da ousadia [...]" (`esteira/02-briefing.md`, Bloco 6, desde 10.11.2026). A N1 do roteiro não tem conversa do condutor com o cliente. O efeito: os campos existem, mas o tempo a mais da visita não está combinado, o objeto que não se escaneia no lugar não tem regra de empréstimo, e o ponto de vista continua a chegar filtrado pelo vendedor.

#### Depois
**Para os sócios:**
1. **O tempo a mais da visita** (de 10 a 15 minutos [I, sem medida]) para os dois campos e o vídeo da luz, no roteiro do vendedor (`esteira/02-briefing.md`, seção 1).
2. **A conversa de imersão no [C]**, que muda o papel do contato com o cliente, hoje de Gabriel Ribeiro Ota Yida: o item 5 da N1 seria "**A conversa de imersão:** 30 minutos do condutor com o cliente, por chamada, antes da parada da N2, pelo roteiro de G9 (o ponto de vista, os rituais, as palavras, o que ele não quer), com o sócio de vendas presente. O condutor anota; as notas entram em `material/imersao/` e na página de imersão do caderno."

**Para Matheus Azevedo Abreu:**
1. **O termo de consentimento da gravação** da conversa: sem ele, não se grava, só se anota.
2. **O empréstimo do objeto pequeno** (o carimbo, a embalagem) para fotografar fora do lugar e devolver: se pode, com que recibo.

- **Por que melhora:** o material da direção chega de primeira mão e antes do conceito; sobe a criatividade (20), pela peça-assinatura tirada do original, e o conteúdo (10), pela voz do dono.
- **Referência premiada:** o Exo Ape, no Studio D (Site do Dia e Developer Award no Awwwards), começou por um questionário e uma oficina com o cliente (https://dutchdigital.design/cases/studio-d-outstanding-online-presence) [V, no estudo da correção].
- **Conformidade:** a folha em branco (LGPD, art. 11; o sigilo profissional); a gravação só com o consentimento escrito; o objeto emprestado só com o recibo que o jurídico definir.
- **Custo e risco:** pequeno a médio; 30 minutos do condutor por cliente do [C] e o tempo de marcar a chamada. Mede-se quantos artefatos chegaram no original e se a peça-assinatura sai deles.
- **Decisão de:** os sócios (o tempo a mais da visita e a conversa de imersão); Matheus Azevedo Abreu (o termo da gravação e o empréstimo do objeto)

### P12 · A aprovação da direção tem um só olhar, que não é o de um designer (a parte em espera)

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas; obrigação (a confidencialidade das fotos e do rosto do cliente levados a quem não é do Atlas): contorna-se, não se afrouxa
- **Onde:** `01-roteiro-da-sessao.md`, etapa 4, "Porta"; `esteira/04-direcao-de-arte.md`, passo 6.4 (a página e o critério novos) e passo 10; `esteira/01-processo.md`, seção 1; `esteira/modelos/identidade.md` (a linha da aprovação)

#### Antes
"**Porta:** o caderno aprovado pelos doze critérios (`producao/esteira/04-direcao-de-arte.md`, passo 6.4), com a data e o nome no `identidade.md`. Quem decide é Matheus Castro Oliveira de Luna Garcia ou outro sócio de desenvolvimento; nunca Gabriel Ribeiro Ota Yida sozinho" (`01-roteiro-da-sessao.md`, etapa 4; sem mudança em 10.11.2026). O caderno já traz "A elevação" (12.1) e "O que ficou de fora, e por quê" (12.2), e o critério 11.1, "O ousado à vista" (`esteira/04-direcao-de-arte.md`, passo 6.4). O efeito: a ousadia chega à porta com registro e protótipo, mas sem um olhar de designer de fora, e quem a sustenta diante do cliente não está escrito.

#### Depois
**Para os sócios** (o designer de fora, o custo, a amostragem e a cláusula da ata v3.0, I.3, "Todos os sócios podem atuar no desenvolvimento"):

> "12.3. **A leitura de fora** ([C] sempre; [E][P] por amostragem, pela regra de G1): o parecer do designer de fora (G1), que leu o caderno servido e o PDF antes da aprovação, em uma página: o que se sustenta, o que é tímido, a aposta da rota e se ele a defenderia diante do cliente; e a mudança que ele faria, uma só. Sem designer de fora, a página diz por quê, e traz a leitura de 5 s de um sócio que não desenhou (Gabriel Ribeiro Ota Yida ou Matheus Azevedo Abreu), registrada como tal: ele lê, não decide."
>
> "11.2. **A aposta e quem a defende:** o caderno diz, numa frase, o que a rota escolhida arrisca, e quem a sustenta diante do cliente no rascunho (o condutor, com a leitura de fora à vista); as recusas ousadas estão na página 12.2."

E, na porta da etapa 4: "com a leitura de fora no caderno (página 12.3), que ele pode seguir ou não, com o motivo no `identidade.md`". A porta continua com o condutor.

**Para Matheus Azevedo Abreu:** o termo de confidencialidade do designer de fora e a autorização da cliente para a revisão por parceiro (no contrato dela ou em termo à parte). Sem isso, ele lê o caderno com as fotos substituídas por molduras marcadas.

- **Por que melhora:** a aprovação deixa de ter um olhar só, sem tirar a decisão de quem responde por ela; protege a direção ousada nas rodadas com o cliente (etapa 9). Sobe a criatividade (20) e o design (40).
- **Referência premiada:** o Bonhomme descreve os sócios como "a point of reference for our clients and a bulwark for our teams" (https://www.awwwards.com/awwards-interview-bonhomme.html) [V o texto; NV o prêmio].
- **Conformidade:** o direito de imagem (Código Civil, art. 20) e a LGPD (o compartilhamento com terceiro); o designer não recebe as metas nem a nota anterior (`qualidade/11-design-e-anti-ia.md`, seção 11.8, regra 5).
- **Custo e risco:** médio; de uma a duas horas de designer por caderno, a orçar; sem ele, 15 minutos de um sócio. Depende de G1 e de G13. O risco é o designer virar um segundo aprovador: ele lê e propõe, e o condutor decide.
- **Decisão de:** os sócios; Matheus Azevedo Abreu (o termo de confidencialidade e a autorização da cliente)

### G1 · Um designer humano de fora, como quarto jurado e crítico de estúdio (a parte em espera)

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas; obrigação (a confidencialidade das fotos e dos dados do cliente): contorna-se, não se afrouxa
- **Onde:** `esteira/modelos/` (os modelos novos `convite-ao-designer.md` e `parecer-de-design.md`); `esteira/04-direcao-de-arte.md`, passos 4 e 6.3; `qualidade/11-design-e-anti-ia.md`, seções 11.4 e 11.6.5; `01-roteiro-da-sessao.md`, etapa 4, N3 e o fecho

#### Antes
[lacuna: não existe], salvo a linha de 10.11.2026: "Um crítico de outra família de modelo, por uma segunda conta, e o designer humano de fora ao lado do painel: pendente de decisão dos sócios [...]; até lá, vale o que já vale: dois modelos diferentes quando o ambiente deixar escolher, e o condutor como o único olhar humano." (`qualidade/11-design-e-anti-ia.md`, seção 11.4, item 1). O kit admite que os métodos com modelo "do not yet match the performance of human evaluators" (seção 11.7). O efeito: o que nenhum agente imagina não tem quem o veja.

#### Depois
**Para os sócios:** decidir se o Atlas paga um designer de fora, quanto por parecer (a linha de G13) e em que planos (o [C] sempre; o [E] e o [P] por amostragem). Com a decisão, entram:
1. **`esteira/modelos/convite-ao-designer.md`:** quem (designer ou diretor de arte de fora do Atlas, com portfólio premiado ou publicado verificável, sem parentesco com o cliente, nunca um sócio); o que recebe (o caderno em PDF, o quadro de referências e, no [C], o caderno servido); o que assina antes; quanto e como se paga.
2. **`esteira/modelos/parecer-de-design.md`,** em duas formas: a crítica de estúdio da N3 (30 minutos, por chamada, antes da escolha da rota: a rota mais forte, a segura demais, a proposta ousada que nenhuma rota tem, o que um jurado notaria primeiro) e o quarto jurado no fim da N4 e na porta da publicação (a rubrica da seção 11.2, com a calibração nas mesmas âncoras, e a pergunta de teto).
3. **Na síntese** (11.6.5), um item: "O parecer do designer de fora entra em coluna própria, com o desvio dele contra a média do painel; não se mistura à média dos agentes; quando difere do painel em um ponto ou mais num critério, o critério vai ao condutor como polarizador (item 7)." E, na tabela 5.1 do `identidade.md`, "o designer de fora" passa a valer na coluna "Quem propôs".

**Para Matheus Azevedo Abreu:** o modelo do termo de confidencialidade (as fotos, o briefing e os dados do cliente não saem do uso desta crítica; nada se guarda depois).

- **Por que melhora:** é o único contraditório de design fora da família de modelos que cria e julga; sobe a criatividade e o design, e dá a quem sustenta a direção ousada um argumento de designer diante do cliente.
- **Referência premiada:** o designer de TrueKind (Site do Dia e Developer Award no Awwwards) apresenta-se como "Jury @Awwwards" (Codrops, 25.06.2025) [V, no estudo da correção].
- **Conformidade:** o termo antes do envio (a LGPD; o direito de imagem do cliente e de quem aparece); o designer não recebe o histórico das rodadas, as metas nem a nota anterior (seção 11.8, regra 5).
- **Custo e risco:** médio (o pagamento por parecer); depende de P1 e P12, de G13 e de G3; o risco é a disponibilidade no prazo da direção. Mede-se o desvio entre o designer e o painel, caderno a caderno.
- **Decisão de:** os sócios (o custo e a amostragem); Matheus Azevedo Abreu (o termo)
