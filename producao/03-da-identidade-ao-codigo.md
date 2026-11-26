---
tipo: regra
estado: vigente
atualizado: 2026-11-10
descricao: "A esteira diz o que decidir na direção de arte (`producao/esteira/04` a `09`, `11`)."
---

# 03 · Da identidade ao código

> **Para que serve.** A esteira diz **o que** decidir na direção de arte (`producao/esteira/04` a `09`, `11`). Este documento diz **como a direção se desenha com os mesmos tokens do site** (o caderno em HTML, a seção 0) e **onde cada decisão entra no código** da base: tokens, escala, fontes, forma, ícone, gesto e movimento. Traz as ferramentas que conferem antes de construir e a conferência de fidelidade às telas aprovadas. O código segue as telas, e não um texto.
>
> **Quando ler.** Na etapa 4, para montar o `app/identidade.css` e o caderno que as telas-chave usam (seções 0 a 6); e depois da aprovação do caderno, na etapa 6, para levar as telas aos componentes e conferir a fidelidade (seções 1, 3 e 8).
>
> **Atualizado em:** 08.11.2026, na reforma da esteira pedida pelo condutor (Matheus Castro Oliveira de Luna Garcia): o caderno da direção em HTML, com o mesmo `app/identidade.css` do site (seção 0; a compilação e a exportação testadas em 08.11.2026); a aprovação por telas desenhadas, e não pela base repintada (seção 1); a escala por papéis, que o projeto gera da direção (seção 3); a forma, a cor e o degradê da direção (seções 2 e 5); os ícones da interface (seção 6.1); o movimento por quantidade, e não por plano (seção 7). Revisto no mesmo dia, na integração 5 (`producao/estudos/2026-11-08-integracao-5-codigo.md`): a base passou a trazer o `exportar-direcao.mjs`, a escala gerada de `app/escala.ts`, o h1 único e a grade (seções 0 e 3), e o `fotografar.mjs` a dpr 2 e 3 (seção 8). Revisto de novo em 08.11.2026, na integração 6 (`producao/estudos/2026-11-08-integracao-6-voz-e-fidelidade.md`): a conferência de fidelidade das âncoras virou a ferramenta `ferramentas/conferir-fidelidade.mjs`, com autoteste (seção 1, item 8; as âncoras e a janela de cada tela, seção 0). Antes, 08.10.2026.

---

## 0. O caderno da direção em HTML

**Regra.** A direção de arte se desenha em HTML e CSS, no navegador, com os **mesmos tokens e as mesmas fontes do site** (`producao/esteira/04-direcao-de-arte.md`, passos 5 e 6.1 a 6.4). O caderno não é código do site: não vai ao ar, não entra em `app/` e não depende da construção. É a única via sem conta, sem limite e com o mesmo CSS do site; e é o que a abeto, Site do Ano 2024 no Awwwards, descreve: o desenho "directly in the browser" (https://www.awwwards.com/igloo-inc-case-study.html) [V].

**Os arquivos:**

| Arquivo | O que é | Onde fica |
|---|---|---|
| `direcao/caderno.html` | O caderno inteiro: uma `<section class="tela" data-tela="<nome>">` por página (a capa, a imersão, a estratégia, as rotas, os style tiles, as telas-chave, o sistema, o protótipo em quadros, a medida, as perguntas) | Na raiz do site, com o git |
| `direcao/caderno.css` | Importa o `app/globals.css` do site (que traz o Tailwind, o `app/identidade.css`, o `app/escala.css` e os tokens por função), declara as fontes do site e a página de 1440 × 900 | Idem |
| `direcao/miniaturas.html` | As folhas de contato das miniaturas em cinza da N3 (desde 10.11.2026, G2): doze por folha de 1440 × 900, cada uma a tela desenhada na medida real e reduzida a 320 × 200, com `data-conceito` e `data-tipo-de-capa`; exportadas por `npm run direcao -- --caderno=miniaturas.html` (`producao/esteira/04-direcao-de-arte.md`, passo 4) | Idem; o `novo-site` copia o modelo (`producao/esteira/modelos/miniaturas.html`) |
| `direcao/prancha/<rota>-<tela>.svg` | A prancha livre da capa e da cena-chave de cada rota, fora da grade, em SVG aberto no navegador (ou no Penpot local, se o teste o aprovar), traduzida depois para o caderno (desde 10.11.2026, F1; `producao/esteira/04-direcao-de-arte.md`, passo 6.1) | Idem; o PNG a 2880 × 1800, em `material/direcao/prancha/` |
| `direcao/emergentes.json` | O registro das melhorias emergentes da construção, uma entrada por âncora (o eixo, os votos nas duas ordens, a data, os PNG de antes e de depois), que a conferência de fidelidade lê com `--emergentes` (desde 10.11.2026, G11; seção 1, item 8) | Idem |
| `direcao/rota-a.css`, `rota-b.css`… | Os tokens de cada rota, antes da escolha (por cima dos do site); a rota escolhida passa a `app/identidade.css` | Idem |
| `direcao/caderno.compilado.css` | O CSS compilado pelo Tailwind, que o HTML carrega | Idem (gerado; pode ir ao `.gitignore`) |
| `ferramentas/exportar-direcao.mjs` | Compila o CSS e exporta os PNG e o PDF (`npm run direcao`) | Na base, desde 08.11.2026 (num site anterior, copie-o de `producao/base/ferramentas/`) |
| `material/direcao/` | O PDF do caderno e os PNG a dpr 2 | Fora do git: levam as fotos do cliente |

**O `direcao/caderno.css`** (testado em 08.11.2026 com a base: o `h1` com a classe da escala deu o valor do token a 1440 px, a cor por função saiu do token e a fonte do site carregou):

```css
/* direcao/caderno.css — o caderno da direção: os mesmos tokens do site, compilados pelo mesmo Tailwind. */
@import "../app/globals.css";
@source "./"; /* as classes do caderno entram na compilação */
/* As fontes do site: no site, o next/font as carrega; no caderno, o @font-face, com os mesmos arquivos. */
@font-face { font-family: "Titulo do site"; src: url("../app/fontes/titulo.woff2") format("woff2"); font-weight: 400 700; font-display: block; }
@font-face { font-family: "Texto do site"; src: url("../app/fontes/texto.woff2") format("woff2"); font-weight: 400 700; font-display: block; }
:root { --font-titulo: "Titulo do site"; --font-texto: "Texto do site"; }
@page { size: 1440px 900px; margin: 0; }
html, body { margin: 0; }
.tela { width: 1440px; height: 900px; break-after: page; overflow: hidden; position: relative; }
```

**Por que compilar.** O `app/escala.css` e o `app/identidade.css` guardam a escala e a forma dentro do `@theme`, que só existe depois do Tailwind: carregado direto no navegador, o caderno perde a escala e as cores por função. Compilado pelo mesmo `@tailwindcss/postcss` da base, o caderno usa as mesmas classes do site (`text-h1`, `bg-background`, `grade`).

**O `ferramentas/exportar-direcao.mjs`** (na base desde 08.11.2026; a receita que estava aqui, testada pela integração 1, virou a ferramenta, testada de novo pela integração 5: `producao/estudos/2026-11-08-integracao-5-codigo.md`, seção 1.5):

```bash
npm run direcao                                  # direcao/caderno.html → material/direcao/<tela>@2x.png (2880 × 1800) e caderno.pdf
npm run direcao -- --celular                     # direcao/caderno-celular.html, a 390 × 844 e densidade 3
npm run direcao -- --servir=3620                 # e deixa o caderno servido, para a conferência da escala (abaixo)
```

- **O que faz:** compila o `direcao/caderno.css` pelo mesmo `@tailwindcss/postcss` do site (o `caderno.compilado.css`); abre o caderno no Chrome **por um servidor local, só em 127.0.0.1**, com a raiz do site; rola até o alto de cada `<section class="tela" data-tela="<nome>">` e grava `<nome>@2x.png`; grava o caderno inteiro em PDF, uma tela por página (o `@page` e a `.tela` do caderno nas mesmas medidas). Avisa se o `app/escala.css` não confere com o `app/escala.ts`.
- **Quando falha:** sem tela, com dois `data-tela` iguais, com a tela de outro tamanho que a página, com o PDF de outro número de páginas.
- **Por que o servidor, e não o `file://`:** no `file://`, o Chrome trata cada arquivo como origem própria, e a conferência da escala não lê as folhas: ela dizia "nenhum token --text-*" e aprovava sem conferir (teste de 08.11.2026). **Por que a janela, e não a foto do elemento:** a foto do elemento saía com uma faixa do fundo da página no pé da segunda tela em diante, deslocada pelo `scroll-padding-top` do site.
- **Sem dependência nova:** o `postcss`, o `@tailwindcss/postcss` e o `playwright` já estão no site (a base os traz).

**As telas-chave, no caderno:**
- desenhadas na grade de 12 colunas, com os papéis da escala (seção 3) e as cores por função; nenhum tamanho escrito à mão;
- com as fotos reais, recortadas para cada moldura, e o texto do rascunho da estratégia;
- **um `data-ancora` em cada bloco** (`capa-titulo`, `capa-foto`, `cena-2`), que o site repete: é a base da conferência de fidelidade (seção 1, item 8). Cada nome, uma vez por tela e uma vez por página;
- **a página de cada tela-chave** no `<section class="tela">`: `data-pagina="/consulta"`. A tela que mostra uma cena mais abaixo da página leva também `data-origem="<âncora>"`, a âncora que fixa a altura da janela (a cena inteira, por exemplo `cena-2`). As páginas do caderno que não são tela de uma página (a capa, a estratégia, o sistema) não levam `data-pagina`;
- a conferência da escala roda sobre elas antes da aprovação, com o caderno servido (`npm run direcao -- --servir=3620`, noutro terminal): `node ferramentas/regua/conferir-escala.mjs --base=http://127.0.0.1:3620/direcao --pagina=/caderno.html` (`producao/esteira/05-tipografia.md`, seção 6.0). Pelo `file://`, ela não lê as folhas e não confere.

**O desenho livre** (uma colagem, um recorte de foto, a peça-assinatura) vem antes do caderno, na prancha livre de cada rota, em SVG livre ou no Penpot auto-hospedado, quando o protocolo de teste dele o aprovar (`producao/claude/ferramental.md`, seção 4), e se traduz para o caderno preservando o gesto (desde 10.11.2026, F1; `producao/esteira/04-direcao-de-arte.md`, passo 6.1). **O Figma** é espelho opcional das telas aprovadas (REVISTO em 08.11.2026, pelo condutor).

**O que o caderno não faz:** não usa componente do site, não importa nada de `app/` além do CSS e das fontes, e não se publica. A página da base repintada nunca se mostra como direção.

## 1. A ordem

1. **O caderno da direção aprovado, antes do código do site:** as telas-chave e o sistema (`producao/esteira/04-direcao-de-arte.md`, passos 1 a 6.4). O `app/identidade.css` e as fontes nascem na direção, porque as telas os usam (seções 0, 2, 3 e 4), e vêm prontos dela.
2. **Os tokens** em `app/identidade.css` e `npm run paleta` (seção 2), na rota escolhida.
3. **A escala** pelos papéis (seção 3).
4. **As fontes** (seção 4).
5. **A forma** (seção 5).
6. **O ícone**, os derivados e os ícones da interface (seção 6).
7. **O gesto e o movimento do roteiro aprovado** (seção 7).
8. **A conferência de fidelidade** (na etapa 6, a cada página):
   - `npm run build`, e `npm run estatico` (ou o servidor) noutro terminal;
   - cada página construída, a 1440 × 900 e a dpr 2, ao lado da tela-chave aprovada e sobre ela, a 50% de opacidade;
   - **as âncoras:** cada `data-ancora` da tela existe no site, na mesma caixa (x, y, largura e altura), com a tolerância de 8 px ou de 2% da tela, e com a mesma família e o mesmo tamanho, pela ferramenta abaixo (`npm run fidelidade`);
   - a conferência da escala sem falha (seção 3);
   - o que divergir segue uma de duas vias (REVISTO em 10.11.2026, pelo condutor; correção P7): **o desvio** (a construção não alcançou a tela, ou mudou um invariante da direção: o conceito, a paleta e os papéis da cor, o tom, a foto, o texto, as famílias e a escala, o mapa de valor, a peça-assinatura, a lista "Decidido") vai ao condutor antes de ficar; **a melhoria emergente** (a interação, a composição a 1920 px, o ritmo da rolagem, o detalhe de um estado, sem tocar os invariantes) entra se a comparação às cegas a preferir nas duas ordens, por dois dos três críticos, e o condutor a confirma ou desfaz em lote na porta da mesa (`01-roteiro-da-sessao.md`, etapa 6, N6, itens 6 e 8; o registro e a opção da ferramenta são a lacuna G11). A família e o tamanho da letra nunca viram emergente: a escala é do sistema.

   **A conferência das âncoras:** `ferramentas/conferir-fidelidade.mjs` (na base desde 08.11.2026; num site anterior, copie-o de `producao/base/ferramentas/`), com o build servido:

   ```bash
   npm run fidelidade -- --base=http://localhost:3100                               # o mesmo, pelo script da base
   node ferramentas/conferir-fidelidade.mjs --base=http://localhost:3100            # as telas da mesa, a 1440 × 900
   node ferramentas/conferir-fidelidade.mjs --base=http://localhost:3100 --tela=inicio-capa
   node ferramentas/conferir-fidelidade.mjs --celular --base=http://localhost:3100  # o caderno-celular.html, a 390 × 844
   node ferramentas/conferir-fidelidade.mjs --autoteste                             # a própria ferramenta, nas páginas sintéticas
   node ferramentas/conferir-fidelidade.mjs --base=http://localhost:3100 --emergentes   # com as melhorias emergentes de direcao/emergentes.json
   ```

   - **A melhoria emergente** (desde 10.11.2026, pelo condutor; G11): com `--emergentes`, a ferramenta lê `direcao/emergentes.json` e, para cada âncora registrada com a preferência do painel nas duas ordens (pelo menos dois críticos e mais da metade, em cada ordem), troca a falha de caixa por aviso ("emergente, aprovada às cegas em <data>"); a âncora sem registro, ou sem a preferência nas duas ordens, continua a reprovar. A família e o tamanho da letra nunca viram emergente (a escala é do sistema), e a entrada de cor, tom, foto ou texto é recusada: vai ao condutor antes de ficar. O formato do registro está no alto da ferramenta. O autoteste cobre os cinco casos novos em cada largura (34 casos ao todo, 10.11.2026).

   - **O que faz:** compila o `direcao/caderno.css` (como o `exportar-direcao`), abre o caderno por um servidor local, só em 127.0.0.1, e cada página do site pelo build servido, com o movimento reduzido; para cada tela com `data-pagina`, mede cada `data-ancora` dos dois lados, na janela da tela (o alto da página, ou a altura fixada por `data-origem`). Grava `.regua/fidelidade.json` e sai com 1 se houver falha.
   - **Reprova:** a âncora que falta no site; a caixa que se afasta mais de max(8 px, 2% da tela) por eixo (a 1440 × 900, 28,8 px na horizontal e 18 px na vertical; a 390 × 844, 8 e 16,9 px); a família desenhada diferente; o tamanho com mais de 0,5 px de diferença; o texto que existe num lado só; a âncora repetida; a página que não abre; a tela de outro tamanho; e o caderno sem nenhuma tela ligada a uma página, para não aprovar o que não conferiu. **Avisa:** a âncora do site, dentro da janela, que a tela não tem.
   - **A família é a desenhada, e não a declarada:** no caderno, a fonte se chama "Titulo do site" (o `@font-face`, seção 0); no site, o `next/font` dá outro nome. A ferramenta pergunta ao Chrome a fonte que ele usou de fato no primeiro texto de cada âncora (o CDP, `CSS.getPlatformFontsForNode`): o mesmo arquivo dá a mesma família, e a fonte que não carregou aparece como a de reserva do sistema.
   - **Testada em 08.11.2026:** o autoteste, 24 de 24 casos, cada um pelo seu motivo, a 1440 × 900 e a 390 × 844 (a página que bate, a deslocada dentro e além da tolerância, a fonte e o tamanho trocados, a âncora faltando e a repetida, a cena mais abaixo com e sem `data-origem`, a página inexistente, o caderno sem `data-pagina` e o `--par`); e um caderno de verdade, compilado pelo Tailwind, com a fonte da base sob os dois nomes: aprovou o deslocamento de 2 e 4 px, reprovou o de 50 px e a fonte que não carregou (`producao/estudos/2026-11-08-integracao-6-voz-e-fidelidade.md`, seção 2).

Nenhum componente novo antes da aprovação do caderno. Quem aprova é Matheus Castro Oliveira de Luna Garcia ou outro sócio de desenvolvimento, nunca Gabriel Ribeiro Ota Yida sozinho (`producao/esteira/01-processo.md`, seção 1). **A bancada dos tokens é o caderno da direção, e não a base de fábrica:** a página da base repintada não se mostra a ninguém como direção. A base é andaime de função; a composição e a interface saem das telas aprovadas e do mundo da marca (`producao/esteira/19-o-padrao-atlas.md`, seções 3, 4 e 8.1).

**O contrato é a tela aprovada,** e não o `identidade.md`: o texto registra a decisão, a imagem manda. O crítico de fora mede a distância até ela, e não segue o último apontamento (`producao/esteira/19-o-padrao-atlas.md`, seção 8; `producao/qualidade/11-design-e-anti-ia.md`).

## 2. Os tokens: `app/identidade.css`

**A estrutura** (a de fábrica é o exemplo resolvido do banho e tosa; desde 08.11.2026, a escala não mora aqui: ela se gera de `app/escala.ts` para `app/escala.css`, seção 3):

| Bloco | O que tem | Regra |
|---|---|---|
| `@theme` | Os raios da forma da direção, os espaços fluidos da direção (como tokens) e a largura da página (`--container-pagina`). A escala dos oito papéis fica em `app/escala.css`, gerada (seção 3) | Os nomes dizem o papel; os valores saem das telas aprovadas no caderno |
| `:root` (o primeiro) | As cores por função: `--background`, `--foreground`, `--card`, `--muted`, `--muted-foreground`, `--primary`, `--primary-foreground`, `--accent`, `--marcador`, `--border`, `--ring` | Nome de função, nunca de cor (`producao/esteira/06-cor-forma-e-superficie.md`, seção 1). Em OKLCH (seção 2 de lá). O contraste de cada par anotado ao lado, e a origem e a área de cada cor no `identidade.md` |
| `:root` (depois das cores) | As medidas da grade da direção: `--grade-margem-celular`, `--grade-margem` e `--grade-coluna` (seção 3, "A grade da direção") | Depois das cores: o `npm run paleta` lê o primeiro `:root` do arquivo |

**Do plano de design ao token.** O `identidade.md` nomeia de 4 a 6 cores pela função, com a origem, o papel e a área prevista, e o mapa de valor da página (`producao/esteira/04-direcao-de-arte.md`, passo 4; `producao/esteira/06-cor-forma-e-superficie.md`, seção 2.1). A tradução:

| No `identidade.md` | Token | Onde aparece |
|---|---|---|
| O fundo | `--background` | A página; o `themeColor` do `app/layout.tsx` (em hexadecimal, convertido) |
| A tinta | `--foreground` | Todo texto principal |
| A superfície | `--card` e `--muted` | Cartões e tabela; rodapé e células |
| O campo de cor | um token com nome de função (por exemplo, `--campo`) | A cena de valor próprio do mapa de valor |
| O texto secundário | `--muted-foreground` | Notas, pesos, durações |
| A cor da ação | `--primary` e `--primary-foreground` | O botão do WhatsApp; o ícone |
| O acento | `--accent` | Vínculos, a página atual no menu |
| A cor do gesto | `--marcador` | O marca-texto |
| A borda | `--border` (translúcida) | Divisões e contornos |
| O foco | `--ring` | O anel de foco, 3:1 no mínimo |

**Conferir antes de construir:** `npm run paleta` (`ferramentas/conferir-paleta.mjs`) e, com a página servida, a estrutura de cor contra o mapa de valor (`node producao/qualidade/regua/conferir-cor.mjs`).
- **O que mede:** os 12 pares que a base usa, no canvas do Chrome, como a régua.
- **Os mínimos:** 4,5:1 para texto; 3:1 para o anel de foco. São lei (WCAG 2.2 AA; Lei 13.146/2015), e ficam.
- **Reprovou:** ajuste primeiro a luminosidade (o `L`), depois o croma (o `C`). O matiz das cores do logotipo do cliente não se move; o de uma cor adotada (de um kit, de um modelo) pode girar até 15° em direção à família da marca, com o motivo escrito (`producao/esteira/06-cor-forma-e-superficie.md`, seção 2.1).
- **Grave o valor medido** no comentário do token. Na base de fábrica, por exemplo, a tinta dá 14,6:1 sobre o fundo e o texto da ação, 7,6:1.

**Proibido:**
- hexadecimal em componente;
- token sem função;
- cor nova sem papel, sem área no orçamento e sem a aprovação do condutor;
- degradê sem razão, fora da paleta, interpolado em sRGB ou com névoa (`producao/esteira/06-cor-forma-e-superficie.md`, seções 9 e 9.1).

**O degradê, a sombra e a textura são da direção de arte** (REVISTO em 08.11.2026, pelo condutor; antes, "degradê decorativo" e "sombra pesada" eram proibidos em si, uma leitura mais estrita que a da ata v3.0, V.1, que manda "fonte, paleta, degradês, texturas e sombras" seguirem a identidade de cada marca). Entram com a direção da luz, desenhados nas telas aprovadas, e com o token de nome de função. No site do Atlas, a regra 3 das Diretrizes continua como estava.

**Tom escuro.** A base é clara (`color-scheme: light`). Uma identidade escura troca os valores do `:root` e o `color-scheme` (em `app/globals.css`), e confere de novo pela paleta. A esteira não pede os dois tons por site (`producao/esteira/06-cor-forma-e-superficie.md`, seção 5).

## 3. A escala

**Os oito papéis**, de nomes fixos: `text-rotulo`, `text-legenda`, `text-corpo`, `text-lide`, `text-h3`, `text-h2`, `text-h1` e `text-display` (opcional). Os valores saem da escala do caráter, aprovada no caderno: a razão (Sereno, Editorial, Expressivo ou Monumental), o corpo de 18 px na mesa e de 16 px no celular, e um `clamp()` por papel entre 390 e 1440 px, pela conta do Utopia (`producao/esteira/05-tipografia.md`, seção 6.0). **Nenhum tamanho fora da escala**, nem em colchete (`text-[19px]`, `text-[clamp(...)]`), nem em CSS escrito à mão.

**Como o projeto gera os tokens a partir da direção** (na base desde 08.11.2026, na integração 5: `producao/estudos/2026-11-08-integracao-5-codigo.md`, seção 1.1; até então, a base trazia sete degraus de nomes antigos, `text-nota`, `text-destaque`, `text-numero`, `text-titulo` e outros, com saltos de 1,13 a 1,77 sem razão fixa):
1. **Na direção (etapa 4),** no style tile da rota escolhida, escreva o caráter em `app/escala.ts`; só ele é obrigatório. O resto (a razão, o corpo, as larguras, os degraus, o display, a entrelinha e o espaçamento de cada papel) afina, com o motivo no `identidade.md`:

   ```ts
   // app/escala.ts — o arquivo que a direção preenche (o comentário dele traz o padrão de cada campo).
   export const escala = {
     carater: "editorial", // sereno · editorial · expressivo · monumental (05-tipografia.md, seção 6.0, item 1)
     // entrelinha: { h1: 0.98 }, espacamento: { rotulo: 0.06 },  // afinados no espécime da fonte, com o motivo
   } satisfies ConfigDaEscala;
   ```

2. **`npm run escala`** (`ferramentas/gerar-escala.mjs`, com a conta em `lib/escala.ts`) grava `app/escala.css`, que o `app/globals.css` importa depois da identidade, e mostra a tabela, os saltos e os avisos. A conta é a da seção 6.0 de `05-tipografia.md`: o `clamp()` de cada papel entre 390 e 1440 px; o display um degrau acima do h1; o piso de 13 e 12 px na legenda e no rótulo; o degrau do celular que sobe quando o h1 fica abaixo de 40 px ou a faixa passa de 2,5 vezes. Ela recusa (e não grava) a ordem trocada, o salto curto entre títulos e o corpo do celular abaixo de 16 px. Para o caráter Editorial, a de fábrica, sai (o `clamp` do h1, o mesmo medido no Chrome: 100,98 px a 1440 px):

   ```css
     --text-rotulo: clamp(0.8333rem, 0.8294rem + 0.0162vw, 0.844rem); /* degrau −1: 13,33 → 13,5 px */
     --text-legenda: clamp(0.8333rem, 0.8294rem + 0.0162vw, 0.844rem); /* o mesmo degrau do rótulo */
     --text-corpo: clamp(1rem, 0.9536rem + 0.1905vw, 1.125rem); /* degrau 0: 16 → 18 px */
     --text-lide: clamp(1.2rem, 1.0887rem + 0.4566vw, 1.4996rem); /* degrau 1: 19,2 → 24 px */
     --text-h3: clamp(1.44rem, 1.2324rem + 0.8518vw, 1.999rem); /* degrau 2: 23 → 32 px */
     --text-h2: clamp(2.0736rem, 1.5245rem + 2.2528vw, 3.552rem); /* degrau 4: 33,2 → 56,8 px */
     --text-h1: clamp(2.986rem, 1.7508rem + 5.0675vw, 6.3115rem); /* degrau 6: 47,8 → 101 px (5,6 vezes o corpo) */
     --text-display: clamp(3.5832rem, 1.7892rem + 7.3601vw, 8.4132rem); /* degrau 7: 57,3 → 134,6 px; só com data-papel="display" */
   ```

   Cada papel leva a `--line-height` e, quando não é zero, a `--letter-spacing`. A entrelinha e o espaçamento se afinam no espécime da fonte, na página de tipografia do caderno, e passam no teste do WCAG 1.4.12 (`producao/esteira/16-acessibilidade.md`). **O `prebuild` e o `npm run pronto` recusam o `app/escala.css` que não confere com o `app/escala.ts`**: a folha não se edita à mão. O `novo-site` marca o `app/escala.ts` de fábrica com `[EXEMPLO]`, e o `pronto` não aprova até a direção o reescrever.
3. **A folha gerada também:**
   - **tira os tamanhos de fábrica do Tailwind** (`text-xs` a `text-9xl` não existem; `soAEscala: false` os devolve, com motivo);
   - **guarda os nomes antigos como apelidos** dos papéis (`text-nota` = legenda, `text-destaque` = lide, `text-numero` = h3, `text-titulo` = h2), para a peça ou o site anterior a 08.11.2026 que ainda os use; a base e os módulos do kit já usam os papéis, e um site sem nome antigo pode desligá-los (`apelidos: false`). Conferido em 08.11.2026: o apelido sai do tamanho do papel.
4. **O mesmo h1 em todas as páginas,** pela folha global, e não por classe: o `app/globals.css` da base já traz, no `@layer base`, o h1, o h2 e o h3 com o tamanho, a entrelinha e o espaçamento do papel, e o `[data-papel="display"]` com o display. As páginas não põem classe de tamanho num título (a exceção da base, o título de rótulo das colunas do rodapé, está em `producao/esteira/05-tipografia.md`, seção 6.0, item 4). Se houver `cn` com `tailwind-merge`, ele conhece os papéis (`producao/esteira/05-tipografia.md`, seção 6.2).
5. **O display** só onde a tela aprovada o mostra, no elemento com `data-papel="display"`, no máximo uma vez por página; nunca o horário, o preço, o telefone ou o endereço, que não passam do h2.

- **A postura** (`producao/esteira/05-tipografia.md`, seção 6.3):
  - **A exibição plena:** o h1 com 5 vezes o corpo ou mais, na mesa.
  - **A exibição serena:** o h1 com 4 vezes ou mais (as marcas de escuta e de saúde). A contenção (2 ou menos) só nas páginas de leitura.
- **As faixas fluidas** (`clamp`): o valor do celular a 390 px e o da mesa a 1440 px; abaixo de 390 px vale o mínimo. O máximo de cada `clamp` é no máximo 2,5 vezes o mínimo (o zoom do WCAG 1.4.4, lei). Confira o título mais longo do site a 320 px, sem quebrar palavra.
- **A entrelinha** é a de cada papel. Título com entrelinha 1 pede `text-wrap: balance`, que já está na base.
- **A conferência:** `node ferramentas/regua/conferir-escala.mjs --base=http://localhost:3100 --pagina=<cada página>` (no site anterior a 08.11.2026, `producao/qualidade/regua/conferir-escala.mjs`) reprova o tamanho fora dos tokens, o h1 que muda entre as páginas e o texto maior que o h1 sem `data-papel="display"`, a 1440 e a 390 px.

**A grade da direção** (`producao/esteira/07-composicao.md`, seção 2), no `app/globals.css` da base desde 08.11.2026. As colunas de borda a borda, com as linhas de sangria nomeadas, para a foto e o campo de cor atravessarem até a borda e o texto ficar nas colunas: 4 no celular, 8 da faixa média (768 px) e 12 na mesa (1024 px). As medidas são tokens da direção, no `app/identidade.css` (seção 2): `--grade-margem-celular` (24 px de fábrica), `--grade-margem` (40 px) e `--grade-coluna` (88 px: 12 × 88 + 11 vãos de 24 = 1.320 px na mesa). O vão entre a margem e a primeira coluna conta na margem: a distância da borda ao texto é a do token.

| Utilitário | O que faz |
|---|---|
| `grade` | A cena inteira; as linhas: `sangria-inicio`, `conteudo-inicio`, `conteudo-fim`, `sangria-fim` |
| `sangria` | O filho que atravessa até a borda (a foto, o campo de cor) |
| `conteudo` | O filho que ocupa as colunas |
| `subgrade` | Com `conteudo`, os netos contam as colunas de 1 a 12 (`col-span-6`, `col-start-7`), com o mesmo vão. Sem ela, dentro da `grade`, a primeira coluna do conteúdo começa na linha 2 |

```html
<section class="grade">
  <img class="sangria" …>                              <!-- de borda a borda -->
  <div class="conteudo subgrade">
    <h2 class="col-span-4 lg:col-span-6">…</h2>        <!-- metade da mesa: 648 px a 1440 -->
    <p class="col-span-4 lg:col-span-5 lg:col-start-8">…</p>
  </div>
</section>
```

**Medida em 08.11.2026** (`producao/estudos/2026-11-08-integracao-5-codigo.md`, seção 1.2): a primeira coluna a 24 px no celular, a 40 px de 768 a 1100 px e a 1.320 px centrados a partir de 1440; nenhuma rolagem lateral de 320 a 1920 px. A receita que estava aqui punha a margem do celular em `1fr`, junto das colunas, e a primeira coluna ficava a 68 px da borda a 390 px: no celular e na faixa média, a margem é fixa; o `1fr` fica só nas margens da mesa, onde as colunas têm teto.

## 4. As fontes

1. **A escolha** é da direção, na fase dos style tiles (`producao/esteira/05-tipografia.md`, seções 2.2 e 6.0):
   - duas famílias por padrão; a terceira só com papel e motivo, quando as telas-chave aprovadas a mostram com uma função (a de dado, a de medida), com a licença no `identidade.md` (REVISTO em 08.11.2026, pelo condutor; o "no máximo duas" de 07.10.2026 continua no site do Atlas);
   - nenhuma por omissão (seção 2.3: Inter, Poppins e afins só com o motivo escrito);
   - o ponto de partida do nicho (seção 2.4) é uma referência, não escolha.
2. **A licença** (seção 3 de lá), que é lei e fica:
   - **Google Fonts** (OFL, Apache, UFL): `baixar-fonte` traz a licença junto.
   - **Comercial:** a licença de web comprada em nome do cliente, registrada no `decisoes.md`. O arquivo vem do fornecedor em `.woff2`, com o recorte latino; se não vier recortado, o recorte se faz por uma ferramenta da lista aprovada (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 10.0) ou pela regra de tecnologia (seção 9 de lá), e o recorte da OFL com nome reservado muda o nome da fonte.
   - **A fonte de um kit do Canva ou de outro editor:** só depois de conferida a licença de web da família na fundição dela; o uso dentro do editor não autoriza o site.
   - **Nunca pelo endereço do Google** (`fonts.googleapis.com`): as fontes ficam no próprio domínio, em `.woff2` (privacidade).
3. **Baixar**, com o sandbox desligado:

   ```bash
   node ferramentas/baixar-fonte.mjs "Fredoka:wght@400..700" titulo
   node ferramentas/baixar-fonte.mjs "Nunito:wght@400..700" texto
   ```

   - Peça a faixa variável que cobre os pesos usados: a base desliga o peso sintetizado (`font-synthesis-weight: none`).
   - Itálico só se a identidade usa (`ital,wght@0,400..700;1,400..700`).
   - O caderno usa os mesmos arquivos, pelo `@font-face` do `direcao/caderno.css` (seção 0).
4. **`app/fontes.ts`:**
   - **O título:** `display: "swap"`. É a fonte que carrega a identidade.
   - **O texto:** `display: "optional"`. Sem troca tardia que refaça o leiaute.
   - **A reserva:** `fallback` só com nomes que não terminam em número, e a genérica no fim.
   - **Identidade de uma família só:** apague o `titulo` de `fontes.ts` e do `layout.tsx`. Os títulos usam a de texto (`--font-display` cai em `--font-texto`).
5. **O peso:** sem teto nos sites de marca desde 08.10.2026, à noite (`producao/esteira/15-desempenho.md`, seção 2.1): só os pesos que o desenho usa, com a reserva ajustada. A régua relata no bloco 5; a de fábrica pesa 67,2 KB.
6. **As licenças antigas:** apague as `OFL-*.txt` das famílias que saíram. O `npm run pronto` acusa fonte sem licença ao lado.

## 5. A forma

- **Os cantos da direção de arte** (REVISTO em 08.11.2026, pelo condutor: o arredondado, preferência do usuário de 03.10.2026, continua no site do Atlas e deixa de ser o padrão dos clientes; `producao/esteira/06-cor-forma-e-superficie.md`, seção 6): o canto vivo, o arredondado, o chanfro ou a mistura com hierarquia, como as telas aprovadas mostram. O exemplo abaixo é o arredondado da base:
  - **Pílula na ação:** `rounded-full`.
  - **Cartões:** `--radius-cartao`.
  - **Marcação e células:** `--radius-marcacao`.

  Hierarquia, não um raio só para tudo (o "kit de cartões": `producao/esteira/11-anti-ia.md`). A forma e o motivo ficam no `identidade.md`.
- **Espaço** em tokens, em múltiplos de 4 px: os utilitários do Tailwind e os espaços fluidos (`clamp`) da direção, declarados como tokens no `@theme` (as três medidas de espaço entre cenas, por exemplo), nunca escritos à mão em cada componente nem em colchete (`producao/esteira/07-composicao.md`, seção 3; o quadro DEPENDE DOS SÓCIOS da ata V.1, regra 2, em `producao/esteira/00-principios.md`, seção 14).
- **O recuo lateral é o `envelope`** (`app/globals.css`): 24 px, e 40 px a partir de 768 px, nunca menor que a área segura do celular com recorte; e não `px-6`. A cena se compõe na grade editorial de 12 colunas (seção 3), e a imagem e o objeto podem sangrar, atravessar a grade e sobrepor o texto, como a tela aprovada mostra. A caixa centrada (`envelope mx-auto max-w-pagina`) é uma das composições possíveis, nunca a de toda seção.

## 6. O ícone

1. **Desenhe o `app/icon.svg`:**
   - a partir do logotipo: o símbolo, se o logotipo tem um, redesenhado em `<path>` limpo, sem traçar à mão o que não está no arquivo; sem símbolo, a inicial do nome numa forma da identidade, como o "B" da base. Essa escolha vai para o `decisoes.md`;
   - simples a 16 px;
   - em `<path>`, porque o SVG da aba não carrega fonte;
   - com a variante escura em `@media (prefers-color-scheme: dark)`, dentro do próprio SVG;
   - com as cores em hexadecimal: a conversão dos tokens sai no navegador (`npm run paleta` mostra os pares; para o hexadecimal, o mesmo canvas).
2. **Gere os derivados:** `node ferramentas/gerar-icones.mjs` grava o `app/apple-icon.png` (180 px, quadrado cheio sobre o `--primary`) e o `app/favicon.ico` (32 px), em RGBA. O Turbopack recusa ICO com PNG em RGB.
3. **Confira o resultado:** o `npm run pronto` acusa o ícone de fábrica.

### 6.1 · Os ícones da interface

1. **Escolha um conjunto para o site**, na direção de arte, e registre-o no `identidade.md` ("Forma", a linha "Ícones"): o SVG próprio (`components/simbolos.tsx`) ou um dos pacotes da lista aprovada (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 10.0). As opções e o custo de cada uma estão em `producao/componentes/catalogo.md`, seção 13, e no estudo `producao/estudos/2026-11-08-repertorio-icones-e-ilustracoes.md`.
2. **Acerte o peso ao texto ao lado** (`producao/esteira/19-o-padrao-atlas.md`, seção 6.1):
   - no Phosphor, pelo `weight`, do thin ao bold;
   - no Lucide, no Iconoir e no contorno do Heroicons, pelo `strokeWidth`.

   O traço de fábrica (2 no Lucide, 1,5 no Iconoir e no Heroicons) só fica se for a escolha registrada.
3. **Um componente só** (`components/icone.tsx`) recebe o ícone e fixa o tamanho, o traço, o `currentColor` e o `aria-hidden="true"`. O ícone que significa algo ganha o nome (`producao/esteira/16-acessibilidade.md`, seção 3.12). Nenhuma página importa a biblioteca direto.
4. **No servidor:**
   - o Heroicons e o SVG próprio servem sem script;
   - o Phosphor, pela `@phosphor-icons/react/ssr`;
   - o Lucide e o Iconoir levam `"use client"`; por isso, no site sem script nenhum, copie o `<path>` para o SVG próprio, com a linha de origem e a licença ao lado (`producao/componentes/README.md`, seção 3.2).

   Fora do Lucide e do Heroicons, que o Next já otimiza, ponha o pacote em `experimental.optimizePackageImports` no `next.config.ts`.
5. **O ícone que falta** se desenha na grade do conjunto (24, ou 256 no Phosphor), com o mesmo traço e os mesmos cantos, e fica em `components/simbolos.tsx`. Nunca se mistura outra biblioteca na mesma página.
6. **Confira:**
   - `grep` do pacote fora de `components/icone.tsx` não acha nada;
   - o script inicial da página não cresce com o ícone (`producao/qualidade/08-desempenho.md`).

## 7. O gesto e o movimento

O movimento é o do roteiro de movimento do `identidade.md`, prototipado na direção (`producao/esteira/04-direcao-de-arte.md`, passo 6.2), com as técnicas da lista aprovada (`producao/esteira/09-movimento.md`, seção 0; `producao/esteira/13-tecnologia-e-estrutura.md`, seção 10.0). **O plano muda quantas cenas são coreografadas, não a técnica**, e o gesto não tem plano (REVISTO em 08.11.2026, pelo condutor; antes, "a camada é a do plano" e "o gesto de um plano acima nunca desce"; o quadro DEPENDE DOS SÓCIOS da ata v3.0, IV.2.1, em `producao/esteira/00-principios.md`, seção 9).

| O que a base já tem | O que se acrescenta, pela direção |
|---|---|
| A revelação, uma vez, só onde ela é o momento da cena, nunca em toda seção (`data-revela`; `producao/esteira/20-repeticao-dentro-do-site.md`), a troca de página (a entrada por CSS, `components/ilhas/entrada-da-pagina.tsx`), a página que abre no topo (`components/ilhas/ao-topo.tsx`) e o marca-texto (`.marca-texto`) | O gesto da marca, no ponto de decisão (o marca-texto, a tarja, a onda, o brilho, a inclinação: `producao/gestos/`); as cenas coreografadas do roteiro, na quantidade do plano (até duas no [E], até quatro no [P], sem limite no [C]), com a rolagem ligada, a cena presa, a inércia, o 3D, o Rive, o Lottie ou o vídeo (`producao/esteira/09-movimento.md`, seções 7 e 15); no [P] e no [C], os gestos de utilidade das funcionalidades (copiar, espera) e o estado ao vivo; no [C], a peça-assinatura sob medida (`producao/esteira/14-funcionalidades/08-peca-assinatura.md`) |

**Em todo plano:** o ambiente da assinatura e as passivas, pausáveis e parados fora da tela, com a ilha de pausa de `producao/gestos/` (`producao/esteira/09-movimento.md`, seções 4 e 14); cada técnica com a sua versão reduzida e a pausa do que se move sozinho por mais de 5 segundos (WCAG 2.2.2, lei).

**Os gestos do Spell UI já adaptados** (os seis do Atlas e a ilha de pausa) estão em `producao/gestos/`, com o CSS e a receita de instalação (`producao/gestos/README.md`): copiar, importar o `gestos.css`, usar. Um gesto **novo** do Spell UI segue `producao/esteira/09-movimento.md`, seção 6.3:
- `--dry-run` antes;
- mover para `components/ui/spell/`;
- sem `cn`, com os tokens e o compositor por padrão (`producao/esteira/09-movimento.md`, seção 5);
- medir o script inicial.

**As peças de outras bibliotecas** (objetos com gesto, galeria, transição, fundo vivo, 3D, ícones) vêm do catálogo do kit (`producao/componentes/catalogo.md`), depois de escrito o mundo da marca. Para cada uma:
- a mecânica vem do catálogo, e a forma, das telas aprovadas e do `identidade.md`;
- a licença se relê no dia;
- o aviso da licença vai ao lado do código;
- a peça se registra no `decisoes.md`.

Os passos estão em `producao/componentes/README.md`, seção 2, e a regra, em `producao/esteira/09-movimento.md`, seção 6.4.

O primeiro componente do shadcn num site pede o `components.json`: copie o de `producao/gestos/components.json` e rode o CLI na versão do Atlas, sem instalá-lo (`npx shadcn@4.21.0 add <nome> --dry-run`). shadcn/ui, Base UI e Motion são da pilha aprovada (ata v3.0, V), e os pacotes de movimento e de 3D, da lista aprovada: entram quando a direção os pede, registrados no `decisoes.md`. **Nunca** rode `shadcn init --preset` nem `shadcn apply`: os dois reescrevem as cores e os componentes.

**Os tokens de duração** (`producao/esteira/09-movimento.md`, seção 2) valem para a **interface**:
- toque: 120 ms;
- menu e diálogo: 300 ms;
- troca de página: 400 ms;
- com movimento reduzido, nada se desloca.

**A cena coreografada** (a capa, a cena presa, a passagem ligada à rolagem) tem a duração e a curva do roteiro de movimento aprovado, com o título e a ação legíveis e clicáveis desde o primeiro quadro, nada que faça esperar para ler ou agir, e a versão reduzida (`producao/esteira/09-movimento.md`, seção 2).

A base já segue a entrada da troca de página (400 ms, em 60 px, sem a saída nem o atraso da receita antiga; `producao/esteira/09-movimento.md`, seção 8) e a revelação em 500 ms.

## 8. A conferência visual

Com `npm run estatico` no ar, as capturas que a conferência de fidelidade e o crítico pedem:

```bash
node ferramentas/fotografar.mjs [--cenas] [--quadros] [--video]
```

O comando grava, em `material/capturas/` (fora do git), as páginas descobertas pelos vínculos e uma 404, pelo protocolo de `producao/qualidade/11-design-e-anti-ia.md`, seção 11.3 (desde 08.11.2026): em PNG, a mesa a 1440 × 900 com densidade 2 e o celular a 390 × 844 com densidade 3; o movimento normal, que é o que o crítico e o condutor veem; a página inteira e a primeira tela. `--cenas` grava uma captura por altura de tela; `--quadros`, a tira do movimento da rolagem; `--video`, a rolagem de cada página (pede `npx playwright install ffmpeg`); `--reduzido`, a versão reduzida, para conferi-la (o `--movimento` de antes continua aceito, sem efeito). Os recortes 1:1 das fotos são da régua da imagem (`node ferramentas/regua/conferir-imagem.mjs --recortes=<pasta>`).

**Olhe**, ao lado da tela aprovada, antes de mostrar (`producao/esteira/11-anti-ia.md`, os sinais):
- **A distância até a tela:** a composição, a escala, o corte da foto e a cor são os da tela aprovada; o desvio vai ao condutor.
- **O título:** o h1 da escala, o mesmo em todas as páginas; o destaque de palavra só quando é o conceito da marca.
- **A primeira tela:** diz o que é, para quem é, e chama.
- **O kit de cartões:** nenhuma grade de cartões iguais.
- **A forma:** nenhum raio único para tudo.
- **O espaço:** nenhum vazio sem motivo na mesa; o vazio que a tela aprovada não mostra é falta de acabamento, e se troca pelo que a marca pede.

## 9. O caso resolvido: o banho e tosa de fábrica

O `identidade.md` completo está em `producao/exemplo/identidade.md` (anterior à reforma de 08.11.2026: ele mostra a tradução em tokens, e não o caderno). A tradução:

| Decisão | No código |
|---|---|
| Branco quente, tinta escura e o acento da cor das toalhas da casa | `--background: oklch(0.985 0.008 80)`, `--foreground: oklch(0.27 0.03 320)`, `--primary: oklch(0.46 0.15 352)` |
| Arredondado e amigável, sem infantilizar (nada de patinha, ossinho ou bolhas) | Fredoka nos títulos (OFL, 29 KB) e Nunito no texto (OFL, 38,2 KB); `--radius-cartao: 1.5rem`; ícone "B" de traço redondo |
| O gesto numa palavra do corpo: "por porte" | `.marca-texto` no lide, na cor `--marcador`, 11,0:1 sob a tinta |
| A informação que decide, na primeira tela | O resumo do banho por porte ao lado do título; a tabela inteira em Serviços, com o porte na coluna |
