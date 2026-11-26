---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "A aplicação das correções F1 a F8 e G2 a G14 de `../06-F-G-ferramentas-e-lacunas.md` ao kit em `producao/`, pelo `BRIEF.md` desta pasta."
---

# Lote 6 · as ferramentas e os comandos: a aplicação (10.11.2026)

A aplicação das correções F1 a F8 e G2 a G14 de `../06-F-G-ferramentas-e-lacunas.md` ao kit em `producao/`, pelo `BRIEF.md` desta pasta. Os itens só do condutor entraram inteiros; os mistos, só na parte do condutor; os só dos sócios ou de Matheus Azevedo Abreu (F3, F7, G6 e G13) ficaram de fora do kit, com o bloco de espera abaixo. Nenhum commit; nenhuma dependência nova em `base/package.json`; nada fora de `producao/`.

## A tabela

| ID | Aplicado | Arquivos e seções mudados | Como foi conferido |
|---|---|---|---|
| F1 | inteiro | `esteira/04-direcao-de-arte.md`, passo 6.1, "Como fazer" (as duas vias: a prancha livre e o caderno; uma tela-chave fora da grade por rota; a frase do Penpot trocada); `claude/ferramental.md`, seção 4, a linha do Penpot; `01-roteiro-da-sessao.md`, etapa 4, N3 (item 1b, a prancha) e N4 (item 1, a tradução da prancha); `03-da-identidade-ao-codigo.md`, seção 0 (a linha `direcao/prancha/` e "O desenho livre") | Leitura do texto no lugar; sem ferramenta nova (a prancha é SVG livre, aberto no navegador) |
| F2 | em parte | `claude/ferramental.md`, seção 4, a linha nova das ferramentas de movimento, de shader e de imagem do Figma, com o teste e a linha "pendente de decisão dos sócios" no plano pago; `esteira/04-direcao-de-arte.md`, passo 6.2, item 1 (a via à mão, a testar) | O protocolo do teste está registrado; o teste não se executou: pede um momento animado à mão pelo condutor no Figma e gasta chamadas do plano Starter (20 por mês), e o resultado vem à linha, com a data |
| F4 | inteiro | `esteira/12-inspiracao-e-referencias.md`, seção 6, item 2 (a medição é da ferramenta) e seção 6.1 (a ficha ganha "o momento"); `esteira/04-direcao-de-arte.md`, passo 3.2, item 3 | A ferramenta de G5, testada (abaixo) |
| F5 | inteiro | `claude/skills/prototype/SKILL.md`, a nota de precedência (terceiro parágrafo; o resto continua a cópia fiel do commit `f1090be`); `claude/ferramental.md`, seção 2.1, a linha da habilidade ("Dispara") | Leitura; o chamado está em G14 |
| F6 | inteiro | `esteira/modelos/briefing-anonimo.md` (novo, com a conferência antes da chamada); `esteira/modelos/README.md`; `qualidade/15-revisao-do-impeccable.md`, seção 1.3, o item do `new-work` | Leitura; o modelo não tem campo de nome, lugar, número nem imagem |
| F8 | inteiro | `esteira/04-direcao-de-arte.md`, passo 6.3 ("Como fazer", novo) e passo 6.4 (a anotação do condutor sobre o PDF); `01-roteiro-da-sessao.md`, o fecho da etapa 4, itens 1 e 3; `claude/commands/direcao-de-arte.md`, itens 7 e 8 | As peças de G4 e G7 |
| G2 | inteiro | `esteira/modelos/miniaturas.html` (novo); `ferramentas/novo-site.mjs` (copia o modelo para `direcao/miniaturas.html`); `ferramentas/README.md`; `esteira/modelos/README.md`; `esteira/04-direcao-de-arte.md`, passo 4, "As peças da divergência" (as folhas, a página "Os conceitos" com o risco declarado e o desafiante, as candidatas, a prancha); `03-da-identidade-ao-codigo.md`, seção 0, a linha do arquivo; `01-roteiro-da-sessao.md`, N3, item 1b | `npm run direcao -- --caderno=miniaturas.html` num site de teste no scratchpad: 1 tela a 2880 × 1800 e o PDF de 1 página, com as três miniaturas de exemplo legíveis; o `novo-site` com a ordem do exemplo, num destino de teste: `direcao/miniaturas.html` criado. **Desvio do texto da correção:** 440 × 275 px em 3 × 4 não cabe numa folha de 1440 × 900; ficou a mesma proporção (16:10) a 320 × 200, quatro colunas por três linhas, com cada miniatura desenhada na medida real e reduzida |
| G3 | inteiro (a ferramenta) | `base/ferramentas/fotografar.mjs`, a opção `--percurso[=40]`; `base/ferramentas/README.md`; `qualidade/11-design-e-anti-ia.md`, seção 11.3, item 4 (uma frase com a ferramenta, sem segundo parágrafo no pedido do painel, que o P4 já trouxe); `01-roteiro-da-sessao.md`, N5 e seção 4; `claude/commands/direcao-de-arte.md`, item 6 | Numa página sintética de três cenas, a 1440 e a 390 px: 12 quadros de rolagem por largura e por movimento, o ponteiro 1 s nas duas `[data-ancora][data-acao]`, dez Tab registrados no `percurso.json` (o foco pegou os quatro controles e saiu), quatro vídeos; ~55 s. Com `--percurso=6` a 1440 px, depois das mudanças do outro lote no mesmo arquivo (`--aberturas`): 36 capturas. O modo sem a opção continua igual (2 capturas) |
| G4 | inteiro | `base/ferramentas/teste-de-cinco-segundos.html` e `base/ferramentas/resumir-teste.mjs` (novos); `base/ferramentas/README.md`; `esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 1, e passo 6.3, "Como fazer"; `01-roteiro-da-sessao.md`, o fecho, item 1, e seção 4; `claude/commands/direcao-de-arte.md`, item 7 | No Chrome, pelo `file://`, com duas pessoas: a capa 5,03 s na tela, o botão desligado até a capa e as palavras, a sexta palavra desligada, as ordens das palavras diferentes entre as pessoas, os dois CSV baixados, `localStorage`, `sessionStorage` e `document.cookie` vazios, nenhum pedido fora de `file:`, `blob:` e `data:`, nenhum erro no console. O resumo: com as marcas por arquivo e pela entrada (as respostas digitadas), os quatro limites e o teste de memória; com cinco pessoas sintéticas, os quatro limites cumpridos (4 de 5; 3,2; nenhuma; 6,0); sem marcas e sem terminal, para com o código 2 |
| G5 | em parte | `ferramentas/estudar-referencia.mjs` (novo); `ferramentas/README.md`; `claude/ferramental.md`, seção 4, as linhas do Refcat e do Exa, **em espera** (pedem conta: a chave de API); `esteira/12-inspiracao-e-referencias.md`, seção 6, item 2; `01-roteiro-da-sessao.md`, N3, item 1b, e seção 4; `claude/commands/direcao-de-arte.md`, item 4 | Parou com o código 3 no caminho vedado pelo `robots.txt` de um servidor local e numa página de verificação sintética ("Just a moment"); estudou uma página local e o Igloo Inc. (Site do Ano de 2024): 102 pedidos, 15,2 MB, o three.js achado, a primeira tela, os 24 quadros (o iglu na tira) e os dois vídeos, a ficha com o medido preenchido e o juízo em branco. Pela regra do lote ("ferramenta que pede conta ou compra não entra"), o Refcat e o Exa ficaram listados como em espera |
| G7 | em parte | `claude/ferramental.md`, seção 4, a linha do Penpot e o protocolo de teste (cinco passos); `ferramentas/conferir-ambiente.mjs` (o Penpot local em 127.0.0.1:9001, opcional); `ferramentas/README.md`; `esteira/04-direcao-de-arte.md`, passos 6.1 e 6.4; `01-roteiro-da-sessao.md`, o fecho, item 3 | A conferência do ambiente mostra o Penpot como opcional e não bloqueia (rodada nesta máquina: "Nada bloqueia a produção"). O protocolo não se executou: pede o `docker compose` do Penpot (imagens a baixar) e o comentário do condutor no passo 4; o resultado vem à linha, com a data. A anotação do condutor já vale sem programa novo (o PDF anotado na Pré-Visualização) |
| G9 | em parte | Os campos já estavam no kit, pelo P10 do lote 5 (`esteira/02-briefing.md`, Blocos 6 e 7; `esteira/modelos/briefing.md`; `esteira/modelos/formulario-de-briefing.html`): não se criaram de novo. A peça que o P10 deixou para o G9, a ficha da ousadia: `esteira/modelos/ficha-da-ousadia.md` (novo, os cinco pontos e como se pergunta), com a remissão em `esteira/02-briefing.md`, Bloco 6, e a linha em `esteira/modelos/README.md` | Conferida a presença dos campos nos três arquivos (a ousadia aceita, os artefatos em branco, a luz do lugar); o modelo novo, por leitura |
| G11 | inteiro | `base/ferramentas/conferir-fidelidade.mjs`, a opção `--emergentes[=direcao/emergentes.json]` e cinco casos novos no autoteste; `base/ferramentas/README.md`; `03-da-identidade-ao-codigo.md`, seção 0 (a linha do arquivo) e seção 1, item 8; `01-roteiro-da-sessao.md`, etapa 6, N6, item 6.2 (o P7 já trouxe a regra e o nome do arquivo) | `--autoteste`: 34 de 34 (os 24 de antes e, em cada largura, a emergente com a preferência nas duas ordens vira aviso, sem ela reprova, a família e o tamanho nunca viram emergente, a entrada de cor é recusada). Um caso real: a foto 240 px mais larga reprovou sem a opção (código 1) e aprovou com o aviso com ela (código 0) |
| G14 | inteiro | `claude/commands/direcao-de-arte.md`, item 4 (a divergência antes das rotas: o `new-work`, o `/prototype` lido como procedimento, as miniaturas e a prancha, a página "Os conceitos", a parada) e item 6 (o `/prototype` no momento-assinatura); `01-roteiro-da-sessao.md`, N3, item 1b, e N5, item 1 | Leitura |
| F3 | em espera | Nada no kit | — |
| F7 | em espera | Nada no kit | — |
| G6 | em espera | Nada no kit | — |
| G13 | em espera | Nada no kit | — |

**As medidas gerais, depois da aplicação:** `npm test` em `producao/base`, 59 de 59; `npx tsc --noEmit`, sem erro; `node --check` nos seis scripts mexidos ou criados. O build e a régua não rodaram: nenhuma mudança em `app/`, `components/`, `lib/` nem `conteudo/` da base (a verificação final é de quem conduz).

**Os arquivos de código criados:** `base/ferramentas/teste-de-cinco-segundos.html`, `base/ferramentas/resumir-teste.mjs`, `ferramentas/estudar-referencia.mjs`, `esteira/modelos/miniaturas.html`. **Mexidos:** `base/ferramentas/fotografar.mjs` (`--percurso`), `base/ferramentas/conferir-fidelidade.mjs` (`--emergentes`), `ferramentas/novo-site.mjs` (a cópia das miniaturas), `ferramentas/conferir-ambiente.mjs` (o Penpot opcional). **Modelos novos:** `esteira/modelos/briefing-anonimo.md`, `esteira/modelos/ficha-da-ousadia.md`.

## A parte em espera

### F2 · O Figma ficou como espelho no plano Starter, e as ferramentas de movimento e de shader dele nunca passaram pela triagem (a parte em espera)

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas (o custo); obrigação (o direito de imagem e a LGPD, nas fotos levadas a terceiro): contorna-se, não se afrouxa
- **Onde:** `claude/ferramental.md`, seções 1 e 2 (a linha do Figma) e 4 (a linha das ferramentas de movimento, de shader e de imagem)

#### Antes
"**O teste:** um arquivo de rascunho, com o repertório de banco e as texturas de `material/repertorio/`; um momento animado à mão e lido por `get_motion_context`; um shader de luz recriado no motor próprio; o tempo e as chamadas gastas, contra o limite do plano Starter (seção 2). [...] O plano pago: pendente de decisão dos sócios [...]; até lá, o Starter, e nenhuma assinatura recorrente sem pedido do usuário (seção 1)" (`claude/ferramental.md`, seção 4). O efeito: o teste cabe no Starter (20 chamadas por mês), mas o uso contínuo do protótipo de movimento à mão e da bancada de shader, se o teste aprovar, não cabe nele.

#### Depois
Os sócios decidem se assinam um plano pago do Figma (o assento de design com mais chamadas do MCP e mais arquivos), depois do resultado do teste registrado em `claude/ferramental.md`, seção 4, e pela linha do orçamento de G13 ("O espelho de design pago (o Figma)"): quem paga (o Atlas ou o cliente), o teto por mês e quem aprova. Assinado, a linha do Figma na seção 2 passa a dizer o plano, a data e a decisão, e a seção 1 continua: nenhuma assinatura recorrente sem pedido do usuário.

- **Por que melhora:** dá à N5 a via de protótipo de movimento à mão e à N3 a bancada de luz e matéria sem o teto de 20 chamadas; sobe a criatividade (o momento-assinatura) e o design (a matéria).
- **Referência premiada:** —
- **Conformidade:** as fotos do cliente não vão ao Figma sem a autorização dele (servidor de terceiro; direito de imagem e LGPD); o `generate_image` continua fora; o runtime de shader de terceiro, só pelo catálogo com a licença.
- **Custo e risco:** médio (assinatura recorrente); depende do resultado do teste de F2 e de G13; mede-se o número de chamadas por site e o tempo do protótipo de movimento com e sem o Figma.
- **Decisão de:** os sócios

### G5 · O estudo de referência em movimento e o catálogo de telas na lista do ferramental (a parte em espera)

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas; obrigação (os termos dos serviços e nenhum dado do cliente na pergunta): contorna-se, não se afrouxa
- **Onde:** `claude/ferramental.md`, seção 4 (as linhas do Refcat e do Exa); `esteira/03-planos.md`, seção 10.1 (a linha do catálogo de telas, de G13)

#### Antes
"**Refcat** [...] **Em espera: pede conta** (a chave de API, mesmo no plano Free [...]) e, no Pro, assinatura (US$ 10 por mês). Pendente de decisão dos sócios [...]; até lá, os fluxos se estudam pelo repertório (`../esteira/22-repertorio.md`, seção 9) e pela ferramenta de estudo" e "**Exa** [...] **Em espera: pede conta** (a chave de API)" (`claude/ferramental.md`, seção 4). A ferramenta de estudo (`ferramentas/estudar-referencia.mjs`) já está no kit e testada. O efeito: os fluxos do ofício (agendar, confirmar, o estado vazio, o e-mail) se estudam sem um catálogo de telas reais com origem.

#### Depois
Os sócios decidem: (1) se o Atlas cria a conta do Refcat no plano Free (a chave só com `catalog:read`, nunca `generation:write`), e quem guarda a chave, fora do projeto; (2) se assina o Pro (US$ 10 por mês ou US$ 110 por ano, refcat.app, lido em 10.11.2026), quando o Free não bastar; (3) se o Atlas cria a conta do Exa, depois da triagem (a conta, o custo, os termos). Decidido, as duas linhas da seção 4 passam de "em espera" a "opcional, por etapa", com a data e a decisão, e o servidor MCP entra pelo comando do usuário (seção 1.1).

- **Por que melhora:** os fluxos do ofício saem de telas reais, com o aplicativo, o fluxo e a data; sobe a usabilidade (o fim de cada fluxo) e o conteúdo.
- **Referência premiada:** —
- **Conformidade:** nenhuma pergunta leva o nome, o lugar ou a foto do cliente; os termos lidos no dia; o `generate_screen` (imagem por IA, cota paga) nunca se chama.
- **Custo e risco:** pequeno (a conta) e pequeno a médio (o Pro, recorrente); depende de G13; mede-se, no primeiro site, quantos fluxos se estudaram no catálogo e se o Free bastou.
- **Decisão de:** os sócios

### G7 · Um espaço de desenho livre testado, com a anotação do condutor sobre a tela (a parte em espera)

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas; obrigação (as fotos do cliente fora de servidor de terceiro sem autorização): contorna-se, não se afrouxa
- **Onde:** `claude/ferramental.md`, seções 2 (a linha do Figma) e 4 (o protocolo de teste do Penpot, passo 5)

#### Antes
"**O veredito:** "adotado" (a prancha livre passa por ele), "adotado sem o MCP" ou "recusado", com o motivo. Recusado, a prancha fica em SVG livre; o espelho de design pago (o Figma) é pendente de decisão dos sócios" (`claude/ferramental.md`, seção 4, o protocolo de teste do Penpot). O efeito: se o Penpot for recusado, a tela comum que o condutor comenta e mexe à mão fica só no PDF anotado.

#### Depois
Se o veredito do Penpot for "recusado", os sócios decidem se assinam o Figma pago como a tela comum do condutor (a linha "O espelho de design pago (o Figma), se o Penpot for recusado" de G13), com quem paga, o teto e quem aprova; e a regra das fotos do cliente no servidor de terceiro (a autorização dele para isso, no modelo de Matheus Azevedo Abreu). Sem a decisão, a prancha fica em SVG livre e a anotação no PDF.

- **Por que melhora:** dá ao condutor a tela comum e a mão livre quando o Penpot não serve; encurta a aprovação.
- **Referência premiada:** —
- **Conformidade:** as fotos do cliente só vão a servidor de terceiro com a autorização dele (direito de imagem; LGPD).
- **Custo e risco:** médio (assinatura recorrente); depende do veredito do Penpot e de G13; mede-se o tempo da aprovação com e sem a tela comum.
- **Decisão de:** os sócios (o Figma pago); Matheus Azevedo Abreu (a autorização das fotos em servidor de terceiro)

### G9 · A ousadia aceita e os artefatos no briefing, e a conversa de imersão no [C] (a parte em espera)

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas; obrigação (o direito de imagem, a LGPD e o dado de saúde no que se colhe): contorna-se, não se afrouxa
- **Onde:** `esteira/02-briefing.md`, Bloco 6 (os artefatos) e Bloco 11 ou nota de [C] (a conversa de imersão); `01-roteiro-da-sessao.md`, etapa 4, N1

#### Antes
"● [P][C] **Os artefatos do ofício, no original** (desde 10.11.2026, P10) | "O senhor tem algum papel, carimbo ou objeto que use no atendimento? Posso escanear ou fotografar agora?" O receituário, o carimbo (num papel em branco), a [...]" (`esteira/02-briefing.md`, Bloco 6), e, no formulário: "Nunca uma folha preenchida: nome ou conduta de paciente é dado de saúde" (`esteira/modelos/formulario-de-briefing.html`). A ficha da ousadia está em `esteira/modelos/ficha-da-ousadia.md`. A conversa de imersão do condutor com o dono não existe no kit [lacuna]. O efeito: o vocabulário do dono e a pergunta da ousadia sobre os conceitos chegam por segunda mão, pelo sócio de vendas.

#### Depois
1. **A conversa de imersão** (os sócios): no Bloco 11 do briefing, ou numa nota de [C]: "**A conversa de imersão** (30 minutos, por chamada, antes da N2): o condutor, com o sócio de vendas presente, faz ao dono as perguntas de ponto de vista e de objetivo do Bloco 6 com as palavras dele, e a pergunta da ousadia sobre os conceitos (G2). Anota-se; não se grava, salvo com o consentimento escrito." Muda o papel do contato com o cliente, hoje de Gabriel Ribeiro Ota Yida.
2. **A regra da folha em branco e do consentimento** (Matheus Azevedo Abreu): confirmar a leitura de que o receituário, a ficha e a folha timbrada só se colhem em branco (LGPD, art. 11, dado de saúde), e escrever o modelo do consentimento escrito para gravar a conversa, se ela vier a ser gravada. Até lá, vale o que o kit já diz: a folha só em branco, e a conversa sem gravação.

- **Por que melhora:** o material e o vocabulário de design chegam na N1, de primeira mão, e a direção sabe o teto que o cliente aceita; sobe a criatividade e o conteúdo.
- **Referência premiada:** TrueKind (Site do Dia e Developer Award no Awwwards): o cliente queria algo "a little unconventional" e, com o tempo, "gradually shifted toward simpler, more familiar designs" (Codrops, 25.06.2025) [V].
- **Conformidade:** a folha em branco (LGPD, art. 11); a gravação só com o consentimento escrito; a norma do conselho continua a mandar no que se mostra.
- **Custo e risco:** pequeno (30 minutos no [C]); depende de P10 (aplicado) e de G2 (aplicado); mede-se se os artefatos chegaram na N1 e se a ousadia aceita bateu com a rota escolhida.
- **Decisão de:** os sócios (a conversa do condutor com o cliente); Matheus Azevedo Abreu (a regra da folha em branco e o consentimento)

### F3 · A imagem gerada por IA fica vedada também na exploração interna, por ambiguidade (a parte em espera)

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** obrigação (no site: CDC, art. 37; CFN 856/2026, art. 69; a vedação da imagem de pessoa gerada por IA): contorna-se, não se afrouxa; o uso interno, escolha do Atlas, a confirmar pelo jurídico
- **Onde:** `esteira/08-imagem-e-fotografia.md`, seção 2.1 (subseção nova 2.1.1); `claude/ferramental.md`, seção 1 ("Nunca entram"); `esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 5

#### Antes
"**Regra.** Nenhuma imagem gerada por IA, em site de cliente ou de exemplo" (`esteira/08-imagem-e-fotografia.md`, seção 2.1). Entre o que nunca entra: "ferramenta que gere imagem por IA para o site fora da exceção marcada" (`claude/ferramental.md`, seção 1). As telas sem foto usam "molduras provisórias, marcadas" (`esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 5). Nada disso mudou neste lote. O efeito: o júri e o condutor julgam caixas cinzentas onde entraria a capa de borda a borda.

#### Depois
A subseção nova 2.1.1, "A imagem de estudo (só no caderno interno)", de `../06-F-G-ferramentas-e-lacunas.md`, item F3, inteira: a moldura provisória pode receber uma imagem de estudo, com sete condições: nunca pessoa (nem por dentro); nunca o lugar do cliente nem o que a norma veda; só natureza-morta, matéria, luz e atmosfera, e só quando o repertório licenciado não tem a imagem; marcada nos pixels ("ESTUDO · NÃO É FOTO · gerada por IA", pela ferramenta de G6) e no registro; nunca ao cliente nem ao site (a régua do `pronto` a reprova em `public/`); a entrada nunca leva a foto, o nome nem o lugar do cliente, e os termos da ferramenta geradora se leem no dia; serve só a planejar a sessão de fotos e a mostrar ao júri o tipo de capa, e sai quando a foto da sessão chega. Em `claude/ferramental.md`, seção 1, o item passa a "[...] ou para o caderno fora da imagem de estudo (`../esteira/08-imagem-e-fotografia.md`, seção 2.1.1)".

- **Por que melhora:** o caderno mostra a capa que os originais permitiriam, e a sessão de fotos sai das telas; sobe o design e a criatividade.
- **Referência premiada:** TrueKind (Codrops, 25.06.2025) [V]: imagens provisórias na exploração e a sessão profissional no lançamento.
- **Conformidade:** no site, nada muda; nenhuma imagem de pessoa gerada, nem por dentro; o rosto do cliente não se altera; a leitura de que a norma do conselho não alcança o estudo interno é inferência [I], A CONFIRMAR com Matheus Azevedo Abreu.
- **Custo e risco:** pequeno; depende de G6; o risco é a imagem de estudo vazar para o site, e a trava de G6 o mede.
- **Decisão de:** Matheus Azevedo Abreu (jurídico)

### F7 · As ferramentas autorais pedem compra, e o fluxo de ilustração e de 3D encomendados não existe (a parte em espera)

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas (o custo); obrigação (a cessão de direitos da obra encomendada, Lei 9.610/1998, arts. 49 e 50): contorna-se, não se afrouxa
- **Onde:** `esteira/14-funcionalidades/08-peca-assinatura.md`, seção 5; `esteira/04-direcao-de-arte.md`, passos 4 e 5; `esteira/12-inspiracao-e-referencias.md`, seção 8; `claude/ferramental.md`, seção 1.1

#### Antes
"A animação interativa (Rive), a cena 3D de estudo (Spline), o protótipo de interação (Principle), o Substance 3D (Creative Cloud) e o Keyshape [...] **O usuário:** pedem conta ou compra" (`claude/ferramental.md`, seção 1.1). "**Ilustração e 3D:** ilustrador ou artista 3D, orçado e repassado ao cliente" (`esteira/12-inspiracao-e-referencias.md`, seção 8); "O preço do Completo não inclui ilustrador" (`esteira/14-funcionalidades/08-peca-assinatura.md`, seção 5). Nada disso mudou neste lote. O efeito: a ilustração encomendada nunca é rota na N3.

#### Depois
O texto novo de `esteira/14-funcionalidades/08-peca-assinatura.md`, seção 5, de `../06-F-G-ferramentas-e-lacunas.md`, item F7, inteiro: a **rota da ilustração encomendada** entra na N3 como rota, com o style tile provisório marcado "a encomendar" (nunca imagem gerada por IA); antes da escolha, o sócio de vendas leva ao cliente o orçamento do ilustrador, e sem o aceite escrito a rota sai das opções, com o motivo; o briefing ao ilustrador sai das telas (as molduras a 1440 e a 390 px, a cena, o roteiro de movimento, as camadas separadas, a paleta, a tipografia, o que a norma veda); o prazo do ilustrador entra no cronograma da direção; as ferramentas autorais entram por site, pela linha de orçamento de G13, com o custo e a licença de uso comercial conferidos no dia. Os sócios fixam a linha de orçamento; Matheus Azevedo Abreu, o modelo de contrato de cessão dos direitos patrimoniais.

- **Por que melhora:** põe a ilustração encomendada no ponto em que ela muda a direção; sobe a criatividade e o design.
- **Referência premiada:** Maxima Therapy (Site do Dia, 07.04.2026, 7,73; criatividade 8,12), com ilustrador próprio nos créditos [V].
- **Conformidade:** a cessão por escrito (Lei 9.610/1998, arts. 49 e 50); a ilustração nunca gerada por IA nem improvisada; na saúde, nenhum corpo, resultado nem figura que se passe pelo profissional ou pelo paciente; o movimento reduzido e a pausa.
- **Custo e risco:** médio (o custo é do cliente, orçado antes); depende de G13 e de P9; mede-se, por site, se a rota foi oferecida, aceita e entregue no prazo.
- **Decisão de:** os sócios (a linha de orçamento); Matheus Azevedo Abreu (o modelo de contrato de cessão)

### G6 · A imagem de estudo com regra própria: a marca, o registro e a trava (a parte em espera)

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** obrigação (no site: a vedação da imagem por IA e da imagem de pessoa gerada por IA; CDC, art. 37; CFN 856/2026, art. 69): contorna-se, não se afrouxa; o uso interno, a confirmar pelo jurídico
- **Onde:** `base/ferramentas/` (arquivo novo `marcar-estudo.mjs`; mudança em `conferir-pronto.mjs` e em `exportar-direcao.mjs`); `esteira/08-imagem-e-fotografia.md`, seção 2.1.1 (F3); `esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 5

#### Antes
"5. **A sessão de fotos planejada pelas telas:** quando faltam fotos, as telas se desenham com molduras provisórias, marcadas, e a lista de planos, a luz e o enquadramento saem delas [...]" (`esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 5). Não há como marcar, registrar e travar uma imagem de estudo, e nada disso mudou neste lote. O efeito: sem a peça, a regra de F3 não se aplica com segurança.

#### Depois
A peça de `../06-F-G-ferramentas-e-lacunas.md`, item G6, inteira, só depois da decisão de F3: `base/ferramentas/marcar-estudo.mjs` (pelo `sharp` da base) grava nos pixels, em diagonal e na borda, "ESTUDO · NÃO É FOTO · gerada por IA"; salva só em `material/direcao/estudo/`, recusando `public/`, `app/` e `components/`; acrescenta a `registro.json` o SHA-256 da imagem marcada e da original, a ferramenta, o modelo, a data, a tela e o que ela substitui; pergunta "há pessoa, rosto, corpo ou o lugar do cliente?" e para no sim. A trava no `conferir-pronto.mjs` reprova o SHA-256 do registro em `public/` e o registro sem "substituída por" na porta de publicação. O `exportar-direcao.mjs` põe o rodapé "contém imagem de estudo" e, com `--cliente`, troca a imagem pela moldura cinza. No `decisoes.md` de cada site, quem autorizou, a ferramenta e os termos lidos no dia.

- **Por que melhora:** torna a imagem de estudo auditável e impossível de publicar por descuido; sobe o design do caderno julgado sem risco ao site.
- **Referência premiada:** TrueKind (Codrops, 25.06.2025) [V].
- **Conformidade:** a vedação no site fica e ganha trava medida; nenhuma pessoa gerada, nem por dentro; nada do cliente na entrada do gerador; a leitura interna A CONFIRMAR com Matheus Azevedo Abreu.
- **Custo e risco:** pequeno; depende de F3; mede-se, a cada publicação, o `pronto` sem imagem de estudo e o registro com todas substituídas.
- **Decisão de:** Matheus Azevedo Abreu (jurídico)

### G13 · O orçamento de ferramentas e de encomenda por plano (a parte em espera)

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas; obrigação (nenhuma assinatura recorrente sem pedido do usuário; a cessão de direitos da obra encomendada): contorna-se, não se afrouxa
- **Onde:** `esteira/03-planos.md`, seção 10 (subseção nova 10.1); `claude/ferramental.md`, seção 1.1; `esteira/14-funcionalidades/08-peca-assinatura.md`, seção 5

#### Antes
"**Fotografia:** fotógrafo por diária (piso de R$ 654 a R$ 1.343) [...] **Ilustração e 3D:** ilustrador ou artista 3D, orçado e repassado ao cliente" (`esteira/12-inspiracao-e-referencias.md`, seção 8); "O preço do Completo não inclui ilustrador" (`esteira/14-funcionalidades/08-peca-assinatura.md`, seção 5). Neste lote, o Figma pago, o Refcat e o Exa ficaram marcados no ferramental como "pendente de decisão dos sócios" (`claude/ferramental.md`, seção 4). Não há linha de orçamento por plano. O efeito: a ferramenta autoral, a encomenda e o designer de fora dependem de um pedido caso a caso.

#### Depois
A subseção nova 10.1 de `esteira/03-planos.md`, de `../06-F-G-ferramentas-e-lacunas.md`, item G13, como modelo a preencher pelos sócios (o kit não fixa valor): para cada linha, quem paga (o Atlas, dentro do preço; o cliente, orçado antes; ou não se oferece naquele plano), o teto por site e quem aprova o gasto no dia, nos três planos. As linhas: a fotografia (de R$ 654 a R$ 1.343 a diária, levantamento de 07.10.2026); a ilustração encomendada (F7); o 3D encomendado; a licença de fonte comercial; as ferramentas autorais (Rive, Spline, Principle, Keyshape); o designer de fora (G1); o espelho de design pago (o Figma), se o Penpot for recusado (G7, F2); o catálogo de telas (o Refcat Free com conta e o Pro, US$ 10 por mês ou US$ 110 por ano, lido em 10.11.2026) e a conta do Exa (G5). As regras que ficam: nenhuma assinatura recorrente sem pedido do usuário; a encomenda com contrato e cessão; o gasto do Atlas no `decisoes.md` do site; o que o cliente paga, orçado antes e aceito por escrito. Na seção 1.1 do ferramental, a coluna "Quem instala" das ferramentas autorais passa a "O usuário, com a linha de `../esteira/03-planos.md`, seção 10.1".

- **Por que melhora:** tira a encomenda e a ferramenta do caso a caso e as põe no plano; sobe a criatividade e o design acessíveis em cada plano.
- **Referência premiada:** Maxima Therapy (Site do Dia, 07.04.2026; criatividade 8,12), com ilustrador próprio nos créditos [V].
- **Conformidade:** a assinatura só com pedido; o contrato de cessão (Lei 9.610/1998, arts. 49 e 50); o Código de Defesa do Consumidor no orçamento ao cliente.
- **Custo e risco:** pequeno na peça e a decidir no dinheiro; depende de F7, G1, G5 e G7; mede-se, por site, o gasto real de cada linha contra o teto.
- **Decisão de:** os sócios
