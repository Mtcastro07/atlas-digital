---
tipo: estudo
estado: historico
atualizado: 2026-11-11
descricao: "30 itens. O condutor aplicou ao kit, em 10.11.2026, tudo o que dependia só dele; aqui fica só a parte que cabe aos sócios e a Matheus Azevedo Abreu. \"Antes\" é o kit depois da aplicação; \"Depois\" é a parte que falta decidir."
---

# As correções em espera: sócios e Matheus Azevedo Abreu (10.11.2026; acréscimo E1 a E4, à noite)

30 itens. O condutor aplicou ao kit, em 10.11.2026, tudo o que dependia só dele; aqui fica só a parte que cabe aos sócios e a Matheus Azevedo Abreu. "Antes" é o kit depois da aplicação; "Depois" é a parte que falta decidir.

## Decisão dos sócios

### L3 · A transição de página com saída: a receita e o pacote, medidos

- **Frente:** movimento e técnica · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `esteira/09-movimento.md`, seção 15.4, item 7; `esteira/13-tecnologia-e-estrutura.md`, seção 3.7, regra 4 (b); `esteira/15-desempenho.md`, seção 2.4

#### Antes
"**A medida:** a régua dos quadros, gesto `navegacao`, no celular 4× e na mesa, em duas sessões [...]. **A porta da navegação com a cortina cobrindo o commit é pendente de decisão dos sócios** (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`); até lá, vale a porta de hoje: a régua dos quadros aprova a navegação, como na entrada por CSS." (`09`, seção 15.4, item 7). A cortina que fica parada sobre o commit pode contar batidas perdidas que a pessoa não vê, e a porta de hoje pode reprová-la.

#### Depois
A leitura da porta da navegação com a cortina parada sobre o commit (`15-desempenho.md`, seção 2.4): se as batidas com a tela coberta por um quadro que não muda contam, e com que limite. É a mesma decisão do T2, item 4.

- **Por que melhora:** a cortina, a assinatura que atravessa o site, deixa de depender de uma porta escrita para a entrada por CSS.
- **Referência premiada:** Tengile Malamala, Site do Dia do Awwwards, 03.10.2026, com a cortina entre páginas [V, em `esteira/19-o-padrao-atlas.md`, seção 4.1].
- **Conformidade:** o movimento reduzido e o teclado continuam com a troca imediata; nada pisca.
- **Custo e risco:** pequeno; depende de T2, item 4; mede-se a régua dos quadros na navegação, em duas sessões, contra a entrada por CSS.
- **Decisão de:** os sócios


### T4 · A régua dos quadros é cega à GPU e ao pé da tela, e o aparelho real não tem ferramenta

- **Frente:** movimento e técnica · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `qualidade/regua/quadros.mjs` (o perfil `android`, `porta: false`); `qualidade/02-regua.md`, seção 12 (a tabela dos perfis e "O que ela não vê", item 3); `qualidade/08-desempenho.md`, seção 8; `esteira/15-desempenho.md`, seção 2.4

#### Antes
`02-regua.md`, seção 12: "| `android` (desde 10.11.2026; `--aparelho=android`) | A tela do aparelho, sem emulação, a 60 Hz fixos | A do aparelho, sem estrangulamento | Aviso, até a decisão dos sócios sobre a porta | ≥ 90% | 2 batidas | ≤ 6 batidas |" e "**A porta no aparelho real e o aparelho de referência:** pendente de decisão dos sócios [...]; até lá, o perfil `android` é aviso, e a porta continua a do `celular4` e da `mesa`." A ferramenta mede no aparelho, mas o que ela acha não barra a publicação.

#### Depois
A decisão que falta é a da L4, item 5 (abaixo): com ela, o perfil `android` passa a **porta**, com o critério de aviso de hoje (≥ 90%, 2 batidas, 6 batidas), para toda cena com shader de tela cheia, pós-processamento, `backdrop-filter`, máscara grande ou vídeo, no protocolo de risco (N5, item 2) e antes de publicar (`08-desempenho.md`, seção 8); o critério de porta de hoje (95%, 1, 3) fica como meta registrada. No código: `porta: true` no perfil `android` de `quadros.mjs`, com o `CRITERIO.aviso` como régua dele.

- **Por que melhora:** o shader, o pós-processamento e a refração deixam de passar no laboratório e travar no Android de quem visita; a medida de 10.11.2026 mostrou que o tempo de GPU do laboratório não os discrimina no Mac.
- **Referência premiada:** —
- **Conformidade:** nada muda para quem visita; a medida roda contra o build local.
- **Custo e risco:** médio; depende da L4 (o aparelho); mede-se a mesma página no `celular4` e no `android`, três vezes.
- **Decisão de:** os sócios


### L4 · A medida no aparelho real com ferramenta

- **Frente:** movimento e técnica · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `qualidade/08-desempenho.md`, seção 8 ("A régua dos quadros no Android"); `qualidade/02-regua.md`, seção 12, item 3

#### Antes
`08-desempenho.md`, seção 8: "**A classe:** aviso, com o critério do aviso (≥ 90%, 2 batidas, 6 batidas). Pendente de decisão dos sócios (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`): a porta no aparelho real para as páginas com cena de GPU e o aparelho de referência, o mesmo em todos os sites; até lá, a lista desta seção continua a porta do aparelho real, e a régua no Android, um aviso a mais." A ferramenta existe, mas não há aparelho designado nem a régua nele vale como porta.

#### Depois
1. **A porta:** no perfil `android`, **porta** para toda página com cena de GPU (o shader, o 3D, a refração, a máscara, o `backdrop-filter`, o vídeo), antes do rascunho e da publicação; **aviso** para as outras.
2. **O aparelho de referência:** um Android intermediário de 2024 ou 2025, comprado ou designado, o mesmo em todos os sites, para que as medidas se comparem, com a classe de processador e a memória escritas em `08-desempenho.md`, seção 8.

- **Por que melhora:** a técnica que pesa na GPU passa a ter prova no aparelho em que o visitante a vê, e não fica nem cortada por medo nem publicada às cegas.
- **Referência premiada:** —
- **Conformidade:** nada muda para quem visita; o `adb reverse` só na máquina do Atlas.
- **Custo e risco:** médio (a compra ou a designação do aparelho); o suporte do Playwright ao Android é experimental, e o primeiro uso se confere no protocolo de risco.
- **Decisão de:** os sócios

### T2 · A transição entre páginas não tem caminho para a saída nem para a assinatura

- **Frente:** movimento e técnica · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `esteira/15-desempenho.md`, seção 2.4 (a linha "A navegação com a cortina"); `esteira/13-tecnologia-e-estrutura.md`, seção 3.7, regra 4b (a linha de espera)

#### Antes
"**A navegação com a cortina** (a troca com a assinatura, `13-tecnologia-e-estrutura.md`, seção 3.7, regra 4b; desde 10.11.2026): **pendente de decisão dos sócios** (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`), a leitura da porta quando a cortina parada cobre o commit. Até lá, ela se mede pelo critério desta tabela, sem regra especial." (`15`, seção 2.4). A troca com a assinatura já tem regra e pacote; sem a leitura da porta, a página densa pode reprovar pelo commit do roteador, que a cortina esconde, e não pelo efeito.

#### Depois
**A porta da navegação com a cortina** (`15`, seção 2.4, no lugar da linha de espera):
- **Opção 1, recomendada:** a navegação com a cortina se mede como está, sem regra especial, depois da prova da L3. Com a cortina parada sobre a tela durante o commit, as batidas desse intervalo não têm nada a mudar na tela e, pela conta da régua, são ociosas, e não perdidas [I: a confirmar no rastro, porque o commit troca o DOM por baixo da camada].
- **Opção 2, se a 1 não se confirmar:** na navegação, aceitar até **4 batidas** só no intervalo do commit, com o p95 mantido em 1 batida e o em dia em 95%, por decisão escrita, como a `15`, seção 5.18, já admite para o limiar ("O limiar se aceita por decisão escrita, nunca em silêncio").

- **Por que melhora:** dá à troca com a assinatura uma porta que mede o que a pessoa vê, e não o commit escondido pela cortina; sem a decisão, o site que a usa pode reprovar pelo instrumento. Sobe o design e a criatividade (a assinatura que atravessa a página, `19`, seção 4.2, regra 5), com a usabilidade protegida pelo "nunca fazer esperar" já aplicado.
- **Referência premiada:** Tengile Malamala, Site do Dia em 03.10.2026: o oliva é a cortina entre páginas [V no estudo citado: `esteira/19-o-padrao-atlas.md`, seção 4.1; o endereço, NV].
- **Conformidade:** nada muda no movimento reduzido nem no teclado (a troca imediata, já aplicada); a porta continua reprovando o quadro que a pessoa vê perdido.
- **Custo e risco:** pequeno no texto; depende da L3 (a receita medida, do lote 1); mede-se a régua dos quadros, navegação, no celular 4× e na mesa, em duas sessões, contra a entrada por CSS, e o rastro do commit sob a cortina.
- **Decisão de:** os sócios


### T7 · A galeria: só o deslizar nativo, sem arraste próprio nem laço, e só no Profissional e no Completo

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `esteira/14-funcionalidades/03-galeria.md` (o título, "[P][C]"); `esteira/09-movimento.md`, seção 4; `esteira/03-planos.md`, seções 3.6 e 4.6; `esteira/19-o-padrao-atlas.md`, seção 9

#### Antes
"# A galeria [P][C]" (`03-galeria.md`, título, sem mudança); "| A galeria de deslizar | — | ✓ | ✓ |" (`09`, seção 4); "**a galeria de deslizar.**" (`03-planos.md`, seção 4.6). Desde 10.11.2026, o arraste próprio e o laço anunciado já entram onde a galeria existe (`03-galeria.md`, seções 5.1 e 9); o Essencial continua sem a galeria, que é a técnica de composição que o celular mais pede.

#### Depois
**O plano.** O título passa a "A galeria [todos]", e a `09`, seção 4, a `03-planos.md`, seções 3.6 e 4.6, e a `19`, seção 9, tiram a linha "A galeria de deslizar": o plano conta as páginas e as cenas, e a galeria é técnica de composição (`07-composicao.md`, seção 8).

- **Por que melhora:** a galeria arrastável é um dos momentos de mão mais lembrados nos premiados e o equivalente do celular à grade de peças da mesa (`09`, seção 11); no Essencial, ela deixa de faltar onde o conteúdo a pede. Sobe a usabilidade e o design; o plano continua visível pela quantidade (páginas, cenas, funcionalidades).
- **Referência premiada:** —
- **Conformidade:** nenhum avanço automático (a NN/g e o WCAG 2.2.2); as setas e o teclado (`03-galeria.md`, seções 5 e 6) obrigatórios (WCAG 2.1.1 e 2.5.7); o rosto real nunca se deforma (`09`, seção 15.8).
- **Custo e risco:** pequeno no kit; muda o que o Essencial entrega, e por isso a linha da ata v3.0, IV.2.1, que põe a galeria no Profissional; mede-se a ausência da linha nas quatro tabelas.
- **Decisão de:** os sócios


### T11 · A técnica por plano, ainda escrita em vários lugares contra a regra de 08.11.2026

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `esteira/09-movimento.md`, seção 4 (o quadro "DEPENDE DOS SÓCIOS"); `esteira/03-planos.md`, seção 2 (a linha "Movimento" da ata)

#### Antes
"> **DEPENDE DOS SÓCIOS.** A ata v3.0, IV.2.1, "O que cada plano entrega", linha "Movimento", diz: "Revelação e transições" (Essencial); "Galeria, vidro e navegação viva" (Profissional); "Camada completa" (Completo) (RATIFICADO em 08.10.2026). [...] **Até a revisão da ata pelos três sócios, vale o texto da ata nos contratos em curso.**" (`09`, seção 4, sem mudança neste lote). A passada de 10.11.2026 tirou a técnica por plano da esteira e do catálogo; nos contratos em curso, a letra da ata ainda a põe.

#### Depois
A linha "Movimento" da ata v3.0, IV.2.1, segue o caminho do T3 (o texto proposto, item 2: "O toque Atlas e qualquer técnica de movimento da lista aprovada, em todo plano. O plano define a quantidade [...]"), e o quadro da `09`, seção 4, vira a remissão de uma linha à `13`, seção 9.1.

- **Por que melhora:** o Essencial e o Profissional recebem, também no contrato, o toque Atlas de todo plano (`19`, seção 9), e a esteira e a ata dizem o mesmo.
- **Referência premiada:** —
- **Conformidade:** nada muda na pausa, no movimento reduzido, na reserva sem script nem na norma do conselho, que valem em todo plano.
- **Custo e risco:** pequeno; depende do T3; mede-se o quadro "DEPENDE DOS SÓCIOS" fora da `09`, seção 4.
- **Decisão de:** os sócios


### LD8 · A direção de luz e de ângulo da sessão dirigida

- **Frente:** direção e visual · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `esteira/08-imagem-e-fotografia.md`, seção 7 (o custo); `esteira/03-planos.md`, as seções da fotografia do Profissional e do Completo e a seção 7

#### Antes
"**Custo de referência:** de **R$ 654** (até 5 h, fotojornalismo, Rio) a **R$ 1.343** (institucional, São Paulo) por diária, como piso [...]. Fotografia profissional não está no preço de nenhum plano: é item a orçar (`03-planos.md`)." (`08`, seção 7). A folha de luz (`modelos/folha-de-luz.md`) já pede, na sessão dirigida, a luz construída, o contraluz e a zenital, com o esquema de luz. O efeito: a sessão que a folha descreve pede equipamento (a fonte dura, o rebatedor, o papel de fundo) e tempo que nenhum orçamento prevê.

#### Depois
**O orçamento da sessão dirigida,** a fixar pelos sócios: o que a sessão guiada do Profissional e a ampliada do Completo incluem (as horas, o equipamento de luz, o papel de fundo, quem conduz) e o valor de referência da sessão com luz construída, quando a folha de luz a pede, com a linha em `03-planos.md`, seção 7 ("Sessão dirigida com luz construída além da incluída no plano | Orçar antes de fazer"). Os valores não se inventam: saem da cotação dos sócios, com a fonte.

- **Por que melhora:** a sessão que a tela-chave desenha cabe no preço vendido, e o cliente sabe o custo antes da direção.
- **Referência premiada:** Superpower, Site do Dia em 07.05.2026, "Retrato com luz construída (um disco de luz atrás do perfil)" [V, no estudo, `04-percepcao-e-lacunas.md`, B1].
- **Conformidade:** a autorização de cada pessoa; a norma do nicho no enquadramento; a licença do fotógrafo (`08`, seção 7, item 6).
- **Custo e risco:** comercial; o modelo já está no kit; mede-se o número de sessões dirigidas orçadas antes da direção.
- **Decisão de:** os sócios


### D14 · O modelo do `CLAUDE.md` do projeto manda o contrário do kit

- **Frente:** direção e visual · **Gravidade:** média · **Natureza:** escolha do Atlas (a ata v3.0, V.1, contratual, dos três sócios)
- **Onde:** `esteira/modelos/claude-do-projeto.md`, "Diretrizes de Design Premium (Anti-UI-Slop)"

#### Antes
"Texto do usuário, copiado do `CLAUDE.md` do repositório do Atlas (03.10.2026; ata v3.0, V.1, ratificado em 08.10.2026 [...]). Sempre que criar ou editar interfaces neste projeto, siga estas regras: 1. **Apenas uma fonte Sans-Serif Limpa:** Use escalas tipográficas rigorosas (Inter, SF Pro ou Geist). [...] 3. **Contraste Moderno:** Utilize fundos limpos (slate-900 para dark mode, slate-50 para light mode) [...]". A correção só vem depois, em "Como se aplicam num site de cliente" (não mudou nesta aplicação). O efeito: o primeiro texto que o agente lê recomenda as fontes que o kit marca como IA (T4) e a paleta que o kit veda ("Nunca o slate").

#### Depois
**A seção reescrita, com a regra vigente à frente e o texto da ata como registro:**

"## Diretrizes de Design Premium (Anti-UI-Slop)

**Como valem neste site** (a regra vigente; o texto original vem abaixo, como registro):
1. **A letra:** as famílias da direção (duas por padrão; a terceira, com papel e motivo), na escala fixa do caráter (`producao/esteira/05-tipografia.md`, seções 2.2 e 6.0). Nenhuma fonte por omissão (`producao/esteira/11-anti-ia.md`, T4).
2. **O espaço:** em tokens, em múltiplos de 4 px, com os espaços fluidos da direção no `@theme` (`producao/esteira/07-composicao.md`, seção 3).
3. **A cor e a superfície:** a paleta, os degradês com direção, as texturas e as sombras tingidas do `identidade.md`. Nunca o slate.
4. **Os estados:** hover, foco visível, desabilitado e esqueleto em todo controle (`producao/esteira/16-acessibilidade.md`).

> **DEPENDE DOS SÓCIOS.** (o quadro de hoje, sobre a regra 2, sem mudança.)

> **O registro: o texto do usuário de 03.10.2026** (ata v3.0, V.1; ratificado em 08.10.2026), que vale como escrito no site do Atlas: [as quatro regras, como estão hoje]."

**Para a revisão da ata pelos três sócios,** a redação proposta para a V.1: regras 1 e 3 "pela identidade da marca do cliente, com a fonte e a cor escolhidas na direção de arte"; regra 2 "pela escala de tokens da direção, em múltiplos de 4 px", com o estudo de percepção como razão (o espaço como sinal de valor: Sevilla e Townsend, 2016, `estudos/2026-11-10-percepcao-premium/04-percepcao-e-lacunas.md`, A6).

- **Por que melhora:** o agente lê primeiro a regra que vale; cai o risco de o site nascer na Inter e no slate.
- **Referência premiada:** —
- **Conformidade:** o texto da ata continua valendo nos contratos em curso, como o quadro "DEPENDE DOS SÓCIOS" diz; nada se apaga, só muda de lugar.
- **Custo e risco:** pequeno; nenhuma dependência; mede-se a busca por "Inter, SF Pro ou Geist" e "slate" fora do registro, no modelo e nos `CLAUDE.md` gerados.
- **Decisão de:** os sócios


### LD6 · O orçamento da letra de exibição por plano

- **Frente:** direção e visual · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `esteira/05-tipografia.md`, seção 3 (um item 2a); `esteira/03-planos.md`, seções 3.5, 4.5, 5.5 e 7; `esteira/02-briefing.md` (uma pergunta); `esteira/modelos/identidade.md`, "Tipos" (a coluna da licença e do custo); `01-roteiro-da-sessao.md`, etapa 4 (N3, item 3; o fecho)

#### Antes
"**Fontes comerciais.** Antes de comprar, leia na licença de web: - o número de domínios; - o limite de visitas por mês, se houver; - se o arquivo pode ser recortado; - se pode ficar num repositório privado. Guarde a nota fiscal ou o recibo e a licença em `app/fontes/LICENCAS.md`." (`05-tipografia.md`, seção 3, item 2; não mudou nesta aplicação). O efeito: a compra é permitida e nunca orçada, e o agente fica com as livres, muitas delas no catálogo anti-IA (T4, T5).

#### Depois
**O item 2a de `05`, seção 3, "O orçamento da letra",** com os valores a fixar pelos sócios:

| Plano | A letra de exibição incluída | O que se orça à parte |
|---|---|---|
| [E] | A livre (OFL), pela curadoria de fundições abertas com a licença conferida por fonte (Velvetyne; as da ITF pela Fontshare, baixadas em nome do cliente) | A compra de um estilo comercial |
| [P] | Um estilo de exibição comercial, até o valor de referência a fixar pelos sócios | A família inteira; o segundo estilo |
| [C] | A família de exibição comercial | A letra própria: o letreiro desenhado a partir do logotipo, por encomenda a um tipógrafo |

**O processo:** a pergunta no briefing (o cliente aceita a compra da letra em nome dele, se a direção a pedir?); na N3, item 3, a família, a licença, o custo e quem compra, na coluna nova da tabela "Tipos" do `identidade.md`; depois da aprovação do caderno, a compra em nome do cliente, com a nota e a licença em `app/fontes/LICENCAS.md`; em `03-planos.md`, seção 7, a linha "Letra comercial além da incluída no plano | Orçar antes de fazer | A licença é por domínio e por estilo; o custo é do cliente".

- **Por que melhora:** a letra deixa de ser escolhida pelo que é grátis, e o cliente sabe o custo antes.
- **Referência premiada:** os premiados lidos em `12-inspiracao-e-referencias.md`, seção 4, com "uma ou duas famílias, quase sempre comerciais ou próprias" [V, no kit].
- **Conformidade:** a licença de web conferida e guardada; a fonte servida do próprio domínio (a Adobe Fonts continua fora); o recorte só onde a licença deixa.
- **Custo e risco:** pequeno no kit; o custo é comercial; mede-se quantos sites usam a letra livre do catálogo anti-IA, antes e depois.
- **Decisão de:** os sócios

### P9 · O tempo de design comprimido onde o teto se decide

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


### F2 · O Figma ficou como espelho no plano Starter, e as ferramentas de movimento e de shader dele nunca passaram pela triagem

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


### G5 · O estudo de referência em movimento e o catálogo de telas na lista do ferramental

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


### G13 · O orçamento de ferramentas e de encomenda por plano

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

## Decisão dos sócios e de Matheus Azevedo Abreu

### L10 · A receita do som

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** escolha do Atlas; a privacidade (LGPD) na escolha gravada
- **Onde:** `esteira/09-movimento.md`, seção 15.9, item 10; `base/components/ilhas/chave-do-som.tsx`; `esteira/13-tecnologia-e-estrutura.md`, seção 3.8, regra 1

#### Antes
"**A escolha lembrada** entre as visitas: pendente de decisão dos sócios e de Matheus Azevedo Abreu (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`, a regra T9). Até lá, a escolha vale só para a visita: nada se grava no aparelho (`13-tecnologia-e-estrutura.md`, seção 3.8, regra 1)." (`09`, seção 15.9, item 10). Quem liga o som liga de novo a cada visita.

#### Depois
Se a escolha "Ligar o som" pode ser lembrada entre as visitas, gravada no aparelho pela própria pessoa (a regra T9), com que base legal e que aviso no texto de privacidade. Se sim, a chave grava e lê a escolha pela regra que o T9 fixar.

- **Por que melhora:** quem quis o som não precisa pedi-lo a cada visita.
- **Referência premiada:** —
- **Conformidade:** a LGPD e o aviso de privacidade; nada de som automático na primeira visita (WCAG 1.4.2).
- **Custo e risco:** pequeno; depende de T9; mede-se a régua, bloco 5 (o que se grava no aparelho).
- **Decisão de:** os sócios e Matheus Azevedo Abreu (jurídico)

### T3 · A ata em vigor nos contratos veda a inércia em todo plano e põe a técnica por plano

- **Frente:** movimento e técnica · **Gravidade:** alta · **Natureza:** escolha do Atlas (decisão societária e cláusula de contrato)
- **Onde:** `esteira/13-tecnologia-e-estrutura.md`, seção 9.1 (o quadro "DEPENDE DOS SÓCIOS"); `esteira/09-movimento.md`, seções 4, 5 (item 8) e 15.3; `esteira/03-planos.md`, seção 2; `esteira/19-o-padrao-atlas.md`, seções 4.2 e 9; um modelo novo em `esteira/modelos/aditivo-de-tecnica.md`

#### Antes
`13`, seção 9.1, sem mudança neste lote: "**DEPENDE DOS SÓCIOS.** A ata v3.0, V: "Rolagem com inércia | Descartada em definitivo" (DECIDIDO). A ata v3.0, IV.2.1, linha "Movimento": "Revelação e transições" | "Galeria, vidro e navegação viva" | "Camada completa" (RATIFICADO em 08.10.2026). Vão à próxima reunião dos três sócios [...] **Até a revisão da ata pelos três sócios, vale o texto da ata nos contratos em curso.**" O mesmo quadro está em cinco documentos, sem data; nos contratos em curso, a direção não sabe se pode desenhar a inércia, e no Essencial a letra da ata tira o 3D e a cena presa que a esteira libera.

#### Depois
**1. A pauta, com data.** Na `13`, seção 9.1, o quadro passa a dizer: "Vai à reunião dos três sócios de <data, no máximo 30 dias depois da aprovação desta correção>, com o texto abaixo. Até lá, vale a tabela 'O que vale em cada contrato'." O quadro das outras quatro seções (`09`, seções 4, 5 e 15.3; `03-planos.md`, seção 2; `19`, seções 4.2 e 9) vira uma remissão de uma linha a ela.

**2. O texto proposto para a ata** (a substituir as duas linhas):
> - **V, a tecnologia:** "Rolagem com inércia | Opção da direção de arte, nas condições da esteira (`09-movimento.md`, seção 15.3), sempre desligada com movimento reduzido e sujeita ao teste do teclado, da âncora e da busca na página."
> - **IV.2.1, a linha "Movimento":** "O toque Atlas e qualquer técnica de movimento da lista aprovada, em todo plano. O plano define a quantidade: até duas cenas com movimento sob medida na página inicial (Essencial), até quatro (Profissional), sem limite e com a peça-assinatura sob medida (Completo)."

**3. A tabela "O que vale em cada contrato"** (na `13`, seção 9.1):
> | O contrato | A inércia | A técnica por plano |
> |---|---|---|
> | Assinado antes da revisão da ata | Fora, salvo aditivo | A letra da IV.2.1: no Essencial, "revelação e transições"; no Profissional, "galeria, vidro e navegação viva"; no Completo, "camada completa", que já alcança o 3D, a rolagem ligada e a cena presa |
> | Com o aditivo de técnica assinado | Como na esteira | Como na esteira (`09`, seção 4) |
> | Assinado depois da revisão | O texto novo da ata | O texto novo da ata |

**4. O modelo `esteira/modelos/aditivo-de-tecnica.md`:** uma página, redigida por Matheus Azevedo Abreu, em que o cliente aceita a técnica que a direção desenhou (a inércia; no Essencial e no Profissional, o 3D, a rolagem ligada ou a cena presa), sem mudança de preço nem de prazo, com a declaração de que a versão reduzida e a pausa ficam. Entra na N3, quando a rota escolhida usa a técnica, e é condição para a N5.

- **Por que melhora:** tira a ambiguidade que faz o agente cortar o gesto ousado na dúvida (`19`, seção 2, item 3) e dá prazo à pendência que alcança todo contrato vigente. A inércia é a técnica de 14 dos 18 Sites do Dia lidos (`09`, seção 0). Sobe o design e a criatividade.
- **Referência premiada:** — (a contagem dos Sites do Dia com o Lenis está no kit, `09`, seção 0).
- **Conformidade:** a condição de acessibilidade da inércia (`respectReducedMotion: true`, o teste do teclado e da barra, `09`, seção 15.3) fica em qualquer texto; o aditivo não toca a LGPD nem a norma do conselho. A ata e o contrato só se leem até a decisão (`esteira/00-principios.md`, princípio 13).
- **Custo e risco:** pequeno no kit, e uma reunião; o aditivo depende do jurídico; mede-se depois a ausência do quadro "DEPENDE DOS SÓCIOS" em quatro dos cinco lugares e o número de contratos com aditivo.
- **Decisão de:** os sócios (a ata); Matheus Azevedo Abreu (o aditivo)


### T9 · Nada gravado no aparelho, nem a preferência que a própria pessoa escolheu

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas (a leitura da LGPD e do guia da ANPD, a confirmar com o jurídico)
- **Onde:** `esteira/13-tecnologia-e-estrutura.md`, seção 3.8, regra 1; `esteira/17-conformidade-e-normas.md`, seção 6; `esteira/14-funcionalidades/01-base-de-todo-site.md`, seção 15; `esteira/09-movimento.md`, seção 15.3, item 7; `qualidade/05-ponta-a-ponta.md`; `esteira/modelos/aviso-de-privacidade.md`

#### Antes
"1. **Regra:** nada gravado no aparelho: nenhum cookie, `localStorage`, `sessionStorage` nem IndexedDB no site público." (`13`, seção 3.8, sem mudança neste lote); "A escolha vale só para a visita: nada se grava no aparelho (princípio 3)." (`09`, seção 15.3, item 7). A pessoa que pediu menos movimento ou o som desligado pelo controle do site pede de novo a cada visita, e o site não lembra o tema que ela escolheu.

#### Depois
**Na `13`, seção 3.8, regra 1, uma segunda exceção, e o mesmo texto na `17`, seção 6:**
> - **A preferência pedida pela pessoa** (desde <data>): a escolha do movimento, do som e do tema pode ser lembrada **só quando a pessoa pede**, por um controle próprio, "Lembrar neste aparelho", separado do controle que muda a preferência e desmarcado por padrão. As condições:
>   1. só `localStorage` (nunca cookie, que iria ao servidor a cada pedido);
>   2. as chaves de uma lista fechada, com o prefixo `atlas-pref:`: `atlas-pref:movimento` (`reduzido`), `atlas-pref:som` (`ligado`), `atlas-pref:tema` (`claro`, `escuro`); nenhum identificador, data, contador nem valor livre;
>   3. nada sai do aparelho: o script lê a chave no `<head>`, antes da pintura, e põe a classe na `<html>`, como o `.ja-aberto` (`09`, seção 5, item 6);
>   4. "Esquecer neste aparelho" no mesmo lugar, que apaga as chaves;
>   5. declarada no aviso de privacidade, com o que se guarda, onde e como apagar.
> - **O "zero cookie" continua verdadeiro;** o argumento de venda passa a "nenhum cookie, nenhum rastreador, e nada guardado no seu aparelho sem o seu pedido".

**Na verificação:** a régua (bloco 5) continua lendo zero depois da carga e da rolagem, sem clique. O teste de ponta a ponta ganha um caso: depois do fluxo sem "Lembrar", zero chaves; depois de "Lembrar", só as chaves da lista. A `01-base-de-todo-site.md`, seção 15, e a `09`, seção 15.3, item 7, trocam "A escolha não é gravada" por "A escolha vale para a visita, salvo o 'Lembrar neste aparelho' (`13`, seção 3.8)".

Alternativa: manter o zero e acrescentar ao controle do site uma linha que ensina a ligar a preferência do sistema ("Para valer sempre, ligue 'Reduzir movimento' no seu aparelho"), que o `prefers-reduced-motion` já respeita em toda visita, sem guardar nada.

- **Por que melhora:** a preferência de acessibilidade pedida uma vez vale nas visitas seguintes, sem cookie e sem banner. Sobe a usabilidade.
- **Referência premiada:** —
- **Conformidade:** a chave sem identificador, que não sai do aparelho, não parece dado pessoal (LGPD, art. 5º, I) [I]; o guia da ANPD sobre cookies trata os de funcionalidade como "não necessários", com o consentimento como base mais adequada, pela leitura dos comentaristas [NV: o texto do guia não foi aberto]. Por isso a gravação só depois do clique em "Lembrar", desmarcado por padrão, e o "Esquecer" ao lado. O cookie de sessão do painel continua a única outra exceção (`17`, seção 5.5).
- **Custo e risco:** pequeno; mede-se a régua (bloco 5) sem mudança e o caso novo de ponta a ponta; o risco é jurídico e de mensagem comercial.
- **Decisão de:** Matheus Azevedo Abreu (jurídico, a leitura da LGPD e do guia da ANPD); os sócios (a mudança do argumento "zero cookie, nada no aparelho")


### P1 · Quem cria e quem julga são agentes do mesmo tipo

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


### P10 · O material de design chega por segunda mão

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


### P12 · A aprovação da direção tem um só olhar, que não é o de um designer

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


### G1 · Um designer humano de fora, como quarto jurado e crítico de estúdio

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

### G7 · Um espaço de desenho livre testado, com a anotação do condutor sobre a tela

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


### G9 · A ousadia aceita e os artefatos no briefing, e a conversa de imersão no [C]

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


### F7 · As ferramentas autorais pedem compra, e o fluxo de ilustração e de 3D encomendados não existe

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


## Decisão de Matheus Azevedo Abreu (jurídico)

### T17 · O rosto da foto do cliente não recebe efeito

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** obrigação (imagem: Código Civil, art. 20; a norma do conselho na saúde): contorna-se, não se afrouxa
- **Onde:** `esteira/09-movimento.md`, seção 15.8, item 5; `esteira/08-imagem-e-fotografia.md`, seção 5 (o termo de autorização de imagem)

#### Antes
"5. **O termo de autorização de imagem:** pendente de decisão de Matheus Azevedo Abreu (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`), o texto que cita o uso em movimento. Até lá, vale o termo de hoje (`08-imagem-e-fotografia.md`, seção 5: quais imagens, em quais canais, por quanto tempo e como revogar), e o uso em movimento se limita aos itens 1 a 3, que mostram a foto original." (`09`, seção 15.8). Sem o texto, o efeito fora da máscara da pessoa (item 4) fica sem a autorização que o cite.

#### Depois
**O termo de autorização de imagem cita o uso em movimento** (a revelação, a troca, o deslocamento), sem efeito sobre a pessoa: um parágrafo novo no modelo do termo (`08-imagem-e-fotografia.md`, seção 5, a lista do que o termo diz), redigido pelo jurídico, e o item 5 da `09`, seção 15.8, passa a remeter a ele.

- **Por que melhora:** o retrato, a prova mais forte do serviço, ganha o seu momento em movimento com a autorização que o descreve; a pessoa sabe o que vai acontecer com a foto dela.
- **Referência premiada:** —
- **Conformidade:** o Código Civil, art. 20, e a autorização escrita (`17`, seção 3.6); o rosto e a pessoa inteira sem efeito, em repouso e em movimento.
- **Custo e risco:** pequeno; um parágrafo no termo; mede-se o termo assinado com o parágrafo nos sites com passagem sobre retrato.
- **Decisão de:** Matheus Azevedo Abreu (jurídico)


### T18 · Fora pela licença: o runtime do Spline, o Unicorn Studio, os shaders do Shadertoy, a LYGIA e o Book of Shaders

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** obrigação (licença; Lei 9.610/1998): contorna-se, não se afrouxa
- **Onde:** `componentes/README.md`, seção 4, item 1.1 (a linha de espera); `esteira/13-tecnologia-e-estrutura.md`, seção 9.4 (a linha do Spline); `esteira/15-desempenho.md`, seção 5.12 (a linha da cena do Spline)

#### Antes
"**Pendente de decisão de Matheus Azevedo Abreu** (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`): o shader escrito pelo Atlas a partir da matemática de um artigo ou de um livro (o ruído de valor, o de Perlin, a distância com sinal), sem abrir o código vetado, e o uso do `.glb` exportado do Spline como modelo. Até lá, vale o que já vale [...]" (`componentes/README.md`, seção 4, item 1.1). Os trechos de `glsl/` cobrem o ruído e o grão; o resto do repertório de shader e a modelagem no Spline esperam a leitura jurídica.

#### Depois
No item 1.1 de `componentes/README.md`, a linha de espera vira duas regras:
> - **O shader escrito pelo Atlas a partir da matemática:** a fórmula de um artigo ou de um livro (o ruído de valor, o de Perlin, a distância com sinal) se implementa do zero, sem abrir o código vetado durante a escrita; o arquivo leva "Escrito pelo Atlas, <data>, a partir de <referência da técnica>". O texto e o código do Book of Shaders e da LYGIA não se copiam nem se parafraseiam linha a linha.
> - **O Spline como modelador:** se o plano em uso exportar `.glb` e os termos permitirem o uso do arquivo exportado, o `.glb` entra como modelo, conferido no dia; o runtime dele nunca vai ao site.

Na linha do Spline de `13`, seção 9.4, a coluna "Situação" passa a: "O `.glb` exportado, quando o plano e os termos o permitem, entra como modelo, conferido no dia". Na tabela de `15`, seção 5.12, a linha da cena do Spline volta a dizer "O `.glb` do Blender (ou o exportado, se a licença deixar)".

- **Por que melhora:** o fundo vivo e a cena 3D deixam de depender da sorte da licença, e o shader próprio é também mais único (`npm run unicidade`). Sobe a criatividade.
- **Referência premiada:** —
- **Conformidade:** a Lei 9.610/1998 e cada licença, relida no dia; a fórmula não é obra protegida, mas a expressão dela num código é: por isso a escrita sem abrir o código vetado e o registro da referência; os termos do Spline lidos no dia da exportação.
- **Custo e risco:** pequeno; mede-se o registro no `decisoes.md` de cada shader escrito e de cada `.glb` exportado.
- **Decisão de:** Matheus Azevedo Abreu (jurídico)


### T19 · Nenhum pedido a outro domínio

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** obrigação (privacidade: a regra do usuário e a LGPD): contorna-se, não se afrouxa
- **Onde:** `esteira/15-desempenho.md`, seção 5.12 (a linha da fonte por assinatura)

#### Antes
"| A fonte por assinatura (Adobe Fonts e afins, que servem só dos próprios servidores [NV]) | A fonte comprada com a licença de fonte para web **com auto-hospedagem** [...] **Pendente de decisão de Matheus Azevedo Abreu** (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`): a leitura de cada licença de fonte para auto-hospedagem, caso a caso. Até lá, vale a regra de hoje: só a fonte cuja licença, lida no arquivo, permite hospedar no site (`05-tipografia.md`, seção 3) |" (`15`, seção 5.12). A fonte comprada fica parada até alguém dizer se a licença dela permite a auto-hospedagem.

#### Depois
**A leitura da licença de fonte comprada, caso a caso,** por Matheus Azevedo Abreu: a licença de fonte para web da fundição se lê antes da compra, com três perguntas (permite hospedar no domínio do cliente; permite o recorte do subconjunto; quem é o licenciado, o Atlas ou o cliente, e o que acontece na entrega do repositório), e a resposta vai ao `decisoes.md` do site, com a licença guardada ao lado do arquivo. A linha de espera da `15`, seção 5.12, passa a remeter a esse procedimento.

- **Por que melhora:** a direção pode escolher a fonte comprada sem esperar, com o risco lido antes da compra.
- **Referência premiada:** —
- **Conformidade:** a licença de cada fonte, guardada; nenhum pedido a outro domínio (a régua, bloco 5); a LGPD (nenhum IP enviado para fora).
- **Custo e risco:** pequeno; uma leitura por fonte; mede-se o registro no `decisoes.md` de cada fonte comprada.
- **Decisão de:** Matheus Azevedo Abreu (jurídico)

### D4 · A foto do cliente sem recorte de contorno nem montagem

- **Frente:** direção e visual · **Gravidade:** alta · **Natureza:** obrigação (o direito de imagem, Código Civil, art. 20; a LGPD): contorna-se, não se afrouxa
- **Onde:** `esteira/modelos/autorizacao-de-imagem.md`, seção 1 ("O que se autoriza"); `esteira/08-imagem-e-fotografia.md`, seção 5.1 (a linha "Pendente")

#### Antes
"O recorte do objeto e do lugar sem pessoa entra já. O de pessoa só com a autorização de imagem que o cite por escrito. Pendente de decisão de Matheus Azevedo Abreu (`estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`): a cláusula do recorte no modelo do termo (`modelos/autorizacao-de-imagem.md`); até lá, vale o termo de hoje, e o recorte de pessoa pede a menção escrita, caso a caso, no termo assinado." (`08`, seção 5.1). O modelo do termo não cita o recorte nem a composição. O efeito: a regra e a ferramenta existem, mas cada recorte de pessoa depende de uma menção escrita à mão, sem redação aprovada.

#### Depois
**`esteira/modelos/autorizacao-de-imagem.md`, seção 1, um item novo,** com a redação a confirmar por Matheus Azevedo Abreu: "autorizo o recorte do contorno da minha imagem e a sua composição sobre os fundos e com os textos do site, sem alteração dos meus traços, do tom da minha pele ou do meu corpo". Aprovada a cláusula, a linha "Pendente" de `08`, seção 5.1, sai, e o recorte de pessoa passa a depender só do termo assinado com ela.

- **Por que melhora:** o retrato silhuetado com o título por trás e a capa de objeto recortado voltam ao cardápio sem redação improvisada caso a caso. Sobem o design e a criatividade.
- **Referência premiada:** a Praxis Leandra Isler, Site do Dia, 7,39, com a urtiga recortada atravessando as letras [V, no estudo, `04-percepcao-e-lacunas.md`, B0.1] (o recorte ali é de objeto).
- **Conformidade:** o Código Civil, art. 20 (a finalidade e a forma de uso nomeadas); a LGPD, art. 8º, § 4º (a autorização para finalidade determinada); a verdade sobre o cliente (sem montagem).
- **Custo e risco:** pequeno; a ferramenta já está no kit (LD4); mede-se o número de recortes de pessoa com o termo que os cita.
- **Decisão de:** Matheus Azevedo Abreu (jurídico)


### LD4 · O recorte de contorno da foto do cliente

- **Frente:** direção e visual · **Gravidade:** alta · **Natureza:** obrigação (o direito de imagem, Código Civil, art. 20; a LGPD; a vedação de alterar o rosto): contorna-se, não se afrouxa
- **Onde:** `esteira/modelos/autorizacao-de-imagem.md`, seção 1; `esteira/02-briefing.md`, a lista de conferência

#### Antes
A ferramenta `base/ferramentas/recortar-contorno.mjs` faz a máscara na máquina, prova a diferença zero e grava o recorte 1:1; a regra (`08`, seção 5.1) diz: "O de pessoa só com a autorização de imagem que o cite por escrito. Pendente de decisão de Matheus Azevedo Abreu [...]". O modelo do termo e a lista de conferência do briefing ("as autorizações de imagem assinadas (modelo em `modelos/autorizacao-de-imagem.md`; com animal, a do tutor)") não citam o recorte. O efeito: a ferramenta funciona, e o termo que a cobre não existe.

#### Depois
1. **A linha do termo** (`modelos/autorizacao-de-imagem.md`, seção 1), na redação proposta pela LD4, a decidir por Matheus Azevedo Abreu: "**O tratamento:** a foto pode ser recortada no contorno e composta sobre as cores e o fundo do site, sem alteração do rosto, do corpo nem da cor da pele; ela não será colocada em outro lugar nem junto de outra pessoa." (Junta-se, ou substitui, a cláusula da D4: uma das duas.)
2. **A lista de conferência do briefing** (`02-briefing.md`): "as autorizações de imagem assinadas, com a linha do tratamento quando a direção prevê o recorte de contorno".

Até a decisão, vale o que o kit já diz: o recorte de pessoa só com a autorização que o cite por escrito; o do objeto e o do lugar sem pessoa, já.

- **Por que melhora:** fecha o tipo de capa "tipográfica com objeto ou retrato recortado" com o material que o cliente tem, com a prova pixel a pixel já pronta e o termo que a cobre.
- **Referência premiada:** a Praxis Leandra Isler, Site do Dia (7,39) [V, no estudo citado].
- **Conformidade:** o direito de imagem (a autorização que cita o recorte e a composição); a LGPD (o original fora do git e fora da nuvem); nada inventado (nenhum lugar falso).
- **Custo e risco:** pequeno; depende da D4 (a mesma cláusula); mede-se o termo assinado com a linha em cada recorte de pessoa.
- **Decisão de:** Matheus Azevedo Abreu (jurídico)


### F3 · A imagem gerada por IA fica vedada também na exploração interna, por ambiguidade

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


### G6 · A imagem de estudo com regra própria: a marca, o registro e a trava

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


## Acréscimo de 10.11.2026, à noite: as etapas completas

Do pedido do condutor "deixe completas as etapas, e adicione a parte de aprendizado para o kit". A parte dele já está aplicada (`../../../esteira/99-rastreabilidade.md`, seção 21). As quatro partes abaixo ficam em espera, pela mesma regra deste arquivo.

### E1 · O pedido do titular no guia do dono

- **Onde:** `esteira/modelos/guia-do-dono.md`, seção 5.
- **Como está:** a frase provisória "Se alguém pedir para ver ou apagar os próprios dados, fale com o suporte do Atlas antes de responder."
- **A decidir:** o texto que ensina o dono a responder ao titular (LGPD, art. 18): achar e apagar os dados de uma pessoa no painel, os prazos e o que dizer. O Atlas é operador, e o contrato de operador ainda depende do CNPJ do Atlas (`esteira/14-funcionalidades/05-agenda.md`, seção 12).
- **Decisão de:** Matheus Azevedo Abreu (jurídico).

### E2 · O número de marcações aos 30 dias

- **Onde:** `esteira/modelos/aprendizado-do-kit.md`, seção 3; `01-roteiro-da-sessao.md`, etapa 14.
- **Como está:** a linha espera o número, sem fonte definida.
- **A decidir:** se o sócio de vendas pede à cliente o número de marcações e de contatos do primeiro mês (a cliente lê o resumo do painel dela), quando e por qual canal.
- **Decisão de:** Gabriel Ribeiro Ota Yida (contato com o cliente).

### E3 · Quem apresenta o guia do dono

- **Onde:** `esteira/modelos/guia-do-dono.md`, "Como se confere"; `01-roteiro-da-sessao.md`, etapa 12.
- **Como está:** o guia é escrito e conferido pelo Claude Code; a entrega não tem dono.
- **A decidir:** quem entrega o guia, se há demonstração ao vivo do painel, e quando (na etapa 12, junto do resumo).
- **Decisão de:** Gabriel Ribeiro Ota Yida, com os sócios, se a demonstração entrar no preço.

### E4 · Uma contagem nova no servidor, para a medida depois do ar

- **Onde:** `esteira/14-funcionalidades/04-relatorio-de-acessos.md`, seções 7 ("A alternativa não adotada: contar no próprio servidor") e 8 ("Para o advogado").
- **Como está:** a medida aos 30 dias usa só o que já existe: a régua no domínio, o relatório de acessos da Hostinger ([P][C]) e o número que a cliente der. Nenhum toque no WhatsApp e nenhuma visita se contam no servidor.
- **A decidir:** se o site passa a contar, sem cookie e sem dado pessoal, os toques na ação principal. É coleta nova e pede a leitura da LGPD e do aviso de privacidade.
- **Decisão de:** Matheus Azevedo Abreu (jurídico), e os sócios, porque muda o que o plano vende.
