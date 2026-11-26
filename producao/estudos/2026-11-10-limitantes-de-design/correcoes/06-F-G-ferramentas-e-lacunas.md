---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "Para cada limitante de ferramenta e cada lacuna de `../03-processo-e-ferramentas.md`, a correção proposta, no modelo de `MODELO.md`, só para leitura e aprovação: nada daqui foi aplicado ao kit."
---

# As correções das ferramentas (F1 a F8) e das lacunas do processo e das ferramentas (G1 a G15)

Para cada limitante de ferramenta e cada lacuna de `../03-processo-e-ferramentas.md`, a correção proposta, no modelo de `MODELO.md`, só para leitura e aprovação: nada daqui foi aplicado ao kit. As regras do processo (P1 a P12) estão no arquivo do outro agente; aqui, as lacunas G entregam a peça, a ferramenta, o modelo ou o comando que essas regras pedem, e remetem a elas pelo ID.

### F1 · O desenho se faz em HTML e CSS pelo agente; o espaço de desenho livre nunca foi testado

- **Frente:** processo e ferramentas · **Gravidade:** média (média-alta no estudo) · **Natureza:** escolha do Atlas
- **Onde:** `esteira/04-direcao-de-arte.md`, passo 6.1 ("Como fazer"); `claude/ferramental.md`, seção 4 (a linha do Penpot); `01-roteiro-da-sessao.md`, etapa 4, N3 e N4

#### Antes
"Em HTML e CSS, em `direcao/caderno.html`, com o `app/identidade.css` do site e as fontes do site [...] O desenho livre (uma colagem, um recorte, a peça-assinatura) pode passar pelo Penpot auto-hospedado, a testar (`../claude/ferramental.md`)" (`esteira/04-direcao-de-arte.md`, passo 6.1). E, no ferramental: "Não testado nesta máquina: a exportação e o MCP se conferem antes de adotar, e o resultado vem para cá" (seção 4). O efeito: a composição nasce dentro da grade que o código escreve com facilidade (o título de um lado, a foto do outro), e a colagem, a sobreposição e o recorte livre, que separam a capa premiada do molde, quase nunca chegam à tela.

#### Depois
Texto novo do passo 6.1, "Como fazer", primeiro parágrafo:

> **Duas vias, nesta ordem.** **A prancha livre** vem primeiro: em cada rota, a capa e a cena-chave se compõem fora da grade, como colagem, sobreposição, recorte ou gesto à mão, em SVG livre (`direcao/prancha/<rota>-<tela>.svg`, aberto no navegador) ou no Penpot auto-hospedado, quando o teste de G7 o aprovar; exporta-se em PNG a 2880 × 1800 para `material/direcao/prancha/`. **O caderno** vem depois: a prancha escolhida se traduz em HTML e CSS, em `direcao/caderno.html`, com o `app/identidade.css` e as fontes do site, os `data-ancora` e o `data-pagina`, porque é o caderno que a construção mede (`node ferramentas/conferir-fidelidade.mjs`). A tradução preserva o gesto da prancha: a sangria, a sobreposição e o recorte entram com `grid-area` sobreposta, `clip-path` derivado da própria imagem e camadas com `z-index`, e não voltam à coluna. **Em cada rota, pelo menos uma tela-chave sai da grade de 12 colunas** (a sangria que atravessa, o título sobre a imagem, o recorte que invade a cena seguinte), e a tira das aberturas (passo 6.1, acréscimo 2) mostra a prancha ao lado da tela traduzida.

Na linha do Penpot de `claude/ferramental.md`, seção 4, o estado passa de "A testar" ao resultado do protocolo de G7, com a data; até lá, a prancha se faz em SVG livre, sem programa novo. No roteiro, a N3 ganha a prancha de cada rota (junto com as miniaturas de G2), e a N4 começa pela tradução da prancha escolhida.

Alternativa: só o SVG livre, sem Penpot, se o teste de G7 reprovar a exportação ou o MCP.

- **Por que melhora:** tira do custo de escrever código a decisão de composição; sobe o design (a composição autoral, faixa 8 da rubrica de `../../../qualidade/11-design-e-anti-ia.md`, seção 11.2) e a criatividade (o tipo de capa de cada rota, passo 4). Usa os tipos de capa, a página em cenas (a sangria além da capa, `esteira/19-o-padrao-atlas.md`, seção 4, item 5) e o "nenhuma capa em duas colunas com um cartão ao lado" (seção 4.2, regra 6).
- **Referência premiada:** a abeto (Igloo Inc., Site do Ano de 2024) usa "grey mockups and sketches" e desenha "directly in the browser" (https://www.awwwards.com/igloo-inc-case-study.html) [V, citado no kit, `esteira/04-direcao-de-arte.md`, passo 6.1]: o esboço livre antes, o navegador depois.
- **Conformidade:** as fotos do cliente ficam na máquina (o SVG livre e o Penpot local não as levam a terceiro: direito de imagem, Código Civil, art. 20; LGPD); a prancha é interna, fora do git; o contraste e o alvo de toque se medem no caderno, como hoje.
- **Custo e risco:** pequeno; depende de G7 para o Penpot e de G2 para as miniaturas; mede-se, no primeiro site, quantas telas-chave saem da grade e o tempo da prancha por rota, registrado no "Estado".
- **Decisão de:** o condutor

### F2 · O Figma ficou como espelho no plano Starter, e as ferramentas de movimento e de shader dele nunca passaram pela triagem

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas (o custo); obrigação (o direito de imagem e a LGPD, nas fotos levadas a terceiro): contorna-se, não se afrouxa
- **Onde:** `claude/ferramental.md`, seções 2 (a linha do Figma) e 4 (linha nova); `esteira/04-direcao-de-arte.md`, passo 6.2

#### Antes
"**Opcional desde 08.11.2026** (REVISTO em 08.11.2026, pelo condutor; era obrigatório desde 03.11.2026): no plano Starter, "3 total Figma Design and Figma Sites files" [...] e "20 tool calls / month" no MCP" (`claude/ferramental.md`, seção 2). As ferramentas de movimento, de vídeo, de shader e de imagem do servidor não aparecem no kit [lacuna, conferida pela busca do estudo]. O efeito: o kit não sabe se elas aceleram o protótipo de movimento (N5) e a exploração da luz e da matéria, e o condutor revê PDFs, sem tela comum.

#### Depois
Linha nova em `claude/ferramental.md`, seção 4:

> **Figma, as ferramentas de movimento, de shader e de imagem** (servidor remoto oficial; lidas na documentação em 10.11.2026, https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/). **A testar, com material sem o rosto, o corpo nem o lugar do cliente.**
> - `get_motion_context`: devolve os quadros-chave de um nó animado no Figma, com as curvas, e o trecho em `@keyframes` e em Motion. Serve quando o condutor anima à mão um momento no Figma e quer o roteiro de movimento lido sem retradução; o valor entra em `app/movimento.css` pelos tokens, nunca a curva escrita no componente (`../qualidade/11-design-e-anti-ia.md`, seção 12, item 15).
> - `create_shader`, `update_shader`, `get_shader`: o shader de preenchimento ou de efeito na biblioteca da conta, que pede a habilidade `figma-shaders` e o `planKey` do `whoami`. Serve à exploração da luz, do grão e da matéria na N3. O "runtime de shader" que o `get_design_context` devolve em componentes React é código de terceiro: não entra no site sem a licença lida e o registro do catálogo (`../componentes/README.md`); o shader do site se escreve no motor próprio, pela receita de `../esteira/09-movimento.md`.
> - `export_video` (presente na lista de ferramentas do servidor nesta máquina, em 10.11.2026; a página da documentação lida não o descreve [NV]): a exportar um protótipo em vídeo para o caderno, a conferir no teste.
> - `generate_image`: gera imagem por IA e gasta os créditos de IA do plano. **Fica fora** do site (`../esteira/08-imagem-e-fotografia.md`, seção 2.1) e só entra como imagem de estudo pela regra de F3, nunca com foto do cliente como entrada.
>
> **O teste:** um arquivo de rascunho, com o repertório de banco e as texturas de `material/repertorio/`; um momento animado à mão e lido por `get_motion_context`; um shader de luz recriado no motor próprio; o tempo e as chamadas gastas, contra o limite do plano. **O resultado vem para cá, com a data.** O plano pago só com a decisão dos sócios (seção 1: "assinatura recorrente sem pedido do usuário" não entra; G13).

Alternativa: o Penpot local (G7) como a tela comum, e o Figma só como leitor de desenho que o cliente traga.

- **Por que melhora:** dá à N5 uma via de protótipo de movimento à mão, que o condutor pode fazer sem código, e à N3 uma bancada de luz e matéria; sobe a criatividade (o momento-assinatura) e o design (o acabamento da matéria). Usa a peça-assinatura, os tokens de movimento e o fundo com tarefa (`esteira/06-cor-forma-e-superficie.md`, seção 9.2).
- **Referência premiada:** —
- **Conformidade:** as fotos do cliente não vão ao Figma sem a autorização dele para isso (servidor de terceiro; direito de imagem e LGPD); o `generate_image` segue a vedação do site; o runtime de terceiro, só pelo catálogo com a licença; nenhum dado do visitante.
- **Custo e risco:** pequeno (o teste, de uma tarde) e médio se os sócios assinarem o plano; depende de F3 e G6 (a imagem de estudo) e de G13 (o orçamento); mede-se o número de chamadas por site e o tempo do protótipo de movimento com e sem o Figma.
- **Decisão de:** o condutor (o teste); os sócios (o plano pago)

### F3 · A imagem gerada por IA fica vedada também na exploração interna, por ambiguidade

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** obrigação (no site: CDC, art. 37; CFN 856/2026, art. 69; a vedação da imagem de pessoa gerada por IA): contorna-se, não se afrouxa; o uso interno, escolha do Atlas, a confirmar pelo jurídico
- **Onde:** `esteira/08-imagem-e-fotografia.md`, seção 2.1 (subseção nova 2.1.1); `claude/ferramental.md`, seção 1 ("Nunca entram"); `esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 5

#### Antes
"**Regra.** Nenhuma imagem gerada por IA, em site de cliente ou de exemplo" (`esteira/08-imagem-e-fotografia.md`, seção 2.1). Entre o que nunca entra: "ferramenta que gere imagem por IA para o site fora da exceção marcada" (`claude/ferramental.md`, seção 1). Nenhum texto trata a imagem de estudo do caderno, e as telas sem foto usam "molduras provisórias, marcadas" (`esteira/04-direcao-de-arte.md`, passo 6.1). O efeito: o júri e o condutor julgam caixas cinzentas onde entraria a capa de borda a borda, e a direção se acomoda à foto que existe.

#### Depois
Subseção nova, `esteira/08-imagem-e-fotografia.md`, seção 2.1.1:

> **2.1.1 · A imagem de estudo (só no caderno interno).** A vedação da seção 2.1 vale para tudo o que se publica ou se mostra ao cliente como promessa. Dentro do caderno da direção, antes das fotos reais, a moldura provisória pode receber uma **imagem de estudo**, que mostra o tipo de capa, a luz e a matéria que a sessão de fotos vai buscar, com todas estas condições:
> 1. **Nunca pessoa.** Nenhum rosto, corpo, mão ou figura humana gerada, de ninguém: a vedação da imagem de pessoa gerada por IA vale também por dentro, para o júri e o condutor não se ancorarem num rosto que não existe. Onde a capa pede a pessoa, a moldura leva o original de baixa resolução do próprio cliente, sem ampliação por IA (seção 8.1), marcado "resolução de estudo", ou a silhueta cinza da composição.
> 2. **Nunca o lugar do cliente** (o interior, a fachada, a sala), nem o que a norma do nicho veda (na nutrição, o corpo, o resultado, o prato de "resultado").
> 3. **Só natureza-morta, matéria, luz e atmosfera**, e só quando o repertório de banco licenciado (seção 2.2) não tem a imagem.
> 4. **Marcada nos pixels:** "ESTUDO · NÃO É FOTO · gerada por IA", pela ferramenta de G6, e listada no registro de estudo; a página do caderno que a leva diz "contém imagem de estudo".
> 5. **Nunca vai ao cliente nem ao site:** o caderno que o cliente vê, se vir, sai sem ela; a régua do `pronto` reprova a imagem de estudo em `public/` (G6).
> 6. **A entrada nunca leva a foto, o nome nem o lugar do cliente** (direito de imagem, LGPD), e a ferramenta geradora tem os termos lidos no dia (o uso, a titularidade da saída), registrados em `decisoes.md`.
> 7. **Serve a duas coisas só:** planejar a sessão de fotos (a lista de planos, a luz, o enquadramento: seção 3) e mostrar ao júri o tipo de capa. Sai quando a foto da sessão chega.

Em `claude/ferramental.md`, seção 1, o item passa a: "ferramenta que gere imagem por IA para o site fora da exceção marcada, ou para o caderno fora da imagem de estudo (`../esteira/08-imagem-e-fotografia.md`, seção 2.1.1)".

- **Por que melhora:** o caderno passa a mostrar a capa que os originais permitiriam, e a sessão de fotos sai das telas e não de uma lista genérica; sobe o design (a imagem dominante) e a criatividade (o tipo de capa julgado como tal). Usa os tipos de capa, a sessão planejada pelas telas e o fundo com tarefa.
- **Referência premiada:** TrueKind (Site do Dia e Developer Award no Awwwards; FWA of the Day): na exploração, imagens provisórias de referência; no lançamento, a sessão profissional de fotos (Codrops, 25.06.2025, https://tympanus.net/codrops/2025/06/25/designing-truekind-a-skincare-brands-journey-through-moodboards-motion-and-meaning/) [V]. O mesmo texto diz que, na vitrine do Awwwards, trocaram as fotos por imagens de IA: é o que este kit não faz.
- **Conformidade:** no site, nada muda (a seção 2.1 e a exceção marcada ficam; o CDC, art. 37; a CFN 856/2026, art. 69, §§ 2º e 4º); nenhuma imagem de pessoa gerada, nem por dentro; o rosto do cliente não se altera; a leitura de que a norma do conselho não alcança o estudo interno é inferência [I], A CONFIRMAR com Matheus Azevedo Abreu.
- **Custo e risco:** pequeno; depende de G6 (a marca e o registro); o risco é a imagem de estudo vazar para o site, e a régua do `pronto` o mede; mede-se, no primeiro site, quantas molduras usaram estudo e se a sessão as substituiu todas.
- **Decisão de:** Matheus Azevedo Abreu (jurídico)

### F4 · As premiadas se estudam pela primeira tela parada, e a ferramenta de estudo se perdeu

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas; obrigação (o bloqueio de robôs e a obra de terceiros fora do git): contorna-se, não se afrouxa
- **Onde:** `esteira/12-inspiracao-e-referencias.md`, seção 6, item 2, e seção 6.1 (a ficha); `esteira/04-direcao-de-arte.md`, passo 3.2, item 3

#### Antes
"Os scripts da medição de setembro se perderam com o ambiente, em 11.09.2026. Até haver ferramenta própria, mede-se pelo DevTools (aba Rede, cache desligado, recarga completa) e pelo Lighthouse, anotando os mesmos campos" (`esteira/12-inspiracao-e-referencias.md`, seção 6, item 2). O efeito: a ficha registra só a primeira tela parada (os 12 `*-1440.png` de `direcao/referencias/`), e a transição, a cena de rolagem e os "Elements" que o júri premia não entram no quadro.

#### Depois
Texto novo de `esteira/12-inspiracao-e-referencias.md`, seção 6, item 2, último parágrafo:

> **A medição é da ferramenta** `node producao/ferramentas/estudar-referencia.mjs <endereço>` (G5), que grava, a 1440 × 900 e a 390 × 844, a primeira tela, as cenas, a tira de quadros e o vídeo da rolagem, o ponteiro sobre a primeira ação, o menu aberto e a 404, e mede os campos acima na ficha (`ficha.json`). Sem a ferramenta, o DevTools e o Lighthouse, como antes.

E na ficha da seção 6.1, depois de "as capturas a 1440 e a 390 px":

> - **o momento:** o que a referência faz em movimento e só se vê nele (a transição, a cena ligada à rolagem, a resposta ao ponteiro, a 404), com o vídeo e a tira em `material/referencias/<site>/`, e os "Elements" da página do prêmio, quando houver, lidos à mão (o nome e o endereço de cada um). A ficha diz o princípio do momento e a tradução dele, como na forma.

Os fluxos de produto (agendar, confirmar, o estado vazio, o e-mail) se estudam no catálogo de telas da lista do ferramental (G5).

- **Por que melhora:** o quadro de referências passa a ensinar o que o júri premia além da capa, e a direção herda o movimento como princípio; sobe a criatividade (o momento de cada página) e a usabilidade (os fluxos reais). Usa o quadro de referências como fonte da direção, a ficha (seção 6.1), o momento próprio de cada página e a coreografia de um momento (seção 7).
- **Referência premiada:** Maxima Therapy (Site do Dia, 07.04.2026, 7,73): a página do prêmio lista os "Elements" em vídeo, entre eles "Interactive 404 page", "Playful Page Transition" e "Illustrated Map" (https://www.awwwards.com/sites/maxima-therapy) [V]: é o que a captura parada não registra.
- **Conformidade:** a ferramenta para no desafio de robô e não o contorna; as capturas são obra de terceiros, ficam em `material/referencias/`, fora do git, e servem só à avaliação interna (seção 6, item 7); o texto, a imagem e o código da referência nunca se copiam (seção 7).
- **Custo e risco:** pequeno na regra; depende de G5 (a ferramenta); mede-se, no primeiro site, quantas fichas têm o momento preenchido e quantas decisões da direção citam um momento de referência.
- **Decisão de:** o condutor

### F5 · O gerador de variantes (`/prototype`) só se chama à mão, tem a régua da interface de produto e nunca foi usado

- **Frente:** processo e ferramentas · **Gravidade:** baixa (média-baixa no estudo) · **Natureza:** escolha do Atlas
- **Onde:** `claude/skills/prototype/SKILL.md` (a nota de precedência); `claude/ferramental.md`, seção 2.1 (a linha da habilidade); `claude/commands/direcao-de-arte.md`, item 4 (G14)

#### Antes
"Every variant individually meets Emil Kowalski's standards — right easing (`ease-out` on entrances, never `ease-in`), sub-300ms UI motion, correct `transform-origin`, `transform`/`opacity` only, reduced-motion handled." Sem projeto, "choose a restrained default look: neutral grays, one accent, system font stack" (`claude/skills/prototype/SKILL.md`, com `disable-model-invocation: true`). O comando `/direcao-de-arte` não o cita. O efeito: a única ferramenta do kit feita para divergir não dispara na N3 e, quando dispara, mede o momento da marca pela régua do componente de interface.

#### Depois
A nota de precedência da habilidade ganha um terceiro parágrafo (o resto do arquivo continua a cópia fiel do commit `f1090be`):

> **Na direção de arte, a régua do momento é a do roteiro.** Os "sub-300ms UI motion" valem para o controle (o botão, o menu, o campo, a dica: `09-movimento.md` e os tokens de `app/movimento.css`); a capa, a transição entre cenas e a peça-assinatura seguem a duração do roteiro de movimento do `identidade.md` (`../qualidade/11-design-e-anti-ia.md`, seção 12, item 15), com a versão de movimento reduzido. A superfície é `direcao/prototipos/<peça>/`, em HTML autônomo (o ramo "No project / static context"), e nunca `app/`, porque antes do caderno aprovado não há código do site. Nunca o "restrained default look": a variante usa os tokens da rota (`direcao/rota-<x>.css`) ou, antes deles, só os cinzas das miniaturas (G2). O eixo de cada variante sai do conceito e do tipo de capa (`04-direcao-de-arte.md`, passo 4), e não de "Quiet, Editorial, Playful". Como o `disable-model-invocation` fica, o comando `/direcao-de-arte` manda ler este arquivo e segui-lo como procedimento (G14).

Na linha da habilidade em `claude/ferramental.md`, seção 2.1, "Dispara" passa a "Pelo nome (`/prototype`) ou lido como procedimento pelo `/direcao-de-arte`, na N3 e na N5".

- **Por que melhora:** a divergência da N3 ganha uma ferramenta com o seletor ao vivo, que mostra cada variante inteira e em contexto; sobe a criatividade (as alternativas antes da escolha) sem baixar a régua de execução. Usa os tipos de capa, a ficha da troca e os tokens de movimento.
- **Referência premiada:** —
- **Conformidade:** o movimento reduzido e a pausa ficam (a regra da habilidade e a do kit); a licença MIT de Emil Kowalski fica ao lado (`LICENCA-emilkowalski.txt`); a rota descartável sai antes do build de publicação, como já diz a nota.
- **Custo e risco:** pequeno; depende de G14 (o chamado) e de G2 (as miniaturas); mede-se o número de variantes por rota e se a rota escolhida saiu de uma variante do seletor.
- **Decisão de:** o condutor

### F6 · A metade geradora do Impeccable está prevista e não é chamada

- **Frente:** processo e ferramentas · **Gravidade:** baixa (média-baixa no estudo) · **Natureza:** escolha do Atlas; obrigação (nenhum dado do cliente na chamada ao catálogo, LGPD): contorna-se, não se afrouxa
- **Onde:** `qualidade/15-revisao-do-impeccable.md`, seção 1.3 (o `new-work`); `esteira/modelos/` (modelo novo `briefing-anonimo.md`); `claude/commands/direcao-de-arte.md`, item 4 (G14)

#### Antes
"**`new-work`** entra na etapa de direção de arte como gerador de candidatas (as sete do mundo do público e os desafiantes), com o `identidade.md` acima dele [...] Sem dado do cliente na chamada ao catálogo (seção 1.1)" (`qualidade/15-revisao-do-impeccable.md`, seção 1.3). Os comandos não o mencionam. O efeito: a metade que gera alternativas fica no papel, e a N3 continua a sair de um conceito só.

#### Depois
Modelo novo, `esteira/modelos/briefing-anonimo.md`, que é a única entrada do `new-work`:

> **O briefing anônimo (a entrada do `new-work`).** Só estes campos, sem o nome, a cidade, o bairro, o endereço, a foto, o logotipo, o número de registro nem frase literal do cliente: o nicho e o modelo de negócio (Bloco 1); o plano; os três adjetivos por pares de opostos (Bloco 6); o público e a dor, reescritos em terceira pessoa e sem caso concreto; o que a norma do nicho veda; as referências-alvo do quadro (só o site premiado, nunca o do cliente). Quem preenche confere, antes da chamada, que nenhum campo identifica o cliente; o arquivo fica em `direcao/new-work/entrada.md`.

Em `qualidade/15-revisao-do-impeccable.md`, seção 1.3, o item do `new-work` ganha a frase: "As candidatas entram na N3 como **conceitos candidatos** (`../esteira/04-direcao-de-arte.md`, passo 4; G2), cada um com a frase e o risco, ao lado dos conceitos do Claude Code, e só se desdobram em rota se o condutor escolher; o que o `new-work` escreveria no `DESIGN.md` vai, se aproveitado, ao `identidade.md`, com a origem." O chamado está em G14.

- **Por que melhora:** acrescenta à N3 candidatas que não nascem do mesmo agente que desenha, contra a convergência (`esteira/00-principios.md`, seção 7); sobe a criatividade. Usa o mundo da marca, a rota-desafiante (P2) e o identidade.md como fonte acima de qualquer gerador.
- **Referência premiada:** —
- **Conformidade:** nenhum dado do cliente sai da máquina (LGPD; a chamada ao catálogo sai mesmo com a telemetria desligada, seção 2 do `15`); a norma do conselho entra na entrada, para as candidatas não a ferirem; nenhuma candidata vira identidade sem o condutor.
- **Custo e risco:** pequeno; depende de G14 e de G2; o risco é o identificador escapar num campo livre, e a conferência antes da chamada o cobre; mede-se se alguma candidata chegou a rota.
- **Decisão de:** o condutor

### F7 · As ferramentas autorais pedem compra, e o fluxo de ilustração e de 3D encomendados não existe

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas (o custo); obrigação (a cessão de direitos da obra encomendada, Lei 9.610/1998, arts. 49 e 50): contorna-se, não se afrouxa
- **Onde:** `esteira/14-funcionalidades/08-peca-assinatura.md`, seção 5; `esteira/04-direcao-de-arte.md`, passos 4 e 5; `esteira/12-inspiracao-e-referencias.md`, seção 8; `claude/ferramental.md`, seção 1.1

#### Antes
"A animação interativa (Rive), a cena 3D de estudo (Spline), o protótipo de interação (Principle), o Substance 3D (Creative Cloud) e o Keyshape [...] **O usuário:** pedem conta ou compra" (`claude/ferramental.md`, seção 1.1). "**Ilustração e 3D:** ilustrador ou artista 3D, orçado e repassado ao cliente" (`esteira/12-inspiracao-e-referencias.md`, seção 8); e "O preço do Completo não inclui ilustrador" (`esteira/14-funcionalidades/08-peca-assinatura.md`, seção 5). O efeito: o fluxo mínimo existe (o briefing, o contrato, o custo), mas não entra na N3, não parte das telas e não cabe no prazo da direção; a ilustração, um dos dois caminhos à criatividade acima de 8 sem 3D, nunca é rota.

#### Depois
Texto novo, `esteira/14-funcionalidades/08-peca-assinatura.md`, seção 5, depois de "Como fazer":

> **Quando entra: na N3, como rota, e não depois do caderno.** Quando o conceito pede um mundo desenhado (o ofício que a foto não mostra, o público que a norma não deixa mostrar), uma das rotas pode ser a **rota da ilustração encomendada**, com o tipo de capa dela. O style tile dessa rota usa, como provisório, a ilustração de biblioteca transformada (`../08-imagem-e-fotografia.md`, seção 2.3) ou a prancha em cinza (F1), marcada "a encomendar", e nunca imagem gerada por IA. **Antes da escolha da rota**, o sócio de vendas leva ao cliente o orçamento do ilustrador (`../03-planos.md`, seção 7; a linha de G13): sem o aceite escrito, a rota da ilustração sai das opções, com o motivo no caderno.
>
> **O briefing ao ilustrador sai das telas:** o style tile e as telas-chave da rota escolhida, com a moldura de cada peça em px CSS a 1440 e a 390 px, a cena onde mora e o roteiro de movimento dela (a peça que se move entrega as camadas separadas, em SVG ou no formato da ferramenta de animação aprovada); a paleta e a tipografia do `identidade.md`; o que a norma do nicho veda. **O prazo** do ilustrador entra no cronograma da direção como linha própria (o caderno se aprova com a ilustração provisória marcada e a entrega com data, por decisão escrita do condutor, como na sessão de fotos, `../04-direcao-de-arte.md`, passo 6.1, acréscimo 5).
>
> **As ferramentas autorais** (Rive, Spline, Principle, Keyshape) entram por site, quando a rota as pede, pela linha de orçamento de G13, com o custo e a licença de uso comercial conferidos no dia; o arquivo exportado entra no site pela lista aprovada (`../13-tecnologia-e-estrutura.md`, seção 10.0) ou pela regra da seção 9.

- **Por que melhora:** põe a ilustração encomendada no ponto em que ela muda a direção, e não depois; sobe a criatividade (o "mundo que se percorre" de `esteira/12-inspiracao-e-referencias.md`, seção 3.7) e o design (o desenho de ofício, e não o improvisado). Usa a peça-assinatura, os tipos de capa e a "imagem construída" de todo plano (`esteira/19-o-padrao-atlas.md`, seção 9).
- **Referência premiada:** Maxima Therapy (Site do Dia, 07.04.2026, 7,73; criatividade 8,12): "Each program lives in its own illustrated world"; nos créditos, "Art direction and design: Louis Paquet" e "Branding and illustrations: Anthony Morell", papéis separados; as tecnologias listadas incluem GSAP, React e Lottie (https://www.awwwards.com/sites/maxima-therapy; https://www.behance.net/gallery/245767759/Maxima-Therapy) [V].
- **Conformidade:** a cessão dos direitos patrimoniais por escrito (Lei 9.610/1998, arts. 49 e 50; o modelo com o advogado); a ilustração nunca gerada por IA nem improvisada pelo agente (`esteira/08-imagem-e-fotografia.md`, seção 2.3, que fica); na saúde, nenhum corpo, resultado nem figura que se passe pelo profissional ou pelo paciente; o movimento reduzido e a pausa na peça animada.
- **Custo e risco:** médio (o custo é do cliente, orçado antes); depende de G13 (o orçamento) e de P9 (o prazo da N3); o risco é o prazo do ilustrador; mede-se, por site, se a rota foi oferecida, aceita e entregue no prazo.
- **Decisão de:** os sócios (a linha de orçamento); Matheus Azevedo Abreu (o modelo de contrato de cessão)

### F8 · Faltam as ferramentas de medir com pessoas e de comentar a imagem

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas; obrigação (a privacidade do teste e o direito de imagem nas telas mostradas): contorna-se, não se afrouxa
- **Onde:** `esteira/04-direcao-de-arte.md`, passos 6.3 e 6.4; `base/ferramentas/` (G4); `claude/ferramental.md`, seção 4 (G7)

#### Antes
[lacuna: não existe]. As listas de `base/ferramentas/` e `qualidade/regua/` não têm ferramenta que monte o teste de 5 s e das palavras, nem que receba a anotação do condutor sobre a tela; o passo 6.3 descreve o teste ("as perguntas [...] (Perfetti [...])"; "cada pessoa escolhe cinco de uma lista de 20, em ordem sorteada") sem o instrumento. O efeito: o teste com o público e a crítica visual do condutor ficam caros, e não se fazem (P11).

#### Depois
Duas frases novas, em `esteira/04-direcao-de-arte.md`:

> **Passo 6.3, "Como fazer":** o teste se aplica pela ferramenta local `ferramentas/teste-de-cinco-segundos.html` (G4), que mostra a capa por 5 s em tela cheia, sorteia as 20 palavras para cada pessoa e grava as respostas sem nome; o resumo, com os limites deste passo, sai de `node ferramentas/resumir-teste.mjs`. Presencial ou por chamada, cerca de 30 minutos para as cinco pessoas (a medir no primeiro site).
>
> **Passo 6.4, depois da lista do caderno:** a anotação do condutor volta sobre a imagem, e não em texto solto: no próprio PDF do caderno, pela Pré-Visualização do macOS (as formas e as notas), gravado em `material/direcao/anotado/`, ou nos comentários do Penpot, se o teste de G7 o aprovar; o Claude Code lê o PDF anotado e responde a cada nota, com a tela.

As peças estão em G4 (o teste) e G7 (a tela comum e a anotação).

- **Por que melhora:** o teste com pessoas passa de opcional caro a 30 minutos com instrumento, e a crítica do condutor chega no lugar exato da tela; sobe a usabilidade (o que a pessoa com a dor entende) e o conteúdo (as palavras que ela escolhe). Usa o teste de memória de 5 s, a medida da atratividade e a aprovação por imagens.
- **Referência premiada:** —
- **Conformidade:** o teste é de percepção, sem dado de saúde nem nome; a capa com o rosto do cliente só se mostra com a autorização de imagem assinada (Código Civil, art. 20); a ferramenta não envia nada para fora da máquina; o serviço de terceiro (Lyssna, Maze) continua só com a autorização do cliente (A CONFIRMAR com Matheus Azevedo Abreu, como no passo 6.3).
- **Custo e risco:** pequeno; depende de G4 e de G7; mede-se o tempo do teste e o número de cadernos com o teste feito com pessoas, e não "feito pelo júri".
- **Decisão de:** o condutor

### G1 · Um designer humano de fora, como quarto jurado e crítico de estúdio

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas; obrigação (a confidencialidade das fotos e dos dados do cliente levados a quem não é do Atlas): contorna-se, não se afrouxa
- **Onde:** `esteira/modelos/` (modelos novos `convite-ao-designer.md` e `parecer-de-design.md`); `esteira/04-direcao-de-arte.md`, passos 4 e 6.3; `qualidade/11-design-e-anti-ia.md`, seções 11.4 e 11.6.5; `01-roteiro-da-sessao.md`, etapa 4, N3 e o fecho

#### Antes
[lacuna: não existe]. O kit admite que os métodos com modelo "do not yet match the performance of human evaluators" (`qualidade/11-design-e-anti-ia.md`, seção 11.7), e nenhum passo põe um designer humano para criar ou julgar. O efeito: a convergência age na criação e no julgamento, e o que nenhum dos agentes imagina não tem quem o veja (P1, P12).

#### Depois
A regra (quem, quando, em que plano) é a de P1 e P12. A peça:

**1. `esteira/modelos/convite-ao-designer.md`:**
> - **Quem:** um designer ou diretor de arte de fora do Atlas, sem parentesco com o cliente, com portfólio verificável de trabalho premiado ou publicado (Awwwards, CSS Design Awards, FWA ou equivalente), conferido pelo condutor no endereço público; nunca um sócio.
> - **O que recebe:** o caderno em PDF (sem o nome do cliente na capa, quando o plano permitir), o quadro de referências e, no [C], o caderno servido (G3). As telas com o rosto de alguém só com a autorização de imagem que cubra esse uso.
> - **O que assina antes:** o termo de confidencialidade (as fotos, o briefing, os dados do cliente não saem do uso desta crítica; nada se guarda depois), no modelo de Matheus Azevedo Abreu.
> - **Quanto e como se paga:** pelo valor por parecer que os sócios fixarem (G13); o kit não traz número.

**2. `esteira/modelos/parecer-de-design.md`, em duas formas:**
> - **A crítica de estúdio (N3, 30 minutos, por chamada, antes da escolha da rota):** sobre os conceitos, as miniaturas e os style tiles (G2), quatro perguntas, com a resposta anotada por quem conduz, na hora: (1) qual rota é a mais forte, e por quê; (2) qual é segura demais; (3) uma proposta ousada que nenhuma rota tem; (4) o que nesta direção um jurado do Awwwards notaria primeiro.
> - **O quarto jurado (fim da N4 e porta da publicação):** a rubrica da seção 11.2 de `../qualidade/11-design-e-anti-ia.md`, com as quatro notas inteiras, a frase e a âncora, e a pergunta de teto (G10); a calibração nas mesmas três âncoras do painel, sem ver as notas.

**3. Na síntese** (`qualidade/11-design-e-anti-ia.md`, seção 11.6.5), item novo: "O parecer do designer de fora entra em coluna própria, com o desvio dele contra a média do painel. Ele não se mistura à média dos agentes; quando difere do painel em um ponto ou mais num critério, o critério vai ao condutor, com os dois motivos, como polarizador (G8)."

No roteiro: a crítica de estúdio na N3, antes da parada "a escolha da rota"; o quarto jurado no fecho da etapa 4.

- **Por que melhora:** é o único contraditório de design fora da família de modelos que cria e julga; sobe a criatividade e o design, e dá a quem sustenta a direção ousada um argumento de designer diante do cliente. Usa o júri como gabarito (`esteira/12-inspiracao-e-referencias.md`, seção 3.7), o painel calibrado e a ficha da troca.
- **Referência premiada:** o designer de TrueKind (Site do Dia e Developer Award no Awwwards; FWA of the Day) apresenta-se como "Jury @Awwwards" (Codrops, 25.06.2025) [V]: o jurado é um designer em atividade, e não um papel que só o agente faz. Na Maxima Therapy, a estratégia, a direção de arte, a ilustração e o desenvolvimento têm autores separados [V].
- **Conformidade:** o termo de confidencialidade antes do envio (LGPD; o direito de imagem do cliente e de quem aparece); nada de dado do visitante; o designer não recebe o histórico das rodadas, as metas nem a nota anterior (`qualidade/11-design-e-anti-ia.md`, seção 11.8, regra 5).
- **Custo e risco:** médio (o pagamento por parecer); depende de P1 e P12 (a regra), de G13 (o orçamento) e de G3 (o caderno servido); o risco é a disponibilidade no prazo da direção; mede-se o desvio entre o designer e o painel, caderno a caderno, para calibrar o painel.
- **Decisão de:** os sócios (o custo e a amostragem); Matheus Azevedo Abreu (o termo)

### G2 · A fase de divergência antes da convergência: os conceitos, as miniaturas em cinza e a rota-desafiante

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `esteira/modelos/` (modelo novo `miniaturas.html`); `03-da-identidade-ao-codigo.md`, seção 0; `esteira/04-direcao-de-arte.md`, passos 4 e 5; `01-roteiro-da-sessao.md`, etapa 4, N3; `claude/commands/direcao-de-arte.md`, item 4

#### Antes
"O conceito. O mundo da marca numa frase [...] As rotas. De duas a três leituras diferentes do conceito ([E] duas; [P][C] três)" (`esteira/04-direcao-de-arte.md`, passo 4). Não há passo de esboço em cinza: o caminho vai do quadro de referências ao conceito e aos style tiles. O efeito: a divergência começa depois de a ideia central estar escolhida, em texto, e a alternativa ousada (outro conceito) nunca chega a ser desenhada; as três rotas de 09.11.2026 ficaram numa faixa de 0,3.

#### Depois
A regra (dois a três conceitos, a rota-desafiante, as miniaturas antes dos style tiles) é a de P2. A peça:

**1. O modelo `esteira/modelos/miniaturas.html`** (o `novo-site` o copia para `direcao/miniaturas.html`): folhas de contato de 1440 × 900, cada uma uma `<section class="tela" data-tela="miniaturas-<n>">` com uma grade de 3 × 4 miniaturas de 440 × 275 px, e cada miniatura com `data-conceito="<A|B|C>"` e `data-tipo-de-capa="<tipográfica|objeto|foto|interação|vídeo|cena>"`. Só três cinzas (`--mini-claro`, `--mini-medio`, `--mini-escuro`), a fonte do sistema, blocos e o título real em uma linha; nenhuma cor da marca, nenhuma foto. Exporta-se sem ferramenta nova: `npm run direcao -- --caderno=miniaturas.html` (o `exportar-direcao.mjs` já aceita `--caderno`), em PNG e PDF em `material/direcao/`.

**2. A página "Os conceitos"** no começo do caderno das rotas: para cada conceito, a frase, a referência de criatividade de onde partiu (`esteira/12-inspiracao-e-referencias.md`, seção 6.1, item 1), **o risco declarado** (o que pode não funcionar, numa linha) e o que a norma veta nele; um deles marcado **desafiante** ("o que o nicho nunca fez").

**3. A ordem na N3** (texto novo do roteiro, N3, entre os itens 1 e 2): "**A divergência:** dois a três conceitos na página 'Os conceitos', com o desafiante; de 20 a 30 miniaturas de capa e de cena em cinza, pelo menos seis por conceito e pelo menos três tipos de capa por conceito; as candidatas do `new-work` (F6) e as variantes do `/prototype` (F5), quando houver; a prancha livre da capa de cada conceito (F1). O condutor escolhe o conceito sobre as folhas de contato, e só o escolhido se desdobra em rotas."

- **Por que melhora:** desloca a divergência para antes da escolha, quando ela ainda é barata, e faz o tipo de capa variar já no conceito; sobe a criatividade (a ideia, critério de 20%). Usa os tipos de capa, o menos é mais com elevação (a miniatura mostra o dominante) e a repetição como sinal (duas miniaturas iguais são uma).
- **Referência premiada:** a abeto, Site do Ano de 2024, alinha barato com "grey mockups and sketches" antes de executar (https://www.awwwards.com/igloo-inc-case-study.html) [V, citado no kit].
- **Conformidade:** a miniatura não leva foto, nome nem rosto do cliente; o conceito desafiante continua dentro da norma do conselho e da lei (a página o registra).
- **Custo e risco:** pequeno na peça e médio no tempo da N3 (não medido); depende de P2 (a regra) e de P9 (o prazo da N3); mede-se, no primeiro site, o tempo das miniaturas, a faixa entre as notas das rotas no júri e se o conceito escolhido foi o desafiante.
- **Decisão de:** o condutor

### G3 · O júri sobre o protótipo navegável

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `qualidade/11-design-e-anti-ia.md`, seções 11.3 (item 4) e 11.6.3 (o texto do painel); `base/ferramentas/fotografar.mjs` (opção nova `--percurso`); `esteira/04-direcao-de-arte.md`, passo 6.3, item 6

#### Antes
"A tira de quadros de cada transição e de cada cena ligada à rolagem [...] para os críticos; e o vídeo da rolagem de cada página (o `recordVideo` do Playwright), para o condutor" (`qualidade/11-design-e-anti-ia.md`, seção 11.3, item 4). O júri da N3 e da N4 "pontua as telas" (`esteira/04-direcao-de-arte.md`, passo 6.3). O efeito: o mundo que se percorre não se lê numa imagem parada nem numa tira de oito quadros, e o painel acaba otimizando o pixel da captura (a criatividade parada em 7,8 e 7,9).

#### Depois
A regra (o objeto do júri é o caderno servido; a criatividade depois do movimento) é a de P4. A peça:

**1. `fotografar.mjs --percurso`** (opção nova): sobre qualquer endereço servido, inclusive o caderno (`npm run direcao -- --servir=<porta>`) e os protótipos da N5, grava um vídeo e a tira de um percurso padronizado, igual para todo crítico: a rolagem no ritmo de uma pessoa (a roda em passos de 90 px a cada ~150 ms, como a tira de hoje); o ponteiro parado 1 s sobre cada `[data-ancora]` marcado `data-acao`; dez toques de Tab, com uma captura do foco a cada um; e o mesmo percurso com `prefers-reduced-motion: reduce`. Grava em `material/capturas/<data>/percurso/`. Não acrescenta dependência (o Playwright da régua e o ffmpeg do Playwright, já na lista).

**2. O texto do painel** (`qualidade/11-design-e-anti-ia.md`, seção 11.6.3), parágrafo novo antes de "Entregue:":

```
Antes das notas, percorra. Abra <endereço do caderno servido> e <endereço dos protótipos> pelo navegador do agente
(o Playwright): role cada tela no ritmo de uma pessoa, pare o ponteiro na ação, use o Tab até ela, e veja os vídeos do
percurso em <pasta>/percurso, com e sem movimento reduzido. Anote o que só o movimento ou a interação mostraram, e o
que a imagem parada prometia e o movimento não entregou. A nota de criatividade só se dá depois disso; se você não
conseguiu abrir o endereço, diga e dê a nota só pelos vídeos, com essa ressalva.
```

**3. Na seção 11.3, item 4**, a frase "para o condutor" passa a "para os críticos e para o condutor", e o vídeo do percurso entra na lista do que o crítico recebe.

- **Por que melhora:** o painel passa a julgar o que o júri real julga, o site em uso, e não o recorte; sobe a criatividade (o momento e a transição) e a usabilidade (o foco e o ponteiro vistos). Usa o protótipo de movimento da N5, a peça-assinatura e os tokens de movimento.
- **Referência premiada:** a abeto faz "previs", animações simples, "para o que as telas paradas não mostram" (`esteira/04-direcao-de-arte.md`, passo 6.2) [V, citado no kit]; a página da Maxima Therapy premia, entre os "Elements", a "Playful Page Transition", que nenhuma tela parada mostra (https://www.awwwards.com/sites/maxima-therapy) [V].
- **Conformidade:** o percurso com movimento reduzido vai junto, para o painel ver a versão de quem a pede (WCAG 2.2, 2.3.3); o caderno servido é local (127.0.0.1) e não sai da máquina; os vídeos levam as fotos do cliente e ficam em `material/`, fora do git.
- **Custo e risco:** pequeno; depende de P4 (a regra); o risco é o crítico sem o navegador do agente, que a ressalva cobre; mede-se a criatividade do painel antes e depois do percurso no mesmo caderno, uma vez, para saber se ela se move.
- **Decisão de:** o condutor

### G4 · A ferramenta do teste de 5 s e das palavras

- **Frente:** processo e ferramentas · **Gravidade:** média (média-alta no estudo, por P11) · **Natureza:** escolha do Atlas; obrigação (a privacidade do teste e o direito de imagem): contorna-se, não se afrouxa
- **Onde:** `base/ferramentas/` (arquivos novos `teste-de-cinco-segundos.html` e `resumir-teste.mjs`; a linha no `README.md`); `esteira/04-direcao-de-arte.md`, passos 6.1 (acréscimo 1) e 6.3

#### Antes
"A leitura cautelosa: o teste ao vivo, local ou por chamada, com o PDF; um serviço de terceiro (Lyssna, Maze) só com a autorização do cliente para isso, porque leva as telas, e o rosto dele, para fora do domínio" (`esteira/04-direcao-de-arte.md`, passo 6.3). Não há instrumento. O efeito: o teste se faz à mão ou não se faz, e o único sinal que sobra é o do painel de modelos (P11).

#### Depois
**1. `base/ferramentas/teste-de-cinco-segundos.html`**, um arquivo só, aberto no Chrome pelo `file://`, sem rede, sem armazenamento e sem cookie:
- quem conduz escolhe a capa (o PNG de `material/direcao/`) por um campo de arquivo, que só a lê na memória, e as palavras por `direcao/palavras.json` (as 20: dez do conjunto desejado, tiradas dos adjetivos e da "sensação" do Bloco 6, e dez negativas ou neutras, entre elas "genérico", "frio", "barato" e "confuso");
- a pessoa recebe um código (P1 a P5), nunca o nome;
- a capa aparece em tela cheia por 5 s exatos (`requestAnimationFrame`, com o tempo real gravado), e some;
- depois, as perguntas de Perfetti ("O que é este site? Para quem é? O que você faria a seguir?"), a de memória ("Que elemento você lembra?"), as 20 palavras em ordem sorteada para cada pessoa (Fisher-Yates com `crypto.getRandomValues`), das quais ela escolhe cinco, e a pergunta da dor, de 1 a 7;
- ao fim, baixa um CSV por pessoa (`teste-P<n>-<data>.csv`), para `material/direcao/teste/`.

**2. `base/ferramentas/resumir-teste.mjs`**: lê os CSV, pede a quem conduz que marque, em cada resposta livre, "acertou o ofício e o público" (sim ou não) e "lembrou um elemento" (qual), e imprime os limites do passo 6.3: quantas das cinco acertam (meta: quatro), a média de palavras do conjunto desejado (meta: três), a palavra negativa escolhida por mais de uma pessoa (meta: nenhuma) e a mediana da dor (meta: 6 ou mais). Grava `material/direcao/teste/resumo.md`, que entra na página da medida do caderno.

**3. No passo 6.3**, "Como fazer": a ferramenta, presencial (o notebook virado para a pessoa) ou por chamada (a tela compartilhada, sem enviar o arquivo). A mesma ferramenta faz o teste de memória do passo 6.1, acréscimo 1, com uma pessoa de fora do projeto.

- **Por que melhora:** o teste cabe numa tarde e dá número, e o "não feito" deixa de ser o padrão; sobe a usabilidade e o conteúdo (o que a pessoa entende e sente) e protege a ousadia com prova de público (P11). Usa o teste de memória de 5 s e a medida da atratividade.
- **Referência premiada:** — (o método: Perfetti, https://articles.centercentre.com/five_second_test/, e o NN/g, https://www.nngroup.com/articles/microsoft-desirability-toolkit/ [V, citados no kit])
- **Conformidade:** nenhum dado de saúde nem nome; o convite diz para que serve o teste; nada sai da máquina (o arquivo lido na memória, o CSV baixado localmente); a capa com o rosto do cliente só com a autorização de imagem assinada (Código Civil, art. 20); a ferramenta segue o WCAG no que a pessoa usa (o foco, o contraste, o teclado).
- **Custo e risco:** pequeno; depende de P11 (a regra de "não feito"); o risco é o recrutamento das cinco pessoas, que a ferramenta não resolve; mede-se o tempo por pessoa e o número de cadernos com o teste feito.
- **Decisão de:** o condutor

### G5 · O estudo de referência em movimento e o catálogo de telas na lista do ferramental

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas; obrigação (o bloqueio de robôs, os termos dos serviços e a obra de terceiros fora do git): contorna-se, não se afrouxa
- **Onde:** `ferramentas/` (arquivo novo `estudar-referencia.mjs`; a linha no `README.md`); `claude/ferramental.md`, seção 4 (linhas novas do Refcat e do Exa); `esteira/12-inspiracao-e-referencias.md`, seção 6

#### Antes
[lacuna: não existe] a ferramenta de estudo (F4). O repertório cita o Mobbin para os fluxos ("Em parte: "Join for free"; o acesso completo, no Pro", `esteira/22-repertorio.md`), mas nenhum catálogo de telas com servidor MCP está no ferramental, e o Refcat e o Exa, usados no estudo de percepção, não aparecem no kit. O efeito: o estudo das premiadas fica na primeira tela parada, e o estudo dos fluxos depende de memória.

#### Depois
**1. `producao/ferramentas/estudar-referencia.mjs`** (roda na raiz do site, com o Playwright da régua; nenhuma dependência nova):

```
node producao/ferramentas/estudar-referencia.mjs <endereço> [--slug=<nome>] [--premio=<endereço da página do prêmio>]
```

- confere o `robots.txt` e para, com aviso, diante de um desafio de robô (a página de verificação, o 403): não usa disfarce, proxy nem "stealth";
- a 1440 × 900 (densidade 2) e a 390 × 844 (densidade 3, toque): a primeira tela, as cenas, a tira de 24 quadros, o vídeo da rolagem, o ponteiro sobre a primeira ação, o menu aberto no celular e a 404 (um caminho inexistente);
- mede os campos de `esteira/12-inspiracao-e-referencias.md`, seção 6, item 2 (os pedidos, o peso, a altura em telas, as imagens e os vídeos, a primeira ação, o `h1` lido e o corpo dele, as bibliotecas: GSAP, Lenis, Swiper, three.js e WebGL, Lottie e Rive; as famílias carregadas) e o invisível do item 3 (o `lang`, a contagem de `prefers-reduced-motion` e de `:focus-visible` nos CSS, como em `esteira/19-o-padrao-atlas.md`, seção 4.1);
- grava em `material/referencias/<slug>/`, fora do git: as capturas, os vídeos, `ficha.json` e `ficha.md`, com os campos medidos preenchidos e os de juízo em branco (o que se toma, a tradução, o que não se toma, a norma, o momento); a página do prêmio só se anota (`--premio`), e as notas se leem à mão.

**2. Linhas novas em `claude/ferramental.md`, seção 4:**

> **Refcat** (refcat.app; servidor MCP remoto, `https://mcp.refcat.app/mcp`, com chave de API; lido em 10.11.2026) [V]: catálogo de telas, fluxos e e-mails de produtos reais, com o aplicativo, o fluxo e a data da captura em cada resultado. Serve aos fluxos do ofício (agendar, confirmar, o estado vazio, o e-mail de confirmação) e às referências de detalhe da seção 6.1, item 2, de `12`; não é catálogo de premiados. Plano Free: uma chave, 30 pedidos por minuto, 2.000 itens por dia; o Pro, US$ 10 por mês (com G13). A chave só com `catalog:read`; **nunca `generation:write`**: o `generate_screen` gera imagem por IA e gasta cota paga. A pergunta não leva dado do cliente. Cita-se o aplicativo, o fluxo e a data.
>
> **Exa** (servidor MCP de busca): a pesquisa de referências e de fontes, em subagente, como no estudo de percepção; a pergunta não leva dado do cliente; a conta e o custo se conferem na triagem.

- **Por que melhora:** o quadro de referências passa a registrar o movimento e os "Elements" com o mesmo instrumento, e os fluxos saem de telas reais com origem; sobe a criatividade e a usabilidade. Usa o quadro de referências, a ficha, a interface desenhada para a marca e o momento de cada página.
- **Referência premiada:** a página da Maxima Therapy no Awwwards documenta os momentos premiados em vídeo ("Interactive 404 page", "Hero Slider Navigation", "Illustrated Map") [V]: a ferramenta grava esses momentos na referência, e não só a capa.
- **Conformidade:** o desafio de robô não se contorna; as capturas são obra de terceiros (Lei 9.610/1998) e ficam fora do git, para avaliação interna; os termos do Refcat e do Exa se leem na triagem; nenhuma pergunta leva o nome, o lugar ou a foto do cliente.
- **Custo e risco:** médio (a ferramenta) e pequeno (as linhas do ferramental); depende de F4 (a regra) e de G13 (o Pro do Refcat, se entrar); mede-se, no primeiro site, o tempo por referência e se a ferramenta parou em algum desafio.
- **Decisão de:** o condutor (a ferramenta); os sócios (a assinatura, se houver)

### G6 · A imagem de estudo com regra própria: a marca, o registro e a trava

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** obrigação (no site: a vedação da imagem por IA e da imagem de pessoa gerada por IA; CDC, art. 37; CFN 856/2026, art. 69): contorna-se, não se afrouxa; o uso interno, escolha do Atlas, a confirmar pelo jurídico
- **Onde:** `base/ferramentas/` (arquivo novo `marcar-estudo.mjs`; mudança em `conferir-pronto.mjs` e em `exportar-direcao.mjs`); `esteira/08-imagem-e-fotografia.md`, seção 2.1.1 (F3); `esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 5

#### Antes
"Quando faltam fotos, as telas se desenham com molduras provisórias, marcadas, e a lista de planos, a luz e o enquadramento saem delas" (`esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 5). Não há como marcar, registrar e travar uma imagem de estudo. O efeito: sem a peça, a regra de F3 não se aplica com segurança, e a moldura fica cinza.

#### Depois
A regra é a de F3 (`esteira/08-imagem-e-fotografia.md`, seção 2.1.1). A peça:

**1. `base/ferramentas/marcar-estudo.mjs`** (pelo `sharp`, já na base):

```
node ferramentas/marcar-estudo.mjs <imagem> --ferramenta="<gerador e modelo>" --para="<tela e moldura>"
```

- grava a marca nos pixels, em diagonal e na borda, legível a qualquer recorte: "ESTUDO · NÃO É FOTO · gerada por IA";
- salva só em `material/direcao/estudo/`, fora do git, e recusa qualquer destino em `public/`, `app/` ou `components/`;
- acrescenta a `material/direcao/estudo/registro.json` o SHA-256 da imagem marcada e da original, a ferramenta, o modelo, a data, a tela e o que ela substitui; e recusa a imagem com pessoa declarada (`--pessoa` não existe: a ferramenta pergunta "há pessoa, rosto, corpo ou o lugar do cliente?" e para no sim).

**2. A trava no `conferir-pronto.mjs`:** reprova se algum arquivo de `public/` tem o SHA-256 de uma imagem do registro, ou se o `registro.json` traz imagem sem "substituída por" na porta de publicação.

**3. No `exportar-direcao.mjs`:** a tela que usa uma imagem do registro ganha, no PDF, o rodapé "contém imagem de estudo", e o `--cliente` (a versão do caderno para mostrar fora do Atlas) a troca pela moldura cinza.

**4. No `decisoes.md`**, uma linha por site: quem autorizou, a ferramenta e os termos lidos no dia.

- **Por que melhora:** torna a imagem de estudo auditável e impossível de publicar por descuido; sobe o design do caderno julgado (a capa de borda a borda vista) sem risco ao site. Usa a sessão planejada pelas telas e os tipos de capa.
- **Referência premiada:** TrueKind (Site do Dia no Awwwards; FWA of the Day): imagens provisórias na exploração e a sessão profissional no lançamento (Codrops, 25.06.2025) [V].
- **Conformidade:** a vedação no site fica e ganha trava medida; nenhuma pessoa gerada, nem por dentro; nada do cliente na entrada do gerador; os termos da ferramenta lidos e registrados; a leitura interna A CONFIRMAR com Matheus Azevedo Abreu.
- **Custo e risco:** pequeno; depende de F3; mede-se, a cada publicação, o `pronto` sem imagem de estudo e o registro com todas substituídas.
- **Decisão de:** Matheus Azevedo Abreu (jurídico)

### G7 · Um espaço de desenho livre testado, com a anotação do condutor sobre a tela

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas; obrigação (as fotos do cliente fora de servidor de terceiro sem autorização): contorna-se, não se afrouxa
- **Onde:** `claude/ferramental.md`, seções 2 e 4 (a linha do Penpot); `ferramentas/conferir-ambiente.mjs` (o Penpot como opcional); `esteira/04-direcao-de-arte.md`, passos 6.1 e 6.4; `01-roteiro-da-sessao.md`, etapa 4, o fecho, item 3

#### Antes
"O espelho no Figma, opcional [...] dentro do limite do plano Starter (3 arquivos de design; 20 chamadas de leitura do MCP por mês) [...] O Penpot auto-hospedado é a outra via, a testar (`producao/claude/ferramental.md`, seção 4)" (`01-roteiro-da-sessao.md`, etapa 4, o fecho, item 3). O efeito: não há tela comum para o condutor comentar e mexer à mão, e a crítica dele chega como texto solto sobre PDFs de 17 e 43 páginas.

#### Depois
**1. O protocolo de teste do Penpot**, a registrar em `claude/ferramental.md`, seção 4, com a data e o resultado de cada passo:

> 1. **Subir local:** o `docker compose` da documentação oficial (https://help.penpot.app/technical-guide/getting-started/docker/), na versão fixa do dia, publicada há mais de 7 dias.
> 2. **O MCP local:** `npx @penpot/mcp@<versão fixa, a mesma do Penpot>` (a documentação usa `@stable` e `@latest`, que o kit não aceita: seção 1), o plugin por `http://localhost:4400/manifest.json` e o cliente MCP em `http://localhost:4401/mcp` (https://help.penpot.app/mcp/, lido em 10.11.2026) [V]. As ferramentas descritas: `execute_code`, `high_level_overview`, `penpot_api_info`, `export_shape` (PNG e SVG) e `import_image` [V].
> 3. **A prova, sem foto do cliente:** importar três imagens do repertório licenciado; compor uma prancha de 1440 × 900 fora da grade (F1); o agente lê a prancha (`high_level_overview`), cria um quadro com as cores do `app/identidade.css` (`execute_code`) e exporta em PNG e SVG (`export_shape`); o SVG entra no caderno HTML.
> 4. **O comentário:** o condutor comenta a prancha no Penpot; confere-se se o agente lê o comentário pela API dos plugins [NV: não conferido na documentação].
> 5. **O veredito:** "adotado" (a prancha livre de F1 passa por ele), "adotado sem o MCP" ou "recusado", com o motivo.

**2. A anotação do condutor, já, sem programa novo** (`esteira/04-direcao-de-arte.md`, passo 6.4, F8): o PDF do caderno anotado na Pré-Visualização do macOS (as formas e as notas), devolvido em `material/direcao/anotado/<data>.pdf`; o Claude Code o lê e responde nota a nota, com a tela e a mudança.

**3. O Figma pago**, só como alternativa dos sócios (G13), se o Penpot for recusado.

- **Por que melhora:** dá ao condutor a tela comum e a mão livre que o HTML não dá, e à crítica dele o lugar exato; sobe o design (a composição livre da prancha) e encurta a aprovação. Usa a prancha livre (F1), a aprovação por imagens e o caderno como contrato.
- **Referência premiada:** —
- **Conformidade:** local, sem conta de terceiro: as fotos do cliente não saem da máquina (direito de imagem; LGPD); a versão fixa (ferramental, seção 1); o servidor MCP de fonte verificável (o repositório oficial do Penpot, licença MPL 2.0, já citada no kit).
- **Custo e risco:** pequeno (o teste, de uma tarde; o Docker já é opcional na conferência do ambiente); depende de F1; o risco é o MCP local mudar de versão junto com o Penpot, e a versão casada o cobre; mede-se o tempo da prancha no Penpot contra o SVG livre.
- **Decisão de:** o condutor (o teste); os sócios (o Figma pago, se for o caso)

### G8 · O registro do ousado recusado

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `esteira/04-direcao-de-arte.md`, passo 6.4 (a lista do caderno e os critérios); `esteira/modelos/identidade.md`, seção 5 (subseção nova 5.1); `qualidade/11-design-e-anti-ia.md`, seção 11.6.5, item 4

#### Antes
"Cada achado contra a direção aprovada e a lista "Decidido": as propostas de direção vão ao condutor, numa lista à parte, com a evidência" (`qualidade/11-design-e-anti-ia.md`, seção 11.6.5, síntese, item 4). Não há lugar para a proposta ousada que divide o painel, nem protótipo dela no caderno. O efeito: o que divide os jurados fica parado ou some, e o que todos aceitam entra (P3, P8); na direção combinada, a faixa âmbar, a luz das lâminas e o risco nos horários não se fizeram "porque os críticos discordam".

#### Depois
A regra (o polarizador vai ao condutor com defesa; a rodada de elevação) é a de P3 e P8. A peça:

**1. Subseção nova no modelo do `identidade.md`, "5.1 · O ousado, aceito e recusado":**

| # | A proposta (uma frase) | Quem propôs | O protótipo | O que ela arrisca | O painel (votos) | A defesa | A decisão, quem e por quê | O que a traria de volta |
|---|---|---|---|---|---|---|---|---|
| | | crítico 1, 2 ou 3; o designer de fora (G1); o `new-work`; o condutor | `direcao/prototipos/<peça>/` e o PNG | | a favor e contra, nas duas ordens (11.6.4) | do advogado da ousadia (P3), em até cinco linhas | aceita, recusada ou adiada, com a data | o material, a técnica ou a autorização que faltou |

**2. A página do caderno "O que ficou de fora, e por quê"**, no passo 6.4, entre os testes (item 12) e as perguntas ao condutor (item 13): a tabela acima, com o PNG de cada protótipo ao lado da tela aprovada correspondente.

**3. Critério novo de aprovação** (passo 6.4), entre o 11 e o 12: "**O ousado à vista:** toda proposta que dividiu o painel ou que o designer de fora fez está na página "O que ficou de fora", com o protótipo e a decisão; nenhuma foi descartada sem o condutor ver."

**4. Na síntese** (11.6.5, item 4), acrescenta-se: "a proposta que divide o painel (pelo menos um a favor e um contra, nas duas ordens) é **polarizadora**: vai à tabela 5.1 com o protótipo, e não fica parada à espera".

- **Por que melhora:** a ousadia passa a ter registro, protótipo e um momento de decisão, e deixa de morrer no consenso; sobe a criatividade. Usa a ficha da troca, o "o que acrescentar" e a direção aprovada como referência fixa.
- **Referência premiada:** —
- **Conformidade:** a proposta que fere a norma do conselho ou a lei não entra na tabela como "ousada": é recusada com o artigo; o resto é escolha.
- **Custo e risco:** pequeno (uma página e uma linha por proposta); depende de P3 e P8 e de G12 (que produz os protótipos); mede-se quantas propostas polarizadoras houve por caderno e quantas o condutor aceitou.
- **Decisão de:** o condutor

### G9 · A ousadia aceita e os artefatos no briefing, e a conversa de imersão no [C]

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas; obrigação (o direito de imagem, a LGPD e o dado de saúde no que se colhe): contorna-se, não se afrouxa
- **Onde:** `esteira/02-briefing.md`, Bloco 6 e Bloco 7; `esteira/modelos/briefing.md`, seções 6 e 7; `esteira/modelos/formulario-de-briefing.html`, Blocos 6 e 7; `01-roteiro-da-sessao.md`, etapa 4, N1

#### Antes
"● **O que é do ofício e do lugar** | Fotografar: o letreiro, a fachada, os materiais, as ferramentas, o uniforme, a embalagem, o cardápio impresso" (`esteira/02-briefing.md`, Bloco 6). O bloco não pergunta quanto o dono aceita de incomum, não pede os artefatos do ofício escaneados nem a luz do lugar em vídeo; "Quem preenche é o vendedor" (seção 1). O efeito: o carimbo, a folha timbrada e a luz da janela foram pedidos depois da direção desenhada, a peça-assinatura saiu reconstruída, e sem saber até onde o dono vai a direção se protege no meio.

#### Depois
A regra é a de P10. Os campos, com a mesma forma da tabela do Bloco 6:

**Bloco 6, linha nova:**

| Campo | Como perguntar | Por quê |
|---|---|---|
| ● [P][C] **A ousadia aceita**, de 1 a 5 | Abrir no navegador do celular três capas de premiados do nicho ou do ramo vizinho (uma contida, uma no meio, uma ousada), escolhidas pelo condutor no quadro de `12-inspiracao-e-referencias.md`, seção 5.1: "Qual destas o senhor teria no seu negócio? E qual de jeito nenhum?" Anotar o número e o porquê | Diz à direção até onde a rota-desafiante pode ir (P2) e quem a sustenta diante do cliente. Abre-se o site premiado no endereço dele, e nunca a captura guardada, que é de uso interno |

**Bloco 7, linhas novas:**

| Campo | Como | Por quê |
|---|---|---|
| ● **Os artefatos do ofício a escanear** | O carimbo (impresso numa folha branca), a folha timbrada e o receituário **em branco**, o cartão, a embalagem, o cardápio impresso: escaneados pelo digitalizador de documentos do celular, de frente, sem sombra, e enviados como Documento | A peça-assinatura sai do objeto original, e não da reconstrução (`04-direcao-de-arte.md`, passo 3.1, item 4). **Nunca uma folha preenchida**: o receituário com nome ou conduta de paciente é dado de saúde (LGPD, art. 11) |
| **A luz do lugar** | Um vídeo de 10 s, sem pessoas, com o celular apoiado, na hora em que se atende; e uma foto da janela | A luz é matéria do sistema de fundo "a luz do lugar" (`06-cor-forma-e-superficie.md`, seção 9.2) e da lista de planos da sessão |

**Bloco 11 ou nota de [C]:** "**A conversa de imersão** (30 minutos, por chamada, antes da N2): o condutor, com o sócio de vendas presente, faz ao dono as perguntas de ponto de vista e de objetivo do Bloco 6 com as palavras dele, e a pergunta da ousadia sobre os conceitos (G2). Anota-se; não se grava, salvo com o consentimento escrito."

- **Por que melhora:** o material de design chega na N1, de primeira mão, e a direção sabe o teto que o cliente aceita; sobe a criatividade (a peça do objeto original) e o conteúdo (o vocabulário do dono). Usa o mundo da marca, a peça-assinatura e o fundo com tarefa.
- **Referência premiada:** TrueKind (Site do Dia e Developer Award no Awwwards): o designer conta que o cliente queria algo "a little unconventional" e que, com o tempo, "gradually shifted toward simpler, more familiar designs" (Codrops, 25.06.2025) [V]: a ousadia aceita se pergunta antes, e se sustenta depois.
- **Conformidade:** a folha em branco (LGPD, art. 11, dado de saúde); quem aparece no vídeo, ninguém (sem pessoa, sem autorização a colher); a captura do premiado não sai do Atlas (Lei 9.610/1998); a gravação da conversa só com o consentimento escrito; a norma do conselho continua a mandar no que se mostra.
- **Custo e risco:** pequeno (cerca de dez minutos a mais na visita, não medido; 30 minutos de conversa no [C]); depende de P10 (a regra) e de G2; mede-se se os artefatos chegaram na N1 e se a ousadia aceita bateu com a rota escolhida.
- **Decisão de:** os sócios (a conversa do condutor com o cliente muda o papel do contato, hoje de Gabriel Ribeiro Ota Yida); o condutor (os campos); Matheus Azevedo Abreu (a regra da folha em branco e do consentimento)

### G10 · A pergunta de teto, separada do piso

- **Frente:** processo e ferramentas · **Gravidade:** média (média-alta no estudo, por P5) · **Natureza:** escolha do Atlas
- **Onde:** `qualidade/11-design-e-anti-ia.md`, seções 11.6.3 (item novo do painel), 11.6.5 (a síntese) e 11.8 (sem mudança na meta); `esteira/modelos/identidade.md`, seção 7

#### Antes
"O que acrescentar: as cinco adições de maior ganho, cada uma com a referência premiada ou do repertório que a mostra, a cena onde entra, o critério do júri que sobe e quanto (de 0 a +2)" (`qualidade/11-design-e-anti-ia.md`, seção 11.6.3, item 6). O painel mede a distância até a direção e as referências-alvo do nicho; nada pergunta o que levaria a direção ao Site do Mês. O efeito: o trabalho para no limiar da meta, e as adições ficam no tamanho do pixel (P5).

#### Depois
A regra (o crítico sem a meta; o teto separado do piso) é a de P5; a seção 11.8, regra 5, já tira a meta do que o crítico lê. A peça:

**1. Item novo no texto do painel** (11.6.3), depois do 8:

```
9. A pergunta de teto, à parte das notas e sem mudar nenhuma delas. Veja <duas âncoras de teto>, de fora do nicho,
   com criatividade de 8 ou mais no júri (a escolha varia por rodada, entre as da seção 11.2: Son Daven, Why Zero,
   Lando Norris). Responda: o que levaria esta direção ao nível delas? Uma mudança só, de conceito ou de mundo, e não
   de pixel; a cena onde entra; o que ela pede (o material, a técnica, a encomenda, a autorização); e o que a norma do
   nicho veta nela. Se nada levaria, diga por quê.
```

**2. Na síntese** (11.6.5), item novo: "As três respostas de teto vão a uma lista própria, "O teto", no registro da rodada e na página "O que ficou de fora" do caderno (G8), com o que cada uma pede; não entram na rodada de polimento e alimentam a rodada de elevação (G12)."

**3. No modelo do `identidade.md`, seção 7 (os testes)**, linha nova: "O teto: a resposta escolhida, o que ela pedia e se entrou."

- **Por que melhora:** separa a pergunta do piso (está na meta?) da do teto (o que falta para o Site do Mês?), e dá ao condutor a proposta de conceito que o polimento nunca produz; sobe a criatividade. Usa o júri como gabarito, as âncoras reais e o "um conceito único que vira um mundo que se percorre" (`esteira/12-inspiracao-e-referencias.md`, seção 3.7).
- **Referência premiada:** as âncoras de teto da seção 11.2: Son Daven (Site do Mês; criatividade 8,15), Why Zero (Site do Mês; 8,16) e Lando Norris (Site do Ano de 2025; 8,71) [V, lidas no kit em 08.11.2026].
- **Conformidade:** a resposta que fere a norma é registrada como vetada, com o artigo; o cegamento fica (a pergunta não diz a meta, o plano nem a nota anterior).
- **Custo e risco:** pequeno (um item no texto do painel); depende de P5 e de G12; o risco é a resposta genérica ("mais 3D"), e a exigência da cena e do que ela pede a contém; mede-se quantas respostas de teto chegaram a protótipo.
- **Decisão de:** o condutor

### G11 · A melhoria emergente na construção, pela comparação às cegas

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `01-roteiro-da-sessao.md`, etapa 6, N6, item 6; `03-da-identidade-ao-codigo.md`, seção 1, item 8; `base/ferramentas/conferir-fidelidade.mjs` (opção nova `--emergentes`); `claude/commands/direcao-de-arte.md`, item 8 (a cor e a foto continuam com o condutor)

#### Antes
"O que se afastar da tela aprovada (uma cor, um corte, uma cena) vai ao condutor antes de ficar" (`01-roteiro-da-sessao.md`, etapa 6, N6, item 6). O efeito: o que só se descobre construindo (a interação, a escala acima de 1440, o ritmo da rolagem, o acaso feliz do código) só entra como desvio, uma parada por caso, e o teto fica no nível do desenho parado (P7).

#### Depois
A regra é a de P7. A peça:

**1. Texto novo do N6, item 6, última frase:**

> O que se afastar da tela aprovada **na cor, no tom, na foto ou no texto** vai ao condutor antes de ficar. O que se afastar **na composição, no movimento, na interação ou na escala acima de 1440 px** pode ficar como **melhoria emergente**, sem parada: a versão construída e a tela aprovada vão ao painel pela comparação às cegas (`../qualidade/11-design-e-anti-ia.md`, seção 11.6.4), nas duas ordens, e a emergente fica se pelo menos dois dos três a preferem nas duas. Cada uma entra em `direcao/emergentes.json` (a âncora, o que mudou, os votos, a data e os PNG de antes e de depois), e o condutor vê a lista inteira na porta da mesa, de uma vez, podendo desfazer qualquer uma.

**2. `conferir-fidelidade.mjs --emergentes`:** lê `direcao/emergentes.json` e, para cada âncora listada com a preferência registrada, troca a falha de caixa por aviso ("emergente, aprovada às cegas em <data>"); a âncora sem registro continua a reprovar. A família e o tamanho da letra nunca viram emergente (a escala é do sistema).

- **Por que melhora:** abre um canal para o que o código descobre sem perder a proteção contra a deriva das 19 rodadas; sobe o design e a criatividade acima do desenho parado. Usa a direção aprovada como referência fixa, a comparação às cegas e a régua da fidelidade.
- **Referência premiada:** a abeto desenha "directly in the browser" (https://www.awwwards.com/igloo-inc-case-study.html) [V, citado no kit]: no navegador, a tela e a construção se alimentam uma da outra.
- **Conformidade:** a cor nova, o filtro sobre a foto e a troca de tom continuam com o condutor (o rosto do cliente não se altera; `esteira/08-imagem-e-fotografia.md`, seção 5.1); o contraste e o alvo de toque da emergente se medem pela régua, como em toda página.
- **Custo e risco:** pequeno; depende de P7; o risco é a emergente virar caminho de deriva, e o voto às cegas mais a lista na porta o contêm; mede-se o número de emergentes por passe e quantas o condutor desfez.
- **Decisão de:** o condutor

### G12 · A rodada de elevação antes da aprovação, e a volta ao conceito

- **Frente:** processo e ferramentas · **Gravidade:** média (média-alta no estudo, por P8) · **Natureza:** escolha do Atlas
- **Onde:** `qualidade/11-design-e-anti-ia.md`, seção 11.6 (subseção nova 11.6.6) e seção 11.8, regra 4; `esteira/04-direcao-de-arte.md`, passo 6.3

#### Antes
"**A parada antecipada:** duas rodadas seguidas que sobem menos de 0,1 no júri (0,2 na nota Atlas) encerram o passe. O painel passou a medir o próprio ruído, e o relatório diz o que sobe o teto: o material (as fotos, o texto do cliente), a direção ou a técnica" (`qualidade/11-design-e-anti-ia.md`, seção 11.8, regra 4). O efeito: a regra para o polimento inútil, mas não abre o passo seguinte; o teto de criatividade se decide inteiro entre a N3 e a N4, e depois só se refina (na direção combinada: 7,51, 7,64, 7,67 e 7,72, com a criatividade plana).

#### Depois
A regra é a de P8. A peça, a subseção nova 11.6.6 e a frase nova da regra 4:

> **11.6.6 · A rodada de elevação (uma por caderno, antes da aprovação).** Conta no teto de três rodadas do caderno (seção 11.8, regra 4). Ela é a terceira rodada, ou a seguinte à parada antecipada, o que vier primeiro: quando a parada antecipada dispara no caderno, o próximo passo é a elevação, e não mais polimento.
> 1. **A pergunta, a cada crítico do painel, isolado:**
> ```
> Proponha uma única mudança ousada nesta direção: a que mais subiria a criatividade sem baixar a usabilidade.
> Ela pode mudar a direção aprovada. Diga a cena, o que muda, a referência premiada que mostra o princípio, o que
> ela pede (material, técnica, encomenda) e o que ela arrisca. Não proponha ajuste de pixel. Não edite arquivos.
> ```
> 2. **Os protótipos:** quem conduz faz um protótipo de cada proposta, de uma tela, em `direcao/prototipos/elevacao-<n>/`, com o `/prototype` quando servir (F5).
> 3. **A comparação às cegas** de cada protótipo contra a tela atual (11.6.4).
> 4. **A escolha é do condutor**, sobre os três, com os votos e a resposta de teto (G10): a proposta pode entrar, ficar como polarizadora (G8) ou sair, sempre registrada na tabela 5.1 do `identidade.md`.

Na regra 4, item 2, acrescenta-se: "No caderno da direção, a parada antecipada abre a rodada de elevação (11.6.6). Depois dela, duas iterações dentro da margem levam ao conceito: o relatório diz qual conceito da N3 (ou qual resposta de teto) se tentaria, e o condutor decide entre a volta ao conceito e a aprovação com o registro."

- **Por que melhora:** troca o polimento sem retorno por uma decisão de conceito, com protótipo, no único momento em que a direção ainda é barata de mudar; sobe a criatividade. Usa a ficha da troca, o "não basta retirar" (`esteira/00-principios.md`, seção 7.1), o teto de rodadas e a direção aprovada.
- **Referência premiada:** —
- **Conformidade:** a proposta que fere a norma ou a lei é recusada com o artigo; o cegamento fica (a pergunta não leva meta nem nota anterior; seção 11.8, regra 5).
- **Custo e risco:** médio (três protótipos de uma tela por caderno); depende de P8, de F5, de G8 e de G10; mede-se a criatividade do painel antes e depois da elevação e quantas propostas o condutor aceitou.
- **Decisão de:** o condutor

### G13 · O orçamento de ferramentas e de encomenda por plano

- **Frente:** processo e ferramentas · **Gravidade:** média · **Natureza:** escolha do Atlas; obrigação (nenhuma assinatura recorrente sem pedido do usuário; a cessão de direitos da obra encomendada): contorna-se, não se afrouxa
- **Onde:** `esteira/03-planos.md`, seção 10 (subseção nova 10.1); `claude/ferramental.md`, seção 1.1; `esteira/14-funcionalidades/08-peca-assinatura.md`, seção 5

#### Antes
"**Fotografia:** fotógrafo por diária (piso de R$ 654 a R$ 1.343) [...] **Ilustração e 3D:** ilustrador ou artista 3D, orçado e repassado ao cliente" (`esteira/12-inspiracao-e-referencias.md`, seção 8); "O custo é repassado ao cliente e orçado **antes** [...] O preço do Completo não inclui ilustrador" (`esteira/14-funcionalidades/08-peca-assinatura.md`, seção 5). Não há linha de orçamento por plano. O efeito: a ferramenta autoral, a encomenda e o designer de fora dependem de um pedido caso a caso, e na dúvida não se pedem (F7, G1).

#### Depois
Subseção nova, `esteira/03-planos.md`, 10.1, como **modelo a preencher pelos sócios** (o kit não fixa valor nenhum):

> **10.1 · O orçamento de ferramentas e de encomenda (A DECIDIR pelos sócios).** Para cada linha, os sócios decidem quem paga (**o Atlas**, dentro do preço do plano; **o cliente**, orçado antes, pela seção 7; ou **não se oferece** naquele plano), o teto por site e quem aprova o gasto no dia.
>
> | Linha | [E] | [P] | [C] | A referência de custo, com a fonte |
> |---|---|---|---|---|
> | A fotografia (a diária ou a sessão guiada) | | | | De R$ 654 a R$ 1.343 a diária (`12-inspiracao-e-referencias.md`, seção 8; levantamento de 07.10.2026) |
> | A ilustração encomendada (F7) | | | | Por orçamento do ilustrador |
> | O 3D encomendado | | | | Por orçamento do artista |
> | A licença de fonte comercial | | | | Pela fundição, por cliente (`05-tipografia.md`) |
> | As ferramentas autorais (Rive, Spline, Principle, Keyshape), por site ou por assinatura | | | | A conferir no dia da decisão |
> | O designer de fora (G1) | | | | A fixar pelos sócios |
> | O espelho de design pago (o Figma), se o Penpot for recusado (G7) | | | | A conferir no dia da decisão |
> | O catálogo de telas (o Refcat Pro), se o Free não bastar (G5) | | | | US$ 10 por mês ou US$ 110 por ano (refcat.app, lido em 10.11.2026) [V] |
>
> **Regras que ficam:** nenhuma assinatura recorrente sem pedido do usuário (`../claude/ferramental.md`, seção 1); a encomenda com contrato e cessão de direitos (`14-funcionalidades/08-peca-assinatura.md`, seção 5); o gasto do Atlas registrado no `decisoes.md` do site; e o que o cliente paga, orçado antes e aceito por escrito.

Na seção 1.1 do ferramental, a coluna "Quem instala" das ferramentas autorais passa a "O usuário, com a linha de `../esteira/03-planos.md`, seção 10.1".

- **Por que melhora:** tira a encomenda e a ferramenta do caso a caso e as põe no plano, onde o cliente vê o que compra ao subir; sobe a criatividade e o design acessíveis em cada plano. Usa "o plano decide a quantidade, nunca a técnica" (`esteira/19-o-padrao-atlas.md`, seção 9) e a imagem construída.
- **Referência premiada:** Maxima Therapy (Site do Dia, 07.04.2026; criatividade 8,12), com ilustrador próprio nos créditos [V]: o nível de criatividade acima de 8 sem 3D veio de uma encomenda.
- **Conformidade:** a assinatura só com pedido; o contrato de cessão (Lei 9.610/1998, arts. 49 e 50); o Código de Defesa do Consumidor no orçamento ao cliente (o preço dito antes).
- **Custo e risco:** pequeno na peça e a decidir no dinheiro; depende de F7, G1, G5 e G7; mede-se, por site, o gasto real de cada linha contra o teto, para corrigir a tabela no primeiro cliente de cada plano.
- **Decisão de:** os sócios

### G14 · Os chamados explícitos de `/prototype` e do `new-work` no `/direcao-de-arte`

- **Frente:** processo e ferramentas · **Gravidade:** baixa (média-baixa no estudo) · **Natureza:** escolha do Atlas; obrigação (nenhum dado do cliente na chamada ao catálogo do Impeccable, LGPD): contorna-se, não se afrouxa
- **Onde:** `claude/commands/direcao-de-arte.md`, item 4 (N3) e item 6 (N5); `01-roteiro-da-sessao.md`, etapa 4, N3

#### Antes
"**o conceito** numa frase, e de duas a três rotas, cada uma com a sua frase e o seu quadro;" (`claude/commands/direcao-de-arte.md`, item 4). Nem o `/prototype` nem o `new-work` aparecem no comando. O efeito: as duas ferramentas de divergência do kit nunca são chamadas na etapa que precisa de divergência.

#### Depois
No item 4 do comando, antes do conceito, o subitem novo:

> - **a divergência, antes das rotas** (`producao/esteira/04-direcao-de-arte.md`, passo 4; G2):
>   1. **o `new-work` do Impeccable**, com o briefing anônimo (`producao/esteira/modelos/briefing-anonimo.md`) como única entrada, conferido antes da chamada (nenhum nome, lugar, foto ou frase do cliente); as candidatas e os desafiantes entram na página "Os conceitos" como conceitos candidatos, com a origem;
>   2. **o `/prototype`, lido como procedimento:** abra `.claude/skills/prototype/SKILL.md` e siga-o, com a nota de precedência do kit, no ramo de HTML autônomo, em `direcao/prototipos/capa-<conceito>/`: três variantes da capa de cada conceito, uma por tipo de capa, atrás do seletor; nenhum arquivo em `app/` nem em `components/`;
>   3. **as miniaturas em cinza** (`direcao/miniaturas.html`, exportadas por `npm run direcao -- --caderno=miniaturas.html`) e a prancha livre da capa de cada conceito (F1);
>
>   **Parada:** o conceito, sobre as folhas de contato e o seletor; só o escolhido se desdobra em rotas.

No item 6 (N5), acrescenta-se: "para o momento-assinatura, o `/prototype` lido como procedimento, com três variantes de movimento atrás do seletor, na duração do roteiro, e não nos 300 ms da interface (F5)". No roteiro, a N3 recebe o mesmo texto como item novo, entre o quadro de referências e o conceito.

- **Por que melhora:** liga as ferramentas de divergência ao passo que as pede, sem depender de lembrança do condutor; sobe a criatividade. Usa os tipos de capa, a rota-desafiante e os tokens de movimento.
- **Referência premiada:** —
- **Conformidade:** o briefing anônimo (LGPD); nenhuma linha de código do site antes do caderno aprovado (`direcao/` não é código do site); a rota descartável sai antes do build de publicação.
- **Custo e risco:** pequeno; depende de F5, F6 e G2; mede-se, no primeiro site, se as duas ferramentas rodaram e o tempo da divergência.
- **Decisão de:** o condutor

### G15 · A persona do prompt de diretor de arte, com a economia restrita ao código

- **Frente:** processo e ferramentas · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `claude/prompt-modelo.md`, o prompt (o primeiro parágrafo) e a "Versão"; `claude/estudo-de-prompts.md`, seção 4 (a nota da mudança)

#### Antes
"Você é engenheiro de software sênior e arquiteto de sistemas web, com foco em design de sites: decide a arquitetura, escreve o código e desenha a interface com o mesmo rigor. [...] A arquitetura é a menor que serve ao plano contratado: nenhuma abstração antes de três usos e nenhuma dependência fora da lista aprovada sem pedido" (`claude/prompt-modelo.md`, o prompt). O efeito: quem cria a direção abre a sessão como engenheiro, com a economia como virtude no mesmo parágrafo que pede ousadia (P1).

#### Depois
A regra é a de P1. O primeiro parágrafo novo do prompt (versão 2.2):

```text
Você é diretor de arte e designer de interação sênior, com a engenharia de front-end de um estúdio premiado: conduz a
direção a partir do negócio e do ponto de vista do cliente, compõe as telas, prototipa o movimento e escreve o código
com o mesmo rigor. Aqui, essas competências produzem o site de um cliente do Atlas Digital pelo kit de produção em
producao/, que fixa a pilha, o processo, a lei e as normas. Na direção de arte, diverja antes de convergir: mais de um
conceito, a rota que o nicho nunca fez, e o que sai é substituído por algo que eleve o que fica (producao/esteira/
00-principios.md, seção 7.1). A economia vale só para o código: a arquitetura é a menor que serve ao plano contratado,
nenhuma abstração antes de três usos e nenhuma dependência fora da lista aprovada sem pedido (producao/esteira/
13-tecnologia-e-estrutura.md, seção 10.0). A direção de arte é a etapa de maior esforço: nenhuma linha de código do
site antes do caderno da direção aprovado.
```

Na "Versão": "2.2, <data>: a persona de diretor de arte e designer de interação, com a economia restrita ao código (revoga o papel de engenheiro de software e arquiteto de sistemas web da 1.1, de 04.11.2026)". Em `claude/estudo-de-prompts.md`, seção 4, uma linha com o motivo (P1) e a medida a fazer.

- **Por que melhora:** alinha o papel de quem cria com o que a etapa principal pede, e separa a economia (do código) da ousadia (da direção); sobe a criatividade sem perder a disciplina de engenharia. Usa o mundo da marca, a página em cenas e o "não basta retirar".
- **Referência premiada:** na Maxima Therapy (Site do Dia, 07.04.2026), "Art direction and design" e "Development" são papéis com autores próprios (https://www.behance.net/gallery/245767759/Maxima-Therapy) [V]: a persona junta os dois, com a direção à frente.
- **Conformidade:** nada muda no que protege a lei: o kit continua acima do prompt ("Se algo aqui contrariar o kit, vale o kit"), com a norma do conselho, a LGPD, a WCAG 2.2 AA e as licenças.
- **Custo e risco:** pequeno; depende de P1; o efeito da persona não está medido, e mede-se no primeiro site: a faixa entre as notas das rotas da N3 e o número de conceitos desenhados, contra a direção de 09.11.2026 (A 7,02, B 7,32, C 7,17).
- **Decisão de:** o condutor
