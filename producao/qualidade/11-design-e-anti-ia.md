---
tipo: regra
estado: vigente
atualizado: 2026-11-26
descricao: "A qualidade que nenhuma máquina mede sozinha, transformada em porta: quando a avaliação anti-IA roda, quem decide e como se registra o veredito; a lista de revisão de 22 itens, com o instrumento que confere cada um; os testes de…"
---

# 11 · Design e anti-IA

> **Para que serve.** A qualidade que nenhuma máquina mede sozinha, transformada em porta:
> - quando a avaliação anti-IA roda, quem decide e como se registra o veredito;
> - a lista de revisão de 22 itens, com o instrumento que confere cada um;
> - os testes de unicidade e do desconhecido, como verificação;
> - a linha de base de 07.10.2026: o que a primeira aplicação achou no site do Atlas e nos três sites de exemplo;
> - desde 08.11.2026, **os três críticos de fora** (o de IA, o de qualidade e o painel de direção de arte), **a régua do júri** com as notas reais, **o protocolo das capturas** a densidade 2 e a ficha da troca no veredito (seção 11).
>
> O **método** (as marcas por categoria, os pesos, as fontes que a lista revê a cada trimestre) está em `../esteira/11-anti-ia.md`. O **padrão** do que buscar (composição, tipografia, cor, imagem, movimento), em `../esteira/04-direcao-de-arte.md` a `../esteira/09-movimento.md`.
>
> **Estado.** O método é DECIDIDO como prática de trabalho desde 07.10.2026, a pedido do usuário: "registre isso, pois futuramente vou querer que você reutilize esse método avaliativo". A avaliação como porta formal, com o critério da seção 3, é RATIFICADO. A linha de base está registrada, e **nada foi corrigido**: as correções aguardam os sócios e estão listadas em `../esteira/99-rastreabilidade.md`. **Revisto em 08.11.2026,** pelo condutor, Matheus Castro Oliveira de Luna Garcia: a marca de IA se troca, e não só se corrige; o crítico de fora único virou os três críticos, com a régua do júri; as capturas passam a densidade 2 (`../estudos/2026-11-08-anti-ia-e-criticos.md`; o registro, `../estudos/2026-11-08-integracao-3-avaliacao.md`). No mesmo dia, na integração 6 (`../estudos/2026-11-08-integracao-6-voz-e-fidelidade.md`): o crítico de direção de arte confere a voz contra a folha de voz aprovada, como parte do conteúdo (seções 11.2, 11.5 e 11.6.3).

---

## 1. Por que é porta

**Regra.** Nenhum rascunho vai ao cliente e nenhum site é publicado sem a avaliação anti-IA e a lista de 22 itens, com o veredito registrado.

**Objetivo.**
- **O que custa é a suspeita.**
  - Conteúdo tido como gerado por IA perde confiança, qualquer que seja a autoria real (Raptive, 2025, pesquisa de empresa interessada) [FU].
  - Revelada a imagem de IA, a confiança migra para os sites com foto real, com mais força em saúde (CHI 2026, n = 43, https://doi.org/10.1145/3772363.3798849) [V].
  - Nos nichos regulados do Atlas (nutrição, odontologia, psicologia, medicina, advocacia), a confiança é o produto.
- **A semelhança é medida e anterior à IA.**
  - Os sites ficaram mais parecidos desde ~2007, sobretudo no leiaute (Goree et al., CHI 2021, https://doi.org/10.1145/3411764.3445156) [V].
  - Os modelos de linguagem agravam, porque produzem a resposta mais típica: a "convergência distributiva" (Anthropic, https://claude.com/blog/improving-frontend-design-through-skills) [V].
- **A régua não vê isto.** A régua prova o piso: contraste, alvo, peso. Uma página pode passar em tudo e ainda parecer que ninguém escolheu nada (`01-metodologia.md`, seção 10).

**O que não é objetivo: o estranho na estrutura** (REVISTO em 10.11.2026, pelo condutor; correção P6 de `../estudos/2026-11-10-limitantes-de-design/correcoes/05-P-processo.md`). A primeira impressão (17 a 50 ms) favorece o site que se parece com um site do gênero na estrutura e na navegação (Tuch et al., 2012, https://doi.org/10.1016/j.ijhcs.2012.06.003) [FU]: o menu no alto, a ação à vista, o rodapé com o contato. Essa prototipicidade vale para onde as coisas ficam. **Na camada da marca** (o tipo, a cor, a fotografia, o texto, a composição de cada cena e o momento-assinatura), o critério é a criatividade da régua do júri (seção 11.2), em que 9 e 10 são "uma ideia que o nicho nunca viu": ali, o familiar por omissão é a marca de IA, e o incomum com origem na marca é a assinatura.

---

## 2. Quando, e quem

| Momento | O quê | Quem faz | Quem assina |
|---|---|---|---|
| Fim de cada passe de design, **a partir das telas-chave (N4)** | A varredura das marcas, com a ficha da troca de cada uma, a contagem da série (seção 3, passo 2b) e os 22 itens, como autoconferência. Nas miniaturas e nas rotas da N3, vale só a pergunta da origem de cada escolha (`../esteira/04-direcao-de-arte.md`, seção 5) (desde 10.11.2026, P6) | O Claude Code | — |
| **Cada rodada de lapidação** (09.10.2026; revisto em 08.11.2026) | Os três críticos de fora, cada um num agente novo, sem o histórico: o de IA e o de qualidade, em duas instâncias; o de direção de arte, num painel de três, calibrado contra as âncoras do júri (seção 11). Cada apontamento vem com a proposta | Subagentes do Claude Code | Quem conduz faz a síntese e a troca (`../esteira/11-anti-ia.md`, passo 6); as propostas de direção vão ao condutor |
| **Porta do rascunho** (o site da segunda checagem) | A avaliação completa (seção 3) | O Claude Code | O sócio de desenvolvimento (Matheus Castro Oliveira de Luna Garcia) |
| **Porta de publicação** | A reavaliação, com o texto e as fotos finais, e o teste do desconhecido com alguém de fora | O Claude Code e um sócio | O sócio de desenvolvimento |
| Redesenho, ou o pedido "avalie com o método anti-IA" | A avaliação completa | O Claude Code | Quem pediu |
| A cada trimestre | A revisão da lista de marcas, nas fontes de `../esteira/11-anti-ia.md` | O sócio de desenvolvimento | — |

**Objetivo.** A marca de IA é **escolha**, não erro: a mesma tarja numa palavra pode ser assinatura num site e marca de IA noutro. Escolha precisa de dono. Quem constrói não é a melhor pessoa para ver o genérico no que construiu. Por isso o veredito é revisto por outra pessoa, e o teste do desconhecido usa alguém de fora do projeto.

---

## 3. A avaliação como verificação

Os passos do método (`../esteira/11-anti-ia.md`), com o que cada um produz para o relatório:

| Passo | O que se faz | O que fica registrado |
|---|---|---|
| **0 · O briefing visual** | Cinco linhas: o assunto, o público, a tarefa principal da página, três adjetivos da marca e **o único elemento memorável** declarado | As cinco linhas. **Sem elas não há avaliação**: não se separa assinatura de padrão |
| **1 · As capturas** | Pelo protocolo da seção 11.3: a 1440 × 900 com densidade 2 e a 390 × 844 com densidade 3, em PNG; uma por cena, a página inteira para o ritmo, os recortes 1:1 das fotos com a ampliação efetiva e a tira de quadros do movimento, **com movimento normal** (o que o visitante vê). Os estados: menu aberto, hover da ação principal, formulário com erro | As capturas, datadas. A captura de página inteira pode reiniciar a animação de entrada: título que "some" nela se confere no navegador antes de virar achado (aconteceu em 07.10) |
| **2 · A varredura** | As marcas, categoria por categoria: tipografia, cor e superfície, leiaute, cromo de modelo, movimento, texto, imagem, detalhes e **a página chapada** (P, desde 08.10.2026, à noite) | Cada achado com o lugar exato: página, seção, arquivo |
| **2b · A contagem da série** (desde 14.10.2026) | Por página, a 1440 e a 390 px: cada efeito (quantos elementos o correm na carga, ao rolar, sob o ponteiro e no toque), cada molde de seção e de cena e os blocos repetidos entre páginas (`../esteira/20-repeticao-dentro-do-site.md`, seção 3). Pedido do usuário de 14.10.2026: "parecendo que você está spamando os mesmos componentes" | A tabela da contagem, com o antes e o depois de cada correção. O mesmo efeito ou molde em mais de um bloco da página, ou em todas as páginas, é M1 até prova em contrário: fica no lugar dele, e as outras ocorrências recebem o momento de cada cena, nunca o vazio; ou o registro diz por que é sistema |
| **3 · O prompt parecido** | Imaginar, ou gerar de fato, a página padrão para um briefing parecido ("site de barbearia de bairro") | O que coincide com ela, revisto ou justificado por escrito |
| **4 · A unicidade** | Sem logotipo, a capa lado a lado com os outros clientes do Atlas no mesmo nicho, com as referências-alvo do quadro do projeto (`../esteira/12-inspiracao-e-referencias.md`, seção 6.1) e, no [P] e no [C], com três concorrentes locais do briefing (`../esteira/04-direcao-de-arte.md`, passo 9): alguém reconhece a marca? | Os ativos distintivos (famosos **e** só desta marca) e os genéricos; o resultado do portão de unicidade (seção 9) |
| **4b · A vitrine** | A capa e uma página interna lado a lado com as referências-alvo do quadro do projeto (com as notas do júri), e só com elas, sem os sites do Atlas (desde 25.11.2026), a 1440 e a 390 px: está na faixa das referências? Quanto falta, nota a nota? (`../esteira/00-principios.md`, seção 9; `../esteira/19-o-padrao-atlas.md`, seção 8.6) | O par de capturas, a nota do painel de direção de arte (seção 11) e o veredito de quem julgou. A média do painel abaixo de 6,5, o piso da Menção Honrosa, é marca P7, de peso alto |
| **5 · O desconhecido** | Para cada peça visual: "o que alguém que não sabe diria que isto é?" | A resposta, de quem respondeu. Nasceu na produção dos doze demos, em setembro de 2026, quando um manômetro foi lido como "relógio" |
| **6 · A troca e o veredito** | A ficha da troca de cada marca (`../esteira/11-anti-ia.md`, passo 6): o diagnóstico com a função, duas ou três substituições, a escolhida e a prova; a tabela de achados (seção 7), com a contagem por categoria; e a nota do painel de direção de arte (seção 11) | As fichas e a nota, com a média, a faixa e o desvio de calibração, assinadas |
| **7 · A reavaliação** | Depois de trocar, capturas novas; a comparação às cegas de cada troca, de cada adição de peso alto e de cada retirada (seção 11.6.4) | A troca de uma marca costuma revelar a próxima; a que piorou a tela se desfaz pela prova |

**O protocolo de captura da primeira aplicação (07.10.2026).** Mesa: 1440 × 900 a 1×, com as barras de rolagem ocultas. Celular: 390 × 844 a 2×, com toque emulado e sem hover. Em cada página: esperar as fontes e mais 2,5 s; capturar a primeira tela antes de rolar; rolar devagar até o fim e voltar ao topo antes da página inteira. Formato: JPEG, com qualidade 70 na página inteira e 82 na primeira tela. A rodada gerou 177 arquivos (25 MB) das 24 rotas nas duas larguras, mais 74 quadros de rolagem da barbearia, sem erro, sem pedido falho e sem rolagem lateral. **Como ler as capturas:** na página inteira, as entradas aparecem no estado final e as animações em laço, no primeiro quadro; o canvas fixo da barbearia só aparece na primeira tela; o estado ao vivo segue o relógio (o depósito dizia "Fechado agora · abre amanhã, 7h" às 20:45 de uma quarta); a pilha de passos escreve estilo em linha enquanto está na tela; o aviso de CSS pré-carregado e não usado no início (as fontes de Para quem) é provável pré-busca, e não defeito.

**Desde 08.11.2026, o protocolo é o da seção 11.3.** O de 07.10.2026, acima, a 1× e em JPEG de qualidade 70 na mesa, fica como registro: ele escondia a falta de nitidez. No site de Andreia Meireles, a foto da capa saía ampliada 2,25× numa tela de densidade 2, e nenhum crítico a viu (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`, seção 2.1).

**A classe de cada achado:**
- **Assinatura:** escolhida pelo briefing, com motivo escrito.
- **Marca de IA:** está ali porque é o padrão. **Só esta se troca**, pela ficha do passo 6 do método: o diagnóstico, duas ou três substituições e a escolhida. A retirada pura só passa com a prova de que eleva o que fica.
- **Neutra:** convenção de uso, como o menu no alto.

**O peso:**
- **Alto:** no **ponto de decisão**, que é o título da capa ou a ação principal.
- **Médio:** numa seção.
- **Baixo:** no rodapé, num detalhe repetido.

**O critério da porta.** A porta da etapa de verificação é "régua sem falha e anti-IA sem marca de peso alto" (`../esteira/01-processo.md`, etapa 7). Em detalhe:

| Situação | A porta |
|---|---|
| Marca de IA de peso **alto** | **Reprova** o rascunho e a publicação até ser trocada (a ficha do passo 6, com a prova) ou reclassificada como assinatura, com o motivo escrito: o briefing, a identidade aprovada ou um pedido do condutor. A retirada pura não fecha a porta sem a prova de elevação |
| Marca de IA de peso médio | Não impede o rascunho. Na publicação, cada uma tem decisão registrada: corrigir, ou manter com o motivo |
| Marca de IA de peso baixo | Listada; troca-se quando houver janela |
| A média do painel de direção de arte abaixo do piso (P7, o da Menção Honrosa; seção 11.8) | **Reprova** o rascunho e a publicação, com as propostas do painel para subir |
| A média do painel acima do piso e abaixo da meta da porta (seção 11.8) | Não reprova: segue a regra de parada da seção 11.8, regra 4 |
| A retirada sem a prova dos quatro passos (`../esteira/11-anti-ia.md`, passo 6) | Não conta como correção: a retirada se desfaz, ou entra uma das substituições da ficha |
| Nenhum ativo distintivo no teste de unicidade | Reprova (RATIFICADO): o site não tem identidade |
| Peça visual que carrega informação lida como outra coisa no teste do desconhecido | Reprova (RATIFICADO). Se a peça é decoração, registra-se a decisão |

**Objetivo do critério.** Transformar o julgamento em decisão registrada. O que se aceita fica com dono e motivo; o que não se decide não passa.

---

## 4. O teste do desconhecido, na prática

**Regra.** Antes da publicação, uma pessoa **de fora do projeto** olha o site no celular e responde, sem ajuda:
1. Depois de 5 segundos na primeira tela: "O que é este lugar? De que ramo? Onde fica?"
2. Depois de 30 segundos: "O que se pode fazer aqui?"
3. Para cada peça visual que carrega informação (o gráfico, o diagrama, o objeto 3D, o ícone sem texto): "O que é isto?"

**Quem.** Alguém que nunca viu o projeto: um familiar ou um conhecido, de preferência do público do cliente. Nunca um sócio que acompanhou o desenho.

**Como conferir.** As respostas vão para o relatório de QA com a data. Resposta errada em peça que carrega informação é achado de peso alto.

---

## 5. A lista de revisão de 22 itens

A lista do padrão de design do Atlas, de 08.10.2026, que antes estava em `documentacao/atlas--padrao-de-design.md`, seção 9, no repositório do Atlas. Cada item tem o instrumento que o confere.

| # | Item | Quem confere |
|---|---|---|
| 1 | Um ponto focal por tela; dois elementos grandes, como ponto de partida; os tamanhos só da escala, com um papel dominante (`../esteira/07-composicao.md`, seção 4), fora o cabeçalho, o rodapé e os rótulos (REVISTO em 10.11.2026, pelo condutor: saiu "três tamanhos de tipo"; a escala é o repertório do site, não de uma tela; desde 08.11.2026, a régua não reprova o número, e o crítico confere a hierarquia) | Avaliação anti-IA; o painel de direção de arte (seção 11) |
| 2 | A 360 e a 390 px, a primeira tela diz o que é o negócio e onde; a ação até 60% da altura (45% na mesa) | Régua, bloco 6 (aviso; no celular, 60%; na mesa, só "nenhuma ação na primeira tela", sem os 45%) e leitura |
| 3 | Linhas de 45 a 75 caracteres (nunca acima de 80); nada justificado; centralizado só até três linhas; espaço só na escala de 4 px | A régua avisa a linha acima de 80 caracteres, contada letra a letra (o `ch` não é caractere: `../esteira/05-tipografia.md`, seção 8); a busca nas classes, para o espaço entre colchetes (`grep -rnE '\b(p|m|gap|space-[xy])[xytrbl]?-\[' app components`; a base não tem lint); e leitura |
| 4 | A escala fixa da direção (`../esteira/05-tipografia.md`, seção 6.0): todo texto num token `--text-<papel>`, o mesmo h1 em todas as páginas, nada maior que o h1 fora do display marcado; a razão título/corpo da direção; o máximo de cada faixa até 2,5 vezes o mínimo, ou a `conferir-zoom` sem falha (WCAG 1.4.4) | `conferir-escala` (falha: `02-regua.md`, seção 15); `conferir-zoom` (falha: `02-regua.md`, seção 16); a régua mede a razão (relatório); a avaliação anti-IA julga |
| 5 | Duas famílias por padrão, e a terceira com papel e motivo no `identidade.md`; a capa em exibição (razão ≥ 4, a régua avisa, salvo a capa cujo dominante não é o texto, com o tipo declarado em `data-capa`: `../esteira/05-tipografia.md`, seção 6.3; `../esteira/11-anti-ia.md`, T7); nenhum deslocamento quando a fonte chega | Régua, blocos 5 (fontes, CLS) e 6 (a razão da capa) |
| 6 | Corpo de 16 px ou mais, entrelinha de 1,5 a 1,6; algarismos tabulares nos preços, nos horários e nas sessões | Leitura dos tokens e da tela; a régua avisa a fonte sem `tnum`, que faz o `tabular-nums` não mudar nada |
| 7 | `balance` nos títulos; nenhuma palavra sozinha na última linha a 360, 768 e 1280 px | Leitura nas capturas; a regressão visual mantém o que foi aprovado |
| 8 | Contraste medido: texto ≥ 4,5:1; texto grande, interface e foco ≥ 3:1 | Régua, bloco 4 |
| 9 | A ação e o acento como papéis distintos, dentro do orçamento de área; o mapa de valor da página (os fundos, os cortes, as emendas, nenhum salto duplo sem motivo, nenhuma névoa). A cor do logotipo do cliente não é marca | `conferir-cor` (aviso: `02-regua.md`, seção 14); avaliação anti-IA |
| 10 | Fotos reais do cliente onde a foto é prova (nenhuma foto de banco nem imagem de IA que represente o cliente; o repertório de banco, com a licença registrada, só onde não é prova: `../esteira/08-imagem-e-fotografia.md`, seção 2.2), uma luz por conjunto, autorizações guardadas; **nenhuma foto acima de 1,25× de ampliação efetiva a densidade 2**; AVIF ou WebP com as dimensões declaradas; a maior imagem da primeira tela com prioridade | `conferir-imagem` (falha: `02-regua.md`, seção 13); avaliação anti-IA (as fotos); leitura do código (formato, dimensões, prioridade); a pasta de autorizações (`../esteira/17-conformidade-e-normas.md`) |
| 11 | Movimento de interface até 300 ms; saídas ~25% mais curtas; a entrada da capa e das cenas coreografadas com a duração do roteiro de movimento, uma vez, com o título e a ação legíveis e clicáveis desde o primeiro quadro (`../esteira/09-movimento.md`, seção 2) | Avaliação anti-IA; leitura dos tokens de duração; a tira de quadros (seção 11.3) |
| 12 | Ação de teclado em 0 ms; nenhuma animação em ação frequente | Leitura; teste de ponta a ponta do teclado |
| 13 | O que se move, pelo compositor por padrão (`transform`, `opacity`, `translate`, `rotate`, `scale`); o resto (`filter`, `clip-path`, `mask`) com a régua dos quadros aprovando (`../esteira/09-movimento.md`, seção 5); a troca de cor no hover e no foco (cor, fundo, borda, filtro) pode transitar; nunca `transition: all`; hover e toque interrompíveis; arrastar com mola | Verificação do CSS compilado (`03`, seção 5); avaliação anti-IA |
| 14 | Com movimento reduzido: nada desloca, nenhum parallax, dissolução até 150 ms, nada some | Régua, bloco 2 (nada some, nada sem fim); leitura (o deslocamento) |
| 15 | O que se move sozinho por mais de 5 s tem pausa e para fora da tela; nada sequestra a rolagem (M8); a rolagem ligada, a cena presa e a rolagem com inércia só pelas receitas de `../esteira/09-movimento.md`, seção 15, com a versão reduzida e o conteúdo legível sem elas (revisto em 08.11.2026; a inércia, com o quadro "DEPENDE DOS SÓCIOS" de `../esteira/11-anti-ia.md`, M8) | Régua, bloco 2 (o que se move com movimento reduzido); leitura; `conferir-passivas` (as passivas e a cobertura) |
| 16 | INP até 200 ms num Android intermediário; troca de página até 400 ms | Medição da interação (`08`, seção 6); aparelho real (`08`, seção 8) |
| 17 | Todo controle com hover, foco (≥ 2 px, ≥ 3:1), ativo, desabilitado e carregando; alvo de toque de 44 px; o rótulo numa linha só | Régua (foco visível, alvo, rótulo partido); leitura dos estados; axe nos estados abertos. No site estático sem formulário, o "desabilitado" e o "carregando" não se aplicam: registre assim |
| 18 | Espera: nada abaixo de 1 s; esqueleto de 2 a 10 s; barra acima | Teste de ponta a ponta com a rede estrangulada; leitura. Sem nada que espere (o site estático sem envio), não se aplica: registre assim |
| 19 | Formulário: até cinco campos, rotulados; obrigatórios e opcionais marcados; validação ao sair do campo; a confirmação diz o prazo de resposta | Teste de ponta a ponta do formulário; leitura |
| 20 | Marcações de compartilhamento em toda página (imagem com menos de 600 KB); ícones; `theme-color`; página 404 | Régua, bloco 3 (as marcações e a imagem que abre; o peso da imagem, não); teste da 404 (`05`) |
| 21 | O WhatsApp na primeira tela, e o telefone ao lado dele (também na primeira tela quando o negócio atende por telefone: `../esteira/14-funcionalidades/01-base-de-todo-site.md`, seção 2); nome, endereço, telefone, horário, CNPJ e registro do conselho no início e no contato; dados estruturados válidos | Leitura; coerência e dados estruturados (`10`, seções 6 e 7) |
| 22 | As normas do conselho do nicho conferidas, com zero termo vedado | `10`, seção 3 |

**A divisão original**, registrada no padrão de design: a régua mede os itens 2, 5, 8, 15, 17 e 20; a avaliação anti-IA julga os itens 1, 4, 9, 10, 11 e 13; o resto é revisão de quem produz. A coluna acima acrescenta os instrumentos propostos nesta pasta.

**Duas lacunas que a régua pode fechar** (RATIFICADO, como aviso, `02-regua.md`, seção 10):
- os 45% da primeira tela na mesa, item 2;
- o peso da imagem de compartilhamento, abaixo de 600 KB, item 20.

---

## 6. A linha de base de 07.10.2026

A primeira aplicação do método: 24 endereços (as 23 páginas e a 404), a 390 e a 1440 px. As capturas ficaram na pasta temporária da sessão, sem versão. **Nada foi corrigido.** Esta tabela é a referência para a próxima avaliação: o que mudou, o que foi decidido, o que continua.

**O site do Atlas (sete páginas)**

| Achado | Onde (no repositório do Atlas) | Classe | Peso |
|---|---|---|---|
| Palavra do título destacada pela tarja de bronze, em todas as aberturas | `components/paginas/abertura-de-pagina.tsx` (Spell UI, `highlighted-text.tsx`) | Marca de IA | Alto |
| Onda de cor só no "24h" do título da capa | `components/secoes/capa.tsx` (`gradient-wave-text.tsx`) | Marca de IA (o slogan justifica o destaque; o gesto, não) | Alto |
| Rótulo "01 / 06 — Para quem" acima de cada título; páginas numeradas sem serem sequência | Aberturas e pé das páginas | Marca de IA | Médio |
| Capa centralizada: título, parágrafo, dois botões | `components/secoes/capa.tsx` | Marca de IA (a esfera é assinatura) | Médio |
| Faixa de números grandes com legenda (10 · 0 · 1 · 2) e a da Condição de Fundação (50% · 12 meses · 3) | Início, Planos | Marca de IA | Médio |
| Grade 3×2 de cartões iguais (as seis portas) | Início | Marca de IA | Médio |
| Faixa de nichos rolando sem fim | Início | Marca de IA | Baixo |
| Ponto médio entre metadados; "›" no fim dos vínculos | Todo o site | Cromo de modelo | Baixo |
| Entrada com subida e esmaecimento em vários blocos | Aberturas, seções | Marca de IA | Médio |
| Aforismos em dois tempos nos títulos de seção | Conteúdo (`conteudo/site.ts`) | Texto | Médio |
| Família padrão (San Francisco e Inter) sem tratamento que carregue a personalidade; título de 80 px sobre corpo de 17 px | `app/globals.css` | Escolha do usuário; o **tratamento** é que falta | Médio |
| Esfera de bronze, globo do logotipo, vidro líquido | Capa, cabeçalho, O Atlas | **Assinatura** | — |

**Os sites de exemplo**

| Site | Assinatura | Marcas de IA |
|---|---|---|
| Nutrição (Essencial) | A folha impressa: capitular, numeração romana, nota de rodapé da norma | O agrupamento creme + serifa de alto contraste + acento terracota; filetes de jornal; marca-texto numa palavra |
| Depósito (Profissional) | A ficha técnica: talão, código de barras, estado da loja ao vivo | Rótulos monoespaçados em caixa-alta; faixa zebrada e papel milimetrado (clichês de obra); "01 MATERIAIS" na navegação; grade de cinco cartões iguais |
| Barbearia (Completo) | As fichas de latão em WebGL, o gesto mais forte do projeto | Escuro com um acento só (latão); itálico numa palavra do título; "01 SERVIÇOS" na navegação; rótulo espaçado acima do título; nenhuma fotografia num ramo em que a equipe é a prova |

**A leitura da linha de base.** As marcas de peso alto do Atlas são os **gestos do Spell UI** adotados em 03.10, a pedido do usuário (a tarja e a onda). A regra de uso de 03.10 já dizia: "o componente entra como o gesto da marca, nunca como enfeite de catálogo — se caberia em qualquer site, é slop". A avaliação de 07.10 aplica essa regra e conclui que a tarja em todas as aberturas caberia em qualquer site. **A decisão é dos sócios**: manter como assinatura, com motivo escrito, ou trocar.

---

## 7. O registro do veredito

Uma tabela por site, no relatório de QA (`modelos/relatorio-de-qa.md`):

| Achado | Onde | Categoria | Classe | Peso | A função | As substituições (com a fonte) | Decisão (a escolhida e o porquê) | A prova | Quem decidiu | Data |
|---|---|---|---|---|---|---|---|---|---|---|
| Uma palavra do título destacada | Aberturas · `components/paginas/abertura-de-pagina.tsx` | Tipografia | Marca de IA | Alto | Dar ênfase ao fato do título | (a) a frase inteira como imagem (ERA, QP); (b) o fato concreto como título; (c) o título atravessado pela foto (CRISP) | A decidir pelos sócios (registro de 07.10.2026, anterior à ficha) | — | — | 07.10.2026 |
| As fichas de metal em relevo, em WebGL | Barbearia | Movimento | Assinatura | — | A peça-assinatura | — | Mantida: a peça-assinatura do Completo, pedida pelo usuário | — | Usuário | 01.10.2026 |

**Regras do registro:**
- A decisão "manter" sempre traz o motivo, que é o briefing, a identidade ou um pedido do usuário.
- A decisão "trocar" traz a ficha inteira (`../esteira/11-anti-ia.md`, passo 6); a decisão "tirar", a prova dos quatro passos. Desde 08.11.2026, nenhuma linha sem as substituições.
- O que o briefing escolheu e justificou **não conta como marca**, mesmo que esteja na lista.
- O que a norma exige também não conta: o selo de ficção, o registro profissional, o aviso de privacidade.
- As convenções que o visitante espera ficam: menu no alto, ação no canto, rodapé com contato, WhatsApp à vista.

---

## 8. O que esta porta não faz

- **Não substitui a direção de arte.** Ela julga o resultado; quem desenha segue `../esteira/04-direcao-de-arte.md` desde o começo. Avaliar no fim não conserta um site sem identidade.
- **Não é gosto pessoal, nem só apontamento.** Todo achado aponta a marca da lista ou o teste que falhou: o prompt parecido, a unicidade, o desconhecido. "Não gostei" não é achado. E todo achado vem com duas ou três propostas e a recomendada, e a avaliação diz também o que está no nível e fica, com a prova.
- **Não é para sempre.** A lista de marcas envelhece. O que a própria Anthropic recomendava contra o genérico em 2025 (serifa marcante, grão, cursor próprio, sombras dramáticas) virou marca de IA em 2026. A lista se revê a cada trimestre (`../esteira/11-anti-ia.md`).

---

## 9. O portão de unicidade entre clientes (automação)

**Regra.** Dois clientes do mesmo nicho dividem no máximo um dos três: o par tipográfico, a paleta ou a forma. O segundo cliente do nicho muda pelo menos dois (`../esteira/04-direcao-de-arte.md`, passo 9 e seção 6; decisão do usuário de 08.10.2026). O teste de unicidade da seção 3 confere isso a olho. Esta seção propõe a conferência automática, como **aviso**, que leva ao olho o par mais parecido.

**Objetivo.** Na vitrine do Atlas e na rua, dois vizinhos com o mesmo site seriam a prova de que o Atlas vende modelo. Com poucos clientes, o olho basta. Com dezenas, ninguém lembra de todas as capas.

**Como fazer** (RATIFICADO, sem dependência nova):
0. **A impressão digital do código** (automatizada desde 09.10.2026: `npm run unicidade`, `../base/ferramentas/unicidade.mjs`). Mede quanto do CSS e dos componentes do site é igual ao de cada site de `../referencias/` e de outros projetos (`--contra=`), sem o que é de fábrica e com o prefixo das classes normalizado. Aviso a partir de 15%, falha a partir de 30%. Calibração: até 11% entre os três exemplos sem parentesco e deles contra os dois sites de 09.10.2026; 31% do CSS e 19% dos componentes no restaurante, clonado da odontologia. Pega o que as capas não mostram: a mesma barra, o mesmo filete, a mesma escala, a mesma biblioteca.
1. **O catálogo.** A cada publicação, a capa do cliente a 390 × 844 e a 1440 × 900, sem logotipo (o logotipo escondido por uma folha de estilo na captura), e um arquivo de tokens. Ficam guardados no repositório do Atlas, ao lado do registro de identidades por nicho, que a esteira propõe criar com o primeiro cliente (`documentacao/atlas--identidades-por-nicho.md`).

   ```json
   { "cliente": "barbearia-exemplo", "nicho": "barbearia", "fontes": ["<título>", "<texto>"],
     "acento": "oklch(0.72 0.11 75)", "fundo": "oklch(0.18 0.01 60)", "raio": "4px" }
   ```

2. **A semelhança das capas**, por um hash perceptual (dHash de 64 bits), com o leitor de PNG da régua:

   ```js
   // ferramentas/unicidade.mjs — node ferramentas/unicidade.mjs <capa-nova.png> <pasta-do-catálogo>
   import { readdirSync, readFileSync } from "node:fs";
   import path from "node:path";
   import { lerPng } from "./regua/png.mjs";

   // A imagem reduzida a 9 × 8 tons de cinza; cada bit diz se a célula é mais clara que a vizinha da direita.
   function dhash(arquivo) {
     const { largura, altura, canais, px } = lerPng(readFileSync(arquivo));
     const soma = new Float64Array(72);
     const conta = new Uint32Array(72);
     for (let y = 0; y < altura; y++) {
       const cy = Math.min(7, Math.floor((y * 8) / altura));
       for (let x = 0; x < largura; x++) {
         const cx = Math.min(8, Math.floor((x * 9) / largura));
         const i = (y * largura + x) * canais;
         soma[cy * 9 + cx] += 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
         conta[cy * 9 + cx]++;
       }
     }
     let bits = 0n;
     for (let y = 0; y < 8; y++)
       for (let x = 0; x < 8; x++) {
         const a = soma[y * 9 + x] / conta[y * 9 + x];
         const b = soma[y * 9 + x + 1] / conta[y * 9 + x + 1];
         bits = (bits << 1n) | (a > b ? 1n : 0n);
       }
     return bits;
   }
   const distancia = (a, b) => [...(a ^ b).toString(2)].filter((d) => d === "1").length;

   const [nova, catalogo] = process.argv.slice(2);
   const h = dhash(nova);
   for (const arquivo of readdirSync(catalogo).filter((n) => n.endsWith(".png"))) {
     const d = distancia(h, dhash(path.join(catalogo, arquivo)));
     console.log(`${String(d).padStart(2)} de 64 bits · ${arquivo}${d <= 10 ? "  ← parecida: comparar lado a lado" : ""}`);
   }
   ```

3. **A diferença dos tokens**, entre clientes do mesmo nicho:
   - o par de fontes igual ou não;
   - o raio igual ou não;
   - a distância de cor do acento e do fundo em OKLab (ΔE_OK, a distância euclidiana em L, a, b, com a = C·cos h e b = C·sin h).

   **Aviso** quando dois dos três (par, paleta, forma) coincidem.

**A calibração.** Os três sites de exemplo do Atlas, que já são sem parentesco, dão a distância "normal" entre marcas diferentes. O limite do aviso (os 10 bits acima e a distância de cor que conta como "a mesma paleta") sai dessa medida, e não deste documento [NV]. Rode, leia, ajuste, e só então use (`02-regua.md`, seção 10).

**Como conferir.** O resultado entra no relatório de QA do rascunho. Todo par apontado como parecido foi comparado lado a lado, sem logotipo, com a decisão escrita.

---

## 10. A auditoria contra um conjunto de regras

**Regra.** Quando se pede para aplicar um conjunto de regras (as Diretrizes de Design Premium, uma lista de revisão, uma norma) a interfaces que já existem:
1. **Inventariar antes de mudar,** regra por regra, em todas as páginas, a 390 e a 1440 px, com o lugar e a contagem: famílias de fonte, tamanhos fora da escala, sombras pesadas, espaços fora da grade de 4 px, controles sem estado.
2. **Separar o que é identidade.** Todo achado que pode ser escolha de marca (uma fonte, uma cor, um efeito) vai ao usuário como pergunta, com a recomendação, **antes** de mudar, no PDF de decisões (`../esteira/12-inspiracao-e-referencias.md`, seção 6.4), nunca no chat.
3. **Aplicar** o que foi decidido.
4. **Medir o antes e o depois** com o mesmo instrumento (a régua e as capturas) e registrar a tabela no relatório de QA.

**Objetivo.** A regra ataca o genérico; o inventário mostra o tamanho do problema, e a pergunta protege o que é da marca. O caso do Atlas, em 03.10.2026 (`web/CLAUDE.md`, no repositório do Atlas): nas sete páginas, as famílias passaram de 3 para 1; os tamanhos, de 62 para os 7 degraus; as sombras pesadas (de 42 a 90% de opacidade), de 5 grupos para 0; os espaços fora da grade, para 0; a fonte baixada, de 52,5 para 22,9 KB, com o script inicial igual. Três escolhas de identidade foram perguntadas antes: a fonte (San Francisco e Inter), a cor (navy e creme, não o slate) e o alcance nos sites de exemplo (só espaço e estados).

**A lição.** O mesmo passe retirou os efeitos de identidade (o orbe sob o cursor, a cena, o grão, o halo, o titânio do celular, o brilho das ações) sem perguntar, e o usuário mandou devolvê-los no mesmo dia ("coloque de volta"). Efeito de identidade não é violação: entra na pergunta do passo 2.

**Como conferir.** O relatório de QA traz a tabela de antes e depois por regra e as perguntas feitas, com a resposta e a data.

---

## 11. Os três críticos e a régua do júri

> **DECIDIDO em 08.11.2026,** pedido do condutor, Matheus Castro Oliveira de Luna Garcia: "Veja como melhorar o crítico de IA, de qualidade e da direção de arte, para que a avaliação seja a mais justa possível." E: "Continue usando o júri do Awwwards como referência nas avaliações." As âncoras da seção 11.2 são as notas lidas em 08.11.2026; revisam-se a cada trimestre, com as marcas (`../esteira/11-anti-ia.md`, seção 9). O estudo: `../estudos/2026-11-08-anti-ia-e-criticos.md`, seção 5. REVISTO em 08.11.2026, pelo condutor: o crítico de fora único de 09.10.2026 (`../esteira/19-o-padrao-atlas.md`, seção 8.5), que comparava as capturas só com a vitrine do Atlas, listava "as dez maiores distâncias" e terminava em "Não elogie".

### 11.1 · O que tornava a avaliação injusta

| O defeito | A evidência | O que muda |
|---|---|---|
| A nota sem âncora | Os críticos davam notas do Awwwards sem nenhuma nota real ao lado (o site de Andreia Meireles, rodadas 10 a 19); a meta de "8 ou mais nos quatro critérios" (rodada 15) estava acima de todos os premiados do nicho verificados (seção 11.2) [V] | A rubrica ancorada em notas reais (11.2) e a calibração (11.4) |
| A imagem que não se vê | As capturas a 1× e em JPEG de qualidade 70 (o protocolo de 07.10.2026, seção 3) [V] | PNG a densidade 2, por cena, e os recortes 1:1 (11.3) |
| O movimento que não se vê | As capturas paradas | A tira de quadros e o vídeo (11.3); desde 10.11.2026, a tira densa e a navegação pelo crítico, porque o modelo não lê o vídeo (11.3, item 4) |
| Um crítico só | Uma amostra de um; o júri humano discorda de 5,00 a 9,70 no mesmo site (Why Zero) [V] | O painel de três, com a média e a faixa (11.4) |
| O crítico que desfaz o anterior | "O ramo em três formas" (rodada 10) e, depois, o ramo em três desenhos acusado e trocado por "Um desenho de folha só" (rodada 18) [V] | A direção aprovada e a lista "Decidido" como referência fixa (11.5) |
| "Não elogie" | O pedido do crítico de fora até 08.11.2026 [V] | "O que está no nível e fica", com a prova; a crítica específica e positiva é a mais útil (Yuan et al., 2016) [V] |
| A distância sem proposta | "As dez maiores distâncias" [V] | Nenhum apontamento sem proposta; a pergunta "o que acrescentar" (11.6) |
| A nota como alvo | As rodadas "rumo à nota 8" (rodadas 15, 17 e 18) [V] | A nota mede; a direção guia. A rodada persegue a direção aprovada, e a nota diz a distância (11.5) |

### 11.2 · A régua do júri: a rubrica ancorada

**Os pesos e a conta.** Design 40%, usabilidade 30%, criatividade 20%, conteúdo 10% (https://www.awwwards.com/about-evaluation/) [V]. A nota publicada de cada site é a média ponderada das médias de cada critério: o Maxima Therapy dá 0,4 × 7,80 + 0,3 × 7,38 + 0,2 × 8,12 + 0,1 × 7,76 = 7,73, a nota publicada; o mesmo vale para o Heva (7,11) e o Renate Rechner (7,53), pela conta refeita [NV]. Cada jurado vota de 1 a 10, em números inteiros, por critério [V]. A Menção Honrosa vai a quem tem "6.5 or more from the jury"; o Developer Award, a quem passa de 7 na avaliação dos desenvolvedores [V].

**As âncoras: notas reais, lidas em 08.11.2026** [V]:

| Site | Ramo | Prêmio | Design | Usab. | Criat. | Cont. | Nota | Faixa dos jurados (total) |
|---|---|---|---|---|---|---|---|---|
| Heva Health | saúde | Site do Dia, 26.07.2024 | 7,18 | 7,04 | 7,04 | 7,25 | **7,11** | 6,30 a 8,00 |
| Renate Rechner | psicologia | Site do Dia, 13.05.2016 | 7,81 | 6,95 | 8,07 | 7,02 | **7,53** | 6,40 a 8,50 |
| ERA Residence | imobiliário | Site do Dia, 31.08.2026; Site do Mês | 7,81 | 7,30 | 7,73 | 7,53 | **7,61** | 6,60 a 8,50 |
| Son Daven | hotel | Site do Dia, 05.06.2026; Site do Mês | 7,70 | 7,16 | 8,15 | 7,59 | **7,62** | 6,60 a 8,80 |
| Floema | mobiliário urbano | Site do Dia, 13.05.2026; Site do Mês | 7,77 | 7,38 | 7,82 | 7,64 | **7,65** | 7,00 a 9,00 |
| Maxima Therapy | terapia | Site do Dia, 07.04.2026 | 7,80 | 7,38 | 8,12 | 7,76 | **7,73** | 6,10 a 8,90 |
| Why Zero | educação | Site do Dia, 07.09.2026; Site do Mês | 7,70 | 7,46 | 8,16 | 7,75 | **7,73** | 5,00 a 9,70 |
| Lando Norris | esporte | Site do Dia, 17.11.2025; Site do Ano de 2025 | 8,12 | 7,90 | 8,71 | 8,18 | **8,18** | 7,00 a 10,00 |

**Abaixo do Site do Dia, as páginas não publicam a média do júri** [V]. As Menções Honrosas lidas (Q Psychology, Institute of Health, NuPerformance, Sakara) mostram só os votos da comunidade. A Nutreed, clínica de nutrição em Alzira, Espanha, indicada em 29.01.2024, tem 15 votos da comunidade de 5,50 a 7,90, com média simples de 6,79, pela conta refeita [NV]: serve de âncora provisória da faixa entre 6,5 e 7, com essa ressalva.

**A calibração, em números** (as faixas do ano inteiro de Sites do Dia estão em `../esteira/12-inspiracao-e-referencias.md`, seção 3.7):
- **os Sites do Dia de saúde e terapia verificados vão de ~7,1 a ~7,7** (o Heva, 7,11; o Maxima, 7,73);
- a mediana dos 363 Sites do Dia de 09.11.2025 a 08.11.2026 é 7,34, e o décimo superior, 7,63;
- os Sites do Mês de 2026 lidos ficam entre 7,61 e 7,73;
- **8 em todos os critérios é nível de Site do Ano:** só o Lando Norris, Site do Ano de 2025, passa de 8 (8,18);
- entre a Menção Honrosa (6,5) e o Site do Dia do nicho (7,1 a 7,7) há menos de um ponto e meio.

**As metas** ficam fora desta seção, que os críticos leem, para não quebrar o cegamento (seção 11.8, regra 5). Quem conduz as lê na seção 11.8.

**A rubrica.** Cada crítico do painel dá uma nota inteira de 1 a 10 por critério, como um jurado, e escreve a frase da rubrica que a justifica e a âncora mais próxima. As frases são paralelas e concretas, o que reduz a variância (Kulkarni et al., TOCHI 2013, https://doi.org/10.1145/2505057) [V].

| Nota | Design (40%): a composição, a letra, a cor, a imagem, o acabamento | Usabilidade (30%): a navegação, a leitura, o celular, a resposta | Criatividade (20%): a ideia e a assinatura | Conteúdo (10%): o texto, a foto, a prova |
|---|---|---|---|---|
| **9 a 10** | Cada tela é uma composição autoral; a imagem, a letra, a cor e o movimento formam um sistema sem ponto fraco; o detalhe aguenta o recorte 1:1. Há votos de 9 e 10 de jurados no Lando Norris e no Why Zero; nenhuma média de 9 foi vista | Tudo à mão, no celular desenhado para o polegar; nenhum atrito; o movimento nunca atrapalha | Uma ideia que o nicho nunca viu, executada sem falha | A voz e a prova que só esta marca tem |
| **8** | O mundo da marca em todas as cenas, não só na capa; a imagem dominante nítida a densidade 2; a escala de razão fixa, com a exibição a 100 px ou mais; as camadas reais; os detalhes do navegador temados. Âncora: Lando Norris, 8,12 | A ação clara em toda tela; o celular desenhado, não empilhado; 60 quadros; a acessibilidade além da lei. Âncora: Lando Norris, 7,90, a maior vista | Um dispositivo de assinatura que sai do mundo da marca e que se lembra depois. Âncoras: Son Daven 8,15, Maxima 8,12, Renate Rechner 8,07, Why Zero 8,16; Lando Norris 8,71 | A voz própria, as fotos reais, a prova; cada texto útil. Âncora: Lando Norris, 8,18 |
| **7** | A abertura forte (a foto em sangria e o título de exibição) e o resto correto, mas convencional; as cenas internas voltam ao molde. Âncora: Heva, 7,18; a ERA (7,81) e o Maxima (7,80) ficam no alto desta faixa | Claro, com atritos: um diálogo na entrada, uma página longa, a ação que some no celular. Âncoras: Heva 7,04 (com o diálogo de captação), Son Daven 7,16, ERA 7,30 | Um momento memorável; o resto esperado. Âncoras: Heva 7,04; ERA 7,73 | Claro, real e específico. Âncoras: Heva 7,25; Son Daven 7,59; Maxima 7,76 |
| **6** | Limpo e correto, com uma peça própria; o resto é o molde repintado | Funciona, mas a pessoa procura a ação, ou a rolagem cansa | Competente; nada a lembrar | Correto, com frases genéricas |
| **5** | A página-documento; a pele sobre a base; a foto pequena ou mole | A tarefa principal custa; o celular quebra | Trocável por qualquer site do nicho | Slogans e preenchimento |
| **4 ou menos** | Desalinhado, ilegível, quebrado | Não se completa a tarefa | — | Texto falso ou que engana (e, no nicho de saúde, a infração ao conselho) |

**A conta de cada crítico:** o total é 0,4 × design + 0,3 × usabilidade + 0,2 × criatividade + 0,1 × conteúdo.

**A voz, no conteúdo** (REVISTO em 08.11.2026, pelo condutor). No site de cliente, a voz é a do cliente, fixada na folha de voz aprovada com o caderno (`../esteira/10-texto-e-conteudo.md`, seção 1.2; o `identidade.md`, seção 1.2). O painel confere o texto contra a folha, e não contra o gosto dele nem contra o registro impessoal da casa: o texto que soa como as frases de exemplo do cliente, nos eixos da folha, conta para "a voz própria" das faixas 8 e 9 a 10; o texto na voz genérica, ou fora da folha (o tratamento que muda, uma frase do "o que nunca se diz"), fica em "correto, com frases genéricas" (6) ou abaixo. A norma do conselho e a verdade da prova valem acima da voz: o texto falso ou que engana, e, no nicho de saúde, a infração ao conselho, ficam na faixa de 4 ou menos (a rubrica, acima), em qualquer voz.

**A usabilidade não se dá de olho só.** A régua, os 22 itens (seção 5), a régua dos quadros e, no fechamento, as heurísticas de Nielsen do `critique` do Impeccable (`15-revisao-do-impeccable.md`, seção 3) são insumos do critério; a nota de Nielsen não é nota de design.

### 11.3 · O protocolo das capturas

**Regra.**
1. **A densidade.** A mesa a 1440 × 900 com `deviceScaleFactor: 2` (a tela Retina); o celular a 390 × 844 com `deviceScaleFactor: 3`, com toque emulado e sem hover. As barras de rolagem ocultas.
2. **Por cena, e não só a página inteira.** Uma captura do tamanho da tela para cada cena, em sequência, em **PNG**. A página inteira fica para a leitura do ritmo e da composição, em PNG ou em JPEG de qualidade 90, e nunca serve à nitidez: a captura de página inteira a densidade 2 de uma página longa passa de 2880 × 20.000 px, e o modelo a reduz ao ler (até 2.576 px no lado maior) [V: https://platform.claude.com/docs/en/build-with-claude/vision].
3. **Os recortes 1:1.** Cada foto maior que 400 px na tela, recortada na densidade da captura, sem redução, com a ampliação efetiva medida (o pixel da foto por pixel da tela) e dentro do que o modelo vê sem reduzir: até 2.576 px no lado maior e até 4.784 blocos de 28 × 28 px, isto é, ⌈largura ÷ 28⌉ × ⌈altura ÷ 28⌉ (por exemplo, 1.920 × 1.920 ou 2.560 × 1.440). A ferramenta: `node producao/qualidade/regua/conferir-imagem.mjs --base=<endereço> --pagina=<cada página> --recortes=<pasta>`, que grava os recortes da mesa a densidade 2 e do celular a 3, até 1.920 × 1.920 px, centrados na foto, com o `recortes.json` ao lado (`02-regua.md`, seção 13). A ampliação acima de 1,0 é foto esticada.
4. **O movimento, visto e tocado** (REVISTO em 10.11.2026, pelo condutor; correção P4; o caderno servido e o pedido completo são a lacuna G3). O crítico não vê vídeo: o modelo lê imagens, e não o arquivo `.webm`. Por isso:
   - **a tira de quadros densa** de cada momento do roteiro de movimento (o momento-assinatura, cada transição, cada cena ligada à rolagem): um quadro a cada 100 ms no momento-assinatura e a cada 150 a 200 ms no resto, até 16 quadros por tira, numa folha só por momento (`fotografar.mjs --quadros`), com o tempo de cada quadro escrito;
   - **a navegação pelo crítico:** com o caderno servido (G3) ou o site servido, cada crítico do painel abre a página pelo Playwright e faz, no mínimo: a rolagem inteira da página no ritmo de uma pessoa; o ponteiro sobre a ação principal e sobre a peça-assinatura; o Tab da primeira tela até a ação; uma largura de 1920 px e uma de 390 px; e a mesma página com `reducedMotion: "reduce"`, que entra na tira. Ele captura o que viu e diz, no parecer, o que só apareceu na navegação. **O percurso padronizado, igual para todo crítico** (desde 10.11.2026, G3): `node ferramentas/fotografar.mjs --percurso --pagina=<endereço servido>` grava, com e sem movimento reduzido, a tira da rolagem, o ponteiro parado 1 s sobre cada `[data-ancora][data-acao]`, dez toques de Tab com o foco e o vídeo, em `material/capturas/<data>/percurso/`, com o `percurso.json`; o crítico sem o navegador do agente recebe essa pasta, com a ressalva no parecer;
   - **o vídeo** continua para as pessoas: o condutor e o teste com o público (`../esteira/04-direcao-de-arte.md`, passo 6.3).

   **A troca, e não a soma:** com a navegação, as capturas paradas do pedido caem para uma por tela-chave e a página inteira, para o pedido caber na janela de contexto do crítico. Na primeira rodada com a navegação, o registro anota os tokens e o tempo por crítico.
5. **Os estados:** o menu aberto, o foco e o hover da ação principal, o formulário com erro, o vazio e o carregando, onde houver.
6. **As referências na mesma régua.** As âncoras e as referências-alvo do projeto capturadas pelo mesmo protocolo, na mesma data da rodada ou com a data escrita. O site premiado muda depois do prêmio (o Heva de 08.11.2026 abre com um diálogo de captação que a captura de 07.11 não mostrava): a captura é a do site de agora, e a nota é a do júri de antes [V].

**Como fazer.** Com o movimento normal, contra o build de produção. A ferramenta de capturas da base faz o protocolo desde 08.11.2026 (a integração 5): `node ferramentas/fotografar.mjs --cenas --quadros --video` grava a mesa a densidade 2 e o celular a 3, em PNG, a primeira tela, as cenas, a página inteira, a tira de quadros e o vídeo de cada página (o vídeo pede `npx playwright install ffmpeg`); os recortes 1:1 vêm do `conferir-imagem --recortes`. Num site com a ferramenta anterior, o contexto e a tira se fazem assim:

```js
// a densidade e o vídeo (o contexto da captura)
const contexto = await navegador.newContext({
  viewport: { width: largura, height: altura },
  deviceScaleFactor: celular ? 3 : 2,
  isMobile: celular, hasTouch: celular,
  reducedMotion: "no-preference",
  ...(VIDEO ? { recordVideo: { dir: path.join(PASTA, "video"), size: { width: largura, height: altura } } } : {}),
});
// uma captura por altura de tela (as cenas), em PNG
for (let y = 0, n = 0; y < (await pagina.evaluate(() => document.documentElement.scrollHeight)); y += altura, n++) {
  await pagina.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y);
  await pagina.waitForTimeout(700);
  await pagina.screenshot({ path: path.join(PASTA, `${nome}-cena-${String(n).padStart(2, "0")}.png`) });
}
// a tira de quadros de uma cena ligada à rolagem: a roda em passos curtos, um quadro a cada ~150 ms
for (let i = 0; i < 24; i++) {
  await pagina.mouse.wheel(0, 90);
  await pagina.waitForTimeout(150);
  await pagina.screenshot({ path: path.join(PASTA, "quadros", `${nome}-${String(i).padStart(2, "0")}.png`) });
}
```

**A privacidade e as licenças (ficam).** As capturas das âncoras e das referências são de sites de terceiros e servem só à avaliação interna. Ficam fora do git, na pasta `material/` do projeto (`material/referencias/`) ou numa pasta do Atlas fora do kit; o kit guarda só a lista (o endereço, o prêmio, a data e as notas). As capturas do site do cliente, com as fotos dele, seguem a regra de `material/`, fora do git.

**Objetivo.** No site de Andreia Meireles, a foto da capa saiu ampliada 2,25× numa tela de densidade 2, e nenhum crítico a viu em vinte rodadas: o protocolo de 07.10.2026 capturava a 1× e em JPEG de qualidade 70 (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`, seção 2.1). Em 08.11.2026, `conferir-imagem` mediu a mesma foto e deu os mesmos 2,25× (`02-regua.md`, seção 13).

### 11.4 · O painel, às cegas e calibrado

**Regra.**
1. **Três críticos de direção de arte,** cada um num subagente novo, sem o histórico da construção, sem as notas anteriores, sem a nota que se espera e sem o nome de quem construiu. Quando o ambiente deixar escolher o modelo do subagente, pelo menos dois modelos diferentes no painel: o painel de famílias diferentes tem menos viés que o juiz único (Verga et al., 2024, https://arxiv.org/abs/2404.18796) [V]; os juízes de linguagem favorecem o que eles próprios geram (Panickssery, Bowman e Feng, NeurIPS 2024, https://arxiv.org/abs/2404.13076) [V]. Todo parecer abre com a linha "Modelo: <nome e versão>", e o registro da rodada diz "uma família só" quando todos os críticos forem da mesma família, para a faixa do painel se ler com essa ressalva (desde 10.11.2026). Um crítico de outra família de modelo, por uma segunda conta, e o designer humano de fora ao lado do painel: pendente de decisão dos sócios (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`, P1 e G1); até lá, vale o que já vale: dois modelos diferentes quando o ambiente deixar escolher, e o condutor como o único olhar humano.
2. **A calibração, antes do site.** Cada um dá as quatro notas a três âncoras de nota conhecida (seção 11.2), sem ver as notas; depois as vê e anota o próprio desvio. Se o desvio médio passar de 0,5 ponto num critério, ele recebe o desvio e refaz as âncoras uma vez, como os alunos que melhoraram ao ver o próprio viés (Kulkarni et al., 2013) [V]. O desvio de cada crítico vai ao registro. A escolha das âncoras varia de rodada para rodada, para o crítico não decorar [NV].
3. **A nota do painel:** a média de cada critério, o total ponderado e a faixa (a menor e a maior). Se a faixa de um critério chegar a 3 pontos, entram mais dois críticos, e sai o mais distante da média, como o Awwwards tira "the 3 jury scores furthest from the average" de pelo menos 18 [V].
4. **A leitura da nota.** Uma diferença entre duas rodadas menor que a faixa do painel é ruído, e não progresso [NV].
5. **O crítico de IA e o de qualidade** rodam em duas instâncias cada. O achado que só uma delas fez é conferido nas capturas antes de virar tarefa: a crítica agregada de vários avaliadores se aproxima da do especialista (Luther et al., CSCW 2015, https://doi.org/10.1145/2675133.2675283) [V].
6. **Quem julga não sabe de onde veio a solução** (desde 10.11.2026, pelo condutor; correção P1). O pedido ao crítico (11.6) não diz se a tela, a rota ou a troca veio de quem desenhou, de um crítico anterior ou do condutor, nem cita o parecer de outro crítico. O subagente que propôs uma solução nunca é reaproveitado para julgá-la: cada rodada usa agentes novos.

**Objetivo.** Os juízes de linguagem têm "position, verbosity, and self-enhancement biases", e um juiz forte chega a "over 80% agreement" com as preferências humanas (Zheng et al., 2023, https://arxiv.org/abs/2306.05685) [V]; na avaliação de interfaces, os exemplos de crítica de designers, dados ao modelo, deram "a 55% performance gain" (Duan et al., UIST 2024, https://arxiv.org/abs/2407.08850) [V]. As âncoras são esses exemplos, e o painel reduz o viés de um juiz só. Até o júri humano discorda por pontos inteiros: no Why Zero, a nota de cada jurado foi de 5,00 a 9,70 [V].

### 11.5 · A direção aprovada como referência fixa

**Regra.**
1. **O que o crítico recebe como fixo:** o caderno da direção aprovado pelo condutor, pelos doze critérios de aprovação (`../esteira/04-direcao-de-arte.md`, passo 6.4: o PDF e as telas-chave a densidade 2 em `material/direcao/`, o HTML em `direcao/`); o `identidade.md` aprovado (o mundo da marca, o mapa de valor, a escala, a grade, as composições de cena e, desde 08.11.2026, a folha de voz, seção 1.2); e a lista "Decidido" do `decisoes.md`, com o que foi decidido e quando ("um desenho de folha só, no traço do logotipo", 07.11.2026). A captura de cada cena vai ao lado da tela aprovada correspondente.
2. **Cada achado é de um de três tipos:**
   - **a distância até a direção:** a tela não cumpre a direção aprovada; corrige-se na rodada;
   - **o defeito:** corrige-se na rodada;
   - **a proposta de direção:** o achado pede para mudar a direção aprovada ou desfazer um item "Decidido"; não entra na rodada e vai ao condutor, com a evidência. Desfazer um item decidido só entra na rodada se houver defeito demonstrado (por exemplo, o contraste abaixo da lei).
3. **A rodada persegue a direção, e não a nota.** A nota do painel diz a distância; a direção diz o caminho.

**Objetivo.** Sem referência fixa, o site segue o último crítico. Com ela, dois críticos podem discordar sobre a execução, mas não reabrem a direção a cada rodada.

### 11.6 · Os textos, prontos para uso

Estes textos substituem o "pedido, para copiar" que estava em `../esteira/19-o-padrao-atlas.md`, seção 8.5. Os trechos entre `< >` se preenchem a cada rodada. Ao preenchê-los, nenhum trecho diz de onde veio a solução julgada (de quem desenhou, de um crítico anterior, do condutor) nem traz o parecer de outro crítico (seção 11.4, item 6).

#### 11.6.1 · O crítico de IA (duas instâncias)

```
Você é um diretor de arte que não participou desta construção. Você avalia se o site tem "cara de IA": escolhas por
omissão no lugar de escolhas da marca. Você não conhece o histórico do projeto, as rodadas anteriores nem as notas
dadas antes, e não deve procurá-los.

Leia:
- producao/esteira/11-anti-ia.md, seções 2, 5 e 6 (as marcas e o que não conta como marca), o passo 6 (a ficha da
  troca) e a seção 5.11 (o catálogo de substituições);
- o caderno da direção aprovado (o PDF e as telas-chave em <material/direcao/>), o identidade.md (a direção de arte
  aprovada) e a lista "Decidido" do decisoes.md. A direção aprovada é fixa: você não a julga, você mede a distância
  até ela. A cor do logotipo do cliente nunca é marca.

Veja as capturas em <pasta> (PNG a densidade 2, uma por cena, a 1440 e a 390 px; os recortes 1:1 das fotos) e a tira
de quadros do movimento em <pasta>/quadros. As referências-alvo do projeto estão em <pasta das referências>, com o
prêmio e a nota do júri de cada uma.

Para cada marca que achar, entregue uma ficha:
1. Diagnóstico: a marca (o número do catálogo), o lugar (página, cena, componente; o arquivo, se souber), o peso (alto,
   médio ou baixo, pelo passo 6), a função que ela tenta cumprir e por que, aqui, é escolha por omissão (o que um pedido
   parecido produziria no mesmo lugar).
2. Duas ou três substituições que cumprem a mesma função com os meios desta marca. Para cada uma: o que é, de onde vem
   (a linha do catálogo de substituições, uma referência premiada com o nome e a cena, ou o repertório) e as marcas
   vizinhas que você conferiu para garantir que ela não cai noutra marca.
3. A recomendada e o porquê, nesta ordem: a lei e a privacidade; a direção aprovada; o ganho esperado em design,
   usabilidade, criatividade e conteúdo; o custo.

Tirar sem pôr nada no lugar só é proposta válida se você disser o que fica e como sobe (a escala, a área, a nitidez, o
acabamento); isso será provado pela comparação do antes e do depois.

Depois das fichas, entregue:
- o que parece marca, mas é assinatura e fica: o recurso que carrega a tela e passa nas cinco perguntas da seção 6, com
  o motivo;
- o que acrescentar: pelo menos três recursos que este site não tem e que as referências do nicho mostram, ligados à
  direção aprovada, com a cena onde entram;
- as fichas que pedem para mudar a direção aprovada ou desfazer um item "Decidido", separadas, como "proposta de
  direção".

Não dê nota do júri: ela é do painel de direção de arte. Não edite arquivos.
```

#### 11.6.2 · O crítico de qualidade (duas instâncias)

```
Você é um diretor de arte e de interação que não participou desta construção. Você avalia o acabamento e o uso do site:
o que funciona, o que falha e o que falta para ele estar no nível dos premiados. Você não conhece o histórico do projeto
nem as notas anteriores.

Leia:
- producao/qualidade/11-design-e-anti-ia.md, seção 5 (os 22 itens);
- producao/esteira/19-o-padrao-atlas.md, seções 6 e 6.1 (a interface);
- producao/esteira/09-movimento.md, seção 13 (a resposta de cada papel);
- producao/esteira/16-acessibilidade.md (a WCAG 2.2 AA, que é lei);
- o caderno da direção aprovado (as telas-chave em <material/direcao/>), o identidade.md e a lista "Decidido" do
  decisoes.md, que são fixos.

Veja:
- as capturas em <pasta> (PNG a densidade 2, a 1440 e a 390 px, por cena) e os estados (o menu aberto, o foco e o hover
  da ação principal, o formulário com erro);
- os recortes 1:1 de cada foto, com a ampliação efetiva medida (o pixel da foto por pixel da tela) em <arquivo>;
- a tira de quadros do movimento em <pasta>/quadros;
- o relatório da régua em <arquivo>, e os da imagem, da cor e da escala, se houver.

Entregue:
1. Os defeitos, em ordem de peso (de P0, que impede a tarefa, a P3, de acabamento), cada um com o lugar, o que acontece,
   quem perde (a pessoa no celular, quem usa teclado, quem tem baixa visão), a correção concreta e, quando a correção
   puder ser um acabamento e não só um conserto, como fazê-la no mundo da marca.
2. A imagem: cada foto com a ampliação efetiva a densidade 2 (acima de 1,0 é foto esticada), a nitidez no recorte 1:1 e
   o tratamento (véu, grão, filtro). Rosto de pessoa real não recebe filtro.
3. O movimento, pela tira de quadros: se cada cena tem o seu momento; se a transição entre as seções e as páginas é
   contínua; se algo trava, pisca ou se repete em série.
4. O acabamento que falta: das microinterações no foco e no ponteiro, dos estados de botão, das transições, do detalhe
   tipográfico e da imagem de compartilhamento, o que este site não tem, com a proposta.
5. O que está no nível e fica, com a prova.

Nenhum apontamento sem proposta. Não dê nota do júri. Não edite arquivos.
```

#### 11.6.3 · O crítico de direção de arte (três instâncias, o painel)

```
Você é jurado do Awwwards e diretor de arte de um estúdio premiado, e não participou desta construção. Você é um de
três avaliadores independentes: não verá a avaliação dos outros, o histórico do projeto, as notas anteriores nem a nota
que se espera.

Leia:
- producao/qualidade/11-design-e-anti-ia.md, seção 11.2 (a régua do júri: os pesos, a escala e as âncoras com as notas
  reais);
- producao/esteira/12-inspiracao-e-referencias.md, seções 3.6 e 3.7 (o "menos é mais" premiado e o júri como gabarito);
- o caderno da direção aprovado (o PDF e as telas-chave em <material/direcao/>), o identidade.md (a direção de arte
  aprovada: o mundo da marca, o mapa de valor, a escala, a grade, as composições de cena e a folha de voz, seção 1.2)
  e a lista "Decidido" do decisoes.md. A direção aprovada é a referência fixa: você
  mede a distância até ela e não a troca pelo seu gosto. A voz do site é a do cliente, e não a da agência;
- o texto do site, página por página (<conteudo/> ou o texto das capturas).

Primeiro, a calibração. Em <pasta das âncoras> há as capturas de três sites premiados, sem o prêmio nem a nota. Dê a
cada um as quatro notas, de 1 a 10, em números inteiros, como um jurado. Só depois abra <arquivo das notas das âncoras>
e anote a sua diferença para o júri, critério por critério. Se a diferença média passar de 0,5 ponto num critério, diga
em que sentido você errou e corrija o seu olhar antes de seguir.

Depois, o site. Veja as capturas em <pasta> (PNG a densidade 2, por cena, a 1440 e a 390 px; os recortes 1:1 das fotos;
a tira de quadros do movimento) e as das referências-alvo do projeto em <pasta das referências>, com o prêmio e a
nota de cada uma.

Antes das notas, navegue o caderno (ou o site) servido em <endereço>, pelo Playwright: a rolagem inteira de cada
página no ritmo de uma pessoa; o ponteiro sobre a ação principal e sobre a peça-assinatura; o Tab da primeira tela até
a ação; as larguras de 1920 e de 390 px; e a página com o movimento reduzido. Capture o que viu. A nota de
criatividade só se dá depois de ver as tiras do momento-assinatura e das transições e de navegar a página; a de
usabilidade, depois do Tab e da largura de 390 px. Diga o que só apareceu na navegação.

Abra o parecer com a linha "Modelo: <o seu nome de modelo e a versão>". Entregue:
1. As quatro notas inteiras (design, usabilidade, criatividade e conteúdo), cada uma com a frase da rubrica que a
   justifica e a âncora mais próxima (por exemplo, "design 7: como o Heva, a abertura forte e o resto convencional"),
   e o total ponderado: 0,4 × design + 0,3 × usabilidade + 0,2 × criatividade + 0,1 × conteúdo. Se ajudar, as seis
   categorias da nota de desenvolvimento do Awwwards (semântica e SEO, animações e transições, acessibilidade,
   desempenho, responsividade, marcação), como observação, fora do total.
2. A distância até a direção aprovada, cena por cena: onde a tela cumpre a direção, onde fica abaixo dela e o que falta.
   A voz, como parte da nota de conteúdo: o texto contra a folha de voz (o tom, os eixos, as frases de exemplo do
   cliente, a pessoa e o tratamento, o que nunca se diz), com as frases que soam como o cliente e as que soam como
   qualquer site, cada uma com a página. A norma do conselho e a verdade da prova vêm antes da voz.
3. Se o site é mínimo (a redução com elevação) ou vazio, pelos seis princípios da seção 3.6 de 12-inspiracao.
4. A cor: a página em tons de cinza lê como estrutura? Alguma cor aparece uma vez, em área grande, sem eco nem ponte?
   Algum corte junta o salto de valor e o de matiz? A paleta conversa com a luz das fotos?
5. O que está no nível e fica, com a prova (a cena, o valor medido).
6. O que acrescentar: as cinco adições de maior ganho, cada uma com a referência premiada ou do repertório que a mostra,
   a cena onde entra, o critério do júri que sobe e quanto (de 0 a +2).
7. Cada ponto abaixo do nível, com duas ou três propostas e a recomendada. Nenhum apontamento sem proposta.
8. Separadas, as propostas que mudariam a direção aprovada ou desfariam um item "Decidido": elas vão ao condutor como
   "proposta de direção".
9. A pergunta de teto, à parte das notas e sem mudar nenhuma delas. Veja <duas âncoras de teto>, com criatividade de
   8 ou mais no júri (a escolha varia por rodada, entre as da seção 11.2: Son Daven, Maxima Therapy, Why Zero, Lando
   Norris). O que, nesta direção, a separa delas? Diga as três distâncias maiores, cada uma com a mudança que a
   fecharia (de conceito ou de mundo, e não de pixel), a cena onde entra, o critério que subiria, o que ela pede (uma
   tela, uma técnica, uma encomenda, um material ou uma autorização que o cliente teria de dar) e o que a norma do
   nicho veta nela. Separe o que cabe na direção aprovada do que pediria outra direção. Se nada levaria a direção ao
   nível delas, diga por quê.

Seja específico: a cena, o componente, o valor. Não edite arquivos.
```

#### 11.6.4 · A comparação do antes e do depois (o painel, duas vezes, com a ordem trocada)

```
Você vai comparar duas versões da mesma tela, A e B, sem saber qual é a anterior. Veja <A> e <B> (PNG a densidade 2 e,
se houver, a tira de quadros) e a tela aprovada do caderno da direção. Leia o identidade.md (a direção aprovada) e a seção 11.2 de
producao/qualidade/11-design-e-anti-ia.md (a régua do júri).

Responda, em uma frase por critério (design, usabilidade, criatividade e conteúdo), qual das duas está mais perto da
direção aprovada e mais alto na régua do júri, e dê a escolha final: A, B ou "empate". Não edite arquivos.
```

Cada troca e cada retirada vai ao painel duas vezes, com a ordem de A e B trocada. Só conta a preferência que se repete nas duas ordens (o juiz de linguagem favorece a posição: Zheng et al., 2023) [V]. A retirada passa se pelo menos dois dos três preferem o depois nas duas ordens (`../esteira/11-anti-ia.md`, passo 6).

#### 11.6.5 · A rodada e a síntese (quem conduz)

**A rodada, passo a passo:**
1. **As capturas,** pelo protocolo da seção 11.3.
2. **Os três críticos,** em paralelo, isolados: o de IA, o de qualidade e o painel de direção de arte. O detector do Impeccable roda à parte e só entra na síntese depois que os críticos terminam, como o próprio `critique` faz com as avaliações A e B ("Assessment A must finish before detector findings enter the parent synthesis context") [V].
3. **A síntese** (quem conduz, e não um crítico), abaixo.
   3.1. **No caderno da direção, a rodada de elevação** (desde 10.11.2026; correções P8 e G12): uma por caderno, antes da aprovação, pela subseção 11.6.6; os protótipos dela entram no passo 5 e a escolha vai ao condutor, e não à síntese.
4. **A escolha:** o painel estima o ganho de cada substituição; a síntese escolhe pelos quatro filtros (`../esteira/11-anti-ia.md`, passo 6, item 3).
5. **A construção** das trocas e das adições.
6. **A prova:** as capturas novas; a comparação às cegas de cada troca, de cada adição de peso alto e de cada retirada (11.6.4; `../esteira/11-anti-ia.md`, passo 6, a prova simétrica); a nota do painel.
7. **O registro** em `registros/lapidacao.md`: as fichas, a nota do painel (a média e a faixa por critério), o desvio de calibração de cada crítico e o que fica.

**A síntese:**
1. A nota do painel: a média de cada critério, o total ponderado e a faixa; o desvio de calibração de cada crítico. Com a faixa de 3 pontos num critério, mais dois críticos, e sai o mais distante da média.
2. As fichas de troca dos dois críticos de IA: a que só um fez é conferida nas capturas; o painel estima o ganho de cada substituição; a escolha segue os quatro filtros. O que só um crítico propôs, e os outros não comentaram, não é discordância: confere-se nas capturas e pode entrar, pela regra das fichas. **Discordância** é quando um crítico propõe e outro pede o contrário, ou quando a faixa de criatividade passa de 2 pontos sobre o mesmo elemento (desde 10.11.2026, P3).
3. Os defeitos e o acabamento que falta, dos dois críticos de qualidade, pela mesma regra.
4. Cada achado contra a direção aprovada e a lista "Decidido": as propostas de direção vão ao condutor, numa lista à parte, com a evidência; fora do caderno da direção, a lista e as adições que esperam o condutor vão no PDF comparativo das decisões pendentes, com o hoje ao lado da mudança e a caixa "Aprovo / Não aprovo" (`../esteira/12-inspiracao-e-referencias.md`, seção 6.4; desde 25.11.2026). A proposta que divide o painel (pelo menos um a favor e um contra, nas duas ordens da comparação, 11.6.4) é **polarizadora**: vai à tabela 5.1 do `identidade.md` ("O ousado, aceito e recusado") com o protótipo, e não fica parada à espera (desde 10.11.2026, G8).
5. "O que fica", dos três críticos, entra no registro como protegido na rodada seguinte.
6. Nenhuma retirada sem a prova (`../esteira/11-anti-ia.md`, passo 6).
7. **O polarizador** (desde 10.11.2026, pelo condutor; correção P3). O elemento que divide o painel não sai nem fica parado à espera: vai ao condutor como polarizador, na página do caderno "O que ficou de fora, e por quê" (`../esteira/04-direcao-de-arte.md`, passo 6.4; G8), com o protótipo do elemento (a tela com ele e sem ele), a defesa de quem o propôs e o argumento de quem o recusa, em uma frase cada. Quando houver pessoas para o teste de 5 s (`../esteira/04-direcao-de-arte.md`, passo 6.3), elas veem as duas versões, em ordem sorteada, e o resultado vai à página. O condutor decide; a decisão e o motivo vão ao `decisoes.md`. No máximo três polarizadores por caderno, os de maior faixa; o que fere a norma do conselho, a lei ou a WCAG 2.2 AA não é polarizador, é defeito, e sai pela regra de sempre (seção 11.5, item 2).
8. **O teto** (desde 10.11.2026; correções P5 e G10). As três respostas da pergunta de teto (11.6.3, item 9) vão a uma lista própria, "O teto", no registro da rodada e na página "O que ficou de fora" do caderno, com o que cada uma pede; ao lado da nota do painel, a síntese anota a distância até o teto: a criatividade do painel contra 8 (seção 11.8, regra 6). As respostas de teto não entram na rodada de polimento: alimentam a rodada de elevação (11.6.6). A que só se fecharia com o que a norma veda (depoimento, promessa de resultado, imagem de paciente) se registra como "fechada pela norma", com o artigo, e não vira proposta.

#### 11.6.6 · A rodada de elevação (uma por caderno, antes da aprovação), e a volta ao conceito

> **DECIDIDO em 10.11.2026, pelo condutor** (Matheus Castro Oliveira de Luna Garcia), sobre as correções P8 e G12 de `../estudos/2026-11-10-limitantes-de-design/correcoes/`. A razão: na direção combinada de 09.11.2026, a nota do painel foi 7,51, 7,64, 7,67 e 7,72, com a criatividade plana; o teto de criatividade se decidia inteiro entre a N3 e a N4, e depois só se refinava.

**Quando.** Uma vez por caderno da direção, antes da aprovação. É uma rodada do painel como as outras (as notas, a calibração, o cegamento) e conta no teto de três rodadas do caderno (seção 11.8, regra 4): é a terceira rodada, ou a seguinte à parada antecipada, o que vier primeiro. No caderno, a parada antecipada abre a elevação, e não mais polimento. No Completo, com a meta atingida na margem e a criatividade do painel abaixo de 8, a elevação também vem antes da parada (seção 11.8, regra 6).

**Como.**
1. **A pergunta, a cada crítico do painel, isolado,** depois do item 9 do pedido (11.6.3):
```
10. Proponha uma única mudança ousada nesta direção: a que você defenderia diante do cliente, que muda o que a rota
    arrisca (a capa, a peça-assinatura, o sistema de fundo, o mundo de uma cena), e que mais subiria a criatividade
    sem baixar a usabilidade. Ela pode mudar a direção aprovada. Diga a cena, o que muda, a referência premiada que
    mostra o princípio, o critério que subiria, o que ela pede (material, técnica, encomenda) e o que ela arrisca.
    Não proponha ajuste de pixel. Não edite arquivos.
```
   **O advogado da ousadia:** um dos três críticos, sorteado, recebe no lugar da primeira frase: "Proponha a mudança mais distante desta rota que você conseguir defender dentro da norma do conselho, da lei e da WCAG 2.2 AA". Ele não é um quarto jurado: dá as notas como os outros, e a nota do painel continua calibrada.
2. **Os protótipos:** quem desenha faz um protótipo de cada proposta, de uma tela (e a tira, se for movimento), em `direcao/prototipos/elevacao-<n>/`, com o `/prototype` quando servir (`../esteira/04-direcao-de-arte.md`, passo 4).
3. **A comparação às cegas** de cada protótipo contra a tela atual (11.6.4), nas duas ordens. Os votos informam; não decidem.
4. **A escolha é do condutor,** numa página do caderno, "A elevação", com as três mudanças ao lado da rota como está, os votos e as respostas de teto da rodada (11.6.5, síntese, item 8). Ele escolhe nenhuma, uma ou mais. A aceita entra nas telas-chave antes da aprovação; a recusada e a adiada vão à tabela 5.1 do `identidade.md` e à página "O que ficou de fora, e por quê" (`../esteira/04-direcao-de-arte.md`, passo 6.4), com o que a traria de volta.

**A volta ao conceito.** Ao parar sem a meta, acima do piso (seção 11.8, regra 4, item 3), a "rodada a mais, uma só" pode ser, **quando o relatório disser que o que sobe o teto é a direção** (regra 4, item 2), a volta ao conceito: a rota-desafiante da N3 (`../esteira/04-direcao-de-arte.md`, passo 4), ou a mudança da rodada de elevação, desenhada nas telas-chave e julgada numa rodada. O relatório diz qual conceito da N3, ou qual resposta de teto, se tentaria; o condutor decide entre a volta ao conceito, o envio com ressalva e a aprovação com o registro. A volta ao conceito não abre rodada além da que a regra 4 já admite.

**O que não muda.** A mudança ousada cumpre a norma do conselho, a lei, a WCAG 2.2 AA e o movimento reduzido como a rota; a que não cumpre é recusada com o artigo e não chega ao condutor. O cegamento fica (a pergunta não leva meta, plano nem nota anterior; seção 11.8, regra 5). Na construção, nada muda no polimento: a proposta de direção continua indo ao condutor (seção 11.5).

**O custo.** Nenhum agente a mais (as três mudanças saem da rodada do painel que já existe); três protótipos de uma tela por caderno, de duas a seis horas [I, sem medida]. Mede-se a criatividade do painel antes e depois da elevação, contra a faixa do painel, e quantas mudanças o condutor aceitou.

### 11.7 · Os riscos, e o que não se verificou

- **A troca pode virar acúmulo.** Duas ou três saídas por marca, e a pergunta "o que acrescentar", podem encher a página. O freio é a direção aprovada (o segundo filtro) e a contagem da série (`../esteira/20-repeticao-dentro-do-site.md`): o que entra entra no lugar da marca, uma vez, no momento de uma cena [NV].
- **A nota pode virar alvo outra vez.** O painel dá a nota para medir a distância, e a rodada persegue a direção (seção 11.5) [NV].
- **As âncoras envelhecem e mudam.** O site premiado muda depois do prêmio, e as notas do júri são de quando ele foi avaliado: revisam-se a cada trimestre [NV].
- **O custo.** Cada rodada passa de um crítico a sete agentes, mais a comparação às cegas de cada troca. Onde o tempo apertar, o mínimo é o painel de três de direção de arte com a calibração [NV].
- **O modelo não iguala o designer.** Na avaliação de interfaces, os métodos com modelo "do not yet match the performance of human evaluators" (Duan et al., 2024) [V]. O painel não substitui o condutor: chega a ele com a nota, a faixa e as propostas.
- **Não verificado:** o desempenho do painel em uma rodada real. A primeira rodada nova registra a faixa do painel e o desvio de calibração de cada crítico, para se saber se a nota ficou mais estável [NV].

### 11.8 · As metas da nota: a nota Atlas, a meta por plano e por porta, a margem e a regra de parada (desde 09.11.2026; REVISTO em 10.11.2026)

> **DECIDIDO em 09.11.2026, pelo condutor** (Matheus Castro Oliveira de Luna Garcia): "quero aceitar apenas sites que cheguem a 9, no mínimo", numa escala calibrada pelos premiados, e não na escala crua do júri, em que nenhum premiado verificado chegou a 9 de média (o Site do Ano de 2025 tem 8,18).
>
> **REVISTO em 10.11.2026, a pedido do usuário** ("Altere as notas para que favoreçam a produção"), sobre o limitante 2.1 de `../estudos/2026-11-10-limitantes/00-relatorio.md`. Até então, três metas conviviam: 7,5 sem critério abaixo de 7, em dez lugares; o 9 da nota Atlas, em dois; o piso de 6,5, em três. O 7,7 valia para todo plano, a meta caía dentro do ruído do painel, as rodadas não tinham teto, e o texto que os críticos leem trazia a meta e a nota anterior do site. **Esta seção passa a ser o único lugar das metas:** os outros documentos apontam para cá, sem número. O 9 continua sendo a meta do Completo na publicação. **Os críticos não leem esta seção** (regra 5).

**Regra 1 · a conversão, feita por quem conduz, na síntese.** O crítico dá só a nota do júri real (de 1 a 10, a rubrica da seção 11.2); quem conduz calcula a média do painel e a converte:

`nota Atlas = 9 + 2 × (nota do júri − 7,7)`, limitada entre 0 e 10. A conta se faz sobre a média do júri real e se arredonda só no fim.

| Júri real | Nota Atlas | O que significa |
|---|---|---|
| 8,2 | 10 | Nível de Site do Ano (o de 2025: 8,18) |
| 7,7 | 9 | O melhor Site do Dia de saúde verificado |
| 7,35 | 8,3 | A mediana dos Sites do Dia do ano (7,34) |
| 7,1 | 7,8 | A base dos Sites do Dia de saúde verificados (o Heva, 7,11) |
| 6,5 | 6,6 | A Menção Honrosa |

**Regra 2 · as metas, por plano e por porta** (na média ponderada do painel; entre parênteses, a nota Atlas):

| Porta | Essencial | Profissional | Completo |
|---|---|---|---|
| **O piso**, em toda porta: abaixo dele, reprova (P7) | 6,5 (6,6) | 6,5 (6,6) | 6,5 (6,6) |
| **O caderno da direção** (`../esteira/04-direcao-de-arte.md`, passo 6.3) | 7,1 (7,8) | 7,35 (8,3) | 7,7 (9) |
| **O rascunho**, o site da segunda checagem, até D+9 (etapa 7; `14-ciclo-de-qa.md`, seção 3, item 11) | 6,9 (7,4) | 7,1 (7,8) | 7,3 (8,2) |
| **A publicação** (etapa 11) | 7,1 (7,8) | 7,35 (8,3) | 7,7 (9) |

Em toda porta, nenhum critério abaixo de 6,5 no júri. O caderno pede a meta da publicação porque a direção é a promessa do site; o rascunho pede menos porque é feito em poucos dias sobre a direção já aprovada (até D+9, pelo calendário de `../esteira/01-processo.md`, seção 3), e a distância até a meta da publicação se fecha na segunda rodada (etapa 9).

**Regra 3 · a margem do painel.** A meta conta como atingida quando a média do painel fica até 0,1 abaixo dela no júri (0,2 na nota Atlas). Na direção combinada do site de Andreia Meireles, duas rodadas seguidas diferiram 0,05 no júri (8,94 e 9,04 na nota Atlas), dentro do que a seção 11.4, item 4, chama de ruído.

**Regra 4 · o teto de rodadas e a regra de parada.**
1. **O teto:** três rodadas do painel no caderno da direção; uma rodada na porta do rascunho, até D+9; três rodadas por passe (a mesa, o celular) na construção e na etapa 9.
2. **A parada antecipada:** duas rodadas seguidas que sobem menos de 0,1 no júri (0,2 na nota Atlas) encerram o passe. O painel passou a medir o próprio ruído, e o relatório diz o que sobe o teto: o material (as fotos, o texto do cliente), a direção ou a técnica.
3. **Ao parar sem a meta:** acima do piso, o condutor escolhe entre o envio com ressalva e uma rodada a mais, uma só. O envio com ressalva fica no `decisoes.md`, com a nota, a distância e o que sobe o teto. Abaixo do piso, reprova.
4. **No rascunho, o relógio não espera a nota:** acima do piso e abaixo da meta do rascunho, ele vai ao cliente com a nota e a distância no relatório de QA, e as rodadas seguintes passam à etapa 9.

**Regra 5 · o cegamento.** Os críticos leem a seção 11.2 e `../esteira/12-inspiracao-e-referencias.md`, seções 3.6 e 3.7, que não trazem meta nem nota anterior; nunca esta seção, o relatório de QA, o `registros/lapidacao.md` nem a rodada anterior. O pedido de cada crítico (11.6) não diz a meta, o plano nem a nota de antes.

**Regra 6 · o piso, a meta e o teto** (desde 10.11.2026, pelo condutor; correção P5). A meta (regra 2) decide a porta; o teto não decide nada, mas se registra. Em toda rodada do caderno e da construção, a síntese anota, ao lado da nota do painel, a distância até o teto: a criatividade do painel contra 8 (a faixa dos Sites do Mês de criatividade alta, `../esteira/12-inspiracao-e-referencias.md`, seção 3.7) e as três distâncias da pergunta de teto (11.6.3, item 9; 11.6.5, síntese, item 8). No [C], com a meta atingida na margem e a criatividade abaixo de 8, a próxima rodada do caderno é a de elevação (11.6.6), e não a parada: uma vez só, dentro do teto da regra 4.

**Objetivo.** A escala do júri é comprimida no alto: os Sites do Dia de saúde vão de ~7,1 a ~7,7, e o Site do Ano de 2025 tem 8,18. A nota Atlas diz a ambição sem pressionar os críticos a inflar a nota. A meta por plano segue o que cada plano promete (`../esteira/03-planos.md`, seção 1): o Essencial, que promete "ser encontrado e chamado", não precisa empatar com o melhor Site do Dia do nicho, e o Completo continua no topo do nicho. A margem e o teto impedem que a porta meça o próprio ruído: na construção do site anterior de Andreia Meireles foram 19 rodadas, a ~0,1 ponto por rodada (`../estudos/2026-11-10-limitantes/05-o-que-atrasou-de-fato.md`, seção 3).


## 12. A checagem da percepção premium (desde 10.11.2026)

> **DECIDIDO em 10.11.2026,** pelo condutor (Matheus Castro Oliveira de Luna Garcia), sobre o estudo `../estudos/2026-11-10-percepcao-premium/00-relatorio.md`, seção 4.2. Entra na porta do rascunho como o item 12 (`14-ciclo-de-qa.md`, seção 3; `../01-roteiro-da-sessao.md`, etapa 7), e os itens de direção (1 a 6) já se conferem nas telas, antes do código (`../esteira/04-direcao-de-arte.md`, passos 4 e 6.1).

**Regra.** Vinte itens, cada um marcado: **[M]** medido por ferramenta, **[P]** conferido por pessoa (o condutor, ou o crítico de fora com o texto da seção 11.6). Um item que falha bloqueia, salvo o 3, que é aviso até o limite ser calibrado no primeiro site. Onde a régua ainda não tem o conferidor, o item [M] se confere pela busca ou pela medida indicada, e o relatório diz como foi.

| # | Item | Tipo | Como |
|---|---|---|---|
| 1 | As rotas têm tipos de capa diferentes; cada fundo tem uma tarefa escrita no roteiro de cenas; as rotas têm conceitos diferentes (a frase do mundo não se repete), e uma delas é a desafiante, no [P] e no [C] (desde 10.11.2026, P2) | P | O caderno; `../esteira/04-direcao-de-arte.md`, passo 4; `../esteira/06-cor-forma-e-superficie.md`, seção 9.2 |
| 2 | O teste de memória de 5 s: quem não conhece o projeto diz o que o negócio faz e lembra um elemento; de três a cinco pessoas de fora do projeto, no mínimo. O júri simulado não conta: sem pessoa, o item fica "não feito", com o motivo (desde 10.11.2026, P11) | P | `../esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 1, e passo 6.3 |
| 3 | A complexidade da primeira tela (os blocos, as cores e os tipos de elemento), com o limite a calibrar no primeiro site | M (aviso) | `node ferramentas/regua/conferir-complexidade.mjs --base=<endereço> --pagina=/` (desde 10.11.2026; sobre o caderno servido, `--pagina=/caderno.html --tela=capa`): a 1440 e a 390 px, com o movimento reduzido, os blocos (os elementos folha visíveis com 1% da área ou mais), as cores (os grupos em OKLab a ΔE de 0,05 ou mais, cada um com 0,5% da área ou mais), os tipos de elemento e a compressão (os bits por pixel do PNG [I]), em `.regua/complexidade.json`; `--limite=blocos:N,cores:N,tipos:N,bpp:N` avisa acima de cada um. **A calibração:** a primeira rodada mede as primeiras telas dos premiados do quadro do projeto (as capturas de `material/referencias/`, da N3), e o limite de aviso fica no percentil 75 dos premiados do nicho, escrito aqui com a data. Na base, em 10.11.2026: de 4 a 5 blocos, de 4 a 6 cores e 2 a 3 tipos na mesa; de 6 a 8 blocos, de 6 a 8 cores e 3 a 4 tipos no celular; de 0,49 a 0,78 bit por pixel na mesa e de 1,19 a 1,60 no celular. **O desempate** com as sete camadas do acabamento é a regra D2, e a prova é a ficha da camada no `identidade.md` ("O acabamento"): cada camada presente (onde) ou recusada (o que a substitui), com a complexidade da primeira tela antes e depois |
| 4 | A tira das aberturas: nenhuma repete o esqueleto da anterior, salvo o esqueleto declarado como sistema (`../esteira/20-repeticao-dentro-do-site.md`, seção 2.3); duas páginas vizinhas na navegação não usam o mesmo dispositivo de abertura (`../esteira/05-tipografia.md`, seção 6.0, item 5a) | P | A tira no caderno e, construído, as primeiras telas lado a lado |
| 5 | O mapa de pico e fim: o pior momento e o fim de cada fluxo desenhados (a confirmação, o e-mail, o lembrete, o erro, a 404, o rodapé) | P | As telas do caderno; o fluxo de ponta a ponta (`05-ponta-a-ponta.md`) |
| 6 | O teste da troca de nome no título da capa e nos títulos de seção | P | `../esteira/10-texto-e-conteudo.md`, seção 8.1 |
| 7 | Todo vínculo do texto corrido tem sublinhado em repouso; todo botão tem forma de botão sem o ponteiro em cima | M | A régua de acessibilidade (o axe, `link-in-text-block`) e a captura sem hover; com sinal fraco, as páginas pediram 22% mais tempo e 25% mais fixações (NN/g, heurística) |
| 8 | O alvo de toque de 44 × 44 px, com o espaço entre os alvos | M | A régua, nas larguras de toque |
| 9 | Tudo que é fixo ou encosta na borda respeita `env(safe-area-inset-*)`; o foco não fica sob a barra fixa (WCAG 2.4.11) | M | A busca por `position: fixed` e `sticky` sem o `safe-area`; o roteiro de teclado com a barra à vista |
| 10 | O CLS de até 0,05 na carga | M | A régua (o portão que o kit já tem) |
| 11 | Os algarismos tabulares em horário, preço e tabela | M | A busca pelas classes `tabular` ou `tabular-nums` nos componentes de hora, preço e tabela |
| 12 | `text-wrap: balance` nos títulos e `pretty` no corpo; `font-kerning: normal` nos títulos | M | A busca nos CSS do site |
| 13 | Nenhum `letter-spacing` diferente de zero onde a ligadura opcional está em uso sem o `font-feature-settings: "liga" 1` declarado no papel (`../esteira/05-tipografia.md`, seção 6.0, item 7) | M | A busca nos CSS do site |
| 14 | O contraste do texto sobre o fundo no pior ponto | M | A régua, bloco 4 (o kit já mede) |
| 15 | Nenhuma curva escrita à mão fora de `app/movimento.css`; a duração da interface pelos tokens (a da cena, pelo roteiro do `identidade.md`) | M | `npm test` (`testes/movimento.test.ts`, nos CSS de `app/`); nos componentes, `grep -rn "cubic-bezier(" components app --include='*.tsx'` vazio |
| 16 | O escalonamento respeita o teto total e escalona só os seis primeiros itens | M | `lib/movimento.ts` (`passo()`, `atrasoDoItem()`) nos componentes que escalonam; o vídeo da N5 |
| 17 | Com movimento reduzido, cada tipo de animação vira o que a tabela manda | M | As capturas com `prefers-reduced-motion: reduce`; `../esteira/09-movimento.md`, seção 16; a tabela do estudo, `02-animacoes.md`, seção 3.6 |
| 18 | Nenhuma atualização otimista em ação que não se desfaz (a reserva, o pagamento, o envio) | P | O fluxo de ponta a ponta com a rede lenta |
| 19 | O elemento compartilhado (`layoutId`), se houver, fora da troca de página e aprovado pela régua dos quadros | M | `node ferramentas/regua/quadros.mjs` na página dele |
| 20 | Toda pintura, foto ou textura de terceiro com a licença aberta conferida no acervo, no dia, e guardada | P | `registros/licencas-de-imagem.md`; `../esteira/06-cor-forma-e-superficie.md`, seção 9.2 |

**Objetivo.** Os itens saem do que o estudo achou com evidência sobre atenção, valor e recomendação: a capa composta e lembrável no primeiro quadro, o fundo com papel, o fim dos fluxos, o sinal em repouso, a coerência do movimento. Cada um tira um desconto de "parece modelo" que a lista de 22 itens (seção 5) não pegava.

**O que falta.** Os conferidores próprios da régua para os itens 9, 11, 12, 13 e 16 não existem ainda (o do item 3, `conferir-complexidade.mjs`, desde 10.11.2026, com o limite a calibrar): até existirem, a conferência é pela busca e pela captura, e o tempo dela entra no relatório.
