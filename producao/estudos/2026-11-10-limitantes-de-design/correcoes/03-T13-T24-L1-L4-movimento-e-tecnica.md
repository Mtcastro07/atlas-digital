---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "As correções propostas para os itens T13 a T24 e L1 a L4 de `../02-movimento-e-tecnica.md`, no modelo de `MODELO.md`; nada foi aplicado ao kit, e cada \"Antes\" foi conferido no arquivo citado nesta data."
---

# Correções · o movimento e a técnica: T13 a T24 e as lacunas L1 a L4 (10.11.2026)

As correções propostas para os itens T13 a T24 e L1 a L4 de `../02-movimento-e-tecnica.md`, no modelo de `MODELO.md`; nada foi aplicado ao kit, e cada "Antes" foi conferido no arquivo citado nesta data.

### T13 · A página inteira sem script e a reserva "no mesmo lugar e no mesmo tamanho" de todo WebGL

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `esteira/09-movimento.md`, seção 7, condição 4, e seção 15.5, item 4; `esteira/16-acessibilidade.md`, seções 2 e 3.14 (a tabela "Sem script")

#### Antes
"**A página existe sem o 3D:** o pôster ou a reserva desenhada, sem WebGL, sem script, durante a carga e na perda de contexto, no mesmo lugar e no mesmo tamanho (CLS 0). Na barbearia, o selo em traço `.bb-reserva`." (`09`, seção 7, condição 4); "**Sem script** | Não pede | **A página inteira existe sem JavaScript**" (`16`, seção 2); na tabela da seção 3.14: "3D | O selo em traço". O texto não diz como o conteúdo que vive dentro da cena (o texto no canvas, a navegação pelo espaço) existe sem ela, e trata a reserva como um segundo desenho, o que afasta o site-experiência e dobra o trabalho de cada cena.

#### Depois
A regra fica, e ganha a forma do site-experiência. Texto novo da condição 4 de `09`, seção 7:

> **4. A página existe sem o 3D, e o conteúdo nunca mora só na cena.**
> - **A reserva** é, por padrão, o **pôster assado da própria cena** (a pose da primeira tela, ou a final, capturada no build pela ferramenta da lacuna L6), em AVIF e WebP, no HTML do servidor, no mesmo lugar e no mesmo tamanho; a reserva desenhada à parte (o selo em traço da barbearia) só quando a direção a quer diferente da cena. Ela aparece durante a carga, sem script, sem WebGL, na perda de contexto (`webglcontextlost`) e com a economia de dados (`navigator.connection.saveData`).
> - **O documento é a camada de baixo; a cena, a de cima.** Todo texto que a cena desenha (o rótulo, a legenda, o número) existe em HTML na mesma página, lido do mesmo arquivo de `conteudo/`: uma fonte, duas apresentações. O canvas leva `aria-hidden="true"`.
> - **A navegação pelo espaço é a apresentação de uma lista que existe:** cada ponto navegável da cena é um vínculo ou um botão real, na ordem do teclado, que move a câmera ao receber o foco ou o clique; sem script, o mesmo vínculo leva à âncora ou à página do ponto. O foco visível desenha-se sobre a cena, junto do ponto.
> - **O que se confere:** a régua, bloco 2 (sem script: o h1, nenhum texto invisível, os vínculos); o CLS 0 na troca do pôster pelo canvas; o teclado percorre todos os pontos da cena e chega ao mesmo conteúdo que o ponteiro.

Na tabela de `16`, seção 3.14, a linha do 3D passa a "O pôster assado da cena; o conteúdo dela em HTML, na mesma página". O item 4 de `09`, seção 15.5, remete à condição 4.

- **Por que melhora:** libera a cena como conteúdo (a capa de cena, um dos seis tipos de capa do estudo de percepção, `00-relatorio.md`, recomendação 2) sem perder a busca, o leitor de tela e o aparelho velho; e a reserva deixa de ser um segundo desenho, porque o pôster sai da própria cena. Sobe a criatividade e o design (a peça-assinatura que toma a tela, `19-o-padrao-atlas.md`, seção 10: "nenhuma cena que tome a tela") sem custo de usabilidade; usa a interface desenhada para a marca (os pontos são controles reais no mundo da marca) e o momento próprio da página.
- **Referência premiada:** South Cliff Dental, Menção Honrosa do Awwwards, 16.06.2026: a cena 3D que se arrasta, com `prefers-reduced-motion` no CSS [V, em `esteira/19-o-padrao-atlas.md`, seção 4.1]; Vibrant Wellness, Site do Dia de saúde, "o corpo em 3D navegável" [V, em `../2026-11-10-percepcao-premium/04-percepcao-e-lacunas.md`, B0.1]: vale a técnica da navegação, nunca o corpo, que a nutrição veda (CFN 599/2018, art. 58).
- **Conformidade:** a Lei 13.146/2015 e o WCAG 2.2 AA ficam inteiros, e melhoram: o 1.3.1 e o 2.1.1 (o conteúdo da cena alcançável pelo teclado e pelo leitor de tela) e o 2.4.7 (o foco sobre a cena); o movimento reduzido (a pose parada); nada inventado (o texto da cena vem de `conteudo/`).
- **Custo e risco:** pequeno no texto; médio na ferramenta, que é a L6 (fora deste lote); mede-se a régua, bloco 2, o CLS na troca e o percurso do teclado.
- **Decisão de:** o condutor

### T14 · A conferência da escala: o h1 igual em todas as páginas e um só display por página

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `qualidade/02-regua.md`, seção 15 (as falhas (a), (b) e (d)); `qualidade/regua/conferir-escala.mjs` (a conferência e o autoteste); `esteira/05-tipografia.md`, seção 6.0 (o papel novo); `esteira/modelos/identidade.md` (o roteiro de cenas, a coluna dos displays)

#### Antes
"**Falha (a)** | Um texto com `font-size` fora dos tokens (tolerância de 0,5 px, o arredondamento do `clamp`)"; "**Falha (b)** | O h1 muda de tamanho entre as páginas, na mesma largura"; "**Falha (d)** | Mais de um `data-papel="display"` na mesma página"; "O texto decorativo (`aria-hidden`) conta" (`qualidade/02-regua.md`, seção 15). A conferência reprova o título que enche a largura do contêiner, a abertura própria de cada página interna em escala própria e o segundo momento de cartaz que o roteiro de cenas pede.

#### Depois
A escala continua fixa e conferida; ganha um papel calculado e o número de displays passa a vir do roteiro.

1. **O papel `display-ajuste`** (`esteira/05-tipografia.md`, seção 6.0, uma linha nova na tabela dos papéis): o título-imagem que enche a largura do seu contêiner. O tamanho é uma razão da largura, declarada como token, e nunca um número solto:
   ```css
   /* app/identidade.css — a razão é do texto e da fonte; o mínimo e o máximo, da escala. */
   --text-display-ajuste-min: 3.5rem;
   --text-display-ajuste-max: 15rem;
   .<prefixo>-ajuste { container-type: inline-size; }
   .<prefixo>-ajuste [data-papel="display-ajuste"] {
     font-size: clamp(var(--text-display-ajuste-min), calc(var(--ajuste) * 100cqi), var(--text-display-ajuste-max));
   }
   ```
   A razão `--ajuste` de cada linha (uma linha por `<span>`, quando cada linha enche a largura) sai de uma medida, e não do olho: `node ferramentas/ajustar-titulo.mjs --pagina=/ --seletor='[data-papel="display-ajuste"]'` abre o build no Chrome, mede a largura de cada linha a 100 px na fonte da marca e grava a razão (quatro casas) no componente, com o comentário da data. Ferramenta nova em `base/ferramentas/`, com o Playwright da régua.
2. **A conferência aceita o papel** (falha (a)): no elemento marcado `data-papel="display-ajuste"`, o `font-size` computado tem de ser `--ajuste × largura do contêiner` (o ancestral mais próximo com `container-type`), preso entre o mínimo e o máximo, com a tolerância de 0,5 px; fora disso, falha (a) como hoje. O texto decorativo continua contando.
3. **O h1 igual entre as páginas** (falha (b)) vale para o h1 de interface; o h1 que é a abertura própria da página (marcado `data-papel="display"` ou `display-ajuste`) fica de fora da comparação, porque o momento de cada página é diferente de propósito.
4. **O número de displays vem do roteiro** (falha (d)): a página declara `<main data-displays="N">`, copiado do roteiro de cenas do `identidade.md`, onde cada momento de cartaz tem a cena e o motivo; sem o atributo, vale 1. Falha acima do declarado; **aviso** acima de 3 (o cartaz em série, `esteira/20-repeticao-dentro-do-site.md`).
5. **O autoteste** ganha quatro casos: a linha ajustada certa a 1440 e a 390 px; a razão errada (reprova); o h1 de abertura diferente entre duas páginas (aprova); três displays com `data-displays="2"` (reprova).

- **Por que melhora:** a escala solta continua pega (o defeito de 08.11.2026), e a técnica do título como imagem (de 104 a 172,8 px nos premiados medidos, `19-o-padrao-atlas.md`, seção 4.2, regra 2) deixa de reprovar. Sobe o design e a criatividade: o evento tipográfico de cada cena e o momento próprio de cada página; a repetição como sistema (o número de cartazes decidido no roteiro, e não por teto).
- **Referência premiada:** Vander, Menção Honrosa do Awwwards, 29.08.2026, com o título em `6vw` e a entrelinha 1; CRISP, Menção Honrosa, 11.08.2026, com o título de 92 px partido por uma foto [V, em `esteira/19-o-padrao-atlas.md`, seção 4.1]. Os dois escalam o título pela largura, que é o que o papel novo permite.
- **Conformidade:** o WCAG 1.4.4 (o texto a 200%: o `clamp` tem o mínimo em `rem`, que cresce com o zoom do texto) e o 1.4.10 (o reflow a 320 px, conferido pela régua, bloco 1); o h1 continua um só por página (bloco 3).
- **Custo e risco:** médio (a conferência, a ferramenta e o autoteste); depende de nada; mede-se o autoteste da conferência e a passagem dela nos três exemplos, antes de valer como porta.
- **Decisão de:** o condutor

### T15 · A página sempre abre no topo, também no voltar

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** escolha do Atlas
- **Onde:** `esteira/13-tecnologia-e-estrutura.md`, seção 3.7, regra 9 (o texto e o código do `ao-topo.tsx`); `base/components/ilhas/ao-topo.tsx`; `esteira/15-desempenho.md`, seção 5.17, condição 2; `qualidade/05-ponta-a-ponta.md`, seção 4

#### Antes
"**Regra** (desde 28.10.2026): toda página abre no topo, na ida, no voltar, no avançar e na recarga. A exceção é o endereço com âncora, que vai à âncora" (`13`, seção 3.7, regra 9), com o pedido do usuário para o site do Atlas ("sempre que o usuário entre em uma página, ele é levado para o topo dela") e "Com as seções poupadas, a restauração do navegador devolve a pessoa fora do lugar". O voltar à lista perde a posição, e com ele a volta do par lista e detalhe.

#### Depois
Texto novo da regra 9 de `13`, seção 3.7:

> **9. Regra** (revista em <data>): **a ida abre no topo; o voltar e o avançar voltam onde a pessoa estava; a recarga abre no topo.** A exceção é o endereço com âncora, que vai à âncora. **O site com as seções poupadas** (`15-desempenho.md`, seção 5.17) abre no topo também no voltar, porque a altura reservada das seções devolveria a pessoa fora do lugar. O site do Atlas mantém o topo em tudo, pelo pedido do usuário de 17 e 27.10.2026.
> - **Como fazer:** a ilha `AoTopo` guarda, na memória da página (um `Map`, nunca no aparelho), o y de cada caminho no momento em que se sai dele; no `popstate`, depois do commit e de dois quadros (`requestAnimationFrame` duas vezes, com as fotos acima do ponto já dimensionadas pelo `width` e `height`), rola até o y guardado, com `behavior: "instant"`. Sem y guardado (a primeira visita, a recarga, o endereço colado), o topo.
>   ```tsx
>   // components/ilhas/ao-topo.tsx (trecho) — o y de cada caminho, só na memória da visita.
>   const posicoes = new Map<string, number>();
>   let voltou = false;
>   if (typeof window !== "undefined") window.addEventListener("popstate", () => (voltou = true));
>   export function AoTopo({ restaurar = true }: { restaurar?: boolean }) {
>     const caminho = usePathname();
>     useLayoutEffect(() => {
>       history.scrollRestoration = "manual";
>       const y = restaurar && voltou ? posicoes.get(caminho) : undefined;
>       voltou = false;
>       if (location.hash) return () => posicoes.set(caminho, scrollY);
>       if (y == null) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
>       else requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "instant" })));
>       return () => posicoes.set(caminho, scrollY);
>     }, [caminho, restaurar]);
>     return null;
>   }
>   ```
>   O site com as seções poupadas passa `<AoTopo restaurar={false} />`.
> - **Como conferir:** as chegadas quadro a quadro de hoje, mais o voltar de uma lista rolada até o meio, a 390 e a 1440 px: o y de chegada a menos de 8 px do de saída, e nenhum salto visível depois do segundo quadro; o cabeçalho que se recolhe volta à vista em toda chegada.

A condição 2 de `15`, seção 5.17, fica como está (ela é a razão da exceção). O teste de ponta a ponta (`qualidade/05-ponta-a-ponta.md`, seção 4) troca "a rolagem começa no topo" por "a ida começa no topo; o voltar, onde se estava".

- **Por que melhora:** o voltar restaura a lista, que é o comportamento que o navegador ensinou à pessoa, e abre a volta do par lista e detalhe (a morfose de volta: T2, item 3). Sobe a usabilidade (30 da nota), sobretudo nas páginas de índice (a biblioteca, os serviços); o momento de cada página não muda.
- **Referência premiada:** —
- **Conformidade:** nada se grava no aparelho (a memória é da página e some com ela: `13`, seção 3.8, regra 1, intacta); o foco e o anúncio da rota, como hoje; com movimento reduzido, a chegada já é instantânea.
- **Custo e risco:** pequeno; depende de T2 só para a morfose de volta; mede-se a conferência das chegadas e a régua dos quadros na navegação (o voltar não entra com a animação da página, como hoje).
- **Decisão de:** o condutor

### T16 · O alvo de 44 px medido pela caixa, de 320 a 1024 px

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** escolha do Atlas (os 44 px, o 2.5.5 AAA); o piso legal de 24 px (2.5.8 AA) não se toca
- **Onde:** `esteira/16-acessibilidade.md`, seção 3.6; `qualidade/02-regua.md`, bloco 1 (a linha do alvo e o "Limite conhecido"); `qualidade/regua/sondas.mjs` (`geometria`)

#### Antes
"no botão de ícone, o **próprio botão** tem 44 px, e o ícone fica pequeno no centro. Não aumente a área de toque por pseudoelemento: a régua mede a caixa do elemento e reprovaria o botão de 20 px." (`16`, seção 3.6); "Mede a **altura** (< 43,5 px)" e "A régua mede só a altura do alvo; a largura fica com o axe e a revisão" (`02-regua.md`, bloco 1). A regra obriga o desenho a crescer quando só a área de acerto precisava crescer, e não mede a largura.

#### Depois
1. **A régua mede a área de acerto, e não a caixa** (`sondas.mjs`, `geometria`). Para cada alvo cuja caixa tem menos de 43,5 px num dos lados, nas larguras de toque: uma grade de pontos a cada 4 px, na caixa estendida 24 px para cada lado; o ponto conta quando `document.elementFromPoint(x, y)` é o próprio alvo ou um descendente dele (o pseudoelemento é do elemento no teste de acerto). Aprova quando os pontos de acerto cobrem um quadrado de 44 × 44 px; o ponto que cai noutro alvo não conta para este, e a sobreposição vira falha própria ("a área de A invade a de B"). Os dois lados se medem, e o "Limite conhecido" do bloco 1 sai. O custo: ~290 consultas por alvo pequeno, só nos que a caixa já reprovaria.
2. **Texto novo do item "Como fazer" de `16`, seção 3.6:**
   > - no botão de ícone, a **área de acerto** tem 44 × 44 px; o desenho pode ficar menor. Duas formas: a caixa de 44 px com o ícone no centro (`size-11`), ou a caixa do desenho com a área ampliada por pseudoelemento (`relative` no alvo; `::after` com `content: ""; position: absolute; inset: -12px`). A área ampliada não invade a de outro alvo (a régua mede), e o foco visível contorna o desenho ou a área, à escolha da direção, sempre com 2 px e 3:1.
   > - no vínculo de uma lista em linha, a margem negativa de hoje (`-my-2.5 py-2.5`) ou o pseudoelemento, pela mesma regra.
3. **O autoteste da régua** ganha três casos: o ícone de 20 px com `::after` de `inset: -12px` (aprova); o mesmo com o vizinho a 8 px (reprova pela sobreposição); o botão de 44 × 20 px (reprova pela altura, como hoje).

- **Por que melhora:** a navegação de traço fino e o ícone pequeno, desenhados para a marca, passam com o mesmo alvo de 44 px no dedo. Sobe o design (a interface desenhada para a marca, sem a pílula engordada) sem perder a usabilidade; a régua passa a pegar também a largura, que hoje fica à mão.
- **Referência premiada:** —
- **Conformidade:** o WCAG 2.5.8 (24 px, AA) é o piso legal e fica coberto com folga; o 2.5.5 (44 px, AAA), adotado pelo Atlas, continua a régua; o foco visível de 2 px e 3:1 (2.4.13, pela NBR 17225, 5.11.6) fica.
- **Custo e risco:** pequeno (a sonda e três casos); depende de nada; mede-se o autoteste e o tempo da passagem do bloco 1 antes e depois, nos três exemplos.
- **Decisão de:** o condutor

### T17 · O rosto da foto do cliente não recebe efeito

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** obrigação (imagem: Código Civil, art. 20; a norma do conselho na saúde): contorna-se, não se afrouxa
- **Onde:** `esteira/09-movimento.md`, uma seção 15.8 nova ("O efeito sobre a foto de pessoa"); `esteira/08-imagem-e-fotografia.md`, seção 8.1 (a remissão); `esteira/17-conformidade-e-normas.md`, seção 3.6 (a linha "A foto do cliente", sem mudar a regra)

#### Antes
"**A foto do cliente** | Quase não se altera, e o rosto nunca: nenhum filtro, véu, grão, ampliação por IA nem restauração de rosto" (`17`, seção 3.6); "Também não se aplicam ao rosto, nem à pessoa inteira, o grão, o véu, a ampliação por IA nem a restauração de rosto" (`19-o-padrao-atlas.md`, seção 4.2). A regra é certa; falta dizer o que a técnica pode fazer em volta da pessoa, e por isso o retrato fica sem movimento nenhum ou recebe o efeito vedado.

#### Depois
A regra não muda. Entra o contorno, como seção 15.8 de `09`:

> **15.8 · O efeito sobre a foto de pessoa.** A pessoa real (o rosto e o corpo) nunca se deforma, se refrata, se desfoca nem recebe grão, véu ou troca de cor, em repouso ou em movimento (`17-conformidade-e-normas.md`, seção 3.6). O movimento acontece **na passagem**, e não na pessoa:
> 1. **A revelação por máscara:** o recorte que avança (`clip-path`, a máscara em SVG ou em shader), a dissolução em grão **da máscara** (cada pixel mostra a foto original ou o fundo, nunca uma mistura alterada), a cortina. Em repouso, a foto é o original.
> 2. **A troca entre dois retratos** pela mesma máscara: cada pixel é de A ou de B, sem deslocamento nem separação de canais; a dissolução simples (`opacity`) entre as duas fotos inteiras, de até 400 ms, vale como passagem.
> 3. **O movimento da foto inteira:** o deslocamento (`translate`, o parallax) e a escala uniforme dentro do limite da régua da imagem (nenhuma foto acima de 1,25× a densidade-alvo: `../qualidade/02-regua.md`, seção 13). Nunca a perspectiva que distorce.
> 4. **O efeito livre fica no que não é pessoa:** o objeto, o lugar, a textura e o fundo recebem o deslocamento, a lente, a refração, o vidro e a separação de canais. Na foto que tem pessoa e lugar, o efeito só na área fora da **máscara da pessoa**, desenhada à mão sobre a silhueta (o mesmo registro do recorte em `components/foto.tsx`), com 16 px de folga; o crítico confere quadro a quadro no protocolo de movimento.
> 5. **O termo de autorização de imagem** cita o uso em movimento (a revelação, a troca, o deslocamento), sem efeito sobre a pessoa.
> 6. **Com movimento reduzido:** a foto aparece no estado final, sem a passagem.

- **Por que melhora:** o retrato, que é a prova mais forte do serviço (`../2026-11-10-percepcao-premium/00-relatorio.md`, recomendação 1: "Só a foto real e o espaço têm evidência de 'valor percebido'"), ganha o seu momento em movimento sem ferir a pessoa. Sobe a criatividade e o design: a passagem como peça do mundo da marca (a cortina na cor da marca, a máscara com a forma do logotipo), o momento de cada página.
- **Referência premiada:** —
- **Conformidade:** o Código Civil, art. 20, e a autorização escrita (`17`, seção 3.6); o rosto e a pessoa inteira sem efeito, em repouso e em movimento; a nutrição sem o corpo como resultado (CFN 599/2018); o movimento reduzido; a régua da imagem.
- **Custo e risco:** pequeno; depende de nada; mede-se a conferência quadro a quadro do crítico (nenhum pixel da máscara da pessoa alterado em repouso) e a régua dos quadros na passagem.
- **Decisão de:** o condutor; o texto do termo de autorização de imagem, Matheus Azevedo Abreu (jurídico)

### T18 · Fora pela licença: o runtime do Spline, o Unicorn Studio, os shaders do Shadertoy, a LYGIA e o Book of Shaders

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** obrigação (licença; Lei 9.610/1998): contorna-se, não se afrouxa
- **Onde:** `componentes/README.md`, seção 4, item 1 (o caminho permitido); `esteira/13-tecnologia-e-estrutura.md`, seção 9.4 (as linhas do Spline e do `shaders`); `esteira/09-movimento.md`, seção 15.5 (a cena feita fora)

#### Antes
"**O Shadertoy:** a licença padrão é CC BY-NC-SA 3.0, salvo licença no alto do código"; "**The Book of Shaders e LYGIA:** não comerciais." (`componentes/README.md`, seção 4); "Spline | O runtime (`@splinetool/runtime`) não tem licença [...] | Fora da produção, pela licença do runtime" (`13`, seção 9.4). O kit diz o que não entra, e não o caminho que entra, e cada site reescreve o ruído e o grão do zero ou desiste do fundo de shader.

#### Depois
As vedações ficam. Entra o caminho, como item 1.1 de `componentes/README.md`, seção 4:

> **1.1 · O que entra no lugar do shader vetado.**
> - **Os trechos GLSL de licença permissiva conferida:** os do catálogo (`glsl-noise`, MIT, o ruído simplex e o clássico; `glsl-film-grain`, MIT, o grão), copiados para `lib/glsl/` do site com o `LICENCA-<origem>.txt` e a linha de origem no alto; a biblioteca de trechos do kit é a lacuna L8 (fora deste lote).
> - **O shader escrito pelo Atlas a partir da matemática:** a fórmula de um artigo ou de um livro (o ruído de valor, o de Perlin, a distância com sinal) se implementa do zero, sem abrir o código vetado durante a escrita; o arquivo leva "Escrito pelo Atlas, <data>, a partir de <referência da técnica>". O texto e o código do Book of Shaders e da LYGIA não se copiam nem se parafraseiam linha a linha.
> - **A cena 3D feita fora:** no Blender (na lista de programas), exportada em glTF, otimizada pelo `gltf-transform` e desenhada pelo three.js (`09-movimento.md`, seção 15.5). O Spline serve aos quadros da direção de arte e, se o plano em uso exportar `.glb` e os termos permitirem o uso do arquivo exportado, como modelador; o runtime dele nunca vai ao site.
> - **O fundo de shader pronto** do `shaders` (shaders.com, MIT) entra pela regra do catálogo, só depois do mundo da marca, e nunca com a cor da marca por cima (`09-movimento.md`, seção 6.4).

Na linha do Spline de `13`, seção 9.4, a coluna "Situação" acrescenta: "O `.glb` exportado, quando o plano e os termos o permitem, entra como modelo, conferido no dia".

- **Por que melhora:** o fundo vivo e a cena 3D, comuns nos premiados (15 dos 20 Sites do Dia de 20.10 a 08.11.2026 levam Three.js ou WebGL, `09-movimento.md`, seção 7), deixam de depender da sorte da licença; o shader próprio é também mais único (`npm run unicidade`; a marca de template dos catálogos de shader, `../2026-11-10-percepcao-premium/03-fundos.md`, seção 7). Sobe a criatividade; o mundo da marca no fundo com tarefa.
- **Referência premiada:** —
- **Conformidade:** a Lei 9.610/1998 e cada licença, relida no dia; o `LICENCA-<origem>.txt` ao lado do código; o crédito na página de créditos quando a licença o pede; nada servido de outro domínio.
- **Custo e risco:** pequeno; depende de L8 para a biblioteca de trechos; mede-se o registro no `decisoes.md` de cada trecho e a régua dos quadros no shader.
- **Decisão de:** Matheus Azevedo Abreu (jurídico), quanto à escrita a partir da matemática e ao uso do `.glb` exportado do Spline; o condutor, quanto ao resto

### T19 · Nenhum pedido a outro domínio

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** obrigação (privacidade: a regra do usuário e a LGPD, a transferência do IP sem base declarada): contorna-se, não se afrouxa
- **Onde:** `esteira/15-desempenho.md`, seção 5.12 (uma tabela nova); `esteira/13-tecnologia-e-estrutura.md`, seção 3.8, regra 2 (a remissão)

#### Antes
"**Regra:** nenhum script, fonte, imagem, mapa, vídeo ou quadro de outro domínio: o mapa é desenho vetorial do próprio site; o vídeo, quando o plano o prevê, é hospedado junto; o WhatsApp é um vínculo (navegação), não um componente." (`15`, seção 5.12); "**Regra:** nenhum pedido a outro domínio." (`13`, seção 3.8, regra 2). A regra é certa, mas não diz como se obtém, do próprio domínio, o que o premiado busca fora, e a direção desiste da técnica em vez de trazê-la para casa.

#### Depois
A regra fica. Entra, em `15`, seção 5.12, a tabela "O serviço de fora e o equivalente do próprio domínio":

| O que o premiado busca fora | O equivalente do próprio domínio | A peça do kit |
|---|---|---|
| O vídeo no Vimeo, no Mux ou no YouTube | O arquivo preparado (as versões por largura, o pôster) e, para o vídeo longo, o HLS servido do domínio, com o bloco `video-fluxo` da política | T10 e L7 (o preparo); L1 (a política) |
| A fonte por assinatura (Adobe Fonts e afins, que servem só dos próprios servidores [NV]) | A fonte comprada com a licença de fonte para web **com auto-hospedagem**, recortada e servida em `.woff2` (`05-tipografia.md`); a licença guardada ao lado do arquivo | `ferramentas/baixar-fonte.mjs` |
| A cena hospedada no Spline | O `.glb` do Blender (ou o exportado, se a licença deixar: T18), com o Draco e o KTX2 do domínio | `09-movimento.md`, seção 15.5; L1 |
| O mapa 3D ou o mapa incorporado | O mapa vetorial do bairro, dos dados abertos com a atribuição; o relevo extrudado em three.js, se a direção o pede; o mapa externo só como vínculo | `ferramentas/gerar-mapa.mjs` |
| A CDN de imagem (o redimensionamento sob demanda) | As versões preparadas no build, em AVIF, WebP e JPEG, por largura | `ferramentas/preparar-fotos.mjs` |
| O decodificador ou o WASM no CDN da biblioteca (o Draco no `gstatic`, o Rive e o dotLottie no `unpkg` e no `jsdelivr`) | O arquivo copiado para `public/`, com o caminho local na API (`useGLTF(caminho, "/draco/")`; `RuntimeLoader.setWasmUrl`; `setWasmUrl`) | L1 |

- **Por que melhora:** a direção deixa de cortar a técnica por achar que ela exige terceiros; o tempo de produção cai, porque cada equivalente já tem a sua peça. Sobe o design e a criatividade sem custo de privacidade; o "zero terceiros" continua argumento de venda (`19-o-padrao-atlas.md`, seção 4.2, regra 9).
- **Referência premiada:** —
- **Conformidade:** a privacidade fica inteira (a régua, bloco 5: zero pedido externo, falha); a LGPD (nenhum IP enviado para fora); a licença de cada fonte, de cada modelo e de cada vídeo, guardada; o crédito do OpenStreetMap.
- **Custo e risco:** pequeno (texto); depende de L1, L7 e T10; mede-se a régua, bloco 5, em todo site.
- **Decisão de:** o condutor; a leitura da licença de fonte para auto-hospedagem, caso a caso, Matheus Azevedo Abreu (jurídico)

### T20 · Medidas de diagnóstico que pesam contra o 3D sem ganho

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** escolha do Atlas
- **Onde:** `esteira/15-desempenho.md`, seção 2.2 (a linha das notas do Lighthouse) e seção 7 (a conferência); `qualidade/08-desempenho.md`, seção 3 (o método do Lighthouse) e seção 8

#### Antes
"Notas do perfil padrão: Desempenho ≥ 90; Acessibilidade, Boas práticas e SEO = 100 [...]. Abaixo de 90, a causa fica registrada." (`15`, seção 7); "salvo o desempenho da barbearia de exemplo (87 a 89, pela compilação do 3D no desenho em software do Lighthouse)" (`15`, seção 2.2); "O palco 3D da barbearia foi medido no SwiftShader, o desenho em software, que é o pior caso" (`08-desempenho.md`, seção 8). Todo site com 3D recebe o aviso por um custo que o aparelho com GPU não tem, e o relatório não separa o custo da cena do defeito.

#### Depois
Texto novo, acrescentado a `qualidade/08-desempenho.md`, seção 3, e remetido de `15`, seções 2.2 e 7:

> **O site com WebGL mede-se duas vezes.** As três execuções de sempre (o SwiftShader, o pior caso) e mais três com a cena desligada, pela bandeira do Chrome `--disable-webgl` (`lighthouse <url> --chrome-flags="--headless=new --disable-webgl"`), que leva a ilha à reserva (a condição 4 de `09-movimento.md`, seção 7: sem contexto WebGL, o pôster fica) [I: a bandeira, a conferir no Chrome instalado]. O relatório de QA traz as duas medianas e a diferença, com o nome **"o custo da cena no desenho em software"**:
> - **A reserva abaixo de 90:** defeito do site, a corrigir como hoje.
> - **A reserva em 90 ou mais e a cena abaixo:** o custo da cena, registrado, sem aviso de defeito; o custo verdadeiro se lê no aparelho real (`L4`), que manda.
> - **O TBT e o INP** medidos do mesmo jeito, com e sem a cena.

- **Por que melhora:** o relatório deixa de acusar como defeito o custo de uma técnica decidida, e passa a medir a reserva, que é o que o visitante sem GPU recebe. Sobe a qualidade do diagnóstico (o tempo gasto vai à causa certa); protege a peça-assinatura de ser cortada pela medida errada (o menos é mais decidido pela direção, não pelo instrumento).
- **Referência premiada:** —
- **Conformidade:** as metas do Google continuam a avisar (`15`, seção 2.2); a barreira do travamento continua porta e conta o 3D carregado no ocioso, que é o custo real.
- **Custo e risco:** pequeno; depende de L4 para o custo no aparelho; mede-se a primeira aplicação nos exemplos com 3D (a barbearia), com as duas medianas.
- **Decisão de:** o condutor

### T21 · A mola "superamortecida" da peça grande e o `bounce` negativo

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** escolha do Atlas
- **Onde:** `base/lib/movimento.ts` (`mola.peca`, o comentário das molas); `base/testes/movimento.test.ts` (um teste novo); `esteira/13-tecnologia-e-estrutura.md`, seção 10.0 (a linha do `motion`, a versão mínima)

#### Antes
"peca: { type: "spring", visualDuration: 0.5, bounce: -0.2 }, // a peça grande, superamortecida" (`base/lib/movimento.ts`). O estudo suspeitou que o Motion limitasse a razão de amortecimento a 1, o que faria do valor negativo um amortecimento crítico (marca I). Conferido nesta pesquisa: **no código atual do Motion, a suspeita não se confirma**; o risco real é outro, a versão antiga sem o mapeamento, e nenhum teste o guarda.

#### Depois
O token fica; entram a versão mínima, o comentário certo e o teste.

1. **O fato conferido:** o Motion mapeia o `bounce` na razão de amortecimento "as SwiftUI does: 0 is critically damped, and it approaches undamped towards 1 and infinitely overdamped towards -1", por `bounce < 0 ? 1 / Math.max(1 + bounce, 0.05) : Math.max(1 - bounce, 0.05)` (`packages/motion-dom/src/animation/generators/spring.ts`, linhas 42 a 50, no `main` de 09.11.2026) [V]. Com `bounce: -0.2`, ζ = 1 / 0,8 = **1,25**: superamortecida, como o comentário diz. A nota da versão 14.7.0 (27.10.2026), "`spring`: Fix overdamped springs snapping to target", indica que a mola superamortecida antes dela chegava ao fim de um salto [V, o changelog; a versão exata em que o mapeamento entrou, NV].
2. **Na linha do `motion` de `13`, seção 10.0**, o cuidado acrescenta: "a mola `peca` (o `bounce` negativo) pede a 14.7.0 ou mais". A frase "Já é da pilha (13.4 na base)" se corrige para "não está na base; entra no site que o usa" (a base não tem o `motion` no `package.json`, conferido nesta data).
3. **O comentário de `lib/movimento.ts`:** "a peça grande, superamortecida: ζ = 1 / (1 + bounce) = 1,25 no Motion 14.7 ou mais (o mapeamento do SwiftUI)".
4. **O teste novo** em `base/testes/movimento.test.ts`, sem importar o Motion:
   ```ts
   test("movimento: a mola da peça é superamortecida pelo mapeamento do Motion (ζ > 1)", () => {
     const zeta = (b: number) => (b < 0 ? 1 / Math.max(1 + b, 0.05) : Math.max(1 - b, 0.05));
     assert.ok(zeta(mola.peca.bounce) > 1.2 && zeta(mola.peca.bounce) < 1.3);
     assert.equal(zeta(mola.retorno.bounce), 1); // o retorno, crítico, sem quique
   });
   ```
   E, no site que instala o Motion, uma conferência de uma linha no protocolo de movimento: a curva gerada (`spring({ visualDuration: 0.5, bounce: -0.2 })`, amostrada) não ultrapassa o destino e chega a 99% depois da mola crítica de mesma duração visual.

- **Por que melhora:** a peça grande assenta sem quique e sem o salto no fim, que era o risco escondido; o token se confirma por teste, e não por comentário. Sobe o design (a coerência do movimento é sinal de acabamento: `../2026-11-10-percepcao-premium/00-relatorio.md`, recomendação 5); os tokens de movimento num lugar só, verificados.
- **Referência premiada:** —
- **Conformidade:** com movimento reduzido, a mola vira a dissolução dos tokens (`09-movimento.md`, seção 16), como hoje.
- **Custo e risco:** pequeno; depende de nada; mede-se o `npm test` e a amostra da curva no primeiro site com o Motion.
- **Decisão de:** o condutor

### T22 · O 3D carrega "com o navegador ocioso" numa regra e "no primeiro sinal de intenção, não com o navegador ocioso" noutra

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** escolha do Atlas
- **Onde:** `esteira/09-movimento.md`, seção 7, condição 2; `esteira/13-tecnologia-e-estrutura.md`, seção 3.1, regras 2 e 3; `esteira/15-desempenho.md`, seção 5.3 (a exceção) e seção 5.11

#### Antes
"o 3D chega por `next/dynamic` com `ssr: false`, numa ilha, quando a cena se aproxima da tela, com o navegador ocioso" (`09`, seção 7, condição 2); "o que não aparece na primeira tela carrega sob demanda, e começa a baixar no **primeiro sinal de intenção** (ponteiro, toque, foco), não com o navegador ocioso" e "carga ociosa (`lib/ocioso.ts`) só para o que é **certo** de ser usado" (`13`, seção 3.1, regras 2 e 3). As regras não dizem se a cena da capa é "certa", e o agente escolhe ao acaso entre carregar tarde demais ou cedo demais.

#### Depois
Uma regra só, com quatro casos, escrita em `09`, seção 7, condição 2, e remetida de `13`, seção 3.1, regra 3, e de `15`, seção 5.3:

> **2. A carga, pela posição e pelo gesto.** O pôster é o LCP, no HTML; a cena chega por `next/dynamic` com `ssr: false`, numa ilha, e começa a baixar:
> - **a cena da primeira tela:** depois do `load`, no ocioso (`quandoOcioso`, `lib/ocioso.ts`), porque toda visita a vê: é "certa", no sentido de `13-tecnologia-e-estrutura.md`, seção 3.1, regra 3;
> - **a cena seguinte** (a que começa a menos de uma altura de tela da primeira dobra): no ocioso, depois da primeira;
> - **as demais:** pela aproximação, com um `IntersectionObserver` de `rootMargin: "100% 0px"` (uma tela antes de entrar);
> - **a peça que só abre por gesto** (a cena dentro de um diálogo, o configurador): no primeiro sinal de intenção (`pointerenter`, `touchstart`, `focus`), como a regra 2 de `13`, seção 3.1.
>
> Em todos: com a economia de dados (`navigator.connection?.saveData`), o pôster fica e a cena não baixa; os shaders compilam em paralelo (`compileAsync`, `KHR_parallel_shader_compile`); a barreira do travamento (`15-desempenho.md`, seção 2.1) mede o custo do ocioso, que é real.

- **Por que melhora:** a capa de cena aparece cedo, sem esperar um toque que não vem, e as cenas de baixo não pesam a carga de quem não chega a elas. Sobe o design e a usabilidade (a cena da capa sem o salto tardio); a peça-assinatura no tempo certo.
- **Referência premiada:** South Cliff Dental, Menção Honrosa do Awwwards, 16.06.2026, com a cena 3D na página [V, em `esteira/19-o-padrao-atlas.md`, seção 4.1].
- **Conformidade:** a barreira do travamento (falha); o movimento reduzido (a pose parada); a pausa do laço (`ambiente-pausado`, `data-fora`); nenhum pedido externo.
- **Custo e risco:** pequeno; depende de L2 (a ilha que aplica os quatro casos); mede-se a barreira do travamento e o LCP no celular 4×, com a cena na capa.
- **Decisão de:** o condutor

### T23 · O `countUp.js` vetado pelo que o `lib/contar.ts`, que não existe, também faria

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** escolha do Atlas
- **Onde:** `componentes/README.md`, seção 6 (a linha do `countUp.js`); `esteira/13-tecnologia-e-estrutura.md`, seção 3.9, item 5; `esteira/15-desempenho.md`, seção 5.5; `base/lib/contar.ts` (novo); `base/testes/contar.test.ts` (novo)

#### Antes
"**countUp.js, `react-countup`, `odometer`** — escrevem o texto a cada quadro, contra o freio do kit" (`componentes/README.md`, seção 6); "números que contam não usam o Motion. Use `lib/contar.ts`, que escreve o texto do elemento diretamente." (`13`, seção 3.9, item 5). O veto do catálogo é pela técnica, e a peça que a esteira manda usar não está na base (já pedida em `../../2026-11-10-limitantes/03-codigo-e-publicacao.md`, A10): o número que conta, comum nos premiados, sai à mão em cada site ou não sai.

#### Depois
1. **A peça na base,** `base/lib/contar.ts`, sem dependência:
   ```ts
   // lib/contar.ts — o número que conta, escrevendo o texto direto, num nó que o React não redesenha.
   // O HTML do servidor já traz o valor final (sem script e com movimento reduzido, é o que fica).
   export function contar(el: HTMLElement, ate: number, { de = 0, duracao = 900, casas = 0 } = {}) {
     const formato = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
     if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
     const inicio = performance.now();
     let quadro = 0;
     const passo = (agora: number) => {
       const t = Math.min(1, (agora - inicio) / duracao);
       const s = 1 - Math.pow(1 - t, 3); // a desaceleração da entrada
       el.textContent = formato.format(de + (ate - de) * s);
       if (t < 1) quadro = requestAnimationFrame(passo);
     };
     quadro = requestAnimationFrame(passo);
     return () => { cancelAnimationFrame(quadro); el.textContent = formato.format(ate); };
   }
   ```
   O uso: o `<span>` que conta é filho de uma ilha, com `aria-hidden="true"`, `font-variant-numeric: tabular-nums` e `min-width` em `ch` igual ao valor final (nenhum deslocamento); o valor final fica ao lado, em texto só para leitor de tela. Dispara uma vez, ao entrar na tela.
2. **O teste** (`base/testes/contar.test.ts`): a formatação em pt-BR, o valor final na limpeza e nenhuma escrita com movimento reduzido.
3. **O catálogo**, na linha do `countUp.js`: de veto a sinal a medir: "escrevem o texto a cada quadro; a base traz o `lib/contar.ts`, que faz o mesmo sem dependência. A peça de fora entra só se a direção pedir o que ele não faz (o tambor do odômetro), com a régua dos quadros aprovando e o valor final com movimento reduzido". O `13`, seção 3.9, item 5, e o `15`, seção 5.5, apontam para o arquivo.

- **Por que melhora:** o número de cartaz que conta (os números do mundo da marca: "60 MIN", "30 DIAS", `19-o-padrao-atlas.md`, seção 3) sai da base em minutos, com o leiaute estável e acessível. Sobe o design e o conteúdo (o fato com número, que é prova permitida); a repetição como sistema (uma contagem por site, com motivo, `20-repeticao-dentro-do-site.md`).
- **Referência premiada:** —
- **Conformidade:** o número é do briefing (nada inventado: `10-texto-e-conteudo.md`); o leitor de tela lê o valor final; o movimento reduzido mostra o valor final; o WCAG 2.2.2 não se aplica (dura menos de 5 s).
- **Custo e risco:** pequeno; depende de nada; mede-se o `npm test`, o CLS da contagem (0) e a régua dos quadros na rolagem da cena.
- **Decisão de:** o condutor

### T24 · O `display: optional` pode deixar a capa na fonte do sistema na primeira visita

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** escolha do Atlas
- **Onde:** `esteira/15-desempenho.md`, seção 5.6, itens 4 e 5 (o item 2, o número de famílias, fica com a frente 1, direção e visual); `esteira/05-tipografia.md` (a remissão)

#### Antes
"`display: swap` por padrão; `optional` quando a troca tardia refaz o leiaute e pesa no TBT." e, no caso do Inter: "Em `optional`, ele é usado quando chega a tempo da primeira pintura (o caso comum, pré-carregado). Se atrasar, o texto fica na fonte do aparelho até a próxima visita." (`15`, seção 5.6). O título-imagem da capa pode ficar na fonte do sistema justo na primeira visita, que é a da primeira impressão.

#### Depois
Texto novo dos itens 4 e 5 de `15`, seção 5.6:

> 4. **Pré-carga só das fontes desta página,** e sempre a do título da capa.
> 5. **`display: swap` em toda fonte de exibição e de título,** com a reserva métrica do `next/font` (`adjustFontFallback`, que ajusta o tamanho e as alturas da fonte do sistema sob a da marca; no `next/font/local`, `'Arial'` por padrão ou `'Times New Roman'` para a serifa) [V, `node_modules/next/dist/docs/01-app/03-api-reference/02-components/font.md`, Next 16.3.8]. **`optional` só na fonte do corpo,** e só quando a troca tardia pesa no TBT medido no protocolo da seção 4.3. A fonte da capa nunca em `optional`: a primeira impressão se forma em ~50 ms (Lindgaard et al., 2006, `../estudos/2026-11-10-percepcao-premium/04-percepcao-e-lacunas.md`, A1), e é a da primeira visita.

A conferência: o CLS na carga continua em 0,05 (falha); a captura da capa com a rede lenta (o perfil de celular) mostra a fonte da marca no LCP.

- **Por que melhora:** a capa tipográfica, um dos seis tipos de capa, chega sempre na letra da marca, com a troca quase invisível pela reserva métrica. Sobe o design no ponto de maior peso (a capa composta inteira no primeiro quadro); o evento tipográfico.
- **Referência premiada:** —
- **Conformidade:** as fontes hospedadas no próprio domínio, em `.woff2` (`17-conformidade-e-normas.md`, seção 4); a licença ao lado do arquivo; o CLS de 0,05.
- **Custo e risco:** pequeno; depende de nada; mede-se o CLS na carga, o LCP e o TBT no protocolo da seção 4.3, antes e depois.
- **Decisão de:** o condutor

### L1 · O bloco da política de conteúdo por técnica, com o caso na autoconferência da régua

- **Frente:** movimento e técnica · **Gravidade:** alta · **Natureza:** escolha do Atlas (a segurança da política); a privacidade não muda: nenhum domínio novo
- **Onde:** `esteira/13-tecnologia-e-estrutura.md`, seção 5 (o código, a tabela das diretivas e uma seção 5.4 nova); `base/next.config.ts` (a constante `politica`); `base/ferramentas/politica.mjs` (novo); `base/ferramentas/gerar-htaccess.mjs` e `base/ferramentas/htaccess.modelo` (linha 38 e os tipos MIME); `qualidade/regua/regua.mjs` (a pista da violação); `qualidade/regua/autoconferencia-politica.html` e `autoconferencia-politica.mjs` (novos); `qualidade/02-regua.md`, bloco 5

#### Antes
[lacuna: não existe] O mais próximo: "const politica = [ "default-src 'self'", `script-src 'self' 'unsafe-inline'[...]`, "style-src 'self' 'unsafe-inline'", "img-src 'self' data:", "font-src 'self'", `connect-src 'self'[...]`, [...] ]" e "No estático, a mesma política vai no .htaccess [...]: mude as duas juntas." (`base/next.config.ts`); na régua, "Violação da política de conteúdo | — | — | Falha" (`02-regua.md`, bloco 5). O primeiro Rive, o primeiro `.glb` comprimido e o primeiro HLS reprovam sem pista, e a mudança feita à mão no `next.config.ts` esquece o `.htaccess`.

#### Depois
**1. Os blocos, conferidos na fonte** (seção 5.4 nova de `13`):

| Bloco | O que acrescenta | Quem pede | A fonte |
|---|---|---|---|
| `wasm` | `'wasm-unsafe-eval'` no `script-src` | O Rive, o dotLottie, o decodificador Draco em WASM, o transcodificador KTX2 (Basis), o Meshopt | MDN: "If a page has a CSP header and `'wasm-unsafe-eval'` isn't specified in the `script-src` directive, WebAssembly is blocked from loading and executing on the page" [V]; Rive, FAQ do runtime web: a política sem `unsafe-eval` pede `wasm-unsafe-eval` [V]; o guia de CSP do dotLottie [V]; Meshopt e KTX2 [I, pelo uso de `WebAssembly.instantiate`] |
| `worker-blob` | `worker-src 'self' blob:` (diretiva própria; sem ela, o `worker-src` cai no `script-src`, e o `blob:` lá abriria script) | O Draco, o KTX2 e o 3DM do three.js, que criam o *worker* de um `Blob` (`DRACOLoader.js`, linha 430; `KTX2Loader.js`, linha 342) [V]; o `DotLottieWorker`, que "run[s] from a `blob:` URL" [V]; o Meshopt com `useWorkers` [I] | MDN: "If this directive is absent, the user agent will first look for the `child-src` directive, then the `script-src` directive, then finally for the `default-src` directive" [V] |
| `imagem-blob` | `blob:` no `img-src` e no `connect-src` | A textura embutida no `.glb`, que o `GLTFLoader` abre por `URL.createObjectURL(blob)` (linha 3445) e carrega por `fetch` (o `ImageBitmapLoader`) ou por `<img>` (o `TextureLoader`), conforme o navegador [V, o código; o carregador por navegador, I] | `GLTFLoader.js` |
| `video-fluxo` | `media-src 'self' blob:` | O HLS por MediaSource (o `hls.js`); com a versão ESM e o `workerPath` apontado para o `hls.worker.js` copiado para `public/`, o *worker* é `'self'`, sem `blob:` | A documentação de CSP do Video.js: "`media-src blob:` is required when your engine uses Media Source Extensions"; o README do `hls.js`: as versões ESM "do not inline the worker; set `workerPath`" [V] |

Duas regras do MDN que mudam o desenho: o *worker* de origem `blob:` **herda a política do documento** ("if the worker script's origin is a globally unique identifier (for example, if its URL has a scheme of data or blob). In this case, the worker does inherit the content security policy of the document") [V]: o Draco em WASM dentro do *worker* pede os dois blocos, `wasm` e `worker-blob`. E o vídeo progressivo do próprio domínio (o MP4 de ambiente) **não pede bloco**: o `media-src` ausente cai no `default-src 'self'`. Nenhum bloco acrescenta domínio; o `'unsafe-eval'` nunca entra (ele anula o `'wasm-unsafe-eval'` e abre o `eval`).

**2. Uma fonte só para a política.** `base/ferramentas/politica.mjs` monta a política para o `next.config.ts` e para o `gerar-htaccess.mjs`, a partir de `politica.json` na raiz do site:
```js
// ferramentas/politica.mjs — a política de conteúdo num lugar só (producao/esteira/13-tecnologia-e-estrutura.md, seção 5.4).
// O site declara as técnicas em politica.json: { "tecnicas": ["wasm", "worker-blob"], "razao": "o Rive da capa; decisoes.md, <data>" }.
export const BLOCOS = {
  wasm: { "script-src": ["'wasm-unsafe-eval'"] },
  "worker-blob": { "worker-src": ["'self'", "blob:"] },
  "imagem-blob": { "img-src": ["blob:"], "connect-src": ["blob:"] },
  "video-fluxo": { "media-src": ["'self'", "blob:"] },
};
export function montarPolitica({ dominio, desenvolvimento = false, tecnicas = [] }) {
  const d = {
    "default-src": ["'self'"], "script-src": ["'self'", "'unsafe-inline'", ...(desenvolvimento ? ["'unsafe-eval'"] : [])],
    "style-src": ["'self'", "'unsafe-inline'"], "img-src": ["'self'", "data:"], "font-src": ["'self'"],
    "connect-src": ["'self'", ...(desenvolvimento ? ["ws:"] : [])], "frame-src": ["'self'"], "object-src": ["'none'"],
    "base-uri": ["'self'"], "form-action": ["'self'"], "frame-ancestors": ["'self'", `https://${dominio}`, `https://*.${dominio}`],
  };
  for (const t of tecnicas) {
    if (!BLOCOS[t]) throw new Error(`politica.json: técnica desconhecida "${t}" (blocos: ${Object.keys(BLOCOS).join(", ")})`);
    for (const [diretiva, valores] of Object.entries(BLOCOS[t])) d[diretiva] = [...new Set([...(d[diretiva] ?? []), ...valores])];
  }
  return Object.entries(d).map(([k, v]) => `${k} ${v.join(" ")}`).join("; ");
}
```
O `next.config.ts` troca a constante pela chamada; o `htaccess.modelo` troca a linha 38 por `__POLITICA__`, que o `gerar-htaccess.mjs` preenche; e, no estático, acrescenta os tipos que os blocos pedem: `AddType application/wasm .wasm` (o Rive pede o tipo certo para a compilação em fluxo [V, a documentação do Rive]), `AddType application/vnd.apple.mpegurl .m3u8` e `AddType video/mp4 .m4s`. No modo servidor, o tipo do `.wasm` servido de `public/` se confere no protocolo de risco [I].

**3. O caminho local de cada técnica** (na seção 5.4, junto dos blocos): `useGLTF(caminho, "/draco/")` e `KTX2Loader.setTranscoderPath("/basis/")`, com os arquivos copiados do `three/examples/jsm/libs/` para `public/`; `RuntimeLoader.setWasmUrl("/rive/rive-<versão>.wasm")`, com a versão no nome, igual à do pacote [V, a documentação do Rive]; `setWasmUrl("/lottie/dotlottie-player.wasm")` antes de qualquer animação, e o `DotLottieWorker.setWasmUrl` para o *worker* [V]; o `hls.js` na versão ESM, com `workerPath: "/hls/hls.worker.js"`, e o vídeo nativo (`<video src="….m3u8">`) no Safari, que toca HLS sem MediaSource. O `hls.js` não está na lista aprovada (`13`, seção 10.0): entra pela seção 9, com o pedido.

**4. A pista na régua** (`regua.mjs`, onde a violação se registra): cada violação sai com o bloco que falta, por um mapa do `blockedURI` e da diretiva: `wasm-eval` → "o WASM (Rive, dotLottie, Draco, KTX2, Meshopt): o bloco `wasm` em `politica.json`"; `blob:` em `worker-src` ou `script-src` → `worker-blob`; `blob:` em `img-src` ou `connect-src` → `imagem-blob`; `blob:` em `media-src` → `video-fluxo`; um domínio de fora → "pedido a outro domínio: sirva o arquivo do próprio site (`15-desempenho.md`, seção 5.12)" [I: o texto exato do `blockedURI` de cada navegador, a conferir na autoconferência].

**5. A autoconferência** (`qualidade/regua/autoconferencia-politica.mjs`, com a página `autoconferencia-politica.html`): um servidor `node:http` local serve a página com o cabeçalho da política de cada caso, e a página roda cinco sondas: `WebAssembly.compile` de um módulo mínimo (`0x00 0x61 0x73 0x6d 0x01 0x00 0x00 0x00`); um `Worker` de `Blob` que responde; o mesmo *worker* compilando o WASM; `fetch` e `<img>` de uma imagem em `blob:`; um `MediaSource` ligado a um `<video>` por `blob:`. Os casos: (a) a política da base: as cinco reprovam, cada uma com a pista certa; (b) a base com os quatro blocos: as cinco passam, sem violação; (c) cada bloco sozinho: só a sua sonda passa; (d) `montarPolitica` com um bloco desconhecido: erro; (e) nenhuma política montada tem `http` fora do `frame-ancestors`. Roda no Chrome como porta, e no Firefox e no WebKit do Playwright como aviso (o piso de navegadores de `13`, seção 1). Entra na lista do `portar-regua.mjs` e no README da régua.

- **Por que melhora:** a técnica liberada em 08.11.2026 (o Rive, o Lottie, o 3D comprimido, o vídeo em fluxo) passa a funcionar no primeiro site, com a causa da falha dita pela régua; o `next.config.ts` e o `.htaccess` deixam de divergir. Corta horas de depuração por site e o risco de afrouxar a política à mão (o `'unsafe-eval'` posto "para funcionar"). Sobe a criatividade (a peça-assinatura em Rive ou em 3D, a capa de vídeo); a ficha da troca (o bloco com a razão no `decisoes.md`).
- **Referência premiada:** os Sites do Dia de saúde com 3D lidos no estudo (Vibrant Wellness, demophorius, Moooor) [V, em `../2026-11-10-percepcao-premium/04-percepcao-e-lacunas.md`, B0.1]; 15 dos 20 Sites do Dia de 20.10 a 08.11.2026 com Three.js ou WebGL [V, em `esteira/09-movimento.md`, seção 7].
- **Conformidade:** nenhum domínio novo (a régua, bloco 5: zero pedido externo, falha); nenhum `'unsafe-eval'`; a política continua o primeiro freio; o registro de cada bloco no `decisoes.md` do site, com a razão (`13`, seção 3.8, regra 3).
- **Custo e risco:** médio (a ferramenta, a autoconferência e a pista); dela dependem T1, T19 e L3; mede-se a autoconferência nos três navegadores e o primeiro site com cada técnica, sem violação.
- **Decisão de:** o condutor

### L2 · As peças de base das técnicas liberadas

- **Frente:** movimento e técnica · **Gravidade:** média · **Natureza:** escolha do Atlas
- **Onde:** `tecnicas/` (pasta nova do kit, no molde de `gestos/`, com `README.md`); `base/components/ilhas/controle-do-movimento.tsx` (vindo de `gestos/components/ilhas/`); `base/ferramentas/unicidade.mjs` (o que conta como fábrica); `esteira/09-movimento.md`, seção 15 (cada receita aponta a sua peça); `esteira/13-tecnologia-e-estrutura.md`, seção 10.0 (a frase "Nenhum entra na base")

#### Antes
[lacuna: não existe] O mais próximo: "Nenhum entra na base, salvo o `sharp` [...]: cada site leva só o que usa." (`13`, seção 10.0); a base traz em `components/ilhas/` só `ao-topo`, `entrada-da-pagina`, `menu-celular`, `navegacao` e `revelacao`; a unicidade desconta "o que é de fábrica (a base do kit)" (`base/ferramentas/unicidade.mjs`, cabeçalho). Cada site reescreve em código o que a `09`, seção 15, descreve em prosa, e o esqueleto levado de um site a outro conta como cópia.

#### Depois
**1. A pasta `producao/tecnicas/`**, como `gestos/`: peças copiadas só pelo site que as usa, cada uma com o pacote da lista aprovada que pede, instalado no site (a base continua sem as dependências e compila). Cada peça tem o seu teste em `node:test` para a parte pura (as condições), e o `README.md` diz o passo a passo, como o de `gestos/`.

| Arquivo | O que faz | O pacote (lista de `13`, seção 10.0) | A receita |
|---|---|---|---|
| `tecnicas/components/ilhas/cena-3d.tsx` | A ilha da cena: recebe `reserva` (o pôster, do servidor) e `carregar` (o `import()` da cena do site); aplica os quatro casos de carga de T22; monta o `<Canvas dpr={[1, 2]}>` com o `PerformanceMonitor`; troca o `frameloop` para `"never"` com `ambiente-pausado` na `<html>` (um `MutationObserver`) e com `data-fora` (um `IntersectionObserver`), e para `"demand"` com uma renderização só quando o movimento é reduzido (a `aoMudarOMovimento`); na `webglcontextlost`, volta à reserva; com `saveData`, não carrega | `three`, `@react-three/fiber`, `@react-three/drei` | `09`, seções 7 e 15.5; os blocos de L1 |
| `tecnicas/lib/carga.ts` | A função pura `quandoCarregar({ posicao, gesto, saveData })` → `"ocioso" \| "perto" \| "intencao" \| "nunca"`, com teste | — | T22 |
| `tecnicas/components/ilhas/inercia.tsx` | O provedor do Lenis: só com `(pointer: fine) and (prefers-reduced-motion: no-preference)`; `anchors: true`; ouve o `EVENTO_ANCORA` (`lib/ancoras.ts`) e rola pelo `lenis.scrollTo`; desliga-se pela `aoMudarOMovimento`; ligado ao `gsap.ticker` quando há GSAP; o `data-lenis-prevent` posto no `<dialog>` do menu | `lenis` | `09`, seção 15.3 (com o quadro "DEPENDE DOS SÓCIOS" de T3) |
| `tecnicas/lib/cena-presa.ts` | `criarCenaPresa(elemento, montar)`: o `gsap.matchMedia()` com `{ animar: "(prefers-reduced-motion: no-preference) and (min-height: 640px)", soltar: "(prefers-reduced-motion: reduce), (max-height: 639.98px)" }` (a tela baixa e o zoom de 200% soltam a cena) e a classe `movimento-reduzido` da ilha; o `useGSAP` para desfazer | `gsap`, `@gsap/react` | `09`, seções 15.1 e 15.2 |
| `tecnicas/components/ilhas/video-de-ambiente.tsx` | O `<video muted playsInline loop preload="none" poster>`, que só toca à vista, sem `saveData`, sem movimento reduzido e sem `ambiente-pausado`; o pôster fica nos três últimos | — | `08-imagem-e-fotografia.md`, seção 9; `09`, seção 15.6 |
| `tecnicas/components/ilhas/animacao-rive.tsx` | O Rive com o WASM local (`RuntimeLoader.setWasmUrl`), parado fora da tela, na pausa e no quadro final com movimento reduzido | `@rive-app/react-canvas` | `09`, seção 15.6; L1 |

**2. O `ControleDoMovimento` vai para a base** (`base/components/ilhas/controle-do-movimento.tsx`): não tem dependência, e toda técnica de `tecnicas/` o pede (a pausa, a `aoMudarOMovimento`). O `gestos/` passa a apontar para ele.

**3. A unicidade desconta a fábrica inteira:** em `base/ferramentas/unicidade.mjs`, a linha 66 passa a juntar `producao/base`, `producao/gestos` e `producao/tecnicas`; o comentário do cabeçalho diz "a base, os gestos e as técnicas do kit". O esqueleto da técnica não conta como cópia; o desenho do site (a cena, as cores, a coreografia) continua contando.

**4. Na `13`, seção 10.0**, a frase vira: "Nenhum pacote entra na base [...]; as peças que os usam ficam em `tecnicas/`, copiadas pelo site que as usa". Cada receita da `09`, seção 15, ganha a linha "A peça: `tecnicas/…`".

**5. A prova de cada peça:** uma página de teste por técnica, medida uma vez pela régua dos quadros e pela régua dos blocos no kit, antes de a peça valer (a calibração com as técnicas é a lacuna L12, fora deste lote).

- **Por que melhora:** a técnica premiada sai em horas, e não em dias, com a acessibilidade já embutida (a pausa, o reduzido, o teclado), e a direção gasta o tempo no desenho da cena, e não no esqueleto. Sobe a criatividade e o design (as cenas coreografadas, a peça-assinatura); a base como andaime (`19-o-padrao-atlas.md`, seção 8.1), agora também para a técnica, sem virar forma: a unicidade continua contando o mundo da marca.
- **Referência premiada:** South Cliff Dental, Menção Honrosa do Awwwards, 16.06.2026: a cena 3D que se arrasta e o `prefers-reduced-motion` no CSS, "o único" dos nove lidos [V, em `esteira/19-o-padrao-atlas.md`, seção 4.1]: a peça já nasce com o que o premiado tem de raro.
- **Conformidade:** a pausa do que se move por mais de 5 s (WCAG 2.2.2; NBR 17225, 5.15.1); a versão reduzida de toda técnica (2.3.3, adotado); o teclado e a âncora com a inércia; o zoom de 200% e o reflow (1.4.10) na cena presa; nada de terceiros (L1); as licenças da lista aprovada, relidas no ato.
- **Custo e risco:** médio a grande (seis peças, os testes e as páginas de prova); depende de L1 (a política), de T22 (a carga) e de T3 (a inércia, decisão dos sócios); mede-se cada página de prova na régua dos quadros (celular 4× e mesa) e o `npm run unicidade` de dois sites com a mesma peça.
- **Decisão de:** o condutor

### L3 · A transição de página com saída: a receita e o pacote, medidos

- **Frente:** movimento e técnica · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `esteira/09-movimento.md`, seção 15.4 (a receita) e seção 8 (a remissão); `esteira/13-tecnologia-e-estrutura.md`, seção 3.7, regra 4 (a exceção) e seção 10.0 (a linha nova); `tecnicas/components/ilhas/transicao-de-pagina.tsx` (novo, com L2); `componentes/catalogo.md`, seção 9 (a entrada do `next-transition-router`)

#### Antes
[lacuna: não existe] O mais próximo: "A entrada por CSS da base continua (seção 8). [...] A transição com a assinatura (a cortina na cor da marca, a ficha que vira) entra em todo plano, onde a direção a desenha, com a régua dos quadros aprovando a navegação. Com movimento reduzido, 0 s." (`09`, seção 15.4); "a troca de página é a **entrada por CSS** [...] e a que sai some de uma vez" (`13`, seção 3.7, regra 4). A técnica está liberada no texto e não tem mecanismo: nenhuma receita, nenhum pacote na lista, nenhuma medida.

#### Depois
**1. O pacote candidato:** `next-transition-router` 0.2.11, **MIT**, de Ismael Martínez; "Exclusively to be used with Next.js App Router (v14.0.0 or higher)"; "the bundle size is less than 8 KB"; "If JavaScript is disabled, the router's accessibility is not compromised"; o modo `auto` "intercepts click events on internal links, except anchor links", e `data-transition-ignore` exclui um vínculo; o `leave` recebe `(next, from, to)` e pode devolver a função de limpeza; "This project is currently in Beta" [V, o README no npm e no GitHub, lido em 10.11.2026]. A última versão é de 02.06.2025 [V]. A compatibilidade com o Next 16.4 e o React 19.2 não está declarada [NV]: confere-se no protocolo de risco antes do primeiro uso. Entra na `13`, seção 10.0, como linha nova, com o cuidado "beta, parado desde 06.2025; a peça `tecnicas/…/transicao-de-pagina.tsx`; a régua dos quadros na navegação".

**2. A receita** (texto novo de `09`, seção 15.4, depois do parágrafo de hoje):

> **A transição com saída (a cortina, a ficha que vira).** A peça `tecnicas/components/ilhas/transicao-de-pagina.tsx`, no `app/layout.tsx`, por fora do `template.tsx` e da caixa da entrada:
> 1. **A cortina mora no layout:** um `<div aria-hidden="true">` fixo, de tela cheia, na cor da marca (ou com a matéria do mundo da marca), em `transform` (fora da tela) e com `pointer-events: none`; nada fixo dentro da caixa da página (`13`, seção 3.7, regra 4). O cabeçalho fica acima dela, parado.
> 2. **A saída cobre a tela:** no `leave`, a cortina entra pela Web Animations API, em `transform` (e `opacity`, se a direção pedir), com o token da entrada do tamanho T (300 ms no celular, 400 ms na mesa, `09`, seção 16) e a curva `entrada` de `lib/movimento.ts`; no fim, `next()`. A limpeza devolvida cancela a animação, para que o segundo clique durante a saída valha (a conferir no protocolo: se o pacote o ignora, a peça própria do item 5).
> 3. **O roteador troca a página por baixo da cortina:** o commit acontece com a tela coberta; a pré-busca do `<Link>` continua.
> 4. **A entrada descobre a tela:** no `enter`, depois de dois quadros (`requestAnimationFrame` duas vezes), a cortina sai pela curva `saida`, em 300 ms; no fim, `next()` (no exemplo do pacote, dentro de `startTransition`). A entrada da página nova pela caixa do `template.tsx` não soma: com a cortina, a caixa entra sem deslocamento.
> 5. **Nada faz esperar:** o tempo da cortina antes do commit fica em até 300 ms; pelo teclado (o Enter num vínculo; `event.detail === 0` no clique), a troca é imediata, sem cortina; com movimento reduzido (a `prefereMenosMovimento` do `ControleDoMovimento`), o `leave` chama `next()` na hora.
> 6. **O anúncio e o foco** ficam com o Next (o anunciador de rota); a cortina nunca recebe foco.
> 7. **A medida:** a régua dos quadros, gesto `navegacao`, no celular 4× e na mesa, em duas sessões (`15-desempenho.md`, seção 2.4); a porta da navegação com a cortina cobrindo o commit é decisão dos sócios (T2, item 4). A gravação da tela a 60 quadros, à mão, confirma que nenhum quadro mostra a página velha e a nova ao mesmo tempo sem a cortina.

Na `13`, seção 3.7, regra 4, acrescenta-se: "A transição com saída, quando a direção a desenha, é a de `09-movimento.md`, seção 15.4; a entrada por CSS continua a de todo site sem ela." Na entrada do catálogo, o cuidado "Transição com a assinatura é do Completo [C]" sai (T11), e entra "a receita de `09`, seção 15.4".

**3. O esqueleto da peça:**
```tsx
"use client";
// tecnicas/components/ilhas/transicao-de-pagina.tsx — a cortina que cobre a troca de página (09-movimento.md, seção 15.4).
import { TransitionRouter } from "next-transition-router";
import { useRef } from "react";
import { prefereMenosMovimento } from "@/components/ilhas/controle-do-movimento";
import { curva } from "@/lib/movimento";

const bezier = (c: readonly number[]) => `cubic-bezier(${c.join(", ")})`;
const celular = () => matchMedia("(width < 64rem)").matches;
let viaTeclado = false;
if (typeof window !== "undefined") addEventListener("click", (e) => (viaTeclado = e.detail === 0), true);

export function TransicaoDePagina({ children }: { children: React.ReactNode }) {
  const cortina = useRef<HTMLDivElement>(null);
  return (
    <TransitionRouter
      auto
      leave={(next) => {
        const c = cortina.current;
        if (!c || viaTeclado || prefereMenosMovimento()) return next();
        const a = c.animate([{ transform: "translateY(100%)" }, { transform: "translateY(0)" }],
          { duration: celular() ? 300 : 400, easing: bezier(curva.entrada), fill: "forwards" });
        a.onfinish = () => next();
        return () => a.cancel();
      }}
      enter={(next) => {
        const c = cortina.current;
        if (!c || c.getAnimations().length === 0) return next();
        let b: Animation | undefined;
        requestAnimationFrame(() => requestAnimationFrame(() => {
          b = c.animate([{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }],
            { duration: 300, easing: bezier(curva.saida) });
          b.onfinish = () => { c.getAnimations().forEach((x) => x.cancel()); next(); };
        }));
        return () => b?.cancel();
      }}
    >
      {children}
      {/* O transform inline, e não o translate-y-full do Tailwind 4 (que usa a propriedade translate e se somaria ao da animação). */}
      <div ref={cortina} aria-hidden="true" style={{ transform: "translateY(100%)" }}
        className="fixed inset-0 z-40 pointer-events-none bg-primary" />
    </TransitionRouter>
  );
}
```

**4. A morfose de um par só** (a lista que vira o detalhe) fica fora desta receita: é o T2, item 3, com `document.startViewTransition` na mesma página e a medida própria.

**5. Alternativa:** a mesma peça sem pacote, com ~70 linhas: a ilha intercepta o clique em `a[href^="/"]` (sem âncora, sem `target`, sem tecla modificadora), anima a cortina, chama `router.push` e descobre a tela quando o `usePathname` muda; vale se o pacote falhar no Next 16.4 ou não deixar o segundo clique valer.

- **Por que melhora:** a passagem de página vira a assinatura que atravessa o site (a cortina na cor da marca, a regra 5 de `19-o-padrao-atlas.md`, seção 4.2), com o mecanismo pronto e medido, em vez de proibida pelo silêncio. Sobe o design e a criatividade; o mundo da marca na "passagem de página" (a tabela de `19`, seção 3); o momento de cada página; os tokens de movimento.
- **Referência premiada:** Tengile Malamala, Site do Dia do Awwwards, 03.10.2026: "o oliva é o fundo do rodapé, a cortina entre páginas e o estado ativo" [V, em `esteira/19-o-padrao-atlas.md`, seção 4.1]; a cortina que cobre a troca é o que esta receita permite.
- **Conformidade:** com movimento reduzido, a troca imediata (2.3.3, adotado); o teclado sem espera; sem script, os vínculos comuns ("the router's accessibility is not compromised"); nada pisca (a cortina não vai e volta em menos de 600 ms: 300 ms + o commit + 300 ms); o foco e o anúncio da rota intactos; a licença MIT com o aviso no `decisoes.md`.
- **Custo e risco:** médio; depende de L1 (nada), de L2 (a pasta `tecnicas/`) e de T2, item 4 (a porta da navegação, decisão dos sócios); mede-se a régua dos quadros na navegação, em duas sessões, contra a entrada por CSS de hoje, em A/B intercalado (`qualidade/08-desempenho.md`, seção 11, item 4).
- **Decisão de:** o condutor (o pacote na lista e a receita); os sócios (a porta da navegação com a cortina, T2)

### L4 · A medida no aparelho real com ferramenta

- **Frente:** movimento e técnica · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `qualidade/regua/quadros.mjs` (a opção `--aparelho=android`, o contexto, o critério em ms e o tempo de GPU); `qualidade/02-regua.md`, seção 12 ("O que ela não vê" e uma tabela de perfil nova); `qualidade/08-desempenho.md`, seções 8 e 11, item 7; `esteira/15-desempenho.md`, seção 2.4

#### Antes
[lacuna: não existe] O mais próximo: "Antes da publicação, o site é aberto em **dois aparelhos reais** [...]: um Android intermediário, no Chrome, pela depuração remota (`chrome://inspect`)"; "*Quais aparelhos:* um Android intermediário e um iPhone dos sócios, ou emprestados [NV]" (`08-desempenho.md`, seção 8); "Até 28.10.2026, nenhum site do Atlas passou a régua dos quadros num aparelho real" (seção 11, item 7); "O estrangulamento do DevTools freia só a linha principal: a rasterização, a GPU e o compositor rodam na velocidade da máquina" (`02-regua.md`, seção 12). O que pesa na GPU (o shader de tela cheia, a refração, o `backdrop-filter`) passa no laboratório e trava no celular, e o aparelho real é uma lista marcada à mão.

#### Depois
**1. A régua dos quadros no Android, pela mesma conta.** `quadros.mjs` ganha `--aparelho=android`, pelo suporte do Playwright ao Chrome do Android: "Android device or AVD Emulator", "ADB daemon running and authenticated", "Chrome 105 or newer installed on the device", "'Enable command line on non-rooted devices' enabled in `chrome://flags`"; `_android.devices()` e `device.launchBrowser()`, que "returns its persistent context" [V, a documentação do Playwright; "experimental"]. O que muda no código:
- `medir()` recebe uma fábrica de contexto (`abrirContexto`), em vez de chamar `navegador.newContext` (o contexto do Android é persistente: abre-se uma página nova por medida, e a anterior se fecha);
- o site do Mac chega ao aparelho por `adb reverse tcp:3100 tcp:3100` (o aparelho abre `http://localhost:3100`, sem expor a máquina à rede);
- sem estrangulamento de CPU (a CPU é a do aparelho) e sem emulação de tela;
- os gestos pelo CDP, como no perfil `celular4` (o `Input.synthesizeScrollGesture` e o toque) [I: a conferir no aparelho, no primeiro uso].

**2. O critério em milissegundos, a 60 Hz fixos.** O aparelho de 90 ou 120 Hz mudaria a batida (a 120 Hz, 3 batidas são 25 ms). A tela se fixa em 60 Hz nas configurações do aparelho, e a ferramenta recusa a medida se o vsync medido (a função já o mede: `analisar`, `vsync`) sair de 16,7 ± 0,5 ms. O critério do perfil `android` é o do `celular4`: ≥ 95% em dia, p95 de 1 batida, pior de 3.

**3. O tempo de GPU, como aviso.** Com `extras.categorias` acrescido de `gpu` e `viz` (já coletáveis, `02-regua.md`, seção 12), a ferramenta soma, por quadro, a duração das tarefas do processo da GPU e relata o p95; **aviso** acima de 12 ms (a folga de um quadro de 16,7 ms, descontado o compositor) [I: o nome dos eventos de GPU no rastro e o limiar, a calibrar no primeiro aparelho]. Vale no perfil `android` e também na mesa, onde ao menos aponta a peça que pesa na GPU.

**4. O protocolo** (texto novo de `08-desempenho.md`, seção 8): o aparelho registrado (o modelo, o processador, o Android, o Chrome); a bateria acima de 50%, a economia de energia desligada, o brilho fixo, a tela a 60 Hz, "Permanecer ativo" ligado; três vezes por célula, com 60 s de pausa entre elas (o calor); as páginas com cena de shader, 3D, refração, máscara, `backdrop-filter` ou vídeo, nos gestos que elas têm. O iPhone continua à mão, no Safari do Mac (Desenvolver, a linha do tempo "Rendering Frames"), com a gravação da tela [I: o nome do painel, a conferir no Safari instalado], porque o WebKit do Playwright não é o Safari do aparelho.

**5. A porta.** Proposta aos sócios: no perfil `android`, **porta** para toda página com cena de GPU (a lista do item 4), antes do rascunho e da publicação; **aviso** para as outras. O aparelho de referência: um Android intermediário de 2024 ou 2025 (a classe de processador e a memória escritas na seção 8), comprado ou designado, e o mesmo em todos os sites, para que as medidas se comparem.

- **Por que melhora:** a técnica que pesa na GPU (o fundo de shader, a refração, o vidro, a máscara) passa a ter prova no aparelho em que o visitante a vê, e não fica nem cortada por medo nem publicada às cegas. Sobe a usabilidade e o design no celular, onde vem a maior parte do tráfego de serviço local (`../2026-11-10-percepcao-premium/00-relatorio.md`, recomendação 11); medido, não estimado; os 60 quadros pela qualidade, nunca pela retirada (`09-movimento.md`, seção 7, condição 3).
- **Referência premiada:** —
- **Conformidade:** nada muda para quem visita; a medida roda contra o build local (nenhum dado de visitante); o `adb reverse` só na máquina do Atlas.
- **Custo e risco:** médio (a ferramenta) e a compra ou a designação do aparelho; depende de T4 (as outras melhorias da régua: o pé da tela, a origem dos 95%); o suporte do Playwright ao Android é experimental, e o protocolo de risco confere o primeiro uso; mede-se a mesma página no `celular4` e no `android`, três vezes, para saber quanto o laboratório erra.
- **Decisão de:** os sócios (a porta no aparelho real e o aparelho de referência); o condutor (a ferramenta)
