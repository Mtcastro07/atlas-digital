---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "A revisão, somente de leitura, das regras de direção e de visual do kit, à procura do que impede ou torna improvável uma interface no nível dos sites premiados (Awwwards, FWA, CSS Design Awards, Site do Dia), à luz do estudo…"
---

# Limitantes de design · frente 1: a direção e o visual (10.11.2026)

> **O que é.** A revisão, somente de leitura, das regras de direção e de visual do kit, à procura do que impede ou torna improvável uma interface no nível dos sites premiados (Awwwards, FWA, CSS Design Awards, Site do Dia), à luz do estudo `../2026-11-10-percepcao-premium/`. Lidos: `esteira/04-direcao-de-arte.md`, `05-tipografia.md`, `06-cor-forma-e-superficie.md`, `07-composicao.md`, `08-imagem-e-fotografia.md`, `11-anti-ia.md`, `12-inspiracao-e-referencias.md`, `19-o-padrao-atlas.md`, `20-repeticao-dentro-do-site.md`, `22-repertorio.md`, `qualidade/11-design-e-anti-ia.md` e as "Diretrizes de Design Premium (Anti-UI-Slop)" de `esteira/modelos/claude-do-projeto.md`; para conferir as remissões, `esteira/00-principios.md`, seção 9, e `esteira/nichos/nutricao.md` (só a busca por 3D e ilustração). O estudo: `00-relatorio.md` e `04-percepcao-e-lacunas.md`, inteiros; `01-conceitos.md` e `03-fundos.md`, nas seções citadas. Movimento, tecnologia, desempenho e acessibilidade ficam com outra frente; processo e ferramentas, com outra.
>
> **O que não se repete.** Os limitantes já achados na revisão anterior (`../2026-11-10-limitantes/02-direcao-e-design.md`) não voltam aqui, salvo para mostrar um aspecto novo, marcado "já na 02, item X".
>
> **Como ler.** Cada limitante traz: a regra, com o arquivo e a seção; o que ela impede, com um exemplo de interface premiada; a evidência de que os premiados fazem isso; se a regra protege lei ou ética (essas não se afrouxam, só se contornam) ou se é escolha do Atlas; a severidade; o alívio proposto; e **C** (confirmado lendo o texto) ou **I** (inferência: a regra foi lida, mas o efeito ou a evidência é leitura deste revisor). Nenhum número novo foi medido; as contas feitas aqui estão marcadas como conta.

---

## Resumo

| # | O limitante | Onde | Lei ou escolha | Severidade | C/I |
|---|---|---|---|---|---|
| D1 | O mundo da marca só como matéria física | `19`, seção 3; `11`, seção 6, pergunta 1; `00`, seção 9, camadas 2 e 5; `06`, seção 9.2 | Escolha | Alta | C |
| D2 | As sete camadas obrigatórias e a página chapada contra a contenção e a complexidade baixa | `00`, seção 9; `11`, seção 5.10; `19`, seção 4.2, regra 7 | Escolha | Alta | C |
| D3 | A grade única, com o texto preso às colunas | `07`, seções 2 e 4 | Escolha | Alta | C |
| D4 | A foto do cliente sem recorte de contorno nem montagem | `22`, seção 1.4; `08`, seções 2.3 e 5.1; `19`, seção 4.2; `11`, I4 | Parcial: direito de imagem e verdade | Alta | C |
| D5 | O teto da capa tipográfica preso ao celular pela faixa de 2,5× | `05`, seções 6.0 (item 2) e 6.4; `qualidade/11`, seção 5, item 4 | A técnica é escolha; a lei (WCAG 1.4.4) fica | Média | C |
| D6 | A escala fechada: nenhum tamanho fora dos oito papéis | `05`, seções 6.0 (itens 3, 6 e 8) e 6.1 | Escolha | Média | I |
| D7 | A escala fixa por caráter contra a unicidade da escala entre sites | `05`, seção 6.0, item 1; contra `19`, seção 7 | Escolha | Média | C |
| D8 | A luz construída e o ângulo livre fora da direção da foto | `08`, seção 5; contra `04`, passo 4, e o estudo, B1 | Escolha | Média | C |
| D9 | O catálogo anti-IA cobre o vernáculo dos premiados | `11`, seções 5.1 a 5.5 e 6; `05`, seção 2.3; `04`, seção 5 | Escolha | Média | I |
| D10 | A prova assimétrica: retirar exige quatro passos, acrescentar não | `11`, passo 6 | Escolha | Média | C |
| D11 | A repetição como sistema vedada "até prova em contrário" | `20`, seções 2.2 e 3; `04`, passo 6.1, acréscimo 2; `qualidade/11`, seção 12, item 4 | Escolha | Média | C |
| D12 | A cena de 80 a 125% da tela, a densidade fora do Início e a primeira seção de 1,5 tela | `19`, seção 4, itens 1, 2 e 6; `07`, seção 7 | Escolha | Média | I |
| D13 | O fundo num catálogo fechado de oito sistemas, ligados a nichos, sem "o espaço" | `06`, seção 9.2; `11`, P2 | Escolha | Média | C |
| D14 | O modelo do `CLAUDE.md` do projeto manda o contrário do kit | `modelos/claude-do-projeto.md`, "Diretrizes", regras 1 a 3 | Escolha (ata v3.0, V.1) | Média | C |
| D15 | Cinco contradições menores entre regras vizinhas | `12`, `07`, `11`, `19`, `05`, `qualidade/11` | Mista | Baixa | C |
| D16 | O vídeo "sempre curto" | `08`, seção 9 | A pausa é lei; a duração é escolha | Baixa | I |
| D17 | A capa com razão abaixo de 4 só com foto ou objeto dominante | `05`, seção 6.3; `11`, T7 e P1 | Escolha | Baixa | C |

---

## A. Os limitantes

### D1 · O mundo da marca só como matéria física (alta, C)

- **A regra.** `19-o-padrao-atlas.md`, seção 3: todo site declara "o mundo de onde tudo sai (a folha impressa, a ficha técnica, o latão e o couro...)" e traduz cada componente para ele. `11-anti-ia.md`, seção 6, pergunta 1, que decide se um recurso é acabamento ou marca: "**Sai da matéria da marca?**". `00-principios.md`, seção 9, camada 2 ("a superfície tem o material da identidade") e camada 5 ("os efeitos que saem da matéria da marca"). `06-cor-forma-e-superficie.md`, seção 9.2: dos oito sistemas de fundo, o único não material, "o sinal digital", é "Só tecnologia [...] Piora em saúde, beleza e luxo".
- **O que impede.** A linguagem abstrata, conceitual ou nativa da tela: o gesto gráfico que atravessa o título sem ser objeto de nada, o campo generativo em WebGL, a tipografia como sistema cinético, a cor como ideia. Exemplos: a Maxima Therapy (Site do Dia, 7,73, criatividade 8,12), cuja capa é "Tipográfica, com um gesto gráfico animado (o feixe) atravessando o título"; o demophorius (marca médica, 7,51), "Mínima, com WebGL"; o Moooor (7,51), "Tipográfica, com 3D e duas cores". Num site de saúde, nenhum dos três responde "sim" à pergunta 1, e o recurso vira marca.
- **A evidência.** O estudo, `04-percepcao-e-lacunas.md`, B0.1 (a tabela dos Sites do Dia de saúde). O próprio kit cita a "respiração da Frequency" como conceito premiado (`12`, seção 3.6, princípio 5) e a "Tipografia responsiva animada" do Phive sem regra que a cubra (`12`, seção 3.4).
- **Lei ou escolha.** Escolha do Atlas. A norma do conselho (nada de corpo, de resultado, de prato "ideal") não depende da matéria e fica.
- **O alívio.** Reescrever a pergunta 1 como "Sai do conceito ou da matéria da marca?", e aceitar, ao lado da matéria, o **comportamento** (a respiração, o ritmo da consulta), o **dado** do negócio e a **ideia** escrita no conceito, com o teste do desconhecido (`04`, passo 8) como freio. Tirar de `06`, seção 9.2, a vedação "piora em saúde" do sinal digital e deixar o juízo para o teste do pedido parecido.

### D2 · As sete camadas obrigatórias e a página chapada contra a contenção (alta, C)

> Aspecto novo da 02, itens A17 e B2: lá, a contradição era entre marcas (P2 e P5) e regras novas, e entre o conteúdo obrigatório da primeira tela e a complexidade. Aqui é o piso inteiro.

- **A regra.** `00-principios.md`, seção 9: "Todo site de marca, em todo plano e em todo nicho, tem as sete camadas" (a exibição, a matéria, a luz e a profundidade, a imagem forte, os efeitos, o movimento orquestrado, o detalhe). `11-anti-ia.md`, seção 5.10: a ausência de cada camada é marca (P1 a P7), e "pesa alto na capa e nas aberturas". `19`, seção 4.2, regra 7: "Nenhum trecho parece documento".
- **O que impede.** O site premiado pela contenção: a página editorial plana, sem textura nem sombra, com uma imagem e um título; a página de leitura em que o texto é o assunto. O próprio kit cita a Odyssée, em que "a imagem é o título, e o texto fica pequeno e preciso" (`12`, seção 3.6, princípio 4), e o Kononenko, com título de 14 px (`05`, seção 6.3). Uma direção assim precisa provar seis camadas que ela recusa de propósito.
- **A evidência.** O estudo: a complexidade visual alta é "a que mais derruba o apelo", e quem tem mais de 45 anos prefere a baixa (Reinecke et al., 2013, `04`, A5); o espaço tem evidência de prestígio (Sevilla e Townsend, 2016, `04`, A6); o "slick" recebeu comentários negativos (Fogg et al., 2003, `04`, A3); e a recomendação 7 do `00-relatorio.md` pede um aviso de complexidade na primeira tela. O kit já tem esse aviso (`qualidade/11`, seção 12, item 3; `04`, passo 6.1, acréscimo 4), mas nenhuma regra diz o que vence quando a camada exigida aumenta a complexidade.
- **Lei ou escolha.** Escolha do Atlas, tomada depois do site de exemplo de odontologia e do site "liso" de Andreia Meireles: protege contra o vazio, um defeito real.
- **O alívio.** Tratar cada camada como **decisão obrigatória**, e não como **presença obrigatória**: a camada se cumpre presente ou recusada por escrito, com a troca pela escala ou pelo espaço medida (o mecanismo da retirada com prova, `11`, passo 6, já existe). Escrever o desempate: no público de saúde e acima de 45 anos, o limite de complexidade da primeira tela vence a camada que o ultrapassa.

### D3 · A grade única, com o texto preso às colunas (alta, C)

- **A regra.** `07-composicao.md`, seção 2: na grade de 12 colunas, "a foto e o campo de cor atravessam até a sangria, e o texto fica nas colunas". Seção 4: o contraste de escala entre seções, "Sempre na mesma grade". `04`, passo 6.4, critério 3: cada tela "na grade e na escala do sistema".
- **O que impede.** A quebra decidida da grade e a composição em camadas: o título que a foto atravessa, o objeto que corta as letras, a colagem editorial com sobreposição e escala relativa. Exemplos do próprio kit e do estudo: a CRISP, com "o título partido por uma foto" (`19`, seção 4.1); a Praxis Leandra Isler (Site do Dia, 7,39), com "uma urtiga recortada atravessando as letras" (estudo, `04`, B0.1).
- **A evidência.** O estudo, `04`, B3: "A tensão (a assimetria, a sobreposição, a escala relativa) não tem conferência entre páginas"; B0.1 e B1 (o tipo de capa "tipográfica com objeto recortado").
- **Lei ou escolha.** Escolha. O contraste no pior ponto, o espaçamento do WCAG 1.4.12 e o texto a 200% (WCAG 1.4.4) são lei e ficam.
- **O alívio.** Uma regra da "quebra decidida": a peça ou o texto sai da coluna quando a tela-chave aprovada o desenha, com o contraste medido no pior ponto, o teste de 200% (`11`, Q16) e a ordem de leitura do DOM conferida. A grade continua sendo a regra; a quebra, a exceção escrita.

### D4 · A foto do cliente sem recorte de contorno nem montagem (alta, C)

- **A regra.** `22-repertorio.md`, seção 1.4: a foto do cliente "não se altera: [...] nada de troca de fundo nem de montagem". `08`, seção 5.1, e `19`, seção 4.2 ("Rosto de pessoa real não recebe filtro"): no rosto e na pessoa, nenhum filtro, véu, grão, duotônico ou tinta. `08`, seção 2.3, e `11`, I4: a máscara feita por código que imita o contorno "lê como a versão barata do efeito".
- **O que impede.** A capa "tipográfica com objeto recortado", um dos seis tipos que o estudo propôs e o kit adotou (`04`, passo 4), quando o objeto é foto do cliente; o retrato silhuetado com o título por trás; o retrato em preto e branco editorial. Sem os originais grandes, esse tipo de capa é um dos poucos que o material de celular sustenta (o estudo, `04`, B1: "Um objeto fotografado em alta resolução"; B2: "A natureza-morta em luz de janela sai bem no celular").
- **A evidência.** O estudo, `04`, B0.1 e B1 (a Leandra Isler); `00-relatorio.md`, recomendação 2.
- **Lei ou escolha.** **Parcialmente lei e ética:** o direito de imagem (Código Civil, art. 20) e a verdade sobre o cliente (princípio 1); e a medida do próprio kit, em que a normalização mudou o cinza do rosto mais escuro em 33% (`19`, seção 4.2). Isso **não se afrouxa**: nada que mude o traço, o tom da pele ou o lugar como prova. O resto (o recorte do contorno, que não muda pixel da pessoa) é escolha.
- **O alívio, que contorna sem afrouxar.** (1) O recorte de contorno pela máscara alfa da própria foto (o caminho que `08`, seção 2.3, já admite: "derive a máscara [...] da própria imagem"), sem retocar a pessoa, com o termo de imagem citando o recorte e a composição. (2) O preto e branco global, só com o consentimento escrito que o cite e com o cinza do rosto medido antes e depois (o método de `19`, seção 4.2). (3) O duotônico continua fora do rosto; a foto do lugar como prova continua sem montagem.

### D5 · O teto da capa tipográfica preso ao celular pela faixa de 2,5× (média, C)

> Aspecto novo da 02, item B1: lá, o display preso a um degrau acima do `h1`; aqui, a faixa fluida.

- **A regra.** `05-tipografia.md`, seção 6.4: em todo `clamp()`, "o máximo é no máximo 2,5 vezes o mínimo", com o objetivo do WCAG 1.4.4; seção 6.0, item 2: o que passar de 2,5 sobe o degrau do celular. `qualidade/11`, seção 5, item 4.
- **O que impede.** O título de cartaz muito grande na mesa quando a palavra não cabe grande no celular. Conta: o título de 256 px do Arete (`05`, seção 6.3) pediria 102 px a 390 px (256 ÷ 2,5); o topo da faixa dos premiados, 172,8 px (`19`, seção 4.2, regra 2), pediria 69 px. Para palavras curtas, cabe; para o título de duas palavras longas em português, o celular estoura e a mesa desce.
- **A evidência.** `19`, seção 4.2, regra 2 (de 104 a 172,8 px; razão até 18); `12`, seção 5.3 ("Arete: título de 256 px"); estudo, `00-relatorio.md`, seção 2.1 (leading de 0,9 a 1,1 no título grande, sem teto).
- **Lei ou escolha.** A lei é o WCAG 1.4.4 (a letra a 200% sem perda), e fica. A faixa de 2,5× é uma técnica suficiente, e não a exigência.
- **O alívio.** Aceitar a outra técnica: o display em degraus de `rem` por consulta de mídia (o zoom aciona o degrau), ou uma faixa maior, com o teste de 200% e de 400% registrado (`11`, Q16). A regra passa a ser o teste, e não a razão.

### D6 · A escala fechada: nenhum tamanho fora dos oito papéis (média, I)

- **A regra.** `05`, seção 6.0, item 3: "O site usa de seis a oito tamanhos. Dois textos do mesmo papel se separam pelo peso, pela cor ou pelo estilo, nunca por um tamanho novo"; item 6: "o horário, o preço e o telefone nunca passam do `h2`"; item 8 e seção 6.1 ("Sem exceção"): a conferência da escala reprova qualquer tamanho fora dos tokens.
- **O que impede.** A composição tipográfica de várias escalas numa mesma peça (o cartaz em que uma frase mistura três corpos; o índice com as iniciais gigantes; o número do ofício como imagem quando ele é dado operacional, como a hora da consulta num sistema de fundo "a luz do lugar", que `06`, seção 9.2, pede com "os algarismos da hora").
- **A evidência.** Fraca: o kit cita o prêmio "Typography Honors" e a tipografia responsiva animada do Phive sem regra (`12`, seção 3.4). O estudo não mediu a escala dos premiados além do título. Por isso, I.
- **Lei ou escolha.** Escolha, tomada contra um defeito medido (35 combinações de tamanho no site anterior, `05`, seção 6.0).
- **O alívio.** Um papel "cartaz", no máximo um por cena, declarado na tela-chave com `data-papel`, fora do teto do dado operacional e na razão da escala (múltiplos dela), conferido pelo 1.4.4 e pelo 1.4.12.

### D7 · A escala fixa por caráter contra a unicidade da escala entre sites (média, C)

- **A regra.** `05`, seção 6.0, item 1: quatro caracteres, cada um com a razão, o degrau e o `h1` fixos (o Sereno: 1,25, 86 px na mesa e 57 no celular). Contra `19`, seção 7: entre os sites do Atlas, "A escala tipográfica com os mesmos valores" é o que "não se repete mais", e `npm run unicidade` mede o CSS igual.
- **O que impede.** Dois clientes do mesmo nicho com o mesmo caráter (dois consultórios de nutrição no Sereno) saem com a escala idêntica por regra, e a única saída de `19`, seção 7, é escolher outro caráter, contra os adjetivos da marca.
- **A evidência.** Contradição de texto. Do estudo, só a tabela de tokens: "A escala fixa pelo caráter [...] já no kit" (`00-relatorio.md`, seção 4.3).
- **Lei ou escolha.** Escolha.
- **O alívio.** Fixar a razão pelo caráter e deixar o corpo e o degrau do `h1` numa faixa (por exemplo, o corpo de 17 a 20 px e o `h1` de um degrau a mais ou a menos), o que dá valores próprios; ou tirar "a escala" da lista de `19`, seção 7.

### D8 · A luz construída e o ângulo livre fora da direção da foto (média, C)

- **A regra.** `08-imagem-e-fotografia.md`, seção 5: "a câmera na altura dos olhos; as verticais retas"; "Luz. De janela, lateral, de dia. Sem flash direto".
- **O que impede.** O retrato com luz construída, que o estudo pôs entre os tipos de capa (`04`, B1: "Retrato com luz construída | Sessão com luz controlada | Superpower"); a natureza-morta zenital, comum no alimento; o contraluz e o flash duro editorial.
- **A evidência.** O estudo, `04`, B0.1 (o Superpower, "Retrato com luz construída (um disco de luz atrás do perfil)") e B1.
- **Lei ou escolha.** Escolha. O direito de imagem e a norma do conselho (nada de corpo nem de prato de "resultado") ficam.
- **O alívio.** A seção 5 como padrão do protocolo do celular (`08`, seção 6); na sessão dirigida do Profissional e do Completo, a luz e o ângulo saem da tela-chave aprovada, com "uma fonte de luz e um balanço de branco por conjunto" mantidos.

### D9 · O catálogo anti-IA cobre o vernáculo dos premiados (média, I)

- **A regra.** `11-anti-ia.md`, seções 5.1 a 5.5: T1 (uma palavra do título destacada), T2 (o rótulo acima do título), T3 (a caixa-alta nos rótulos), T4 e T5 (Inter, Geist, Space Grotesk, Fraunces, Playfair, Instrument Serif, a serifa itálica no título), C1 a C3 (o creme com a serifa e a terracota; o quase-preto com o acento ácido; o "jornal"), L5 (a numeração), K1 (o ponto médio), K3 (a seta), K4 (a faixa que corre), K8 (a hora local, as coordenadas), M5 (o título partido em letras). A saída é "com motivo escrito" e as cinco perguntas da seção 6; no ponto de decisão, o peso é alto e "é a porta" (passo 6). `05`, seção 2.3, e `04`, seção 5, repetem as listas de fontes.
- **O que impede.** Somadas, as marcas cobrem boa parte do vocabulário corrente dos premiados, e a pergunta 1 (D1) derruba a saída de quase todas num site de serviço. O efeito provável é o agente evitar o vocabulário inteiro, e não só a omissão.
- **A evidência.** O próprio kit: "há marca de catálogo em Menção Honrosa, em Site do Dia, em Site do Mês e no Site do Ano de 2025 (o selo [...] do Heva Health, a serifa itálica de 104 px dele, [...] o quase-preto com o acento ácido do Lando Norris)" (`11`, seção 5, abertura); a Instrument Serif no Aventura, Site do Dia (`12`, seção 4). As fontes das marcas são opinião (a skill da Anthropic, o Impeccable, Krebs) e várias têm uma fonte só [FU]. O efeito no comportamento do agente é inferência.
- **Lei ou escolha.** Escolha.
- **O alívio.** Peso alto só quando o teste do pedido parecido (`11`, passo 3) é positivo **e** falta o motivo; as marcas [FU] como aviso, e não como porta; e uma coluna "vernáculo premiado" no catálogo, com os premiados que usam a marca e o que os separa do genérico.

### D10 · A prova assimétrica: retirar exige quatro passos, acrescentar não (média, C)

- **A regra.** `11-anti-ia.md`, passo 6: "A retirada sem substituição é proibida", salvo com a prova em quatro passos (nomear o que sobe; medir antes e depois; a comparação às cegas, com dois de três críticos nas duas ordens; a média de design que não cai). O acréscimo passa pelas cinco perguntas, sem comparação às cegas.
- **O que impede.** O desenho por subtração, que é o ofício do mínimo premiado ("a redução com elevação", `12`, seção 3.6), fica mais caro que o acúmulo. Somado a D2, o caminho de menor custo é sempre acrescentar.
- **A evidência.** O estudo, `04`, A5 (a complexidade) e `00-relatorio.md`, recomendação 7; `12`, seção 3.6, sobre os Sites do Dia "Minimal", que "ganharam pelo design e pelo conteúdo".
- **Lei ou escolha.** Escolha, contra o site "liso" de Andreia Meireles (vinte rodadas de retirada).
- **O alívio.** A mesma comparação às cegas para o acréscimo de peso alto no ponto de decisão; e a medida de complexidade da primeira tela entre as medidas que podem "subir" na prova da retirada.

### D11 · A repetição como sistema vedada "até prova em contrário" (média, C)

- **A regra.** `20-repeticao-dentro-do-site.md`, seção 2.2: não se repete "o mesmo cabeçalho abrindo todo bloco", "o título à esquerda e o objeto à direita na capa e nas aberturas"; seção 3, item 1: "O que aparece em mais de um bloco [...] é série até prova em contrário". `04`, passo 6.1, acréscimo 2, e `qualidade/11`, seção 12, item 4: "nenhuma [abertura] repete o esqueleto da anterior".
- **O que impede.** O sistema editorial rígido, em que a repetição da estrutura é a assinatura: o mesmo abridor de seção, o título sempre no mesmo ponto da página, a mesma revelação de título como gramática.
- **A evidência.** O estudo propôs a exceção que o kit não levou: "O que pode repetir: o título no mesmo lugar, como assinatura deliberada, se estiver escrito como tal na direção" (`04`, B3). E a fluência: "a simetria, o contraste figura-fundo, **a repetição** e a prototipicidade agem por esse caminho" (Reber et al., 2004, `04`, A5). O kit mesmo lista o "Sistema tipográfico rígido" entre os traços dos vencedores (`12`, seção 3.5).
- **Lei ou escolha.** Escolha (pedido do usuário de 14.10.2026, contra o efeito "spamado").
- **O alívio.** Restaurar a exceção do estudo em `04`, passo 6.1, e em `20`, seção 2.2; separar a **série** (o mesmo enfeite em toda peça) do **sistema** (a estrutura repetida, declarada no caderno como assinatura).

### D12 · A cena de 80 a 125% da tela, a densidade fora do Início e a primeira seção de 1,5 tela (média, I)

- **A regra.** `19`, seção 4: "na mesa, a cena ocupa de 80 a 125% da altura da tela" (item 1); "A informação densa sai da página inicial" (item 2); de cinco a nove cenas (item 6, ponto de partida). `07`, seção 7: "a primeira seção ocupa no máximo 1,5 tela, e uma amostra de valores [...] aparece acima da dobra".
- **O que impede.** O Início em índice denso, editorial (o próprio `04`, seção 1, cita a preferência regional por leiautes densos, Shin et al., 2026, como o que a média dos modelos apaga); a capa de cena presa que se desenrola por várias telas de rolagem (os tipos "de cena" e "de interação" de `04`, passo 4). O texto não diz se a altura da cena presa se mede pelo que se vê ou pela rolagem.
- **A evidência.** `12`, seção 4 (o Blind Barber, de uma página, com 145.866 px); o estudo, `04`, B1. A medida da densidade nos premiados não foi feita; por isso, I.
- **Lei ou escolha.** Escolha; a primeira tela composta no primeiro quadro (o estudo, `04`, A1) é a condição que fica.
- **O alívio.** Medir a cena pelo que ocupa a tela, e não pela distância de rolagem; a capa presa pode passar de 1,5 tela de rolagem com o primeiro quadro composto; a densidade como opção da direção, com o aviso de complexidade.

### D13 · O fundo num catálogo fechado de oito sistemas, ligados a nichos, sem "o espaço" (média, C)

> Aspecto novo da 02, itens A17 (P2 contra a tarefa) e B6 (a repetição entre clientes).

- **A regra.** `06`, seção 9.2: "Cada fundo tem uma **tarefa** [...] (o documento, a luz, o lugar, o impresso, a óptica, a atmosfera, o sinal ou a medida)"; a coluna "Serve a" liga cada sistema a ramos ("Consultório", "Óptica", "Pousada"). `11`, P2: o fundo liso "em todas as seções" é marca.
- **O que impede.** O fundo que é espaço, e não coisa: o campo liso, neutro, que dá lugar à foto e à letra, o mais comum nos premiados. E a coluna "Serve a" reproduz a escolha pela categoria que o próprio kit condena (C13: "pela categoria, não pela cena").
- **A evidência.** O estudo, `04`, A6: o espaço "Beneficia"; "Nos Sites do Dia, a dupla de cor mais comum é neutro e neutro (54%)"; `12`, seção 3.6, "O espaço negativo ativo" como princípio dos premiados.
- **Lei ou escolha.** Escolha. As licenças dos acervos e o contraste no pior ponto ficam.
- **O alívio.** A lista de tarefas aberta (a tarefa escrita é a regra; os oito sistemas, os exemplos); um nono sistema, "o espaço", com a tarefa "dar lugar", medido pela área da peça dominante; a coluna "Serve a" como exemplo, nunca como recomendação.

### D14 · O modelo do `CLAUDE.md` do projeto manda o contrário do kit (média, C)

- **A regra.** `esteira/modelos/claude-do-projeto.md`, "Diretrizes de Design Premium", que todo site novo herda: regra 1, "**Apenas uma fonte Sans-Serif Limpa** [...] (Inter, SF Pro ou Geist)"; regra 3, "slate-900 [...] slate-50 [...] border-slate-200/10"; regra 2, "Utilize estritamente a escala do Tailwind (p-4, p-6, p-8). Evite paddings exagerados", com o quadro "DEPENDE DOS SÓCIOS": "vale o texto da ata nos contratos em curso".
- **O que impede.** O texto que o agente lê primeiro recomenda as fontes que o próprio kit marca como IA (`05`, seção 2.3; `11`, T4) e uma paleta que o kit veda ("Nunca o slate"); a correção vem depois, na seção "Como se aplicam". E, nos contratos em curso, a letra da regra 2 contradiz o espaço como sinal de prestígio.
- **A evidência.** O estudo, `04`, A6 (o espaço); `12`, seção 3.6, princípio 3.
- **Lei ou escolha.** Escolha da ata v3.0, V.1 (contratual, dos três sócios), e não lei.
- **O alívio.** Escrever no modelo a regra vigente à frente e o texto do usuário como citação histórica, recuada; levar a regra 2 à revisão da ata com o estudo de percepção.

### D15 · Cinco contradições menores entre regras vizinhas (baixa, C)

1. **A introdução de marca.** `12`, seções 3.3 e 3.4: "Uma revelação de marca de dois segundos é ofício"; contra `07`, seção 6: "Nada de tela de abertura, contagem ou carregamento". O estudo (`04`, A1) pede a capa composta no primeiro quadro: o alívio é admitir a introdução só como a entrada da própria capa, sem quadro vazio.
2. **O sublinhado.** `qualidade/11`, seção 12, item 7: "Todo vínculo do texto corrido tem sublinhado em repouso" (e o estudo, recomendação 6); contra `11`, P4 ("Texto, listas e vínculos sublinhados, como um formulário") e o exemplo de `19`, seção 6 ("o sublinhado que acende no hover", no Atlas). O vínculo distinguível sem a cor é o WCAG 1.4.1 (lei): a P4 cede.
3. **O espaçamento e a ligadura.** `qualidade/11`, seção 12, item 13 (espaçamento zero onde há ligadura opcional); contra `05`, seção 6.0, item 7 (espaçamento negativo no display e no `h1`). O estudo dá a saída (`01-conceitos.md`, conceito 2: `font-feature-settings: "liga" 1` no papel), que falta em `05`.
4. **A camada da marca.** `11`, seção 1.3: "a diferença vai para a camada da marca — tipo, cor, forma, fotografia, texto e um momento-assinatura"; contra `07`, seção 1, e `04`, seção 1, que tiraram essa leitura por ter gerado "o esqueleto da base pintado por cima".
5. **Os três tamanhos.** `qualidade/11`, seção 5, item 1 ("três tamanhos de tipo no conteúdo da tela, como ponto de partida"); contra `07`, seção 4, que tirou o "no máximo três tamanhos de tipo" em 08.11.2026.

### D16 · O vídeo "sempre curto" (baixa, I)

- **A regra.** `08`, seção 9: "Sempre **curto**, sem som, com pausa e com pôster"; "Arquivo curto (poucos segundos em laço)".
- **O que impede.** O filme de marca de capa, de duração maior, com pausa e pôster.
- **A evidência.** `08`, seção 9 (cinco de seis restaurantes com vídeo na capa); `12`, seção 4 (até 26 vídeos). A duração nos premiados não foi medida; por isso, I.
- **Lei ou escolha.** A pausa do que se move por mais de 5 s (WCAG 2.2.2; NBR 17225, 5.15.1) e o som desligado são lei e ficam; a brevidade é escolha.
- **O alívio.** A duração pela direção e pelo peso medido; a pausa, o pôster, a parada fora da tela e o movimento reduzido mantidos.

### D17 · A capa com razão abaixo de 4 só com foto ou objeto dominante (baixa, C)

- **A regra.** `05`, seção 6.3: "Abaixo de 4 na capa | Não se usa"; `11`, T7 (a exceção da foto ou do objeto) e P1.
- **O que impede.** A capa de interação ou de vídeo com a letra pequena e precisa, que a exceção da T7 não nomeia.
- **A evidência.** `05`, seção 6.3 (o Kononenko, 14 px, "com a imagem dominando a tela"); `12`, seção 3.6, princípio 4 ("a imagem é o título, e o texto fica pequeno").
- **Lei ou escolha.** Escolha.
- **O alívio.** Estender a exceção da T7 a todo tipo de capa cujo dominante não é o texto (o vídeo, a interação, a cena).

---

## B. As contradições que, somadas, estreitam demais o espaço

1. **A fonte, entre quatro regras.** O modelo do `CLAUDE.md` recomenda Inter, SF Pro ou Geist (D14); `05`, seção 2.3, e `11`, T4 e T5, marcam Inter, Geist, Fraunces, Playfair, Instrument Serif e a serifa itálica; `05`, seção 2.2, item 5, veda a fonte do sistema como exibição; e a escala fixa por caráter dá quatro tamanhos de `h1` possíveis (D7). O espaço que sobra é a fonte comercial ou rara, sem orçamento escrito por plano (lacuna LD6).
2. **A matéria, o piso e a complexidade.** A pergunta 1 exige matéria (D1); o piso exige sete camadas (D2); a retirada exige prova, o acréscimo não (D10); e a régua avisa a complexidade (`qualidade/11`, seção 12, item 3). Sem desempate, o agente acumula matéria sobre a primeira tela de um público que prefere a baixa complexidade.
3. **A variação e o sistema.** Cada cena tem de mudar duas de quatro coisas (`19`, seção 4, item 3), cada abertura tem de mudar o esqueleto (`04`, passo 6.1), nada se repete em série (`20`), toda cena tem o mesmo evento tipográfico de pelo menos 3× o corpo (`19`, seção 4, item 4) no mesmo `h2` fixo (`05`, seção 6.0). O título igual em toda cena é obrigatório e, ao mesmo tempo, candidato a "molde de seção" em série (`20`, seção 2.2). E a repetição deliberada, que o estudo liga à fluência, não tem saída (D11).
4. **A capa, entre seis tipos e muitas vedações.** Os seis tipos de capa (`04`, passo 4) convivem com: a foto de borda a borda fora sem os originais (`08`, seção 3); a de objeto recortado sem recorte da foto do cliente (D4); a de retrato com luz construída fora da direção da foto (D8); a tipográfica com o teto da escala e da faixa (D5; já na 02, B1); a ilustrada fechada (já na 02, A16); e a regra de `19`, seção 4.7, que só admite a de sangria (já na 02, A4).
5. **A densidade.** `04`, seção 1, alerta contra o minimalismo médio que apaga os leiautes densos; `19`, seção 4, tira a densidade do Início e dá uma ideia por cena; o estudo pede baixa complexidade (D12).
6. **"Nada se copia" e o vernáculo.** A cópia da expressão é lei (Lei 9.610/1998, `12`, seção 6.2) e fica; mas, somada ao catálogo anti-IA (D9) e à pergunta 1 (D1), a linguagem comum dos premiados fica fora mesmo como princípio, que a lei não protege (art. 8º).

---

## C. Lacunas: o que falta à esteira para chegar ao nível dos premiados

| # | A lacuna | Por que faz falta | Onde entraria | C/I |
|---|---|---|---|---|
| LD1 | **A divergência livre antes do sistema:** esboços de capa e de cena fora da grade e da escala, em quantidade, antes dos style tiles | As telas-chave já nascem na grade, na escala e no `h1` fixo (`04`, passo 6.1; critérios 3 e 5); o próprio kit cita que alternativas em paralelo antes da crítica dão resultado melhor e mais diverso (Dow et al., 2010, em `11`, passo 6) | `04`, entre os passos 4 e 5 | I |
| LD2 | **A linguagem não material:** o abstrato, o generativo, a tipografia cinética como sistema, com regras e exemplos | Só a matéria tem método (D1); o estudo mostra três premiados de saúde fora dela (`04`, B0.1) | `19`, seção 3; `06`, seção 9.2 | C |
| LD3 | **A quebra decidida da grade e as camadas** (texto e imagem sobrepostos), com a conferência de legibilidade | Não há receita (D3); o estudo aponta a tensão sem conferência (`04`, B3) | `07`, seções 2 e 4 | C |
| LD4 | **O recorte de contorno da foto do cliente,** com o termo de imagem que o cubra e a máscara alfa da própria foto | Fecha o tipo de capa que o material de celular sustenta (D4) | `08`, seções 5.1 e 8; `22`, seção 1.4; o modelo do termo em `02-briefing.md` | C |
| LD5 | **O desempate entre o piso e a complexidade** | As duas regras existem e nenhuma diz quem vence (D2; contradição 2) | `00`, seção 9; `qualidade/11`, seção 12, item 3 | C |
| LD6 | **O orçamento da letra de exibição** (a fonte comercial ou a letra própria) por plano | Os premiados usam "quase sempre [fontes] comerciais ou próprias" (`12`, seção 4, lição 2); o kit permite a compra (`05`, seção 3) mas não a orça. Já na 02, L1, para o letreiro sem logotipo; aqui, para todo cliente | `05`, seção 3; `03-planos.md`, seção 7 | C |
| LD7 | **O momento tipográfico das páginas internas** | O mesmo `h1` em todas as páginas (`05`, seção 6.0, item 4) e um display só "onde a tela aprovada o mostra" convivem com "Cada abertura de página interna tem o dispositivo que sai do conteúdo dela" (`19`, seção 6), sem regra que una os dois | `05`, seção 6.0; `19`, seção 6 | I |
| LD8 | **A direção de luz e de ângulo da sessão dirigida** | O pedido ao fotógrafo e a sessão guiada partem da direção da foto do celular (D8) | `08`, seções 5 e 7 | C |

---

## D. O que se examinou e não é limitante

Para que o alívio não toque o que funciona:
- **O contraste medido** (`06`, seção 4), **o alvo de toque** e **o foco**: lei (Lei 13.146/2015; NBR 17225:2025), e o kit lembra que "Premiado não é gabarito de acessibilidade" (`19`, seção 4.1).
- **O orçamento de moldura** (`08`, seção 3): é guarda de qualidade (a foto nunca esticada), e o estudo o apoia (`04`, B2).
- **A harmonia de valor e a cor com papel e área** (`06`, seções 2 e 3; `19`, seção 5.1): a evidência do próprio kit (12 de 15 premiados com um claro e um escuro; nenhuma complementar) apoia a regra.
- **O espaço em múltiplos de 4 px** (`07`, seção 3), lido com os tokens fluidos da direção: não limita o respiro, salvo pela letra da ata nos contratos em curso (D14).
- **A imagem de IA vedada, fora da exceção marcada** (`08`, seção 2.1), **a norma do conselho** e **as licenças**: lei, ética ou "nada inventado"; não se afrouxam.
- **A paleta do Atlas vedada aos clientes** (`04`, seção 5): protege a unicidade da vitrine.

---

## E. Remissões à revisão anterior

Tratados na 02 e não repetidos: a capa de sangria obrigatória contra os seis tipos (A4); a ilustração fechada no [E] e no [P] (A16); as marcas P2 e P5 contra as regras novas (A17); o display um degrau acima do `h1` (B1); o conteúdo obrigatório da primeira tela contra a complexidade (B2); o sistema de fundo como eixo de unicidade (B6); o letreiro sem logotipo (L1); a iconografia própria (L2); a tipografia variável como material (L6); o som (L7). Os aspectos novos estão marcados em D2, D5 e D13 e na lacuna LD6.

---

## Contagem

- **Limitantes:** 17 (D1 a D17): 4 de severidade alta, 10 média e 3 baixa; **13 C** e **4 I** (D6, D9, D12, D16).
- **Contradições somadas:** 6 (seção B), além das cinco menores de D15.
- **Lacunas:** 8 (LD1 a LD8): 6 C e 2 I.
- **Ligados a lei ou ética, só contornados:** D4 (direito de imagem, tom de pele), D5 (WCAG 1.4.4), D15, item 2 (WCAG 1.4.1), D16 (WCAG 2.2.2); os demais são escolha do Atlas.
