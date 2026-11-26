---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "Aplicação das correções do condutor, Matheus Castro Oliveira de Luna Garcia, pelo `BRIEF.md` desta pasta."
---

# Lote 3 · o movimento e o desempenho, nos documentos (aplicado em 10.11.2026)

Aplicação das correções do condutor, Matheus Castro Oliveira de Luna Garcia, pelo `BRIEF.md` desta pasta. A fonte de cada item: `../02-T1-T12-movimento-e-tecnica.md` (T2 a T11), `../03-T13-T24-L1-L4-movimento-e-tecnica.md` (T13 a T24) e `../04-L5-L12-LD1-LD8-lacunas.md` (L8). Nenhum commit; nada fora de `producao/`; `esteira/99-rastreabilidade.md` e `producao/README.md` intocados (quem conduz registra).

## 1. O que se aplicou

| ID | Aplicado | Arquivos e seções mudados | Como foi conferido |
|---|---|---|---|
| T2 | Em parte (a regra e a entrada do pacote na lista; a receita medida e a peça são a L3, do lote 1) | `esteira/13-tecnologia-e-estrutura.md`, seção 3.7, regra 4 (os caminhos (a) e (b), as cinco condições, a conferência e a linha de espera) e seção 10.0 (a linha do `next-transition-router`); `esteira/09-movimento.md`, seções 8 e 15.4; `esteira/15-desempenho.md`, seções 2.4 (a linha de espera) e 5.15; `componentes/README.md`, seção 6 (a linha do Barba); `componentes/catalogo.md`, seção 9 (a entrada do pacote: os cuidados e o "Por quê", que dizia "sobre o Motion") | `npm view next-transition-router` em 10.11.2026: 0.2.11, MIT, `next >=14`, só a dependência `delegate-it`, sem versão nova desde 02.06.2025; nenhuma linha duplicada na 10.0 (`grep -n next-transition-router`) |
| T3 | Em espera (só o bloco abaixo) | — | — |
| T5 | Inteiro | `esteira/15-desempenho.md`, seção 5.7 (o título, a regra, o que continua vedado, as propriedades que repintam, o objetivo, a conferência); `esteira/09-movimento.md`, seção 5, item 1, e seção 10 (a primeira linha da tabela); `esteira/13-tecnologia-e-estrutura.md`, seção 3.9, regra 1 | As três seções dizem o mesmo (lidas depois da edição) |
| T6 | Inteiro | `esteira/15-desempenho.md`, seção 5.5 (as duas camadas, o `LazyMotion` com `strict`, a ilha do gesto, o objetivo, a conferência, a alternativa); `esteira/13-tecnologia-e-estrutura.md`, seção 1, a linha "Movimento"; `esteira/09-movimento.md`, seção 16 (a remissão no gesto 1:1) | A linha da contagem, já reescrita pelo T23 do lote 2, ficou como estava |
| T7 | Em parte (o arraste e o laço; a galeria em todo plano em espera) | `esteira/14-funcionalidades/03-galeria.md`, seção 9 (as duas linhas, com o `data-lenis-prevent` mantido) e a seção 5.1 nova ("A imagem que responde ao gesto") | O título "[P][C]", a `09`, seção 4, a `03-planos.md`, seção 4.6, e a `19`, seção 9, ficaram como estavam |
| T8 | Inteiro | `esteira/09-movimento.md`, seção 13.1 (o parágrafo "O cursor"); `componentes/README.md`, seção 6 (a linha dos cursores próprios separada da do `border-beam`; attract-button e TargetCursor; o Blobity, vetado só pela licença; CursorX e Cuberto) | `lib/movimento.ts` tem a `mola.media` citada; o Cursify continua vetado pela licença |
| T9 | Em espera (só o bloco abaixo) | — | — |
| T10 | Inteiro | `esteira/08-imagem-e-fotografia.md`, seção 9 (a regra, as subseções 9.1 a 9.3, "O preparo", a conferência); `esteira/16-acessibilidade.md`, seção 3.7, item 4 (a audiodescrição e o "Varia por"); `esteira/09-movimento.md`, seções 15.6, item 4, e 15.7 (duas linhas novas na tabela); `esteira/13-tecnologia-e-estrutura.md`, seção 10.0 (o parágrafo dos programas); `claude/ferramental.md`, seção 1.1 (a linha do ffmpeg completo, que é onde a lista de programas mora) | `brew info ffmpeg` em 10.11.2026: a fórmula 9.0.2, com o `svt-av1` e o `x264` (nada instalado). A ferramenta do preparo é a L7, do lote 2 |
| T11 | Em parte (a passada; o que segue a ata, pelo T3, em espera) | `esteira/03-planos.md`, seções 3.6, 5.5 (o som) e 5.6; `esteira/14-funcionalidades/08-peca-assinatura.md`, seção 6; `esteira/16-acessibilidade.md`, seção 3.7, item 4; `componentes/catalogo.md`, as aberturas das seções 5, 7, 9 e 11, a entrada do `next-transition-router` e onze "Por quê" que davam a técnica ao Completo; `esteira/13-tecnologia-e-estrutura.md`, seção 9.4 (o `shaders`, de [C] para [todos]) | A conferência da passada, rodada em 10.11.2026: `grep -rn "do Completo\|só do Completo\|é do Completo" esteira componentes/README.md componentes/catalogo.md base/lib base/app base/components` devolve só a peça-assinatura sob medida, as funcionalidades, a fotografia, o preço, a revisão trimestral e os registros históricos; as marcas [C] das entradas do catalogo seguem lidas como [todos] pela nota do alto dele. **Não aplicado:** o cabeçalho de `base/lib/movimento.ts` ("ele entra quando o plano o pede"), porque é código da base: a trocar junto com o T21, do lote 2, que mexe no mesmo arquivo, por "ele entra quando o roteiro de movimento o pede (13-tecnologia-e-estrutura.md, seção 10.0)". A seção nova da conferência na `99-rastreabilidade.md` fica para quem conduz |
| T13 | Inteiro | `esteira/09-movimento.md`, seção 7, condição 4 (a reserva como pôster assado, o documento por baixo, a navegação pelo espaço, o que se confere), e seção 15.5, item 4 (a remissão); `esteira/16-acessibilidade.md`, seção 3.14 (a linha do 3D) | A ferramenta do pôster é a L6, do lote 1 |
| T17 | Em parte (a regra; o texto do termo em espera) | `esteira/09-movimento.md`, seção 15.8 nova (os itens 1 a 4 e 6; o item 5 com a linha de espera e o que vale até lá); `esteira/08-imagem-e-fotografia.md`, seção 5.1 (a remissão "Em movimento"; a "Onde" do item dizia seção 8.1, mas a regra da foto do cliente mora hoje na 5.1); `esteira/17-conformidade-e-normas.md`, seção 3.6 (a remissão, sem mudar a regra) | O `components/foto.tsx` citado não existe na base: o texto diz "o componente de foto do site, como o do site de Andreia Meireles" |
| T18 | Em parte (o caminho; a escrita a partir da matemática e o `.glb` do Spline em espera) | `componentes/README.md`, seção 4, item 1.1 novo (os trechos de `glsl/`, a cena do Blender, o `shaders`, e a linha de espera com o que vale até lá); `esteira/13-tecnologia-e-estrutura.md`, seção 9.4 (a linha do Spline); `esteira/09-movimento.md`, seção 15.5, item 3 | — |
| T19 | Em parte (a tabela; a leitura da licença de fonte em espera) | `esteira/15-desempenho.md`, seção 5.12 (a tabela "O serviço de fora e o equivalente do próprio domínio", com a linha de espera na fonte por assinatura); `esteira/13-tecnologia-e-estrutura.md`, seção 3.8, regra 2 (a remissão) | `base/ferramentas/gerar-mapa.mjs`, `baixar-fonte.mjs` e `preparar-fotos.mjs` existem; o Spline exportado saiu da linha da cena (é a parte em espera do T18) |
| T20 | Inteiro | `qualidade/08-desempenho.md`, seção 3 (as duas medidas, com e sem `--disable-webgl`) e seção 8 (a remissão); `esteira/15-desempenho.md`, seção 2.2 (a linha das notas) e seção 7 (a conferência) | A bandeira `--disable-webgl` fica marcada [I], a conferir no Chrome instalado, como no item |
| T22 | Inteiro | `esteira/09-movimento.md`, seção 7, condição 2 (os quatro casos); `esteira/13-tecnologia-e-estrutura.md`, seção 3.1, regra 3; `esteira/15-desempenho.md`, seções 5.3 e 5.11 | A ilha que aplica os quatro casos é a L2, do lote 1 |
| T24 | Inteiro | `esteira/15-desempenho.md`, seção 5.6, itens 4 e 5, e a conferência; `esteira/05-tipografia.md`, seção 4.2 (a remissão) | O `adjustFontFallback` conferido em `base/node_modules/next/dist/docs/01-app/03-api-reference/02-components/font.md`, no Next 16.4.5 que a base tem hoje (o item citava a 16.3.8) |
| L8 | Inteiro, salvo o cabeçalho da unicidade (código da base) | **Novos:** `componentes/glsl/` (`README.md`; `comum.glsl`, `ruido-simplex.glsl`, `ruido-classico.glsl`, `ruido-celular.glsl`, `ruido-psrd.glsl`, `grao-de-filme.glsl`, `grao-da-casa.glsl`, `misturas.glsl`, `dissolucao.glsl`, `cor-oklab.glsl`; `LICENCA-webgl-noise.txt`, `LICENCA-psrdnoise.txt`, `LICENCA-glsl-film-grain.txt`) e `ferramentas/conferir-glsl.mjs`. **Mudados:** `componentes/catalogo.md` (a entrada "Trechos GLSL do kit" na seção 11, a do `glsl-film-grain` na seção 1, as contagens do alto e do índice); `componentes/README.md`, seção 7 (o mapa da pasta); `ferramentas/README.md` (a linha da ferramenta); `esteira/09-movimento.md`, seção 15.5, item 6 (a receita do pós-processamento); `01-roteiro-da-sessao.md`, etapa 4, N5, item 2, e etapa 6, N6, item 5 | As licenças lidas na fonte em 10.11.2026, nos commits copiados (`stegu/webgl-noise@22434e0`, `stegu/psrdnoise@419175a`, `mattdesl/glsl-film-grain@4eea024`), pela API do GitHub. `node producao/ferramentas/conferir-glsl.mjs`: **30 de 30** (cada trecho e todos juntos, com o `comum` duas vezes, em WebGL 1 e 2; o OKLab do vermelho, a ida e a volta, as cinco misturas, as pontas da dissolução, o grão na amplitude, os ruídos variando). Uma cópia sabotada (uma matriz do OKLab, a multiplicação e a guarda do `comum`) reprova em 22 dos 30. **As duas origens [NV] ficam marcadas a conferir antes do primeiro uso:** o `stegu/psrdnoise` não tem arquivo LICENSE (o MIT está no cabeçalho de cada `.glsl` e no README, conferido); a licença dos trechos de código do W3C, no `cor-oklab.glsl`. Também marcada: a origem do algoritmo do grão de filme ("Inspired by Martins Upitis"). **Não aplicado:** o cabeçalho de `base/ferramentas/unicidade.mjs` (código da base, fora dos itens dos lotes 1 e 2): a fábrica dele lê `base`, `gestos` e `tecnicas`, e só `.css`, `.ts` e `.tsx`; falta acrescentar `componentes/glsl` e a extensão `.glsl`. O `glsl/README.md` diz o efeito até lá |

**A medida de antes e de depois.** `npm test` em `producao/base`: 57 de 57 depois das mudanças (o lote não mexeu em código da base; o número inclui os testes que os outros lotes acrescentaram). Nenhum build nem régua: nada da base mudou neste lote. O `npx tsc --noEmit` não se aplica (nenhum arquivo `.ts` mexido).

**Os arquivos de código criados:** `producao/ferramentas/conferir-glsl.mjs` e os dez `.glsl` de `producao/componentes/glsl/`.

## 2. A parte em espera

### T2 · A transição entre páginas não tem caminho para a saída nem para a assinatura (a parte em espera)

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

### T3 · A ata em vigor nos contratos veda a inércia em todo plano e põe a técnica por plano (a parte em espera)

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

### T7 · A galeria: só o deslizar nativo, sem arraste próprio nem laço, e só no Profissional e no Completo (a parte em espera)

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

### T9 · Nada gravado no aparelho, nem a preferência que a própria pessoa escolheu (a parte em espera)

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

### T11 · A técnica por plano, ainda escrita em vários lugares contra a regra de 08.11.2026 (a parte em espera)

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

### T17 · O rosto da foto do cliente não recebe efeito (a parte em espera)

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

### T18 · Fora pela licença: o runtime do Spline, o Unicorn Studio, os shaders do Shadertoy, a LYGIA e o Book of Shaders (a parte em espera)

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

### T19 · Nenhum pedido a outro domínio (a parte em espera)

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
