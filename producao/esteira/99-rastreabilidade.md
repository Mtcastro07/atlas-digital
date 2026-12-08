---
tipo: registro
estado: vigente
atualizado: 2026-11-26
descricao: "Mostrar de onde vem o que esta esteira e a pasta de qualidade sabem, e onde cada estudo, medição, lição e decisão de 30.08 a 08.10.2026 entrou."
---

# 99 · Rastreabilidade

> **Para que serve.**
> - Mostrar de onde vem o que esta esteira e a pasta de qualidade sabem, e onde cada estudo, medição, lição e decisão de 30.08 a 08.10.2026 entrou.
> - Dizer como ficaram as contradições entre as fontes.
> - Listar o que ficou fora do kit de propósito e o que segue pendente no repositório do Atlas.
> - Registrar como a entrega foi verificada.
>
> **Quando ler.** Antes de mudar uma regra (de onde ela veio e o que ela já corrigiu); ao revisar a esteira (o que já se aprendeu não se perde); ao auditar a entrega.
>
> **A matriz item a item** (os 673 itens do inventário, cada um com o estado e o lugar) fica no repositório do Atlas: `documentacao/atlas--rastreabilidade-esteira--2026-10-08.md`. Num repositório de cliente, este documento serve de mapa; a matriz não é necessária.
>
> **Estado.** Registro de 08.10.2026, fechado com a verificação da seção 6. Acréscimo de 16.10.2026, a busca e as IAs em todo site: seção 8.

---

## 1. As fontes

| Fonte | Período | O que trouxe | Onde se lê (no repositório do Atlas) |
|---|---|---|---|
| As onze análises de nicho e o índice da pesquisa | Agosto e setembro de 2026 | 46 sites de referência medidos; as convenções e os defeitos de cada ramo | `nichos/analises/` |
| A ESTEIRA v2.1 | 12 e 30.09.2026 | As lições dos doze demos estáticos (porta genérica, tokens que parecem um só, revisão de sentido, teste do desconhecido) | `documentacao/atlas--esteira-norma-producao.md` (registro) |
| A ata v3.0 e os contextos de 30.09 | 30.09 a 08.10.2026 | Sociedade, preço, planos, pilha, argumento comercial, travas | `juridico/atlas--ata-de-decisoes--2026-09-30.md`; `contextos/` |
| O site do Atlas e os três sites de exemplo em Next.js | 30.09 a 08.10.2026 | As implementações de referência e o registro de cada defeito e correção | `web/`; `web/CLAUDE.md` |
| A sessão de desenvolvimento de 03 a 08.10.2026 | 03 a 08.10.2026 | As diretrizes de design, o 3D, o Spell UI, a revisão de código, a régua, a análise do Awwwards, o método anti-IA, os planos, os nichos, a Agenda, o `shadcn create`, a esteira de QA, o padrão de design | Os documentos de 07 e 08.10 em `documentacao/` (registro) |
| O texto primário das leis e das normas dos conselhos | 07 e 08.10.2026 | O que a lei e cada conselho exigem e vedam, lido na fonte | `17-conformidade-e-normas.md`; `nichos/<nicho>.md`, seção 3 |
| O formulário de briefing v1.0 e o contexto comercial | Agosto e setembro de 2026 | Os campos do briefing, o argumento, a Condição de Fundação, as regras sem vigência | `comercial/atlas--formulario-briefing.html`; `contextos/atlas--contexto-04-comercial.md` |

**Os cinco documentos de 07 e 08.10.2026 em `documentacao/`**, hoje só registro, e onde cada um foi consolidado:
- `documentacao/atlas--avaliacao-anti-ia.md`: o método, as marcas e os pesos em `11-anti-ia.md`; a avaliação como porta e a linha de base em `../qualidade/11-design-e-anti-ia.md`.
- `documentacao/atlas--planos.md`: a escada, os eixos, os módulos e o esforço em `03-planos.md`; o plano de cada nicho em `nichos/README.md`; a Agenda, o formulário e o relatório de acessos em `14-funcionalidades/`.
- `documentacao/atlas--tecnologia.md`: a pilha, a regra de tecnologia nova e a base de produção em `13-tecnologia-e-estrutura.md` (seções 1, 9 e 8); a tipografia por site em `05-tipografia.md`; a hospedagem em `18-publicacao-e-manutencao.md`.
- `documentacao/atlas--garantia-de-qualidade.md`: a pasta `../qualidade/` (a metodologia em `01`, a régua em `02`, as camadas em `03` a `11`, a integração contínua em `13` e o ciclo em `14`).
- `documentacao/atlas--padrao-de-design.md`: composição, tipografia, cor, imagem e movimento em `05` a `09`; detalhe e conversão em `14-funcionalidades/01-base-de-todo-site.md` e `10-texto-e-conteudo.md`; a direção de arte por nicho em `nichos/`; a lista de revisão de 22 itens em `../qualidade/11-design-e-anti-ia.md`, seção 5.

---

## 2. Onde cada estudo entrou

| Estudo | O essencial | Onde está |
|---|---|---|
| **Análise "nível Awwwards"** (07.10) | Pesos do júri (design 40, usabilidade 30, criatividade 20, conteúdo 10); menção honrosa a partir de 6,5; prêmio de desenvolvimento acima de 7; sites do dia de 7,39 a 7,56; a acessibilidade, a nota técnica mais baixa em 18 de 24; os premiados não cabem no orçamento do Atlas | `12-inspiracao-e-referencias.md`, seções 3 e 4; `00-principios.md`, princípio 6 |
| **O método anti-IA** (07.10) | Briefing visual, capturas a 390 e 1440 px, varredura por categoria, teste do prompt parecido, de unicidade e do desconhecido, tabela de achados por peso; as 59 regras do Impeccable; a linha de base | `11-anti-ia.md`; `../qualidade/11-design-e-anti-ia.md` |
| **A evidência sobre "cara de IA"** | Goree et al. (CHI 2021), Shin et al. (2026), CHI 2026, NN/g, Raptive; a contraevidência e os limites | `11-anti-ia.md`, seção 1; `00-principios.md`, princípios 1 e 7 |
| **O padrão de design** (08.10) | Composição, tipografia, cor, imagem, tokens de movimento, microinterações, conversão, direção de arte por nicho; a lista de revisão de 22 itens | `05` a `10`; `nichos/`; `../qualidade/11-design-e-anti-ia.md`, seção 5 |
| **As Diretrizes de Design Premium** (03.10) | As quatro regras, como se aplicam a site de cliente, e a lição da auditoria (os efeitos de identidade não são violação) | `modelos/claude-do-projeto.md`; `05`, `06` (seção 9), `07`, `16`; `../qualidade/11-design-e-anti-ia.md`, seção 10 |
| **O Spell UI** (03.10) | O gesto da marca, nunca enfeite; o catálogo adaptado; o que os originais traziam; como trazer um componente novo | `09-movimento.md`, seção 6; `13-tecnologia-e-estrutura.md`, seção 3.6 |
| **O 3D da barbearia** (01 a 03.10) | As cinco condições; os giros e o borrado, com causa e correção; pausado é parado | `09-movimento.md`, seção 7; `14-funcionalidades/08-peca-assinatura.md` |
| **A régua do Next.js** (07 e 08.10) | Os dez blocos, os limites, os onze ajustes de calibração, os resultados; o código | `../qualidade/02-regua.md`; `../qualidade/regua/` |
| **A esteira de testes** (07.10) | Camadas por risco, testes estáticos, de unidade, de ponta a ponta, visuais, de desempenho e de segurança; integração contínua com o ramo `producao`; ordem de adoção | `../qualidade/01`, `03` a `10`, `13`, `14` |
| **Os planos** (07.10) | A escada pela tarefa do site; os eixos; o esforço; o rascunho de cada plano; a ata IV.2.1 | `03-planos.md`; ata v3.0, IV.2.1 |
| **Os nichos** (setembro e 07–08.10) | A ordem recuperada de 29.08; o plano de cada nicho; as normas na fonte primária; a estrutura, as funcionalidades, a direção de arte e os campos do briefing de cada ramo | `nichos/README.md`; `nichos/<nicho>.md`; `17-conformidade-e-normas.md`, seção 7 |
| **A Agenda, o formulário e o relatório de acessos** (07.10) | A arquitetura no próprio servidor; as alternativas; a Hostinger por dentro | `14-funcionalidades/02`, `04` e `05`; `18-publicacao-e-manutencao.md` |
| **O `shadcn create` e a base de produção** (07.10) | A estrutura muda, não só a cor; o registro; a proposta de monorepo | `13-tecnologia-e-estrutura.md`, seção 8; `04-direcao-de-arte.md`, seção 4.2 |
| **A tecnologia** (07.10) | A pilha com versões; a regra de tecnologia nova; as dependências | `13-tecnologia-e-estrutura.md`, seções 1, 9 e 10 |
| **O desempenho** (30.09 a 08.10) | Os orçamentos (os bytes reprovam, o tempo avisa); o protocolo do Lighthouse; o estado medido | `15-desempenho.md`; `../qualidade/08-desempenho.md` |
| **A acessibilidade** | WCAG 2.2 AA; o roteiro do leitor de tela; o símbolo da LBI, art. 63, § 1º | `16-acessibilidade.md`; `../qualidade/06-acessibilidade.md`; `17`, seção 3.3 |
| **A conformidade** (30.08, 07.10 e 08.10) | O pacote; os papéis da LGPD; as leis lidas no texto primário; a porta de publicação; os modelos | `17-conformidade-e-normas.md`; `modelos/aviso-de-privacidade.md`, `modelos/declaracao-de-acessibilidade.md`, `modelos/autorizacao-de-imagem.md` |
| **A publicação na Hostinger** (03 e 07.10) | Web app Node ou estático; domínio; manutenção; atualização em ondas | `18-publicacao-e-manutencao.md` |
| **A revisão de código e de segurança** (03.10) | Simples antes de esperto; cabeçalhos; dependências; a âncora malformada | `13-tecnologia-e-estrutura.md`, seção 3; `../qualidade/09` e `12` |
| **Os defeitos e as lições** (30.09 a 08.10) | Cada defeito vira regra, com a origem | `../qualidade/12-ataque-a-falhas.md`, seção 4, e a regra no capítulo de cada assunto |
| **O briefing e o contexto comercial** | Os campos e o porquê; o argumento; a Condição de Fundação; as cinco travas; as regras sem vigência | `02-briefing.md`; `modelos/briefing.md`; `01-processo.md`; `03-planos.md`, seções 7 e 8 |
| **As lições da ESTEIRA v2.1** | A revisão de sentido; onde se produz; a porta genérica; os tokens que parecem um só | `01-processo.md`, etapas 1 e 7; `../qualidade/01-metodologia.md`, seção 3; `06-cor-forma-e-superficie.md`, seção 1 |
| **A busca e as respostas de IA** (16.10) | Os robôs de IA, cada um com a função e o que obedece; o `robots.txt` por tipo de site (o cliente libera tudo; o exemplo fecha os 11 de IA e deixa os buscadores lerem o `noindex`); o mapa com o canônico e a data verdadeira; o grafo `WebSite` + negócio; nenhuma marcação "para IA" (Google, 10.07.2026; Ahrefs, 05.2026); o texto que o robô lê; o `llms.txt` como aposta (o Google não o usa; sem correlação, SE Ranking, 15.10.2026); o IndexNow; o que depende do dono. **Em todo plano** (pedido do usuário de 16.10.2026) | `21-busca-e-ias.md`; `03-planos.md`, seções 1 (regra 5), 2 e 9; `14-funcionalidades/01-base-de-todo-site.md`, seções 10 a 13 e 19; `10-texto-e-conteudo.md`, seções 9 e 10; `13-tecnologia-e-estrutura.md`, seções 2, 5, 6, 9.3 e 11; `18-publicacao-e-manutencao.md`, seções 3.2, 5, 5.1, 7.2, 11 e 12; `../qualidade/14-ciclo-de-qa.md`, seções 5, 6 e 10; `../base/` (seção 8 abaixo) |
| **Os componentes de terceiros** (12 e 13.10) | Cinco frentes até a saturação, com cerca de 1.500 itens e a licença lida no arquivo de cada um. Trouxeram:<br>- os vereditos para site vendido;<br>- a fronteira entre o site do cliente e o kit;<br>- as armadilhas de origem (o shader do Shadertoy e do XorDev, o código do React Bits em repositório MIT, as imagens embutidas);<br>- o encaixe no kit;<br>- as plataformas revistas no texto da licença (Spline, Unicorn Studio, Rive, LottieFiles, Motion+, Theatre.js, `shaders`);<br>- o aviso da licença do Spell UI, que faltava em `../gestos/` | `../componentes/` (o catálogo e o inventário); `09-movimento.md`, seções 6.1, 6.4 e 12; `13-tecnologia-e-estrutura.md`, seções 1, 3.6 e 9.4; `19-o-padrao-atlas.md`, seção 8.3; `12-inspiracao-e-referencias.md`, seção 2; `../qualidade/09-seguranca-e-privacidade.md`, seção 7 |

---

## 3. As contradições entre as fontes, e como ficaram

O inventário de 08.10.2026 achou 45 contradições entre os documentos de origem, e a segunda rodada de leitura achou mais dez (46 a 55). Todas foram tratadas:
- **48 resolvidas:** um valor só no kit, com o motivo.
- **3 registradas como divergência:** ficam com a fonte e a decisão pendente.
- **4 fora do kit.**

| # | A contradição | Como ficou |
|---|---|---|
| 1 | Quantas portas da régua estavam mal calibradas | Quatro portas acusavam o que não era defeito; ao todo, onze ajustes de calibração (`../qualidade/02-regua.md`, seção 6) |
| 2 | O teto de fontes do Atlas (50, 60, 100–200 KB) | 90 KB no Atlas (60 KB até a volta das fontes de 28/08, mantidas em 08.10) e 200 KB nos sites de marca, com o motivo (`15-desempenho.md`, seção 2.1) |
| 3 | O teto de script (60 × 180 KB) | 180 KB, pelo piso de ~131 KB do Next 16 com React 19; nos sites de marca, 600 KB desde 08.10.2026, à noite (e sem teto algum, mais tarde na mesma noite: `00-principios.md`, seção 9), com 300 KB de fontes e 5 MB na carga (pedido do usuário: o design premium sem limite de peso) |
| 4 | A faixa do alvo de toque | 44 px de 320 a 1024 px na régua; a geometria nas catorze larguras |
| 5 | Quantos web apps cabem no plano da Hostinger | **Registrada:** "5" é de terceiros; A CONFIRMAR no painel |
| 6 | A ordem dos nichos, "perdida" ou "recuperada" | Recuperada da lista de 29.08, conferida com dados |
| 7 | O que a CFO-196/2019 veda | Ela permite o antes e depois com termo, só ao dentista que fez o tratamento; a nota do CFO de 16.01.2026 a lê como proibindo a divulgação por pessoa jurídica (resolvido em 08.10.2026: fora); o preço é vedado pelo Código de Ética, art. 44 |
| 8 | Onde estava a arquitetura da Agenda | Fora: o ponteiro da ata foi corrigido |
| 9 | De onde sai o relatório de acessos | O painel da Hostinger, em leituras semanais; a contagem própria não foi adotada na ratificação (`14-funcionalidades/04-relatorio-de-acessos.md`, seção 7) |
| 10 | O `<ViewTransition>` pede atualização? | Não: já está em uso na pilha 16.3.8 / 19.2.8 |
| 11 | "Todos os premiados usam fonte própria ou licenciada" | Corrigido: a Aventura usa fontes abertas (`nichos/README.md`) |
| 12 | O custo do Base UI (17 × 36 KB) | Escopos diferentes: o `Button` sozinho e os três controles |
| 13 | Defeitos invisíveis nas referências (5/39 × 7/46) | Sete de 46, o número do índice da pesquisa |
| 14 | O atraso do LCP pela primeira onda (0,25 × 0,26 s) | 0,26 s (de 2,07 para 2,33 s de mediana) |
| 15 | O "716 ms" para duas grandezas | Distinguidas: a linha principal do módulo da onda e a mediana do TBT do início são medidas diferentes |
| 16 | Sete números para o script do início | Vale a medida da régua, com o método explicado (`15-desempenho.md`, seção 3) |
| 17 | O peso do Inter (22 / 22,4 / 22,9 KB) | A unidade explica: 22,4 KB em base 1.024; 22,9 KB em base 1.000 |
| 18 | Quantos arquivos `"use client"` | A contagem de 07.10 |
| 19 | 23 ou 24 páginas | 23 páginas; 24 endereços com a 404 |
| 20 | O TBT de 03.10 | Cada medida com a data e o método |
| 21 | O limiar do texto grande em negrito (18,5 × 18,66 px) | 18,66 px (14 pt) |
| 22 | A inclinação do Tilt Card | O padrão do componente e os usos do Atlas, separados; num site novo, até 8° |
| 23 | As durações da troca de página e das entradas | **Registrada:** o Atlas passa dos tokens propostos; a decidir (`09-movimento.md`, seção 2) |
| 24 | O Spell UI no título × o método anti-IA | Nunca no título num site de cliente; no Atlas, na linha de base para decisão |
| 25 | Cantos arredondados × "kit de SaaS" | Raio por hierarquia, nunca um raio só |
| 26 | A regra 60-30-10 | Desde 08.11.2026, a proporção por papel, medida na página inteira por `conferir-cor` (`06-cor-forma-e-superficie.md`; `../qualidade/02-regua.md`, seção 14; estudo `../estudos/2026-11-08-cor-e-harmonia.md`); no Atlas, vale a ata |
| 27 | O hexadecimal do Navy Sombra | Fora: é do manual da marca |
| 28 | Onde está o código (organização × conta pessoal) | A conta pessoal `gabriel-yida`; não há organização |
| 29 | A régua como gancho | A régua roda à mão e na integração contínua; os ganchos são RATIFICADO |
| 30 | O formulário de briefing existe? | Existe (v1.0); a versão nova está em `02-briefing.md` |
| 31 | Quem tira as fotos | Por plano, como RATIFICADO; o adiamento do protocolo vale até a ratificação (`08-imagem-e-fotografia.md`) |
| 32 | A Página adicional no montador | Fora: é do site do Atlas (pendência, seção 5) |
| 33 | A linha de privacidade dos exemplos | O selo em uso cobre o pedido de 30.08 |
| 34 | O que a mensalidade compreende | A lista da ata (IV.2.1, item 5) |
| 35 | O Profissional é estático? | Não: o formulário exige servidor |
| 36 | SQLite | Não serve: a publicação sobrescreve as pastas do app |
| 37 | A rolagem com inércia | Vedada pela ata |
| 38 | Quantos scripts ad hoc portar | Fora: plano do repositório do Atlas |
| 39 | A ESTEIRA fora de uso, mas citada | Substituída pela v3; citada só como origem |
| 40 | A regra 1 das diretrizes × duas famílias nos sites de marca | Uma família no Atlas; até duas, com papéis distintos, nos sites de marca |
| 41 | "Servidor local" × "servidor próprio" | O servidor contratado pelo Atlas (`14-funcionalidades/05-agenda.md`) |
| 42 | O rascunho de 24 horas do Completo | **Registrada:** a "versão inicial" é RATIFICADO; vale a definição da ata (IV.4) |
| 43 | A Presença "para todos" | Todos, menos a psicologia e a advocacia |
| 44 | As exceções à regra da rolagem | Listadas (`09-movimento.md`, seção 5) |
| 45 | O peso das fontes de 28.08 | Duas medidas: 52,5 KB, a soma dos arquivos; 54 KB, o transferido no Lighthouse |
| 46 | O mínimo de fotos (seis no total × três por categoria do nicho) | Três por categoria, o mais exigente; a divergência anotada em `03-planos.md`, seção 2 |
| 47 | A duração do briefing (20 a 30 min × 30, 45 e 60 min) | Por plano: 30, 45 e 60 min (`02-briefing.md`, seção 1) |
| 48 | A funcionalidade do Profissional nos planos de 07.10 (o filtro de imóveis, o simulador da academia) | A correspondência por nicho do contexto de nichos (`03-planos.md`, seção 4.1) |
| 49 | A peça-assinatura e a ata | A ata (IV.2.1) não a lista: é RATIFICADO (`14-funcionalidades/08-peca-assinatura.md`) |
| 50 | A data da suspensão da figura desenhada (12.09 × 30.09) | 12.09.2026, a do registro de decisões (`08-imagem-e-fotografia.md`, seção 2.3) |
| 51 | Os serviços do briefing e a orientação das fotos (4 a 8 itens, na horizontal × três a seis, nas duas) | Três a seis serviços; as duas orientações (RATIFICADO; `02-briefing.md`) |
| 52 | O método do estudo de Krebs (modelo de linguagem × verificações determinísticas) | Verificações determinísticas de CSS e de DOM, sem capturas nem modelo como juiz, conferidas no artigo (`11-anti-ia.md`, seção 1.1) |
| 53 | A esfera da capa como exceção à regra da rolagem | Não é: é exceção ao "movimento só por ação" (`09-movimento.md`, seção 5) |
| 54 | O esqueleto da imagem ("nunca na `<img>`" × o CSS do Atlas, que o põe na `<img>`) | O kit segue o código (`08-imagem-e-fotografia.md`, seção 8) |
| 55 | O que o art. 26 do CDC dá (garantia × prazo para reclamar) | Prazo legal para reclamar; a garantia contratual exige termo escrito (art. 50) (`17-conformidade-e-normas.md`, seção 3.2) |

---

## 4. O que fica fora desta esteira, de propósito

| O quê | Por quê | Onde está |
|---|---|---|
| A história do site do Atlas (o que mudou em cada dia) | Não ensina regra a outro site; as lições que ensinam estão no kit | `web/CLAUDE.md`; `documentacao/atlas--decisoes.md` |
| As perguntas pessoais de 04 e 06.10 (compra de computador, planos do Claude) | Não dizem respeito à produção | — |
| Os conselhos comerciais de 04.10 (faixas de mercado, reajuste, expansão em fases) | Conselho, não decisão nem regra de produção | `contextos/atlas--contexto-04-comercial.md`, seção 10 (conselhos de 04.10, não decididos) |
| O manual da marca do Atlas (paleta, hexadecimais) | É do Atlas, e o kit é para sites de cliente | `marca/` |

---

## 5. O que segue pendente no repositório do Atlas

**A0. O que a ratificação de 08.10.2026 resolveu** (pedido do usuário: "Faça a ratificação completa da esteira de produção"; ata v3.0, VI, itens 14 a 17, e a pilha, do item 11). Passou a valer:
- **a esteira v3 e a qualidade** (VI, item 17), com os prazos por plano e as páginas legais fora do limite de páginas;
- **as Diretrizes de Design Premium** (VI, item 14; V.1);
- **o que cada plano entrega e os esclarecimentos de IV.2.1** (VI, item 15), e a arquitetura da Agenda, a do módulo (`../modulos/agenda/`);
- **o plano por nicho e a ordem dos doze**, sem a troca entre oficina e pet shop, **a tipografia por site e a regra de mudança da pilha** (VI, item 16);
- **o aviso de incidente em até 24 horas** no contrato de operador (VI, item 17);
- **o `noindex` sem `Disallow`** nos sites de exemplo, contra o `robots.txt` que bloqueia tudo (`14-funcionalidades/01-base-de-todo-site.md`, seção 13). Revisto em 16.10.2026: os buscadores continuam livres para ler o `noindex`, e só os 11 robôs de IA de treino ou sem `noindex` documentado levam `Disallow: /` (seção 8);
- **o teste de unicidade contra concorrentes** no Profissional e no Completo (`04-direcao-de-arte.md`, passo 9);
- **a regra de uso do Spell UI**: o gesto da marca, nunca enfeite de catálogo (`09-movimento.md`, seção 6);
- **o 3D e a peça-assinatura no Completo de cliente**, nas cinco condições (`09-movimento.md`, seção 7; `14-funcionalidades/08-peca-assinatura.md`). A vedação de 12.09 ao 3D deixa de valer na produção;
- **as regras do modelo de `CLAUDE.md` do projeto**: o relatório final detalhado, os dois Matheus, a leitura só dos documentos da sociedade;
- **as posições da esteira que esperavam Gabriel Ribeiro Ota Yida**: "nenhuma figura" nos doze, com os substitutos de custo zero, e a peça-assinatura do Completo; a postura tipográfica por nicho; o protocolo de fotografia.

O que segue abaixo ficou **fora** da ratificação, por ser da sociedade, do comércio, do próprio site do Atlas ou de terceiros.

**A. Decisões dos sócios, do advogado e do contador**

| Pendência | Onde a esteira trata |
|---|---|
| A forma do símbolo de acessibilidade, com o advogado (a regra do símbolo e da declaração, que nenhum site do Atlas tem ainda, está ratificada) | `17-conformidade-e-normas.md`, seção 3.3 |
| A lista do advogado: aviso de privacidade, contrato de operador, Marco Civil (art. 15), Decreto 7.962/2013, os pontos dos conselhos, a autoria das fotos, a autorização de imagem | `17-conformidade-e-normas.md`, seção 10; `modelos/autorizacao-de-imagem.md` |
| A titularidade do domínio e dos arquivos no fim do contrato (contador) | `17`, seção 8 |
| A regra de desconto só na criação: decidida em 05.08 (ata, bloco 07), listada como de vigência indefinida no contexto comercial (§8) | `03-planos.md`, seção 8 |
| Implantar a integração contínua (o plano e a ordem de adoção estão ratificados; nada implantado) e, quando o volume pedir, a base em monorepo (direção ratificada); decidir a cota de web apps antes do quinto cliente com servidor | `../qualidade/13-integracao-continua.md`, seção 9; `13-tecnologia-e-estrutura.md`, seção 8 |
| Renovar a Hostinger: lembrar em 20.12.2026; vence em 05.01.2027 | ata v3.0, III.3 |
| Pendências da sociedade que travam a publicação: a consulta ao contador (desde agosto), a LTDA e o CNPJ; capital e governança; o titular da presença digital dos clientes; os valores da Condição de Fundação em reais `[A CONFIRMAR]`; os números de mercado `[SEM FONTE]`; o modo de publicação (PENDENTE; o web app Node é o recomendado) | ata v3.0, VI; `01-processo.md` (ordem de trabalho); `17-conformidade-e-normas.md`, seção 10; `18-publicacao-e-manutencao.md` |
| A refação dos doze demos estáticos "depois do primeiro cliente" e o congelamento do núcleo durante ela (decisões de 12.09): revogar, se a refação vier antes | `nichos/README.md`, seção 4 |
| O título de CTO de Matheus Castro Oliveira de Luna Garcia (03.10): a ata (I.1) define a função, não o título | — (sociedade) |
| Ratificar o registro de decisões do Atlas inteiro: nenhuma decisão dele passou por reunião dos sócios | — (sociedade) |
| Cronometrar o rascunho de 24 horas no piloto (a nutrição): o prazo nunca foi medido num cliente real | `01-processo.md`, seção 3 |
| Quem fotografa os clientes: o fotógrafo por diária (de R$ 654 a R$ 1.343, levantamento de 07.10) ou o protocolo do celular com um kit de luz; e o estabelecimento real que autorize as fotos do piloto da nutrição | `08-imagem-e-fotografia.md`; `03-planos.md`, seção 2 |
| O monitoramento dos web apps de cliente: nenhum documento define como saber que um app caiu ou ficou lento, embora a mensalidade da Agenda inclua o "monitoramento" | `18-publicacao-e-manutencao.md`; `14-funcionalidades/05-agenda.md`, seção 13 |

**B, C e C2.** Os defeitos, as melhorias e as pendências de desempenho do site do Atlas e dos sites de exemplo dele saíram do kit em 03.11.2026, a pedido do usuário ("Isso é sobre o Atlas, pode retirar da pasta produção"): estão em `atlas--pendencias-do-site.md`, na raiz do repositório do site do Atlas, com as linhas da tabela A que eram do site.

**D. A confirmar**
- **Na Hostinger:** se o plano Business virou o "Unlimited" (150 bancos MySQL de 3 GB, 3 GB de RAM: levantamento de 07.10 [FU]); a cota de web apps (fontes de terceiros dizem 5, contando o do Atlas); as tarefas agendadas para app Node; se o Analytics aparece para web apps Node; a versão do banco (`SELECT VERSION()`); se um domínio estacionado serve um app Node; o tempo de guarda dos registros; o cabeçalho do IP do visitante; o encaminhamento do host para a checagem de origem das Server Actions; os limites de e-mail (em "View limits"); o modo de forçar o HTTPS; o tempo até o app dormir e a partida a frio; o backup.
- **A publicação estática** nunca foi executada.
- **Com a Meta:** a tabela de preços em reais e a regra de cobrança em vigor desde 01.10.2026, se o cliente quiser o WhatsApp pela API oficial (`14-funcionalidades/05-agenda.md`, seções 11 e 15).
- **Medições nunca feitas:** o INP; o Lighthouse da barbearia ainda dá de 87 a 89 de desempenho.
- **Conferências nunca feitas:** nenhum teste em aparelho real, nem num Android de entrada nem no Safari do iPhone (até 08.10.2026 só o Chromium foi exercitado; `../qualidade/14-ciclo-de-qa.md`, seção 4); o teclado e o leitor de tela não foram exercitados de ponta a ponta (`../qualidade/06-acessibilidade.md`, seções 4, 5 e 7).
- **O Node 22.17.1 da máquina** está abaixo do que o Lighthouse 13 declara (22.19).
- **Fontes que pedem o texto integral** antes do primeiro cliente do nicho:
  - a CFN 856/2026;
  - a CFMV 1.649/2025;
  - a CFP 003/2007;
  - a CONFEF 307/2015;
  - a Lei estadual 6.590/2013 (a tabela nutricional no cardápio);
  - a NBR 17225:2025.
  - a CFN 680/2021, que o demo de setembro citou sem conferir (só citar depois de lida; `nichos/nutricao.md`, seção 7);
  - a CFP 09/2024 (atendimento mediado por tecnologia) e o RQE da medicina [FU] (`nichos/psicologia.md`, seção 10; `nichos/medicina.md`);
  - a Lei 7.405/1985 (Símbolo Internacional de Acesso), que o Planalto não abriu em 08.10.2026 (`17-conformidade-e-normas.md`, seção 3.3).

Onde no kit: `18-publicacao-e-manutencao.md`; `14-funcionalidades/05-agenda.md`; `15-desempenho.md`; `nichos/<nicho>.md`, seção 10.

**E. Pesquisa que falta:** a análise da medicina (nunca feita); a da odontologia (incompleta; o demo nunca foi medido); referências brasileiras de mesmo porte para nutrição, psicologia, medicina e imobiliária de bairro; a auditoria dos concorrentes de Niterói. Onde no kit: `nichos/README.md`, seção 5.

---

## 6. Como a entrega foi verificada (08.10.2026)

1. **Leis e normas no texto primário.**
   - **No Planalto e no Diário Oficial:** o Decreto 7.962/2013; o Marco Civil (art. 15); a LBI (art. 63); a LGPD (arts. 5º, 7º, 8º, 11, 14, 39, 41, 42, 46, 48); o CDC (arts. 26, 30, 31, 37, 39, 40); o Código Civil (art. 20); as Resoluções CD/ANPD 2/2022 e 15/2024.
   - **Nos sites dos conselhos ou em cópia oficial:** as normas dos conselhos. A leitura do texto da COFECI 1.065/2007 corrigiu a regra do CRECI em onze documentos: o CRECI vai junto do nome, com no mínimo 25% do tamanho dele, e não a 25% "da maior expressão".
2. **O verificador de referências** (um script que confere cada "arquivo, seção N" das duas pastas): zero referências quebradas, salvo as intencionais (arquivos que o repositório do cliente cria).
3. **O inventário:** 673 itens de estudo, medição, lição e decisão, extraídos da sessão e dos documentos, em 19 grupos.
4. **A triagem automática:** 515 itens com pelo menos 80% das âncoras (números, normas, nomes) achadas no kit.
5. **Primeira rodada de leitura** (203 itens: os 158 incertos e uma amostra de 45 dos confirmados): 115 presentes, 68 parciais, 5 divergentes, 5 ausentes, 10 fora do escopo. As 78 correções foram aplicadas.
6. **Consistência entre documentos:**
   - 26 divergências de fato;
   - as 45 contradições;
   - o teste do repositório vazio (um pet shop no Essencial), com 5 lacunas bloqueantes e 14 instruções ambíguas;
   - 15 regras sem objetivo;
   - 13 variações de terminologia.

   As 80 correções foram aplicadas. Entre as lacunas fechadas:
   - o código da régua, agora em `../qualidade/regua/`;
   - como medir o site estático;
   - os campos do briefing de cada nicho;
   - o modelo de autorização de imagem.
7. **Revisão de código:** 172 blocos e 29 problemas (2 de gravidade alta: o código de cancelamento da Agenda gravado pelo contador de acessos; o servidor standalone que não responde no contêiner da integração contínua). Todos corrigidos, com os nomes uniformizados (`lib/ancoras.ts`, `retry`, as variáveis das fontes).
8. **Segunda rodada de leitura** (os 470 itens restantes, que a triagem tinha confirmado): 313 presentes, 134 parciais, 12 divergentes, 4 ausentes e 7 fora do escopo. As amostras da primeira rodada já tinham mostrado que de 15% a 24% dos "confirmados" estavam só parciais, por isso todos foram lidos. As 150 correções foram aplicadas.
   - **Entre as divergentes:**
     - o método do estudo de Krebs (verificações determinísticas, não um modelo de linguagem; conferido no artigo);
     - a esfera da capa, que não é exceção à regra da rolagem;
     - o prazo do art. 26 do CDC, que não é garantia;
     - a data da suspensão das figuras;
     - o site no ar, que é o de 28.08.
   - **No total,** os 673 itens foram lidos: 428 já estavam no kit, 228 foram completados ou corrigidos em 08.10.2026 e 17 ficam fora do kit, com o lugar do registro. A matriz item a item está em `documentacao/atlas--rastreabilidade-esteira--2026-10-08.md`, no repositório do Atlas.
9. **O site do Atlas:**
   - o build de produção sem erro;
   - a régua inteira, que reprovou às 7h31 por um defeito que só aparece de manhã (o marcador do depósito, corrigido);
   - a rodada final, registrada na matriz.

10. **A produção (`../`, 08.10.2026, depois da verificação acima).** A base de código executou a esteira e achou o que a leitura não acharia:
    - **na régua**, a calibração n.º 12, o `HEAD` de conferência do Next no export estático relatado como abortado (`../qualidade/02-regua.md`, seção 6);
    - **na medição do site estático**, o `python3 -m http.server`, que não comprime e recusa conexões em paralelo, trocado por `npm run estatico`;
    - **na contradição de pastas**, `producao/qualidade/relatorios/` contra `producao/qualidade/registros/`, unificada em `registros/`;
    - **no modelo de `CLAUDE.md`**, a pilha do Atlas e o servidor do Python, trocados pelos da base;
    - **nas fontes**, a de texto em `optional`, como manda `05-tipografia.md`, seção 4.2;
    - **na área segura do celular com recorte**, que faltava com `viewportFit: "cover"` (`13-tecnologia-e-estrutura.md`, seção 6, regra 4), e o `apple-icon.png` de 180 px (regra 6), agora na base;
    - **no Turbopack**, que recusa ICO com PNG em RGB;
    - **no rodapé do profissional pessoa física**, sem CNPJ: o nome completo e o registro.

    A verificação está em `../README.md`, seção 4: a base aprovada pela régua, e o `novo-site` de ponta a ponta, no exemplo e num cliente.

**O que não se verificou, e por quê:**
- **No painel da Hostinger:** nada foi exercitado; está marcado A CONFIRMAR.
- **O parecer do advogado:** a lista está na seção 10 de `17`.
- **A Agenda:** construída por inteiro em `../modulos/agenda/`, com o `mysql2` e o `nodemailer` aprovados pelo usuário em 08.10.2026, e conferida contra banco real no mesmo dia (MariaDB 10.11.19 e MySQL 8.0.46; `../modulos/README.md`, seção 8). Nunca rodou num cliente, nem com o SMTP e o Google reais.
- **O INP:** nunca foi medido.

---

## 7. Como manter este documento

- **Estudo novo:** entra no lugar certo do kit, e uma linha nova vai na seção 2.
- **Contradição nova entre fontes:** entra na seção 3 com a decisão, ou como divergência registrada.
- **Pendência resolvida:** sai da seção 5 e vai para o registro de decisões do Atlas, com a data.
- **A matriz item a item:** é um registro datado; a próxima verificação completa gera outra, com a data dela.

---

## 8. Registro de 16.10.2026: aparecer nas buscas e nas IAs em todo site

**O pedido do usuário** (16.10.2026): "adicione a capacidade de aparecer nas pesquisas e nas IAs em todos os sites, independentemente do plano, dentro da documentação da produção."

**A decisão** (DECIDIDO em 16.10.2026, pelo pedido): aparecer nas buscas e nas respostas de IA é da base de todo site, em todo plano (Essencial, Profissional e Completo). Não é diferencial de plano: o Completo acrescenta páginas de busca, não a capacidade (`03-planos.md`, seção 1, regra 5). O documento próprio é `21-busca-e-ias.md`.

**As fontes.** Três documentos da sessão de 16.10.2026: a pesquisa (cada afirmação com a fonte e a data, nas marcas [Oficial], [Estudo], [Mercado] e [Inferência], que no kit viraram [V], [FU] e [NV]), a auditoria do site do Atlas e o plano de implementação (seções 0 a 13; a seção 11 é a do kit). Estão no rascunho da sessão, fora de qualquer repositório; o essencial, com as fontes, está em `21-busca-e-ias.md`. **Guardá-los** em `documentacao/` do repositório do Atlas, como os outros estudos, é o que falta para a rastreabilidade completa.

**As decisões, com o motivo:**

| Decisão | Por quê | Onde |
|---|---|---|
| [cli] O `robots.txt` libera tudo, inclusive os robôs de IA de busca e de treino | O cliente quer ser achado e citado; bloquear o treino não tira o site da busca do Google, mas o `Google-Extended` tira o site do embasamento nos apps Gemini e no Vertex AI, o que se diz ao cliente antes de registrar o pedido dele | `21-busca-e-ias.md`, seção 2 |
| [ex] Os 11 robôs de IA com `Disallow: /`; os buscadores livres; o `X-Robots-Tag` por cabeçalho | O robô bloqueado não lê o `noindex`, e o endereço ainda pode aparecer (Google, block-indexing); os 11 treinam ou não documentam o `noindex`; o cabeçalho cobre as imagens | `14-funcionalidades/01-base-de-todo-site.md`, seção 12 |
| O mapa do site pelo canônico, com a data verdadeira, sem `priority` nem `changefreq` | A base listava `/servicos`, que redireciona; a data falsa é sinal ruim (Google, 05.10.2026) | `21-busca-e-ias.md`, seção 3 |
| O grafo `WebSite` + negócio, com `@id`; nada "para IA" | O `WebSite` dá o nome do site na busca; não há marcação especial para IA (Google, 10.07.2026) e os estudos não acham ganho | `14-funcionalidades/01-base-de-todo-site.md`, seção 11 |
| O texto que o robô lê: `{" "}` entre linhas e rótulos; a cópia decorativa só pelo CSS; a ferramenta `texto-do-robo` | Os robôs de IA leem o HTML sem montar a página (Vercel, 12.2024); a base entregava o endereço colado | `14-funcionalidades/01-base-de-todo-site.md`, seção 19 |
| O título que diz o que se vende e onde; a definição no início | O título é o que a busca e a IA mostram; o Bing pede o essencial no topo (02.2026) | `10-texto-e-conteudo.md`, seção 10 |
| O `llms.txt` como aposta, gerado do conteúdo, sem `X-Robots-Tag` próprio; no exemplo, só o nome e o selo; sem `llms-full.txt` | Custo baixo; o Google não o usa e não há correlação medida; o `llms-full` nem está na proposta | `21-busca-e-ias.md`, seção 7 |
| O IndexNow só do que mudou, nunca no exemplo, com o ensaio antes | "Submit only when content has changed"; o Bing alimenta o Copilot | `21-busca-e-ias.md`, seção 8 |
| A conta do Search Console é do cliente, com o Atlas como usuário | O princípio do Perfil da Empresa (`14-funcionalidades/06-presenca.md`, seção 1) [NV: a confirmar pelo aprovador] | `21-busca-e-ias.md`, seção 9 |

**O que mudou, arquivo por arquivo** (todos em `producao/`):
- **A esteira:** `21-busca-e-ias.md` (novo); `README.md` (o mapa, a ordem de leitura, a manutenção); `03-planos.md` (seção 1, regra 5; seção 2, eixo Busca; seção 9, o aceite); `14-funcionalidades/01-base-de-todo-site.md` (seções 10, 11, 12 e 13; a 19, nova); `14-funcionalidades/README.md` (o catálogo, marcado [todos]); `13-tecnologia-e-estrutura.md` (seções 2, 5, 6, 9.3 e 11); `18-publicacao-e-manutencao.md` (seções 3.2 e 5, itens 9 e 16 a 20; a 5.1, nova; 7.2, 11 e 12); `10-texto-e-conteudo.md` (seções 9, 10 e 13); este documento.
- **A qualidade:** `14-ciclo-de-qa.md` (seção 5, a linha "aparece nas buscas e nas IAs"; seção 6; seção 10, o aceite); `10-conteudo-normas-e-texto.md` (seção 7); `05-ponta-a-ponta.md` (a fumaça pede o `/llms.txt`); `modelos/checklist-de-publicacao.md` (as partes A, B e C).
- **O kit em volta:** `../README.md` ("Atualizado em"); `../01-roteiro-da-sessao.md` (etapa 11); `../claude/commands/publicar.md` e `manutencao.md`.
- **A base** (`../base/`): `app/robots.ts` (o grupo dos 11 no exemplo); `app/sitemap.ts` (o canônico com a barra, lido do `next.config.ts`); `app/llms.txt/route.ts` e `lib/llms.ts` (novos); `lib/dados-estruturados.ts` (o grafo, com import relativo) e `app/page.tsx`; `components/endereco.tsx`, `components/cabecalho.tsx`, `app/page.tsx` e `app/servicos/page.tsx` (os `{" "}`); `next.config.ts` e `ferramentas/htaccess.modelo` (o `AddDefaultCharset`; o `noindex` do `llms.txt`, posto e depois tirado, seção 8.1); `ferramentas/gerar-htaccess.mjs` (o `noindex` no exemplo); `ferramentas/conferir-pronto.mjs` (a rota `force-static` não pede servidor); `ferramentas/texto-do-robo.mjs` e `ferramentas/avisar-indexnow.mjs` (novos); `testes/lib.test.ts` (dois testes); os `README.md` da base, de `ferramentas/`, de `lib/` e de `testes/`.

**Como foi conferido** (16.10.2026, sem compilar a base, por instrução da sessão):
- `npm test` na base: 11 testes, 11 aprovados (eram 9);
- `npx tsc --noEmit -p tsconfig.json` na base: sem erro;
- as saídas do `robots`, do mapa do site, do `llms.txt` e do JSON-LD, rodadas no Node sobre os arquivos da base, no exemplo de fábrica e numa cópia de cliente: no exemplo, o grupo dos 11 e o mapa vazio; no cliente, só o `*`, o mapa com a barra no estático e sem ela no modo servidor, e o grafo com o `publisher` ligado ao `@id` do negócio;
- o `avisar-indexnow` contra um servidor local de ensaio, sem nada sair para a rede: sem chave, recusa; `--chave-nova` grava e não repete; o `--ensaio` monta o pedido; o endereço fora do mapa, o envio contra outro endereço e o site de exemplo são recusados;
- o `conferir-pronto`: sem a exceção da rota `force-static`, acusava o `llms.txt` como rota de servidor; com ela, não;
- o `texto-do-robo` contra o servidor de desenvolvimento do site do Atlas: achou o rótulo da abertura de cada página colado ao título ("01 / 06" com "Para quem") e 43 junções coladas na demo de odontologia. É defeito do site, não do kit: vai à frente do site.

**O que ficou pendente:**
1. **Levar o kit ao repositório principal.** Esta cópia (`producao/` da pasta de implantação) está fora do git (`.gitignore`); a fonte do kit é o repositório do Atlas. As mudanças desta seção vão para lá e para o registro de decisões (`documentacao/atlas--decisoes.md`).
2. **Compilar a base antes de levar o kit ao repositório principal** **Resolvido em 03.11.2026** (seção 14): o build, o export e o `llms.txt`, o `sitemap.xml` e o `robots.txt` conferidos no exemplo e no modo cliente. Antes: (item 1). Em `producao/base`: `npm run build`, `npm run estatico`, `node ferramentas/texto-do-robo.mjs http://localhost:3100` e `curl -s` do `/llms.txt`, do `/sitemap.xml` e do `/robots.txt`, e a régua contra o `out/`. O `llms.txt` no export, o `import` do `next.config.ts` pelo mapa e pela rota e os `{" "}` no HTML não foram vistos num build: o build do coordenador é o da raiz, cujo `tsconfig.json` exclui `producao/`, e não cobre a base.
3. **Os gestos do kit** **Resolvido em 03.11.2026** (seção 14): a cópia sai do HTML e vem do CSS (`::before` com `data-texto`). Antes: (`../gestos/components/ui/spell/`) ainda levam a cópia decorativa no HTML (`14-funcionalidades/01-base-de-todo-site.md`, seção 19, item 2).
4. **Conferir na Hostinger,** no primeiro site estático publicado, o `AddDefaultCharset` do `.htaccess` [NV].
5. **Medir** os pedidos ao `/llms.txt` nos registros de acesso da Hostinger, no site do Atlas (`13-tecnologia-e-estrutura.md`, seção 9.3).
6. **O aprovador** (Matheus Castro Oliveira de Luna Garcia) confirma: **Resolvido em 03.11.2026** (seção 14): tudo no nome do cliente, e as duas regras de texto confirmadas. Antes: a conta do Search Console no nome do cliente, com o Atlas como usuário; a regra do título interno e a da definição no início, que mudam o texto dos sites (em vigor até lá: `10-texto-e-conteudo.md`, seção 10).

### 8.1 · As correções da crítica de fora (16.10.2026)

Um crítico de fora da frente revisou o que está acima e achou sete defeitos. Corrigidos no mesmo dia:

| Defeito | A correção | Onde |
|---|---|---|
| O `llms.txt` do exemplo listava o endereço, o telefone e o horário fictícios e as cinco páginas, todas `noindex`, contra a regra "nunca o que é `noindex` ou fictício" do próprio kit; e dizia "abre com o selo" quando o selo vinha depois do resumo | No exemplo, o `textoDoLlms` devolve só o H1 e o selo, como resumo, assim como o mapa do site sai vazio; o teste cobre os dois tipos de site | `../base/lib/llms.ts`, `../base/testes/lib.test.ts`; `21-busca-e-ias.md`, seções 2, 7, 10 e 11; `14-funcionalidades/01-base-de-todo-site.md`, seção 13; `14-funcionalidades/README.md`; `18-publicacao-e-manutencao.md`, seção 5, item 18; `../qualidade/14-ciclo-de-qa.md`, seção 5 |
| O kit punha `X-Robots-Tag: noindex` no `/llms.txt` e o cobrava na porta, contra a decisão do coordenador no site do Atlas (`app/llms.txt/route.ts`: "o arquivo fica legível e indexável como as páginas"); o `noindex` era só inferência, e quem o obedece são os robôs de busca das IAs a que o arquivo se dirige | Tirado da base e da porta: nenhum `x-robots-tag` no `/llms.txt` do cliente publicado; no exemplo, vale o `noindex, nofollow` de toda resposta | `../base/next.config.ts`, `../base/ferramentas/htaccess.modelo`, `../base/app/llms.txt/route.ts`; `21-busca-e-ias.md`, seções 7 e 11; `18-publicacao-e-manutencao.md`, seções 3.2 e 5, item 17; `13-tecnologia-e-estrutura.md`, seção 5 |
| A seção 2 do `21` dizia, com [V], que bloquear o treino não tiraria o site das respostas; o `Google-Extended` controla também o embasamento nos apps Gemini e no Vertex AI | Reescrita: não tira da busca do Google, mas tira dessas respostas, e o produtor diz isso ao cliente antes de registrar o pedido | `21-busca-e-ias.md`, seção 2; a tabela acima |
| Os títulos de fábrica de `/servicos` ("Serviços e valores", igual ao rótulo) e de `/onde` ("Onde fica") contrariavam a regra nova; o kit não dizia como conciliar o título com o `h1`, nem se a regra já valia | "Valores do banho e da tosa no Fonseca" e "Endereço e horário no Fonseca, Niterói"; o `titulo` serve ao `<title>` e ao `h1`; a regra em vigor desde 16.10.2026, revisável pelo aprovador | `../base/conteudo/site.ts`; `10-texto-e-conteudo.md`, seção 10 |
| O `avisar-indexnow` aparecia como pronto, sem envio real | Marcado [NV: o envio nunca foi executado; o primeiro será o do site do Atlas] | `21-busca-e-ias.md`, seção 8; `18-publicacao-e-manutencao.md`, seção 5, item 19 |
| Duas marcas incoerentes: "[V, consolidado; não reconferido]" e "serve ao agente" sem base | "[NV: consolidado; não reconferido em 16.10.2026]"; "pode servir [NV]" | `21-busca-e-ias.md`, seções 3 e 7 |
| A base nunca foi compilada com as mudanças | **Não corrigido:** a sessão proíbe o `npm run build`. Fica como condição para levar o kit ao repositório principal (pendência 2, acima) | — |

**Conferido** (16.10.2026): `npm test` na base, 11 de 11; `npx tsc --noEmit -p tsconfig.json` na base e na raiz, sem erro; a saída do `textoDoLlms` no exemplo de fábrica (o H1 e o selo, mais nada) e numa cópia de cliente (o contato, as páginas pelo canônico, as legais em "Optional", nenhum "fictício"); o `curl -sI` do `/llms.txt` do site do Atlas, sem `x-robots-tag`; nenhuma menção restante ao `noindex` do `llms.txt` no kit.

---

## 9. Registro de 28.10.2026: os 60 quadros por segundo em todo site

**O pedido do usuário.** Em 22.10.2026: o site a 60 quadros por segundo na rolagem e em toda navegação, "sem matar muito a capacidade dos celulares", no site do Atlas e nos sites da esteira. Em 27.10.2026: "verifique a adicao do 60fps em todo o site tanto no computador quanto no mobile, e tambem quero qe voce ja adicione no site que sempre que for mudar de uma pagina, ela comeca no topo". Perguntado, autorizou para o site do Atlas a troca da transição de página ("Trocar a transição").

**A decisão** (DECIDIDO em 28.10.2026, pelo pedido): o ritmo de 60 quadros por segundo na rolagem, no menu, na navegação e na figura, no celular 4× e na mesa, é porta de entrega de todo site, de todo plano, lida pela régua dos quadros em duas sessões separadas (`15-desempenho.md`, seção 2.4). O celular 6× avisa.

**As fontes.** No repositório do Atlas, `registros/atlas/design-v2/`: `60fps-diagnostico.md` (a régua e o diagnóstico de 22.10.2026, com as demos), `60fps-navegacao/RELATO.md` (a causa e a correção, 27.10.2026, com a verificação) e `60fps-navegacao/RELATO-2.md` (a implementação, as três rodadas completas e a verificação de 28.10.2026), com os rastros, os ensaios e os patches. A régua é `ferramentas/regua/quadros.mjs`.

**O que se mediu, em uma linha por causa** (o detalhe, nas seções 5.7, 5.8 e 5.15 a 5.17 de `15-desempenho.md`):

| Causa | Onde reprova | A correção | Onde no kit |
|---|---|---|---|
| A View Transition do React na troca de página: a captura recalcula a página inteira e segura a tela | Navegação, celular 4× (5 batidas no Atlas; 4 a 5 em cinco demos) | A entrada por CSS, só na ida; o cabeçalho fora da caixa; nada fixo dentro dela | `15-desempenho.md`, 5.15; `13-tecnologia-e-estrutura.md`, 3.7, regra 4; `09-movimento.md`, 8 |
| O mapa do vidro reassado a cada troca de página | Navegação, mesa (53 ms numa tarefa) | O resultado guardado pela chave; o cálculo aos poucos no ocioso | `15-desempenho.md`, 5.16 |
| As seções não poupadas: o commit calcula a página inteira | Navegação, celular 4×, em `/planos` | `content-visibility` com as quatro condições | `15-desempenho.md`, 5.10 e 5.17; `13-tecnologia-e-estrutura.md`, 3.1, regra 4 |
| O movimento por script: atributo trocado a cada movimento do ponteiro; laço que desenha a cada quadro | Figura e rolagem (na versão descontinuada de 22.10) | A regra que já existia: nada de escrever estilo a cada quadro; o laço pausado | `15-desempenho.md`, 5.7 e 5.8 |
| A restauração da rolagem do navegador | O voltar fora do lugar com as seções poupadas (327 a 570 px) | A página que abre no topo | `13-tecnologia-e-estrutura.md`, 3.7, regra 9 |

**O que mudou, arquivo por arquivo** (todos em `producao/`):
- **A esteira:** `15-desempenho.md` ("Estado"; seção 1; a 2.4, nova; 5.7, 5.8 e 5.10; as 5.15 a 5.17, novas; seções 6 e 7); `13-tecnologia-e-estrutura.md` (a pilha e o que degrada, na seção 1; 3.1, regra 4; 3.7, a regra 4 reescrita e a 9, nova); `09-movimento.md` (seção 8); `00-principios.md` (seção 5, os orçamentos); `03-planos.md` (seção 9, o aceite); `modelos/claude-do-projeto.md` (o `content-visibility`); este registro.
- **A qualidade:** `02-regua.md` ("Estado"; a calibração n.º 21; seção 9; a 12, nova); `08-desempenho.md` ("Estado"; seção 1; seção 9; a 11, nova); `01-metodologia.md` (seção 3); `05-ponta-a-ponta.md` (a navegação no topo); `14-ciclo-de-qa.md` (seções 3 e 10); `modelos/checklist-de-publicacao.md`; `modelos/relatorio-de-qa.md` (seção 5); `README.md`; `regua/quadros.mjs` (novo, cópia da régua do repositório do Atlas) e `regua/README.md`.
- **O kit em volta:** `../README.md` ("Atualizado em"); `../01-roteiro-da-sessao.md` (etapa 7, item 1); `../claude/commands/verificar.md` (item 1); `../ferramentas/portar-regua.mjs` (copia `quadros.mjs`).

**Como foi conferido** (28.10.2026, sem compilar nada e sem abrir o navegador, por instrução da sessão): `node producao/qualidade/regua/quadros.mjs --autoteste` ("a conta dos quadros confere"); a cópia igual, byte a byte, à do repositório do Atlas; `node --check` no `portar-regua.mjs`; cada número dos documentos conferido contra os três relatos.

**O que ficou pendente:**
1. **A base.** Resolvido em 02.11.2026 (seção 10).
2. **O porte da régua dos quadros** num site feito pela base: o gatilho do menu foi conferido em 02.11.2026 (seção 10); o da figura, A CONFIRMAR no primeiro site (`../qualidade/02-regua.md`, seção 12).
3. **Saiu do kit em 03.11.2026** (é do site do Atlas): `atlas--pendencias-do-site.md`, no repositório do site.
4. **O aparelho real e o Safari:** nenhuma medida da régua dos quadros num celular de verdade.
5. **Saiu do kit em 03.11.2026** (é do site do Atlas): `atlas--pendencias-do-site.md`, no repositório do site.
6. **Levar o kit ao repositório principal** e registrar a decisão em `documentacao/atlas--decisoes.md`, como na seção 8, pendência 1.

---

## 10. Registro de 02.11.2026: o que o redesenho do site do Atlas ensinou

**O pedido.** Do aprovador, Matheus Castro Oliveira de Luna Garcia, antes de um commit: "antes de commitar, atualize a pasta de producao com mudancas que valem para novos projetos". Nada do cliente nem do Atlas entrou como regra; os números do site ficam aqui, nos registros e, como o caso que ensinou a técnica, em `15-desempenho.md`, seção 5.18.

**As fontes.** No repositório do Atlas, `registros/atlas/design-v2/` (pasta fora do git): `R10/R10-sintese.md` (2.1), `R10/B-referencias.md` (seção 6, as regras A1 a A15), `R10/C-codigo.md`, `R10/construcao/CONTRATO.md` (seção 4), `R10/construcao/INTEGRACAO.md`, `R10/construcao/CRITICA.md`, `R10/construcao/CONFERENCIA-DECISOES.md`, `R10/construcao/REVISAO-CODIGO.md` e `60fps-navegacao/RELATO-2.md`.

| O que entrou | De onde | Onde no kit |
|---|---|---|
| O nível Apple, condensado (A1 a A15; A6, A10 e A12 ajustados às regras do kit) | `B-referencias.md`, 6; `CRITICA.md`, 1 | `19-o-padrao-atlas.md`, 4.2 e 11 |
| O código como tema, no recipiente único e na mono do sistema | `R10-sintese.md`, 2.7; `C-codigo.md`, 0 a 6; `CONTRATO.md`, D2 | `19-o-padrao-atlas.md`, 4.3; `05-tipografia.md`, 2; `modelos/identidade.md` |
| O colofão gerado de relatório medido | `CONTRATO.md`, S14; `REVISAO-CODIGO.md`, 4 | `19-o-padrao-atlas.md`, 4.3, item 7 |
| As passivas e o mecanismo | `CONTRATO.md`, 4.1 e 4.3 | `09-movimento.md`, 14; `11-anti-ia.md`, M4; `../gestos/app/gestos.css` |
| A cobertura (60% das telas; até duas seguidas paradas; a peça de 28 px não conta) | `CRITICA.md`, M1 e 10; `CONFERENCIA-DECISOES.md`, 1 e 2 | `09-movimento.md`, 14; `conferir-passivas.mjs`, casos (g) e (h) |
| A construção por contrato, com as etapas separadas | `CONTRATO.md`; `INTEGRACAO.md`, 2 e 8 | `19-o-padrao-atlas.md`, 8.8; `01-processo.md`, etapa 6; `../01-roteiro-da-sessao.md`, etapa 6 |
| A data por página, vinda do git, e o que acontece sem `.git` | `CONTRATO.md`, S13; `REVISAO-CODIGO.md`, B3 e 4 | `21-busca-e-ias.md`, 3 |
| `reais()` com espaço fixo | `CONTRATO.md`, S11; `REVISAO-CODIGO.md`, B4 | `10-texto-e-conteudo.md`, 7; o teste de `../base/testes/lib.test.ts` |
| O portal para o que fica preso à tela | `RELATO-2.md`, 11.2 | `15-desempenho.md`, 5.15; `13-tecnologia-e-estrutura.md`, 3.7; `../04-construcao.md`, 4 |
| O componente comum que muda atinge as demos | `REVISAO-CODIGO.md`, A1 e A2 | `../qualidade/07-regressao-visual.md`, 1 |
| A navegação pesa pelo commit, e o que aliviou; as travas de compositor | `INTEGRACAO.md`, 4 e 8.1 | `15-desempenho.md`, 5.18 |
| O agente que devolve saída estruturada não espera em segundo plano | A construção desta sessão, pelo pedido de 02.11.2026 (sem relato escrito) | `../01-roteiro-da-sessao.md`, seção 6 |
| Os falsos positivos do detector; `npm run anti-ia` sem alvo | `CRITICA.md`, 6 e 9; `INTEGRACAO.md`, 6 | `../qualidade/15-revisao-do-impeccable.md`, 7 |

**As medidas do site de origem, que motivaram as regras** (01.11.2026): 20 de 56 telas com passiva a 1440 px e 17 de 63 a 390 px, depois 32 de 121 (26%) noutra varredura; Nielsen 22/32 e auditoria 13/20; 48 de 74 rotas de demo mudadas por peça comum; na navegação no celular 4×, 1 de 7 páginas aprova, e nenhuma passa de 4 batidas depois dos cortes.

**As ferramentas.**
- `../qualidade/regua/conferir-passivas.mjs`: vem da conferência escrita na construção do redesenho, que não ficou em `ferramentas/regua/` do site (a única cópia é esta), com as páginas do Atlas retiradas (a lista agora é obrigatória) e a cobertura acrescentada, medida na peça que anima. O `portar-regua` a leva a cada site.
- `../ferramentas/conferir-pausa.mjs`: o botão pelo nome, e não o primeiro `aria-pressed`, com `--autoteste`.
- `../qualidade/regua/quadros.mjs`: o comentário que citava a `TransicaoDePagina` e o gatilho do menu da base em `botaoDoMenu`. **Difere nessas duas linhas da cópia do repositório do Atlas.**

**A base** (`../base/`): saíram `components/transicao-de-pagina.tsx`, o `CabecalhoFixo` e as regras `::view-transition` de `app/globals.css`. Entraram `components/ilhas/entrada-da-pagina.tsx` e `components/ilhas/ao-topo.tsx`, portados do site do Atlas sem nada dele. Saíram também do git os dez PNG `10-00` a `10-09` da raiz da base, iguais entre si e sem nenhuma citação, e o `AGENTS.md` vazio, que o `novo-site` passou a criar (`13-tecnologia-e-estrutura.md`, seção 2).

**Como foi conferido** (02.11.2026; Apple M2, Chrome instalado), numa cópia da base compilada, sem editar a cópia:
- `tsc` sem erro; `npm test`, 11 de 11; `npm run build` e o `postbuild` sem erro;
- no navegador, a 1440 e a 390 px: de uma página rolada, cada chegada lida quadro a quadro, a ida, o voltar, o avançar e a ida seguinte em y 0, e a recarga em y 0; a entrada só na ida; `/#indice` no destino, sem a entrada; nenhum erro no console; nenhuma View Transition iniciada; 0 `view-transition` na folha. O mesmo roteiro contra o site do Atlas deu o mesmo resultado nas chegadas e na entrada;
- a régua dos quadros, navegação, mediana de 3: na mesa, `/` e `/servicos`; no celular 4×, as duas pelo menu, com o seletor ajustado numa cópia da régua: 100% em dia, pior de 1 batida. Uma sessão só, com outro Chrome aberto na máquina e carga de 2,4 a 3,3: a porta pede duas;
- `conferir-passivas.mjs --autoteste`, treze casos; `conferir-pausa.mjs --autoteste`, cinco casos; `quadros.mjs --autoteste`; `node --check` no `portar-regua.mjs`;
- depois da conferência independente do diff, numa cópia gerada pelo `novo-site`, com o `AGENTS.md` vazio, a ilha, o `ShimmerText` e duas passivas: `tsc` e o build sem erro; `conferir-passivas` e `conferir-pausa` aprovam, e duas peças de 10 px em seções de 5.000 px reprovam (0 de 13 telas); a ilha só liga o que entra depois de a rolagem parar 200 ms; o menu da base se mede sem ajuste, em `/servicos`, no celular 4×, numa sessão.

**O que ficou pendente:**
1. **O roteiro de medida do nível Apple** **Resolvido em 03.11.2026** (seção 14): o nível Apple saiu do kit; o dos sites de cliente é o dos premiados (`19-o-padrao-atlas.md`, seção 4.2). Antes: (`medirTela`, em `R10/scripts/medir-referencias.mjs`) não está no kit. As faixas da seção 4.2 de `19-o-padrao-atlas.md` se conferem à mão ou pelo crítico.
2. **Saiu do kit em 03.11.2026** (é do site do Atlas): `atlas--pendencias-do-site.md`, no repositório do site.
3. **A base antes da troca** não foi medida: "todo site novo reprova" vem das demos, e não de uma medida na base. O ganho sobre a versão anterior fica sem número.
4. **A entrada e o rodapé:** **Resolvido em 03.11.2026** (seção 14): não se sobrepõem: o rodapé fica 96 px abaixo, e a entrada desloca 60 px; a regra está em `../base/app/globals.css`. Antes: o rodapé da base fica no layout, fora da caixa. Em página curta, a página nova passa sobre ele nos 400 ms da entrada [I]; não se viu nem se mediu.
5. **Registrar a mudança em `documentacao/atlas--decisoes.md`,** no repositório principal (a pasta não existe nesta cópia), e **as demos e as referências** continuam com o `<ViewTransition>`.
6. **As passivas em todo plano.** **Resolvido em 03.11.2026** (seção 14): em todo plano, só onde o objeto as pede, sem cota. Antes: O kit segue `19-o-padrao-atlas.md`, seção 9, e tirou o ambiente dos "fora do plano" de `03-planos.md`, seções 3.8 e 4.8, que vinham de antes da decisão de 09.10.2026. Levar as passivas ao Essencial e ao Profissional muda o que esses planos entregam: pede a confirmação do aprovador.
7. **`conferir-passivas` não mede** **Resolvido em 03.11.2026** (seção 14): o limite de 10 s fica como está, conferido pelo crítico de fora. Antes: o mecanismo diferente nem o limite de 10 s (`09-movimento.md`, seção 14): ficam com o crítico de fora.

## 11. Registro de 03.11.2026: os ajustes depois do R10

**A origem.** Os ajustes de 02 e 03.11.2026 no site do Atlas (commit `2029e99`), levados ao kit antes do commit e do push da rodada. Entrou o que vale para novos projetos; nada do gosto do Atlas entrou como regra.

**As fontes.** O código do site do Atlas no commit `2029e99` e a mensagem dele: `components/ilhas/cabecalho-retratil.tsx`, `app/vidro.css`, `components/ilhas/controle-do-movimento.tsx`, `app/paginas/duvidas.css`, `o-trabalho.css`, `para-quem.css`, `orcamento.css` e `planos.css`, `components/secoes/rodape.tsx` e `conteudo/` (`duvidas.ts`, `contato.ts`, `paginas/inicio.ts`, `paginas/planos.ts`, `paginas/para-quem.ts`). O ponto cego do pé da tela e a injeção de CSS vêm dos roteiros de medida da sessão, fora do repositório; dos ~84 px, o comentário de `aVista` é o registro.

| O que entrou | De onde | Onde no kit |
|---|---|---|
| O vidro sai enquanto a página rola: o atributo no `<header>`, o `scrollend` com 400 ms, a tinta densa sem transição | `cabecalho-retratil.tsx`; `vidro.css`, "rolando" e "vidro"; a mensagem do commit (−60% e −77% de GPU) | `15-desempenho.md`, 5.19 e 7; `06-cor-forma-e-superficie.md`, 10 |
| Nada preso com animação ligada à rolagem; o que fica preso sem animação | `para-quem.css`, "a leitura"; `orcamento.css`, `.orc-conta`; `planos.css`, `.vd-tabela-chave` | `09-movimento.md`, 5, item 7 |
| O objeto com trajetória assenta e se apaga; dois vaivéns de períodos primos; a rampa do `conic-gradient` dos dois lados | `duvidas.css`, `du-busca` e `.vd-momento-1`; `o-trabalho.css`, P23 | `09-movimento.md`, 14, "O acabamento" |
| A passiva só começa à vista | `controle-do-movimento.tsx`, `aVista` | `09-movimento.md`, 14, "O mecanismo" |
| O pé da tela, ponto cego da régua dos quadros; a injeção de CSS antes da carga | O comentário de `aVista`; os roteiros da sessão | `../qualidade/08-desempenho.md`, 11, itens 6 e 8; `../qualidade/02-regua.md`, 12 |
| O texto para o cliente, sem bastidores; o termo pelo que faz; a palavra do que se mede; o "você" no Atlas | `conteudo/` | `10-texto-e-conteudo.md`, 1, 4 e 13 |
| O código como tema, retirado do site do Atlas | A mensagem do commit; `rodape.tsx` | `19-o-padrao-atlas.md`, 4.3 |

**O que não entrou.** O fundo frio, os cartões brancos, a agenda de `/orcamento` e o azul de `/o-atlas`: são do Atlas. A medida de "34 para 58 quadros por segundo numa GPU fraca" não está no código nem no commit; o kit cita a do código (de 25–27% para 69–80% das batidas em dia).

**O que ficou pendente:**
1. **A ilha de `../gestos/`** **Resolvido em 03.11.2026** (seção 14): a ilha faz a conta do `aVista`, com `threshold: [0, 0.5]`. Antes: não tem a conta de `aVista` nem o limiar de 0,5 (`09-movimento.md`, seção 14): a cópia se atualiza no próximo porte, com a medida.
2. **A base** não tem vidro nem o limitante da rolagem: o site que puser vidro sob a página o acrescenta (`15-desempenho.md`, seção 5.19).
3. **O ponto cego do pé da tela** foi visto só no perfil de celular da régua (390 × 844, densidade 3). A régua não o desconta: a leitura é a do item 8 de `../qualidade/08-desempenho.md`, seção 11.
4. **Registrar a rodada em `documentacao/atlas--decisoes.md`,** no repositório principal (a pasta não existe nesta cópia).

## 12. Registro de 03.11.2026: o MCP do Figma obrigatório

**A origem.** Pedido do usuário de 03.11.2026: "adicione o mcp do figma como obrigatorio". Até então, o Figma era opcional, pelo conector da conta, para o cliente que trouxesse desenho (`../claude/ferramental.md`, seção 4).

| O que entrou | Onde no kit |
|---|---|
| O MCP remoto do Figma no conjunto de todo projeto, com o comando | `../claude/ferramental.md`, seção 2 |
| A conferência do ambiente o acusa como bloqueio | `../ferramentas/conferir-ambiente.mjs` |
| O aviso no comando de entrada: o bloqueio e a autenticação | `../claude/novo-site.md`, "Antes de tudo" |

**A fonte.** O comando e o endereço vêm da documentação do Figma (https://developers.figma.com/docs/figma-mcp-server/remote-server-installation), consultada em 03.11.2026 só por busca; a página não foi aberta.

**O que ficou pendente:**
1. **Em que etapa o Figma entra:** resolvido em 03.11.2026 (seção 14): no design inicial da etapa 4, "para que você entenda como está o design", e nas portas da etapa 6.
2. **Registrar em `documentacao/atlas--decisoes.md`,** no repositório principal, e levar a mudança ao repositório do Atlas: **Resolvido em 03.11.2026** (seção 14): o kit em `/Users/Matheus/atlas-digital/producao/` e as decisões em `documentacao/atlas--decisoes.md` de `/Volumes/Matheus/Projetos/atlas-digital/`, sem commit. esta cópia do kit está num projeto, e a regra da pasta manda corrigir o kit lá.

## 13. Registro de 03.11.2026: as habilidades, o formulário 2.0 e o prompt-modelo

**A origem.** Pedido do usuário de 03.11.2026: "baixe as habilidades recomendadas e adicione isso ao kit, nesse projeto você tem essa permissão", a comparação do kit com o formulário de briefing que estava na raiz (`atlas-formulario-briefing.html`, v1.0) e "um prompt-modelo que foque em engenharia e design e o kit de produção". A permissão vale para esta cópia do kit; a regra da pasta ("Não edite esta pasta por cliente") cede a ela, e a mudança deve chegar ao repositório do Atlas.

| O que entrou | De onde | Onde no kit |
|---|---|---|
| Quatro habilidades de Emil Kowalski (animation-performance, break-ui, review-animations, prototype), cópia fiel com a nota de precedência do kit e a licença | `emilkowalski/skill`, commit `f1090be` (02.11.2026), MIT, lido inteiro em 03.11.2026 | `claude/skills/`; `claude/ferramental.md`, seção 2.1; o `novo-site` as copia para `.claude/skills/` |
| As outras doze de Kowalski e a taste-skill, fora, com o motivo | Os dois repositórios, lidos em 03.11.2026 (`Leonxlnx/taste-skill`, commit `12af471`) | `claude/ferramental.md`, seção 5 |
| O formulário de briefing 2.0, impresso, com a numeração e os campos ● do modelo | O v1.0 da raiz, comparado com `02-briefing.md` e `modelos/briefing.md` | `esteira/modelos/formulario-de-briefing.html`; `02-briefing.md`, "A folha impressa" |
| No modelo e na conferência: a transcrição sem dedução, a duração por plano, o WhatsApp salvo, o rascunho que não é o site publicado, o aviso da coleta, a autorização do tutor, a Presença sem titular | As lacunas achadas na comparação | `esteira/modelos/briefing.md`; `02-briefing.md`, seções 2 e 3 |
| O prompt-modelo de abertura e o estudo que o fundamenta | As fontes da Anthropic de 03.11.2026 (`claude/estudo-de-prompts.md`, seção 1) | `claude/prompt-modelo.md`; `claude/estudo-de-prompts.md` |

**O que o v1.0 tinha de errado contra o kit:** pedia depoimento (retirado em 08.10.2026), e-mail profissional e o módulo "Conteúdo" (de vigência indefinida), "mínimo de seis fotos" (hoje, três por categoria do nicho) e 20 a 30 minutos (hoje, por plano); oferecia a Presença sem titular; e afirmava, sem fonte, que "prova social é o que mais converte". **Faltava:** a razão social e o CNPJ, o modelo de negócio, o que o negócio não faz, o prazo de resposta, o prédio, o registro do conselho e o responsável técnico, a direção de arte (os opostos e as cinco referências), a autorização de imagem escrita, a hora do material completo, os campos de plano, de módulo e de nicho, e a autorização do estudo de caso.

**O que ficou pendente:**
1. **O formulário v1.0 na raiz deste projeto** foi apagado a pedido do usuário (03.11.2026), e o `novo-site` volta a reconhecer o projeto vazio (`ferramentas/novo-site.mjs`, `DO_COMECO`). A cópia do repositório do Atlas (`comercial/atlas--formulario-briefing.html`) segue lá até a troca pelo 2.0.
2. **A taste-skill como leitura** **Resolvido em 03.11.2026** (seção 14): os arquivos não se copiam; K7 e K8 entraram em `11-anti-ia.md`. Antes: (`references/tells.md`, `critique.md`): não foi copiada ao kit; fica a indicação em `claude/ferramental.md`, seção 5.
3. **Levar ao repositório do Atlas** e registrar em `documentacao/atlas--decisoes.md`, com as seções 12 e 13 deste arquivo. **Resolvido em 03.11.2026** (seção 14): o kit em `/Users/Matheus/atlas-digital/producao/` e as decisões em `documentacao/atlas--decisoes.md` de `/Volumes/Matheus/Projetos/atlas-digital/`, sem commit.

## 14. Registro de 03.11.2026, à noite: as pendências decididas pelo usuário

**A origem.** As respostas do usuário à lista de pendências de 03.11.2026 (A1 a A4, B1 a B6, C1 a C5), com a regra: o que é só do site do Atlas sai do kit.

| Pendência | A decisão | O que mudou |
|---|---|---|
| A1, o Figma | "principalmente no design inicial dentro dos projetos, para que você entenda como está o design"; obrigatório em todo tipo de design | `../01-roteiro-da-sessao.md`, etapa 4, passo 6, e as portas da mesa e do celular da etapa 6; `../claude/commands/direcao-de-arte.md`; `modelos/identidade.md` ("Arquivo do Figma"); `../claude/prompt-modelo.md` |
| A2, o repositório principal | "Faça isso, ao repositório principal" | O kit levado a `/Users/Matheus/atlas-digital/producao/`, onde ele é mantido no git; o registro em `documentacao/atlas--decisoes.md` de `/Volumes/Matheus/Projetos/atlas-digital/`, a única cópia com essa pasta. Nenhum commit |
| A3, o formulário | "Troque para o novo formulário" | `comercial/atlas--formulario-briefing.html` do repositório principal trocado pelo 2.0 |
| A4, a taste-skill | Usar só se não houver conflito futuro | Os arquivos não se copiam; K7 e K8 em `11-anti-ia.md` |
| B1, a base compilada | "Caso sejam preferíveis para uma melhor produção" | Build e export sem erro, numa cópia do exemplo; no exemplo, o `sitemap.xml` vazio e o `llms.txt` com o nome e o selo, como manda a base; no modo cliente, 5 páginas no mapa e o `llms.txt` inteiro |
| B2, a cópia decorativa | "Retire, pois estamos focados no CSS, no caso Tailwind CSS" | `../gestos/components/ui/spell/`: a onda, a tarja e o brilho levam a cópia por `before:content-[attr(data-texto)]`; no texto que o robô lê, cada palavra uma vez (conferido no build) |
| B3, o `aVista` | — (não pedia login) | `../gestos/components/ilhas/controle-do-movimento.tsx` |
| B4, o nível | "seria nível os sites como o Awwwards, o Apple seria apenas para o site principal do Atlas" | `19-o-padrao-atlas.md`, seção 4.2, reescrita; o texto do nível Apple segue no histórico do git de `/Users/Matheus/atlas-digital` (commit `77c31f0` e anteriores) |
| B5, a entrada e o rodapé | "Analise e veja se é necessária" | Não é: 96 px de margem contra 60 px de deslocamento; a regra, no comentário de `../base/app/globals.css` |
| B6, os 10 s | "Mantenha o limite para 10s" | `09-movimento.md`, seção 14, item 5, sem mudança |
| C1, as passivas | "analise se isso é bom no geral ou é IA Slop, caso seja, retire" | A passiva do objeto fica; a cota sai (`09-movimento.md`, seção 14; `../qualidade/regua/conferir-passivas.mjs`: a cobertura vira aviso, e o autoteste confere os treze casos) |
| C2, a busca | "Sim, tudo no nome do cliente" | `21-busca-e-ias.md`, seção 9, item 2; `10-texto-e-conteudo.md`, seção 10 |
| C3 a C5, o site do Atlas | "pode retirar da pasta produção" | As pendências do site saíram desta seção 5 e das seções 9 e 10, para `atlas--pendencias-do-site.md`, na raiz de `/Users/Matheus/atlas-digital` |

**Um defeito achado na conferência.** O site recém-criado pelo `novo-site` reprovava 2 dos 11 testes de unidade, também com o kit anterior a esta rodada (conferido no `HEAD` de `/Users/Matheus/atlas-digital`): `testes/lib.test.ts` esperava o domínio e o nome de fábrica (`exemplo.com.br`), e o `novo-site` grava os da ordem. Os testes passaram a ler `conteudo/negocio.ts`; a base e o site novo aprovam 11 de 11.

**O que não saiu, e por quê.** As pendências da sociedade (o contador, o CNPJ, o advogado, a Presença, a Hostinger) seguem na seção 5: travam a publicação de todo site de cliente. Também ficam no kit as citações do site do Atlas como origem de uma regra ("medido no site do Atlas") e `../referencias/atlas/`, o código de estudo: são a prova das regras, e não pendências.

## 15. Registro de 04.11.2026: o prompt sem campos e o CSV

**A origem.** Pedidos do usuário de 04.11.2026: o papel de "engenharia de software e arquitetura de sistemas com foco em web design"; "reescreva o prompt sem campos e aceite CSV", com o caminho do arquivo como único campo, e "veja bem, pelo formulário, o que pode ou não pode retirar".

| O que mudou | Onde |
|---|---|
| O papel: engenheiro de software sênior e arquiteto de sistemas web, com foco em design de sites, preso ao tamanho do plano e à regra de abstração do kit | `../claude/prompt-modelo.md` (1.1); `../claude/estudo-de-prompts.md`, seção 2 |
| O prompt 2.0: um só campo, o caminho do formulário (PDF ou CSV); o resto vem do formulário ou tem padrão fixo (quem conduz, pelo git; quem aprova, pela regra do kit; a parada na etapa 4; o Figma do formulário, ou criado) | `../claude/prompt-modelo.md`, com a tabela "O que o prompt não pergunta" |
| O nicho na capa e o desenho no Figma no Bloco 6, no formulário e no modelo; o CSV de formulário digital, com o número do bloco em cada pergunta e em UTF-8 | `modelos/formulario-de-briefing.html`; `modelos/briefing.md`; `../exemplo/briefing.md` |

**Conferido:** o `novo-site` gera o site de exemplo com e sem briefing, sem erro.

## 16. Registro de 04.11.2026, à tarde: a direção de marca do cliente e a imagem ilustrativa

**A origem.** Pedido do condutor, Matheus Castro Oliveira de Luna Garcia, no site da Andreia Meireles: refazer o site considerando a direção de marca que a cliente usa (o kit do Canva "Coleção Nutri") e o logotipo dela; analisar a fundo antes de construir; ao fim, atualizar o Canva com o principal; "Você pode alterar e criar imagens, mas deixe indicado dentro dela, inclusive, você tem minha permissão para adicionar isso dentro da esteira de produção".

| O que mudou | Onde |
|---|---|
| O passo da direção de marca que o cliente já tem: separar o que é dele do que é do modelo; ler o kit inteiro; conferir contra a norma; o logotipo como fonte da peça-assinatura; o relatório; devolver ao Canva o principal, depois da aprovação | `04-direcao-de-arte.md`, seção 3, passo 3.1 |
| A exceção à imagem de IA: a imagem ilustrativa marcada dentro dos pixels, só natureza-morta, nunca pessoa, corpo, resultado ou o lugar, registrada, e trocada pela foto real | `08-imagem-e-fotografia.md`, seção 2.1 |

**Conferido:** a CFN 856/2026, art. 69, §§ 2º e 4º, lida no DOU de 28.04.2026 (o texto salvo no projeto da cliente): veda resultado "gerado por IA" e "imagens de pessoas geradas por IA"; a natureza-morta marcada fica fora dos dois. A regra de 12.09.2026 continua valendo para o site de exemplo e para tudo o que não cumpre as cinco condições.

## 17. Registro de 08.11.2026: a reforma da esteira

**A origem.** O site de Andreia Meireles, feito com este kit, saiu "liso, enxuto, sem atrativo" e foi reprovado (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`). Em 08.11.2026, o condutor, Matheus Castro Oliveira de Luna Garcia, mandou reformar a esteira, com diretrizes que mandam sobre qualquer regra antiga do kit:
- a esteira não pode ser limitante; tem de ser criativa;
- o catálogo anti-IA muda de função: "Não se pode apenas retirar, mas melhorar";
- os críticos ficam o mais justos possível;
- as referências são fonte da direção ("Está errado dizer que as referências não são fonte de direção"); a Apple deixa de ser referência ("não se inspire na Apple, e sim nos melhores sites dentro do Awwwards, sempre"); o repertório vai além do Awwwards; o júri do Awwwards continua sendo a régua das avaliações; o "menos é mais" se faz bem-feito;
- a direção de arte visual é a etapa primordial;
- ficam a lei (a norma do conselho, a LGPD, as licenças, a acessibilidade) e a privacidade.

**Os estudos** estão em `../estudos/`: o diagnóstico (`2026-11-08-por-que-o-site-saiu-simples.md`), os sete estudos da reforma (o anti-IA e os críticos; as referências e o "menos é mais"; a cor e a harmonia; a imagem e a qualidade; a direção de arte e a tipografia; os limitadores e a condução; o repertório de ícones e de ilustrações) e a matriz de maturidade, fixada antes das mudanças para medir a melhora (`2026-11-08-matriz-de-maturidade.md`).

**As seis integrações,** cada uma com o seu registro (cada mudança, o arquivo e a seção, o antes e o depois, o item do estudo, o que não se aplicou e por quê):

| Integração | A frente | Os arquivos | O registro |
|---|---|---|---|
| 1 | O processo e a direção de arte: a direção como a etapa principal, desenhada em telas-chave e aprovada num caderno antes do código; o roteiro novo (as sub-etapas N1 a N9); a escala fixa; a ponte da identidade ao código | `00-principios.md`, `01-processo.md`, `02-briefing.md`, `03-planos.md`, `04-direcao-de-arte.md`, `05-tipografia.md`, `07-composicao.md`, `10-texto-e-conteudo.md`, os modelos da esteira; `../00` a `../04`; `../claude/`; o `README.md` e o `CLAUDE.md` do kit | `../estudos/2026-11-08-integracao-1-processo.md` |
| 2 | A cor, a imagem, o movimento e a tecnologia: o método da paleta e as emendas; o banco como repertório e a ampliação por IA; o movimento e o 3D como material da direção, com as receitas; a lista aprovada única | `06`, `08`, `09`, `13`, `14-funcionalidades/`, `15`, `16`, `17`, `18`, `21`, `nichos/`; `../componentes/`, `../gestos/`; ferramentas da base | `../estudos/2026-11-08-integracao-2-cor-imagem-movimento.md` |
| 3 | A avaliação: o anti-IA que troca, os três críticos e a régua do júri, as referências como fonte da direção, as três réguas novas | `11`, `12`, `19`, `20`, `99`, `README.md`; `../qualidade/` (a régua incluída); `../referencias/` | `../estudos/2026-11-08-integracao-3-avaliacao.md` |
| 4 | O repertório: o arquivo novo **`22-repertorio.md`**, livre para consulta, em dez temas (ícones, paletas, movimento e animação, fotos e vídeos de banco, ilustrações, fontes, ferramentas de UI e UX, inspiração além do Awwwards, mockups e 3D), com a licença, a conta, o pacote, o uso e o cuidado para não parecer genérico | `22-repertorio.md` | `../estudos/2026-11-08-integracao-4-repertorio.md` |
| 5 | O código que sobrou: a escala gerada da direção (`app/escala.ts` → `npm run escala` → `app/escala.css`), o h1 único e a grade de 12 colunas na base; o `sharp` em `devDependencies`; o `exportar-direcao.mjs` do caderno e o `fotografar.mjs` a dpr 2 e 3; a conferência do ambiente com o Figma opcional e a lista de instalação; o `novo-site` com os dois marcos do rascunho e o registro de licenças; o `portar-regua` com as três réguas novas; o modelo de licenças; o Real-ESRGAN e o SSIMULACRA 2 na lista de instalação; o "Reduzir movimento" na ilha de pausa; e, depois das outras integrações, os documentos que o código deixou desatualizados e os módulos | `../base/`, `../ferramentas/`, `../gestos/`, `../modulos/`, `modelos/licencas-de-imagem.md`, `../claude/ferramental.md`; depois, `../03-da-identidade-ao-codigo.md`, `../01-roteiro-da-sessao.md`, `../02-ordem-de-producao.md`, `05`, `07`, `11`, `13`, `../qualidade/02-regua.md`, `../qualidade/11-design-e-anti-ia.md`, `../qualidade/regua/` (a conferência da escala), `../claude/` | `../estudos/2026-11-08-integracao-5-codigo.md` |
| 6 | A voz e a fidelidade, depois dos dois avaliadores independentes do kit novo: a voz do site de cliente é a do cliente, fixada na folha de voz do caderno (o tom, os eixos, as frases dele, a pessoa, o que nunca se diz), dentro da norma, sem superlativo sem prova, em linguagem clara, com a LGPD e o CDC, e o crítico de direção de arte a confere contra a folha; o registro impessoal fica no site do Atlas. A conferência de fidelidade das âncoras, do esboço [NV] à ferramenta `conferir-fidelidade.mjs`, com autoteste (24 de 24). O teste com o público, sem acesso, com o motivo e o substituto, e o júri simulado que não o substitui por inteiro | `00-principios.md` (seção 8), `01-processo.md`, `04-direcao-de-arte.md` (passos 1.1, 6.1, 6.3, 6.4, 10 e seção 7), `10-texto-e-conteudo.md` (seções 1, 4, 7 e 13), `14-funcionalidades/` (README, `01`, `06`), `nichos/` (os doze e a seção 3.10 do README), `modelos/identidade.md` (seção 1.2, nova), `modelos/claude-do-projeto.md`, `modelos/conteudo.md`; `../qualidade/02-regua.md`, `10`, `11`, `modelos/relatorio-de-qa.md`, `regua/sondas.mjs` (o comentário); `../01-roteiro-da-sessao.md`, `../03-da-identidade-ao-codigo.md`, `../04-construcao.md`; `../base/ferramentas/conferir-fidelidade.mjs` (nova), o `README.md` dela, `../base/README.md`, `../base/package.json` (`npm run fidelidade`); `../claude/commands/` (`conteudo`, `construir`, `direcao-de-arte`); `../modulos/README.md`; `../exemplo/` | `../estudos/2026-11-08-integracao-6-voz-e-fidelidade.md` |

### 17.1 · A avaliação (a integração 3)

| O que mudou | Onde |
|---|---|
| O catálogo anti-IA como sinal que se diagnostica e se troca: o princípio 9, a ficha da troca (o diagnóstico e a função, duas ou três substituições, a escolhida pelos quatro filtros), a proibição de retirar sem substituir, salvo com a prova de elevação, e o catálogo de substituições das 102 marcas | `11-anti-ia.md`, seções 2, 4 (passo 6), 5 e 5.11 |
| As marcas revistas: T2, T5, T7, T8 (a marca é a omissão, e não o recurso), C9, C12, C14 e C15 (a fonte corrigida, a caixa fria sobre a pele, a névoa medida), C1, C2, C3 e C7 (a origem material libera), a cor do logotipo do cliente nunca conta como marca, M8 (só o sequestro da rolagem), I1 (a foto de banco crua; as exceções do repertório e da ilustração transformada), D4 (o traço acertado ao texto), P7 (o piso do júri) | `11-anti-ia.md`, seções 5 e 6 |
| As referências premiadas como fonte da direção; o quadro de referências e a ficha; da referência à decisão própria, sem cópia (a Lei 9.610/1998); as plataformas, apontadas para o repertório | `12-inspiracao-e-referencias.md`, seções 1, 2, 6.1 e 6.2; `22-repertorio.md`, seção 9 |
| O "menos é mais" premiado (a redução com elevação, os seis princípios) e o júri como gabarito, com as faixas e a calibração: os Sites do Dia de saúde de ~7,1 a ~7,7; 8 em tudo é nível de Site do Ano; o piso de 6,5; a meta do rascunho de 7,5 | `12-inspiracao-e-referencias.md`, seções 3.6 e 3.7; `../qualidade/11-design-e-anti-ia.md`, seção 11.2; `../qualidade/14-ciclo-de-qa.md`, seção 3 |
| O alvo nos premiados e o piso no Atlas; a Apple fora como modelo; o mapa de valor no lugar das três estratégias fechadas; os três críticos de fora, sem o "Não elogie"; o plano decide a quantidade, nunca a técnica | `19-o-padrao-atlas.md`, seções 1, 4, 4.2, 5, 8.4 a 8.6 e 9 |
| A série corrigida com o momento de cada cena, nunca com o vazio; a cota do gesto de marca fora | `20-repeticao-dentro-do-site.md`, seções 2.1, 3 e 6 |
| Os três críticos (o de IA e o de qualidade, em duas instâncias; o painel de direção de arte, em três, às cegas e calibrado), a rubrica ancorada nas notas reais, o protocolo das capturas a densidade 2, os recortes 1:1 e a tira de quadros, a direção aprovada (o caderno) e a lista "Decidido" como referência fixa, os textos prontos | `../qualidade/11-design-e-anti-ia.md`, seção 11 |
| O Impeccable 4.8.0, com o pacote conferido por SHA-256 (a instalar); o que ele cobre e o que não cobre; o uso ao lado dos críticos | `../qualidade/15-revisao-do-impeccable.md`, seções 1.1 a 1.3, 2 e 7 |
| Três réguas novas, com autoteste: a da imagem (falha acima de 1,25× a densidade 2), a da cor (só aviso) e a da escala (falha fora da escala) | `../qualidade/02-regua.md`, seções 13 a 15; `../qualidade/regua/` |
| A nota do júri e as réguas novas na porta do rascunho e no aceite | `../qualidade/14-ciclo-de-qa.md`, seções 3 e 10 |
| Os modelos: as fichas da troca e a nota do painel no relatório de QA; a lista de publicação | `../qualidade/modelos/` |

**As decisões antigas revistas nesta frente** (REVISTO em 08.11.2026, pelo condutor): o "calibram o ofício, nunca a direção" (08.10.2026); o nível Apple (03.11.2026, agora só no site do Atlas, e nunca como modelo de estilo); a vitrine do Atlas como teto; o crítico de fora único, "duro" e sem elogio (09.10.2026); as três estratégias de cor como cardápio (09.10.2026); a inversão do valor a cada duas ou três cenas; a tabela da técnica por plano (09.10.2026); a cota do gesto de marca.

### 17.2 · Os quadros "DEPENDE DOS SÓCIOS", de toda a reforma

Onde a reforma mexe no que a ata v3.0 decide, a regra nova da esteira vem com o quadro "DEPENDE DOS SÓCIOS", com o texto da ata e a frase "até a revisão da ata pelos três sócios, vale o texto da ata nos contratos em curso". A esteira não altera a ata (princípio 13); a divergência está registrada em `13-tecnologia-e-estrutura.md`, seção 9.1, na forma da tipografia do site do Atlas.

| Onde | O tema (a ata v3.0) | A integração |
|---|---|---|
| `00-principios.md`, seção 9 | A linha "Movimento" de cada plano (IV.2.1) | 1 |
| `00-principios.md`, seção 14 | A regra 2 das Diretrizes de Design Premium, o espaço (V.1) | 1 |
| `01-processo.md`, etapa 0, e seção 3 | O rascunho de 24 horas e o relógio (IV.4) | 1 |
| `04-direcao-de-arte.md`, seção 2 ("O tempo") | O relógio (IV.4) | 1 |
| `../01-roteiro-da-sessao.md`, seção 3 | O relógio (IV.4) | 1 |
| `../00-do-pedido-ao-site.md`, seção 6 | A rolagem com inércia (V) | 1 |
| `modelos/claude-do-projeto.md` (depois da tabela "O projeto"; "Só o escopo do plano"; as Diretrizes) | O relógio (IV.4); o movimento por plano (IV.2.1); a regra 2, o espaço (V.1) | 1 |
| `02-briefing.md`, seção 1 | O prazo (IV.4) | 1 |
| `03-planos.md`, depois da tabela da seção 2, e seção 10 | O movimento por plano (IV.2.1) e o prazo (IV.4); as horas e o preço (IV.2 e IV.3) | 1 |
| `07-composicao.md`, seção 3 | Os tokens de espaço (V.1, regra 2) | 1 |
| `10-texto-e-conteudo.md`, seção 11 | O slogan e as 24 horas (IV.4) | 1 |
| `09-movimento.md`, seção 4 | A linha "Movimento" de cada plano (IV.2.1) | 2 |
| `09-movimento.md`, seção 5, item 8 (e a 15.3) | A rolagem com inércia (V) | 2 |
| `13-tecnologia-e-estrutura.md`, seção 9.1 | A inércia (V), o movimento por plano (IV.2.1), a regra 2 (V.1) e o rascunho de 24 horas (IV.4), na mesma reunião | 2 |
| `nichos/README.md`, seção 3.5 | A rolagem com inércia (V) | 2 |
| `11-anti-ia.md`, seção 5.5, a M8 | A rolagem com inércia (V) | 3 |
| `12-inspiracao-e-referencias.md`, seção 4, lição 3 | A rolagem com inércia (V) | 3 |
| `19-o-padrao-atlas.md`, seção 4.2 | A rolagem com inércia (V) | 3 |
| `19-o-padrao-atlas.md`, seção 9 | A linha "Movimento" de cada plano (IV.2.1) | 3 |

A integração 4 não escreveu quadro: o repertório não toca a ata. **Os itens para a próxima reunião dos três sócios:** o rascunho de 24 horas (IV.4), a linha "Movimento" de cada plano (IV.2.1), a rolagem com inércia (V), a leitura da regra 2 das Diretrizes (V.1), as horas de sócio e o preço (IV.2 e IV.3), o crédito "Site: Atlas Digital" no rodapé; e, fora da ata, as licenças pagas que dispensam o crédito para todos os sites e as assinaturas dos editores (os registros das integrações 1, 2 e 4).

**Conferido, nesta frente:** as três réguas novas passaram nos autotestes (10, 14 e 22 casos) e rodaram, só lendo, no site de Andreia Meireles servido na porta 3100, com os números do diagnóstico (a capa ampliada 2,25× a densidade 2; seis fundos e cinco cortes secos no Início, com um salto duplo; o h1 em cinco tamanhos entre as seis páginas).

### 17.3 · O código (a integração 5)

| O que mudou | Onde |
|---|---|
| A escala fixa da direção gerada, e não escrita à mão: a direção escreve o caráter em `app/escala.ts`; `npm run escala` grava `app/escala.css` (os oito papéis em `clamp()`, os ajustes e as recusas da seção 6.0); o `prebuild` e o `pronto` recusam a folha que não confere; 7 testes. O h1, o h2, o h3 e o display na folha global; os tamanhos de fábrica do Tailwind fora; os nomes antigos como apelidos | `../base/app/escala.ts`, `escala.css`, `globals.css`; `../base/lib/escala.ts`; `../base/ferramentas/gerar-escala.mjs`; `05-tipografia.md`, seção 6.0; `../03-da-identidade-ao-codigo.md`, seção 3 |
| A exceção do título de rótulo (o rodapé: `<h2>` com `text-rotulo`, pela WCAG 1.3.1) | `05-tipografia.md`, seção 6.0, item 4; `../base/components/rodape.tsx` |
| A grade de 12 colunas (`grade`, `sangria`, `conteudo`, `subgrade`), com as medidas em tokens; a receita anterior deixava 68 px de margem no celular, corrigida | `../base/app/globals.css`, `identidade.css`; `07-composicao.md`, seção 2; `../03-da-identidade-ao-codigo.md`, seção 3 |
| O caderno exportado pela base (`npm run direcao`), por um servidor local: pelo `file://`, a conferência da escala não lia as folhas e aprovava sem conferir; agora ela reprova (o caso g) | `../base/ferramentas/exportar-direcao.mjs`; `../qualidade/regua/conferir-escala.mjs`; `../qualidade/02-regua.md`, seção 15 |
| As capturas pelo protocolo da qualidade (dpr 2 e 3, PNG, cenas, quadros, vídeo) | `../base/ferramentas/fotografar.mjs`; `../qualidade/11-design-e-anti-ia.md`, seção 11.3 |
| O `sharp` 0.35.5 na base; o SSIMULACRA 2 (pelo `jpeg-xl`), o Real-ESRGAN e o ffmpeg do Playwright na lista de instalação, instalados na máquina do Atlas | `../base/package.json`; `13-tecnologia-e-estrutura.md`, seções 4 e 10.0; `../claude/ferramental.md`, seção 1.1 |
| A conferência do ambiente sem o Figma como bloqueio, com o "falta, instalável"; o `novo-site` com o prazo do caderno e os dois marcos do rascunho (o da regra e o da ata, com o quadro DEPENDE DOS SÓCIOS mantido), o registro de licenças e a escala marcada; o `portar-regua` com as três réguas novas | `../ferramentas/`; `../01-roteiro-da-sessao.md`, etapa 2 e seção 3; `../02-ordem-de-producao.md` |
| O "Reduzir movimento" na ilha de pausa, só para a visita | `../gestos/`; `09-movimento.md`, seção 15.3, item 7 |
| Os módulos nos papéis da escala, com o h1 sem classe | `../modulos/agenda/`, `../modulos/formulario/` |

O registro da seção 12 (03.11.2026: o Figma obrigatório e a conferência que o acusa) fica como estava: é registro datado; o Figma opcional e a conferência corrigida estão na linha acima.

## 18. Registro de 10.11.2026: a percepção premium

**A origem.** O estudo de criatividade, usabilidade e percepção premium dos sites da esteira, pedido pelo condutor, Matheus Castro Oliveira de Luna Garcia, com o site da Andreia Meireles em espera e usado só como referência do diagnóstico (`../estudos/2026-11-10-percepcao-premium/`: `00-relatorio.md`, a síntese; `01-conceitos.md`, `02-animacoes.md`, `03-fundos.md`, `04-percepcao-e-lacunas.md`). Em 10.11.2026, o condutor decidiu aplicar as propostas a esta cópia do kit (como na reforma de 08.11.2026), fixar a folha de borda inteira do celular entre 400 e 500 ms e corrigir os três números que divergiam da fonte.

**O que entrou, e onde:**

| O que mudou | Onde |
|---|---|
| Os tokens de movimento num lugar só: as 13 curvas, as durações por tipo e por tamanho (mesa e celular), a folha de 450 ms (a faixa de 400 a 500) e a pequena de 200 ms, os gestos da base, as escalas, os deslocamentos, o desfoque, o passo e o movimento reduzido "menos e mais suave, não zero"; as utilidades `ease-mov-*` | `../base/app/movimento.css` (novo), importado em `../base/app/globals.css` |
| Os mesmos valores para as ilhas: as curvas, as 11 molas no formato do Motion (sem importar o Motion), `escalaDePressao()`, `duracaoPorDistancia()`, `passo()` e `atrasoDoItem()` com o teto pela frequência | `../base/lib/movimento.ts` (novo) |
| A base sem curva escrita à mão: a revelação, o marca-texto e a troca de página pelos tokens (antes, `cubic-bezier(0.05, 0.7, 0.1, 1)` por extenso em três regras); a troca de página a 300 ms no celular, como manda `09`, seção 11 (antes, 400 ms em toda largura) | `../base/app/globals.css`, seções 1 a 3 do movimento |
| O teste dos tokens: as curvas do CSS iguais às do TypeScript, a saída entre 0,7 e 0,8 da entrada, a folha, o reduzido, o teto do escalonamento e nenhuma `cubic-bezier(` nos CSS de `app/` fora do `movimento.css` (7 testes; a base, 25 de 25) | `../base/testes/movimento.test.ts` (novo) |
| As curvas dos gestos pelos tokens da base, com a reserva para os sites anteriores | `../gestos/app/gestos.css` |
| Os três números corrigidos: a curva `0.2, 0, 0, 1` é a "standard" do Material 3, e não a "emphasized"; as molas do Material 3 são de ζ 0,9 com a rigidez de 1.400, 700 e 300 (o kit citava 0,8 e 380, sem conferência); o escalonamento fica em 40 ms, com o teto pela frequência e só os seis primeiros | `09-movimento.md`, seções 2 e 3; `../claude/skills/review-animations/SKILL.md` |
| A curva pelo ponto de partida (os conflitos C3 e C4); a seção nova dos tokens por contexto, da coreografia com teto, do reduzido, do gesto 1:1 e do elástico, do `layoutId` com freio e da atualização otimista só no que se desfaz | `09-movimento.md`, seções 3 e 16 (nova) |
| O tipo de capa, um por rota, entre seis; o fundo com uma tarefa escrita | `04-direcao-de-arte.md`, passo 4 |
| A capa do celular desenhada na N4; o teste de memória de 5 s; a tira das aberturas; as telas do pico e do fim de cada fluxo; a complexidade da primeira tela; a sessão de fotos planejada pelas telas | `04-direcao-de-arte.md`, passo 6.1 |
| Os originais como portão da N1 | `08-imagem-e-fotografia.md`, seção 3 |
| As perguntas práticas do cliente no briefing, como exceção ao "a dor serve à direção, e não ao texto" | `02-briefing.md`, bloco 6 |
| As perguntas práticas no texto e o teste da troca de nome; a confirmação que não diz "feito" antes da resposta do servidor | `10-texto-e-conteudo.md`, seções 8 e 8.1 (nova) |
| O fundo com uma tarefa e os oito sistemas, com os acervos abertos | `06-cor-forma-e-superficie.md`, seções 9 e 9.2 (nova) |
| Os tokens no código e os três recursos de CSS (`text-box-trim`, `sibling-index()`, `position-anchor`), sempre com a reserva | `13-tecnologia-e-estrutura.md`, seção 3.9, itens 6 e 7 |
| A checagem da percepção premium, 20 itens, como o item 12 da porta do rascunho (o item 3 é aviso até a calibração) | `../qualidade/11-design-e-anti-ia.md`, seção 12 (nova); `../qualidade/14-ciclo-de-qa.md`, seção 3; `../01-roteiro-da-sessao.md`, etapa 7 |
| Os acréscimos às sub-etapas N1 a N8 | `../01-roteiro-da-sessao.md`, etapas 4 e 6 |

**Conferido:** `npm test` na base, 25 de 25; `npm run build` da base sem erro, com os tokens, a revelação e a troca de página pelas variáveis no CSS compilado e o bloco do movimento reduzido presente. Nenhuma `cubic-bezier(` em `../base/app`, `../base/components` e `../base/lib` fora do `movimento.css`.

**O que ficou de fora, e por quê:**
- **O repositório do Atlas.** Pelo `../CLAUDE.md`, o kit se mantém lá; esta mudança está só nesta cópia, como a de 08.11.2026, e volta ao Atlas pela troca da pasta.
- **A matriz das provas permitidas, nicho a nicho** (`nichos/<nicho>.md`): o roteiro pede a matriz na N1 de cada site, mas o conteúdo dos doze nichos não foi escrito (cerca de uma hora por nicho, pelo estudo).
- **Os conferidores da régua** para os itens 3, 9, 11, 12, 13 e 16 da checagem: até existirem, confere-se pela busca e pela captura (`../qualidade/11-design-e-anti-ia.md`, seção 12, "O que falta").
- **A tipografia pela altura de x** (`font-size-adjust` na fonte de reserva; o corpo dimensionado pela altura de x): proposta nos tokens de design do estudo, não entrou em `05-tipografia.md`.
- **Os modelos por fase** (Opus onde se julga, Sonnet onde se executa, Haiku onde se confere): opinião do estudo, sem medida; não entraram no kit.
- **As durações dos gestos** (`../gestos/app/gestos.css`: 800, 900, 200 e 300 ms) ficaram escritas: são da cena e do gesto, e não da interface; só as curvas passaram aos tokens.
- **Os modelos da esteira** (`modelos/identidade.md`: a coluna da tarefa do fundo e o tipo de capa no roteiro de cenas) não foram alterados.
- **Os 22 números que o estudo não conferiu na fonte** continuam marcados nos arquivos do estudo; nenhum deles entrou na norma como especificação.
- **O site da Andreia Meireles** não foi tocado.

**Corrigido na releitura do mesmo dia** (`../estudos/2026-11-10-limitantes/00-relatorio.md`, seção 1): a reserva com `cubic-bezier(` no `../gestos/app/gestos.css`, que o teste novo reprovaria num site com os gestos (a reserva saiu; o teste, com os gestos copiados para `app/`, 7 de 7); e a dependência circular entre os originais e a sessão planejada pelas telas (a N4 desenha com molduras provisórias, e o portão passa à aprovação do caderno: `08-imagem-e-fotografia.md`, seção 3; `04-direcao-de-arte.md`, passo 6.1; `../01-roteiro-da-sessao.md`, N1). Ficam a decidir ou a fazer os defeitos D3 a D8 da mesma seção.

## 19. Registro de 10.11.2026, à noite: o Next 16.4.5 e as metas da nota

A pedido do usuário ("você pode atualizar para mim o next? Altere as notas para que favoreçam a produção"), sobre os limitantes 2.1 e 2.2 de `../estudos/2026-11-10-limitantes/00-relatorio.md`.

**O Next, da 16.3.8 para a 16.4.5, na base** (`../base/package.json`, `../base/package-lock.json`, com `--save-exact`). A 16.4.1 corrige as duas falhas críticas de execução remota (GHSA-2464-fhr4-w9xw, GHSA-673q-mjm6-r5xr) e a alta (GHSA-p3m5-59mp-jv5r); a 16.4.5 corrige mais sete moderadas (as notas das versões no GitHub do Next). A 16.4.5 saiu em 03.11.2026 e cumpre a quarentena de 7 dias; a 16.4.6 (09.11.2026) ainda não. As notas da 16.4.0 não trazem mudança que quebre o App Router (a única descontinuação é o React 18 no Pages Router). **Medido na base:** `npm audit` sem nenhuma falha (antes: duas críticas e uma alta); `npm test` 25 de 25; o build estático e o de servidor sem erro; a régua do kit APROVA, com 0 falha e 2 avisos; o `server.js` do `standalone` responde 200 em `/`, `/servicos` e `/onde`. Conferidos de novo na 16.4.5: o `_global-error.html` do próprio Next (`../qualidade/05-ponta-a-ponta.md`) e o anunciador de rotas (`16-acessibilidade.md`). **Documentos:** `13-tecnologia-e-estrutura.md`, seção 1; `modelos/claude-do-projeto.md`; `../qualidade/03-estatica.md`. **O site da Andreia Meireles continua na 16.3.8,** porque está parado; a troca fica para quando ele voltar. **O defeito do `standalone` aninhado continua:** dentro deste repositório, o `server.js` sai em `.next/standalone/producao/base/`, pelo `package-lock.json` da raiz (limitante 2.7).

**As metas da nota, num lugar só** (`../qualidade/11-design-e-anti-ia.md`, seção 11.8, reescrita):
- uma meta por plano e por porta, com o 9 na nota Atlas mantido para o Completo na publicação e no caderno. No caderno e na publicação, a meta é 7,1 no Essencial e 7,35 no Profissional; no rascunho, 6,9, 7,1 e 7,3. O piso de 6,5 continua em toda porta, e nenhum critério pode ficar abaixo de 6,5;
- a margem do painel: a meta conta como atingida até 0,1 abaixo, no júri;
- o teto de rodadas: três no caderno, uma no rascunho e três por passe na construção e na etapa 9. A parada antecipada vem com duas rodadas seguidas de ganho abaixo de 0,1, e o envio com ressalva, no `decisoes.md`, fica entre o piso e a meta;
- no rascunho, o relógio não espera a nota: acima do piso, o rascunho vai ao cliente;
- o cegamento: o crítico dá só a nota do júri, e quem conduz a converte. A meta e a nota anterior do site saíram da seção 11.2 e da seção 3.7 de `12-inspiracao-e-referencias.md`, que os críticos leem.

**Documentos que apontavam para o 7,5 e agora apontam para a seção 11.8:** `../01-roteiro-da-sessao.md` (a N4 e a etapa 7); `01-processo.md`; `03-planos.md`; `04-direcao-de-arte.md` (passo 6.3); `12-inspiracao-e-referencias.md` (seção 3.7); `modelos/identidade.md`; `modelos/claude-do-projeto.md`; `../qualidade/14-ciclo-de-qa.md` (o item 11 e a publicação); `../qualidade/11-design-e-anti-ia.md` (a tabela da porta); os modelos do relatório de QA e da lista de publicação; e `../claude/commands/verificar.md`. O que revoga: o 7,5 do rascunho (de 08.11.2026), o 9 para todo plano e o "abaixo de 9, a rodada continua", sem teto (de 09.11.2026).

## 20. Registro de 10.11.2026, à noite: as correções dos limitantes de design

**O pedido do condutor** (Matheus Castro Oliveira de Luna Garcia), sobre o caderno `../estudos/2026-11-10-limitantes-de-design/correcoes-propostas.pdf`: "Você pode implementar todas [as] que envolvem apenas [a mim], o condutor, sem nenhuma restrição, mas [...] a parte que envolve os sócios e [Matheus Azevedo Abreu], quero deixar em stand-by."

**O que entrou.** As 96 correções foram propostas pela leitura da esteira contra o nível dos sites premiados: 61 limitantes e 35 lacunas (`../estudos/2026-11-10-limitantes-de-design/`, arquivos 00 a 03 e `correcoes/01` a `06`). Delas:
- **66 entraram inteiras;**
- **20 entraram em parte:** só a parte do condutor;
- **10 ficaram inteiras em espera,** sem mudança no kit.

A aplicação foi feita em seis lotes, e o registro de cada um, com a tabela do que mudou, os arquivos, as seções e a conferência, fica em `../estudos/2026-11-10-limitantes-de-design/correcoes/aplicacao/`:
1. a política de conteúdo e as peças de código;
2. os tokens, a régua e as ferramentas de medir;
3. o movimento e o desempenho;
4. a direção e o visual;
5. o processo e o júri;
6. as ferramentas e os comandos.

**As peças novas, em resumo:**
- **A política de conteúdo por técnica:** `base/politica.json`, `base/ferramentas/politica.mjs`, a pista e a autoconferência da régua.
- **A pasta `tecnicas/`:** as receitas que pedem pacote fora da base, com README e licenças.
- **A biblioteca da base:** a cena, o arraste, a contagem e o som (`base/lib/cena.ts`, `arraste.ts`, `contar.ts`, `som.ts`, com os testes); a chave do som e o controle do movimento; o pôster assado.
- **O preparo do vídeo:** `base/ferramentas/preparar-video.mjs`.
- **O ajuste do título:** `base/ferramentas/ajustar-titulo.mjs`.
- **O recorte de contorno sem rede:** `base/ferramentas/recortar-contorno.mjs`, com o Vision do macOS; o RMBG da BRIA fica vetado.
- **O teste de cinco segundos e o resumo dele:** `teste-de-cinco-segundos.html`, `resumir-teste.mjs`.
- **As réguas novas:** `conferir-zoom`, `conferir-camadas` e `conferir-complexidade`, e a calibração da régua dos quadros (`qualidade/regua/calibracao/`).
- **Os trechos de shader com licença:** `componentes/glsl/`, com `ferramentas/conferir-glsl.mjs`.
- **O estudo de referência em movimento:** `ferramentas/estudar-referencia.mjs`.
- **Os modelos:** a folha de luz, a ficha da ousadia, o briefing anônimo e as miniaturas.

Nenhuma dependência nova em `base/package.json`.

**Medido por quem conduziu, depois dos seis lotes, na base:**
- `npm test` 59 de 59 (antes: 25 de 25);
- `npx tsc --noEmit` sem erro;
- o build estático e o de servidor sem erro;
- a régua do kit APROVA, com 0 falha e 2 avisos, os mesmos de antes;
- o `server.js` responde 200;
- a política de referência continua igual no cabeçalho;
- `npm audit` sem nenhuma falha.

**O que não se mediu** (as razões estão nos registros dos lotes 2, 1 e 6):
- a codificação real de vídeo, porque esta máquina não tem o `ffmpeg` completo;
- o perfil Android, sem aparelho nem `adb`;
- a calibração da régua dos quadros com os pacotes de técnica: nenhum limite mudou;
- a autoconferência da política no Firefox e no WebKit;
- os protocolos do Figma e do Penpot, registrados e não executados.

As duas origens de shader marcadas [NV] (o psrdnoise e o código do W3C) se conferem antes do primeiro uso.

**O que ficou em espera** (30 itens: 13 dos sócios, 10 dos sócios e de Matheus Azevedo Abreu, 7 de Matheus Azevedo Abreu) está em `../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md` e `espera.pdf`. Onde a regra aplicada depende da parte em espera, o kit diz "Pendente de decisão" e o que vale até lá.

**Continua como estava:**
- o defeito do `standalone` aninhado quando o kit está dentro do repositório de um site (limitante 2.7 de `../estudos/2026-11-10-limitantes/00-relatorio.md`);
- o site de Andreia Meireles, que não foi tocado.

## 21. Registro de 10.11.2026, à noite: as etapas completas e o aprendizado do kit

**O pedido do condutor,** Matheus Castro Oliveira de Luna Garcia: "deixe completas as etapas, e adicione a parte de aprendizado para o kit. Esqueça a parte de inscrição no prêmio". A origem é a revisão das etapas depois do estudo do minimalismo (`../estudos/2026-11-10-minimalismo.md`). A inscrição em prêmio ficou de fora, por pedido. Cada regra nova mora num lugar só, e os outros documentos apontam para ela.

| Lacuna | O que entrou | Onde mora a regra |
|---|---|---|
| A volta do aprendizado ao kit | A etapa 14: a anotação durante o site, o fecho depois da publicação, os 30 dias no ar, as propostas ao condutor; o comando `/aprendizado`; a regra da anotação no `CLAUDE.md` do projeto | `../01-roteiro-da-sessao.md`, etapa 14; `modelos/aprendizado-do-kit.md` |
| O teste de uso com pessoas no site construído | O teste da tarefa: de três a cinco pessoas de fora, a ação principal, a hesitação repetida como S2 | `../qualidade/14-ciclo-de-qa.md`, seção 4, item 9; `../qualidade/modelos/teste-da-tarefa.md` |
| O navegador do júri | O item 10 da conferência manual (o Safari do Mac e o Firefox, por pessoa) e, na porta da mesa, a opção `--navegador=webkit\|firefox` do `fotografar.mjs` | `../qualidade/14-ciclo-de-qa.md`, seção 4, item 10; `../claude/ferramental.md`, seção 1.1 |
| A medida depois do ar | Os 30 dias da etapa 14, só com o que já existe: a régua no domínio, o relatório de acessos, o número dado pela cliente | `modelos/aprendizado-do-kit.md`, seção 3 |
| A entrega ao dono | O guia do dono, escrito, conferido no site publicado e entregue em PDF | `modelos/guia-do-dono.md`; `../01-roteiro-da-sessao.md`, etapa 12 |

**Os apontadores:**
- `01-processo.md`, etapas 11, 12 e 14 e seção 5;
- `../claude/commands/proxima-etapa.md`, `publicar.md` e `README.md`;
- `modelos/claude-do-projeto.md` e `modelos/README.md`;
- `../qualidade/modelos/README.md`, `checklist-de-publicacao.md` e `relatorio-de-qa.md`.

**A medida:**
- o `fotografar.mjs --navegador=webkit` capturou o Início da base a 1440 px e a dpr 2, inteiro e na primeira tela;
- o `--navegador=safari` recusa com a mensagem;
- o Firefox 157.0 do Playwright 1.64.0 não abre nesta máquina, nem num script mínimo ("Could not find profile folder"), e por enquanto o Firefox se confere por pessoa;
- o WebKit e o Firefox do Playwright foram instalados no cache do Playwright, com ~300 MiB cada.

**Em espera,** Pendente de decisão (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`, E1 a E4):
- o texto do pedido do titular no guia (Matheus Azevedo Abreu);
- o número de marcações aos 30 dias (Gabriel Ribeiro Ota Yida);
- quem apresenta o guia (Gabriel Ribeiro Ota Yida, com os sócios);
- uma contagem nova no servidor (Matheus Azevedo Abreu e os sócios).

## 22. Registro de 14.11.2026: o kit de 10.11.2026 no repositório do Atlas, e o que o site da Andreia Meireles mostrou

**O pedido** (o usuário, 14.11.2026): trocar a pasta `producao/` do repositório do Atlas pela cópia do site da Andreia Meireles, que é o kit de 10.11.2026 (a do Atlas era a de 04.11.2026), e deixá-la "100% utilizável".

**A troca.** A pasta antiga saiu inteira; a nova é a cópia do site, sem `node_modules`, `.next` e `.DS_Store` (o `npm ci` os refaz). O que só a antiga tinha:
- as cinco linhas não commitadas do `04-direcao-de-arte.md`, passo 3.1: a versão de 10.11.2026 já as traz, revistas (a imersão no lugar do plano de design, a paleta adaptada e a licença da fonte conferida). As alterações não commitadas foram guardadas, antes de apagar, em `material/trabalho/atlas-producao-nao-commitado--2026-11-14.patch`, no repositório do site da Andreia Meireles;
- a seção 15 do `09-movimento.md` (o commit `397e0e2`, a rolagem suave e a página que abre no topo, no site do Atlas): reintegrada na seção 15.3, como o bloco "No site do Atlas", porque a seção 15 do kit novo é a das receitas;
- `gestos/components/ilhas/controle-do-movimento.tsx`: saiu de propósito na versão de 10.11.2026, que o levou para `base/components/ilhas/` (seção 20).

**O que se corrigiu para o kit rodar** (os defeitos medidos no site da Andreia Meireles, `registros/aprendizado-do-kit.md` dele, e os achados da conferência dos caminhos):

| O defeito | A correção |
|---|---|
| O `.gitignore` da base sem `/.claude/settings.local.json` e `/.teste/`: as permissões locais iriam ao git no primeiro commit | As duas linhas em `base/.gitignore` |
| O Turbopack falhou no build do hPanel da Hostinger (o processo do PostCSS saía antes de conectar, no CSS do `next/font/local`) | A base com `next build --webpack` e `experimental.cpus: 1` (`base/package.json`, `base/next.config.ts`); a nota em `13-tecnologia-e-estrutura.md`, seção 1, e em `18-publicacao-e-manutencao.md`, seção 2.2, passo 4; a receita dos módulos acrescenta o `serverActions` ao mesmo `experimental` (`../modulos/README.md`) |
| A variável `SITE_HOMOLOGACAO` posta no hPanel não chegou ao build: o rascunho ficou sem o `noindex` | O `*.hostingersite.com` leva o `X-Robots-Tag: noindex, nofollow` pelo nome do endereço (`base/next.config.ts`; `18`, seção 2.2, passo 5) |
| O `nodemailer` 10.0.13 tem três avisos moderados (o `addressparser`), e o `npm audit --omit=dev` da porta não passa | A lista aprovada com o 10.3.1 (29.10.2026), o que o site da Andreia Meireles usa com o `npm audit` em 0 (`../modulos/README.md`, seção 3; `13`, seção 10.0; `14-funcionalidades/02-formulario.md`; `../claude/commands/construir.md`; `../CLAUDE.md`) |
| A régua reprovava o `noindex` de `/painel` como "site de cliente com noindex", quando o módulo o pede | Na régua portada, as páginas que os módulos marcam com `noindex` (`/painel`, `/cancelar/<código>`, `/agendar/confirmado`, `/contato/enviado`) falham sem ele, e não com ele (`../ferramentas/portar-regua.mjs`) |
| O `conferir-imagem.mjs --recortes`, rodado página por página, regravava o `recortes.json` com a última página | O arquivo soma as páginas; a mesma página e o mesmo perfil se trocam (`../qualidade/regua/conferir-imagem.mjs`) |
| O `contar-efeitos.mjs` só existia como texto da seção 3 do `20`, com os argumentos por posição | O arquivo na base (`base/ferramentas/contar-efeitos.mjs`, no índice de `base/ferramentas/README.md`), e a nota dos argumentos no `20` |
| O `atualizar-referencias.mjs` procurava o site do Atlas em `web/`, e ele está na raiz do repositório | Acha o site em `web/` ou na raiz; o commit do `ORIGEM.md` passa a ser o das pastas copiadas (`../ferramentas/atualizar-referencias.mjs`; `../ferramentas/README.md`) |
| O `/novo-site` descrevia o repositório do Atlas com `web/` e `ordens/`, e a cópia dele em `.claude/commands/` não existia | O texto com o site na raiz e `ordens/` criada com a primeira ordem (`../claude/novo-site.md`); a cópia em `.claude/commands/novo-site.md` do repositório do Atlas |
| O modelo da matriz de risco mandava salvá-la em `producao/qualidade/mapa-do-projeto.md`, dentro do kit, que não se edita por cliente | Em `registros/mapa-do-projeto.md`, como manda o `../qualidade/00-entender-o-projeto.md`, seção 9 (`../qualidade/modelos/README.md`) |

**A medida** (14.11.2026, no repositório do Atlas):
- `node producao/ferramentas/conferir-ambiente.mjs`: nada bloqueia;
- o `novo-site` com a ordem do exemplo, numa pasta temporária: o site criado, a régua portada; `npm ci` com 0 vulnerabilidade; `npm test` 59 de 59; o build estático (webpack) sem erro, com o `.htaccess`; a régua contra o `servir.mjs`: APROVA, 0 falha em 5 páginas, 2 avisos (os mesmos da base);
- o build de servidor (`SAIDA=servidor`) sem erro, com o `server.js` do standalone; com o `Host` `*.hostingersite.com`, a resposta leva o `X-Robots-Tag: noindex, nofollow`, e com o domínio, não;
- a régua portada de novo para um site de cliente (o da Andreia Meireles, no build de produção): `/painel` e `/consulta` APROVAM, 0 falha (antes, `/painel` falhava pelo `noindex`);
- o `conferir-imagem --recortes` rodado em `/andreia`, `/consulta` e `/andreia` de novo: 3 recortes no arquivo (antes, só os da última página);
- a conferência dos caminhos citados entre crases nos documentos do kit: fora de `estudos/` e `referencias/` (registros do que foi), só os trechos de código e os históricos apontam para o que não existe.

**O que ficou como estava,** porque é proposta e não defeito: as outras linhas do `registros/aprendizado-do-kit.md` do site da Andreia Meireles (as faltas, as contradições e o pedido do condutor de 13.11.2026 sobre o Lenis como padrão), que a etapa 14 leva ao condutor; e o estado "instalado com a coleta desligada" da Agenda, que o módulo não traz (o site da Andreia Meireles o escreveu em `lib/agenda/estado.ts`).

## 23. Registro de 14.11.2026, à noite: o site do Atlas no kit comum

**Decisão do condutor:** revogar as regras próprias do site do Atlas e mantê-lo no kit atual, com a estrutura, as fontes e as marcas constantes (`19-o-padrao-atlas.md`, seção 12; precedência no `CLAUDE.md` do kit).

**O que entrou no site** (sem mudar a estrutura nem o desenho):
- **Next 16.4.5** (as duas falhas críticas da 16.3.8; a 16.4.6 tinha 5 dias, fora da quarentena de 7) e todas as versões fixas, sem `^` (`13`, seção 10).
- **A troca de página por CSS** (`components/ilhas/entrada-da-pagina.tsx`, do kit), no lugar do `<ViewTransition>` em `app/(atlas)/template.tsx` (`13`, seção 3.7, regra 4; `15`, seção 5.15). As demos seguem com o delas.
- **"Reduzir movimento"** no rodapé (`components/ilhas/reduzir-movimento.tsx`, `lib/menos-movimento.ts`): obrigatório com o Lenis (`14-funcionalidades/01`, seção 15). As ilhas de script (pilha, luz do cursor, esfera, globo, inclinação, escada, montador, simulador, âncoras) leem a mesma preferência.
- **A régua do kit** em `ferramentas/regua/` (quadros, passivas, imagem, cor, escala, zoom, camadas, complexidade, pista da política); o teto de peso do Atlas saiu (`ORCAMENTOS.atlas = {}`), nas duas cópias, que seguem idênticas.
- **Os defeitos da seção B de `atlas--pendencias-do-site.md`** que eram do Atlas: recuos da área segura, `decodeURIComponent` protegido, o painel do menu sem `conteudo/site.ts`, os avisos de nova aba, a área de 44 px nas setas do simulador, o simulador sem consulta a cada 400 ms, uma só pausa na esfera, "costumam" fora de Dúvidas, `scrollbar-gutter` e `color-scheme`, a data do mapa do site.
- **A declaração de acessibilidade** (`/acessibilidade`, com o símbolo no rodapé; modelo do kit), com o que a régua mediu.
- **O quadro de referências do ramo** (`referencias/agencias-web.md`): a lacuna "nenhuma referência de agência web".

**Medido:** `npm run build` sem erro; a régua nas oito páginas do Atlas, 0 falha e 26 avisos; "Reduzir movimento" e a entrada conferidos no Chrome (o Lenis sai e volta; a página nova entra e abre no topo).

**Para os sócios (ata):** a ratificação, na ata v3.0, da revogação da V.1 e do veto à inércia no site do Atlas.

## 24. Registro de 15.11.2026: o calendário do cliente

**O pedido** (o condutor, 15.11.2026): "a rotina para lidar com os projetos de clientes [passa a ser]: 24 horas -> primeiro mvp/primeiro prototipo -> primeira checagem do cliente -> segunda checagem -> entrega final. Acho que essas etapas ainda não estão claras dentro da esteira". É a decisão dos três sócios de 11.11.2026 (o MVP em 24 horas; 15 dias, com a consulta ao cliente no quinto e no décimo dia), que o kit não trazia: nenhum documento falava em MVP, checagem ou 15 dias, e os quadros DEPENDE DOS SÓCIOS do relógio ainda mandavam seguir a ata (IV.4). O que a decisão deixou em aberto, o condutor fixou no mesmo dia: o relógio começa no **briefing completo**, e os dias são **corridos**.

**A regra, num lugar só:** `01-processo.md`, seção 3 (o calendário, as janelas de trabalho entre os marcos, o que desloca as datas e as mensagens ao cliente); o roteiro executável em `../01-roteiro-da-sessao.md`, seção 3.

**O que mudou, por arquivo:**

| Arquivo | A mudança |
|---|---|
| `01-processo.md` | O "Estado"; o método contado ao cliente (etapa 0); a porta da etapa 1 (o D0); a etapa 4 (a direção curta até H+12 e a completa até D+4); a etapa 8 (o MVP e as versões das checagens); a etapa 9 (as duas checagens como as duas rodadas); o prazo da etapa 11 (o D+15); a seção 3, reescrita |
| `../01-roteiro-da-sessao.md` | A etapa 2 (as cinco datas no `CLAUDE.md`), o prazo da etapa 4, as etapas 8 e 9 e a seção 3, reescrita |
| `04-direcao-de-arte.md`, `00-principios.md`, `03-planos.md`, `02-briefing.md`, `10-texto-e-conteudo.md`, `13-tecnologia-e-estrutura.md` | Os quadros DEPENDE DOS SÓCIOS do relógio (IV.4) passam a DECIDIDO; o prazo próprio da direção (2, 3 e 5 dias úteis) e a publicação em 7, 10 ou 15 dias úteis saem; o MVP por plano (`03-planos.md`, seções 3.7, 4.7 e 5.7); o slogan |
| `modelos/claude-do-projeto.md`, `modelos/briefing.md`, `modelos/formulario-de-briefing.html` | As cinco datas no `CLAUDE.md` do site; no Bloco 11, o canal do MVP e a forma das checagens, quem aprova pelo cliente, os dias em que ele não pode e a entrega final; a conferência do vendedor |
| `../02-ordem-de-producao.md`, `../00-do-pedido-ao-site.md`, `../ferramentas/novo-site.mjs` | O `briefingCompletoEm` como o D0; o `novo-site` escreve as cinco datas (e o nome da linha passa escapado na expressão regular) |
| `../claude/commands/` (`proxima-etapa`, `direcao-de-arte`, `publicar`, `rodada`) | A ordem no tempo; os dois tempos da direção; o modo `mvp` da publicação; as rodadas contadas por checagem |
| `14-funcionalidades/` (`README`, `05-agenda`, `08-peca-assinatura`), `../modulos/README.md`, `11-anti-ia.md`, `18-publicacao-e-manutencao.md`, `README.md` (o glossário), `../qualidade/` (`README`, `10`, `11`, `14-ciclo-de-qa`, `modelos/relatorio-de-qa`) | "O rascunho de 24 horas" passa a "o MVP de 24 horas" onde é a entrega das 24 horas, e a "o rascunho da segunda checagem" onde é a porta da etapa 7; a porta do MVP (a régua de acessibilidade e de conformidade) no ciclo de QA; o aceite por marco |

**A medida.** O `novo-site` com uma ordem de cliente de D0 em 15.11.2026, 14:30, escreveu no `CLAUDE.md`: o MVP até 16.11.2026, 14:30; a primeira checagem em 20.11.2026; a segunda em 25.11.2026; a entrega final em 30.11.2026. Com a ordem do exemplo, as linhas saem com "— (site de exemplo)". O calendário não foi cronometrado num cliente desde o D0: mede-se no próximo de cada plano (etapa 14).

**O que fica nos estudos.** `../estudos/` guarda as opções que os sócios tinham (a saída A e a B de 08.11.2026; a espera P9): são o registro do que se decidiu, e não se reescrevem. O índice dos quadros da seção 17.2 deste documento fica como foi escrito; os do relógio (IV.4) estão resolvidos por esta seção.

**Acréscimo do mesmo dia** (o condutor, 15.11.2026: "o MVP vai ser apresentado ao cliente no fim das 24 horas exigidas"): o MVP passa a ser apresentado ao cliente em H+24, numa chamada ou visita, por Gabriel Ribeiro Ota Yida com o condutor, e o vínculo fica com ele depois; o MVP fica publicado até H+23, com o roteiro da apresentação. Mudou em `01-processo.md` (o método, a etapa 8 e a seção 3, com as mensagens), em `../01-roteiro-da-sessao.md` (a etapa 8 e a seção 3), nos modelos (`claude-do-projeto.md`, `briefing.md`, o Bloco 11 do formulário), em `02-briefing.md`, no glossário, no `novo-site` e nos comandos `publicar` e `proxima-etapa`.

**Segundo acréscimo do mesmo dia** (o condutor, 15.11.2026: "não exatamente 24 horas, mas sim um dia inteiro para o desenvolvimento somente do MVP para entrega ao cliente"): o MVP deixa de contar as 24 horas no relógio. O dia seguinte ao briefing completo (D+1) é inteiro do MVP: a manhã, a direção curta e a rota; até o meio do dia, o caderno curto; a tarde, o conteúdo e o MVP; o fim da tarde, a régua, a publicação e o roteiro; o fim do dia, a apresentação ao cliente. A abertura do repositório e as normas ficam no D0, ao receber o material (ou no começo do D+1, se ele chega no fim do dia); a direção completa passa a D+2 a D+4, e a mesa, a D+3 a D+5. As horas (H0 a H+24) saíram de `01-processo.md`, `../01-roteiro-da-sessao.md`, `04-direcao-de-arte.md`, dos comandos e do ciclo de QA; "o MVP de 24 horas" passou a "o MVP", e "o MVP em 24 horas", a "o MVP no D+1", nos documentos de apoio; o slogan "Sua empresa online em 24h" fica, lido como um dia de trabalho (`10-texto-e-conteudo.md`, seção 11). O `novo-site` escreve a data do D+1, com a hora da apresentação a preencher.

## 25. Registro de 15.11.2026: o estudo de referências e a volta ao kit, como comandos

**O pedido** (o condutor, 15.11.2026, sobre as habilidades a criar: "Vejo o estudo-de-referencias e /levar-ao-kit interessantes, pois fazem estudos e atualizam o kit da producao"; e, à pergunta se as criava, "sim"). As outras propostas do mesmo dia (o painel de críticos, o fecho da rodada, o dia do MVP, a checagem, a recepção do briefing) saíram: os comandos das etapas já as cobrem (`/verificar`, item 10; `/construir`, N8; `/rodada`, passos 4 e 5; `/proxima-etapa`, passo 2; `/publicar mvp`; o `novo-site` com o `briefing.mjs`).

**A origem.** O site da Andreia Meireles fez cinco estudos de tema com scripts próprios (`material/trabalho/estudo-saude.mjs`, `estudo-pessoa*.mjs`, `refs-painel-*.sh`, lá), com as pranchas no ImageMagick, fora da lista de instalação; e a troca do kit de 14.11.2026 (seção 22) se fez à mão, com um conferidor de caminhos solto.

| O que | Onde |
|---|---|
| O comando `/estudo-de-referencias`: a pergunta, as fontes pela ordem de uso, o `estudar-referencia.mjs`, a pasta do estudo (`recortes/`, `fontes.md`, as pranchas), a leitura de cada referência, as propostas sem cópia e a parada do condutor | `../claude/commands/estudo-de-referencias.md` (novo); `../claude/README.md`; `12-inspiracao-e-referencias.md`, seção 6, "O estudo de um tema" |
| As pranchas: uma por tema, com a fonte embaixo de cada recorte, e o PDF; reprova o recorte sem arquivo ou sem linha no `fontes.md` | `../ferramentas/montar-pranchas.mjs` (nova); `../ferramentas/README.md` |
| O comando `/levar-ao-kit`, só no repositório do Atlas: o que entra (só o aceito), o patch antes, a mudança na fonte e a propagação, os caminhos antes e depois, a seção da rastreabilidade, o "Atualizado em", a prova pelo `novo-site` | `.claude/commands/levar-ao-kit.md` do repositório do Atlas (novo); `../claude/README.md`; `../claude/commands/aprendizado.md`, passo 4 |
| O conferidor de caminhos, com os registros históricos fora (salvo `--tudo`) e o código 1 quando falta caminho | `../ferramentas/conferir-caminhos.mjs` (nova, a partir do script da seção 22); `../ferramentas/README.md` |
| A numeração: o registro do calendário era a segunda seção 23; passou a 24 | esta página; `../README.md` |

**Medido:** as pranchas montadas com os recortes do estudo de painéis de 14.11.2026 (duas pranchas e o PDF), e reprovado o plano com um recorte inexistente (código 1); o `novo-site` com a ordem do exemplo, numa pasta temporária, levou o comando e as duas ferramentas ao site (apagado depois); os caminhos: 4 ausentes nos documentos vivos, todos de antes (`exemplo/identidade.md`: `producao/exemplo/direcao/`; `../qualidade/08-desempenho.md`: `ferramentas/orcamento-js.mjs`; `../qualidade/10-conteudo-normas-e-texto.md`: `ferramentas/og-distintos.mjs`; `../qualidade/15-revisao-do-impeccable.md`: `ferramentas/regua/medir-metade.mjs`), não corrigidos aqui.

## 26. Registro de 18.11.2026: o estudo do motionsites.ai e a sequência de quadros

**O pedido** (o condutor, 18.11.2026): "Quero que você dirija um estudo sobre sites dentro do motionsites.ai, cujo objetivo é compreender como eles utilizam da movimentação, 3D e derivados para desenvolver os sites que mostram dentro de seu catálogo. Com isso, faça com que o estudo agregue ainda mais a pasta de produção dentro do Atlas, e que seja viável fornecer sites desse mesmo tipo de qualidade premium para nossos clientes."

**O estudo:** `../estudos/2026-11-18-motionsites/00-relatorio.md`. O motionsites.ai é uma biblioteca paga de prompts, com o vídeo de pré-visualização de cada item; a amostra (28 itens, vistos uma vez como visitante, por causa dos termos) e as duas aulas públicas com o prompt inteiro deram seis famílias de técnica; as capturas e as pranchas ficam fora do git, em `material/referencias/motionsites-2026-11-18/` do repositório do Atlas.

| O que | Onde |
|---|---|
| A peça da sequência de quadros (a rolagem, o ponteiro, o arraste), com a parte pura e o teste | `../tecnicas/components/ilhas/sequencia-de-quadros.tsx`, `../tecnicas/lib/sequencia.ts`, `../tecnicas/testes/sequencia.test.ts` (novos); `../tecnicas/README.md` (a linha e "O que foi conferido (18.11.2026)") |
| A altura do quadro no `quadros.json` | `../base/ferramentas/preparar-video.mjs` (`--tipo=rolagem`) |
| As receitas da sequência de quadros, da profundidade em camadas, das partículas e da galeria no espaço, do filtro estilizado e do cursor que pinta | `09-movimento.md`, seções 15.10 a 15.13 (novas) |
| Os sinais do molde da biblioteca de prompts | `09-movimento.md`, seção 9 |
| A peça citada na regra do vídeo ligado à rolagem | `08-imagem-e-fotografia.md`, seção 9.3 |
| O motionsites.ai como fonte de estudo, com o limite dos termos | `22-repertorio.md`, seção 9 |
| As capturas de terceiros do Atlas fora do git | `.gitignore` da raiz do repositório do Atlas (`/material/`) |

**Medido:** a peça, num site de exemplo descartável (apagado depois): `npm test` 66 de 66, `tsc` e o build sem erro; no navegador, 13 de 13; a régua dos quadros na rolagem da página de prova, 95,5% em dia no celular 4× e 99,5% na mesa. Dois defeitos achados pela prova e corrigidos antes do registro (a função que não passava do servidor à ilha; o arrastar nativo da imagem que cancelava o gesto). Não medidos: a economia de dados, o Safari, o aparelho real.

**Para os sócios e o condutor** (o estudo, seção 8): o ativo gerado por IA como cena da marca, além da natureza-morta e depois da foto real (muda a regra de 12.09.2026 e a exceção de 04.11.2026, `08-imagem-e-fotografia.md`, seção 2.1); o gerador de vídeo (conta e compra); o motor de física (fora da lista); a compra do acesso ao motionsites.ai (não recomendada); a ordem das próximas peças (a nuvem de pontos, a galeria no espaço, o filtro e o cursor que pinta).

## 27. Registro de 19.11.2026: a criação com IA permitida

**O pedido** (o condutor, 19.11.2026, sobre o estudo do motionsites.ai, seção 8): "Perfeito, sugiro que a criação com IA seja permitida, para criação e melhor formulação dos sites para os clientes. De resto, mantenha suas decisões."

**O que mudou:** a imagem e o vídeo gerados por IA entram como criação da direção de arte (a cena da marca, a paisagem imaginária, a atmosfera, a matéria, o objeto e a natureza-morta), marcados nos pixels e ficando depois da foto real; nunca a pessoa, o lugar do cliente, o produto real como sendo o dele nem o resultado; nenhuma foto do cliente vai à ferramenta de terceiro. Revê a vedação de 12.09.2026 e a exceção da imagem ilustrativa marcada de 04.11.2026. As outras decisões da seção 8 do estudo ficam como estavam: o gerador de vídeo, pelo condutor, no primeiro site que o pedir; o motor de física, fora; o acesso ao motionsites.ai, sem compra; a ordem das próximas peças (a nuvem de pontos, a galeria no espaço, o filtro e o cursor que pinta), com a construção a pedido.

| O que | Onde |
|---|---|
| A regra, a razão da revisão e as seis condições | `08-imagem-e-fotografia.md`, "Estado" e seção 2.1 (reescrita); seção 9, a regra do vídeo gerado |
| O princípio da verdade | `00-principios.md`, princípio 1 |
| A regra do material visual por nicho | `nichos/README.md` |
| O recorte na cena gerada | `09-movimento.md`, seção 15.11, item 2 |
| A frase do formulário ao cliente | `modelos/formulario-de-briefing.html`, o bloco das fotos |
| As decisões e os trechos que diziam a regra antiga | `../estudos/2026-11-18-motionsites/00-relatorio.md`, seções 5, 6 e 8 |

**O que não mudou, por estar fora do item 1:** a ilustração figurativa, suspensa e só encomendada (`08-imagem-e-fotografia.md`, seção 2.3; `14-funcionalidades/08-peca-assinatura.md`); o perfil da Presença sem imagem gerada (`14-funcionalidades/06-presenca.md`); as fotos do cliente, que quase não se alteram (`08-imagem-e-fotografia.md`, seção 5.1). As demais referências do kit à "exceção marcada" se leem pela seção 2.1 nova, como ela diz.

## 28. Registro de 21.11.2026: mostrar antes de assumir

**O pedido** (o condutor, 21.11.2026, na mesa do site do Atlas): "você pode adicionar esse fator dentro da pasta producao, que seria, antes de assumir um e implementar, mostrar as opções encontradas para o desenvolvedor entender e assumir o que pode e o que não pode ser levado para a criação da página ou feature." No mesmo pedido: "quero que você busque consultar o nosso repertório, e logo depois, me mostre dos sites o que você achou interessante para se inspirar, e o que [você] pode se inspirar a fazer igual."

**O que mudou:** antes de escolher uma direção e implementar uma página, uma cena ou uma funcionalidade, em qualquer etapa, o Claude Code consulta o repertório e as referências de fora e mostra ao condutor as referências (cada uma com o que inspira e o que se pode fazer igual, dentro das seções 6.2 e 7), as opções e a recomendação; só o que ele aceitar se implementa. Ficam fora o conserto que não muda o desenho, a fidelidade à tela aprovada e o que já está decidido por escrito.

| O que | Onde |
|---|---|
| A regra, o objetivo e a conferência | `12-inspiracao-e-referencias.md`, seção 6.3 (nova), "Atualizado em" e seção 10, item 8 |
| O estudo de referências como o caminho da regra, e a parada com as duas linhas | `../claude/commands/estudo-de-referencias.md`, introdução e passo 7 |
| O que a tela aprovada não desenha, na construção | `../claude/commands/construir.md`, introdução |
| O quadro mostrado antes do conceito | `../claude/commands/direcao-de-arte.md`, passo do quadro de referências |

**O que não mudou:** a melhoria emergente de detalhe, pela comparação às cegas e confirmada em lote na porta da mesa (`../01-roteiro-da-sessao.md`, etapa 6, N6); nada se copia (seções 6.2 e 7). Nada fica para os sócios.

## 29. Registro de 25.11.2026: o PDF comparativo das decisões pendentes

**O pedido** (o condutor, 25.11.2026, na rodada 2 do celular do site do Atlas, ao devolver marcado o PDF das 40 decisões pendentes): "Defina essa forma dentro da esteira como padrão para esse tipo de situação, com o fornecimento de um pdf comparativo."

**O que mudou:** quando mudanças propostas esperam o condutor, ele recebe um PDF comparativo, e não uma lista em texto. Elas podem vir dos críticos (as adições e as propostas de direção), dos textos novos ou das opções da seção 6.3, quando são várias. O PDF traz:
- a capa;
- o índice com as caixas;
- um grupo por tipo;
- uma página por item, com o site de hoje ao lado da mudança, quem propôs, o aviso quando desfaz uma decisão, o que pede além do código e a caixa "Aprovo / Não aprovo / Observação".

Também entram a leitura da resposta marcada à mão (os carimbos do iOS, também em tinta branca) e o registro no `decisoes.md`.

| O que | Onde |
|---|---|
| A regra, a forma, a verdade do PDF, a leitura da resposta e a conferência | `12-inspiracao-e-referencias.md`, seção 6.4 (nova), "Atualizado em" e seção 10, item 9 |
| As propostas dos críticos, no PDF | `../qualidade/11-design-e-anti-ia.md`, seção 11.6.5, síntese, item 4 |
| A ferramenta que monta o PDF | `../ferramentas/montar-decisoes.mjs` (nova) e `../ferramentas/README.md` |

**A prova:**
- A ferramenta montou as 40 decisões da rodada do Atlas: 47 páginas, com a saída 0.
- Sem uma imagem, ela reprovou, com a saída 1.
- Sem a pasta, saiu com a saída 2.
- O `node --check` passou.

**O que não mudou:** o caderno da direção de arte, com as páginas dele (`04-direcao-de-arte.md`, passo 6.4). Nada fica para os sócios.

## 30. Registro de 25.11.2026: a vitrine só com o repertório, e a régua do contraste sobre mídia

**O pedido** (o condutor, 25.11.2026, depois da parte AI do site do Atlas): "Leve a correção ao kit tambem, e um detalhe, retire do kit o fator comparar com os sites de nicho, deixei direcionado 100% para os sites do repertorio de sites, em principal o awwwards."

**O que mudou, 1: a vitrine só com o repertório.** O teste da vitrine e toda comparação de acabamento passam a ser só com as referências-alvo do quadro do projeto, tiradas do repertório, o Awwwards primeiro. O site do Atlas e os sites de exemplo (a nutrição, o depósito e a barbearia) deixam de ser o piso. O piso passa a ser o do júri: a média 6,5 do painel de direção de arte, a da Menção Honrosa (`../qualidade/11-design-e-anti-ia.md`, seção 11.2), que já era a segunda condição da marca P7. Os sites do Atlas continuam como código de estudo (`../referencias/`), para o método, e nunca como alvo nem como piso.

| O que | Onde |
|---|---|
| O piso do acabamento | `00-principios.md`, seção 9 (o teste da vitrine) |
| A regra, o objetivo e o protocolo | `19-o-padrao-atlas.md`, seções 1, 8.4, 8.5 e 8.6, o quadro dos vícios e a lista de conferência |
| O quadro de referências, "Só o repertório" | `12-inspiracao-e-referencias.md`, seção 6.1, "De onde" |
| A marca P7 | `11-anti-ia.md`, seções 5.10 (P7 e "Como conferir") e 10, item 3 (a lista de conferência) |
| A porta 4b e a calibração da complexidade (só os premiados) | `../qualidade/11-design-e-anti-ia.md`, seções 3 (4b) e 12, item 3 |
| O plano, a direção, o modelo e o nicho | `03-planos.md` (o acabamento), `04-direcao-de-arte.md` (o quadro do passo), `modelos/identidade.md` (o teste da vitrine), `nichos/odontologia.md` (a lista) |
| O roteiro, o ciclo e os comandos | `../01-roteiro-da-sessao.md` (N8 e a porta da mesa), `../qualidade/14-ciclo-de-qa.md`, `../claude/commands/construir.md`, `../claude/commands/verificar.md`, `README.md` |

**O que mudou, 2: o contraste sobre mídia em movimento.** A passagem 3b media errado três casos, e dava 43 falhas falsas nos sites de exemplo (a parte AI do site do Atlas, 25.11.2026). Agora ela segue as regras da passagem estática: a letra pintada pelo fundo, o risco e a cópia decorativa vão à conferência à mão; o texto com `mix-blend-mode` se mede pela cor desenhada; e a leitura espera as animações finitas acabarem, até 3 s.

| O que | Onde |
|---|---|
| A medida | `../qualidade/regua/contraste.mjs` (`medirContrasteSobreMidia`) |
| A autoconferência, de seis a oito verificações | `../qualidade/regua/autoconferencia-midia.mjs` e `.html` |
| A regra e a autoconferência, no texto | `../qualidade/02-regua.md` (a passagem 3b, item 1 e item 5) e `../qualidade/regua/README.md` |

**A prova:** a régua do kit ficou idêntica à do site do Atlas (`diff -rq`, sem diferença); o `node --check` passou; a autoconferência do contraste sobre mídia passou nas 8 verificações, e a de `autoconferencia.html`, nas 23; os caminhos ausentes ficaram os mesmos 5 de antes. A prova de ponta a ponta, no site de exemplo do `novo-site` (o pet shop, numa pasta temporária, apagada depois): o `conferir-ambiente` sem bloqueio; a régua portada idêntica à do kit; `npm ci` com 0 vulnerabilidade; `npm test`, 59 de 59; o build; e a régua sobre o site servido (`npm run estatico`), APROVA, 0 falha em 5 páginas, com 2 avisos de composição já conhecidos (a ação do celular em /acessibilidade e /privacidade).

**O que revoga:** o piso pelo acabamento das referências do Atlas (`19-o-padrao-atlas.md`, seção 1, de 08.11.2026; `00-principios.md`, seção 9). Os registros antigos ficam como estão. Nada fica para os sócios.

## 31. Registro de 26.11.2026: a viagem de câmera ligada à rolagem, a fórmula e as tecnologias dos premiados

**O pedido** (o condutor, 26.11.2026, depois do estudo da parte AP do site do Atlas, a viagem do globo ao balcão): "Uma coisa, no seu estudo para desenvolver a nova animação, voce utilizou de outras tecnologias que foram recorrentes dentro dos sites? caso sim, registre isso dentro da esteira de produção."

**O que mudou:** o kit ganhou uma receita nova com a fórmula da viagem de câmera ligada à rolagem (nove ingredientes) e as tecnologias que se repetem nos sete premiados do estudo. Só entrou o que foi confirmado em pelo menos dois deles, nas páginas do Awwwards ("Technologies & Tools") ou nos estudos de caso dos estúdios. A receita diz também o que se repete e não se adota (o texto desenhado no WebGL e a rolagem própria) e o que não foi confirmado.

| O que | Onde |
|---|---|
| A fórmula, as tecnologias recorrentes, o que não se adota, o não confirmado, os limites e a conferência | `09-movimento.md`, seção 15.14 |
| O apontamento no quadro do que os vencedores destacam | `12-inspiracao-e-referencias.md`, seção 3.4 |

**As fontes conferidas (26.11.2026):**
- as páginas do Awwwards: `awwwards.com/sites/prometheus-fuels` (WebGL), `/pioneer-corn-revolutionized` (3D), `/igloo-inc` (3D), `/edolus` (WebGL, GSAP, GLSL), `/explore-primland` (WebGL, GSAP, Blender), `/why-zero` (GSAP, Three.js, Blender) e `/usavionix` (WebGL, Next.js);
- o estudo de caso da abeto (`awwwards.com/igloo-inc-case-study.html`: Three.js, three-mesh-bvh, Svelte, GSAP, Vite, Houdini, Blender);
- o artigo da Resn no Site do Mês (`awwwards.com/resns-pioneer-corn-revolutionized-wins-site-of-the-month-july-2020.html`: Jelly sobre o THREE.js e o GSAP, texturas comprimidas para a GPU, luz assada, a interface em WebGL);
- a Outpost no FWA e na Communication Arts (three.js, Nuxt, TresJS, Theatre.js, GSAP, a luz assada no Blender, a instância na GPU), com a análise da Animorio (three r179, Draco, meshopt, KTX2, Lenis 1.3.17, ScrollTrigger);
- a análise da Animorio do Why Zero (three r160, texturas comprimidas para a GPU, GSAP sem o ScrollTrigger, sem o Lenis, a rolagem própria) e a we hate vanilla (Three.js, GLSL, GSAP, Howler);
- o fórum do PlayCanvas e a Dokle, do Edolus (PlayCanvas; a rolagem em faixas de compasso);
- a Dokle, do USAvionix (uma câmera só, a passagem no assunto);
- o estudo de caso da Active Theory, da Prometheus Fuels (a rota da câmera ajustada no navegador).

**A prova:** a mudança é só de texto. Os caminhos ausentes ficaram os mesmos 5 de antes (`ferramentas/conferir-caminhos.mjs`).

**O que revoga:** nada. A regra de 03.11 do site do Atlas (nada preso na rolagem) não muda. A variante presa da viagem fica como escolha do condutor, e a seção 15.2 continua valendo. Nada fica para os sócios.

## 32. Registro de 26.11.2026: o cabeçalho das notas, para o segundo cérebro

**O pedido** (o condutor, 26.11.2026, sobre o padrão de qualidade do cofre do Obsidian): "Implemente esses fatores encontrados dentro da conferecnai, e transforme os necessarios em CLAUDE.md, sim, o quit deve ganhar o cabeçalho".

**O que mudou:** as notas do kit sem cabeçalho ganharam o cabeçalho YAML (`tipo`, `estado`, `atualizado`, `descricao`). A descrição é a primeira frase do primeiro parágrafo da própria nota, sem nada novo. A data é a da última mudança do arquivo. O texto das notas não mudou.

| O que | Onde |
|---|---|
| O cabeçalho em 141 notas: 64 regras, 14 índices, 6 registros, 1 referência e 56 estudos (estes marcados como `historico`) | a raiz (`00` a `04`, `CLAUDE.md`, `README.md`), `esteira/`, `qualidade/`, `estudos/`, `componentes/`, `ferramentas/`, `gestos/`, `modulos/`, `tecnicas/` |
| A regra do cabeçalho | `CLAUDE.md` |
| Sem cabeçalho, e por quê | os modelos (`esteira/modelos/`, `qualidade/modelos/`), que o `novo-site` copia para os sites; `claude/`, lido pelo Claude Code como comandos e habilidades; `base/`, `referencias/` e `exemplo/` |

**A prova:** os caminhos ausentes continuaram os mesmos 5 de antes (`ferramentas/conferir-caminhos.mjs`). O site de exemplo foi montado pelo `novo-site` numa pasta temporária, e os modelos copiados saíram sem cabeçalho.

**O que revoga:** nada. Nada fica para os sócios.


## 33. Registro de 26.11.2026: o Lenis nos sites de exemplo de nicho, o corte da inércia e toda decisão em PDF

**O pedido** (o condutor, 26.11.2026, no PDF das pendências do site do Atlas, marcado à mão: decisão 38 de `registros/atlas/decisoes.md` do Atlas, itens 8 e "A forma das decisões"). Item 8, "O Lenis nos sites de nicho, no kit": Aprovo. E, junto com o PDF: "Sempre que voce quiser que eu tenha alguma decisão, crie o pdf inves de me questionar no proprio chat, espero que isso ja tenha sido informado dentro da esteira de produção, mas enfim, aqui estao o documento."

**O que mudou:**

| O que | Onde |
|---|---|
| O Lenis também nos sites de exemplo de nicho (as demos que o site do Atlas hospeda): a mesma ilha, só na mesa com ponteiro fino, `anchors: true`, destruída pela pausa e pelo movimento reduzido, com `data-lenis-prevent` nas rolagens internas | `esteira/09-movimento.md`, seção 15.3, "No site do Atlas" |
| O corte da inércia: a tecla e o clique na barra de rolagem param a inércia onde está (`lenis.scrollTo(lenis.actualScroll, { immediate: true, force: true })`, na captura do `keydown` e do `pointerdown` sobre a barra), e daí em diante seguem nativos; é o remédio da issue 107 do Lenis para o teste do item 6 | `esteira/09-movimento.md`, seção 15.3, item 6; a peça `tecnicas/components/ilhas/inercia.tsx` e o `tecnicas/README.md` |
| Toda decisão que depende do condutor vai no PDF de decisões (`ferramentas/montar-decisoes.mjs`), e nunca como pergunta no chat: as paradas do roteiro, as perguntas de fechamento de etapa, a escolha entre versões e as dúvidas de construção | `esteira/12-inspiracao-e-referencias.md`, seção 6.4, "Toda decisão, sempre em PDF" |
| A leitura das marcas do iPhone: o traço (`/Line`, `/Ink`) ou o carimbo (`/Stamp`) pelo x do `/Rect` (de cerca de 40 a 100, Aprovo; de cerca de 120 a 200, Não aprovo), a observação em `/FreeText` com o `/Contents` em UTF-16, a árvore de páginas aninhada e os fluxos de objetos, e a imagem da página para conferir | `esteira/12-inspiracao-e-referencias.md`, seção 6.4, "A leitura da resposta" |
| As paradas e as perguntas ao condutor apontam para a seção 6.4 | `01-roteiro-da-sessao.md` (a etapa 4, "Pare e pergunte"; a etapa 14); `claude/commands/proxima-etapa.md`, `aprendizado.md` e `estudo-de-referencias.md`; `claude/novo-site.md` e a cópia `.claude/commands/novo-site.md` do Atlas; `esteira/04-direcao-de-arte.md`, passo 5 da análise; `qualidade/11-design-e-anti-ia.md`, seção 8, item 2 |

**A prova** (de ponta a ponta, porque a peça de `tecnicas/` mudou): `ferramentas/conferir-ambiente.mjs`, nada bloqueia. O site de exemplo foi montado pelo `novo-site` numa pasta temporária, e as mudanças chegaram a ele (`producao/` e `.claude/commands/`). Nele:
- `npm ci`, com 0 vulnerabilidade;
- o `lenis` 1.3.27, exato;
- a peça copiada para `components/ilhas/inercia.tsx` e `app/inercia.css`, com o `<Inercia />` no layout;
- `tsc` sem erro, `npm test` 59 de 59 e o build sem erro;
- a régua aprova: 0 falha, 2 avisos.

No Chrome, a 1440 × 900:
- o Lenis ligou;
- só a roda parou em 450;
- o PageDown apertado no meio da inércia, em 287, levou a página a 1067, e o Espaço, de 242 a 1022: a tecla valeu a partir de onde a inércia parou, sem ser desfeita;
- com o movimento reduzido, sem o Lenis.

O site de teste foi apagado pelo caminho literal. Os caminhos ausentes continuaram os mesmos 5 de antes.

**O que revoga:** no site do Atlas, o "nunca nas demos de outro site" da seção 15.3 (já revogado no site pela decisão 32). Na seção 6.4, a regra que valia só para as mudanças propostas passa a valer para toda decisão.

**O que fica para os sócios:** o quadro "DEPENDE DOS SÓCIOS" da seção 15.3 continua. Até a revisão da ata v3.0, a inércia fica fora dos contratos em curso de cliente. Esta mudança vale para os sites de exemplo e para o site do Atlas.

## 34. Registro de 26.11.2026: um nome para cada piso, e a regra única do Lenis

**O pedido** (o condutor, 26.11.2026, pelo `/levar-ao-kit`, depois do júri do cofre do Obsidian): "leve apenas ao kit a correção proposta". Na mesma resposta, ele escolheu "Camadas do acabamento" para o piso e "Fonte única na 15.3" para o Lenis.

**O que mudou:**
- **O piso.** "Piso" tinha dois sentidos vivos: as sete camadas (`00-principios.md`, seção 9) e a nota 6,5 do júri (a Menção Honrosa, desde 25.11.2026). As sete camadas passam a se chamar **as sete camadas do acabamento**, e "piso" fica só para a nota 6,5. Os outros pisos técnicos não mudam: o de navegadores, o de ofício do Impeccable, o do framework e o dos tamanhos de letra.
- **O Lenis.** A seção 15.3 de `09-movimento.md` passa a ser a regra única. A seção 5, item 8, aponta para ela e traz "só na mesa com ponteiro fino". O bloco do site do Atlas ganha o título que diz que ele vale só para o Atlas e os exemplos que ele hospeda. A trava da ata (DEPENDE DOS SÓCIOS) continua onde está.

| O que | Onde |
|---|---|
| As sete camadas do acabamento | `esteira/00-principios.md`, seção 9 (o título do bloco e a linha do premium); `esteira/19-o-padrao-atlas.md` (o quadro do início, a seção 2 e a seção 8.4, item 4); `esteira/03-planos.md` (o rascunho e o quadro); `esteira/04-direcao-de-arte.md` (o quadro do acabamento); `esteira/09-movimento.md` (a lista do `identidade.md`); `esteira/15-desempenho.md`, seção 1; `qualidade/11-design-e-anti-ia.md` (o desempate da complexidade); `esteira/modelos/identidade.md` ("O acabamento"); `componentes/catalogo.md`; `componentes/inventario/conferencia-e-lacunas.md`; `claude/prompt-modelo.md` |
| O piso do Atlas que sobrou de antes de 25.11 | `referencias/README.md`: os sites do Atlas deixam de ser chamados de piso, como manda `19-o-padrao-atlas.md`, seção 1, desde 25.11.2026 |
| A regra única do Lenis | `esteira/09-movimento.md`, seção 5, item 8, e o título do bloco do site do Atlas, na seção 15.3 |

**A prova:** os caminhos ausentes continuam os mesmos 5 (`ferramentas/conferir-caminhos.mjs`). O site de exemplo, montado pelo `novo-site` numa pasta temporária e apagado depois, recebeu as três mudanças: o `identidade.md`, o `prompt-modelo.md` e a seção 5 do movimento.

**O que revoga:** o nome "piso" para as sete camadas. As seções antigas desta rastreabilidade e os `estudos/` ficam como estavam. Para os sócios, nada novo: a trava da ata sobre a inércia continua com eles.

## 35. Registro de 26.11.2026: a ferramenta que lê as marcas do PDF de decisões

**O pedido** (o condutor, 26.11.2026, marcando "Aprovo" no item C do PDF de decisões do site do Atlas, `direcao/prototipos/pendencias-n8b/decisoes-feitas.pdf`; decisão 40 do `registros/atlas/decisoes.md` dele): "Criar a ferramenta que lê as marcas do PDF". A proposta veio da parte AV (seção 33), que registrou a leitura à mão na seção 6.4.

**O que mudou:**

| O que | Onde |
|---|---|
| A ferramenta nova: lê o PDF marcado no iPhone (as anotações `/Line`, `/Ink`, `/Stamp` pelo centro do `/Rect` na altura da caixa; o `/FreeText` em UTF-16; a árvore aninhada e os `/ObjStm`), acha a página de cada item pelo cabeçalho (o `pdftotext`) ou pela ordem do `montar-decisoes`, lista Aprovo, Não aprovo ou sem marca e a observação, e avisa das duas caixas, de nenhuma, da marca fora das caixas ou no índice, da escrita à mão na observação e de mais de uma alternativa aprovada; `--conferir` grava os recortes, `--json` a saída em JSON, `--autoteste` 7 casos num PDF montado na hora | `ferramentas/ler-decisoes.mjs` (nova); `ferramentas/README.md` |
| O campo opcional `"alternativas": true` no grupo do `decisoes.json` (o `montar-decisoes` o ignora) | o comentário de `ferramentas/montar-decisoes.mjs` |
| A leitura da resposta aponta para a ferramenta; a conferência com os olhos continua | `esteira/12-inspiracao-e-referencias.md`, seção 6.4 |

**A prova:**
- `node --check` e o `--autoteste` (7 casos conferem).
- Os três PDFs marcados do Atlas, com as respostas iguais às decisões registradas:
  - `adicoes-r4` (decisão 34): 32-A Aprovo, 32-B Não aprovo, 32-mov sem marca com a observação "Quero que o movimento aconteça com a rolagem da pagina", o resto Aprovo; sai com 1, pelo aviso da caixa vazia;
  - `pendencias-n8` (decisão 38): 1 Aprovo, 2 Não aprovo, 3 a 9 Aprovo; sai com 0;
  - `pendencias-n8b` (decisão 40): A, B e C Aprovo; com `"alternativas": true` no grupo das formas, o aviso "2 alternativas aprovadas (A, B)" e a saída 1.
- O PDF sem marca: todos "sem marca", saída 1. Sem o `pdftotext`, pela ordem do `montar-decisoes`, as mesmas respostas.
- O site de exemplo pelo `novo-site`, numa pasta temporária: a ferramenta chegou igual e o autoteste passou lá; o site foi apagado depois.
- Os caminhos ausentes: os mesmos 5, antes e depois (`ferramentas/conferir-caminhos.mjs`).

**O que revoga:** nada. A leitura à mão da seção 6.4 continua como a regra que a ferramenta segue. Para os sócios, nada.

## 36. Registro de 26.11.2026: a fluidez em primeiro e a qualidade adaptativa

**O pedido** (o condutor, 26.11.2026; decisões 44, 45 e 46 do `registros/atlas/decisoes.md` do Atlas):
- Decisão 44: "Uma coisa, antes, disse que o custo não possui limite, mas também busque usar algo que diminua a probabilidade de dispositivos travarem ao utilizar o site, saiba que, o atlas tem prioridade em criar de forma a tornar fluido todas as suas aplicações, em primeiro lugar."
- Decisão 45, item G: Aprovo. A fluidez em primeiro entra como princípio, e a qualidade adaptativa, como técnica, com a implementação medida da parte BA.
- Decisão 46, ao PDF da fluidez da parte BA: "aprovo todas as opções no pdf". Os níveis cheio, médio e baixo, como a BA os construiu, são a regra aprovada.

**O que mudou:**

| O que | Onde |
|---|---|
| O princípio novo, com a frase do condutor, em três regras. A fluidez vem antes de qualquer efeito, em todo site. Nenhum efeito trava o aparelho: o "custo de processamento não é limite" de 23.11 vale só enquanto nada trava. A qualidade se adapta em três níveis (decisão 46). | `esteira/00-principios.md`, seção 15 (nova); a remissão na seção 5, item 3 |
| A técnica: os três níveis e o que cada um tira; o começo pelo aparelho; o orçamento de pixels por canvas; o monitor que só desce; nada gravado; a montagem em pedaços; o efeito parado fora da tela; o mapa do vidro guardado; o que não cai. Também o perfil obrigatório (1920 × 1080 a DPR 2, CPU 2× e 4×, mais o celular 4×), a prova forçada e o caso real do Mac mini M2 de 8 GB, com os números da BA antes e depois. | `esteira/09-movimento.md`, seção 15.15 (nova) |
| A remissão da resolução do 3D à qualidade do site | `esteira/15-desempenho.md`, seção 5.11, item 6 (novo) |
| A peça: o `lib/qualidade.ts` da BA, igual ao do Atlas, com o evento renomeado (`site-qualidade`). O teste tem 5 casos: o começo pelo aparelho; o orçamento de pixels; o cheio com quadros em dia; a descida com a carência e sem subida; o atraso abaixo de 30% e a aba escondida. | `tecnicas/lib/qualidade.ts` e `tecnicas/testes/qualidade.test.ts` (novos); `tecnicas/README.md` |

**A propagação:** no kit vivo, fora de `estudos/` e desta rastreabilidade, não havia "custo não é limite", "sem limites" de custo nem orçamento de efeitos. O grep achou só a contagem de páginas e de cenas por plano, que não trata de custo. A menção à qualidade adaptativa em `esteira/14-funcionalidades/07-funcionalidades-do-oficio.md` já concorda com a regra. O `CLAUDE.md` do Atlas e `.claude/commands/` não falam disso.

**A prova:**
- No kit, os testes de `tecnicas/` passam: 14 de 14, com os 5 novos.
- `ferramentas/conferir-ambiente.mjs`: nada bloqueia.
- O site de exemplo foi montado pelo `novo-site` numa pasta temporária, e o princípio, a seção 15.15 e a peça chegaram iguais. A peça e o teste foram copiados para `lib/` e `testes/`. Nele:
  - `npm ci`, com 0 vulnerabilidade;
  - `tsc` sem erro;
  - `npm test`, 64 de 64, com os 5 novos.
- O site foi apagado pelo caminho literal.
- **O build e a régua, depois:** na primeira montagem, a trava estava com a parte BC, que media quadros nesta máquina. Quando a BC terminou, o site de exemplo foi montado de novo do mesmo jeito. Os resultados:
  - `tsc` sem erro e `npm test` 64 de 64;
  - o build estático sem erro;
  - a régua, com a trava tomada pela parte BD das 21:07:52 às 21:09:26 e o site servido pelo `servir.mjs` na porta 3250, aprova as 5 páginas: 0 falha, 2 avisos de composição.
  - Nenhuma página do exemplo usa a peça. O build prova que ela compila, e não o comportamento dela no navegador. A peça medida no navegador é a do Atlas, na parte BA: 0 falha na régua e 0 armazenamento.
- Os caminhos ausentes continuaram os mesmos 5 de antes (`ferramentas/conferir-caminhos.mjs`).

**O que revoga:** a leitura sem teto do "custo de processamento não é limite" (23.11.2026, sobre o vidro do site do Atlas): ela vale só enquanto nada trava. As seções antigas desta rastreabilidade e os `estudos/` ficam como estavam.

**O que fica para os sócios:** nada novo. A porta no aparelho real e o aparelho de referência continuam pendentes (`15-desempenho.md`, seção 2.4).

**O que fica para depois:** o perfil da tela grande dentro da régua dos quadros (`qualidade/regua/quadros.mjs`). Até lá, ele se mede pelos scripts da parte BA.

## 37. Registro de 27.11.2026: a navegação a 4× como aviso na régua dos quadros

**O pedido** (o condutor, 27.11.2026; decisão 47 do `registros/atlas/decisoes.md` do Atlas): "aceito as 3 decisões pendentes", ao PDF da parte BG (`direcao/prototipos/fluidez-r2/decisoes/`). O item 3 é desta seção: "A porta da navegação a 4× como aviso". Os itens 1 e 2 (o pôster até o worker desenhar e a viagem montada perto dela) são do site do Atlas, na parte BH, e entram no kit só como o caso medido.

**O que mudou:**

| O que | Onde |
|---|---|
| No gesto `navegacao`, com a CPU a 4× ou mais, o número se mede na régua da classe do perfil, e o resultado sai como aviso, sem reprovar (`soAviso`). O autoteste ganhou 3 casos: a navegação a 4× vira aviso e mantém o número; a rolagem a 4× reprova; a navegação na mesa reprova. | `qualidade/regua/quadros.mjs` (cópia da do site do Atlas, que era igual à do kit antes da mudança) |
| A regra, com o motivo medido: a montagem da página nova pelo React custa de 53 a 66 ms a 4× e não se divide sem reescrever as páginas | `qualidade/02-regua.md`, seção 12; `esteira/15-desempenho.md`, seção 2.4 |
| As citações vivas da porta | `esteira/00-principios.md`, a tabela da seção 5; `qualidade/08-desempenho.md`, a tabela do início; `esteira/09-movimento.md`, seção 15.15, o caso do Mac mini M2 |

**A propagação:** o `grep` de "95%" e de "porta" achou as quatro citações acima. O `claude/commands/verificar.md` manda rodar a régua dos quadros "sem falha" e continua certo, porque a navegação a 4× deixou de ser falha. O `CLAUDE.md` do Atlas e `.claude/commands/` não citam o número. As seções antigas desta rastreabilidade e os `estudos/` ficam como estavam.

**A prova:**
- `node --check` e o `--autoteste` da régua dos quadros passam, com os 3 casos novos.
- `ferramentas/conferir-ambiente.mjs`: nada bloqueia.
- O site de exemplo, montado pelo `novo-site` numa pasta temporária:
  - a régua dos quadros chegou igual (`cmp`), e a regra chegou a `02-regua.md` e a `15-desempenho.md`;
  - `npm ci`, com 0 vulnerabilidade;
  - `npm test`, 59 de 59;
  - o build estático, sem erro;
  - a régua, com o site servido pelo `servir.mjs` na porta 3251, aprova as 5 páginas: 0 falha e 2 avisos.
- O site foi apagado pelo caminho literal.
- Os caminhos ausentes continuaram os mesmos 5 de antes (`ferramentas/conferir-caminhos.mjs`).

**O que revoga:** a reprovação da navegação a 4× (desde 28.10.2026). A navegação na mesa e a rolagem, o menu e a figura em todo perfil seguem na porta.

**O que fica para os sócios:** nada novo. A porta no aparelho real continua pendente (`esteira/15-desempenho.md`, seção 2.4).

**O que fica para depois:** o perfil da tela grande dentro da régua dos quadros. Até lá, ele se mede pelos scripts da parte BA, que passam o gesto ao veredito.

## 38. Registro de 27.11.2026: a navegação a 2× também como aviso na régua dos quadros

**O pedido** (o condutor, 27.11.2026; decisão 49 do `registros/atlas/decisoes.md` do Atlas): "aprovo tudo dos pdfs", sobre o PDF do fechamento da parte BI (`direcao/prototipos/fechamento-r1/decisoes/`). O item 2 é desta seção: "A troca de páginas a 2× também como aviso". O motivo medido na matriz da BI: na mesa larga a 2×, a navegação ficou de 94,6% a 97,4% em dia, com o pior quadro de 4 a 6 batidas, nas 8 páginas. É a montagem da página nova pelo React, a mesma que levou a 4× a aviso na seção 37.

**O que mudou:**

| O que | Onde |
|---|---|
| `soAviso` passa de `perfil.cpu >= 4` a `perfil.cpu >= 2`: no gesto `navegacao`, com a CPU a 2× ou mais, o número se mede na régua da classe do perfil, e o resultado sai como aviso. O autoteste ganhou 2 casos: a navegação a 2× vira aviso; a rolagem a 2× reprova. | `qualidade/regua/quadros.mjs` (cópia da do site do Atlas, que era igual à do kit antes da mudança) |
| A regra, com o motivo medido | `qualidade/02-regua.md`, seção 12; `esteira/15-desempenho.md`, seção 2.4 |
| As citações vivas da porta | `esteira/00-principios.md`, a tabela da seção 5; `qualidade/08-desempenho.md`, a tabela do início |

**A propagação:** o `grep` de "4× ou mais" e de "navegação a 4×" achou as quatro citações acima. O caso da seção 15.15 de `esteira/09-movimento.md` ("Ainda reprova a porta") é o registro da medida daquele dia e fica como estava. O `claude/commands/verificar.md` continua certo, porque a navegação a 2× deixou de ser falha. O `CLAUDE.md` do Atlas e `.claude/commands/` não citam o número. As seções antigas desta rastreabilidade e os `estudos/` ficam como estavam.

**A prova:**
- `node --check` e o `--autoteste` da régua dos quadros passam, com os 2 casos novos.
- `ferramentas/conferir-ambiente.mjs`: nada bloqueia.
- O site de exemplo, montado pelo `novo-site` numa pasta temporária:
  - a régua dos quadros chegou igual (`cmp`), e a regra chegou a `02-regua.md` e a `15-desempenho.md`;
  - `npm ci`, com 0 vulnerabilidade;
  - `npm test`, 59 de 59;
  - o build estático, sem erro;
  - a régua, com o site servido pelo `servir.mjs` na porta 3251, aprova as 5 páginas: 0 falha e 2 avisos.
- O site foi apagado pelo caminho literal.
- Os caminhos ausentes continuaram os mesmos 5 de antes (`ferramentas/conferir-caminhos.mjs`).

**O que revoga:** a reprovação da navegação a 2× (desde 28.10.2026). A navegação sem estrangulamento (a mesa a 1×) e a rolagem, o menu e a figura em todo perfil seguem na porta.

**O que fica para os sócios:** nada novo. A porta no aparelho real continua pendente (`esteira/15-desempenho.md`, seção 2.4).

## 39. Registro de 28.11.2026: a saída de Matheus Azevedo Abreu, os dois sócios e a pessoa física

**O pedido** (o condutor, 28.11.2026): "altere esse fator dentro da pasta de produção e no vault do atlas digital, sobre a saída do matheus abreu". Os fatos vêm das decisões 55, 56 e 57 do `registros/atlas/decisoes.md` do Atlas, aceitas por escrito pelo condutor no chat:
- Matheus Azevedo Abreu saiu da sociedade, e o Atlas fica com dois sócios, Gabriel Ribeiro Ota Yida e Matheus Castro Oliveira de Luna Garcia (decisão 55);
- não há CNPJ: o Atlas começa como pessoa física, e o próprio site se identifica pela L1 (nome, CPF e endereço do sócio responsável), com os dados postos na publicação (decisões 56 e 57);
- a mensalidade congelada por doze meses da Condição de Fundação vale. O kit já a dava como DECIDIDA (ata v3.0, IV.3), e nada mudou.

**O que mudou:** só os papéis e as regras daqui em diante. Toda função que era de Matheus Azevedo Abreu passou a "a definir pelos sócios (decisão 55)", porque quem a assume é decisão da sociedade.

| O que | Onde |
|---|---|
| O papel da parte legal e do suporte na tabela dos papéis; quem redige o contrato; quem confere a norma (etapa 3), a conformidade (etapa 10), a entrega (etapa 12) e o suporte (etapa 13); o calendário (D+12 a D+15); a ordem de trabalho da sociedade, com a pessoa física e a LTDA para os sócios | `esteira/01-processo.md`, seções 1, 2 e 3 |
| Os mesmos papéis no roteiro da sessão (as etapas 3, 10, 12 e 14) | `01-roteiro-da-sessao.md` |
| A conformidade, o suporte e o fim do contrato | `qualidade/14-ciclo-de-qa.md`, a tabela do ciclo e a seção 10; `qualidade/README.md`, a tabela dos papéis; `qualidade/modelos/checklist-de-publicacao.md`; `esteira/03-planos.md`, a tabela das horas; `esteira/18-publicacao-e-manutencao.md`, seção 7; `esteira/modelos/README.md` |
| Os comandos de normas e de conformidade (chegam aos sites pelo `novo-site`) | `claude/commands/normas.md`; `claude/commands/conformidade.md` |
| Os responsáveis e a regra do nome completo, agora com "os registros antigos citam dois Matheus" | `CLAUDE.md`; `esteira/modelos/claude-do-projeto.md` |
| As pendências que esperavam a decisão dele (fontes, shader, `.glb`, termo de imagem, escolha lembrada, texto do titular), agora com quem os sócios definirem para a parte legal | `componentes/README.md`; `esteira/05-tipografia.md`; `esteira/08-imagem-e-fotografia.md`; `esteira/09-movimento.md`, seção 15; `esteira/13-tecnologia-e-estrutura.md`; `esteira/15-desempenho.md`; `esteira/22-repertorio.md`; `esteira/04-direcao-de-arte.md`; `esteira/modelos/autorizacao-de-imagem.md`; `esteira/modelos/guia-do-dono.md` |
| "Os três sócios" como regra futura passa a "os sócios" (a revisão da ata, a reunião, quem decide) | `esteira/README.md`; `esteira/00-principios.md`; `esteira/09-movimento.md`; `esteira/11-anti-ia.md`; `esteira/12-inspiracao-e-referencias.md`; `esteira/19-o-padrao-atlas.md`; `esteira/nichos/README.md`; `qualidade/01-metodologia.md`; `qualidade/modelos/relatorio-de-qa.md`; `ferramentas/README.md`; `README.md`; `tecnicas/components/ilhas/inercia.tsx` (só o comentário) |
| A licença Team do Motion+ conta dois sócios | `componentes/inventario/conferencia-e-lacunas.md`, itens 5 e a seção do preço |
| A pessoa física e o CNPJ: o site do Atlas se identifica como pessoa física; o contrato de operador pela pessoa física fica A CONFIRMAR com advogado | `esteira/17-conformidade-e-normas.md`, seção 10, item 8; `00-do-pedido-ao-site.md`, seção 4 |

**A propagação:** o `grep` de "Azevedo Abreu", "três sócios" e "CNPJ do Atlas" percorreu o kit, o `CLAUDE.md` do Atlas e `.claude/commands/`, que só tem o `novo-site.md` e o `levar-ao-kit.md` e não cita nenhum deles. O `CLAUDE.md` da raiz do Atlas não cita os sócios. Ficam como estavam:
- os fatos passados: "DECIDIDO pelos três sócios em 11.11.2026", "revista pelos três sócios", o comentário do `ferramentas/novo-site.mjs` e o histórico do `README.md`;
- `estudos/`, as seções antigas desta rastreabilidade e o `atlas--relatorio--2026-10-08.md`;
- as cópias datadas de `referencias/` e de `exemplo/`.

**A prova:**
- `ferramentas/conferir-caminhos.mjs`: os 5 caminhos ausentes de antes, iguais depois.
- O site de exemplo, montado pelo `novo-site` numa pasta temporária, recebeu:
  - `.claude/commands/normas.md` e `conformidade.md` novos;
  - a `producao/esteira/01-processo.md` e a `17-conformidade-e-normas.md` novas;
  - o `CLAUDE.md` com os responsáveis novos.
- O site foi apagado pelo caminho literal.
- Nenhuma ferramenta nem a base mudaram, então não houve `npm ci`, build nem régua.

**O que revoga:** Matheus Azevedo Abreu como responsável por qualquer etapa, conferência ou pendência do kit; "três sócios" como regra futura; a LTDA como pressuposto da ordem de trabalho.

**O que fica para os sócios:**
- quem assume a parte legal: o contrato, o aviso de privacidade, o contrato de operador, as normas com o advogado, a porta de conformidade (etapa 10) e as pendências da parte legal (`estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`);
- quem assume o suporte ao cliente e a entrega (etapas 12 e 13);
- a LTDA e o contador, na ordem de trabalho da sociedade;
- se o contrato de operador pode ser firmado pela pessoa física (com advogado);
- a revisão da ata v3.0, I.1 (a composição da sociedade).

## 40. Registro de 28.11.2026: a Q22 e a letra a 200% na revisão do Impeccable da etapa 7

**O pedido** (o condutor, a ordem de fechar a etapa 7 do site do Atlas pelas seções 3 a 6 de `qualidade/15-revisao-do-impeccable.md`): o que só o Impeccable viu e é real dá ao kit uma marca nova, e a calibração vai à seção 7 (o passo 6 da seção 6 do mesmo documento). A revisão é a parte BU (`registros/atlas/construcao-2026-11-19/impeccable/mapa.md`, 31 achados).

| O que | Onde |
|---|---|
| A marca nova **Q22, "A descrição que não acompanha a cena"**: o texto alternativo da cena desenhada que descreve outro lugar ou outro negócio que o mostrado (a viagem do Atlas, "um comércio de Icaraí", com o celular da barbearia de Santa Rosa na tela) | `esteira/11-anti-ia.md`, seção 5.9; seção 5.11.9 (o título "Q1 a Q22" e a linha da WCAG) |
| A **Q16** com as duas causas novas (o botão com `whitespace-nowrap`; o número de exibição com o piso em `rem`) e a correção que nada muda na letra normal (`@media (width < 20em)`; o teto em `vw`) | `esteira/11-anti-ia.md`, seção 5.9, linha Q16 |
| A calibração da etapa 7: sete falsos positivos, a calibração de 18.10 que deixou de valer e a sondagem do transbordo que mede certo | `qualidade/15-revisao-do-impeccable.md`, seção 7 |

**A propagação:** o `grep` de "Q1 a Q21" achou só o título da seção 5.11.9, mudado. A seção 7 do `15-revisao-do-impeccable.md` cita a Q21 num registro antigo, que fica. Nenhum comando de `claude/` nem do `.claude/commands/` cita a contagem.

**O que revoga:** a calibração de 18.10.2026 de que, pela preferência real do Chrome, nada transbordava no Atlas; vale a medida de cada fechamento.

**Para os sócios:** nada.

**A prova:** só documentos mudaram, sem ferramenta, base, régua nem comando; o `conferir-caminhos.mjs` antes e depois, com os mesmos caminhos ausentes.

## 41. Registro de 08.12.2026: cada implementação no ar, no endereço do site (18, seção 6.4)

**O pedido** (os sócios, 08.12.2026): "a cada nova implementação, deve ser implementado também dentro da Hostinger, no endereço que está dentro do site atual, para que seja possível testar o site sempre." Exceção ao congelamento de `producao/` (decisão 109 do site do Atlas).

| O que | Onde |
|---|---|
| A regra nova **6.4, "Cada implementação no ar"**: cada implementação vai ao endereço do site (o temporário com `noindex` antes da publicação; o domínio depois), pelo avanço do ramo publicado, depois do build, da régua nas páginas tocadas e do commit no ramo de desenvolvimento; a autorização permanente de commit e push vai escrita no `CLAUDE.md` do site; o que depende de aprovação espera no ramo de desenvolvimento | `esteira/18-publicacao-e-manutencao.md`, seção 6.4; remissões nas seções 6.1 e 6.2 |
| Os pontos que exigiam pedido a cada vez, ajustados para remeter à 6.4 | `esteira/00-principios.md` (princípio 13), `esteira/01-processo.md`, `esteira/modelos/claude-do-projeto.md` (a autorização permanente, com o lugar do autor dos commits), `01-roteiro-da-sessao.md` (etapas 2, 8 e 11), `00-do-pedido-ao-site.md`, `CLAUDE.md`, `claude/README.md`, `claude/novo-site.md`, `claude/ferramental.md`, `claude/commands/publicar.md`, `manutencao.md` e `proxima-etapa.md`, `qualidade/13-integracao-continua.md` (seções 5 e a de permissões) |

**O que continua a pedido explícito:** a virada do domínio, o espelho privado, a volta atrás com `--force-with-lease`, o aviso ao IndexNow, qualquer serviço de terceiros e a dependência fora da lista aprovada.

**O que revoga:** a homologação por túnel temporário como caminho da conferência de cada mudança; "commit, push e publicação só com pedido explícito" como regra geral.

**Para os sócios:** cada site existente precisa receber a autorização no `CLAUDE.md` próprio (Governança), com o autor dos commits.

**A prova:** só documentos mudaram, sem ferramenta, base, régua nem comando.
