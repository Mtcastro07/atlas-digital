---
tipo: estudo
estado: historico
atualizado: 2026-11-09
descricao: "O kit em `/Users/Matheus/Projetos/andreia-meireles-nutricao/producao/`, no estado atual, com `base/`, `ferramentas/`, `qualidade/regua/` e `esteira/22-repertorio.md`."
---

# Avaliador B · o kit de depois (08.11.2026)

**Objeto.** O kit em `/Users/Matheus/Projetos/andreia-meireles-nutricao/producao/`, no estado atual, com `base/`, `ferramentas/`, `qualidade/regua/` e `esteira/22-repertorio.md`. Os caminhos abaixo são relativos a essa pasta. Os estudos (`estudos/`) não serviram de prova; quando uma regra remete a um estudo, valeu só o que está escrito no próprio kit.

**Régua.** `estudos/2026-11-08-matriz-de-maturidade.md`, a mesma do antes (`antes.md`), com a escala literal de 0 a 4.

**Critério de desempate.** É o mesmo do antes, com uma cláusula nova para os quadros "DEPENDE DOS SÓCIOS":
- Quando falta à regra uma das partes nomeadas no critério, a nota é 2, ainda que haja portão.
- A nota 3 vale para a regra completa sem conferência, ou com conferência que não alcança a parte central do critério.
- A nota 4 exige a regra completa e o portão sobre ela.
- Quando o kit manda o contrário do que o critério pede, a nota é 0 ou 1, conforme o peso do contrário.
- **Cláusula nova, para os quadros "DEPENDE DOS SÓCIOS".** A parte que depende da ata não vale nos contratos em curso.
  - Se essa parte é uma das partes nomeadas no critério, conta como ausente nesses contratos, e a nota é 2.
  - Se é acessória (o prazo, a leitura de um token), a nota perde um degrau, e o teto passa a ser 3.

## A tabela

| N.º | Critério | Peso | Antes → depois | Nota | Prova (arquivo:linha, citação curta) | Justificativa |
|---|---|---|---|---|---|---|
| 1 | A direção de arte visual como etapa principal, antes do código, a partir do negócio, do público e do objetivo, com telas desenhadas e aprovadas | 7 | **2 → 3.** O ASCII e a base repintada saíram; entraram as telas acabadas a dpr 2 e o caderno com doze critérios. A nota não chega a 4 porque o prazo próprio da direção depende da ata. | 3 | `esteira/04-direcao-de-arte.md:13` ("A direção de arte é a etapa principal, e se faz antes do código"); `esteira/04-direcao-de-arte.md:229` ("as telas acabadas a 1440 × 900 e a dpr 2"); `esteira/04-direcao-de-arte.md:287` ("o condutor aprova quando todas as respostas são sim"); `claude/commands/construir.md:5` ("Só com o caderno da direção aprovado"); `esteira/04-direcao-de-arte.md:76` (o prazo próprio: "DEPENDE DOS SÓCIOS") | A regra está completa e tem portão. Mas o tempo, que faz dela a etapa de maior esforço, não vale nos contratos em curso: "se a direção não couber nele, o condutor decide" o que se entrega (`esteira/01-processo.md:71`). |
| 2 | As referências premiadas e o repertório de inspiração como fonte da direção | 5 | **1 → 4.** A regra contrária ("nunca a direção") foi revogada; entraram o quadro de referências obrigatório e a parada do condutor. | 4 | `esteira/12-inspiracao-e-referencias.md:19` ("são **fonte da direção**"); `esteira/04-direcao-de-arte.md:171` ("de três a cinco referências-alvo, que dão a direção"); `esteira/04-direcao-de-arte.md:175` ("O quadro vai ao condutor com o conceito e vira o alvo das avaliações"); `esteira/04-direcao-de-arte.md:291` (critério 4: "a tela aguenta o lado a lado com as referências-alvo") | O quadro é obrigatório em todo plano, com uma ficha por referência e o teste de distância. Ele passa pela parada do condutor e pelo critério 4 da aprovação. |
| 3 | A cor: teoria, harmonia, papéis e proporção, e a adaptação de paletas oferecidas | 5 | **3 → 4.** Entraram a teoria (Albers, Itten), a tabela das harmonias, o método de adaptação em nove passos e o `conferir-cor`. | 4 | `esteira/06-cor-forma-e-superficie.md:112` ("As harmonias, e quando cada uma serve"); `esteira/06-cor-forma-e-superficie.md:126` ("A paleta oferecida […] é matéria-prima, e não resultado"); `esteira/06-cor-forma-e-superficie.md:167` ("Toda cor nova […] vai ao condutor antes de entrar"); `esteira/06-cor-forma-e-superficie.md:213` (`conferir-cor` contra o orçamento do `identidade.md`) | As cinco partes estão escritas. O contraste é porta da régua; a área e os cortes passam pelo `conferir-cor` na porta do rascunho (`qualidade/14-ciclo-de-qa.md:57`); e a cor nova vai ao condutor. |
| 4 | A tipografia: escala fixa, com critérios ligados à direção | 4 | **3 → 4.** A verificação que faltava (`qualidade/02-regua.md` do antes, linha 459) existe agora e reprova. | 4 | `esteira/05-tipografia.md:326` ("A razão sai do caráter da direção"); `esteira/05-tipografia.md:375` ("Nenhum tamanho fora da escala. […] reprova"); `qualidade/14-ciclo-de-qa.md:57` (a escala, "`conferir-escala` sem falha") | A razão sai do caráter da direção, com oito papéis e o mesmo `h1` em todas as páginas. O `conferir-escala` reprova o tamanho fora da escala, nas telas-chave antes da aprovação e na porta de cada passe. |
| 5 | A grade, a composição e o ritmo de espaço | 5 | **3 → 3.** Melhorou (a grade de 12 colunas na base, a composição aprovada no caderno), mas a leitura nova do espaço depende da ata, e a grade e o espaço continuam sem verificação automática. | 3 | `esteira/07-composicao.md:38` ("a grade de 12 colunas da direção, de borda a borda, com as linhas de sangria"); `esteira/04-direcao-de-arte.md:293` (critério 6, a composição das cenas); `esteira/07-composicao.md:50` (os espaços da direção: "DEPENDE DOS SÓCIOS"); `esteira/07-composicao.md:75` (o lint: "Enquanto ela não é adotada") | A composição e a grade se aprovam no caderno, e a fidelidade se confere por sobreposição. Mas o token de espaço fluido não vale nos contratos em curso, e a ferramenta de fidelidade é esboço não testado (`03-da-identidade-ao-codigo.md:82`, "[NV]"). |
| 6 | A qualidade de imagem: o recebimento dos originais, o portão de resolução e a densidade de tela | 5 | **2 → 4.** Entraram o canal dos originais, o `conferir-fotos` no recebimento e o `conferir-imagem`, que reprova acima de 1,25× a dpr 2. | 4 | `esteira/08-imagem-e-fotografia.md:272` ("Toda foto e todo logotipo chegam como **arquivo original**"); `esteira/08-imagem-e-fotografia.md:298` (o `conferir-fotos` "sai com código 1 quando alguma reprova"); `qualidade/regua/conferir-imagem.mjs:12` ("Sai com 1 quando alguma foto passa de 1,25× no alvo"); `qualidade/14-ciclo-de-qa.md:57` (a régua da imagem na porta) | As três partes têm regra e ferramenta que reprova, e as duas ferramentas estão na porta. |
| 7 | O acabamento e o detalhe: o que se espera de um site premiado, além da ausência de defeitos | 4 | **4 → 4.** Ficou mais exigente: a vitrine passou a medir também a distância às referências-alvo, nota a nota. | 4 | `esteira/00-principios.md:146` (a vitrine "lado a lado com as telas-chave aprovadas, com as referências-alvo […] e, como piso, com o site do Atlas") | Seguem o piso das sete camadas e a porta da vitrine; agora o veredito diz também a distância até os premiados. |
| 8 | O público e as dores dele: a jornada e a conversão | 6 | **2 → 4.** O público e a dor viraram campo ● do briefing, com estratégia, jornada, teste com o público e critério de aprovação. | 4 | `esteira/02-briefing.md:97` ("● O público e a dor"); `esteira/04-direcao-de-arte.md:117` ("o que essa pessoa já tentou, […] por onde chega e o que a faz desistir"); `esteira/04-direcao-de-arte.md:262` (os limites do teste e da pergunta da dor); `esteira/04-direcao-de-arte.md:289` (critério 2: "a capa responde à dor do público") | Jornada, dor e conversão (a proposta de valor em 10 s e a ação) passam pela parada N2 e pelos critérios 2 e 11. Ressalva: o teste com cinco pessoas pode não se fazer, desde que registrado (`04:264`). |
| 9 | A acessibilidade e o movimento reduzido | 5 | **4 → 4.** As técnicas novas (a inércia, a cena presa) entraram só com a versão reduzida e o roteiro de teclado. | 4 | `esteira/00-principios.md:80` ("WCAG 2.2 nível AA em todo site"); `esteira/09-movimento.md:21` ("A acessibilidade […] a versão reduzida de cada movimento"); `qualidade/14-ciclo-de-qa.md:57` (régua, quadros, passivas e pausa) | Não houve regressão: a liberdade de técnica entrou sob a régua e os roteiros de antes. |
| 10 | O desempenho, sem sacrificar a imagem | 4 | **4 → 4.** Sem mudança de nota; a imagem agora sai nos pixels de tela, até 2×. | 4 | `esteira/15-desempenho.md:22` ("não há teto de peso"); `esteira/15-desempenho.md:24` ("O que barra o design é a experiência, não o peso"); `esteira/08-imagem-e-fotografia.md:403` ("A imagem sai nos **pixels de tela** […] até 2×") | A barreira e os 60 quadros seguem como portas; a técnica pesada passa antes pelo protótipo de risco medido (`04:248`). |
| 11 | A mesa primeiro e o celular depois, no mesmo nível | 5 | **4 → 4.** O passe do celular começa agora pelas telas do celular aprovadas por imagens. | 4 | `esteira/00-principios.md:55` ("Dois passes, nesta ordem"); `esteira/04-direcao-de-arte.md:52` ("A aprovação das telas do celular, antes do código do celular") | A ordem e a paridade continuam, com duas portas e, agora, uma parada a mais antes do código do celular. |
| 12 | A liberdade de técnica: a rolagem, o movimento, o 3D e as dependências | 6 | **1 → 2.** O veto virou liberdade no kit (técnica em todo plano, lista aprovada de pacotes). Mas a inércia e o movimento por plano ficam presos à ata nos contratos em curso. | 2 | `esteira/09-movimento.md:20` ("O movimento e o 3D entram onde a direção de arte os desenha […] em todo plano"); `esteira/13-tecnologia-e-estrutura.md:1016` (a lista aprovada: GSAP, Lenis, three.js); `esteira/09-movimento.md:143` (o movimento por plano: "DEPENDE DOS SÓCIOS"); `esteira/09-movimento.md:179` (a inércia: "DEPENDE DOS SÓCIOS") | O 3D e as dependências estão livres e conferidos (o protótipo de risco, a régua dos quadros). Duas das quatro partes nomeadas (a rolagem com inércia e o movimento) não valem nos contratos em curso, que seguem a ata V e a IV.2.1. |
| 13 | O anti-IA que substitui e enriquece, e não só retira | 6 | **3 → 4.** A "Recomendação" livre virou a ficha da troca, com o catálogo de substituições, e a retirada sem prova foi proibida. | 4 | `esteira/11-anti-ia.md:234` ("Cada marca achada vira uma **ficha da troca**"); `esteira/11-anti-ia.md:243` ("A retirada sem substituição é proibida"); `esteira/11-anti-ia.md:498` ("O catálogo de substituições: o que pôr no lugar"); `qualidade/14-ciclo-de-qa.md:58` ("cada marca com a ficha da troca e nenhuma retirada sem prova") | A substituição é sistemática, com duas ou três saídas por marca e a comparação às cegas, e está na porta do rascunho. |
| 14 | O repertório de recursos: ícones, ilustrações, fotos, movimento, 3D, mockups, fontes e paletas | 4 | **2 → 4.** Entrou o `22-repertorio.md`, com as oito categorias; o banco de imagens e a ilustração de biblioteca viraram repertório licenciado. | 4 | `esteira/22-repertorio.md:235-686` (as seções 2 a 11: ícones, paletas, movimento, fotos, ilustrações, fontes, UI, inspiração, mockups, 3D); `esteira/22-repertorio.md:106` ("a licença lida no dia em que entra e o registro"); `esteira/17-conformidade-e-normas.md:275` (o registro das licenças na porta de publicação) | Todas as categorias têm fontes com a licença e o uso, e o registro de licenças é item da porta de conformidade. Fica uma ressalva: a figura desenhada pela própria produção continua suspensa (`08:106`). |
| 15 | O "menos é mais" bem-feito: a contenção com elevação da escala e do acabamento | 4 | **3 → 4.** Entraram os seis princípios da redução com elevação, a prova obrigatória de toda retirada e a pergunta "mínimo ou vazio" ao painel. | 4 | `esteira/12-inspiracao-e-referencias.md:150` ("o site contido é bem-vindo, desde que seja **redução com elevação**"); `esteira/11-anti-ia.md:243` (a retirada "passa só com a prova"); `qualidade/11-design-e-anti-ia.md:529` ("Se o site é mínimo […] ou vazio") | A contenção é princípio, e as duas falhas (o vazio e o excesso) são conferidas na porta. Ressalva: o plano ainda exige um mínimo de efeitos (`09-movimento.md:145`). |
| 16 | A voz, o objetivo da marca e o conteúdo do cliente | 5 | **2 → 2.** O objetivo da marca virou campo ● e critério da direção; a voz continua a da casa, imposta a todo cliente. | 2 | `esteira/02-briefing.md:96` ("● O objetivo da marca"); `esteira/00-principios.md:22` (cada afirmação com origem no briefing); `esteira/10-texto-e-conteudo.md:17` ("nos sites de cliente e de exemplo, o registro impessoal vale do mesmo modo") | O conteúdo e o objetivo estão completos e conferidos. A voz da marca segue sem regra própria: o registro é um só para todos, e as dúvidas ficam "nunca na voz do cliente" (`10:18`). |
| 17 | A conformidade legal e a privacidade | 5 | **4 → 4.** Ficou mais completa: o material de terceiros entra com a licença registrada e passa pela porta. | 4 | `esteira/17-conformidade-e-normas.md:262` ("Nenhum site de cliente vai ao ar sem todos os itens marcados"); `esteira/17-conformidade-e-normas.md:275` (o registro das licenças de cada imagem) | A porta de publicação e a régua (blocos 5 e 9) continuam, com os itens novos do repertório. |
| 18 | Os críticos justos: a calibração, as capturas a dpr 2, a direção como referência fixa e a pergunta "o que acrescentar" | 6 | **2 → 4.** Saíram o "Não elogie" e a captura a 1×. Entraram o painel de três, calibrado em âncoras reais, a dpr 2 na ferramenta, o caderno como referência fixa e a pergunta do que acrescentar. | 4 | `qualidade/11-design-e-anti-ia.md:355` ("A mesa a 1440 × 900 com `deviceScaleFactor: 2`"); `qualidade/11-design-e-anti-ia.md:395` ("A calibração, antes do site"); `qualidade/11-design-e-anti-ia.md:405` (o caderno aprovado como fixo); `qualidade/11-design-e-anti-ia.md:533` ("O que acrescentar: as cinco adições de maior ganho"); `qualidade/14-ciclo-de-qa.md:67` (a nota do júri, "com a média, a faixa e o desvio de calibração") | As quatro partes estão escritas e implementadas (`base/ferramentas/fotografar.mjs:118`, com `deviceScaleFactor`), e o desvio de calibração é item da porta do rascunho. O próprio kit marca como não verificada a estabilidade do painel numa rodada real (`11:581`). |
| 19 | O modelo de condução: a ordem das etapas, e os alertas e as decisões de marca com o condutor | 5 | **4 → 4.** Ficou mais fino: seis paradas na direção, cada uma com os arquivos, e a saída escrita para o contrato em que a direção não cabe no prazo. | 4 | `esteira/04-direcao-de-arte.md:54` ("Cada parada é uma mensagem do Claude Code ao condutor"); `esteira/01-processo.md:125` ("Nenhuma linha de código do site antes desta porta"); `esteira/01-processo.md:71` ("o condutor decide com Gabriel Ribeiro Ota Yida o que se entrega no prazo") | A ordem não depende da ata; só o relógio depende, e o próprio kit escreve a decisão a tomar quando ele aperta. |
| 20 | O júri do Awwwards como régua final das avaliações | 4 | **2 → 4.** O júri passou de citação a régua: as quatro notas pesadas 40/30/20/10, as âncoras reais, a meta e o piso na porta. | 4 | `esteira/12-inspiracao-e-referencias.md:171` ("Toda avaliação de acabamento dá as quatro notas que o júri do Awwwards daria"); `qualidade/14-ciclo-de-qa.md:67` ("A meta: 7,5 na média ponderada […] O piso: 6,5") | A nota do júri é item da porta do rascunho. Abaixo de 6,5, reprova; entre o piso e a meta, decide o condutor, por escrito. |

## O índice

**A fórmula:** Σ (peso × nota) ÷ 4.

| N.º | Peso | Antes | Depois | Peso × nota (depois) |
|---|---|---|---|---|
| 1 | 7 | 2 | 3 | 21 |
| 2 | 5 | 1 | 4 | 20 |
| 3 | 5 | 3 | 4 | 20 |
| 4 | 4 | 3 | 4 | 16 |
| 5 | 5 | 3 | 3 | 15 |
| 6 | 5 | 2 | 4 | 20 |
| 7 | 4 | 4 | 4 | 16 |
| 8 | 6 | 2 | 4 | 24 |
| 9 | 5 | 4 | 4 | 20 |
| 10 | 4 | 4 | 4 | 16 |
| 11 | 5 | 4 | 4 | 20 |
| 12 | 6 | 1 | 2 | 12 |
| 13 | 6 | 3 | 4 | 24 |
| 14 | 4 | 2 | 4 | 16 |
| 15 | 4 | 3 | 4 | 16 |
| 16 | 5 | 2 | 2 | 10 |
| 17 | 5 | 4 | 4 | 20 |
| 18 | 6 | 2 | 4 | 24 |
| 19 | 5 | 4 | 4 | 20 |
| 20 | 4 | 2 | 4 | 16 |
| **Soma** | **100** | **269** | | **366** |

**O cálculo:**
- **O índice de depois:** 366 ÷ 4 = **91,50**.
- **O índice de antes:** 269 ÷ 4 = **67,25**.
- **A melhora:** 91,50 − 67,25 = **+24,25 pontos**; relativa, 24,25 ÷ 67,25 = **+36,1%**.

**Por grupo (depois):**
- **Design (35):** 21 + 20 + 20 + 16 + 15 + 20 + 16 = 128; 128 ÷ 4 = 32,00 de 35 (antes, 21,75).
- **Usabilidade (20):** 24 + 20 + 16 + 20 = 80; 80 ÷ 4 = 20,00 de 20 (antes, 17,00).
- **Criatividade (20):** 12 + 24 + 16 + 16 = 68; 68 ÷ 4 = 17,00 de 20 (antes, 11,00).
- **Conteúdo (10):** 10 + 20 = 30; 30 ÷ 4 = 7,50 de 10 (antes, 7,50).
- **Condução e avaliação (15):** 24 + 20 + 16 = 60; 60 ÷ 4 = 15,00 de 15 (antes, 10,00).

## As fraquezas que restam

1. **A liberdade de técnica, n.º 12 (peso 6, nota 2).** A inércia e o movimento por plano dependem da revisão da ata pelos três sócios (V e IV.2.1). Até lá, os contratos em curso seguem a técnica por plano e o veto à inércia.
2. **A voz da marca, n.º 16 (peso 5, nota 2).** O registro impessoal da casa vale para todo cliente (`esteira/10-texto-e-conteudo.md:17`); nenhuma regra deriva a voz do site da voz do dono.
3. **O tempo da direção e a verificação da composição, n.º 1 e n.º 5 (nota 3).**
   - O prazo próprio da direção depende da ata (IV.4).
   - A leitura fluida do espaço depende da ata (V.1).
   - A conferência de fidelidade às telas é um esboço não testado (`03-da-identidade-ao-codigo.md:82`), e o lint do espaço ainda não foi adotado (`esteira/07-composicao.md:75`).

## Repontuação final (depois da última correção do kit)

**O que se repontuou.** Só os critérios que a correção podia mudar: o 1, o 5, o 8 e o 16. Valeram a mesma mão e o mesmo desempate, com a cláusula dos quadros "DEPENDE DOS SÓCIOS". Os estudos não serviram de prova.

**A ferramenta nova, conferida.** O autoteste do `conferir-fidelidade` foi rodado a partir da raiz do projeto (`node producao/base/ferramentas/conferir-fidelidade.mjs --autoteste`): "os 24 casos conferem", a 1440 × 900 e a 390 × 844. Os casos cobrem a página que bate, a deslocada, a fonte e o tamanho trocados, a âncora que falta e a repetida, a cena abaixo da primeira tela e a página inexistente.

| N.º | Critério | Peso | Nota anterior → final | Prova (arquivo:linha, citação curta) | Justificativa |
|---|---|---|---|---|---|
| 1 | A direção de arte visual como etapa principal | 7 | 3 → **3** | `esteira/04-direcao-de-arte.md:297` (critério 1, agora com a folha de voz); `esteira/04-direcao-de-arte.md:76` (o prazo próprio: "DEPENDE DOS SÓCIOS", que ficou) | A correção acrescentou a voz ao caderno, mas o tempo da direção continua a depender da ata IV.4. Pela cláusula, o teto segue em 3. |
| 5 | A grade, a composição e o ritmo de espaço | 5 | 3 → **3** | `01-roteiro-da-sessao.md:170` (a porta da mesa: "a fidelidade (`node ferramentas/conferir-fidelidade.mjs` […], todas as telas)"); `03-da-identidade-ao-codigo.md:96` ("Testada em 08.11.2026: o autoteste, 24 de 24 casos"); `esteira/07-composicao.md:50` (os espaços da direção: "DEPENDE DOS SÓCIOS", que ficou) | A lacuna de verificação fechou: a fidelidade às telas aprovadas é agora ferramenta testada e item da porta da mesa. A nota não sobe porque a leitura fluida do espaço continua a depender da ata V.1. Pela cláusula, o teto segue em 3. |
| 8 | O público e as dores dele: a jornada e a conversão | 6 | 4 → **4** | `esteira/04-direcao-de-arte.md:267` ("Sem acesso ao público […]. A falta não passa calada"); `esteira/04-direcao-de-arte.md:307` (critério 11: "o motivo e o que o substituiu, registrados no caderno") | A ressalva do antes diminuiu: o teste dispensado agora exige o motivo, o substituto com resultado e o que ficou sem medir. A nota já era 4. |
| 16 | A voz, o objetivo da marca e o conteúdo do cliente | 5 | 2 → **4** | `esteira/10-texto-e-conteudo.md:33` ("A voz do site é a do cliente. O registro da casa não se impõe a ele"); `esteira/10-texto-e-conteudo.md:39` (a folha de voz, "aprovada pelo condutor com o caderno"); `esteira/04-direcao-de-arte.md:297` (critério 1: "a folha de voz diz como o site fala, com as frases do próprio cliente"); `qualidade/11-design-e-anti-ia.md:350` ("O painel confere o texto contra a folha") | A parte que faltava existe agora: a voz sai do dono (o briefing, as publicações, as frases dele) e fica numa folha com tom, eixos, frases de exemplo e o que nunca se diz. A folha passa pela parada do condutor (critério 1) e pelo painel, na nota de conteúdo da porta do rascunho. O registro impessoal ficou só para o site do Atlas (`10:17`). |

**O índice final.**
- **A soma:** a de antes da correção era 366. O critério 16 passa de 5 × 2 = 10 para 5 × 4 = 20, e a soma vai a 376.
- **O índice final:** 376 ÷ 4 = **94,00**.
- **Contra o kit de antes (67,25):** +26,75 pontos; relativa, 26,75 ÷ 67,25 = **+39,8%**.
- **Conteúdo (10):** 20 + 20 = 40; 40 ÷ 4 = 10,00 de 10.
- **Os outros grupos não mudam:** Design 32,00 de 35; Usabilidade 20,00 de 20; Criatividade 17,00 de 20; Condução e avaliação 15,00 de 15.

**As fraquezas que restam, depois da correção.**
1. **A liberdade de técnica, n.º 12 (nota 2):** a inércia e o movimento por plano dependem da ata V e da IV.2.1.
2. **O prazo próprio da direção, n.º 1 (nota 3):** depende da ata IV.4.
3. **A leitura fluida do espaço, n.º 5 (nota 3):** depende da ata V.1.

As três notas dependem só da revisão da ata pelos três sócios; nenhuma depende mais de uma regra que falte no kit.
