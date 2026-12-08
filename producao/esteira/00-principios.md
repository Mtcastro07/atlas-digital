---
tipo: regra
estado: vigente
atualizado: 2026-12-08
descricao: "Os princípios que valem para todo site do Atlas, de qualquer plano e de qualquer nicho, e que nenhum pedido derruba."
---

# 00 · Princípios

> **Para que serve.** Os princípios que valem para todo site do Atlas, de qualquer plano e de qualquer nicho, e que nenhum pedido derruba. São a primeira leitura: quando uma regra dos outros documentos parecer conflitar com um princípio, vale o princípio, e o conflito vai para o registro de decisões.
>
> **Estado.** RATIFICADO em 08.10.2026; a maior parte já era DECIDIDO em ata ou no registro de decisões, indicado em cada item. **REVISTO em 08.11.2026, pelo condutor** (Matheus Castro Oliveira de Luna Garcia), na reforma da esteira depois do site de Andreia Meireles: a direção de arte visual passa a ser a etapa principal (seção 7.1); a esteira não limita a criação, e o que a limitava saiu ou mudou, substituído por algo melhor; ficam a lei, a norma do conselho, as licenças, a acessibilidade e a privacidade. As diretrizes de 08.11.2026 mandam sobre qualquer regra antiga do kit (o registro em `../estudos/2026-11-08-integracao-1-processo.md`).

Cada princípio traz a **regra**, o **objetivo** (o porquê) e **como conferir**.

---

## 1. Verdade: nada inventado

- **Regra.** O site afirma só o que é verdade e verificável sobre o cliente:
  - nenhum depoimento, avaliação, número de clientes, selo, prêmio ou "anos de experiência" sem fonte do próprio cliente;
  - nenhuma foto de banco apresentada como sendo do cliente (o lugar, a equipe, o paciente, o trabalho, o resultado) nem imagem gerada por IA como prova (a imagem de IA, vedada de 12.09.2026 a 19.11.2026; desde então, criação da direção de arte, marcada, pelas condições de `08-imagem-e-fotografia.md`, seção 2.1). O banco de imagens e o material de terceiros entram como repertório da direção de arte, com a licença registrada, e nunca como prova do cliente (REVISTO em 08.11.2026, pelo condutor; o banco era vedado desde o contexto de nichos de 30.09.2026; `08-imagem-e-fotografia.md`, seção 2.2);
  - as fotos do cliente mostram o que é, e quase não se alteram: o recorte, a exposição e o equilíbrio de cor dentro do natural; nenhum filtro nem véu sobre rosto, nenhuma ampliação por IA, nada apagado nem acrescentado (diretriz do condutor, 08.11.2026; `08-imagem-e-fotografia.md`, seção 5.1);
  - nenhum CNPJ, nota fiscal ou registro que não exista;
  - nenhuma urgência artificial, contador regressivo ou faixa de desconto falsa.
- **Objetivo.** Três razões:
  - **Confiança.** O site é a prova do negócio. Imagem de IA revelada faz a confiança migrar para quem mostra foto real, com mais força em saúde (CHI 2026, n = 43) [V], e conteúdo tido como de IA perde confiança e autenticidade (Raptive, 2025) [FU].
  - **Lei.** O Código de Defesa do Consumidor proíbe a publicidade enganosa (art. 37), e os conselhos vedam a promessa de resultado.
  - **Verdade sobre o produto.** No site de exemplo, imagem sintética mentiria sobre a entrega: o exemplo mostra o padrão que o cliente vai receber.
- **Como conferir.** Cada afirmação do texto tem origem no briefing (`briefing.md`) ou num documento do cliente. A avaliação anti-IA e a leitura do texto procuram afirmações sem fonte (`../qualidade/10-conteudo-normas-e-texto.md`).

## 2. A norma do conselho manda, lida na fonte primária

- **Regra.** Antes de escrever uma linha, lê-se a norma do conselho do nicho (`nichos/<nicho>.md`) **na fonte primária**: resolução, provimento, decreto ou lei, nunca imprensa setorial. O que a norma veda não entra, mesmo a pedido do cliente. O que a norma obriga entra (registro profissional, responsável técnico, CRECI no tamanho mínimo).
- **Objetivo.** O cliente responde no conselho pelo próprio site, e o Atlas responde pela confiança. **Conteúdo em português não significa norma brasileira:** referências de fora (o modelo de dentista mais vendido do Webflow trazia três das seis vedações do conselho, uma no título) embutem práticas proibidas aqui. A imprensa setorial já inverteu achados; a fonte primária não.
- **Como conferir.** A regra aplicada fica registrada no `decisoes.md` do cliente, com o número da norma e o artigo. Leitura que a fonte não resolve vai para o advogado e, até o parecer, aplica-se a leitura mais cautelosa (marca **[DIV]**).

## 3. Privacidade por construção

- **Regra.**
  - **Nenhum pedido externo:** fontes, imagens e scripts saem do próprio domínio, sem rastreador nem analítica de terceiros.
  - **Nada gravado no aparelho do visitante:** nenhum cookie, `localStorage` ou `sessionStorage`. A única exceção é o cookie de sessão da área restrita do dono, no módulo Agenda.
  - **Coleta só pelo formulário declarado**, com o pacote de conformidade inteiro (`17-conformidade-e-normas.md`).
- **Objetivo.**
  - Fonte carregada de outro servidor transmite o IP do visitante para fora do país.
  - Sem cookie não há banner de consentimento: a página abre limpa e o Atlas pode dizer, com verdade, "zero cookie e zero rastreador".
  - Cada coleta cria obrigações da LGPD para o cliente; coletar o mínimo protege os dois lados.
- **Como conferir.** A régua (bloco 5) acusa pedido externo, cookie e armazenamento; a política de conteúdo do navegador (`default-src 'self'`) bloqueia o que escapar e a régua registra a violação.

## 4. Funciona sem script e com movimento reduzido

- **Regra.**
  - **Sem JavaScript**, todo o conteúdo é legível e toda a navegação é alcançável.
  - **Com `prefers-reduced-motion`**, nada se move e nada some.
  - **O que se move sozinho** por mais de 5 segundos tem pausa.
- **Objetivo.** O HTML vem pronto do servidor (Server Components), e o script só acrescenta. Uma parte dos visitantes navega com script bloqueado, com conexão que falha ou com sensibilidade a movimento (vestibular). A pausa é exigência do WCAG 2.2.2.
- **Como conferir.** A régua (bloco 2) carrega cada página sem script e com movimento reduzido e acusa texto invisível e animação sem fim (`../qualidade/02-regua.md`).

## 5. A mesa primeiro, depois o celular; o premium nos dois

- **Regra** (DECIDIDO em 08.10.2026, pedido do usuário: "em todo projeto, a experiência premium do computador seja transmitida tão bem quanto nos celulares, mesmo de forma mais leve... deve ser desktop first focado 100%, e só depois focar 100% no celular, nunca os 2 juntos"):
  1. **Dois passes, nesta ordem, cada um com foco total:**
     - **o passe da mesa** (1440 × 900): a página inteira, desenhada antes na direção de arte (as telas-chave aprovadas no caderno, seção 7.1) e depois construída e acabada no computador, no nível dos premiados. A porta dele: as capturas a 1440 px, a dpr 2, ao lado das telas aprovadas, com a conferência de fidelidade e a da escala (`../03-da-identidade-ao-codigo.md`, seção 1, item 8; `05-tipografia.md`, seção 6.0), a régua sem falha na mesa e a avaliação anti-IA na mesa;
     - **o passe do celular** (390 × 844): só depois da porta da mesa, a página inteira de novo, agora no celular, com o mesmo foco. Ele começa pelas telas do celular desenhadas e aprovadas por imagens, antes do código do celular (`04-direcao-de-arte.md`, passo 6.1). A porta dele: as capturas a 390 px ao lado dessas telas, a régua inteira (as larguras de toque, o celular deitado, a carga no 4G) e a avaliação anti-IA no celular.
  2. **Nunca os dois juntos.** No passe da mesa, o celular não se julga; no passe do celular, a mesa só se mexe para corrigir defeito. Quem volta à mesa reabre a porta dela.
  3. **O premium chega inteiro ao celular, mais leve no gesto, nunca mais pobre.** "Mais leve" é o gesto que cabe no polegar, não menos bytes: o peso só entra em questão se a página travar (a barreira, abaixo; e a fluidez vem antes de qualquer efeito, seção 15). Cada momento premium da mesa tem a sua versão de toque, escrita no `identidade.md` no começo do passe do celular e construída nele (`09-movimento.md`, seção 11). O celular não é a mesa encolhida (`07-composicao.md`, seção 8): é a mesma marca, com o mesmo capricho, no gesto e no peso do toque.
  4. **No CSS, nada muda:** o Tailwind e a base escrevem sem prefixo o que vale no celular e com `lg:` e `xl:` o que é da mesa. No passe da mesa, o que é da mesa vai com o prefixo; o valor sem prefixo fica para o passe do celular afinar. A ordem é do trabalho, não da folha de estilo.
  5. **Os orçamentos** (`15-desempenho.md`, seção 2):

     | Medida | Limite | Tipo |
     |---|---|---|
     | Script inicial, fontes e página na carga | **Sem teto nos sites de marca** desde 08.10.2026, à noite: a régua mede e relata (no site do Atlas, 180 KB, 90 KB e 1,5 MB) | Medida; no Atlas, teto |
     | CLS (deslocamento de leiaute) | 0,05 | Teto: a régua reprova |
     | **A barreira do travamento**, no aparelho médio (CPU 4×, 4G lento) | Nenhuma tarefa acima de 1 s, na carga ou ao rolar; até 3 s de bloqueio somado; até 10% de quadros lentos na rolagem; a primeira tela em até 10 s | Barreira: a régua reprova |
     | **O ritmo dos quadros** (desde 28.10.2026), no celular médio (CPU 4×) e na mesa | 60 quadros por segundo na rolagem, no menu, na navegação e na figura: ≥ 95% dos quadros em dia e o pior intervalo até 50 ms; o aparelho de entrada (CPU 6×) avisa, e a navegação com a CPU a 2× ou mais também, desde 27.11.2026 (`15-desempenho.md`, seção 2.4) | Porta: a régua dos quadros reprova, lida em duas sessões |
     | LCP, TBT e INP | Nos sites de marca, sem meta (só medidos); no Atlas, 2,5 s, 300 ms e 200 ms (**o TBT do Atlas não cumpre hoje**: 716 ms de mediana com a CPU 20×) | Nos sites de marca, medida; no Atlas, meta que avisa |

     **Nos sites de marca, o tamanho não importa; importa o design** (decisão de Gabriel Ribeiro Ota Yida (CEO), transmitida pelo usuário em 08.10.2026, à noite: "o tamanho do site não importa, e sim só seu design. Apenas em casos extremos, onde ele ultrapassa uma barreira muito grande e fica travado até mesmo para dispositivos médios"). Nem os bytes nem o tempo de carga reprovam: só a barreira do travamento, quando a página trava até num aparelho médio, e, desde 28.10.2026, o ritmo dos quadros (pedido do usuário: 60 quadros por segundo no site do Atlas e nos sites da esteira; `15-desempenho.md`, seção 2.4). Ela é alta de propósito (cinco a dez vezes o pior site do Atlas na calibração) e não reprova por sorte (`15-desempenho.md`, seção 2). No site do Atlas, os tetos de bytes e a regressão relativa continuam (`15-desempenho.md`, seção 4.4).

     **O peso não corta o design** (08.10.2026, pedido do usuário; os tetos dos sites de marca saíram na mesma noite: "retire limites de tamanho"). O que corta é a experiência: o que pula, o que trava, o que não funciona sem script ou com movimento reduzido (`15-desempenho.md`, seção 1).
- **No site do Atlas,** vale a ordem do `CLAUDE.md` do repositório do Atlas (celular primeiro), que esta regra não muda.
- **Objetivo.** O design premium nasce inteiro onde cabe inteiro, na tela grande, e o celular recebe uma tradução pensada, nem encolhimento nem sobra. Trabalhar os dois ao mesmo tempo divide a atenção: a mesa sai contida para caber no celular, e o celular sai como resto da mesa. O cliente do comércio local continua abrindo o site num Android intermediário, no 4G, na rua: por isso o passe do celular tem o mesmo peso do da mesa, e a experiência nele se mede (a carga no 4G, o aparelho real).
- **Como conferir.** O "Estado" do `CLAUDE.md` do projeto diz em que passe a construção está, e o relatório de QA traz as duas portas, com as capturas de cada uma. A régua mede os bytes, os erros, o CLS e a barreira do travamento no aparelho médio em toda página, e a régua dos quadros, o ritmo dos gestos; o Lighthouse diagnostica a causa quando a barreira reprova (`../qualidade/08-desempenho.md`); o aparelho real fecha a porta da publicação (`../qualidade/08-desempenho.md`, seção 8).

## 6. Acessível por lei

- **Regra.** WCAG 2.2 nível AA em todo site:
  - contraste medido de 4,5:1 (3:1 no texto grande);
  - foco visível em todo controle;
  - teclado completo, sem armadilha;
  - alvo de toque de 44 px;
  - um `h1` que descreve a página;
  - nomes acessíveis e rótulos (`16-acessibilidade.md`).
- **Objetivo.** É obrigação legal (Lei 13.146/2015, art. 63). É também a maior vantagem técnica possível: entre 24 sites do dia do Awwwards amostrados, a acessibilidade foi a nota técnica mais baixa em 18.
- **Como conferir.** A régua (blocos 1, 3 e 4), o axe nos testes de ponta a ponta e o roteiro com leitor de tela (`../qualidade/06-acessibilidade.md`).

## 7. Identidade própria, sem cara de gerado

- **Regra.**
  - **A origem da identidade.** Cada site tem identidade própria, tirada do ofício e da marca do cliente: o material, o vocabulário, o público. A paleta do Atlas nunca vai para o site de cliente.
  - **Uma só ideia ousada, levada a toda a página** (revisto em 09.10.2026; antes, "um elemento memorável por site; o resto, quieto e disciplinado"). A ideia é o mundo da marca (`19-o-padrao-atlas.md`, seção 3), e ela pode ter muitos efeitos, desde que todos saiam da mesma matéria e da mesma luz, como o bronze do Atlas e o latão da barbearia: um sistema, e não efeitos espalhados (M2). Em cada cena, um ponto focal (`07-composicao.md`, seção 4). O freio de antes, lido como "uma peça boa na capa e o resto quieto", deixou os sites de 09.10.2026 chapados (`19-o-padrao-atlas.md`, seção 2).
  - **Avaliação anti-IA.** O site passa por ela antes do rascunho e antes da publicação (`11-anti-ia.md`).
- **Objetivo.** Sites ficaram mais parecidos desde ~2007, sobretudo no leiaute (Goree et al., CHI 2021) [V]. Modelos de linguagem agravam: produzem a resposta mais típica, a "convergência distributiva" que a Anthropic descreve [V]. Um ativo distintivo só vale se for famoso **e** só da marca (Ehrenberg-Bass): um efeito de catálogo, que qualquer concorrente pode ter, não distingue ninguém.
- **Como conferir.** A tabela de achados da avaliação anti-IA, com nenhuma "marca de IA" de peso alto, a página chapada inclusive; a marca se troca pelo que a marca do cliente pede, e não só se tira (desde 08.11.2026: `11-anti-ia.md`). A ferramenta de unicidade compara o código de identidade com o dos outros sites do Atlas (`npm run unicidade`), e o teste de unicidade compara o site com os outros clientes do Atlas no mesmo nicho e, no Profissional e no Completo, também com três concorrentes locais (`04-direcao-de-arte.md`, passo 9).

## 7.1 A direção de arte visual é a etapa principal

- **Regra** (DECIDIDO em 08.11.2026, pedido do condutor Matheus Castro Oliveira de Luna Garcia: "o primordial para a criação de qualquer site é a necessidade de ser formulada uma direção de arte visual de acordo com o comércio e pontos de vista do cliente, o objetivo da marca, sua composição e derivados. Essa deve ser a parte mais crítica das análises e com maior esforço dentro da produção dos sites, pois quero sites que sejam atrativos não apenas ao cliente, mas também para aqueles que possuem as dores de não ter um site especializado"):
  1. **Nada se programa sem a direção de arte visual aprovada.** Ela parte do negócio e do ponto de vista do cliente, do objetivo da marca, do público e das dores dele e das referências premiadas, e chega a telas desenhadas (`04-direcao-de-arte.md`, seção 3). Nenhuma linha de código do site, nenhum componente e nenhuma página antes da aprovação do caderno.
  2. **É a etapa de maior esforço de todo plano,** do Essencial ao Completo: o maior bloco de horas de sócio, com dois tempos no calendário do cliente: a direção curta antes do código do MVP e a completa antes da primeira checagem (`03-planos.md`, seção 10; `01-processo.md`, seção 3). O plano muda a extensão da direção (quantas rotas e quantas telas-chave), nunca a existência nem a profundidade dela.
  3. **Ela se aprova por imagens, e não por texto:** o caderno em PDF e as imagens das telas-chave da mesa, em PNG a dpr 2, com o sistema (a grade, a escala tipográfica, a cor, a imagem, o movimento e as peças-assinatura). As telas do celular se aprovam do mesmo jeito, no começo do passe do celular (seção 5).
  4. **O código segue as telas aprovadas,** com o mesmo arquivo de tokens. O que se afastar delas volta ao condutor antes de ficar, salvo a melhoria emergente, provada às cegas e confirmada na porta da mesa (desde 10.11.2026, P7; `../01-roteiro-da-sessao.md`, etapa 6, N6, item 6; `../03-da-identidade-ao-codigo.md`, seção 1, item 8).
  5. **O site atrai as duas audiências:** quem procura o serviço do cliente, e quem, vendo o site, sente a falta de um site especializado para o próprio negócio. Antes do código, a direção mede se o público reconhece o que é, para quem é e o que fazer (`04-direcao-de-arte.md`, passo 6.3).
  6. **A esteira não limita a criação.** O que negar ou enfraquecer a direção de arte sai, e o que sai é substituído por algo que a eleve: não basta retirar (pedido do condutor, 08.11.2026). As referências premiadas e o repertório de inspiração são fonte da direção, e o júri do Awwwards é a régua das avaliações (`12-inspiracao-e-referencias.md`; `22-repertorio.md`). Ficam a lei, a norma do conselho, as licenças, o direito de imagem, a acessibilidade exigida em lei e a privacidade (princípios 1 a 4 e 6).
- **Objetivo.** O site de Andreia Meireles saiu "liso, enxuto, sem atrativo" porque não houve direção de arte visual antes do código: o leiaute nasceu de esboços em texto e do esqueleto da base (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`, fator 4). Os estúdios premiados começam pelo objetivo, pelo conceito e pelo quadro de referências, e validam o desenho e o movimento antes de executar (`../estudos/2026-11-08-direcao-de-arte-e-tipografia.md`, seção 2).
- **Como conferir.** O `identidade.md` traz a aprovação do caderno, com a data, o nome e o caminho do PDF; sem ela, o `/construir` não começa. O "Estado" do `CLAUDE.md` do projeto diz em que fase da direção o site está.

## 8. Cada fato uma vez, na voz do site

- **Regra.**
  - **A voz** (REVISTO em 08.11.2026, pelo condutor; antes, o registro impessoal em todo site). No site do Atlas, o registro impessoal e moderadamente formal da casa. No site de cliente, a voz do cliente, tirada do briefing, das publicações e das frases dele e fixada na folha de voz da direção de arte, dentro da norma do conselho, sem superlativo sem prova e em linguagem clara para o público dele (`10-texto-e-conteudo.md`, seção 1). Em qualquer voz, o calor vem da especificidade.
  - **Repetição.** Cada fato aparece uma vez (a repetição só se admite na chamada para a ação).
  - **Frases.** Mediana de até 14 palavras por período; nenhum período acima de 28.
  - **Vocabulário vedado.** Preço baixo ("barato", "imbatível"), superlativo sem prova, palavras-moldura ("eleve", "transforme") e aforismos em dois tempos ("Não é X. É Y.") (`10-texto-e-conteudo.md`).
- **Objetivo.**
  - **Repetição pesa.** O mesmo fato em três blocos (a barbearia de setembro dizia os trinta anos três vezes) ocupa espaço e soa a enchimento.
  - **Moldura denuncia.** O texto de moldura é uma das marcas mais fortes de texto gerado.
  - **Argumento da ata.** A ata v3.0 (IV.1) fixa a ordem do argumento: padrão de execução, eficiência, preço declarado — nunca preço baixo.
- **Como conferir.** A régua (bloco 10) mede os períodos e o vocabulário; a leitura humana confere a repetição de fatos e, no site de cliente, a voz contra a folha aprovada.

## 9. O plano define o escopo; a qualidade é a mesma

- **Regra.** O plano contratado decide a quantidade de trabalho sob medida: o número de páginas, a extensão da direção de arte (quantas rotas e quantas telas-chave), o número de cenas coreografadas, a peça-assinatura, as funcionalidades e a fotografia (`03-planos.md`). **Ele nunca decide a qualidade, a técnica nem a existência da direção de arte:** a direção própria (seção 7.1), a régua, a acessibilidade, o desempenho, a conformidade e a anti-IA são de todo plano (REVISTO em 08.11.2026, pelo condutor; antes, o plano decidia "a profundidade da direção de arte e a camada de movimento").
- **O design premium é de todo plano** (08.10.2026, pedido do usuário: "os sites devem haver o design premium, independente do plano"). O Essencial sai com o mesmo nível de acabamento do Completo, o dos premiados (Awwwards, CSS Design Awards), no computador e no celular:
  - a tipografia escolhida e afinada;
  - a composição com ritmo;
  - a cor e a forma da marca;
  - a fotografia tratada;
  - o detalhe e os estados;
  - o movimento da direção, executado no mesmo padrão, em qualquer técnica da lista aprovada.

  O plano muda o tamanho e o que o site faz, nunca o capricho. Nos sites de marca, não há teto de peso (`15-desempenho.md`, seção 2.1).

  **As sete camadas do acabamento** (o estudo completo, com o diagnóstico de 09.10.2026 e o método de construção, está em `19-o-padrao-atlas.md`) (DECIDIDO, pedido do usuário em 08.10.2026, à noite, depois de ver o site de exemplo de odontologia: "não está nem um pouco perto de um site premium, como o Atlas ou o da barbearia... retire limites de tamanho, e preze por um site muito bem trabalhado e referência, mantendo a identidade. Isso até mesmo para outras categorias, mas respeitando a hierarquia. Senti falta de efeitos e derivados"). Todo site de marca, em todo plano e em todo nicho, **decide** as sete camadas, cada uma na medida do plano (`03-planos.md`) e na identidade da marca (REVISTO em 10.11.2026, pelo condutor; antes, "tem as sete camadas"). A camada se cumpre **presente** ou **recusada por escrito** na tabela "O acabamento" do `identidade.md`: a recusa diz a camada, a cena, o que a substitui (a escala, o espaço, a foto) e a medida que sobe (a razão do título, a área da peça dominante, a complexidade que desce), e passa pela prova de `11-anti-ia.md`, passo 6 (a mesma da troca e do acréscimo). A camada 7, o detalhe e os estados, não se recusa: é acessibilidade.

  **O desempate entre a camada e a complexidade.** Quando a camada exigida leva a complexidade da primeira tela acima do limite calibrado (`../qualidade/11-design-e-anti-ia.md`, seção 12, item 3), vence o limite: sempre nos nichos de saúde e no público acima de 45 anos; nos outros, quando a imersão (`04-direcao-de-arte.md`, passo 1) registrar o público que o pede. A camada vai para a cena seguinte, ou é recusada por escrito.

  As sete camadas:
  1. **O momento de exibição na capa:** o título em escala de cartaz, comprometido. A razão entre o título e o corpo, na mesa, é de 5 ou mais (a exibição plena) ou de 4 ou mais (a exibição serena, dos nichos de saúde e de escuta: peso leve, entrelinha aberta, poucas palavras, muito ar) (`05-tipografia.md`, seção 6.3).
  2. **A superfície do mundo da marca:** o material da identidade (o latão, o couro, a cerâmica, o papel, o concreto, o vidro), em textura, grão, relevo ou reflexo, ou o campo que o comportamento do ofício ou o dado do negócio desenham (`19-o-padrao-atlas.md`, seções 3 e 3.1). O fundo liso com borda fina, sozinho, em todas as seções, é a página chapada (`11-anti-ia.md`, seção 5.10).
  3. **A luz e a profundidade:** a luz da marca (o halo, o reflexo, o brilho do material, a sombra longa) e planos que se sobrepõem.
  4. **A imagem forte em cada página de decisão:** a fotografia, na resolução que a moldura pede (o dobro dos pixels da área, numa tela Retina: `08-imagem-e-fotografia.md`); onde ela não é possível (o exemplo fictício de saúde), a imagem construída: o objeto do ofício em 3D ou em CSS 3D com a matéria da marca, o estudo de material, a tipografia como imagem, o repertório licenciado que não se passa pelo cliente. O diagrama de traço é função, nunca a única imagem da capa.
  5. **Os efeitos da identidade:** os efeitos que saem do mundo da marca (a matéria, o comportamento do ofício, o dado do negócio ou a ideia do conceito: `19-o-padrao-atlas.md`, seção 3), feitos para ela, e não tirados de um catálogo (`09-movimento.md`, seção 12). As referências são as do quadro do projeto (`12-inspiracao-e-referencias.md`, seção 6.1); o site do Atlas e o da barbearia mostram como o kit as constrói em código.
  6. **O movimento orquestrado da direção:** a capa entra como um momento composto, e não como um esmaecimento, e as cenas coreografadas seguem o roteiro de movimento aprovado (`09-movimento.md`).
  7. **O detalhe:** os estados, a seleção, o cursor, o sublinhado, os numerais, as marcações, o rodapé com a assinatura da marca.

  **O teste da vitrine (a porta do acabamento).** Na porta de cada passe (seção 5), a capa e uma página interna, a 1440 px e depois a 390 px, ficam lado a lado com as telas-chave aprovadas, com as referências-alvo do quadro do projeto (de três a cinco premiadas, com as notas do júri; `12-inspiracao-e-referencias.md`, seção 6.1) e só com elas, tiradas do repertório, o Awwwards primeiro: o site do Atlas e os sites de exemplo não entram na comparação (REVISTO em 25.11.2026, pelo condutor). O piso é o do júri, a média 6,5 do painel de direção de arte, a da Menção Honrosa do Awwwards (`../qualidade/11-design-e-anti-ia.md`, seção 11.2). O site abaixo do piso não passa, por mais correto que esteja; o veredito diz a distância até as referências-alvo, nota a nota, pelos critérios do júri do Awwwards (`../qualidade/11-design-e-anti-ia.md`). Quem julga é o sócio de desenvolvimento, e o veredito vai ao relatório de QA.

  **O efeito é da marca, nunca do catálogo.** Os acordos anti-IA valem por inteiro em todo plano: a avaliação anti-IA, sem marca de peso alto no ponto de decisão (`11-anti-ia.md`); as Diretrizes de Design Premium (seção 14); o gesto da marca no ponto de decisão, nunca em série (`09-movimento.md`, seção 6). O que separa o efeito premium do efeito de IA é a origem, o motivo e o lugar, não a quantidade: o halo de bronze do Atlas e o latão em relevo da barbearia saem da matéria da marca e respondem à mão; o brilho igual em todo botão sai do catálogo. Dentro do site, nenhum efeito se aplica em série: cada um fica onde é o momento (DECIDIDO em 14.10.2026, `20-repeticao-dentro-do-site.md`). **A ausência de acabamento também reprova:** o site chapado (o título pequeno, o fundo liso, o diagrama de traço, nada que responda) é a outra cara do modelo pronto (`11-anti-ia.md`, seção 5.10).

  **A hierarquia continua, e se vê** (pedido do usuário no mesmo dia: "mesmo que todos tenham gosto de premium, ainda se deve haver diferenças entre hierarquias"). O premium é o piso dos três, e cada degrau acima acrescenta **quantidade de trabalho sob medida**, sem que o de baixo pareça inacabado (REVISTO em 08.11.2026, pelo condutor: o plano decide a quantidade, nunca a técnica):
  - **a extensão da direção de arte:** a direção própria em todo plano, pelas fases de `04-direcao-de-arte.md`, seção 3; duas rotas e três telas-chave (Essencial); três rotas e cinco telas-chave (Profissional); três rotas, sete telas-chave e a peça-assinatura do ofício prototipada (Completo);
  - **as cenas coreografadas:** até duas cenas com movimento sob medida na página inicial (Essencial), até quatro (Profissional), sem limite (Completo), com qualquer técnica da lista aprovada (`09-movimento.md`); o número é ponto de partida comercial, a confirmar pelos sócios;
  - **o que o site faz:** ser encontrado e chamado; ser escolhido (formulário, galeria, uma funcionalidade do ofício); trabalhar pelo negócio (duas funcionalidades, as páginas de busca);
  - **o tamanho e a fotografia:** até três páginas com as fotos do cliente; até seis com a sessão guiada; sem limite, com a sessão ampliada e o vídeo.

  > **DEPENDE DOS SÓCIOS.** A ata v3.0, IV.2.1, descreve a linha "Movimento" de cada plano: "Revelação e transições" (Essencial), "Galeria, vidro e navegação viva" (Profissional) e "Camada completa" (Completo). A regra nova faz o plano decidir a quantidade de cenas coreografadas, e não a técnica. Até a revisão da ata pelos sócios, vale o texto da ata nos contratos em curso.

  O Essencial premium é um site pequeno, rico e impecável, com as sete camadas do acabamento; o Completo premium é um site grande, com mais cenas, a peça-assinatura sob medida e as funcionalidades que o distinguem. **O gesto e a técnica não têm plano:** a diferença que o cliente compra ao subir está na quantidade de páginas, de telas desenhadas, de cenas e de funcionalidades, e na peça sob medida. A funcionalidade de um plano acima continua fora do plano de baixo.
- **Objetivo.** O Essencial é um site pequeno e acabado, não um site grande pela metade. A hierarquia por técnica (o 3D só no Completo, a rolagem ligada só no Completo, o gesto de cima que não desce) tirava do Essencial e do Profissional as ferramentas dos premiados; a hierarquia por quantidade mantém visível o que o cliente compra ao subir (`../estudos/2026-11-08-limitadores-e-conducao.md`, M-04).
- **Como conferir.** O teste da vitrine, na porta de cada passe, e as sete camadas no `identidade.md` ("O acabamento"). A conferência do escopo, no aceite (`../qualidade/14-ciclo-de-qa.md`), compara o site com a seção do plano em `03-planos.md`.

## 10. Medido, não estimado

- **Regra.** Toda afirmação de qualidade vem de uma medição: régua, Lighthouse, leitor de tela, captura. A medição é feita contra o build de produção (`npm run build && npm start`), nunca contra o servidor de desenvolvimento.
- **Regra de calibração.** Porta que acusa o que não é defeito volta a ser aviso até ser corrigida. **Antes de acusar defeito, verifica-se o instrumento.** Em setembro, uma sonda acusou 207 componentes invisíveis porque rolava a página mais rápido que um polegar; em outubro, a régua nova precisou de onze ajustes de calibração antes de valer (`../qualidade/02-regua.md`, seção 6).
- **Objetivo.** Porta que dispara à toa ensina a ignorar portas, e "está bom" sem medida é opinião.
- **Como conferir.** O relatório de QA cita a medida, a ferramenta e a data (`../qualidade/modelos/relatorio-de-qa.md`).

## 11. Simples e compreensível

- **Regra.**
  - **Código.** Server Components por padrão, script só onde há estado, nenhuma abstração antes de três usos, nenhuma dependência fora da lista aprovada sem pedido explícito (`13-tecnologia-e-estrutura.md`, seção 10.0). A dependência da lista entra quando a direção ou a funcionalidade a pede, com o motivo, a licença e o custo no `decisoes.md` (liberado pelo condutor em 08.11.2026).
  - **Comentários.** Explicam o porquê, não o histórico: o histórico vai no registro de decisões e nos commits.
- **Objetivo.** O site é mantido por anos, por pessoas e agentes diferentes, e cada dependência é superfície de ataque e de quebra. Em dezembro de 2025, uma falha de nota 10 no React exigiu atualização imediata em todo site com servidor.
- **Como conferir.** A revisão de código e as regras de lint da casa (`../qualidade/03-estatica.md`).

## 12. Toda decisão registrada, com a razão

- **Regra.** Cada escolha que não é óbvia vai para o `decisoes.md` do cliente, com data, razão e o que ela revoga; cada defeito que reaparece vira regra nesta esteira:
  - a fonte escolhida e a licença;
  - a leitura da norma;
  - a exceção a uma regra;
  - o pedido do cliente fora do escopo.
- **Objetivo.** Regra sem motivo escrito é revogada por conveniência em seis meses. O registro é o que permite a outro sócio, ou a outra sessão do Claude Code, continuar o trabalho sem refazer o caminho.
- **Como conferir.** O `decisoes.md` existe, está datado e cita a fonte de cada decisão.

## 13. O repositório não muda sem pedido

- **Regra.** Dependência fora da lista aprovada só com pedido explícito. Commit, push e publicação de cada implementação no endereço do site seguem a autorização permanente da `18-publicacao-e-manutencao.md`, seção 6.4 (escrita no `CLAUDE.md` do site); a virada do domínio, o espelho privado, a volta atrás com `--force-with-lease` e serviços de terceiros seguem a pedido explícito. A dependência da lista aprovada (`13-tecnologia-e-estrutura.md`, seção 10.0) e o programa da lista de instalação (`../claude/ferramental.md`, seção 1.1) entram sem novo pedido, com o comando mostrado antes e registrado no `decisoes.md` e no "Estado" (liberados pelo condutor em 08.11.2026); o que pede conta, compra ou senha, o usuário instala. Documentos da sociedade (atas, contratos) só se leem, salvo pedido.
- **Objetivo.** O repositório é compartilhado entre os sócios e publica sozinho na Hostinger. Uma mudança enviada fora da regra da seção 6.4 vai ao ar sem ninguém ter visto. A lista aprovada é o pedido feito de uma vez: o que está nela já foi lido (a licença, a manutenção, o custo), e o registro diz quando e por que entrou.
- **Como conferir.** O `CLAUDE.md` do repositório repete esta regra (`modelos/claude-do-projeto.md`).

---

## 14. As Diretrizes de Design Premium valem em toda interface

- **Regra.** Quatro regras do usuário valem para toda interface do Atlas, de qualquer plano e de qualquer nicho (ata v3.0, V.1, acréscimo de 03.10.2026, ratificado em 08.10.2026; texto integral em `modelos/claude-do-projeto.md`):
  1. **Uma fonte sans-serif limpa,** numa escala rigorosa, sem misturar fontes sem propósito. No site do Atlas, San Francisco e Inter; nos sites de marca, a fonte da identidade, em duas famílias com papéis distintos por padrão, e a terceira só com papel e motivo, quando as telas-chave aprovadas a mostram (`05-tipografia.md`, seções 2.1, 2.2 e 6.0). A escala rigorosa é a escala fixa do caráter (`05-tipografia.md`, seção 6.0).
  2. **Espaço em tokens,** em múltiplos de 4 px: a escala do Tailwind e os espaços fluidos (`clamp`) da direção declarados como tokens no `@theme`, nunca escritos à mão em cada componente nem em colchete (`07-composicao.md`, seção 3).
  3. **No site do Atlas, fundos limpos e bordas sutis, sem degradê decorativo novo nem sombra pesada; nos sites de marca, a superfície da direção de arte** (o degradê, a textura, a sombra e a luz que saem da matéria da marca, com a direção da luz e o token com nome de função). O slate do texto da regra não entra: a paleta é a da marca (`06-cor-forma-e-superficie.md`, seções 7 a 9).
  4. **Estados em todo controle:** hover, foco visível, desabilitado e esqueleto no que carrega tarde (`16-acessibilidade.md`, seções 3.3, 3.4 e 3.11).

  > **DEPENDE DOS SÓCIOS.** A ata v3.0, V.1, regra 2, diz: "Espaçamento Controlado: Utilize estritamente a escala do Tailwind (p-4, p-6, p-8). Evite paddings exagerados ou desalinhados." A regra nova lê os espaços fluidos da direção, declarados como tokens no `@theme`, como parte da escala, e o respiro que a direção desenha como espaço controlado. Até a revisão da ata pelos sócios, vale o texto da ata nos contratos em curso.
- **Objetivo.** Evitar a interface genérica (o "UI slop"). O Atlas vende um padrão de execução (ata v3.0, IV.1), e fonte por omissão, espaço sem ritmo e controle sem estado são marcas de página gerada (`11-anti-ia.md`, marcas T4 e D2; `07-composicao.md`, seção 3). As regras 2 e 4 valem por inteiro nos sites de cliente e de exemplo; nas regras 1 e 3, vale a identidade da marca, como a própria ata diz: "fonte, paleta, degradês, texturas e sombras seguem a identidade de cada marca" (REVISTO em 08.11.2026, pelo condutor: o kit era mais estrito que a ata na regra 3).
- **Como conferir.** A lista de revisão de 22 itens (`../qualidade/11-design-e-anti-ia.md`, seção 5) e, ao aplicar as regras a um site que já existe, a auditoria regra a regra (`../qualidade/11-design-e-anti-ia.md`, seção 10).

---

## 15. A fluidez em primeiro

- **Regra** (DECIDIDO em 26.11.2026, pelo condutor, Matheus Castro Oliveira de Luna Garcia; decisões 44, 45 e 46 do site do Atlas): "o atlas tem prioridade em criar de forma a tornar fluido todas as suas aplicações, em primeiro lugar".
  1. **A fluidez vem antes de qualquer efeito,** em todo site, de qualquer plano e de qualquer nicho. Quando um efeito e a fluidez não cabem juntos, o efeito cede. Se ceder significar perder algo visível, a escolha vai ao condutor no PDF de decisões (`12-inspiracao-e-referencias.md`, seção 6.4).
  2. **Nenhum efeito pode travar o aparelho** de quem visita. O "custo de processamento não é limite" (o condutor, 23.11.2026, sobre o vidro líquido do site do Atlas) vale só enquanto nada trava. O custo é livre dentro da barreira do travamento e do ritmo dos quadros (seção 5, item 5), medidos também na tela grande, e não só na mesa de 1440 × 900.
  3. **A qualidade se adapta ao aparelho e aos quadros,** em três níveis: o cheio, o médio e o baixo, como a parte BA do site do Atlas os construiu e o condutor os aprovou (decisão 46). O nível cheio é o desenho aprovado. Os outros tiram primeiro o que custa muito e pouco se vê. A técnica, o perfil de medida e o caso real estão em `09-movimento.md`, seção 15.15.
- **Objetivo.** Premium que engasga parece quebrado. O efeito só vale enquanto a página corre. O caso que ensinou a regra: o site do Atlas aprovava a régua dos quadros no perfil `mesa` (1440 × 900 a DPR 1) e travava na janela de cerca de 1.900 px do Mac mini M2 de 8 GB do condutor. As causas medidas foram uma montagem de 416 a 829 ms numa tarefa só e os canvas a DPR 2 na janela inteira (cerca de 8,3 milhões de pixels cada); o perfil da régua não via esse custo (`09-movimento.md`, seção 15.15).
- **Como conferir.** A barreira do travamento e a régua dos quadros (seção 5, item 5; `15-desempenho.md`, seção 2.4), com o perfil obrigatório e a prova forçada da seção 15.15 de `09-movimento.md`. O relatório de QA diz em que nível cada medida foi feita.
