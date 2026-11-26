---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "A aplicação das correções D1 a D4, D8 a D13, D15 a D17, LD1, LD2, LD4, LD7 e LD8 (`../01-D-direcao-e-visual.md`; `../04-L5-L12-LD1-LD8-lacunas.md`) ao kit em `producao/`, pela regra de `BRIEF.md`: o que é só do condutor entrou inteiro; a…"
---

# Lote 4 · a direção e o visual: a aplicação ao kit (10.11.2026)

A aplicação das correções D1 a D4, D8 a D13, D15 a D17, LD1, LD2, LD4, LD7 e LD8 (`../01-D-direcao-e-visual.md`; `../04-L5-L12-LD1-LD8-lacunas.md`) ao kit em `producao/`, pela regra de `BRIEF.md`: o que é só do condutor entrou inteiro; a parte dos sócios e de Matheus Azevedo Abreu ficou fora do kit, com a linha "Pendente" onde a regra ficaria incompleta. D14 e LD6 não mudaram o kit: só o bloco de espera, abaixo.

**As medidas de conferência, comuns a todo o lote:** `npm test` em `producao/base`, 57 de 57; `npx tsc --noEmit` em `producao/base`, sem erro; `node --check` nos arquivos `.mjs` mudados (`recortar-contorno`, `exportar-direcao`, `fotografar`, `qualidade/regua/regua.mjs`, `qualidade/regua/sondas.mjs`). O `npm run build` da base não se rodou (o lote não mexeu em código que entra no build).

## A tabela

| ID | Aplicado | Arquivos e seções mudados (a partir de `producao/`) | Como foi conferido |
|---|---|---|---|
| D1 | inteiro | `esteira/19-o-padrao-atlas.md`, seção 3 (a regra das quatro fontes do mundo e os três testes); `esteira/11-anti-ia.md`, seção 6, pergunta 1; `esteira/00-principios.md`, seção 9, camadas 2 e 5; `esteira/06-cor-forma-e-superficie.md`, seção 9.2, a linha "O sinal digital"; `esteira/modelos/identidade.md`, "O mundo da marca" (a coluna "A fonte" e as fontes do mundo) | Leitura das seções depois da edição; `grep` dos trechos novos |
| D2 | inteiro | `esteira/00-principios.md`, seção 9 (as camadas decididas, presente ou recusada por escrito; a camada 7 não se recusa; o desempate entre a camada e a complexidade); `esteira/11-anti-ia.md`, seção 5.10 (a abertura: P1 a P7 só sem a recusa provada); `esteira/19-o-padrao-atlas.md`, seção 4.2, regra 7; `esteira/modelos/identidade.md`, "O acabamento" (a tabela com presente ou recusada, a medida e a prova). A medida da complexidade (o item 5) é a LD5, de outro lote | Leitura; a tabela do modelo sem linha quebrada |
| D3 | inteiro | `esteira/07-composicao.md`, seção 2 (a remissão), seção 2.1 nova ("A quebra decidida da grade", as três formas e as conferências) e seção 4 ("na mesma grade, salvo a quebra decidida"); `esteira/04-direcao-de-arte.md`, passo 6.4, critério 3 | Leitura; a receita em código e a `conferir-camadas` são a LD3, de outro lote |
| D4 | em parte | `esteira/08-imagem-e-fotografia.md`, seção 5.1 (o "Pode" do recorte de contorno, com a linha "Pendente de decisão de Matheus Azevedo Abreu") e seção 2.3 (a remissão à ferramenta); `esteira/22-repertorio.md`, seção 1.4; `esteira/11-anti-ia.md`, I4; `claude/ferramental.md`, seção 1.1 (a dependência: o `swiftc` do Vision e, como alternativa opcional, o `rembg` com o `birefnet-portrait`; o `bria-rmbg` recusado). Nada instalado na máquina. Em espera: a cláusula do termo | A ferramenta testada (LD4); o README do `rembg` lido em 10.11.2026 (`pip install "rembg[cpu,cli]"`, o `-om`, o `bria-rmbg` como padrão e com licença comercial paga, os modelos em `~/.rembg/models/`) |
| D8 | inteiro | `esteira/08-imagem-e-fotografia.md`, seção 5 (a regra nova: o padrão, a sessão dirigida, a pessoa; a linha "Luz" do "Como fazer") | Leitura |
| D9 | inteiro, com a forma ajustada | `esteira/11-anti-ia.md`, passo 6 (o peso alto pede as duas condições; com uma só, médio), seção 5 (a marca [FU] é aviso; a tabela "O vernáculo premiado", com T1, T2, T3, T4, T5, T7, T8, L2 e C2); `esteira/05-tipografia.md`, seção 2.3 (a lista que vale é a de T4 e T5); `esteira/04-direcao-de-arte.md`, seção 5 (a linha das famílias remete a T4 e T5). **O ajuste:** a coluna "O vernáculo premiado" entrou como uma tabela única no começo da seção 5, e não como uma coluna nova em cada uma das cinco tabelas, para não reescrever tabelas que outros lotes editam ao mesmo tempo; as marcas sem premiado verificado ficam sem linha até a revisão trimestral | As linhas tiradas só do que o kit já verificou (`estudos/2026-11-08-anti-ia-e-criticos.md`, seção 2.2); nenhum premiado novo sem fonte |
| D10 | inteiro | `esteira/11-anti-ia.md`, passo 6 (a prova simétrica, antes da retirada) e passo 7; `qualidade/11-design-e-anti-ia.md`, seção 3 (a linha "7 · A reavaliação") e seção 11.6.5, item 6 | Leitura |
| D11 | inteiro | `esteira/20-repeticao-dentro-do-site.md`, seção 2.3 nova ("A série e o sistema") e seção 3, item 1; `esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 2; `qualidade/11-design-e-anti-ia.md`, seção 12, item 4 | Leitura |
| D12 | inteiro | `esteira/19-o-padrao-atlas.md`, seção 4, itens 1 e 2 (o que a cena mostra; a cena-índice declarada); `esteira/07-composicao.md`, seção 7 (a dobra de 1,5 tela **de conteúdo** e a capa presa). **Registro:** a dobra de altura foi RATIFICADA em 08.10.2026 (ESTEIRA v2.1, bloco 6); a mudança é do condutor em 10.11.2026 e se registra em `esteira/99-rastreabilidade.md` por quem conduz | Leitura; a régua não mede a primeira seção nem a amostra (como antes) |
| D13 | inteiro | `esteira/06-cor-forma-e-superficie.md`, seção 9.2 (o título; a regra: exemplos, e não catálogo fechado; o nono sistema, "O espaço"; a coluna "Exemplos de ofício" com a nota contra a C13); `esteira/11-anti-ia.md`, P2; `esteira/04-direcao-de-arte.md`, passo 4 (a frase do fundo com tarefa, que dizia "os oito sistemas") | `grep -rn "oito sistemas"`: só no estudo e no registro de `99`, que não se edita |
| D15 | inteiro | (1) `esteira/12-inspiracao-e-referencias.md`, as duas linhas das seções 3.3 e 3.4; (2) `esteira/11-anti-ia.md`, P4, e `esteira/19-o-padrao-atlas.md`, seção 6 ("O vínculo no texto corrido"); (3) `esteira/05-tipografia.md`, seção 6.0, item 7 (o `liga`), e `qualidade/11-design-e-anti-ia.md`, seção 12, item 13; (4) `esteira/11-anti-ia.md`, seção 1.3; (5) `qualidade/11-design-e-anti-ia.md`, seção 5, item 1 | Leitura |
| D16 | inteiro | `esteira/08-imagem-e-fotografia.md`, seção 9.1 (o arquivo na duração do roteiro; o filme de marca da capa com os cinco itens). A seção 9 já tinha sido reescrita por outro lote (os tipos 9.1 a 9.3): a correção entrou no 9.1, sem desfazer a divisão | Leitura |
| D17 | inteiro | `esteira/05-tipografia.md`, seção 6.3 (a linha "Abaixo de 4 na capa" e o `data-capa`); `esteira/11-anti-ia.md`, T7 e P1; `qualidade/regua/sondas.mjs` (`composicao()` lê o `data-capa`) e `qualidade/regua/regua.mjs` (o aviso só na capa tipográfica ou sem a declaração; o tipo vai a `medidas.mesa.tipoDeCapa`); `qualidade/02-regua.md` (a linha do aviso e a tabela das medidas); `qualidade/11-design-e-anti-ia.md`, seção 5, item 5 | A régua rodada num servidor sintético na porta 3204, três capas com o `h1` a 2,5 vezes o corpo: sem `data-capa`, avisa; `tipografica`, avisa; `foto`, não avisa |
| LD1 | inteiro | `esteira/04-direcao-de-arte.md`, passo 4.1 novo ("A divergência livre"), ligado às miniaturas do passo 4; `base/ferramentas/exportar-direcao.mjs` (a opção `--esbocos [--plano=E|P|C]`); `base/ferramentas/README.md`; `esteira/modelos/identidade.md`, seção 5 (o registro dos esboços); `01-roteiro-da-sessao.md`, etapa 4, N3, item 1a | 14 esboços sintéticos num site de teste no rascunho: 14 PNG a 1440 × 900, a folha `esbocos.pdf` com 2 páginas de 4 × 3 (lida), a falha do esboço sem intenção (saída 1) e os dois avisos do [P] |
| LD2 | inteiro | `esteira/19-o-padrao-atlas.md`, seção 3.1 nova ("O mundo pela ideia": a tabela das três fontes, a ficha do sistema generativo, a tipografia cinética, o freio); `esteira/06-cor-forma-e-superficie.md`, seção 9.2 (a remissão na regra); `esteira/modelos/identidade.md` (a ficha do sistema generativo); `01-roteiro-da-sessao.md`, etapa 4, N3, item 2, e N5. A ficha remete os trechos de shader ao catálogo de componentes, e não a uma pasta nomeada, porque a L8 é de outro lote | Leitura; as remissões a `09-movimento.md`, seções 15.1 e 15.7, conferidas no texto de hoje |
| LD4 | em parte | `base/ferramentas/recortar-contorno.mjs` e `base/ferramentas/mascara-vision.swift` (novos); `base/ferramentas/README.md`; `esteira/08-imagem-e-fotografia.md`, seções 2.3, 5.1 e 8 (o item do recorte na geração única); `esteira/22-repertorio.md`, seção 1.4; `claude/ferramental.md`, seção 1.1; `01-roteiro-da-sessao.md`, etapa 4 (N1, o inventário; N4, item 4) e etapa 6 (N6, item 4); `esteira/modelos/identidade.md`, "Imagem" (o registro dos recortes). Em espera: o texto do termo (`esteira/modelos/autorizacao-de-imagem.md`, seção 1) e a linha da lista de conferência do briefing | Testada com as imagens de usuário do macOS (o papagaio e o girassol, HEIC de 512 px): o Vision achou uma instância em cada; 4 de 4 larguras com diferença máxima de RGB 0 (por exemplo, 129.575 pixels com alfa a 450 px); o recorte 1:1 sobre o cinza conferido na imagem; `--mascara=` (com o aviso da máscara colorida) e `--proporcao=4:5` (o aviso das larguras que o original não alcança); `--motor=bria-rmbg` recusado (saída 2); `--motor=birefnet` sem o `rembg` diz o comando e sai com 2, sem instalar nem baixar nada. Dois defeitos achados e corrigidos no teste: o alfa reduzido saía em três canais (listrado), e o achatamento sobre o cinza ignorava o canal juntado |
| LD7 | inteiro | `esteira/05-tipografia.md`, seção 6.0, item 5a novo ("O momento das aberturas", os cinco dispositivos, as regras, a ficha e a tira); `esteira/19-o-padrao-atlas.md`, seção 6 ("O sistema se repete; o momento, não"); `esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 2; `qualidade/11-design-e-anti-ia.md`, seção 12, item 4; `esteira/modelos/identidade.md` ("As aberturas das páginas"); `base/ferramentas/fotografar.mjs` (a opção `--aberturas`); `base/ferramentas/README.md`; `01-roteiro-da-sessao.md`, etapa 4 (N4, item 4) e etapa 6 (N8 e a porta da mesa, item 8) | Um site sintético de cinco páginas na porta 3204, a 1440 e a 390 px: `aberturas-1440.png` e `-390.png` na ordem da navegação, as duas vizinhas com "composicao" marcadas e avisadas, a página sem `data-abertura` avisada, a página fora da navegação rotulada (a tira lida) |
| LD8 | em parte | `esteira/modelos/folha-de-luz.md` (novo: os dez campos, a planta de luz em SVG e a conferência das fotos recebidas); `esteira/modelos/README.md`; `esteira/08-imagem-e-fotografia.md`, seção 5 (a regra, a folha por plano) e seção 7, item 3; `esteira/04-direcao-de-arte.md`, passo 6.1, acréscimo 5; `esteira/modelos/identidade.md`, "Imagem"; `01-roteiro-da-sessao.md`, etapa 4 (N4, item 4) e etapa 6 (N6, item 4). Em espera: o orçamento da sessão | O SVG da planta extraído do modelo e convertido pelo `sharp` (480 × 480), lido na imagem |
| D14 | em espera | Nada no kit | — |
| LD6 | em espera | Nada no kit | — |

**Uma observação de método:** a régua rodou contra o servidor sintético da porta 3204 sem a trava do `BRIEF.md`; não houve build da base, e a régua não gravou nada no kit (conferido: nenhum arquivo novo em `qualidade/regua/`).

## A parte em espera

### D4 · A foto do cliente sem recorte de contorno nem montagem (a parte em espera)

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

### LD4 · O recorte de contorno da foto do cliente (a parte em espera)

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

### LD8 · A direção de luz e de ângulo da sessão dirigida (a parte em espera)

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

### D14 · O modelo do `CLAUDE.md` do projeto manda o contrário do kit (a parte em espera)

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

### LD6 · O orçamento da letra de exibição por plano (a parte em espera)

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
