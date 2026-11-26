---
tipo: estudo
estado: historico
atualizado: 2026-11-09
descricao: "O que se mediu. O kit de produção em `/Users/Matheus/Projetos/andreia-meireles-nutricao/producao/`, no estado de 08.11.2026. Entram a base, as ferramentas, a régua (`qualidade/regua/`) e o `esteira/22-repertorio.md`."
---

# A matriz de maturidade · o kit de depois · avaliador A

**O que se mediu.** O kit de produção em `/Users/Matheus/Projetos/andreia-meireles-nutricao/producao/`, no estado de 08.11.2026. Entram a base, as ferramentas, a régua (`qualidade/regua/`) e o `esteira/22-repertorio.md`.

**A régua.** A mesma do kit de antes: `producao/estudos/2026-11-08-matriz-de-maturidade.md`, com a mesma escala e as mesmas regras de decisão do `antes.md` deste avaliador. A seção final registra um refinamento delas.

**As provas.**
- Pontuam-se as regras do kit, e não os estudos. Nenhum arquivo de `producao/estudos/` serve de prova, salvo a matriz.
- Quando o kit remete a um estudo, vale só o que está escrito no próprio kit.
- Todo caminho é relativo a `producao/`, no formato `arquivo:linha`.

**A independência.** O avaliador A não leu os arquivos do avaliador B.

## A escala aplicada (a mesma do antes)

| Nota | O que significa |
|---|---|
| 0 | Ausente, ou o kit manda o contrário |
| 1 | Mencionado, sem regra que obrigue; ou tratado ao contrário em parte do critério |
| 2 | Regra parcial, ou enfraquecida por limites |
| 3 | Regra completa sem conferência; ou quase completa, conferida, com uma lacuna nomeada ou uma parte que depende da ata |
| 4 | Regra completa e conferida por régua, teste, portão ou parada de aprovação |

## As notas

| N.º | Critério | Peso | Antes → depois (a razão) | Nota | Prova (arquivo:linha, citação curta) | Justificativa |
|---|---|---|---|---|---|---|
| 1 | A direção de arte como etapa principal, antes do código, a partir do negócio, do público e do objetivo, com telas desenhadas e aprovadas | 7 | **2 → 3.** As telas passam a ser desenhadas e aprovadas por imagens, e o código não começa sem o caderno. O prazo próprio, porém, depende da ata | 3 | `esteira/00-principios.md:102`: "Nada se programa sem a direção de arte visual aprovada"<br>`esteira/04-direcao-de-arte.md:287-303`: "Os critérios de aprovação [...] Sem ela, o `/construir` não começa"<br>`01-roteiro-da-sessao.md:92`: "Nenhuma linha de código do site [...] antes dessa aprovação"<br>`esteira/04-direcao-de-arte.md:76`: "DEPENDE DOS SÓCIOS [...] vale o texto da ata nos contratos em curso" | A regra está completa:<br>- as cinco sub-etapas, com quatro paradas do condutor;<br>- as telas-chave acabadas a dpr 2, com as fotos e o texto reais;<br>- o caderno aprovado por doze critérios.<br><br>A conferência é a parada e o portão do `/construir`. A "etapa principal", porém, se apoia no prazo próprio de 2, 3 ou 5 dias úteis e nas horas (`03-planos.md:438`). Os dois dependem da ata: nos contratos em curso, o rascunho segue em 24 horas do briefing, o que comprime a direção. |
| 2 | As referências premiadas e o repertório como fonte da direção | 5 | **1 → 4.** A regra que vedava ("nunca a direção") foi revogada e trocada pelo contrário, com o quadro, as fichas e a conferência | 4 | `esteira/12-inspiracao-e-referencias.md:19`: "As referências premiadas e o repertório de inspiração são fonte da direção"<br>`esteira/04-direcao-de-arte.md:175`: "O quadro vai ao condutor com o conceito e vira o alvo das avaliações"<br>`esteira/04-direcao-de-arte.md:291`: "a tela aguenta o lado a lado com as referências-alvo" | O quadro tem de três a cinco referências-alvo com as notas do júri e de seis a doze de detalhe. Cada uma tem a ficha (o princípio, a tradução e o que não se toma) e passa pelo teste de distância (`12-inspiracao-e-referencias.md`, seção 6.2). A conferência vem de três pontos:<br>- a parada da rota (N3);<br>- o critério 4 da aprovação do caderno;<br>- o crítico, que compara nota a nota. |
| 3 | A cor: teoria, harmonia, papéis e proporção, e a adaptação de paletas oferecidas | 5 | **3 → 4.** A harmonia entrou, e entrou a régua da cor | 4 | `esteira/06-cor-forma-e-superficie.md:94`: "A cor se julga na composição"<br>`esteira/06-cor-forma-e-superficie.md:138`: "a harmonia existente (monocromática, análoga, complementar…)"<br>`esteira/06-cor-forma-e-superficie.md:167`: "Toda cor nova [...] vai ao condutor antes de entrar"<br>`qualidade/14-ciclo-de-qa.md:57`: "a cor (`conferir-cor`) rodada, com cada aviso lido contra o mapa de valor" | A lacuna do antes (a harmonia) se fechou. A teoria, nas quatro grandezas e em Albers, e a adaptação da paleta oferecida têm método em nove passos, com o mapa de valor, o papel, a área e a ponte. A conferência vem de:<br>- `conferir-cor`, que avisa e pede decisão escrita;<br>- o contraste, pela régua;<br>- a parada do condutor para cada cor nova. |
| 4 | A tipografia: escala fixa, com critérios ligados à direção | 4 | **4 → 4.** Ficou mais forte: a escala do caráter e a régua da escala, que reprova | 4 | `esteira/05-tipografia.md:326`: "A razão sai do caráter da direção [...] não muda sem reabrir a direção"<br>`esteira/05-tipografia.md:358`: "O mesmo `h1` em todas as páginas"<br>`qualidade/14-ciclo-de-qa.md:57`: "a escala (`conferir-escala`) sem falha" | Os oito papéis e o `h1` único saem do caráter da direção. A base gera a escala (`npm run escala`), e `conferir-escala` reprova o tamanho fora dela, nas telas e no site. |
| 5 | A grade, a composição e o ritmo de espaço | 5 | **4 → 4.** Mantida. A grade de 12 colunas com sangria entrou na base; o espaço fluido depende da ata, mas a regra do antes continua cumprindo o critério | 4 | `esteira/07-composicao.md:38`: "a grade de 12 colunas da direção, de borda a borda, com as linhas de sangria nomeadas"<br>`esteira/07-composicao.md:153`: "A ordem das cenas é decisão da direção"<br>`esteira/04-direcao-de-arte.md:293`: "duas cenas seguidas mudam pelo menos duas de quatro coisas" | A composição sai das telas aprovadas e se confere em dois pontos:<br>- o critério 6 do caderno;<br>- a fidelidade das âncoras e da escala na construção (`01-roteiro-da-sessao.md:167`).<br><br>O espaço em tokens fluidos depende da ata (`07-composicao.md:50`). Nos contratos em curso, vale a escala estrita do Tailwind, que já cumpria o critério no antes. |
| 6 | A qualidade de imagem: o recebimento dos originais, o portão de resolução e a densidade de tela | 5 | **2 → 4.** Entraram o portão de resolução, a densidade 2 e a conferência no recebimento | 4 | `esteira/08-imagem-e-fotografia.md:157`: "O orçamento de moldura [...] nunca a foto esticada"<br>`esteira/08-imagem-e-fotografia.md:361`: "nenhuma foto acima de 1,25× a densidade-alvo de 2"<br>`qualidade/14-ciclo-de-qa.md:57`: "a régua da imagem (`conferir-imagem`) sem falha" | Os três elementos agora têm regra e ferramenta:<br>- os originais, por canal que não reduz e com `conferir-fotos`, que sai com código 1;<br>- o portão, na régua da imagem, que reprova acima de 1,25× (`qualidade/regua/conferir-imagem.mjs:53`);<br>- a densidade, nos pixels de tela e no `srcset` por densidade. |
| 7 | O acabamento e o detalhe | 4 | **4 → 4.** Mantida, com a lista de acabamentos esperados em cada rodada | 4 | `01-roteiro-da-sessao.md:168`: "a lista de acabamentos esperados (os estados, a seleção, o cursor, o foco desenhado, a 404 [...])"<br>`esteira/00-principios.md:133`: o piso das sete camadas<br>`qualidade/14-ciclo-de-qa.md:58`: "o teste da vitrine com o veredito (nunca 'pendente')" | O piso, a lista de acabamentos e o crítico de qualidade ("o acabamento que falta") são regra. A conferência é a porta do rascunho e as rodadas de polimento. |
| 8 | O público e as dores dele: a jornada e a conversão | 6 | **2 → 4.** O público e a dor viraram campos que bloqueiam, a estratégia ganhou o percurso e a aprovação passou a conferir a dor | 4 | `esteira/02-briefing.md:97`: "● O público e a dor [...] Por onde chega, e o que o faz desistir?"<br>`esteira/04-direcao-de-arte.md:117`: "o que essa pessoa já tentou [...] por onde chega e o que a faz desistir"<br>`esteira/04-direcao-de-arte.md:289`: "A dor: a capa responde à dor do público"<br>`esteira/04-direcao-de-arte.md:262`: os limites do teste | O percurso (o que tentou, por onde chega, onde desiste) e a proposta em 10 segundos estão escritos. O mapa das páginas leva a tarefa de cada uma. A conferência vem de:<br>- a parada N2;<br>- os critérios 2 e 11 do caderno;<br>- o teste com cinco pessoas, com limites numéricos;<br>- a régua da primeira ação.<br><br>Ressalva: o teste pode não se fazer (`04-direcao-de-arte.md:298`), mas a aprovação do condutor continua a conferir. |
| 9 | A acessibilidade e o movimento reduzido | 5 | **4 → 4.** Mantida e reforçada: a NBR 17225 lida e a versão reduzida de cada técnica | 4 | `esteira/00-principios.md:80`: "WCAG 2.2 nível AA em todo site"<br>`esteira/16-acessibilidade.md:52`: "Movimento reduzido respeitado em todo movimento [...] cada um com a sua versão reduzida"<br>`qualidade/02-regua.md:98`: "Animação sem fim rodando [...] Falha" | A liberação do movimento veio com a versão reduzida, a pausa e o limite de flash de cada técnica, e o foco a 3:1 vira requisito. A régua, a `conferir-pausa` e os roteiros de teclado e de leitor de tela seguem como porta. |
| 10 | O desempenho, sem sacrificar a imagem | 4 | **4 → 4.** Mantida. "Sem sacrificar a imagem" ficou explícito | 4 | `esteira/00-principios.md:73`: "O peso não corta o design"<br>`esteira/15-desempenho.md:422`: "corrige-se a causa [...] e não a resolução da foto" | A barreira do travamento e os 60 quadros reprovam, e as Core Web Vitals passam a avisar. A régua da imagem impede que a correção de desempenho reduza a foto. |
| 11 | A mesa primeiro e o celular depois, no mesmo nível | 5 | **4 → 4.** Mantida. O celular passa a ser desenhado e aprovado antes do código dele | 4 | `esteira/00-principios.md:57`: "Ele começa pelas telas do celular desenhadas e aprovadas por imagens, antes do código do celular"<br>`claude/commands/construir.md:41`: "Pare: o condutor aprova as telas do celular antes do código do celular" | Os dois passes, as duas portas e três paradas: as telas do celular, o celular construído e o aparelho real. |
| 12 | A liberdade de técnica: a rolagem, o movimento, o 3D e as dependências | 6 | **1 → 3.** O kit trocou o veto pela técnica livre em todo plano, com a lista aprovada e o protótipo de risco. A rolagem com inércia e o movimento por plano dependem da ata | 3 | `esteira/09-movimento.md:20`: "O movimento e o 3D entram onde a direção de arte os desenha [...] em todo plano e em todo nicho"<br>`esteira/13-tecnologia-e-estrutura.md:1020`: "Os pacotes abaixo entram no site sem novo pedido"<br>`esteira/09-movimento.md:143`: "DEPENDE DOS SÓCIOS [...] linha 'Movimento'"<br>`esteira/09-movimento.md:179`: "DEPENDE DOS SÓCIOS [...] 'Rolagem com inércia \| Descartada em definitivo'" | Só quatro coisas limitam, e todas se conferem:<br>- a acessibilidade;<br>- a norma;<br>- a privacidade;<br>- o desempenho medido, pela régua dos quadros, pelo protótipo de risco (N5) e pela aprovação do caderno.<br><br>As dependências da lista (GSAP, three.js, Rive, Lottie) entram sem pedido. Nos contratos em curso, valem a inércia "descartada em definitivo" e o movimento do Essencial e do Profissional pela ata IV.2.1. Por isso a nota não chega a 4. |
| 13 | O anti-IA que substitui e enriquece, e não só retira | 6 | **3 → 4.** Entraram o catálogo de substituições, a ficha da troca e a retirada só com prova. A lacuna do antes se fechou | 4 | `esteira/11-anti-ia.md:498`: "O catálogo de substituições: o que pôr no lugar"<br>`esteira/11-anti-ia.md:243`: "A retirada sem substituição é proibida, salvo quando eleva"<br>`qualidade/14-ciclo-de-qa.md:58`: "cada marca com a ficha da troca e nenhuma retirada sem prova" | Cada marca tem a função, duas ou três substituições com a fonte e quatro filtros. A retirada passa por quatro passos de prova: a medida antes e depois, a comparação às cegas nas duas ordens e a nota de design que não cai. A porta do rascunho confere. |
| 14 | O repertório de recursos: ícones, ilustrações, fotos, movimento, 3D, mockups, fontes e paletas | 4 | **2 → 4.** Entrou o repertório em dez temas, com a licença lida. O banco e os mockups passam a repertório | 4 | `esteira/22-repertorio.md:3`: "São dez temas: ícones, paletas, movimento, fotos e vídeos de banco, ilustrações, fontes, ferramentas de interface, inspiração, mockups e 3D"<br>`esteira/08-imagem-e-fotografia.md:59`: "A foto, o vídeo e a textura de banco entram como repertório da direção de arte"<br>`esteira/17-conformidade-e-normas.md:275`: "Registro das licenças de cada imagem [...] de terceiros" | Cada tema traz a licença, o veredito, a etapa e o cuidado contra o genérico. As ilustrações vêm de bibliotecas, transformadas, e o mockup serve à apresentação. A conferência vem de três pontos:<br>- o quadro de cada rota com o repertório, na parada N3;<br>- o critério 9 do caderno (a origem e a licença);<br>- a porta de conformidade.<br><br>Fica de fora a ilustração desenhada pela produção (suspensa), o que é coerente com a lei e com o ofício. |
| 15 | O "menos é mais" bem-feito: a contenção com elevação da escala e do acabamento | 4 | **3 → 4.** Entraram a regra da redução com elevação e a prova medida da retirada | 4 | `esteira/12-inspiracao-e-referencias.md:150`: "O site contido é bem-vindo, desde que seja redução com elevação"<br>`esteira/12-inspiracao-e-referencias.md:167`: "O painel de direção de arte diz, por página, se o site é mínimo ou vazio"<br>`esteira/04-direcao-de-arte.md:34`: "e eleve o que fica" | Os seis princípios trazem números dos premiados. A tensão com o piso obrigatório se resolveu: o mínimo premiado deixou de ser o vazio (`04-direcao-de-arte.md:24`). A conferência vem do painel e da prova medida de toda retirada (`11-anti-ia.md:243`). |
| 16 | A voz, o objetivo da marca e o conteúdo do cliente | 5 | **2 → 3.** O objetivo da marca e o ponto de vista do dono viraram campos que bloqueiam, e o texto real entra nas telas. A voz continua a da casa | 3 | `esteira/02-briefing.md:96`: "● O objetivo da marca"<br>`esteira/10-texto-e-conteudo.md:17`: "nos sites de cliente e de exemplo, o registro impessoal vale do mesmo modo" | O objetivo e o conteúdo estão completos e conferidos: os critérios 1 e 2 do caderno, o `pronto`, a tabela de afirmações e a régua no bloco 10. A voz, porém, segue o registro impessoal do Atlas, imposto a todo cliente. Só o kit do Canva traz "a voz das frases dele" (`04-direcao-de-arte.md:156`). É a lacuna nomeada. |
| 17 | A conformidade legal e a privacidade | 5 | **4 → 4.** Mantida, com o registro das licenças de terceiros e a página de créditos | 4 | `esteira/17-conformidade-e-normas.md:262`: "Nenhum site de cliente vai ao ar sem todos os itens marcados"<br>`esteira/17-conformidade-e-normas.md:275`: o registro das licenças | A liberação criativa manteve a lei: a privacidade, o direito de imagem e o rosto do cliente sem filtro. A porta de publicação ganhou itens novos. |
| 18 | Os críticos justos: a calibração, as capturas a dpr 2, a direção como referência fixa e a pergunta "o que acrescentar" | 6 | **2 → 4.** Os quatro elementos passaram a ter regra, ferramenta e registro | 4 | `qualidade/11-design-e-anti-ia.md:395`: "A calibração, antes do site [...] O desvio de cada crítico vai ao registro"<br>`qualidade/11-design-e-anti-ia.md:355`: "A mesa a 1440 × 900 com `deviceScaleFactor: 2`"<br>`qualidade/11-design-e-anti-ia.md:405`: "O que o crítico recebe como fixo: o caderno da direção aprovado"<br>`qualidade/11-design-e-anti-ia.md:452`: "o que acrescentar: pelo menos três recursos" | A regra cobre os quatro elementos:<br>- um painel de três, às cegas, calibrado contra as âncoras reais;<br>- as capturas a 2 e a 3, feitas pela ferramenta (`base/ferramentas/fotografar.mjs:118`);<br>- a direção e a lista "Decidido" como referência fixa;<br>- o "Não elogie" retirado (`esteira/19-o-padrao-atlas.md:495`).<br><br>A conferência é a porta do rascunho, que exige o desvio de calibração (`qualidade/14-ciclo-de-qa.md:67`). Ressalva: quando o tempo aperta, o mínimo é só o painel (`19-o-padrao-atlas.md:499`). |
| 19 | O modelo de condução: a ordem das etapas, e os alertas e as decisões de marca com o condutor | 5 | **4 → 4.** Mantida, com mais paradas (N1 a N3, o caderno, o celular) e a "proposta de direção" separada | 4 | `esteira/04-direcao-de-arte.md:54`: "Cada parada é uma mensagem do Claude Code ao condutor [...] só a resposta dele abre a fase seguinte"<br>`01-roteiro-da-sessao.md:48`: "Cada etapa só começa com a porta da anterior aberta"<br>`claude/commands/proxima-etapa.md:22`: "confira a porta da anterior" | A ordem e as portas continuam conferidas. Toda decisão de marca, como uma cor nova, o desvio da tela ou a proposta de direção, vai ao condutor. Defeito menor: a tabela da etapa 7 numera a nota do júri como item 10 (`01-roteiro-da-sessao.md:201`), e a porta a numera como 11 (`qualidade/14-ciclo-de-qa.md:67`). |
| 20 | O júri do Awwwards como régua final das avaliações | 4 | **2 → 4.** O júri passou a ser o gabarito declarado, com a rubrica ancorada e a porta | 4 | `esteira/12-inspiracao-e-referencias.md:171`: "Toda avaliação de acabamento dá as quatro notas que o júri do Awwwards daria [...] 40% [...] 10%"<br>`qualidade/14-ciclo-de-qa.md:67`: "A nota do júri [...] Abaixo de 6,5, sim. Entre 6,5 e a meta, o condutor decide" | As faixas são reais (Site do Dia do nicho, Site do Mês, Site do Ano), e as âncoras com notas lidas. A nota vai à porta do rascunho: reprova abaixo de 6,5 e, entre 6,5 e 7,5, passa pela parada do condutor. A vitrine do Atlas virou piso, e não régua final. |

## O índice

**A fórmula.** Índice = Σ (peso × nota) ÷ 4, de 0 a 100.

| N.º | Peso × nota (depois) | Antes |
|---|---|---|
| 1 | 7 × 3 = 21 | 14 |
| 2 | 5 × 4 = 20 | 5 |
| 3 | 5 × 4 = 20 | 15 |
| 4 | 4 × 4 = 16 | 16 |
| 5 | 5 × 4 = 20 | 20 |
| 6 | 5 × 4 = 20 | 10 |
| 7 | 4 × 4 = 16 | 16 |
| 8 | 6 × 4 = 24 | 12 |
| 9 | 5 × 4 = 20 | 20 |
| 10 | 4 × 4 = 16 | 16 |
| 11 | 5 × 4 = 20 | 20 |
| 12 | 6 × 3 = 18 | 6 |
| 13 | 6 × 4 = 24 | 18 |
| 14 | 4 × 4 = 16 | 8 |
| 15 | 4 × 4 = 16 | 12 |
| 16 | 5 × 3 = 15 | 10 |
| 17 | 5 × 4 = 20 | 20 |
| 18 | 6 × 4 = 24 | 12 |
| 19 | 5 × 4 = 20 | 20 |
| 20 | 4 × 4 = 16 | 8 |
| **Σ** | **382** | **278** |

**Os índices:**
- **o kit de depois:** 382 ÷ 4 = **95,5**;
- **o kit de antes:** 278 ÷ 4 = **69,5**.

**A melhora:**
- **em pontos:** 95,5 − 69,5 = **+26,0**;
- **relativa:** 26,0 ÷ 69,5 × 100% = **+37,4%**.

**Por área:**

| Área | Peso | Antes | Depois |
|---|---|---|---|
| Design (1 a 7) | 35 | 24,0 | 33,25 |
| Usabilidade (8 a 11) | 20 | 17,0 | 20,0 |
| Criatividade (12 a 15) | 20 | 11,0 | 18,5 |
| Conteúdo (16 e 17) | 10 | 7,5 | 8,75 |
| Condução e avaliação (18 a 20) | 15 | 10,0 | 15,0 |
| **Total** | **100** | **69,5** | **95,5** |

## As três maiores fraquezas que restam

1. **O que depende da ata ainda não vale nos contratos em curso.** Quatro pontos estão sob o quadro "DEPENDE DOS SÓCIOS":
   - o prazo próprio da direção e o rascunho contado da aprovação (ata IV.4);
   - a rolagem com inércia (ata V);
   - o movimento por plano (ata IV.2.1);
   - o espaço fluido (ata V.1).

   Até a reunião dos três sócios, a etapa principal e a liberdade de técnica, que são os critérios 1 e 12, ficam pela metade.
2. **A voz da marca não é do cliente:** o registro impessoal do Atlas vale para todo site (`esteira/10-texto-e-conteudo.md:17`).
3. **Algumas portas são brandas onde o kit mais aposta:**
   - entre 6,5 e 7,5, a nota do júri passa pela decisão do condutor;
   - o teste com o público pode não se fazer (`esteira/04-direcao-de-arte.md:298`);
   - a cor só avisa;
   - quando o tempo aperta, o painel de três basta (`esteira/19-o-padrao-atlas.md:499`);
   - os críticos dependem de seguir o protocolo, e só o registro o confere.

   Há também a numeração divergente do item da nota entre o roteiro e a porta.

## As regras de decisão, com o refinamento usado aqui

As cinco regras do `antes.md` valem sem mudança. Uma se acrescenta, para tratar o quadro "DEPENDE DOS SÓCIOS" com a mesma mão nos dois kits:

**A regra que depende da ata** conta como enfraquecida só na parte que depende dela:
- **Tira um ponto do 4:** quando, sob o texto da ata, o critério deixa de ser cumprido por inteiro. São os critérios 1 (o prazo) e 12 (a inércia e o movimento por plano).
- **Não tira ponto:** quando o critério continua cumprido por inteiro sem a parte nova, como no 5, em que o espaço estrito do Tailwind já bastava no antes.
- **Daria 2:** se a parte dependente fosse o critério inteiro.

## Repontuação final (depois da última correção do kit, 08.11.2026)

**O que se repontuou.** Só os critérios que a correção podia mudar: o 1, o 5, o 8 e o 16. Valem a mesma mão e as mesmas regras, inclusive o refinamento para o quadro "DEPENDE DOS SÓCIOS".

**Os arquivos relidos:**
- `esteira/10-texto-e-conteudo.md`, seção 1;
- `esteira/modelos/identidade.md`, seção 1.2;
- `esteira/04-direcao-de-arte.md`, passos 1.1, 6.3 e 6.4;
- `qualidade/11-design-e-anti-ia.md`;
- os nichos;
- `03-da-identidade-ao-codigo.md`, `01-roteiro-da-sessao.md` e `04-construcao.md`;
- `base/ferramentas/conferir-fidelidade.mjs`.

**O autoteste.** `node producao/base/ferramentas/conferir-fidelidade.mjs --autoteste`, rodado da raiz do projeto, deu: "autoteste: os 24 casos conferem", a 1440 × 900 e a 390 × 844.

| N.º | Critério | Peso | Nota anterior → final | Prova (arquivo:linha, citação curta) | Justificativa |
|---|---|---|---|---|---|
| 1 | A direção de arte como etapa principal, antes do código, com telas desenhadas e aprovadas | 7 | **3 → 3** | `01-roteiro-da-sessao.md:170`: "a fidelidade (`node ferramentas/conferir-fidelidade.mjs --base=http://localhost:3100`, todas as telas) e a escala sem falha"<br>`01-roteiro-da-sessao.md:289`: "vale o texto da ata nos contratos em curso [...] se a direção não couber nele, o condutor decide com Gabriel Ribeiro Ota Yida" | A ferramenta de fidelidade, testada, confere na porta da mesa que o código seguiu as telas aprovadas. A parte do prazo próprio continua sob o quadro "DEPENDE DOS SÓCIOS": nos contratos em curso, o rascunho segue em 24 horas do briefing, e a etapa principal fica comprimida. A saída nova (o condutor decide com o sócio de vendas) registra o conflito, mas não o resolve. A regra do refinamento mantém o 3. |
| 5 | A grade, a composição e o ritmo de espaço | 5 | **4 → 4** | `03-da-identidade-ao-codigo.md:79`: "cada `data-ancora` da tela existe no site, na mesma caixa (x, y, largura e altura), com a tolerância de 8 px ou de 2% da tela [...] (`npm run fidelidade`)"<br>`base/package.json:17`: `"fidelidade": "node ferramentas/conferir-fidelidade.mjs"` | Ficou mais forte: a composição aprovada agora se mede âncora a âncora (a caixa, a família e o tamanho), e a ferramenta sai com 1 na falha. A nota já era 4. |
| 8 | O público e as dores dele: a jornada e a conversão | 6 | **4 → 4** | `esteira/04-direcao-de-arte.md:267`: "Sem acesso ao público [...] A falta não passa calada, e o caderno registra"<br>`esteira/04-direcao-de-arte.md:306`: "O público nos limites do passo 6.3; ou [...] o motivo e o que o substituiu" | A ressalva do antes ficou mais estreita. O teste opcional deixou de ser um registro vazio: exige o motivo, o substituto com o resultado, o que ficou sem medir e quando se mede. O júri simulado não conta como substituto inteiro. A nota já era 4. |
| 16 | A voz, o objetivo da marca e o conteúdo do cliente | 5 | **3 → 4** | `esteira/10-texto-e-conteudo.md:33`: "A voz do site é a do cliente. O registro da casa não se impõe a ele"<br>`esteira/10-texto-e-conteudo.md:39`: "a folha de voz [...] aprovada pelo condutor com o caderno (passo 6.4, critério 1)"<br>`esteira/10-texto-e-conteudo.md:67`: "O crítico de direção de arte confere a voz contra a folha aprovada"<br>`esteira/nichos/nutricao.md:170`: "A voz é a da nutricionista, fixada na folha de voz" | A lacuna nomeada (a voz da casa imposta a todo cliente) se fechou. A voz sai do briefing, das publicações e das frases do dono. A folha de voz tem o tom, os eixos, as frases com origem, a pessoa e o que nunca se diz. A conferência vem de três pontos:<br>- a parada N2;<br>- o critério 1 do caderno (`04-direcao-de-arte.md:296`);<br>- o crítico, na nota de conteúdo (`qualidade/11-design-e-anti-ia.md:532`).<br><br>A norma, o CDC, a LGPD e a linguagem clara ficam. Os nichos foram alinhados. |

**O índice final:**

| | Σ peso × nota | Índice |
|---|---|---|
| O kit de antes | 278 | 69,5 |
| O kit de depois, primeira nota | 382 | 95,5 |
| **O kit de depois, final** | 382 + 5 × (4 − 3) = **387** | 387 ÷ 4 = **96,75** |

**A melhora final:**
- **em pontos:** 96,75 − 69,5 = **+27,25**;
- **relativa:** 27,25 ÷ 69,5 × 100% = **+39,2%**.

**Por área, final:** Conteúdo vai de 8,75 para 10,0 de 10. As outras áreas não mudam:

| Área | Pontos |
|---|---|
| Design | 33,25 de 35 |
| Usabilidade | 20,0 de 20 |
| Criatividade | 18,5 de 20 |
| Conteúdo | 10,0 de 10 |
| Condução | 15,0 de 15 |

**As fraquezas que restam, depois da correção.** A segunda da lista anterior (a voz) se fechou. Ficam duas:
1. **O quadro "DEPENDE DOS SÓCIOS".** O prazo da direção, a inércia, o movimento por plano e o espaço fluido seguem a ata nos contratos em curso. Por isso os critérios 1 e 12 ficam em 3.
2. **As portas brandas.** São elas:
   - entre 6,5 e 7,5, a nota do júri fica com a decisão do condutor;
   - o teste com o público continua opcional, agora com registro;
   - a régua da cor só avisa;
   - com pouco tempo, basta o painel de três críticos;
   - há a numeração divergente da nota do júri entre o roteiro (item 10) e a porta (item 11).
