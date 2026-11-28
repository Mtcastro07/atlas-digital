---
tipo: regra
estado: vigente
atualizado: 2026-11-26
descricao: "O método para dizer se um site do Atlas — o próprio, um de exemplo ou um de cliente — tem \"cara de IA\", e a disciplina para não produzi-la e para trocá-la por um recurso que enriquece o site, nunca só retirá-la (passo 6 e seção 5.11)."
---

# 11 · Anti-IA: como julgar e como não gerar a "cara de IA"

> **Para que serve.** O método para dizer se um site do Atlas — o próprio, um de exemplo ou um de cliente — tem "cara de IA", e a disciplina para não produzi-la e para **trocá-la por um recurso que enriquece o site, nunca só retirá-la** (passo 6 e seção 5.11). "Cara de IA" são marcas visuais e verbais que aparecem em qualquer página gerada, qualquer que seja o assunto, e que fazem o visitante desconfiar de que ninguém escolheu nada.
>
> **Quando usar.**
> - **Antes do código:** a avaliação da **direção desenhada** (o quadro de referências, as rotas e as telas-chave da etapa 4 de `01-processo.md`; `04-direcao-de-arte.md`).
> - **Antes do rascunho da segunda checagem e antes de publicar:** a avaliação do **resultado** (etapas 7 e 11).
> - A cada redesenho, e quando alguém pedir "avalie com o método anti-IA".
>
> **Depende de.** `04-direcao-de-arte.md` (o briefing visual e a direção desenhada, que esta avaliação julga), `05` a `10` (as regras de cada eixo, que citam as marcas daqui), `12-inspiracao-e-referencias.md` (o quadro de referências premiadas, de onde saem as substituições), `22-repertorio.md` (o repertório de recursos), `../qualidade/11-design-e-anti-ia.md` (quando a avaliação é porta, quem decide e os três críticos).
>
> **Estado.** O método é **RATIFICADO** em 08.10.2026, como método de trabalho desde 07.10.2026 (pedido do usuário: "registre isso, pois futuramente vou querer que você reutilize esse método avaliativo"; registro de decisões do Atlas, 07.10). As correções que ele aponta no site do Atlas e nos três sites de exemplo (seção 7) **não foram aplicadas**: ficam para decisão dos sócios; entre 14 e 16.10.2026, o passe da repetição aplicou parte delas (seção 7). Esta versão, de 08.10.2026, refaz o registro de 07.10 (`documentacao/atlas--avaliacao-anti-ia.md`, no repositório do Atlas) com as regras do detector Impeccable lidas no arquivo de origem e os estudos conferidos de novo.
>
> **Atualizado em:** 08.11.2026, pelo condutor, Matheus Castro Oliveira de Luna Garcia, depois do site de Andreia Meireles, que saiu "liso, enxuto, sem atrativo" (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`): **o catálogo muda de função.** A marca é um sinal que se diagnostica e se troca, e não um veto que se apaga: "a cada rodada, caso seja identificado algo que condiz com um efeito IA Slop, deve ser analisado o que pode ser utilizado para substituir e enriquecer ainda mais o site [...] Não se pode apenas retirar, mas melhorar." Entram o princípio 9, a ficha da troca (passo 6), a proibição de retirar sem substituir, o catálogo de substituições das 102 marcas (seção 5.11), as marcas de cor revistas (C9, C12, C14, C15 e as exceções; a cor do logotipo do cliente nunca conta como marca), T2, T5, T7, T8, M8, I1, D4 e P7 revistas, as capturas a densidade 2 e o Impeccable 4.8.0. Os estudos, em `../estudos/`: `2026-11-08-anti-ia-e-criticos.md`, `2026-11-08-cor-e-harmonia.md`, `2026-11-08-referencias-e-menos-e-mais.md`, `2026-11-08-limitadores-e-conducao.md`, `2026-11-08-imagem-e-qualidade.md` e `2026-11-08-repertorio-icones-e-ilustracoes.md`; o registro da integração, `../estudos/2026-11-08-integracao-3-avaliacao.md`. Antes, 16.10.2026: as marcas M1 e M2 com a série dentro do site, pedido do usuário de 14.10.2026 (`20-repeticao-dentro-do-site.md`); a seção 7 com o que o passe de 14 a 16.10.2026 corrigiu. 17.10.2026: C14, C15, I8, L10, Q18 e Q19, dos dois fechamentos do Atlas. 18.10.2026: X9, Q20 e Q21, do fechamento do Atlas Digital, e os casos novos da I8 e da Q18 (`../qualidade/15-revisao-do-impeccable.md`, seção 7; `registros/atlas/decisoes.md`).

---

## 1. Por que isto importa

### 1.1 · Os sites ficaram parecidos, e a IA acelera

- **A semelhança é medida, e começou antes da IA.** Os sites ficaram mais parecidos desde ~2007, sobretudo no leiaute, por bibliotecas e padrões compartilhados (Goree et al., CHI 2021, https://doi.org/10.1145/3411764.3445156) [V].
  - O estudo (Goree, Doosti, Crandall e Su) comparou por visão computacional capturas de 2003 a 2019 e entrevistou 11 designers: a distância média de leiaute entre os sites caiu mais de 30%. As causas citadas são o código e as bibliotecas compartilhados, os esquemas de cor padronizados e o suporte ao celular [V]. A cobertura de imprensa fala em ~10.000 sites e 200.000 imagens, e em sites com Bootstrap, Font Awesome ou jQuery UI mais parecidos entre si (https://thenextweb.com/news/researchers-analyzed-10000-websites-and-yes-they-all-look-the-same) [FU]. **Para o Atlas:** a biblioteca de componentes é um dos motores medidos da semelhança; por isso o shadcn entra só adaptado (`04-direcao-de-arte.md`, seção 4.2; marca L8).
- **Os modelos de linguagem convergem para o mais frequente.** A Anthropic chama isso de "convergência distributiva": sem direção, a saída "quase sempre se conforma a fontes Inter, degradês roxos sobre fundo branco e animação mínima" (12.11.2025, https://claude.com/blog/improving-frontend-design-through-skills) [V].
  - As respostas criativas de modelos diferentes se parecem mais entre si do que as de pessoas diferentes (Wenger e Kenett, 2025, https://arxiv.org/abs/2501.19361) [V]; trocar de modelo, portanto, não devolve a variedade.
  - A IA aumenta a criatividade de cada um e reduz a diversidade do conjunto (Doshi e Hauser, *Science Advances*, 2024, https://doi.org/10.1126/sciadv.adn5290) [V]; o mesmo efeito de homogeneização aparece na geração de ideias (Anderson, Shah e Kreminski, C&C 2024, https://doi.org/10.1145/3635636.3656204) [V]: num estudo com 36 participantes, usuários do ChatGPT produziram ideias semanticamente menos distintas entre si do que usuários de outra ferramenta de apoio à criatividade.
- **Nas ferramentas de interface, o efeito foi medido.**
  - Em 120 interfaces de cinco ferramentas geradoras, mais de 25% das justificativas de design apresentadas ao usuário **não estavam no que foi gerado** (34% nos requisitos funcionais), e as interfaces convergiam na aparência e na organização (*Design Theater*, aceito no AIES, https://arxiv.org/abs/2607.22928) [V].
  - O "vibe coding" de sites tende a estreitar a diversidade, e a geração sem esforço agrava o efeito; a mitigação proposta é a **fricção produtiva**, etapas que obrigam a desafiar o resultado padrão (Shin et al., 2026, https://arxiv.org/abs/2603.13036) [V].
    - **O peso dessa evidência:** é uma análise de risco — 63 fontes e o percurso por seis ferramentas —, sem estudo com usuários [FU]. As mitigações que ela propõe são as que este método já usa: painéis e perguntas antes de gerar (o briefing visual e os painéis de estilo, `04-direcao-de-arte.md`, passos 1 e 5) e o resultado ancorado nos tokens da marca, para que a convenção genérica apareça como desvio (`04-direcao-de-arte.md`, seção 4.1).
  - O próprio shadcn criou o `shadcn create` porque "todos os apps começaram a parecer iguais" (https://ui.shadcn.com/docs/changelog/2025-12-shadcn-create) [V].
  - As ferramentas de prototipação com IA partem do shadcn e do Tailwind e produzem telas "planas e intercambiáveis"; referências anexadas, painéis e especificações longas e específicas melhoram o resultado (NN/g, Wang e Brown, out. 2025, https://www.nngroup.com/articles/ai-prototyping/) [FU]. É uma segunda fonte, independente, da marca L8 (componente de biblioteca sem adaptação).
- **Na web aberta.** De 1.590 páginas do Show HN, pontuadas por 16 verificações determinísticas de CSS e de DOM (um navegador sem janela, o Playwright, lê o DOM e os estilos calculados; o autor não usa capturas nem deixa um modelo de linguagem julgar), **22% (347) acumulavam quatro marcas ou mais**, 32% (508) tinham duas ou três e 46% (735), zero ou uma (Krebs, 20.04.2026, https://www.adriankrebs.ch/blog/design-slop/) [FU]. Ressalvas: o autor estima de 5 a 10% de falso positivo, conferidos à mão; a análise e a redação foram assistidas por IA; o artigo cita ~1.400 páginas na introdução e 1.590 nos resultados, e lista 18 padrões onde diz 16; e o Show HN é de projetos de tecnologia, não de comércio local.

### 1.2 · O que custa é a suspeita

| Estudo | Achado | Evidência |
|---|---|---|
| CHI 2026, *extended abstracts* (Thorshaug, Schjelderup e Papachristos; n = 43; seis sites) | Sem aviso, os participantes preferiram os sites com imagem de IA. **Revelado o uso, a confiança migrou para os sites com fotografia**, com punição maior em governo e saúde (https://doi.org/10.1145/3772363.3798849) | [V] |
| NN/g, 21.08.2026 (n = 77) | Imagem de IA sem aviso foi tão bem quanto foto de banco; **quem suspeitou de IA avaliou o site pior** (https://www.nngroup.com/articles/ai-generated-images/) | [V] |
| Raptive, 2025 (3.000 adultos dos EUA) | Conteúdo tido como de IA: confiança −48%, autenticidade −57%, conexão emocional −60%, consideração de compra −14% (https://raptive.com/blog/the-ai-stink-is-real-and-its-costing-brands/) | [FU] pesquisa de empresa interessada |
| NIQ, dez. 2024 (mais de 2.000 espectadores, ~150 com EEG) | Anúncios gerados vistos como "irritantes, chatos e confusos", com ativação de memória mais fraca, mesmo nos anúncios percebidos como de alta qualidade (https://nielseniq.com/global/en/news-center/2024/niq-research-uncovers-hidden-consumer-attitudes-toward-ai-generated-ads/) | [FU] pesquisa de fornecedor |
| NIM, 2025 | O rótulo "feito por IA" no mesmo anúncio baixou credibilidade, apelo emocional, memória e intenção de clicar (https://www.nim.org/en/publications/detail/transparency-alone-does-not-create-trust) | [FU] |
| Washington State University (Cicek et al., 2024; mais de 1.000 adultos) | A palavra "inteligência artificial" na descrição de um produto baixou a intenção de compra, mais ainda em compras de risco, como eletrônicos caros, equipamento médico e serviços financeiros (*Journal of Hospitality Marketing & Management*; cobertura: https://www.heise.de/en/news/Study-AI-in-the-product-description-arouses-mistrust-among-customers-9824720.html) | [FU] |

**Leitura para o Atlas.** O dano não vem da ferramenta usada, vem da **percepção**: a cara de IA convida a suspeita, e a suspeita custa confiança. Nos nichos regulados do Atlas (nutrição, odontologia, psicologia, medicina, advocacia), a confiança é o produto. Por isso a avaliação é obrigatória nos três planos (`00-principios.md`).

**A contraevidência**, para não exagerar a leitura:
- Sem aviso, a imagem de IA no alto da página não reduziu a confiança; só quem suspeitou de IA avaliou pior (NN/g, 21.08.2026, n = 77, na tabela acima) [V].
- O anúncio de Natal da Coca-Cola feito com IA recebeu a nota máxima da System1, 5,9 estrelas, apesar da reação negativa na internet (https://system1group.com/ad-of-the-week/ai-or-no-ai-coke-gets-the-christmas-love) [FU].
- Revelar o uso de IA aumentou a confiança, mas só ~25% das pessoas notaram o aviso (Yahoo e Publicis, 2024, https://www.yahooinc.com/press/yahoo-publicis-media-survey-reveals-ai-ad-disclosure-increases-consumer-trust) [FU].

O que as leituras têm em comum: o custo está na **suspeita**, não na ferramenta. A regra do Atlas não muda: fotografia real do negócio e nenhuma escolha por omissão.

### 1.3 · Não é para ser estranho

- **A primeira impressão é rápida e conservadora.** Forma-se em ~50 ms (Lindgaard et al., 2006, https://doi.org/10.1080/01449290500330448) [V]. Entre 17 e 50 ms, favorece o simples e o típico do gênero (Tuch et al., 2012, https://doi.org/10.1016/j.ijhcs.2012.06.003) [V]. A complexidade visual e o colorido percebidos predizem essa impressão (Reinecke et al., CHI 2013, https://doi.org/10.1145/2470654.2481281) [V].
  - Na pesquisa de Reinecke et al., 548 pessoas avaliaram 450 sites: o colorido e a complexidade, com os dados demográficos, explicaram cerca de metade do apelo [V].
  - **Beleza e uso, nos dois sentidos.** Interface atraente é julgada mais fácil de usar (Kurosu e Kashimura, 1995, https://doi.org/10.1145/223355.223680; Tractinsky, 2000, https://doi.org/10.1016/S0953-5438(00)00031-X) [V]; mas a usabilidade também molda a beleza percebida (Tuch et al., *Computers in Human Behavior*, 2012, https://doi.org/10.1016/j.chb.2012.03.024) [V]. O acabamento não salva uma experiência quebrada.
  - **O visual pesa na credibilidade.** No estudo de credibilidade de Stanford (2.684 participantes), 46,1% dos comentários sobre credibilidade falavam da aparência do site; é fração de comentários, não de pessoas (https://advocacy.consumerreports.org/research/how-do-people-evaluate-a-web-sites-credibility) [FU].
  - **O expressivo ajuda, com limite.** Na pesquisa do Material 3 Expressive (Google, 2025; 46 estudos, mais de 18.000 participantes; pesquisa de fornecedor), os elementos-chave foram achados até 4× mais rápido, e até 87% dos participantes de 18 a 24 anos preferiram o desenho expressivo. A mesma fonte diz que quebrar padrões básicos de interação prejudicou o uso e que "uma minoria forte" preferiu o calmo (https://design.google/library/expressive-material-design-google-research) [FU].
- **A regra que sai daí** (REVISTO em 10.11.2026, pelo condutor; antes, "estrutura e navegação convencionais; a diferença vai para a camada da marca"): **a navegação convencional; a composição, a grade, a escala, a imagem e a forma de cada componente saem da direção desenhada** (`07-composicao.md`, seção 1; `04-direcao-de-arte.md`, seção 1).
- **Ativo distintivo vale por fama × unicidade** (Romaniuk, Instituto Ehrenberg-Bass, *Building Distinctive Brand Assets*, 2018) [FU]. O ponto de partida é que os compradores veem as marcas concorrentes como pouco diferenciadas (Romaniuk, Sharp e Ehrenberg, 2007) [FU]. O instituto pontua cada ativo por fama e por unicidade: o ativo famoso que o concorrente também usa cai no quadrante "evitar". O visual padrão de IA tem unicidade próxima de zero [NV: inferência, pelo próprio critério]. O que todo concorrente também usa — a tarja no título, o número grande com legenda — não distingue ninguém; o globo do logotipo, a esfera da capa e as fichas de latão da barbearia distinguem.

### 1.4 · As listas envelhecem

O que a Anthropic recomendava contra o genérico em novembro de 2025 virou marca de IA em 2026:

| Versão da skill `frontend-design` | Recomendava ou vedava |
|---|---|
| Novembro de 2025 | **Vedava** Inter, Roboto, Arial, fontes do sistema, degradê roxo sobre branco, Space Grotesk. **Recomendava** "malhas de degradê, texturas de ruído, … sombras dramáticas, … cursores próprios e grão", entradas escalonadas e "estados de hover que surpreendam" |
| Junho de 2026 | "A capa é uma tese." O número grande com legenda e degradê é "a resposta de modelo". Os três agrupamentos visuais (seção 5.2). "Animação extra contribui para a sensação de que o design foi gerado por IA" |
| Setembro de 2026 (vigente) | Acrescenta o kit de cartões de SaaS e o "cromo de modelo" (seção 5.4); as três marcas tipográficas "mais comuns de página gerada"; esmaecer e subir em toda seção "lê como gerado por IA"; o processo planejar → revisar contra um pedido parecido → construir → criticar com capturas |

Fontes: o histórico da skill até 26.10.2026 (https://github.com/anthropics/claude-code/commits/main/plugins/frontend-design/skills/frontend-design/SKILL.md) [V], lido nas três versões; desde 26.10.2026, a skill mora em https://github.com/anthropics/claude-plugins-official/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md (versão de 01.09.2026, commit `44490cc`) [V]. A mesma fonte diz que as marcas "are defaults rather than choices" e manda abrir "with the most characteristic thing in the subject's world" [V]: é a outra metade do freio, que o kit não tinha escrito.

**Consequências:**
- A Fraunces (na regra `overused-font`) e a Instrument Serif (entre os pares comuns de Krebs) mostram o ciclo: a fuga do padrão de ontem vira o padrão de hoje.
- Vários efeitos de identidade do Atlas vêm desse repertório: o grão e a luz que segue o cursor estavam entre as recomendações de 2025; o halo e o brilho colorido estão entre as marcas de 2026 (seção 7).

Por isso esta esteira trata a avaliação como **processo** (seção 4), e a lista de marcas (seção 5) como **calibração datada**, revista a cada trimestre (seção 9).

### 1.5 · Os limites da evidência

- **Nenhum estudo testou a reação de visitantes comuns a leiautes "com cara de IA".** A evidência de confiança da seção 1.2 é sobre imagem, conteúdo e anúncio; aplicá-la ao leiaute é extrapolação [NV]. Por isso a avaliação julga escolha e não pune ferramenta (princípio 1).
- **Pesquisa de empresa, sem relatório completo:** Raptive, NIQ, Getty e Google (o Material 3 Expressive) [FU].
- **Datas que divergem:** o artigo de Goree et al. data a aproximação dos sites de ~2007; a imprensa, de 2010 a 2016 [DIV].
- **Não encontrados** na pesquisa de 07.10.2026 (não procurar de novo sem pista nova): um ensaio chamado "The Great Sameness"; um texto da Smashing Magazine de 2024 a 2026 sobre o tema; um ensaio de Brad Frost de 2025.
- **Não lidos diretamente:** *Filterworld* (Chayka, 2024), o original de Boris Müller (2018) e "You never stop cultivating taste" (Figma, junho de 2026, lido só em resumo). Citá-los exige lê-los antes.

---

## 2. Os princípios

| # | Princípio | Objetivo |
|---|---|---|
| 1 | **Marca não é proibição.** Cada achado é **assinatura** (escolhida, com motivo escrito), **marca de IA** (está ali porque é o padrão) ou **neutro** (convenção de uso ou exigência de norma). Só a segunda se troca: a correção é a substituição por um recurso que cumpre a mesma função com os meios da marca, e nunca a retirada pura (passo 6). **O briefing manda:** se ele pede um dos visuais da lista, segue-se o briefing ("as palavras do próprio briefing sempre vencem", skill da Anthropic) | Evitar que a lista vire um catálogo de proibições que produz o seu próprio genérico |
| 2 | **Uma ideia ousada, em toda a página.** O mundo da marca, com os efeitos que saem da mesma matéria e da mesma luz; um ponto focal por cena. Antes de entregar, conferir cada acessório: o que não sai da matéria se troca por um que sai, e a retirada pura só passa com a prova de que eleva o que fica (passo 6). O conselho de Chanel, na skill da Anthropic, vale junto com a outra metade dela: "Open with the most characteristic thing in the subject's world". Revisto em 09.10.2026: "um elemento memorável; o resto, quieto" deixava a página chapada (`19-o-padrao-atlas.md`) | Vários efeitos espalhados, de origens diferentes, leem como gerados; um sistema orquestrado, não |
| 3 | **O assunto é a fonte.** Material, vocabulário e objetos do ofício do cliente. O teste: *caberia em qualquer site?* Se sim, não é do ofício | O que sai do assunto não se repete em outro cliente |
| 4 | **Estrutura carrega informação.** Numeração, rótulo, filete e moldura só entram se dizem algo verdadeiro do conteúdo (uma sequência real, uma categoria real) | A estrutura decorativa é o andaime visível do modelo |
| 5 | **Texto é design.** A frase que soa a slogan de modelo pesa tanto quanto um degradê | O texto pode deixar a página tão "de modelo" quanto o desenho (skill da Anthropic) |
| 6 | **Avalia-se a tela, não a intenção.** Julga-se o que foi construído, por capturas, nunca pelo plano, pelo comentário do código ou pela justificativa de quem fez | Mais de 25% das justificativas das ferramentas geradoras não estão no que elas geram (*Design Theater*) |
| 7 | **Fricção produtiva.** Os passos deste método são de propósito: obrigam a desafiar o padrão antes de construir | A geração sem esforço agrava a homogeneização (Shin et al., 2026) |
| 8 | **O piso de ofício não é a direção.** Passar em todas as conferências mecânicas não dá identidade. "Na dúvida entre o refinado e o comprometido, comprometa-se" (piso de ofício do Impeccable, https://github.com/pbakaus/impeccable) | A régua mede o mínimo; a identidade é outra conversa |
| 9 | **Trocar, não só tirar** (DECIDIDO em 08.11.2026, pelo condutor: "Não se pode apenas retirar, mas melhorar"). Toda marca é uma tentativa barata de cumprir uma função: a tarja quer dar ênfase, o rótulo quer situar, a faixa de números quer provar. A troca mantém a função e a cumpre com os meios da marca, tirados do catálogo de substituições (seção 5.11), das referências premiadas do quadro do projeto (`12-inspiracao-e-referencias.md`, seção 6.1) e do repertório (`22-repertorio.md`). O vazio também é escolha por omissão (seção 5.10) | Em vinte rodadas, o site de Andreia Meireles perdeu peças a cada crítica, sem elevação equivalente, e saiu "liso" (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`, fator 6). As marcas da Anthropic são "defaults rather than choices" [V]: a correção de uma omissão é uma escolha |

---

## 3. As duas avaliações

| | **Avaliação do plano** | **Avaliação do resultado** |
|---|---|---|
| **Quando** | Etapa 4 (direção de arte), antes de qualquer componente | Etapa 7 (antes do rascunho da segunda checagem) e etapa 11 (antes de publicar: a lista de publicação, `../qualidade/14-ciclo-de-qa.md`, seção 5); a cada redesenho |
| **O que se julga** | A direção desenhada: o conceito, o quadro de referências, as rotas, o sistema e as telas-chave, por imagens a densidade 2 (`04-direcao-de-arte.md`), com o `identidade.md` | O site construído, por capturas, ao lado das telas aprovadas e das referências-alvo |
| **Passos** (seção 4) | 0, 2 (sobre o plano), **3**, 5 | 0 a 8 |
| **Porta** | **Nenhuma escolha por omissão sem motivo escrito** (passo 3) | **Nenhuma marca de IA de peso alto sem a troca** (passo 6): a marca que passa nas cinco perguntas da seção 6 é acabamento; a que falha se troca, com a ficha e a prova. **E nenhuma camada do acabamento faltando** (seção 5.10) |
| **Quem faz** | O Claude Code | O Claude Code |
| **Quem decide** | Matheus Castro Oliveira de Luna Garcia (desenvolvimento; CTO a ratificar) | Idem; no site do Atlas, os sócios |
| **Onde fica** | `identidade.md`, seção "Testes" | `decisoes.md` e o relatório de QA (`../qualidade/11-design-e-anti-ia.md`) |

**Objetivo de haver duas.** Corrigir um plano custa uma frase; corrigir dez componentes custa um dia. A avaliação do plano pega o padrão antes que ele se espalhe; a do resultado pega o que o plano não previu e o que se perdeu entre o plano e a tela.

**Varia por plano** (o plano nunca decide a qualidade: `00-principios.md`):

| | [E] | [P] | [C] |
|---|---|---|---|
| Avaliação da direção | ✓ (sobre a direção própria: desde 08.11.2026, a direção de arte é a mesma em todo plano, `04-direcao-de-arte.md`) | ✓ | ✓ |
| Avaliação do resultado | ✓ | ✓ | ✓ |
| Teste de unicidade (passo 4) | Contra os outros clientes do Atlas no mesmo nicho | + três concorrentes locais | Idem, com capturas lado a lado |
| Teste do desconhecido (passo 5) | Nas peças desenhadas, se houver | ✓ | ✓, obrigatório na peça-assinatura |

**[ex] Nos sites de exemplo**, a avaliação é a mesma, com uma regra a mais: o exemplo mostra o que o cliente recebe. Nada de efeito que nenhum plano entrega.

---

## 4. O procedimento, passo a passo

### Passo 0 · O briefing visual

**Regra.** Antes de avaliar, ter escritas as cinco linhas (`04-direcao-de-arte.md`, passo 1):
1. o assunto;
2. o público;
3. a tarefa principal da página;
4. três adjetivos da marca;
5. **o único elemento memorável**.

**Objetivo.** Sem isso não há como separar assinatura de padrão: tudo parece escolha ou tudo parece acaso.

**Como conferir.** As cinco linhas estão no `identidade.md`, com data.

### Passo 1 · As capturas

**Regra** (revista em 08.11.2026). Cada página a **1440 × 900 com densidade 2** e a **390 × 844 com densidade 3**, em PNG: uma captura por cena, a página inteira para o ritmo, e o recorte a 100% (1:1) de cada foto maior que 400 px, com a ampliação efetiva medida; com o **movimento normal** (é o que o visitante vê) e a tira de quadros de cada transição e de cada cena ligada à rolagem. O protocolo inteiro está em `../qualidade/11-design-e-anti-ia.md`, seção 11.3. Mais os estados:
- o menu aberto;
- o hover e o foco da ação principal;
- um formulário com erro;
- um estado vazio e um carregando, onde houver.

**Objetivo.** Avaliar a tela (princípio 6). Na avaliação de 07.10.2026 foram 24 endereços (as 23 páginas e a 404) nas duas larguras. A 1× e em JPEG, ninguém viu, em vinte rodadas, a foto da capa do site de Andreia Meireles ampliada 2,25× numa tela de densidade 2 (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`, fatores 1 e 8; medido de novo em 08.11.2026 por `../qualidade/regua/conferir-imagem.mjs`).

**Como fazer.** Com o Playwright, num contexto próprio, contra o build de produção (`npm run build && npm start`), nunca contra o modo de desenvolvimento.
- **As cenas e a página inteira:** num site feito do kit, `node ferramentas/fotografar.mjs --movimento`, com o movimento normal, rolando a página antes da foto, para as revelações entrarem; sem a rolagem, a foto da página inteira as pegava escondidas (teste de 08.10.2026). A densidade 2 e 3, as cenas e a tira de quadros seguem o protocolo de `../qualidade/11-design-e-anti-ia.md`, seção 11.3, que a ferramenta da base faz desde 08.11.2026 (`--cenas`, `--quadros`, `--video`; a densidade 2 na mesa e 3 no celular, por padrão); o trecho de código de lá serve ao site com a ferramenta anterior.
- **Os recortes 1:1 das fotos:** `node producao/qualidade/regua/conferir-imagem.mjs --base=<endereço> --pagina=<cada página> --recortes=material/capturas/<rodada>/recortes`, que grava cada foto maior que 400 px na densidade da tela, com a ampliação efetiva ao lado (`../qualidade/02-regua.md`, seção 13).

**Atenção.**
- A captura de página inteira redimensiona a janela e pode **reiniciar a animação de entrada**: um título que "some" na foto se confere no navegador antes de virar achado (aconteceu em 07.10.2026).
- As capturas ficam na pasta temporária da sessão, fora do repositório.

### Passo 2 · A varredura das marcas

**Regra.** Percorrer o catálogo da seção 5, **categoria por categoria**, anotando cada achado com o **lugar exato**: página, seção, arquivo e, se der, a linha.

**Objetivo.** Achado sem lugar não se corrige; achado com lugar vira tarefa.

**Como fazer.**
- **Na avaliação do plano,** a varredura é sobre o texto do `identidade.md`: "acento terracota sobre creme" já é o agrupamento 1, antes de qualquer pixel.
- **Na do resultado,** sobre as capturas e o código.
- **A série se conta** (desde 14.10.2026): cada efeito e cada molde, por página, a 1440 e a 390 px, com o número no registro. O mesmo efeito em mais de um bloco da página, ou em todas as páginas, é M1 até prova em contrário (`20-repeticao-dentro-do-site.md`, seção 3).
- **Segunda opinião automática (ADOTADA em 14.10.2026, pedido do usuário).** O detector do Impeccable (regras em `crates/live/assets/antipatterns.json` do repositório dele, https://github.com/pbakaus/impeccable) acusa 62 padrões na 4.8.0: 31 de "slop" e 31 de qualidade (a 4.1.0, travada de 14.10 a 08.11.2026, tinha 61, e não os 59 que o kit dizia, que eram os do texto da habilidade 4.5.2). **Desde 08.11.2026, a versão do kit é a 4.8.0** (motor 0.1.18), com a habilidade instalada do pacote conferido por SHA-256 e sem ganchos (`../qualidade/15-revisao-do-impeccable.md`, seção 1). Ele é um instrumento a mais, e não a nota: o `critique` mede a usabilidade (Nielsen) e premia o mínimo ("Perfectly minimal"), e a nota de design é do painel de direção de arte (`../qualidade/15-revisao-do-impeccable.md`, seção 3). **Desde 16.10.2026, cada site fecha com o Impeccable a 100%:** o detector, o `critique` e o `audit`. O resultado é comparado com este catálogo, coluna a coluna (converge, só o Impeccable, só o kit, contradiz), e o que o Impeccable acha de real e o kit não tinha entra na seção 5, com a fonte (`../qualidade/15-revisao-do-impeccable.md`).

**Como conferir.** Cada categoria da seção 5 aparece no registro, mesmo que com "nenhum achado".

### Passo 3 · O teste do pedido parecido (a porta do plano)

**Regra.** Imaginar — ou, melhor, **gerar de fato, numa sessão limpa** — a página padrão para um pedido parecido com o do cliente. A sessão limpa é um subagente novo do Claude Code, com só o pedido parecido, ou uma sessão nova aberta pelo usuário. Quem não pode abrir nenhuma das duas (um subagente não abre outro) faz o teste imaginado e o registra como tal: ele vale como revisão, não como a porta do Profissional e do Completo, que fica para quem pode. Por exemplo:
- "site de barbearia de bairro em Niterói, escuro e elegante";
- "site de nutricionista, claro e acolhedor".

Comparar com o plano, eixo por eixo. **Tudo o que coincidir é revisto ou justificado por escrito**, dizendo o que mudou e por quê.

**Objetivo.** O padrão é o que sai quando ninguém escolhe; se o plano coincide com ele, ninguém escolheu. É o passo central da skill da Anthropic: revisar o plano contra um pedido parecido antes de escrever código, e só construir depois de confirmar a unicidade relativa.

**Como fazer** (registro no `identidade.md`):

| Eixo | Padrão do pedido parecido | O plano | Coincide? | Decisão |
|---|---|---|---|---|
| Paleta | Quase-preto, acento dourado | Verde-garrafa, latão, granilite | Parcial (latão) | Fica: latão é o material da cadeira do próprio salão (referência física nº 3) |
| Tipografia | Serifa itálica no título, Inter no texto | Letreiro de pintor no título, grotesca no texto | Não | — |
| Capa | Título centralizado, dois botões | Peça-assinatura no alto, título à esquerda, uma ação | Não | — |
| Estrutura | Rótulo acima de todo título, 01/02/03 | Sem rótulos; numeração só nos passos do agendamento, que são uma sequência | Não | — |
| Movimento | Esmaecer e subir em toda seção | Um gesto: a ficha que vira | Não | — |
| Texto | "Mais que um corte. Uma experiência." | "Corte na tesoura, 40 minutos, R$ 45." | Não | — |

**Como conferir.** A tabela existe, cada coincidência tem decisão, e **nenhuma escolha por omissão ficou sem motivo escrito**: é a porta da etapa 4 (`01-processo.md`).

**Atenção.** Gerar o padrão no mesmo contexto em que o plano foi feito contamina o teste: o modelo tende a se repetir. Sessão limpa, sem o `identidade.md`.

### Passo 4 · O teste de unicidade

**Regra.** Sem o logotipo, a capa a 390 e a 1440 px, lado a lado com:
- **[todos]** os outros clientes do Atlas no mesmo nicho;
- **[P][C]** três concorrentes locais, do briefing (`02-briefing.md`);
- as referências-alvo do quadro do projeto (de três a cinco premiadas, com as notas do júri; `12-inspiracao-e-referencias.md`, seção 6.1), para medir a distância de direção e de acabamento e para confirmar que nada da expressão delas foi copiado.

**Perguntas:**
- alguém reconhece a marca sem o logotipo?
- quais elementos são **ativos distintivos** (famosos **e** só nossos) e quais são genéricos?
- o par de fontes, a paleta ou a forma repetem as de outro cliente do mesmo nicho?

**Objetivo.** Fama × unicidade (seção 1.3). E dois clientes vizinhos com o mesmo site provariam que o Atlas vende modelo.

**Como conferir.** A regra de `04-direcao-de-arte.md`, seção 6: o segundo cliente de um nicho muda pelo menos dois de três — o par tipográfico, a família de cor e a forma. A automação proposta (semelhança perceptual das capturas e distância das paletas) está em `../qualidade/11-design-e-anti-ia.md`.

### Passo 5 · O teste do desconhecido

**Regra.** Para cada peça visual (a peça-assinatura, os ícones, o gesto, a textura), a pergunta não é "está bem desenhado?", é **"o que alguém que não sabe diria que isto é?"**.

**Objetivo.** Quem desenhou sabe o que desenhou e não enxerga o erro de leitura. Em setembro de 2026, um manômetro desenhado para a oficina foi retirado com uma palavra: *relógio*. Doze graduações em volta de um ponteiro se leem como relógio antes de qualquer outra coisa.

**Como conferir.** Mostrar a peça, fora de contexto, a alguém que não participou, e anotar a primeira palavra. Se a palavra não for a pretendida, a peça volta.

### Passo 6 · A troca, o veredito e o registro

**Regra** (DECIDIDO em 08.11.2026, pelo condutor: "Não se pode apenas retirar, mas melhorar"; REVISTO em 08.11.2026, pelo condutor, o veredito de 07.10.2026, que tinha uma coluna "Recomendação" de texto livre). Cada marca achada vira uma **ficha da troca**, com três partes:
1. **O diagnóstico:** a marca, o lugar, o peso, **a função** que ela tenta cumprir e por que ali é escolha por omissão (o que o pedido parecido faria no mesmo lugar).
2. **Duas ou três substituições** que cumprem a mesma função com os meios da marca, tiradas do catálogo de substituições (seção 5.11), das referências premiadas do quadro do projeto (`12-inspiracao-e-referencias.md`, seção 6.1) e do repertório (`22-repertorio.md`), cada uma com a fonte e com as marcas vizinhas conferidas, para não cair noutra marca (a coluna "Não pode virar" da seção 5.11).
3. **A escolhida e o porquê,** por quatro filtros, nesta ordem. Os dois primeiros eliminam; os dois últimos ordenam:
   1. **a lei e a privacidade:** o conselho do cliente, a LGPD, as licenças de fonte, imagem e código, a WCAG 2.2 AA (`16-acessibilidade.md`) e os princípios de privacidade (zero terceiros e zero cookies, `00-principios.md`);
   2. **a direção de arte aprovada:** a alternativa cabe no mundo da marca, na estratégia de cor, na escala, na grade e nas composições aprovadas; a que mudaria a direção não entra na rodada e vai ao condutor como proposta de direção;
   3. **o ganho no júri:** o painel de direção de arte estima, para cada alternativa, o ganho em cada critério do júri do Awwwards, de −2 a +2, pesado 40/30/20/10 (`../qualidade/11-design-e-anti-ia.md`, seção 11). Por exemplo, trocar a faixa de três números (L2) por uma foto em sangria com o número único na legenda pode dar design +1, usabilidade 0, criatividade +1 e conteúdo 0: 0,4 + 0,2 = +0,6. A estimativa é do painel, e não de quem constrói;
   4. **as outras marcas e o custo:** a alternativa não cai noutra marca, sai do mundo da marca (as cinco perguntas da seção 6) e cabe no tempo e no desempenho (60 quadros por segundo, `15-desempenho.md`).

**A prova é a mesma para tirar, trocar e acrescentar** (DECIDIDO em 10.11.2026, pelo condutor; antes, só a retirada passava pela prova). Toda mudança de peso alto (no ponto de decisão ou em todas as páginas) passa pela comparação às cegas do painel, nas duas ordens, e entra quando dois de três preferem o depois nas duas (`../qualidade/11-design-e-anti-ia.md`, seção 11.6.4). A medida do passo 2, abaixo, vale nos dois sentidos e ganha uma medida de clareza: a complexidade da primeira tela (`../qualidade/11-design-e-anti-ia.md`, seção 12, item 3).
- **A retirada** passa quando sobe uma medida de escala, de acabamento ou de clareza, e nenhuma piora;
- **o acréscimo** passa quando sobe uma medida de escala, de acabamento ou da camada que faltava, e a complexidade fica dentro do limite (`00-principios.md`, seção 9, o desempate);
- a média de design do painel não cai, nos dois casos.

A retirada que não sobe nada continua proibida: é o "liso".

**A retirada sem substituição é proibida,** salvo quando eleva a escala, o acabamento ou a clareza do que fica. O "menos é mais" bem-feito existe, e o júri o premia quando o pouco que fica está no máximo de escala e de acabamento (`12-inspiracao-e-referencias.md`, seção 3.6). A retirada passa só com a prova, em quatro passos:
1. **Nomear o que sobe:** a ficha diz qual elemento fica e como ele sobe (a foto que passa a ocupar a tela, o título que cresce de 64 para 96 px, a cena que ganha a tela para si).
2. **Medir antes e depois,** com o mesmo instrumento, a 1440 e a 390 px: a razão entre o título e o corpo; a área da peça dominante na primeira tela da cena; a ampliação efetiva da foto a densidade 2 (até 1,0; `../qualidade/regua/conferir-imagem.mjs`); os elementos na primeira tela da cena; os tons em uso (`../qualidade/regua/conferir-cor.mjs`); a contagem da série (`20-repeticao-dentro-do-site.md`, seção 3). Pelo menos uma medida de escala ou de acabamento sobe, e nenhuma piora.
3. **Comparar às cegas:** os três críticos do painel de direção de arte recebem o antes e o depois como A e B, sem saber qual é qual, duas vezes, com a ordem trocada (`../qualidade/11-design-e-anti-ia.md`, seção 11.6.4). Só conta a preferência que se repete nas duas ordens, porque o juiz de linguagem favorece a posição (Zheng et al., 2023, https://arxiv.org/abs/2306.05685) [V]. A retirada passa se pelo menos dois dos três preferem o depois nas duas ordens.
4. **Não perder nota:** a média de design do painel não cai.

Se um passo falha, a retirada se desfaz e entra uma das substituições da ficha. **Os defeitos** (as categorias D e Q, seções 5.8 e 5.9) se corrigem como sempre: tirar um defeito não é tirar design, e a troca está em fazer da exigência um acabamento (seção 5.11.9).

**A ficha**, uma por marca, no relatório da rodada e no `registros/lapidacao.md`:

| Campo | O que vai |
|---|---|
| **A marca** | O número (T1, L2...), o lugar (a página, a cena, o componente, o arquivo e a linha), a classe e o peso |
| **A função** | O que ela tenta fazer ("dar ênfase ao fato da consulta de uma hora") |
| **Por que é omissão** | O que o pedido parecido faria no mesmo lugar |
| **As substituições (2 ou 3)** | Para cada uma: o que é; a fonte (a linha da seção 5.11, o site premiado e a cena, ou o repertório); as marcas vizinhas conferidas; o ganho estimado pelo painel, de −2 a +2 por critério, e o total ponderado |
| **A escolhida** | Qual, e por que venceu nos quatro filtros |
| **A prova** | O par de capturas, antes e depois, a densidade 2; o resultado da comparação às cegas; na retirada, as medidas do passo 2 |
| **Quem decidiu** | O agente, dentro da direção aprovada; ou o condutor, quando a troca muda a direção |

**A tabela do veredito,** que resume as fichas por site, com a contagem por categoria:

| Achado | Onde | Item | Classe | Peso | A função | As substituições (com a fonte) | A escolhida e o porquê | A prova |
|---|---|---|---|---|---|---|---|---|
| Uma palavra do título destacada pela tarja | Aberturas · `components/paginas/abertura-de-pagina.tsx` | T1 | marca de IA | alto (título) | Dar ênfase ao fato do título | (a) a frase inteira como imagem, a 100 px ou mais (ERA Residence, Q Psychology); (b) o fato concreto como título, sem destaque; (c) o título atravessado pela foto do ofício (CRISP) | (a): cabe na escala aprovada e sobe o design; a (c) pede a foto que ainda não há | O par de capturas a densidade 2; três de três preferem o depois nas duas ordens |

**Objetivo.** Diante de um apontamento, a correção mais barata é apagar, e o site sai limpo, não rico: o site de Andreia Meireles perdeu, em vinte rodadas, a sombra longa das fotos, a faixa de vidro, a cena dos quatro tempos e boa parte dos recortes, sem elevação equivalente (`../estudos/2026-11-08-anti-ia-e-criticos.md`, seção 4.1) [V]. Escolher o que entra antes de tirar é a fricção produtiva do princípio 7. Quem faz alternativas em paralelo antes da crítica faz melhor e mais diverso (Dow et al., TOCHI 2010, https://doi.org/10.1145/1879831.1879836) [V]; diante de um desenho só, as pessoas criticam menos do que diante do mesmo desenho entre três (Tohidi et al., CHI 2006, https://doi.org/10.1145/1124772.1124960) [V]; e a comparação aos pares é mais confiável que a nota absoluta (Pollitt, 2012, https://doi.org/10.1080/0969594X.2012.665354) [V].

**Os pesos:**

| Peso | Quando | O que exige |
|---|---|---|
| **Alto** | No **ponto de decisão** — o título da capa ou de abertura, a ação principal, a primeira tela — **ou** repetido em todas as páginas, **quando duas condições se juntam:** o recurso coincide com o pedido parecido gerado em sessão limpa (passo 3) **e** falta o motivo escrito com as cinco perguntas (seção 6). Com uma só das duas, o peso é médio (REVISTO em 10.11.2026, pelo condutor; antes, o lugar bastava) | Corrigir antes do rascunho e antes de publicar: **é a porta** |
| **Médio** | Ocupa uma seção inteira, ou se repete em várias seções | Corrigir ou justificar por escrito no `decisoes.md` |
| **Baixo** | Detalhe isolado, fora do ponto de decisão (o rodapé, um vínculo) | Registrar; corrigir quando passar por ali |

**[RATIFICADO] Nos nichos de saúde** (nutrição, odontologia, psicologia, medicina), marca da categoria Imagem (I) pesa sempre alto. *Objetivo:* saúde foi, com governo, onde o estudo da CHI 2026 viu a punição maior à imagem de IA revelada.

**[DECIDIDO em 08.10.2026] O exemplo fictício sem foto possível** (o [ex] de um nicho de saúde, pelo teste de produção do zero, em que a I6 reprovava a própria porta):
- **A I6 se registra e não fecha a porta do exemplo.** Ela entra no relatório de QA como pendência do exemplo, com o peso, e o `decisoes.md` diz por quê: não há consultório de verdade para fotografar, e banco ou IA ficam vedados (`08-imagem-e-fotografia.md`).
- **O exemplo não finge foto:** nenhum retângulo cinza com "foto aqui", nenhuma silhueta. O peso vai para a **imagem construída**, que é do ofício e é verdadeira: o objeto do ofício em 3D ou em CSS 3D, com a matéria da marca; o estudo de material; a tipografia de cartaz; a luz (`00-principios.md`, seção 9, camada 4). O diagrama (`08-imagem-e-fotografia.md`, seção 2.3) é a função, nunca a única imagem da capa: o exemplo de odontologia de 08.10.2026 apostou nele e caiu na P4.
- **A página que só existe com foto** ("O consultório") sai do exemplo, ou se funde noutra, e o roteiro registra a fusão.
- **Num cliente, nada disso vale:** a foto real é do briefing (`02-briefing.md`), e a I6 fecha a porta como qualquer marca de peso alto.

**Defeito de qualidade não é peso:** a régua o reprova (`../qualidade/02-regua.md`). As marcas da categoria Q (seção 5.9) que a régua mede são falha dela, não da avaliação.

**Objetivo.** Uma marca no ponto de decisão é vista por todos e nos primeiros segundos, quando a impressão se forma; no rodapé, por poucos.

**Como conferir.** As fichas e a tabela estão no relatório de QA e no `registros/lapidacao.md`, e a decisão de cada achado de peso alto ou médio está no `decisoes.md`, com quem decidiu e quando. Nenhuma ficha sem as substituições; nenhuma retirada sem a prova dos quatro passos.

### Passo 7 · Reavaliar depois de corrigir

**Regra.** Novas capturas, nova varredura, nos lugares trocados e em volta; e, para cada troca, cada adição de peso alto e cada retirada, a comparação às cegas do antes e do depois pelo painel de direção de arte (`../qualidade/11-design-e-anti-ia.md`, seção 11.6.4).

**Objetivo.** A correção de uma marca costuma revelar a próxima: tirada a tarja do título, a capa centralizada aparece. E a troca que piorou a tela se desfaz pela prova, e não pelo gosto da rodada seguinte.

### Passo 8 · Anotar o que se tentou

**Regra.** Registrar no `decisoes.md` do cliente, e na lista de identidades por nicho do Atlas (`04-direcao-de-arte.md`, seção 6):
- o que se tentou;
- o que foi recusado e por quê.

**Objetivo.** "Criadores humanos têm memória e tentam fazer algo novo a cada vez" (skill da Anthropic). O modelo não tem: a anotação é a memória que impede o próximo cliente de receber a mesma ideia.

---

## 5. O catálogo das marcas

**Como se usa este catálogo** (DECIDIDO em 08.11.2026, pelo condutor). **Cada marca é um sinal que se diagnostica e se troca, e não um veto que se apaga.** A presença de uma marca não prevê a nota do júri: há marca de catálogo em Menção Honrosa, em Site do Dia, em Site do Mês e no Site do Ano de 2025 (o selo acima do título do Heva Health, a serifa itálica de 104 px dele, o título de quatro linhas a 128 px do Q Psychology, o quase-preto com o acento ácido do Lando Norris), e o que os sustenta é o que está lá: a imagem dominante em sangria, a letra de exibição em escala, a cena que conduz a rolagem (`../estudos/2026-11-08-anti-ia-e-criticos.md`, seção 2.2) [V]. Por isso a avaliação não pergunta só "tem marca?", e sim "o que carrega esta tela, e a marca o enfraquece?". O recurso da lista que a direção de arte escolheu pela marca e que passa nas cinco perguntas da seção 6 é acabamento. O que é escolha por omissão se troca, pela ficha do passo 6 e pelo catálogo de substituições da seção 5.11. Tirar não é a correção padrão: a correção é elevar (a escala, o acabamento, a matéria) ou trocar pelo que a marca pede.

Cada item traz como reconhecê-lo, a fonte e a evidência. **[V]** quando duas fontes independentes o apontam; **[FU]** quando uma só. **A marca [FU] é aviso, e nunca porta:** sobe a [V] quando uma segunda fonte independente a confirma (seção 9) (DECIDIDO em 10.11.2026, pelo condutor). Os nomes entre crases são as regras do detector Impeccable (`antipatterns.json`, lido em 08.10.2026). O que pôr no lugar de cada uma está na seção 5.11, na mesma ordem.

Fontes da lista:
- skill `frontend-design` da Anthropic, versão de setembro de 2026;
- o detector Impeccable e o "piso de ofício" dele (`reference/craft-floor.md`);
- Krebs, 2026;
- a avaliação de 07.10.2026.

**O vernáculo premiado** (desde 10.11.2026, pelo condutor). Para as marcas das seções 5.1 a 5.5, os premiados verificados que as usam e o que os separa do genérico. É a coluna "O vernáculo premiado" das cinco tabelas, reunida aqui numa tabela só: a marca que está nela se usa com o motivo escrito (as cinco perguntas da seção 6), e o que a separa do genérico é a condição. A marca sem linha aqui ainda não tem premiado verificado; a tabela se revê com as âncoras, a cada trimestre (`../qualidade/11-design-e-anti-ia.md`, seção 11.7), e cada linha nova traz a captura e a data.

| Marca | Os premiados verificados que a usam | O que os separa do genérico |
|---|---|---|
| T1 | ERA Residence, Site do Dia em 31.08.2026, 7,61: a palavra "Estepona" em letra manuscrita sobre o título (perto da T1) | O destaque é outra letra, com papel no lugar, e não o itálico ou a cor sobre uma palavra do título |
| T2 | Heva Health, Site do Dia em 26.07.2024, 7,11: o selo "HSA / FSA eligible" acima do título | O selo carrega um fato decisivo para quem visita; não repete nem anuncia o título |
| T3 | Son Daven, Site do Dia em 05.06.2026, 7,62 (a citação em caixa-alta); ERA Residence (o texto em caixa-alta espaçada); Renate Rechner, Site do Dia em 13.05.2016, 7,53 ("CHANGE YOUR PERSPECTIVE") | A caixa-alta é a voz de um elemento só, com a letra de fundição, e não o estilo de todo rótulo |
| T4 | Heva Health: o Inter no corpo | A família padrão só no corpo; a exibição, em letra de fundição, carrega a página |
| T5 | Heva Health: a PP Editorial New itálica a 104 px no título da capa | A serifa itálica escolhida pela direção, sobre a fotografia de borda a borda |
| T7 | Floema, Site do Dia em 13.05.2026, 7,65: a razão de 3,6 | O dominante é o objeto fotografado, e não o texto (`05-tipografia.md`, seção 6.3) |
| T8 | Q Psychology, Menção Honrosa em 23.01.2025: quatro linhas a 128 px | A frase sobre a foto do consultório em sangria, ou sozinha num campo de cor: a frase é a imagem |
| L2 | Institute of Health, Menção Honrosa em 05.02.2026 (966, 46, 22 na capa); Son Daven ("UP TO 10%", "UP TO 30%") | Os números sobre as fotos que se sucedem, ou junto da foto em sangria; nunca a faixa sozinha |
| C2 | Lando Norris, Site do Dia em 17.11.2025, 8,18, listado como Site do Ano de 2025: #D2FF00 sobre #111112 | O quase-preto com o acento ácido sustenta o 3D e a interação por gesto; a cor é a da marca do cliente |

Fonte de todas as linhas: as capturas e o DOM a 1440 × 900 e as páginas do Awwwards, em `../estudos/2026-11-08-anti-ia-e-criticos.md`, seção 2.2 [V].

### 5.1 · Tipografia (T)

| # | Marca | Como reconhecer | Fonte | Ev. |
|---|---|---|---|---|
| T1 | **Uma palavra ou expressão do título destacada** (itálico, negrito, outra cor, tarja, onda) | Dentro do `h1`/`h2`, um trecho com estilo diferente do resto | Anthropic: está entre as marcas tipográficas que são "as mais comuns de página gerada"; Krebs: "palavra de destaque em serifa itálica num título em Inter" | [V] |
| T2 | **Rótulo pequeno acima do título que o nomeia ou o anuncia** (kicker, *eyebrow*), em caixa-alta espaçada, ou como "pílula" acima do título da capa. Não é T2 o selo que carrega um fato decisivo para quem visita (o convênio aceito, o atendimento a distância), como o "HSA / FSA eligible" do Heva Health, Site do Dia em 26.07.2024 | Um bloco curto, de corpo pequeno, logo acima de um título, que repete ou anuncia o que o título diz | Anthropic; `kicker-above-heading` ("vedado de vez, repetido ou não": o kit diverge no selo de fato, desde 08.11.2026); `hero-eyebrow-chip`; Krebs ("selo acima do h1"); a captura de 07.11.2026 (`../estudos/2026-11-08-anti-ia-e-criticos.md`, seção 2.2) | [V] |
| T3 | **Caixa-alta nos rótulos** | Rótulos em `uppercase` com espaçamento aberto | Anthropic; Krebs | [V] |
| T4 | **Família padrão escolhida por omissão** | Inter, Roboto, Arial, fonte do sistema; Geist, Plus Jakarta Sans, Space Grotesk, Fraunces; pares com Instrument Serif | Anthropic (nov. 2025); `overused-font`; Krebs | [V] |
| T5 | **Serifa itálica de grande corpo como título da capa, por omissão** | Fraunces, Recoleta, Playfair, Newsreader itálica no `h1` sem que a direção aprovada a escolha. Escolhida pela direção, com a letra do mundo da marca ou do cliente, é neutra: o Heva Health, Site do Dia em 26.07.2024, abre com a PP Editorial New itálica a 104 px | `italic-serif-display` ("o registro editorial pode querer isso: julgar pelo contexto"); a medida de 08.11.2026 | [FU] |
| T6 | **Hierarquia achatada** | Degraus vizinhos a menos de 1,25× um do outro | `flat-type-hierarchy` | [FU] |
| T7 | **Título "no meio"** | Na capa cujo dominante é o texto (a tipográfica, ou sem o tipo declarado; `05-tipografia.md`, seção 6.3), razão entre o título e o corpo abaixo de 4 na mesa; entre 4 e 5, só na exibição serena declarada (`05-tipografia.md`). A capa que a foto ou o objeto carrega pode ter a razão menor: o Floema, Site do Mês em maio de 2026, tem 3,6, e o Institute of Health, Menção Honrosa em 05.02.2026, 4,0 | Medição de 46 sites, setembro de 2026; a medida de 08.11.2026 | [FU] |
| T8 | **Frase inteira em corpo de exibição que empurra a imagem ou a ação para fora da primeira tela** | Título longo que ocupa a primeira tela no lugar da imagem e da ação. Sobre a imagem, sendo a imagem, não é T8: o Q Psychology, Menção Honrosa em 23.01.2025, abre com quatro linhas a 128 px sobre a foto do consultório | `oversized-h1`; a captura de 08.11.2026 | [FU] |
| T9 | **Espaçamento negativo extremo** | `letter-spacing` abaixo de −0,04 em | `extreme-negative-tracking`; piso de ofício | [FU] |
| T10 | **Monoespaçada como fantasia** | Rótulos de dado em monoespaçada sem que o conteúdo seja código, dado ou medida | Anthropic ("monoespaçada para rótulos pequenos de dados"); piso de ofício | [V] |
| T11 | **Fonte do sistema como voz de exibição** de um mundo próprio | Impact, Arial Black, a sans da plataforma no título de uma marca | Piso de ofício ("a fonte instalada mais próxima é uma falha, não uma reserva") | [FU] |
| T12 | **A entrelinha de exibição que corta os acentos** (desde 16.10.2026) | Caixa-alta condensada com entrelinha abaixo de ~1,0: o til, a cedilha, o agudo e a vírgula de uma linha batem na outra ("BALCÃO" sobre "CONTA" e "ORÇAMENTO" sobre "POR", no depósito). É a marca do modelo pensado em inglês, que não tem diacríticos. Confere-se Ã, Ç, Á e a vírgula a 320, 390 e 1440 px | Avaliação A do `critique` do Impeccable, 16.10.2026 (o detector não a pega) | [FU] |

### 5.2 · Cor e superfície (C)

| # | Marca | Como reconhecer | Fonte | Ev. |
|---|---|---|---|---|
| C1 | **Agrupamento 1:** fundo creme (~#F4F1EA), serifa de alto contraste e acento terracota ou argila (~#D97757) | O trio junto, num pedido que não o pediu | Anthropic (jun. e set. 2026); `cream-palette` | [V] |
| C2 | **Agrupamento 2:** quase-preto com um único acento ácido (verde-limão, vermelhão) | Fundo escuro, um acento saturado | Anthropic | [FU] |
| C3 | **Agrupamento 3:** o "jornal" — filetes finos, raio zero, colunas densas | Página de folha de jornal sem que o assunto seja editorial | Anthropic | [FU] |
| C4 | **Degradê roxo-violeta; ciano sobre escuro** | Um degradê nessas cores basta; neon chapado no escuro conta com um segundo matiz desses | `ai-color-palette` ("as marcas mais reconhecíveis"); Anthropic (nov. 2025); Krebs ("roxo como padrão"); Adam Wathan sobre o `bg-indigo-500` (https://x.com/adamwathan/status/1953510802159219096) [FU] | [V] |
| C5 | **Texto em degradê** | `background-clip: text` em título ou número | `gradient-text`; piso de ofício | [V] |
| C6 | **Brilho e halo coloridos** | Sombra colorida de deslocamento zero; sombra colorida borrada em fundo escuro (`dark-glow`); mancha radial saturada no centro, sumindo nas bordas (`radial-halo`); "holofote" na cor do acento atrás da capa (`radial-spotlight-glow`) | Impeccable; piso de ofício ("halo colorido de deslocamento zero é decoração"); Krebs ("brilhos coloridos grandes") | [V] |
| C7 | **Quase-preto tingido** no lugar do preto | `#0B0B0B`, `#111` e vizinhos | Anthropic | [FU] |
| C8 | **Escuro permanente com texto cinza** e baixo contraste do corpo | Tema escuro sem motivo de cena; corpo em cinza médio | Krebs | [FU] |
| C9 | **Listras e grade como fundo** | Degradê repetido em listras como superfície (`repeating-stripes-gradient`); grade de linhas finas em célula fixa (`codex-grid-background`) | Impeccable (`repeating-stripes-gradient`, `codex-grid-background`). Revisto em 08.11.2026: a citação "lavagens de degradê como decoração", que estava aqui, é do kit de cartões de SaaS da Anthropic (C12), e citada na C9 fez o kit tratar todo degradê como marca (`../estudos/2026-11-08-cor-e-harmonia.md`, C-22) | [FU] |
| C10 | **Vidro e desfoque decorativos** | `backdrop-filter` em tudo, sem função | Piso de ofício; Krebs ("glassmorphism") | [V] |
| C11 | **Borda colorida grossa num lado** de cartão, item, aviso | `border-left` (ou `top`) colorida acima de 1 px; borda de acento em cartão arredondado (`border-accent-on-rounded`) | `side-tab` ("a marca mais reconhecível de interface gerada"); piso de ofício; Krebs | [V] |
| C12 | **Filete fino e sombra larga em toda a fileira**; a mesma sombra cinza suave sob cada cartão | Todos os cartões de uma fileira com borda de 1 px e sombra difusa; `rgba(0,0,0,.1)` em todos | `gpt-thin-border-wide-shadow`; Anthropic (kit de SaaS, onde está também o "gradient washes as decoration": o degradê sem direção nem origem, igual em todo cartão, é desta marca, e não da C9) | [V] |
| C13 | **Claro ou escuro pela categoria**, não pela cena de uso | "Barbearia é escura", "saúde é clara", sem a cena escrita | Piso de ofício ("escolha pela cena: quem, onde, sob que luz") | [FU] |
| C14 | **A luz complementar em alfa baixo** (desde 17.10.2026; o Fim do Atlas) | O acento quente (bronze, laranja) em opacidade baixa sobre o fundo frio (o navy) não acende: mistura-se em cinza-lama. A luz numa cena escura é o próprio fundo mais claro, no mesmo matiz. Vale também ao contrário e sobre a foto: a caixa fria translúcida sobre a pele (o azul #A2B9C2 a 70% sobre um tom de pele médio dá um cinza de croma 0,004, medido em 08.11.2026) acinzenta o rosto. A caixa translúcida vai sobre a parede, o prato ou a mesa; sobre a pessoa, só opaca (Itten: as complementares, misturadas, "se aniquilam em cinza") | Avaliação A do `critique` do Impeccable, 16.10.2026; a medida dos esboços da direção do Atlas (o detector não a pega); `../estudos/2026-11-08-cor-e-harmonia.md`, C-23 | [FU] |
| C15 | **A emenda que vira névoa** (desde 17.10.2026; /duvidas do Atlas; medida desde 08.11.2026) | A passagem entre duas cenas em que 40% ou mais do comprimento, e pelo menos 60 px, fica cinza (L de 0,45 a 0,80, croma abaixo de 0,035): o degradê de duas paradas entre pontas quase neutras, em qualquer espaço de cor. Pior no celular, onde a faixa ocupa um quarto da tela. **O degradê com parada de croma não é a marca:** é a emenda recomendada (`06-cor-forma-e-superficie.md`, seção 9.1). `../qualidade/regua/conferir-cor.mjs` avisa a névoa | Avaliação A do `critique` do Impeccable, 16.10.2026; a medida de 08.11.2026 (a névoa com duas paradas, o degradê sem névoa com a parada de sálvia: `../estudos/2026-11-08-cor-e-harmonia.md`, seção 6.3, e o autoteste de `conferir-cor`) | [FU] |

**Exceções que a própria fonte admite:**
- **C9:** a grade cabe em superfície real de medida, mapa ou planta;
- **C1, C2, C3, C7:** são legítimos quando o briefing os pede (princípio 1) ou quando a origem material está escrita no `identidade.md` (REVISTO em 08.11.2026, pelo condutor; antes, só C2 e C3, só pelo briefing). O Lando Norris, Site do Ano de 2025, usa o quase-preto com o verde-ácido (#111112 e #D2FF00); o Ballena e o Tandjung Sari, o creme e a terracota do lugar (`19-o-padrao-atlas.md`, seção 5.1, item 8) [V];
- **a cor do logotipo do cliente nunca conta como marca** (DECIDIDO em 08.11.2026). A fonte diz que os agrupamentos são "defaults rather than choices" e que, quando o briefing fixa a direção, ele vence (a skill `frontend-design`, lida em 08.11.2026) [V]. O logotipo de Andreia Meireles, o quase-preto oliva com o lima, tem a forma da C2 e é dela. Sem a exceção, o catálogo empurrava para longe da cor do próprio cliente (`../estudos/2026-11-08-cor-e-harmonia.md`, C-25).

### 5.3 · Leiaute e estrutura (L)

| # | Marca | Como reconhecer | Fonte | Ev. |
|---|---|---|---|---|
| L1 | **Capa centralizada:** título, parágrafo e dois botões, numa sans genérica | Tudo no eixo central, na primeira tela | Krebs ("capa centralizada numa sans genérica"); avaliação de 07.10 | [FU] |
| L2 | **O modelo do número grande:** número grande, legenda pequena, estatísticas de apoio, acento em degradê; faixas de estatística | Fileira de 3 ou 4 números com legenda | Anthropic ("o tratamento padrão"); piso de ofício ("modelo da métrica na capa"); Krebs ("fileiras de estatística") | [V] |
| L3 | **O kit de cartões de SaaS** | Conteúdo picado em cartões iguais, um raio para tudo, a mesma sombra; quadradinho com ícone acima de cada título (`icon-tile-stack`: "todo gerador produz exatamente esta forma") | Anthropic; Impeccable; Krebs ("cartões iguais com ícone no alto") | [V] |
| L4 | **Cartão dentro de cartão** | Contêiner com borda ou fundo dentro de outro igual | `nested-cards`; piso de ofício | [V] |
| L5 | **Numeração 01 / 02 / 03 em conteúdo que não é sequência** | Números ao lado de títulos de seção, na navegação, em itens sem ordem | Anthropic; `numbered-section-labels`; piso de ofício | [V] |
| L6 | **Espaçamento monótono** | O mesmo espaço em toda parte, sem agrupar nem separar | `monotonous-spacing` | [FU] |
| L7 | **Modal sem necessidade** | Diálogo para tarefa que não pede interrupção nem foco protegido | Piso de ofício | [FU] |
| L8 | **Componente de biblioteca sem adaptação** | O shadcn/ui com os estilos de fábrica | Krebs; o motivo do `shadcn create` | [V] |
| L9 | **Enfeite no lugar de conteúdo** | Minigráfico, anel de progresso ou retângulo arredondado vazio ocupando o lugar do que deveria estar ali | Piso de ofício | [FU] |
| L10 | **O vazio sem função** (desde 17.10.2026; o Atlas) | Uma faixa ou meia coluna vazia que não separa cenas nem agrupa nada: o mar de 180 a 290 px entre a última ação e o rodapé; os 45% da coluna vazios sob um título na margem, com o bloco encostado no canto. Não é o respiro do sistema (o mesmo intervalo entre conteúdos), que se mede igual em todo o site | Avaliação A do `critique` do Impeccable, segundo fechamento do Atlas, 17.10.2026 (o detector não a pega) | [FU] |

### 5.4 · Cromo de modelo (K): aparece qualquer que seja o assunto

| # | Marca | Como reconhecer | Fonte | Ev. |
|---|---|---|---|---|
| K1 | **Metadados ligados por ponto médio** | "A · B · C" | Anthropic | [FU] |
| K2 | **Rótulo "PALAVRA — fragmento"** | Caixa-alta, travessão espaçado, complemento | Anthropic | [FU] |
| K3 | **Seta acrescentada a todo vínculo e botão** | "→" ou "›" no fim de todo vínculo | Anthropic | [FU] |
| K4 | **Faixa que rola sem fim**; faixa de logotipos "confiam em nós" | Letreiro contínuo (`marquee`) | Impeccable ("exige uma atenção que não conquistou e esconde metade do conteúdo"); avaliação de 07.10 | [FU] |
| K5 | **Emoji ou glifo como ícone** | Emoji na navegação, no cartão, no botão | Krebs; piso de ofício ("ícones são desenhados, num traço e num peso") | [V] |
| K6 | **Ponto pulsando e cursor piscando de enfeite** | Bolinha que pulsa sem dado vivo (`pulsing-dot`); cursor piscando sem campo de texto (`blinking-cursor`) | Impeccable | [FU] |
| K7 | **Enfeite de ferramenta de desenho** (desde 03.11.2026) | Mira, marca de corte, alça de seleção, guia tracejada e régua como ornamento da página. Não é a marca quando é o próprio ofício (a gráfica, o escritório de arquitetura) e sai do mundo da marca (`19-o-padrao-atlas.md`) | taste-skill, `references/tells.md`, seção 4 (Leonxlnx, commit `12af471`, lida em 03.11.2026) | [FU] |
| K8 | **Metadados de agência** (desde 03.11.2026) | Hora local, coordenadas, clima, carimbo de versão, "©2026 — Role" espalhados pela tela. Não é a marca o dado vivo que serve a quem visita: o horário de cada dia e o "aberto agora" (`14-funcionalidades/01-base-de-todo-site.md`) | Idem; soma-se à K1 | [FU] |

**Exceção (K6):** o pulso cabe num indicador ligado a dado vivo de verdade (o "aberto agora" calculado pelo relógio, como o estado da loja do depósito).

### 5.5 · Movimento (M)

| # | Marca | Como reconhecer | Fonte | Ev. |
|---|---|---|---|---|
| M1 | **Esmaecer e subir em toda seção; hover em todo cartão; o mesmo efeito em série** | A mesma entrada em cada bloco; a mesma subida com sombra em todo cartão de uma grade igual; o mesmo efeito em toda seção, todo cartão, todo título ou toda ação (a mesma luz em todo bloco, a mesma tarja em todo título, o mesmo brilho em todo botão). Conta-se por página (`20-repeticao-dentro-do-site.md`, seção 3). Não é M1 o vocabulário de interação da marca, com uma resposta por papel (`09-movimento.md`, seção 13), nem o mesmo efeito em sites diferentes | Anthropic ("o padrão genérico, lê como gerado por IA"); piso de ofício ("entradas idênticas"); o usuário, 14.10.2026: "parecendo que você está spamando os mesmos componentes" | [V] |
| M2 | **Efeitos espalhados** em vez de um momento orquestrado | Vários gestos diferentes na mesma página, de origens diferentes; o sorteio, em que a mesma ação ou o mesmo papel responde de um jeito em cada instância (no início do Atlas, achado pela segunda crítica de fora, de 16.10.2026, as três "Montar orçamento" com três respostas: `20-repeticao-dentro-do-site.md`, seção 5). Os momentos de cada cena, saídos da mesma matéria e da mesma luz, não são M2 (`09-movimento.md`, seção 12) | Anthropic; piso de ofício ("um momento autoral"); a segunda crítica de fora do Atlas, 16.10.2026 | [V] |
| M3 | **Quique e elástico** | Curvas com `bounce`, `elastic`, mola com oscilação | `bounce-easing` | [FU] |
| M4 | **Movimento que não responde a nada** | Animação que não segue uma ação nem chama a atenção para algo. A passiva ligada ao sentido do objeto, com pausa e parada fora da tela, não é a M4 (`09-movimento.md`, seção 14); a peça de brilho solta, sim | Anthropic (jun. 2026: "animação extra contribui para a sensação de que o design foi gerado") | [FU] |
| M5 | **Texto partido em letras animadas** | Título que se compõe letra a letra | `09-movimento.md`, seção 9; régua (o `h1` lido contra o desenhado) | [FU] |
| M6 | **Conteúdo invisível em repouso** | Texto que fica em opacidade 0 se a entrada falha (`content-hidden-at-rest`) | Impeccable; piso de ofício (a entrada parte de um estado **já visível**, com desaceleração exponencial) | [FU] |
| M7 | **Brilho que passa em todo botão; carrossel que avança sozinho** | O mesmo brilho em todas as ações, de todos os tamanhos; carrossel automático. A faixa de luz só na ação principal, saída da matéria da marca, não é M7 (`09-movimento.md`, seção 13.3) | Avaliação de 07.10; NN/g, https://www.nngroup.com/articles/auto-forwarding/ | [V] |
| M8 | **Sequestro da rolagem** (REVISTO em 08.11.2026, pelo condutor; antes, "Rolagem com inércia; sequestro da rolagem") | A rolagem que muda de direção ou de velocidade à força, salta de seção, prende sem saída ou deixa de responder ao gesto, à tecla, à âncora ou à busca do navegador. A rolagem com inércia nas condições de `09-movimento.md`, seção 15.3 (o movimento reduzido sem suavização, as âncoras, a busca na página, o teclado, o foco e as áreas de rolagem interna) e a cena presa nativa (`position: sticky` com `animation-timeline`, seção 15.2) não são M8 quando a direção aprovada as escolhe. A Lenis aparece no HTML de dois Sites do Mês de 2026 (Son Daven e ERA Residence), de uma Menção Honrosa de nutrição (Institute of Health) e do Site do Ano de 2025 (Lando Norris), lidos em 08.11.2026 | NN/g sobre *scrolljacking*; `../estudos/2026-11-08-anti-ia-e-criticos.md`, seção 3.1; `../estudos/2026-11-08-limitadores-e-conducao.md`, M-05 | [V] |

> **DEPENDE DOS SÓCIOS.** A ata v3.0, V, diz: "Rolagem com inércia | Descartada em definitivo" (DECIDIDO). A linha nova da M8 é a regra da esteira desde 08.11.2026, por decisão do condutor, e vai à próxima reunião dos sócios, com a proposta de texto de `../estudos/2026-11-08-limitadores-e-conducao.md`, seção 7.1. A divergência está registrada em `13-tecnologia-e-estrutura.md`, seção 9.1. **Até a revisão da ata pelos sócios, vale o texto da ata nos contratos em curso.**

### 5.6 · Texto (X)

| # | Marca | Como reconhecer | Fonte | Ev. |
|---|---|---|---|---|
| X1 | **Aforismo em dois tempos** em três seções ou mais | "Não é um recurso. É uma plataforma."; "X. Sem Y." Uma vez, tudo bem: o padrão é que denuncia | `aphoristic-cadence` | [FU] |
| X2 | **Palavras-moldura** | Eleve, transforme, potencialize, de ponta, nível empresarial, próxima geração, solução completa | `marketing-buzzword`; Anthropic | [V] |
| X3 | **Travessão em excesso** | 8 ou mais travessões, perto de um a cada 500 caracteres do corpo | `em-dash-overuse` (só aviso: gente usa travessão) | [FU] |
| X4 | **"Teatro"** | "não é teatro", "sem teatro" | `theater-slop-phrase` | [FU] |
| X5 | **Botão que não diz o que faz** | "Saiba mais", "Enviar", "Clique aqui" | Anthropic ("uma ação diz exatamente o que acontece") | [FU] |
| X6 | **Falha que pede desculpa, vazio que lamenta** | "Ops! Algo deu errado :(", "Nada aqui." | Anthropic ("erros não pedem desculpa e nunca são vagos") | [FU] |
| X7 | **A mesma frase três vezes no mesmo cartão** | Rótulo repetido em cada espaço do modelo | `repeated-container-text` | [FU] |
| X8 | **Promessa sem prova** | Superlativo, número sem fonte, depoimento inventado | `10-texto-e-conteudo.md`; ata v3.0, IV.1 | [V] |
| X9 | **A prova em jargão de ofício** (desde 18.10.2026; o Atlas) | Uma medida técnica mostrada a quem compra: KB, ms, "folhas de estilo", "sem script", "equirretangular". Quem lê entende a intenção e não lê a figura. Confere-se pelo teste do desconhecido (passo 5): a peça chamada de "coisa de programador" é a marca | Avaliação A do `critique` do Impeccable, 18.10.2026 (Nielsen 2, nota 2/4; a persona Jordan); o teste do desconhecido de 18.10.2026 (3 de 3: "coisa de programador", "relatório de engenheiro"). As duas fontes são do mesmo fechamento, e o teste pode ter sido feito por agentes | [FU] |

### 5.7 · Imagem (I)

| # | Marca | Como reconhecer | Fonte | Ev. |
|---|---|---|---|---|
| I1 | **Foto de banco crua, ilustração genérica, 3D de "bolhas"** (revista em 08.11.2026) | Foto que serviria a qualquer negócio: a de banco sem tratamento nem papel na composição, a primeira da busca, o clichê do ramo (na nutrição, a salada sorridente e a fita métrica); a de banco no lugar da foto do cliente. A ilustração de biblioteca como veio, na cor de fábrica e na cena de escritório | NN/g (fotos genéricas são ignoradas); avaliação de 07.10; revista em 08.11.2026 (`08-imagem-e-fotografia.md`, seções 2.2 e 2.3; o repertório de banco e de ilustração, `22-repertorio.md`, seções 5 e 6): o que a pesquisa mediu foi a foto genérica, e não a origem dela | [V] |
| I2 | **Imagem gerada por IA** | — | **Vedada** desde 12.09.2026 (`08-imagem-e-fotografia.md`) | — |
| I3 | **Ilustração montada com formas primitivas** | SVG grande feito de círculos e retângulos. Não é I3 o diagrama do ofício que sai de dado ou de referência escrita, como o mapa do bairro, do OpenStreetMap, e o odontograma, pela numeração FDI (`08-imagem-e-fotografia.md`, seção 2.3) | `shape-assembled-illustration` | [FU] |
| I4 | **Recorte geométrico ou "orgânico" feito por código** | `clip-path` com muitos vértices ou curvas imitando rasgo, mancha, silhueta (`organic-clip-path`); máscara geométrica no lugar do contorno de uma foto. Não é I4 o contorno derivado da alfa da própria foto (`08-imagem-e-fotografia.md`, seção 5.1; `ferramentas/recortar-contorno.mjs`) | Impeccable; piso de ofício | [FU] |
| I5 | **Imagem enterrada** | Foto sob véu quase opaco, ou em opacidade quase zero (`buried-raster`) | Impeccable | [FU] |
| I6 | **Ausência total de imagem** num ramo em que gente e lugar são a prova | Barbearia, restaurante, academia, saúde sem nenhuma foto real | Avaliação de 07.10; `08-imagem-e-fotografia.md` | [FU] |
| I7 | **Imagem quebrada** | `<img>` sem `src` ou com marcador | `broken-image` | [FU] |
| I8 | **A figura cortada pela caixa** (desde 17.10.2026; a carta de /para-quem do Atlas) | O desenho de dado (a carta, o mapa, a planta) chega à borda do contêiner e termina numa reta, que se lê como retângulo; e a terra mais escura que a água, que inverte a convenção da carta. A borda se dissolve ou a caixa folga o desenho | Avaliação A do `critique` do Impeccable, 16.10.2026; de novo na de 18.10.2026, na esfera de /o-atlas a 390 px, cortada por duas retas, onde o corte foi escolha do código (o raio pela altura da grade) | [FU] |

**As exceções da I1** (desde 08.11.2026):
- **A foto de banco como repertório** da direção de arte (a textura, o material, o objeto que não é do cliente), com a licença registrada e hospedada no próprio domínio, não é I1 quando tem tratamento e papel na composição (`08-imagem-e-fotografia.md`, seção 2.2; as fontes e as licenças, `22-repertorio.md`, seção 5). A foto de banco **apresentada como sendo do cliente** (o lugar, a equipe, o paciente, o trabalho, o resultado) continua vedada: é o princípio 1, a verdade sobre o cliente (`00-principios.md`), e não uma marca.
- **A ilustração de biblioteca de licença livre, transformada,** não é I1: recolorida pela paleta, recomposta, no traço da marca e no lugar certo (o estado vazio, o erro, a 404, o passo a passo; nunca a capa, a peça-assinatura ou o lugar da foto em que gente e lugar são a prova, I6), aprovada no teste do desconhecido (passo 5). As condições são as de `08-imagem-e-fotografia.md`, seção 2.3; as fontes, as licenças, a ordem de escolha e o cuidado para não parecer genérico, as de `22-repertorio.md`, seção 6 [NV, até a primeira avaliação com ela].

### 5.8 · Detalhes: o piso de ofício (D)

Aqui a marca é a **ausência**. "Os padrões do navegador fazem a página parecer montada" (piso de ofício do Impeccable) [FU].

| # | O que falta | Como conferir | Onde se faz |
|---|---|---|---|
| D1 | **Seleção de texto, cursor de texto, barras de rolagem, anel de foco, deslocamento do sublinhado e algarismos tabulares** na paleta | `::selection`, `caret-color`, `scrollbar-color`, `:focus-visible`, `text-underline-offset`, `tabular-nums` declarados | `06-cor-forma-e-superficie.md`, seção 11 |
| D2 | **Os estados:** hover, foco por teclado, ativo, desabilitado, carregando, erro, vazio | Cada controle nos estados, nas capturas | `16-acessibilidade.md`; `10-texto-e-conteudo.md`, seção 8 |
| D3 | **Página 404 e de erro próprias**, ícones, imagem de compartilhamento | As rotas e os metadados existem | `14-funcionalidades/01-base-de-todo-site.md` |
| D4 | **Ícones desenhados**, de uma biblioteca real ou SVG autoral, num traço e num peso, **acertados ao texto ao lado** (o peso ou a espessura escolhidos na direção de arte, e não o de fábrica) | Nenhum emoji, nenhum glifo Unicode como ícone; um conjunto só por site; o conjunto e o traço registrados no `identidade.md` | `19-o-padrao-atlas.md`, seção 6.1, item 9; os conjuntos, a licença, o pacote e o peso de cada um, `22-repertorio.md`, seção 2; `../03-da-identidade-ao-codigo.md`, seção 6.1 |

### 5.9 · Qualidade (Q): defeitos que a página gerada costuma ter

Não são "estilo de IA": são defeitos, e as páginas geradas os têm com frequência. A régua mede vários (`../qualidade/02-regua.md`); os outros entram na revisão.

| # | Defeito | Limite | Onde se mede |
|---|---|---|---|
| Q1 | Contraste baixo (`low-contrast`) | 4,5:1; 3:1 no texto grande | Régua, bloco 4 |
| Q2 | Linha longa (`line-length`) | Acima de ~80 caracteres; o alvo é 65 a 75 | Revisão (`05-tipografia.md`, seção 8) |
| Q3 | Recuo apertado (`cramped-padding`) | Menos de 8 px entre o texto e a borda do contêiner; o ideal é de 12 a 16 | Revisão |
| Q4 | Texto colado na borda da tela (`body-text-viewport-edge`) | Menos de 16 px; 12 px em telas de até 480 px | Revisão (`07-composicao.md`) |
| Q5 | Entrelinha apertada (`tight-leading`) | Abaixo de 1,3 em texto de várias linhas | Revisão |
| Q6 | Salto de nível nos títulos (`skipped-heading`) | h1 → h3 | Régua, bloco 3 (aviso) |
| Q7 | Título mais perto do bloco de cima que do próprio conteúdo (`heading-rhythm`) | Espaço acima ≤ espaço abaixo | Revisão |
| Q8 | Texto justificado (`justified-text`) | Coluna estreita sem hifenização | Revisão |
| Q9 | Texto miúdo (`tiny-text`, `undersized-ui-text`) | Corpo abaixo de 12 px (14 recomendado, 16 ideal); texto de interface abaixo de 11 px (10 só em letra miúda legal, não interativa) | Revisão |
| Q10 | Caixa-alta em passagem longa (`all-caps-body`) | 80 caracteres ou mais | Revisão |
| Q11 | Espaçamento aberto no corpo (`wide-tracking`) | Acima de 0,05 em | Revisão |
| Q12 | Transbordo (`text-overflow`, `clipped-overflow-container`, `edge-flush-cards`, `first-viewport-column-overflow`, `text-occlusion`) | Texto cortado, coberto ou além da tela; balão recortado pelo contêiner; cartão colado num lado da galeria | Régua, bloco 1 (o que sai da tela); revisão (o resto) |
| Q13 | Cinza sobre cor (`gray-on-color`) | Texto cinza sobre fundo colorido | Revisão (`06-cor-forma-e-superficie.md`, seção 4) |
| Q14 | Erro de script (`script-error`) | Exceção não tratada na carga | Régua, bloco 5 |
| Q15 | **A pausa que não pausa** (desde 16.10.2026; achada pelo `audit` do Impeccable no pet shop e no depósito) | Depois do botão de pausa (`aria-pressed="true"`), nenhuma animação infinita pode seguir rodando. A causa foi a mesma nos dois sites: o atalho `animation` numa regra de especificidade maior repõe o `animation-play-state: running` e vence a regra da pausa. A WCAG 2.2.2 (nível A) falha em silêncio, porque o atributo diz "pausado" | `../ferramentas/conferir-pausa.mjs`, que lê o `document.getAnimations()` e, desde 17.10.2026, a diferença de pixels (o canvas e o relógio); nunca pelo atributo |
| Q16 | **O texto a 200% que some** (desde 16.10.2026; Atlas, pet shop e restaurante) | Com a letra padrão do navegador a 200%, nada cortado, coberto nem fora da tela. O `overflow-x: clip` do `body` esconde o excesso, e a régua não o vê. As causas achadas: o código sem `pre-wrap`, o rodapé em duas colunas e, desde 28.11.2026 (o Atlas, etapa 7), o botão com `whitespace-nowrap` e o número de exibição com o piso em `rem` (`clamp(6rem, …)`), que crescem com a letra e não com a tela. A correção que não muda nada na letra normal: a quebra e o teto só na janela estreita em `em` (`@media (width < 20em)`, que a 16 px só valeria abaixo de 320 px), ou o teto em `vw` no número | Revisão (`16-acessibilidade.md`; WCAG 1.4.4) |
| Q17 | **A ferramenta sem a regra do domínio** (desde 16.10.2026; barbearia, depósito e restaurante) | A ferramenta aceita o impossível e o manda ao WhatsApp: o profissional no dia em que não atende, a data futura no "último corte", 3 pessoas num pedido de no mínimo 10, a medida "abc" sem frase. O erro e o bloqueio precisam de palavras junto do campo (`aria-describedby`), não só de cor | Revisão; `../qualidade/12-ataque-a-falhas.md` (as entradas malformadas) |
| Q18 | **O valor longe da unidade** (desde 17.10.2026; a derrota do Atlas no celular) | O número numa peça e a unidade noutra: o desenho diz "7 a 15" e a lista, "dias úteis, em geral", sem o número; as estações do desenho sem o número que a lista dá. Quem lê liga uma à outra de memória. O valor e a unidade andam juntos em cada lugar em que o dado é lido. Vale também para o nome do trecho longe do trecho: a composição da conta de /orcamento, com os blocos sem nome em lugar nenhum, foi lida como "não sei" por 3 de 3 (18.10.2026) | Revisão, no celular, onde as peças se separam (avaliação A do `critique` do Impeccable, 17.10.2026); o teste do desconhecido, com a peça recortada sem a legenda (18.10.2026) |
| Q19 | **O atalho flutuante sobre a mesma ação da cena** (desde 17.10.2026; o Atlas) | O botão fixo do WhatsApp (ou de qualquer contato) por cima do vínculo da própria cena para o mesmo destino: duas ações iguais na mesma tela, uma cobrindo a outra. O atalho some onde a cena já tem a ação à vista (`data-sem-atalho`) | Revisão, rolando a 390 e a 320 px (avaliação A do `critique` do Impeccable, 17.10.2026) |
| Q20 | **O estado que some em cores forçadas** (desde 18.10.2026; o Atlas) | Um controle de alternância (rádio, switch, tecla pressionada) marca o estado só no fundo, num degradê, num `box-shadow` ou na cor do texto. Em cores forçadas (`forced-colors: active`), a opção ligada e a desligada ficam iguais (WCAG 1.4.1 e 1.4.11). As regras do modo estão em `16-acessibilidade.md`, seção 3.13 | Revisão: o recorte com e sem cores forçadas, e a diferença de pixels entre a opção marcada e a outra. Fontes: o `audit` do Impeccable de 16.10.2026 (o rádio de `box-shadow` da odontologia, até então só na calibração do `../qualidade/15-revisao-do-impeccable.md`, seção 7) e o de 18.10.2026 (as teclas de camada de /para-quem, o seletor da vitrine e os de /planos, no Atlas); a avaliação A do `critique`, 18.10.2026 (as teclas Esfera e Grade de /o-atlas) |
| Q21 | **O controle de figura sem o contrato** (desde 18.10.2026; o Atlas) | Um deslizante (`role="slider"`) sem Home e End, em que a tecla rola a página; ou uma leitura que o gesto (o toque, o arraste) muda na tela sem mudar o `aria-valuetext`, e o leitor de tela e a tela passam a dizer coisas diferentes | Revisão: Home e End com o foco no controle (a rolagem fica, o valor muda); o `aria-valuetext` depois do toque e do arraste, igual à leitura visível. Fonte: o `audit` do Impeccable, 18.10.2026 (o globo do início e a projeção de /o-atlas) |
| Q22 | **A descrição que não acompanha a cena** (desde 28.11.2026; o Atlas, etapa 7) | O texto alternativo de uma cena desenhada (o canvas, o vídeo, a viagem de câmera) descreve outro lugar ou outro negócio que o mostrado: a viagem do Atlas dizia "um comércio de Icaraí", e a tela mostra o celular da barbearia de Santa Rosa. A cena muda, e a descrição fica. Quem ouve a página recebe um fato falso (WCAG 1.1.1). O texto alternativo muda no mesmo passo que a cena | Revisão: ler o `aria-label` ou o `alt` de cada cena ao lado da captura do fim dela (avaliação A do `critique` do Impeccable, 28.11.2026) |

### 5.10 · A página chapada (P): a marca da ausência de acabamento

> **DECIDIDO em 08.10.2026, à noite,** pedido do usuário, depois de ver o site de exemplo de odontologia: "não está nem um pouco perto de um site premium, como o Atlas ou o da barbearia... senti falta de efeitos e derivados".

Aqui também a marca é a **ausência**, e é a outra cara do modelo pronto: o site correto, acessível e leve, sem nada da marca. O agente que só foge das marcas das seções 5.1 a 5.8 chega nela, porque cada efeito que não faz não pode errar. **Pesa alto na capa e nas aberturas de página, como as outras.** As marcas P1 a P7 contam quando a camada falta **sem** a recusa escrita e provada (`00-principios.md`, seção 9; a ficha "O acabamento" do `identidade.md`); com ela, a ausência é escolha da direção, e não marca (DECIDIDO em 10.11.2026, pelo condutor).

| # | Marca | Como reconhecer | A camada que falta (`00-principios.md`, seção 9) |
|---|---|---|---|
| P1 | **A capa sem momento** | Na capa cujo dominante é o texto, o título com razão abaixo de 4 contra o corpo, na mesa (a régua avisa; `05-tipografia.md`, seção 6.3) | 1 · o momento de exibição |
| P2 | **O fundo chapado** | O fundo liso **sem tarefa** em todas as seções e páginas: nenhuma textura, grão, relevo ou reflexo, e nenhuma peça dominante a que o espaço dê lugar. O espaço declarado (`06-cor-forma-e-superficie.md`, seção 9.2), com a peça dominante medida, não é P2 | 2 · a superfície do mundo da marca |
| P3 | **A página sem luz** | Nenhuma luz da marca, nenhuma sombra longa, nenhum plano sobre outro: tudo no mesmo plano | 3 · a luz e a profundidade |
| P4 | **A página-documento** | Texto e listas sem imagem nem peça, como um formulário; a única imagem é um diagrama de traço (o sublinhado do vínculo no texto corrido não é marca: é o WCAG 1.4.1; `19-o-padrao-atlas.md`, seção 6) | 4 · a imagem forte |
| P5 | **Nada responde à mão** | Sob o ponteiro e no toque, só a troca de cor; nenhum efeito da identidade | 5 · os efeitos da identidade |
| P6 | **A camada do plano pela metade** | O Completo sem cena, sem assinatura animada nem 3D; o Profissional sem a matéria que responde; o Essencial sem a luz da marca | 6 · o movimento da camada |
| P7 | **Mais pobre que a vitrine e abaixo do piso do júri** (revista em 08.11.2026) | Lado a lado com as referências-alvo do quadro do projeto (com as notas do júri), o site parece de outra faixa de preço; ou a média do painel de direção de arte fica abaixo de 6,5, o piso da Menção Honrosa (`../qualidade/11-design-e-anti-ia.md`, seção 11.2) | O teste da vitrine e a régua do júri |

**Objetivo.** O catálogo das seções 5.1 a 5.8 só diz o que não fazer, e foi o que o kit pediu até 08.10.2026. O site de exemplo de odontologia daquela noite passou nas portas, com poucas marcas de IA, e ficou abaixo do Atlas e da barbearia em todas as sete camadas. A régua e a varredura mediam o erro, e ninguém media a riqueza. Desde 08.11.2026, a seção 5.11 diz o que pôr no lugar de cada marca, e o painel de direção de arte mede a riqueza contra as notas reais do júri (`../qualidade/11-design-e-anti-ia.md`, seção 11).

**Como conferir.** A varredura do passo 2 cobre esta categoria, e o veredito do passo 6 traz o teste da vitrine: as capturas da capa e de uma página interna, lado a lado com as referências-alvo do quadro do projeto (de três a cinco premiadas, com as notas do júri; `12-inspiracao-e-referencias.md`, seção 6.1), e só com elas, a 1440 px e depois a 390 px; e a nota do painel de direção de arte (`../qualidade/11-design-e-anti-ia.md`, seção 11). A ausência se troca pela camada que falta (seção 5.11.10), e não por um enfeite.

### 5.11 · O catálogo de substituições: o que pôr no lugar

> **DECIDIDO em 08.11.2026,** pedido do condutor, Matheus Castro Oliveira de Luna Garcia: "Não se pode apenas retirar, mas melhorar." As 102 marcas das seções 5.1 a 5.10, cada uma com a função, as saídas e o que a saída não pode virar. As siglas são os premiados verificados em 08.11.2026 (`../estudos/2026-11-08-anti-ia-e-criticos.md`, seção 3); revisam-se a cada trimestre, com as marcas (seção 9).

#### 5.11.1 · Como ler

**A ideia.** Toda marca é uma tentativa barata de cumprir uma função: a tarja numa palavra quer dar ênfase; o rótulo acima do título quer situar; a faixa de números quer provar. A troca mantém a função e a cumpre com os meios da marca e do ofício [NV]. Por isso cada linha diz a função, duas ou três saídas e o que a saída não pode virar. A escolha entre as saídas segue os quatro filtros do passo 6, item 3; a ficha da troca registra a escolhida.

**As referências** (as siglas das tabelas). O prêmio e a nota do júri, lidos em 08.11.2026 na página de cada site no Awwwards; o recurso, verificado como diz a coluna "Como" [V]:

| Sigla | Site, ramo | Prêmio, data e nota (geral; design, usabilidade, criatividade, conteúdo) | Como se verificou o recurso |
|---|---|---|---|
| **HV** | Heva Health, saúde (https://www.hevahealth.com/) | Site do Dia, 26.07.2024; 7,11 (7,18; 7,04; 7,04; 7,25) | Captura de 07.11 e de 08.11.2026; o DOM medido; a página do Awwwards |
| **MX** | Maxima Therapy, terapia (https://maximatherapy.com/) | Site do Dia, 07.04.2026; 7,73 (7,80; 7,38; 8,12; 7,76) | Captura de 07.11.2026; as marcações da página (Illustration, Transitions, 404 pages) |
| **RR** | Renate Rechner, psicologia (http://www.renaterechner.at) | Site do Dia, 13.05.2016; 7,53 (7,81; 6,95; 8,07; 7,02) | Captura de 07.11.2026; as marcações (Unusual Navigation, Parallax) |
| **QP** | Q Psychology, psicologia (https://qpsychology.com.au/) | Menção Honrosa, 23.01.2025 (a página não publica a média do júri) | Captura de 08.11.2026, em quatro alturas; o DOM medido |
| **IH** | Institute of Health, nutrição e medicina funcional (https://www.instituteofhealth.com/) | Menção Honrosa, 05.02.2026 (sem média publicada) | Captura de 08.11.2026, em quatro alturas; o DOM; o HTML |
| **NP** | NuPerformance, nutrição esportiva (https://nuperformancecoaching.com/) | Menção Honrosa, 23.05.2023 (sem média publicada) | Captura de 07.11.2026; as marcações (Fullscreen, Copy design) |
| **SD** | Son Daven, hotel (https://sondaven.com/en) | Site do Dia, 05.06.2026; 7,62 (7,70; 7,16; 8,15; 7,59); Site do Mês de junho de 2026 | Captura de 08.11.2026, em quatro alturas; o DOM; o HTML |
| **ER** | ERA Residence, imobiliário (https://www.era-residence.com/) | Site do Dia, 31.08.2026; 7,61 (7,81; 7,30; 7,73; 7,53); Site do Mês de agosto de 2026 | Captura de 08.11.2026, em quatro alturas; o DOM; o HTML |
| **FL** | Floema, mobiliário urbano (https://www.floema.com/en) | Site do Dia, 13.05.2026; 7,65 (7,77; 7,38; 7,82; 7,64); Site do Mês de maio de 2026 | Captura de 08.11.2026 (com o aviso de cookies por cima); o DOM |
| **LN** | Lando Norris, esporte (https://landonorris.com/) | Site do Dia, 17.11.2025; 8,18 (8,12; 7,90; 8,71; 8,18); Site do Ano de 2025 | A página do Awwwards (as cores e as marcações); o HTML. Sem captura |
| **K·nove** | Os nove premiados de negócio físico lidos pelo CSS e pelo HTML em 09.10.2026 (CRISP, Tengile Malamala, White Desert, Vander, Studenterkilden, Ballena, Burrito Madre, Tandjung Sari, South Cliff Dental) | `19-o-padrao-atlas.md`, seção 4.1 | [FU]; não reconferidos em 08.11.2026 |

As medidas de letra são do DOM, a 1440 px, em 08.11.2026 [V]: HV, o título de 104 px sobre o corpo de 16 px (razão 6,5); QP, 128 sobre 16 (8,0); SD, 144 sobre 14,4 (10); ER, 172,8 sobre 14,4 (12); IH, 57,6 sobre 14,4 (4,0); FL, 57,2 sobre 16 (3,6). A biblioteca de rolagem com inércia Lenis aparece no HTML da SD, da ER, do IH e do LN; não se conferiu se está ativa [V].

**O repertório** (o Behance, o Dribbble, o SiteInspire, o Land-book, o Mobbin, o Recent, que hoje recebe o Godly, o Collect UI, o Lapa Ninja e o Lookup.design; `22-repertorio.md`, seção 9) entra na hora da rodada, como fonte das alternativas; não está nas tabelas porque não publica nota de júri e não serve de âncora da nota.

**A regra de cada linha.** A saída tem de passar nos filtros do passo 6, item 3. Em especial, não pode cair na marca da coluna "Não pode virar" e não pode ser o que o pedido parecido produziria (passo 3).

#### 5.11.2 · Tipografia (T1 a T12)

| # | A função | O que pôr no lugar | Exemplo | Não pode virar |
|---|---|---|---|---|
| T1 | Dar ênfase a uma ideia do título | (a) a frase inteira como imagem: a escala de exibição e a quebra de linha que faz o ritmo; (b) a ênfase pela frase: o fato concreto como título, sem palavra destacada; (c) o título atravessado pela imagem ou pelo objeto do ofício | (a) ER, 172,8 px; QP, 128 px; SD, 144 px; (c) CRISP, o título partido por uma foto (K·nove) | T5 por omissão; C5; a palavra em outra letra que não seja a assinatura da marca (o lettering do logotipo) |
| T2 | Situar o leitor antes do título | (a) a posição na grade: o título na margem, o texto ao lado; (b) a navegação que mostra onde se está (o capítulo marcado no cabeçalho); (c) o selo que carrega um fato decisivo, e não o nome da seção | (b) a barbearia de exemplo e o oliva como estado ativo do Tengile (K·nove); (c) HV, "HSA / FSA eligible" (o pagamento aceito), num Site do Dia | O rótulo que repete ou anuncia o título (essa é a T2 que fica); K8 |
| T3 | Ordenar rótulos | (a) a caixa normal, no peso ou no tamanho da escala; (b) o versalete verdadeiro da fonte (`font-variant-caps`), com o espaçamento dela; (c) o rótulo como conteúdo (a legenda que informa) | (c) QP, "Our psychology clinics" sobre a lista das clínicas | Q10; Q11; a caixa-alta espaçada como sistema em todo rótulo |
| T4 | Ter uma letra que funcione | (a) a fonte de fundição com caráter, licenciada para site vendido; (b) a letra que sai do mundo da cliente (o lettering do logotipo, a letra da placa do consultório); (c) uma família só, com os eixos de peso, largura e tamanho ótico | (a) ER: Ambroise François, Sloop Script e Maison Neue Extended; SD: KTF Metro; QP: Ppeiko e PP Neue Montreal; FL: Zimula; IH: Lay Grotesk; (c) Vander, uma família (K·nove). As fontes e as licenças: `22-repertorio.md`, seção 7 | Outra fonte da moda (Fraunces, Instrument Serif); a fonte sem licença para site de cliente (questão legal, `05-tipografia.md`) |
| T5 | Dar voz editorial à capa | Fica neutra quando a família sai da direção aprovada; troca-se só quando é a escolha por omissão: (a) a serifa romana em escala; (b) a grotesca larga; (c) a letra do mundo da cliente | HV, a serifa itálica de 104 px num Site do Dia | T4; o par itálico e Inter por omissão |
| T6 | Hierarquizar | (a) a escala de razão fixa, com seis a oito degraus (`05-tipografia.md`, seção 6.0; conferida por `../qualidade/regua/conferir-escala.mjs`); (b) o contraste de peso entre o título e o corpo; (c) o mesmo título principal em todas as páginas | As razões de 6,5 a 12 de HV, QP, SD e ER | T8; o título de tamanho diferente em cada página |
| T7 | Ter um momento de exibição na capa | (a) o título como imagem, na razão de 5 ou mais; (b) a imagem ou o objeto dominante carregando a capa, com o título menor sobre ele (a razão baixa passa quando a imagem é a peça); (c) a frase de cena em escala de cartaz | (a) QP 8,0; SD 10; (b) FL 3,6 e IH 4,0, com a foto e os objetos dominando | P1 (a capa sem momento) |
| T8 | Dizer a tese na primeira tela | (a) o título de várias linhas sobre a imagem, que é a imagem; (b) o título curto e o lide logo abaixo; (c) a frase dividida entre a capa e a cena seguinte | (a) QP, quatro linhas a 128 px sobre a foto, numa Menção Honrosa | O título que empurra a foto e a ação para fora da primeira tela (essa é a T8 que fica) |
| T9 | Dar densidade ao título | (a) o espaçamento de −0,02 a −0,04 em no título; (b) a fonte desenhada para o corpo de exibição, que dispensa o aperto; (c) o logotipo de exibição apertado, só no nome, com os acentos conferidos | (a) ER, −0,024 em; (c) SD, −0,064 em no nome "Son Daven" | T12 |
| T10 | Marcar dado, código ou medida | (a) os algarismos tabulares da própria fonte; (b) a mono só onde o conteúdo é código ou medida; (c) a tabela tipográfica | O código como tema, só com trecho verdadeiro (`19-o-padrao-atlas.md`, seção 4.3) | A mono como fantasia de "técnico" |
| T11 | Ter uma voz de exibição | A fonte de fundição ou a letra desenhada (as saídas da T4) | As da T4 | A fonte do sistema no título |
| T12 | Exibir o português em escala | (a) a entrelinha de exibição de 0,9 a 1,0 só sem acento entre linhas; (b) a quebra que evita o acento sob a linha de cima; (c) a caixa baixa na exibição | Conferido a 320, 390 e 1440 px | — |

#### 5.11.3 · Cor e superfície (C1 a C15)

| # | A função | O que pôr no lugar | Exemplo | Não pode virar |
|---|---|---|---|---|
| C1 | Dar calor e elegância | (a) a paleta amostrada da foto e do material da cliente, com a origem escrita; (b) dois neutros e um acento, com o papel e a área de cada cor, medidos no matiz e na luminosidade (`06-cor-forma-e-superficie.md`; `../qualidade/regua/conferir-cor.mjs`); (c) o creme mantido quando é o material (o papel, a parede) ou a cor da cliente | (a) Ballena, creme, terracota, sálvia e azul, com a cor do lugar (K·nove); (b) HV, creme e oliva | C13; a cor nova sem aviso ao condutor |
| C2 | Dar drama | (a) o escuro que vem da cena (a noite, a madeira, o couro); (b) o acento que é o material iluminado; (c) o campo de cor da marca no lugar do quase-preto | LN, #D2FF00 sobre #111112, no Site do Ano de 2025; SD, #2C2824 e #A89474, a madeira e o crepúsculo | C7; C8 |
| C3 | Dar autoridade editorial | (a) a grade editorial com imagem, e não só filetes; (b) a revista do ofício como referência declarada; (c) o raio zero só onde a matéria é papel impresso | A nutrição de exemplo, a folha impressa (`19-o-padrao-atlas.md`, seção 3) | P4 (a página-documento) |
| C4 | Dar energia à cor | (a) a cor da marca em campo; (b) o degradê com direção, interpolado em OKLCH, saído de uma fonte de luz; (c) a cor da foto | MX, #FDCB40 e #FD4401 em campo, 7,73 | C6; C9 |
| C5 | Destacar uma palavra ou um número | (a) o peso e a escala; (b) a letra cheia na cor da marca; (c) a palavra sobre a imagem | As saídas da T1 | T1 |
| C6 | Iluminar | (a) a luz com fonte, direção e queda, no matiz do fundo; (b) a luz que já está na foto; (c) o reflexo no material da marca | SD, a foto ao amanhecer, que é a luz da cena | C14; o halo sem fonte |
| C7 | Ter um preto | (a) a tinta escura no matiz da marca (o marrom do Burrito Madre, K·nove); (b) o preto verdadeiro com a cor da marca em campo; (c) o escuro do logotipo da cliente, que nunca conta como marca | SD, #2C2824 | C8 |
| C8 | Ter um tema escuro | (a) o escuro como cena de uma parte, com a luz da matéria; (b) o corpo em contraste alto, no matiz do fundo | SD, a cena escura com as flores em gravura | Q1 (o contraste, questão legal) |
| C9 | Dar textura ao fundo | (a) a textura do material (o papel, a parede, a pedra), fotografada ou desenhada; (b) a grade só onde há medida, mapa ou planta; (c) a foto como fundo | SD, as flores em gravura de linha sobre o escuro; Studenterkilden, o grão de papel a 9% no rodapé (K·nove) | A listra decorativa; I5 |
| C10 | Dar profundidade e camadas | (a) o vidro só sobre camada real (o cabeçalho, o menu, o diálogo); (b) a sobreposição de foto e campo de cor; (c) a foto que passa por baixo do cabeçalho | (b) ER, o arco da arquitetura como janela da foto sobre o campo bordô | C6; I5 |
| C11 | Marcar uma categoria ou um aviso | (a) o título do bloco na cor da marca; (b) o ícone desenhado; (c) a posição na grade | A nota de rodapé da norma, na nutrição de exemplo | C12 |
| C12 | Separar os cartões | (a) a lista tipográfica com filetes; (b) a sombra em camadas, tingida, com a luz de cima; (c) a foto de cada item no lugar do cartão | (a) CRISP, os preços em lista (K·nove); QP, as clínicas em lista | L3 |
| C13 | Escolher claro ou escuro | A cena de uso escrita: quem, onde, sob que luz | `reference/craft-floor.md` do Impeccable | — |
| C14 | Acender a cena escura | (a) o fundo mais claro no mesmo matiz; (b) a luz que está na foto; (c) sobre a pessoa, a caixa opaca, e nunca a translúcida fria | SD | C6 |
| C15 | Passar de uma cena à outra | (a) a passagem pela foto: a foto em sangria que liga as duas cenas; (b) o campo de cor que sobe como cortina; (c) o corte seco, num ritmo de no máximo duas ou três trocas por página, desenhado no mapa de valor (`19-o-padrao-atlas.md`, seção 5); (d) o degradê com parada de croma (`06-cor-forma-e-superficie.md`, seção 9.1) | (a) IH e SD, as fotos que se sucedem com a rolagem; (b) ER, o círculo azul que sobe sobre a foto; Tengile, a cortina oliva entre as páginas (K·nove) | Os seis cortes secos do Início de Andreia Meireles, com um salto duplo (`../estudos/2026-11-08-cor-e-harmonia.md`, seção 6.3) |

**As exceções que mudam** (seção 5.2): C1, C2, C3 e C7 deixam de ser marca quando a origem material está escrita, e não só quando o briefing os pede; o LN (C2) e o Ballena (C1) foram premiados com a cor que vem da própria matéria. A cor do logotipo do cliente nunca conta.

#### 5.11.4 · Leiaute e estrutura (L1 a L10)

| # | A função | O que pôr no lugar | Exemplo | Não pode virar |
|---|---|---|---|---|
| L1 | Abrir a página | (a) o objeto mais característico do ofício em sangria, com o título sobre ele; (b) a frase em escala de cartaz, sozinha, num campo de cor; (c) a imagem e o título em camadas | (a) HV, QP, SD, IH; (b) RR; (c) ER | A capa em duas colunas com o cartão ao lado |
| L2 | Provar com números | (a) um número por cena, como fato, com o contexto na frase; (b) o número na legenda da foto que o mostra; (c) a coluna discreta ao lado da imagem dominante | (c) IH, a coluna 966, 46 e 22 ao lado da foto, numa Menção Honrosa; SD, "Up to 10%" | A faixa de três ou quatro números como cena |
| L3 | Mostrar vários itens | (a) a lista tipográfica; (b) a foto de cada item, sem a caixa; (c) a cena de cada item, uma por tela | (a) CRISP (K·nove); (b) FL, os produtos fotografados no creme | C12; L4 |
| L4 | Agrupar | (a) o espaço e a grade; (b) o filete | — | L6 |
| L5 | Ordenar | (a) o número só em sequência real (os passos, a agenda); (b) o índice com o nome das partes | QP, a lista das clínicas sem número | K1 |
| L6 | Dar ritmo | (a) três medidas de espaço em ritmo; (b) a cena que toma a tela, alternada com a densa | SD, ER: a foto em sangria depois do texto | L10 |
| L7 | Pedir uma decisão | (a) a página ou a seção no lugar do diálogo; (b) o painel que abre no lugar, sem cobrir a página | O diálogo de captação do HV, na primeira carga, é o que não se copia | — |
| L8 | Ter componentes | (a) o componente traduzido ao mundo da marca (a tabela "O mundo da marca"); (b) a peça de terceiros adaptada (`../componentes/README.md`) | `19-o-padrao-atlas.md`, seção 3 | A pele sobre o componente de fábrica |
| L9 | Preencher um lugar | (a) o conteúdo real (a foto, a frase, o dado); (b) o espaço com função | — | L10 |
| L10 | Respirar | (a) o vazio que emoldura a peça (a foto, a frase sozinha); (b) o vazio medido igual em todo o site | QP, a frase de 128 px sozinha no campo de menta | O vazio que sobrou de uma retirada |

#### 5.11.5 · Cromo de modelo (K1 a K8)

| # | A função | O que pôr no lugar | Exemplo | Não pode virar |
|---|---|---|---|---|
| K1 | Ligar dados | (a) a frase; (b) a tabela de duas colunas; (c) a quebra de linha | — | K2 |
| K2 | Rotular | (a) o título simples; (b) a legenda | — | T2 |
| K3 | Dizer que há ação | (a) o verbo do rótulo; (b) a resposta ao ponteiro do próprio vínculo; (c) a seta só na ação que leva adiante | — | M1 |
| K4 | Mostrar muitos itens ou marcas | (a) a galeria que a pessoa controla, com as setas; (b) a lista estática; (c) a cena com uma prova só | (a) MX, o carrossel com as setas, num Site do Dia | M7 |
| K5 | Dar um ícone | (a) a biblioteca de ícones de traço único, um conjunto por site, no peso do texto (`22-repertorio.md`, seção 2); (b) o ícone desenhado do ofício | — | O emoji |
| K6 | Dar vida | (a) o dado vivo verdadeiro (o "aberto agora", o próximo horário livre); (b) a resposta à ação | O estado ao vivo do depósito de exemplo | M4 |
| K7 | Dar um ar de ofício | (a) o objeto real do ofício da cliente (o prato, a balança, a horta); (b) o desenho que sai dele | SD, as flores da região em gravura | O enfeite de ferramenta de desenho |
| K8 | Dar contexto | (a) o horário de hoje; (b) o endereço com o mapa; (c) o registro do conselho, que é obrigatório | — | K1 |

#### 5.11.6 · Movimento (M1 a M8)

| # | A função | O que pôr no lugar | Exemplo | Não pode virar |
|---|---|---|---|---|
| M1 | Dar vida à página | (a) um momento por cena, cada um do seu tipo (`20-repeticao-dentro-do-site.md`, seção 2.1); (b) uma cena por página ligada à rolagem, contida, com pausa e estado final no movimento reduzido (`09-movimento.md`, seção 15); (c) as transições entre as páginas | (b) IH e SD, a foto que muda com a rolagem; (c) HV e MX têm a marcação "Transitions" | M2 |
| M2 | Ter vários efeitos | (a) um sistema: o mesmo papel com a mesma resposta; (b) os momentos que saem da mesma matéria | `09-movimento.md`, seção 12 | M1 |
| M3 | Dar personalidade ao movimento | (a) a desaceleração exponencial; (b) a mola com `bounce` de 0 a 0,15, só no que se arrasta | `19-o-padrao-atlas.md`, seção 6.1, item 10 | — |
| M4 | Chamar a atenção | (a) o movimento que responde à pessoa; (b) a passiva ligada ao sentido do objeto, com pausa | `09-movimento.md`, seção 14 | K6 |
| M5 | Fazer o título entrar | (a) a revelação por máscara da linha inteira, uma vez; (b) o título parado, com a imagem que se move | — | M6 |
| M6 | Fazer o conteúdo entrar | A entrada que parte do estado visível | O piso de ofício do Impeccable | — |
| M7 | Destacar a ação | (a) a faixa de luz só na ação principal, saída da matéria; (b) o carrossel que a pessoa controla | MX | M1 |
| M8 | Dar peso à rolagem | (a) a cena presa nativa (`position: sticky` com a animação por rolagem, `animation-timeline`), que não tira o controle; (b) a rolagem com inércia, como opção da direção, com o movimento reduzido, o teclado, as âncoras e a busca do navegador funcionando (o quadro "DEPENDE DOS SÓCIOS" da M8, seção 5.5); (c) a rolagem crua com as cenas fortes | (b) a Lenis no HTML de SD, ER, IH e LN: dois Sites do Mês, uma Menção Honrosa de nutrição e o Site do Ano | O sequestro: a rolagem que deixa de responder ao gesto, à tecla ou à âncora (essa é a M8 que fica) |

#### 5.11.7 · Texto (X1 a X9)

| # | A função | O que pôr no lugar | Exemplo | Não pode virar |
|---|---|---|---|---|
| X1 | Ter uma frase memorável | (a) as palavras da própria cliente, das publicações dela; (b) o fato concreto ("A consulta dura uma hora"); (c) o mote uma vez, com o resto em frase simples | As notas publicadas pela cliente, usadas na página da consulta (o site de Andreia Meireles, novembro de 2026) | X2 |
| X2 | Prometer valor | O fato que prova (o método, o tempo, o registro) | — | X8 |
| X3 | Encadear ideias | A vírgula, os dois-pontos e a frase curta | — | — |
| X4 | Dizer que é sincero | O fato | — | X1 |
| X5 | Chamar à ação | O verbo e o objeto ("Agendar a consulta") | — | — |
| X6 | Acolher o erro | O que aconteceu e o que fazer, na voz da marca | — | — |
| X7 | Preencher o modelo | Um texto diferente por espaço, ou menos espaços | — | — |
| X8 | Convencer | A prova verificável. Questão legal: na nutrição, a garantia de resultado é vedada (CFN 599/2018, art. 56; `10-texto-e-conteudo.md` e `nichos/nutricao.md`) | — | — |
| X9 | Mostrar competência | (a) a medida traduzida para quem compra ("abre em um segundo no celular"); (b) a prova pela experiência (a página que de fato abre rápido) | — | — |

#### 5.11.8 · Imagem (I1 a I8)

| # | A função | O que pôr no lugar | Exemplo | Não pode virar |
|---|---|---|---|---|
| I1 | Ter imagem | (a) a fotografia real do lugar, da cliente e do ofício, em alta resolução (o lado maior com pelo menos 2× a largura exibida; `../qualidade/regua/conferir-imagem.mjs`); (b) a ilustração autoral do mundo da marca; (c) o objeto do ofício fotografado de perto; (d) o repertório de banco tratado ou a ilustração de biblioteca transformada, onde não é prova (as exceções da I1, seção 5.7; `22-repertorio.md`, seções 5 e 6) | (a) HV, QP, SD, IH; (b) MX, Site do Dia com a ilustração própria | I2; I5; a foto de banco no lugar da foto do cliente |
| I2 | Ter imagem sem foto | Fica vedada a imagem gerada por IA, fora da exceção marcada de `08-imagem-e-fotografia.md`, seção 2.1. As saídas são as da I1 e da I6 | — | — |
| I3 | Ilustrar | (a) o desenho autoral do ofício, feito à mão ou com referência; (b) a foto; (c) a ilustração de biblioteca transformada, no lugar certo (`22-repertorio.md`, seção 6) | MX; SD, as flores em gravura | O SVG de formas primitivas |
| I4 | Recortar a foto | (a) o recorte com a máscara de alfa da própria foto; (b) a forma que vem do mundo da marca (a janela, o arco, a folha do logotipo); (c) o retângulo bem enquadrado | (b) ER, o arco da arquitetura | A máscara geométrica no lugar do contorno de uma pessoa |
| I5 | Integrar a foto ao fundo | (a) a foto sem véu, em sangria; (b) o texto em área calma da foto, com o contraste medido; (c) a cor do campo tirada da foto | HV, QP | O véu sobre o rosto (o rosto real não recebe filtro: `19-o-padrao-atlas.md`, seção 4.2) |
| I6 | Provar sem foto | (a) pedir a sessão de fotos, com a lista de cenas, antes da direção de arte; (b) a imagem construída do ofício, só no exemplo fictício | — | I2 |
| I7 | Mostrar a imagem | A imagem com `src`, as dimensões e o texto alternativo | — | — |
| I8 | Mostrar uma figura de dado | (a) a borda que se dissolve; (b) a caixa que folga o desenho | — | — |

#### 5.11.9 · Detalhes (D1 a D4) e qualidade (Q1 a Q22)

Aqui a marca é um defeito ou uma ausência, e a retirada do defeito é a correção. A maior parte tem base legal ou de privacidade (a WCAG 2.2 AA e a LGPD) e **fica** [NV]. A troca que enriquece está em fazer da exigência um acabamento:

| Grupo | O que fica (a exigência) | O que se acrescenta (o acabamento) |
|---|---|---|
| D1 (os detalhes do navegador) | A seleção, o cursor de texto, a barra de rolagem, o anel de foco e os algarismos tabulares | Na paleta e no mundo da marca: o anel de foco desenhado (a folha, o traço do logotipo), sem perder os 3:1 |
| D2 (os estados) | Os seis estados de cada controle | A resposta de cada papel na matéria da marca (`09-movimento.md`, seção 13) |
| D3 (a 404, o erro, os ícones, a imagem de compartilhamento) | As rotas e os metadados | A 404 como cena da marca (MX tem a marcação "404 pages") e a imagem de compartilhamento com a foto da capa |
| D4 (os ícones) | O traço único, no peso do texto | O ícone desenhado do ofício, quando o ofício tem objeto próprio (`22-repertorio.md`, seção 2) |
| Q1, Q9, Q13, Q16, Q20, Q21, Q22 (o contraste, a letra miúda, o cinza sobre cor, a letra a 200%, o estado em cores forçadas, o controle de figura, a descrição da cena) | A WCAG 2.2 AA: questão legal (`16-acessibilidade.md`) | O contraste medido como parte da paleta; o estado marcado pela forma, e não só pela cor |
| Q15 (a pausa que não pausa) | A WCAG 2.2.2 | O botão de pausa desenhado como peça da marca |
| Q2 a Q8, Q10 a Q12 (a medida da linha, o recuo, a borda da tela, a entrelinha, os títulos, o ritmo, o texto justificado, a caixa-alta longa, o espaçamento, o transbordo) | A leitura | A escala de razão fixa e as três medidas de espaço, que resolvem vários de uma vez |
| Q14 (o erro de script) | O funcionamento | — |
| Q17 (a ferramenta sem a regra do domínio) | O funcionamento; a recusa com palavras junto do campo | O erro na voz da marca |
| Q18 (o valor longe da unidade) | A leitura | A legenda junto da peça, desenhada com ela |
| Q19 (o atalho sobre a mesma ação) | A usabilidade | A barra de ação que se recolhe onde a cena já tem a ação |

#### 5.11.10 · A página chapada (P1 a P7)

Aqui a marca é a ausência, e a substituição é o próprio enriquecimento. O que muda é a fonte da medida: a vitrine do Atlas deixa de ser a única referência, e entram as referências-alvo do quadro do projeto e as âncoras do júri (`../qualidade/11-design-e-anti-ia.md`, seção 11.2).

| # | A camada que falta | O que pôr no lugar | Exemplo |
|---|---|---|---|
| P1 | O momento de exibição | O título como imagem sobre o objeto do ofício; ou a imagem dominante | QP, SD, ER |
| P2 | A matéria | A textura do material, a foto como superfície, o campo de cor da marca | SD, as flores em gravura; QP, o campo de menta |
| P3 | A luz e a profundidade | A luz da foto; as camadas reais (a foto sobre o campo, o recorte que sai da caixa) | ER, o arco e o círculo |
| P4 | A imagem forte | A foto em sangria, em alta resolução; a cena da foto que muda com a rolagem | IH |
| P5 | A resposta à mão | A microinteração por papel; o cursor ou o ponteiro que revela | SD tem a marcação "Microinteractions" |
| P6 | A camada do plano | A cena ligada à rolagem, o 3D ou a assinatura animada, dentro do número de cenas coreografadas do plano (`19-o-padrao-atlas.md`, seção 9) | SD, LN |
| P7 | O nível de preço | A média do painel de direção de arte, contra as âncoras do júri e as referências-alvo, e não só contra a vitrine | `../qualidade/11-design-e-anti-ia.md`, seção 11.2 |

**Objetivo.** O catálogo das seções 5.1 a 5.10 dizia o que não fazer; esta seção diz o que fazer no lugar. Sem ela, a correção mais barata de cada marca era apagar, e o vazio que sobrava é outra escolha por omissão, a da página chapada.

**Como conferir.** Cada ficha da troca (passo 6) cita a linha desta seção, ou o premiado e o repertório de onde a saída veio, e diz que a escolhida não cai na coluna "Não pode virar".

---

## 6. O que não conta como marca

- **As convenções de uso** que o visitante espera: menu no alto, ação no canto, rodapé com contato, WhatsApp à vista. Quebrar convenção de navegação piora a primeira impressão (seção 1.3).
- **O que o briefing escolheu e justificou por escrito,** inclusive um dos visuais da lista.
- **O que a marca do cliente já tem** (DECIDIDO em 08.11.2026): o logotipo, as cores do logotipo, a letra do logotipo e o que ele já publica com a própria voz. A cor do logotipo nunca conta como marca, nem quando tem a forma de um agrupamento (C1, C2, C7; seção 5.2, as exceções); a fonte que o cliente usa entra com a origem escrita (`04-direcao-de-arte.md`, a direção de marca que o cliente já tem).
- **A escolha da direção aprovada, com a origem material escrita** no `identidade.md`: o creme do papel, o escuro da madeira, a serifa itálica da voz editorial (C1, C2, C3, T5). O que se julga é a execução: passa nas cinco perguntas abaixo.
- **O que a norma exige:**
  - o selo de ficção e o `noindex` dos sites de exemplo;
  - o registro do conselho no cabeçalho e no rodapé;
  - o CRECI junto do nome, com no mínimo 25% do tamanho dele;
  - o aviso de privacidade.
- **O que a acessibilidade exige:**
  - o anel de foco;
  - o vínculo "pular para o conteúdo";
  - o botão de pausa do que se move sozinho.
- **Numeração em sequência real:** as etapas do trabalho ("01 · Visita, 02 · Rascunho…"), os passos de um agendamento, os horários.
- **Caixa-alta em botão e navegação,** para a regra de passagem longa (Q10). A caixa-alta como sistema de rótulos continua sendo T3.
- **O recurso do padrão Atlas, com motivo** (DECIDIDO em 09.10.2026, pedido do usuário: "nossos clientes querem sites tão trabalhados como o Atlas, independente do plano"). O site do Atlas e o exemplo da barbearia são a referência de acabamento do dono, e a linha de base da seção 7 registrou neles marcas que os sócios nunca corrigiram: a luz e o halo (C6), o vidro (C10), a faixa que rola (K4), os números em escala (L2), o fundo escuro (C7, C8), a serifa itálica de cartaz (T5). **O mesmo recurso é marca na versão genérica e é acabamento na versão da marca.** Ele deixa de contar como marca quando passa nas cinco perguntas, escritas no `identidade.md` ("O acabamento"):
  1. **Sai do mundo da marca?** Da matéria, do comportamento do ofício, do dado do negócio ou da ideia escrita no conceito (`19-o-padrao-atlas.md`, seções 3 e 3.1). O halo é o do refletor da clínica, o brilho é o do latão, a faixa é a do poste da barbearia; o fluxo de linhas é a escuta, como o conceito escreve; a cor da faixa é a lotação da agenda. E não a cor do acento espalhada por gosto (REVISTO em 10.11.2026, pelo condutor; antes, "Sai da matéria da marca?").
  2. **Tem função na cena?** Ele guia a leitura, responde à mão, prova um fato ou separa as cenas.
  3. **Está executado no nível do Atlas?** A luz tem direção e queda; o tempo e a curva saem dos tokens (`09-movimento.md`, seções 2 e 3); há estados, pausa e movimento reduzido.
  4. **É um sistema, e não um carimbo?** Ele aparece com hierarquia, e não igual em todo elemento (M1, M2, M7). A contagem por página responde (`20-repeticao-dentro-do-site.md`, seção 3).
  5. **É deste site?** Ele não foi copiado de outro site do Atlas: o rodapé com o nome em escala de cartaz, que a barbearia e o depósito já tinham, repetido no restaurante e na odontologia de 09.10.2026, virou cromo de modelo. A cópia é a da forma: o mesmo efeito, traduzido para a matéria deste site, é permitido entre sites (pedido do usuário de 14.10.2026; `20-repeticao-dentro-do-site.md`, seção 1).

  Se falha numa delas, conta como marca, com o peso do passo 6 (seção 4), e se troca pela ficha. A pergunta 5 vale também para o próprio padrão Atlas: entre os sites do Atlas, o que se repete é o método, nunca a forma (`19-o-padrao-atlas.md`, seção 7). As referências premiadas, ao contrário, são fonte da direção: delas se toma o princípio, e nunca a expressão (`12-inspiracao-e-referencias.md`, seções 1 e 6.2).

---

## 7. A linha de base de 07.10.2026 e as decisões pendentes

**Primeira aplicação do método:** 07.10.2026, nos 24 endereços (as 23 páginas e a 404), a 390 e a 1440 px. As capturas ficaram na pasta temporária da sessão, não versionadas.

**Acréscimos de 08.10.2026:** conferidos no código, sem capturas novas, marcados "(08.10)".

**Nada foi corrigido.** Os caminhos são do repositório do Atlas.

### 7.1 · O site do Atlas (sete páginas)

| # | Achado | Onde | Item | Classe | Peso |
|---|---|---|---|---|---|
| 1 | Palavra do título destacada pela tarja de bronze, em todas as aberturas | `components/paginas/abertura-de-pagina.tsx` (Spell UI, `ui/spell/highlighted-text.tsx`) | T1 | marca de IA | alto |
| 2 | Onda de cor só no "24h" do título da capa | `components/secoes/capa.tsx` (`ui/spell/gradient-wave-text.tsx`) | T1 | marca de IA: o slogan justifica destacar o fato, não o gesto na palavra | alto |
| 3 | "01 / 06 — Para quem" acima de cada título; páginas numeradas sem serem sequência | `abertura-de-pagina.tsx` (o `padStart(2, "0")`) | T2, L5 | marca de IA | médio |
| 4 | Capa centralizada: título, parágrafo, dois botões | `capa.tsx` | L1 | marca de IA (a esfera é assinatura) | médio |
| 5 | Faixa de números grandes com legenda (10 · 0 · 1 · 2) e a da Condição de Fundação (50% · 12 meses · 3) | `secoes/destaques.tsx`, `secoes/fundacao.tsx` | L2 | marca de IA | médio |
| 6 | As portas: grade de cartões iguais, cada um com número grande e unidade ("3 públicos", "2 toques", "4 etapas") | `paginas/portas.tsx`; `conteudo/site.ts` (`porta`) | L2, L3 | marca de IA | médio |
| 7 | Faixa de nichos rolando sem fim, feita com cuidado: para sob o ponteiro, pausa fora da tela e pelo botão, fica parada com movimento reduzido | `secoes/faixa.tsx` | K4 | marca de IA (o formato) | baixo |
| 8 | Ponto médio entre metadados; "›" no fim dos vínculos | Todo o site | K1, K3 | cromo de modelo | baixo |
| 9 | Entrada com subida e esmaecimento em vários blocos | Aberturas, seções | M1 | marca de IA | médio |
| 10 | Aforismos em dois tempos em três seções: "O preço está publicado. Sem proposta, sem reunião."; "A distância não está na lista. Está na tela."; "Quatro etapas. Nenhuma delas opcional." | `conteudo/site.ts` | X1 | texto | médio |
| 11 | Família padrão (San Francisco e Inter) sem tratamento que carregue a personalidade; título de 40 a 80 px sobre corpo de 17 px (razão de 2,35 a 4,7) | `app/globals.css` | T4, T7 | A família é decisão do usuário; **o tratamento** é que falta | médio |
| 12 (08.10) | Orbe de bronze sob o cursor e halo da esfera; brilho bronze nas ações | `app/vidro.css` (`.vd-orbe` e os brilhos), `components/ilhas/luz-do-cursor.tsx` | C6 | Identidade devolvida em 03.10 ("coloque de volta"); os detectores acusam | médio |
| 13 (08.10) | Detalhes do navegador. **Presentes:** seleção, foco, sublinhado com deslocamento, algarismos tabulares, 404, erro, `theme-color`. **Ausentes:** `caret-color`, `scrollbar-color` e `scrollbar-gutter`, `color-scheme`, `font-synthesis-weight` | `app/globals.css`, `app/layout.tsx` | D1 | piso de ofício | baixo |
| 14 (08.10) | **A auditar, sem veredito:** as superfícies creme, o grão da chamada final e os botões em pílula. A leitura do `CLAUDE.md` do Atlas contra as listas (pesquisa de 07.10.2026) os apontou como candidatos, ao lado de itens que já constam acima (a família Inter, o orbe e o halo, a faixa de nichos, os cartões iguais com um raio e sombra suave, a numeração 01/02, o ponto médio, a seta, o esmaecer por seção). O globo e a esfera, ao contrário, são os ativos próprios que a pesquisa favorece (seções 1.3 e 7.1) | `app/globals.css` (os tons), `app/vidro.css` (`.vd-grao`), `components/ui/button.tsx` | C1 (a conferir); seção 1.4 (o grão); T2 só trata da pílula acima do título | a auditar | — |

**O que o passe de 14 a 16.10.2026 mudou** (`20-repeticao-dentro-do-site.md`, seção 4.2):
- **o achado 1:** a tarja saiu das aberturas, a de /o-atlas por último, sem a decisão dos sócios (seção 7.3, item 1); é reversível;
- **o 3:** saiu a numeração do menu do celular, das portas e do "A seguir"; fica o "0N / 06" da abertura;
- **o 5:** os destaques e a fundação do início viraram frase, e o "50% · 12 meses · 3" em número grande ficou só em /planos;
- **o 6:** as portas ficaram como seis cartões com o dado em número grande, sem a numeração;
- **o 9:** a entrada igual das aberturas caiu de 30 elementos para 0;
- **o 12:** o orbe caiu de 17 para 4, e a faixa de luz ficou só nas ações de decisão.

O achado 2, a onda no "24h", continua, com a decisão dos sócios.

**Assinaturas** (ficam):
- a esfera de bronze da capa;
- o globo do logotipo, que gira;
- o vidro líquido (C10, mas material da marca, decidido em 01.10).

### 7.2 · Os sites de exemplo

| Site | Assinatura | Marcas de IA |
|---|---|---|
| **Nutrição** [E] | A folha impressa: capitular, numeração romana, nota de rodapé da norma | **C1:** fundo palha (`#f4efe4`), serifa de alto contraste (Fraunces) e acento terracota. **C3:** filetes de jornal. **T1:** marca-texto numa palavra. **T5:** Fraunces itálica no título ("outra pessoa.") |
| **Depósito** [P] | A ficha técnica: talão, código de barras, estado da loja ao vivo | **T10:** rótulos monoespaçados em caixa-alta ("01 NOME" no talão). **C9:** faixa zebrada; papel milimetrado, legítimo só onde há medida (a calculadora). **L5:** "01 MATERIAIS" na navegação. **L3:** grade de cinco cartões iguais |
| **Barbearia** [C] | As fichas de latão em WebGL, o gesto mais forte do projeto | **C7:** fundo quase-preto tingido (`#0b0908`), com um acento só, o latão. **T1, T5:** itálico em "esquina.". **T4:** Instrument Serif, na lista de pares comuns de Krebs [FU]. **L5:** "01 SERVIÇOS" na navegação. **T2:** rótulo espaçado acima do título. **I6:** nenhuma fotografia, embora as cinco barbearias de referência mostrem a equipe. **(08.10) X1:** o mote "esquina" em quatro títulos, a conferir: assinatura verbal ou cadência? |

**Entre 14 e 16.10.2026** (`20-repeticao-dentro-do-site.md`, seção 4.2): o marca-texto da nutrição saiu dos títulos para o corpo; a grade de cinco cartões do depósito virou a planta do balcão, e o índice de 01 a 05 ficou só nas abas; a numeração de 01 a 06 da barbearia está com os sócios.

**Fora do catálogo, mas na mesma avaliação.** A barbearia não tem ação na primeira tela do celular: o "Agendar horário" da barra é `hidden sm:inline-flex`, e some abaixo de 640 px (`components/ilhas/demos/barra-da-barbearia.tsx`). A régua acusa como aviso (bloco 6).

### 7.3 · O que os sócios precisam decidir

Recomendações desta esteira: **PROPOSTA**. A decisão é dos sócios, registrada no `documentacao/atlas--decisoes.md`, no repositório do Atlas.

| # | Decisão | Recomendação | Por quê |
|---|---|---|---|
| 1 | A tarja nas aberturas e a onda no "24h" | Tirar do título; se o gesto ficar, numa palavra-chave do lide ou na ação | Peso alto: é o ponto de decisão de todas as páginas (T1) |
| 2 | A numeração "01 / 06" | Tirar; o rótulo vira migalha de navegação ou some | As páginas não são sequência (L5, T2) |
| 3 | Os aforismos | Reescrever como afirmações simples, com o fato | Três seções é o limiar da regra (X1) |
| 4 | Os números grandes (destaques, Condição de Fundação, portas) | Manter os fatos; mudar a forma: frase, tabela, ou um número só por tela | L2 |
| 5 | A postura tipográfica | Ou o título sobe para exibição (≥ 85 px na mesa), ou o meio é registrado como escolha | T7; `05-tipografia.md`, seção 6.3 |
| 6 | Os efeitos de identidade acusados (orbe, halo, brilho) | Superada em 09.10.2026: os efeitos ficam, como sistema do bronze, e são a referência do padrão Atlas (seção 6; `19-o-padrao-atlas.md`) | O usuário os devolveu em 03.10.2026 ("coloque de volta") |
| 7 | Os sites de exemplo | Corrigir T1, L5 e T2 nos três; fotografia na barbearia, quando houver sessão; a ação no celular da barbearia | O exemplo mostra o que o cliente recebe |
| 8 | Os detalhes do navegador (D1) | Acrescentar, sem mudar a tela | Custo de minutos |

---

## 8. A disciplina para não gerar

Como o método vira hábito de produção, não só conferência no fim:

1. **Começar pelo assunto e pelas referências** (`04-direcao-de-arte.md`): as cinco referências do mundo físico e o quadro de referências premiadas, montados juntos, no briefing e na abertura da direção (`12-inspiracao-e-referencias.md`, seção 6.1). REVISTO em 08.11.2026, pelo condutor: antes, o mundo físico vinha "antes de qualquer referência de site".
2. **A direção desenhada antes do código:** o sistema e as telas-chave aprovados (`04-direcao-de-arte.md`), e não o leiaute em ASCII. A skill da Anthropic trabalha em dois passes pela mesma razão.
3. **O teste do pedido parecido** (passo 3) **antes** de construir, numa sessão limpa.
4. **O gesto de catálogo, adaptado e onde é o momento:** o gesto do Spell UI ou de outra peça do catálogo (`09-movimento.md`, seção 6) entra no ponto de decisão, traduzido para a matéria da marca, e nunca em série (`20-repeticao-dentro-do-site.md`). REVISTO em 08.11.2026, pelo condutor: saiu a cota de "um por site". "Se caberia em qualquer site, é *slop*" (regra do Spell UI, `CLAUDE.md` do Atlas).
5. **Conteúdo real desde o rascunho:** texto do briefing e fotos reais. Texto e imagem de preenchimento escondem o genérico até a última hora (`08` e `10`).
6. **Componente é base, nunca acabamento:** o shadcn entra com os tokens e a folha de estilo do cliente (`04-direcao-de-arte.md`, seção 4.2).
7. **Construir até o piso de ofício sem anunciar:** celular, foco visível, movimento reduzido, contraste, os detalhes do navegador (D1).
8. **Criticar com capturas enquanto constrói,** não só no fim: "uma imagem vale mil tokens" (skill da Anthropic).
9. **Antes de entregar, conferir cada acessório** (Chanel): o que não sai da matéria se troca por um que sai; a retirada pura só com a prova do passo 6. E perguntar o que falta: o que as referências-alvo têm e este site não tem (`../qualidade/11-design-e-anti-ia.md`, seção 11.6, "o que acrescentar").
10. **Desconfiar da própria justificativa:** conferir na tela que o motivo escrito está mesmo lá (*Design Theater*).
11. **Anotar o que se tentou** (passo 8), para o próximo cliente não receber a mesma ideia.

---

## 9. Como manter esta lista

**Regra.** Revisão a cada trimestre, e sempre que uma fonte da lista publicar versão nova.

**Objetivo.** As listas envelhecem (seção 1.4): o que distingue hoje vira padrão quando todos os geradores aprendem.

**Como fazer.**
1. **Reler as fontes:**
   - o histórico da skill `frontend-design`;
   - as regras do Impeccable (`crates/live/assets/antipatterns.json` e `reference/craft-floor.md`);
   - o estudo de Krebs (e o que vier depois dele);
   - os artigos da NN/g sobre interfaces e imagens geradas;
   - o changelog do shadcn;
   - os sites do dia do Awwwards nos nichos do Atlas (`12-inspiracao-e-referencias.md`), com as notas do júri.
2. **Rever as âncoras do júri** (`../qualidade/11-design-e-anti-ia.md`, seção 11.2) e as siglas do catálogo de substituições (seção 5.11): o site premiado muda depois do prêmio, e a captura é a de agora, mas a nota é a do júri de antes.
3. **Acrescentar** cada marca nova com a fonte, a data, o critério de reconhecimento **e a linha dela no catálogo de substituições** (seção 5.11): a função, duas ou três saídas e o que a saída não pode virar. Marca sem substituição não entra.
4. **Retirar** a marca que deixou de ser padrão, com a data e o motivo.
5. **Rodar de novo a linha de base** do site do Atlas e dos três sites de exemplo; comparar com a seção 7.
6. **Registrar a revisão** no registro de decisões do Atlas.

**Como conferir.** A data de "Atualizado em" deste documento tem menos de três meses.

---

## 10. Lista de conferência

**Avaliação da direção** (antes do código):
1. O briefing visual tem as cinco linhas, com o elemento memorável.
2. A varredura da direção desenhada cobre as dez categorias da seção 5, a página chapada (5.10) inclusive.
3. O teste do pedido parecido foi feito numa sessão limpa, com a tabela de coincidências; cada uma está revista ou justificada.
4. Nenhuma escolha por omissão sem motivo escrito.

**Avaliação do resultado** (antes do rascunho e antes de publicar):
1. Capturas de todas as páginas a 1440 px com densidade 2 e a 390 px com densidade 3, em PNG, por cena, com os estados, os recortes 1:1 das fotos e a tira de quadros (`../qualidade/11-design-e-anti-ia.md`, seção 11.3).
2. Varredura das dez categorias, com o lugar de cada achado, e a contagem de cada efeito e de cada molde por página (`20-repeticao-dentro-do-site.md`, seção 3).
3. **O teste da vitrine:** a capa e uma página interna lado a lado com as referências-alvo do quadro do projeto, e só com elas, a 1440 e a 390 px (P7).
4. Teste de unicidade: [E] contra os clientes do mesmo nicho; [P][C] também contra três concorrentes locais.
5. Teste do desconhecido em cada peça desenhada.
6. A ficha da troca de cada marca (passo 6): o diagnóstico com a função, duas ou três substituições com a fonte e a escolhida com o porquê; **nenhuma marca de IA de peso alto**, a página chapada inclusive; as de peso médio trocadas ou justificadas no `decisoes.md`; **nenhuma retirada sem a prova**; a nota do painel de direção de arte, com a média, a faixa e o desvio de calibração (`../qualidade/11-design-e-anti-ia.md`, seção 11).
7. Os detalhes do navegador (D1) e os estados (D2) presentes.
8. Reavaliação depois das trocas, com a comparação às cegas de cada troca e de cada retirada.
9. O que se tentou e o que se recusou, anotado.

---

## Fontes citadas

**Estudos:**
- Goree et al., CHI 2021, homogeneização do design web: https://doi.org/10.1145/3411764.3445156
- Lindgaard et al., 2006, 50 ms: https://doi.org/10.1080/01449290500330448
- Tuch et al., 2012, complexidade e prototipicidade: https://doi.org/10.1016/j.ijhcs.2012.06.003
- Reinecke et al., CHI 2013, complexidade e colorido: https://doi.org/10.1145/2470654.2481281
- Doshi e Hauser, 2024: https://doi.org/10.1126/sciadv.adn5290
- Anderson, Shah e Kreminski, C&C 2024: https://doi.org/10.1145/3635636.3656204
- Wenger e Kenett, 2025: https://arxiv.org/abs/2501.19361
- *Design Theater*, AIES: https://arxiv.org/abs/2607.22928
- Shin et al., 2026, homogeneização no *vibe coding*: https://arxiv.org/abs/2603.13036
- Thorshaug, Schjelderup e Papachristos, CHI 2026 EA: https://doi.org/10.1145/3772363.3798849
- NN/g, imagens geradas por IA (21.08.2026): https://www.nngroup.com/articles/ai-generated-images/
- Raptive, 2025: https://raptive.com/blog/the-ai-stink-is-real-and-its-costing-brands/
- NIQ, 2024: https://nielseniq.com/global/en/news-center/2024/niq-research-uncovers-hidden-consumer-attitudes-toward-ai-generated-ads/
- NIM, 2025: https://www.nim.org/en/publications/detail/transparency-alone-does-not-create-trust
- Cicek et al., 2024 (cobertura): https://www.heise.de/en/news/Study-AI-in-the-product-description-arouses-mistrust-among-customers-9824720.html
- Krebs, 2026: https://www.adriankrebs.ch/blog/design-slop/
- Romaniuk, *Building Distinctive Brand Assets* (Oxford University Press, 2018)
- Dow et al., protótipos em paralelo, TOCHI 2010: https://doi.org/10.1145/1879831.1879836
- Tohidi et al., um desenho ou três, CHI 2006: https://doi.org/10.1145/1124772.1124960
- Pollitt, julgamento comparativo adaptativo, 2012: https://doi.org/10.1080/0969594X.2012.665354
- Zheng et al., o modelo de linguagem como juiz, 2023: https://arxiv.org/abs/2306.05685
- O estudo de 08.11.2026, com as capturas e as notas dos premiados: `../estudos/2026-11-08-anti-ia-e-criticos.md`

**Os premiados do catálogo de substituições** (as páginas do Awwwards, lidas em 08.11.2026): https://www.awwwards.com/sites/heva-health, /sites/maxima-therapy, /sites/renate-rechner, /sites/q-psychology, /sites/institute-of-health, /sites/nuperformance, /sites/son-daven, /sites/era-residence, /sites/floema, /sites/lando-norris; os Sites do Mês: https://www.awwwards.com/websites/sites_of_the_month/

**Listas e ferramentas:**
- Anthropic, convergência distributiva (12.11.2025): https://claude.com/blog/improving-frontend-design-through-skills
- Anthropic, a skill `frontend-design`: https://github.com/anthropics/claude-plugins-official/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md (desde 26.10.2026); o histórico anterior: https://github.com/anthropics/claude-code/commits/main/plugins/frontend-design/skills/frontend-design/SKILL.md
- Impeccable, detector e piso de ofício: https://github.com/pbakaus/impeccable
- shadcn create: https://ui.shadcn.com/docs/changelog/2025-12-shadcn-create
- NN/g, carrossel automático: https://www.nngroup.com/articles/auto-forwarding/ · *scrolljacking*: https://www.nngroup.com/articles/scrolljacking-101/
