---
tipo: estudo
estado: historico
atualizado: 2026-11-08
descricao: "Em 08.11.2026, o condutor mandou reformar a esteira para que ela seja criativa, e não limitante, e acrescentar um repertório de recursos, livre para consulta, com a usabilidade de cada um estudada."
---

# O repertório de ícones e de ilustrações · estudo de 08.11.2026

> **O pedido.** Em 08.11.2026, o condutor mandou reformar a esteira para que ela seja criativa, e não limitante, e acrescentar um repertório de recursos, livre para consulta, com a usabilidade de cada um estudada. O material de terceiros está liberado como repertório, respeitadas as licenças e a privacidade; de ferramenta que exige conta, só o que é público; acrescentar dependências à lista aprovada está liberado. As questões legais (licença, direito autoral) continuam valendo.
>
> **Esta parte.** Os ícones (Flaticon, Icons8, Phosphor, Heroicons, Feather, Remix Icon, Lucide, SVG Repo, Noun Project, Iconoir) e as ilustrações (Storyset, unDraw, DrawKit, ManyPixels, Ouch!, IRA Design, Humaaans, Open Doodles, Blush, Open Peeps).
>
> **O estado.** Estudo, não norma. As mudanças da seção 9 só entram no kit com a aprovação do condutor, como as do estudo irmão (`2026-11-08-por-que-o-site-saiu-simples.md`).
>
> **As marcas de cada afirmação:**
> - **[F]** verificado hoje na fonte: o site oficial, a página de licença, o registro do npm, o arquivo publicado no jsDelivr ou o repositório no GitHub;
> - **[I]** inferência minha, ou leitura feita só pelo resumo de uma busca, sem abrir a página da fonte.
>
> **O que não consegui ler hoje** (e por isso não afirmo como verificado):
> - a página de licença do Flaticon (`flaticon.com/legal`, recusa 403);
> - a página de licença e a de ilustrações da Icons8 (`icons8.com/license`, `icons8.com/illustrations`, recusa 403). Li, no lugar, o contrato no centro de ajuda oficial da Icons8;
> - a página de licenças do SVG Repo (`svgrepo.com/page/licensing/`, recusa 429, três tentativas).
>
> Não contornei as recusas. O que delas depende está marcado [I] ou "não verificado".
>
> **O método.** As versões, as licenças, as datas e as dependências saíram do registro do npm (`registry.npmjs.org`). As contagens de ícones saíram da lista de arquivos de cada pacote no jsDelivr. Os pesos são os do arquivo publicado, comprimido com `gzip -9`, sem minificar: são uma ordem de grandeza, e o número real sai do build do site. Não instalei nada, não alterei outro arquivo e não fiz commit.

---

## 1. O que concluí

1. **A política do Atlas decide mais que a licença.** O kit põe fora todo recurso que exige crédito na página (`componentes/README.md`, linha 105). Com ela, o plano grátis do Flaticon, da Icons8 (e do Ouch!), do Storyset e do Noun Project fica fora: os quatro exigem o vínculo ou o crédito [F]. Eles só entram com a licença paga, e a licença paga hoje também está fora (o "pago" da mesma tabela). Proponho uma saída, que depende dos sócios por causa do custo (mudança 18).
2. **Para ícone, o repertório livre e bom é grande.** Phosphor, Lucide, Iconoir e Heroicons são MIT ou ISC, sem conta, sem crédito na página e com pacote React que se poda por ícone [F]. O Remix Icon mudou de licença em janeiro de 2026: o site de cliente pode usá-lo, mas nunca como logotipo, símbolo da marca nem ícone de aplicativo [F]. Por isso, ele não serve para o `app/icon.svg`.
3. **O genérico vem do traço de fábrica, e não da biblioteca.** A marca K5 e a D4 (`esteira/11-anti-ia.md`) pedem um traço e um peso. Nenhuma das duas pede o peso do texto ao lado, que o próprio kit já exige em `19-o-padrao-atlas.md`, linha 329. Um ícone do Lucide com o traço de 2 px de fábrica é o visual do shadcn, que o catálogo já chama de "o mais reconhecível". O mesmo ícone com o traço acertado ao texto deixa de ser [I]. A troca que mais rende é decidir, na direção de arte, a biblioteca e o peso, e registrá-los no `identidade.md`, que hoje não tem campo para isso (mudanças 2 e 3).
4. **Dois pacotes de ícones custam script.** No `lucide-react` e no `iconoir-react`, o módulo leva a diretiva `"use client"` [F]. Usados num componente de servidor, eles viram fronteira de cliente [I]. O Heroicons não tem a diretiva [F], e o Phosphor tem uma entrada própria para o servidor, a `@phosphor-icons/react/ssr` [F]. No Essencial, que roda sem script, vale o que a base já faz: copiar o desenho para o SVG próprio (`base/components/simbolos.tsx`), com a licença ao lado.
5. **Nas ilustrações, a licença livre existe; o problema é a cara.** Humaaans, Open Peeps e Open Doodles são CC0 [F]. O IRA Design é MIT [F]. unDraw, DrawKit (os pacotes grátis), ManyPixels e Blush permitem o uso comercial sem crédito, com licença própria que veda o pacote e o serviço concorrente [F]. Mas a figura plana de pessoas, na cor de fábrica, é a marca I1 ("ilustração genérica"). Ela só serve transformada: recolorida pela paleta, recomposta e com o traço da marca. E só fora da peça-assinatura e da capa (mudanças 5 e 6).
6. **O kit lê errado a licença do unDraw.** O kit diz "proíbe uso em IA" (`componentes/README.md`, linha 369). A licença proíbe treinar, ajustar ou desenvolver modelos de IA com os desenhos. Ela não proíbe que um agente componha um site com eles [F]. Também proíbe baixá-los ou buscá-los por automação sem consentimento [F]. A conclusão certa é baixar à mão, um a um, e não "vedado" (mudança 16).
7. **O que substitui melhor o genérico:**
   - **no lugar do emoji ou do glifo (K5):** o Phosphor, pelos seis pesos que acompanham o texto;
   - **no lugar do quadradinho com ícone sobre cada título (L3):** nenhum ícone. Entra o conteúdo, ou um ícone pequeno na linha do texto;
   - **no lugar da ilustração genérica (I1):** primeiro, a foto do negócio; depois, o diagrama do ofício (`08-imagem-e-fotografia.md`, seção 2.3); por último, a figura CC0 de traço à mão (Open Peeps, Open Doodles), transformada. A figura plana de escritório (unDraw, Storyset, ManyPixels) vem depois de todas [I].

---

## 2. O que o kit já diz sobre ícones e ilustrações

Busquei "ícone", "icone", "ilustra", "lucide" e "phosphor" em `producao/`, sem `node_modules`, `out/` e `referencias/`: são 157 linhas em 56 arquivos. As que decidem algo:

| Onde | O que diz | O que este estudo muda |
|---|---|---|
| `esteira/13-tecnologia-e-estrutura.md`, linha 31 | O `lucide-react` 1.49 em três ícones e o SVG próprio | Passa a listar o conjunto aprovado e a escolha por site, com as versões de hoje (mudança 1) |
| `esteira/11-anti-ia.md`, linhas 349 (K5), 332 (L3), 387 (I1), 389 (I3) e 405 (D4) | O emoji como ícone, o quadradinho com ícone, a ilustração genérica, a ilustração de formas primitivas, os ícones num traço e num peso | A D4 passa a exigir o traço acertado ao texto (mudança 4). A I1 ganha a exceção da ilustração de licença livre transformada (mudança 5) |
| `esteira/08-imagem-e-fotografia.md`, seção 2.3 (linhas 64 a 90) | A figura desenhada pela produção está suspensa desde 12.09.2026; o diagrama do ofício não é figura | Acrescenta o caso que a regra não trata: a ilustração de biblioteca, de licença livre, que não é desenhada pela produção (mudança 6) |
| `esteira/04-direcao-de-arte.md`, linha 278 | "Ilustração improvisada pelo agente" proibida | Esclarece que a ilustração de biblioteca segue a seção 2.3 (mudança 20) |
| `esteira/19-o-padrao-atlas.md`, linha 329 | "Os ícones: com o peso do texto ao lado" | Diz como, em cada biblioteca, e onde se registra (mudança 7) |
| `03-da-identidade-ao-codigo.md`, seção 6 (linhas 114 a 123) | Só o ícone da aba (`app/icon.svg`) | Acrescenta os ícones da interface (mudança 2) |
| `esteira/modelos/identidade.md`, seção "Forma" (linhas 149 a 156) | Nenhum campo para os ícones | Acrescenta o campo (mudança 3) |
| `componentes/catalogo.md`, seção 13 (linhas 4032 a 4286) | 22 entradas. Lucide, Phosphor, Heroicons, Iconoir e Remix Icon estão sem versão ou com a versão de 12.10.2026; o Feather e as ilustrações de biblioteca não aparecem | Atualiza as entradas e acrescenta o Feather e sete ilustrações (mudanças 8 a 15) |
| `componentes/README.md`, linhas 105 e 369, e a seção 6 | O crédito obrigatório fica fora; o unDraw fora por "uso em IA" | Corrige o unDraw, registra os que ficam fora e propõe a licença paga, para os sócios decidirem (mudanças 16 a 18) |
| `componentes/inventario/colecoes-e-demos.md`, linhas 341 e 342 | A Icons8 "linkware" e o Storyset "crédito obrigatório" | Confirmado hoje [F]. Não proponho mudar o inventário, que é o registro da pesquisa de 12 e 13.10.2026 |
| `esteira/nichos/pet-shop.md`, linha 128 | "Ilustração só encomendada, e só no Completo" | Abre a ilustração de licença livre transformada, se a mudança 6 for aprovada (mudança 19) |
| `esteira/nichos/nutricao.md`, linha 159; `medicina.md`, 174; `odontologia.md`, 198; `barbearia.md`, 182 | Os clichês do ramo em ícone: a maçã, a balança, o estetoscópio, o dente com brilho, as navalhas cruzadas | Ficam como estão. Valem para qualquer biblioteca: o acervo grande facilita o clichê [I] |
| `esteira/16-acessibilidade.md`, seção 3.12 (linhas 465 a 484) | O ícone com nome ou com `aria-hidden`; o `currentColor` | Fica como está. As cinco bibliotecas de pacote usam o `currentColor` por padrão [F] |
| `gestos/components.json`, linha 13 | `"iconLibrary": "lucide"` | Fica. Só vale para o `shadcn add`, e os gestos do kit não usam o Lucide (`gestos/README.md`, linha 13) |

---

## 3. Os ícones: o quadro

| Fonte | O que oferece | Licença no site de cliente | Conta | Pacote React | Uso na esteira |
|---|---|---|---|---|---|
| **Phosphor** | 1.512 ícones em seis pesos (thin, light, regular, bold, fill, duotone): 9.072 desenhos [F] | MIT, sem crédito na página; altera à vontade [F] | Não [F] | `@phosphor-icons/react` 2.1.10, MIT, de 22.05.2025 [F] | **A primeira escolha** quando o ícone acompanha o texto: o peso sai do peso da fonte |
| **Lucide** | 2.322 ícones de traço, grade de 24 [F] | ISC; os derivados do Feather, MIT [F] | Não [F] | `lucide-react` 1.70.0, ISC, de 06.11.2026 [F] | Só com o traço acertado ao texto; nunca o de 2 px de fábrica onde o tipo é fino |
| **Iconoir** | 1.383 de traço e 288 preenchidos, traço de 1,5 [F] | MIT [F] | Não [F] | `iconoir-react` 7.12.2, MIT, de 04.11.2026 [F] | O traço fino e editorial; bom par para a serifa leve |
| **Heroicons** | 324 de contorno (24), 324 sólidos (24), 324 mini (20) e 316 micro (16) [F] | MIT [F] | Não [F] | `@heroicons/react` 2.2.0, MIT, de 18.11.2024 [F] | O conjunto pequeno de interface; serve no servidor sem diretiva de cliente |
| **Feather** | 287 ícones de traço [F] | MIT [F] | Não [F] | `react-feather` 2.0.10, MIT, de 30.05.2022 [F] | Não entra: o Lucide é o derivado mantido, com o mesmo traço |
| **Remix Icon** | 3.229 arquivos: 1.539 de linha e 1.539 preenchidos [F] | Remix Icon License 1.0 (jan. 2026): site de cliente permitido, sem crédito; veda o uso como logotipo, símbolo da marca e ícone de aplicativo [F] | Não [F] | `@remixicon/react` 4.9.0, de 29.01.2026 [F] | Só no repositório do cliente (CONDICIONAL); nunca no `app/icon.svg` |
| **Flaticon** | Acervo grande de vários autores; o grátis baixa só PNG; o Premium baixa SVG, EPS, PSD e BASE64 [F] | O grátis exige o vínculo ao Flaticon e o crédito ao autor; o Premium dispensa [F] | Não verificado (as fontes divergem) | Nenhum oficial verificado | Fora pela política do crédito; serve só de pesquisa de pictograma |
| **Icons8** | Ícones, ilustrações, fotos e música sob um só contrato [F] | O grátis exige um vínculo visível onde o material aparece e **não pode alterar**; o pago pode alterar [F] | O contrato fala em "free account holders" [F]; a obrigação da conta, [I] | Nenhum oficial (`@icons8/react-icons` não existe no npm) [F] | Fora: o crédito e a proibição de alterar |
| **SVG Repo** | Agregador; a licença varia por arquivo [I] | Por arquivo: há MIT, CC0 e CC BY [I] | Não verificado | Nenhum | Só o arquivo de licença livre, conferido na **origem** (o repositório de onde veio) |
| **Noun Project** | 10 milhões de ícones, cerca de 200 mil conjuntos [F] | O grátis é CC BY 3.0, com crédito; o de domínio público, sem crédito; o Noun Pro dispensa o crédito [F] | O plano grátis é "Free account" [F]; a conta, [I] | Nenhum | O melhor acervo de pictograma do ofício; entra só com o Noun Pro ou no domínio público |

### 3.1 · Phosphor

- **O que oferece:** 1.512 ícones, cada um nos seis pesos [F, contagem em `@phosphor-icons/core@2.1.1/assets/<peso>/`]. O duotone é o traço com um preenchimento de fundo [F, `defs/Leaf.es.js`].
- **A licença:** MIT, «Copyright (c) 2020 Phosphor Icons» no pacote React e «Copyright (c) 2023 Phosphor Icons» no `core` [F]. Sem crédito na página: o MIT pede o aviso só na cópia do código [F]. Sem item pago no pacote [F].
- **A conta:** não exige [F].
- **O pacote:** `@phosphor-icons/react` 2.1.10, MIT, `sideEffects: false`, sem dependências, React ≥ 16.8 [F]. A última versão é de 22.05.2025, e o repositório teve envio em 06.01.2026 [F].
  - **Cada ícone leva os seis pesos** no mesmo módulo [F]: o `defs/Leaf` tem 1,36 KB comprimido, e o componente mais a base somam cerca de 0,7 KB [F, medido]. Dez ícones custam perto de 20 KB comprimidos antes da minificação [I]. Isso pesa no Essencial.
  - **A entrada padrão usa o contexto do React**, e para o componente de servidor existe a `@phosphor-icons/react/ssr` [F, README e `exports` do pacote].
  - **O Phosphor não está** na lista do `optimizePackageImports` que o Next aplica por padrão [F]. O README manda acrescentá-lo ou importar pelo caminho do arquivo (`@phosphor-icons/react/dist/csr/Leaf`) [F].
- **A personalização:** `color`, `size`, `weight`, `mirrored`, `alt` e o `IconContext` para o padrão do site [F]. A espessura não é um número: sai do peso.
- **Na esteira:** é o par natural da regra de `19-o-padrao-atlas.md`, linha 329 (o peso do ícone segue o da fonte). Uma correspondência de partida, a ajustar no olho [I]: o thin para o texto de 300, o light para o de 400 em corpo grande, o regular para o de 400 a 500 e o bold para o de 600 ou mais. O duotone fica bom com o preenchimento num tom da paleta, nunca no acento [I]. O peso escolhido fica no `identidade.md`.

### 3.2 · Lucide

- **O que oferece:** 2.322 ícones de traço, grade de 24 [F, `lucide-static@1.70.0/icons/`].
- **A licença:** ISC, «Copyright (c) 2026 Lucide Icons and Contributors»; os ícones derivados do Feather seguem o MIT, listados no próprio LICENSE [F]. Sem crédito na página [F].
- **A conta:** não exige [F].
- **O pacote:** `lucide-react` 1.70.0, ISC, de 06.11.2026, `sideEffects: false`, sem dependências [F]. O kit registra a 1.49 [F, linha 31 do `13`].
  - **Sai uma versão por dia:** a 1.67 em 03.11, a 1.68 em 04.11, a 1.69 em 05.11 e a 1.70 em 06.11 [F]. Pela regra dos sete dias (`13-tecnologia-e-estrutura.md`, seção 10, regra 3), hoje entra no máximo a 1.66.0, de 31.10.2026 [F].
  - **O `Icon.mjs` e o `context.mjs` levam `"use client"`** desde pelo menos a 1.49 [F]. Num componente de servidor, o ícone vira fronteira de cliente [I].
  - **Um ícone pesa cerca de 0,45 KB comprimido** [F, medido], sobre uma base de 1,7 KB ou mais [F, `Icon`, `createLucideIcon` e `context`, sem contar os utilitários].
  - **O Lucide está** na lista do `optimizePackageImports` padrão do Next [F].
- **A personalização:** `size`, `color`, `strokeWidth` (2 de fábrica), `absoluteStrokeWidth`, `nonScalingStroke` e um contexto para o padrão [F, código do `Icon.mjs` e documentação]. O `nonScalingStroke` mantém o traço igual em qualquer tamanho [F].
- **Na esteira:** é o visual do shadcn. O catálogo já manda "usar pouco" [F, `catalogo.md`, linha 4169]. A troca que o tira do genérico é o traço: 1,25 a 1,5 com a serifa ou com a sans fina, e o `absoluteStrokeWidth` quando o ícone muda de tamanho na página [I].

### 3.3 · Iconoir

- **O que oferece:** 1.383 ícones de traço e 288 preenchidos [F, `iconoir@7.12.2/icons/`]; traço de 1,5 de fábrica [F, `Leaf.mjs`].
- **A licença:** MIT, «Copyright (c) 2021 Luca Burgio» [F].
- **A conta:** não exige [F].
- **O pacote:** `iconoir-react` 7.12.2, MIT, de 04.11.2026, `sideEffects: false`, React 18 ou 19 [F].
  - **Pela regra dos sete dias, entra a 7.12.1** (12.08.2026) até 11.11.2026 [F].
  - **Cada ícone leva `"use client"`** e lê o `IconoirContext` [F]: o mesmo custo do Lucide no servidor [I].
  - **Um ícone pesa cerca de 0,67 KB comprimido** [F, medido].
  - **O Iconoir não está** no `optimizePackageImports` padrão [F]. As entradas são `.`, `./regular` e `./solid` [F].
- **A personalização:** `strokeWidth`, `width` e `height` (1,5 em de fábrica) e o `color` em `currentColor`, pelas props ou pelo `IconoirProvider` [F].
- **Na esteira:** o traço fino combina com o registro editorial e com a serifa leve [I]. Sem pesos, a hierarquia sai do tamanho e do traço.

### 3.4 · Heroicons

- **O que oferece:** quatro conjuntos: contorno de 24 (324), sólido de 24 (324), mini de 20 (324) e micro de 16 (316) [F, `heroicons@2.2.0`].
- **A licença:** MIT, «Copyright (c) Tailwind Labs, Inc.» [F].
- **A conta:** não exige [F].
- **O pacote:** `@heroicons/react` 2.2.0, MIT, de 18.11.2024, `sideEffects: false` [F].
  - **Sem `"use client"`:** é um componente puro, que serve no servidor sem script [F, `SunIcon.js`].
  - **Um ícone pesa cerca de 0,49 KB comprimido**, sem base compartilhada [F, medido].
  - **Três dos quatro conjuntos** (o de 20 sólido, o de 24 sólido e o de 24 de contorno) estão no `optimizePackageImports` padrão [F].
- **A personalização:** o contorno vem com `strokeWidth: 1.5`, e as props passadas o substituem, porque o componente aplica as props por cima do padrão [F, código]. A cor é `currentColor`; o tamanho, pela classe (`size-5`). O `title` dá o nome acessível [F].
- **Na esteira:** é o acervo pequeno, sem os pictogramas do ofício [I]. Serve à interface (menu, fechar, setas, confirmação) quando o site precisa de pacote e não quer script. O catálogo o chama de "visual do Tailwind, muito visto" [F, linha 4090]. Com o traço acertado, o risco cai [I].

### 3.5 · Feather

- **O que oferece:** 287 ícones de traço [F, `feather-icons@4.29.2/dist/icons/`].
- **A licença:** MIT, «Copyright (c) 2013-2023 Cole Bemis» [F].
- **A conta:** não exige [F].
- **O pacote:** `react-feather` 2.0.10, de 30.05.2022, com a dependência `prop-types`; repositório sem envio desde 13.02.2024 [F]. O `feather-icons` 4.29.2 é de 01.05.2024 [F].
- **Na esteira:** não entra. O Lucide nasceu do Feather e o mantém, com o mesmo desenho e com a licença MIT dos derivados [F, LICENSE do Lucide]. A regra 5 da seção 9.1 do `13` pede quem mantenha a tecnologia ativa [F].

### 3.6 · Remix Icon

- **O que oferece:** 3.229 arquivos SVG: 1.539 de linha, 1.539 preenchidos e o resto em outros estilos [F, `remixicon@4.9.1/icons/`]. Os ícones são de preenchimento, não de traço [F, componente React com `fill`].
- **A licença:** Remix Icon License v1.0, de janeiro de 2026 [F, `License` do repositório]:
  - **permite** o uso comercial "in personal, commercial, and client projects", inclusive "Websites"; a alteração ("Change colors, sizes, stroke styles"); e o crédito é opcional ("Attribution [...] is appreciated but not required") [F];
  - **veda** a venda dos ícones como produto e a biblioteca concorrente [F];
  - **veda** o uso "as a logo, trademark, or brand identifier" e "as a brand mark, app icon, or identity symbol" [F];
  - **dispensa o aviso** no site: "For individual use of Icons within projects (e.g., compiled apps, websites [...]), no copyright notice is required" [F];
  - **o pacote `remixicon` ainda declara Apache-2.0** no `package.json` (4.9.1), enquanto o `@remixicon/react` declara a licença nova [F]. Vale o arquivo do repositório [I].
- **A conta:** não exige [F].
- **O pacote:** `@remixicon/react` 4.9.0, de 29.01.2026, `sideEffects: false`, React ≥ 18.2 [F]. Tudo vem num módulo de 2,4 MB sem comprimir, e a poda depende do empacotador [F, tamanho; I, poda]. Sem `"use client"` [F].
- **A personalização:** `color` e `size` [F]. Não há espessura de traço, porque o desenho é de preenchimento [F].
- **Na esteira:** CONDICIONAL, como o catálogo já diz. A novidade é a proibição do "app icon": o Remix Icon nunca entra no `app/icon.svg`, no `apple-icon.png` nem no `favicon.ico` [F]. Nem no kit: a licença veda o pacote de ícones [I].

### 3.7 · Flaticon

- **O que oferece:** ícones de vários autores, em PNG no plano grátis, e em SVG, EPS, PSD e BASE64 no Premium; o editor ilimitado é do Premium [F, página de preços]. A contagem do acervo não foi verificada.
- **A licença:** o grátis "must add a link to Flaticon and credit the author"; o Premium "can use the icons without crediting the author" [F, perguntas da página de preços]. O texto da licença (`/legal`) não foi lido (403). Por isso, a proibição de logotipo e o que muda na alteração não estão verificados.
- **O preço:** R$ 55,99 por mês ou R$ 499,99 por ano [F].
- **A conta:** não verificada.
- **Na esteira:** fora. Os blocos de terceiros que embutem imagem do Flaticon já estão fora (`componentes/README.md`, linha 282). Serve para pesquisar como o ofício se desenha em pictograma, e nunca para decalcar [I].

### 3.8 · Icons8

- **O que oferece:** um contrato só para ícones, ilustrações, gráficos, fotos, imagens de IA e música [F, "Universal Multimedia License Agreement", de 27.11.2025].
- **A licença** [F, o mesmo contrato]:
  - **o grátis** "Must embed [...] at least one visible and clickable link", com o exemplo "Icons by Icons8", onde o material aparece;
  - **o grátis** "Must not make derivative copies": não pode alterar;
  - **o pago** pode fazer "reasonable changes";
  - **todos** são proibidos de registrar o material como logotipo ou marca, de treinar IA com ele e de redistribuí-lo.
- **A conta:** o contrato fala em "free account holders" [F]. Que a conta seja exigida para baixar, [I].
- **O pacote:** nenhum oficial (`@icons8/react-icons` não existe no npm) [F]. O `titanic`, da Icons8, já está vetado no kit por não ter LICENSE [F, `componentes/README.md`, linha 362].
- **Na esteira:** fora por dois motivos: o crédito e, no grátis, a proibição de alterar, que impede acertar o traço à marca.

### 3.9 · SVG Repo

- **O que oferece:** um agregador de SVG de muitas coleções [I].
- **A licença:** pelo resumo da busca, a "SVG Repo License" padrão não exige crédito, e cada arquivo mostra a sua licença: MIT, CC0, CC BY e outras [I]. A página de licenças não abriu (429).
- **A conta:** não verificada.
- **Na esteira:** serve para achar um ícone, nunca como origem. Muitos arquivos são cópias de coleções abertas [I]. Acha-se a coleção de origem, lê-se a licença lá, e a origem fica registrada (`componentes/README.md`, seção 3.2). O arquivo CC BY fica fora pela política do crédito.

### 3.10 · Noun Project

- **O que oferece:** "10M icons in thousands of styles, created & moderated by humans" e "Nearly 200,000 matching icon sets" [F, página de preços]. O grátis baixa PNG e SVG [F].
- **A licença** [F, termos de uso]:
  - **o ícone CC BY 3.0** é grátis "as long as you attribute it to the Icon creator";
  - **o ícone de domínio público** não pede crédito;
  - **quem paga** pode usar "without providing attribution".
  - O Noun Pro custa US$ 3,33 por mês, no plano anual, e traz "Royalty-free commercial licenses", "No attribution required" e a troca da cor do ícone e do fundo [F, página de preços].
  - Os termos não tratam claramente da alteração do ícone [F].
- **A conta:** o plano grátis se chama "Free account" [F]; que a conta seja exigida para baixar, [I].
- **Na esteira:** é o acervo que mais resolve o pictograma do ofício que as bibliotecas de interface não têm (a balança de cozinha, a cadeira de dentista, o pente de barbeiro) [I]. Pela política atual, entra só o ícone de domínio público, conferido um a um. Com o Noun Pro, entraria o resto (mudança 18). Os estilos variam por autor: cada site fica num autor ou num conjunto só, e o traço passa pelo da marca [I].

---

## 4. As ilustrações: o quadro

| Fonte | O que oferece | Licença no site de cliente | Conta | Pacote | Uso na esteira |
|---|---|---|---|---|---|
| **Open Peeps** | Pessoas desenhadas à mão, por partes: "over 584,688 possible combinations"; Sketch, Figma, XD e Studio; PNG e SVG [F] | CC0: "Free for commercial and personal use" [F] | Não informado; a descarga vai ao Gumroad [F] | Nenhum | **A melhor das dez** para figura humana: o traço à mão foge do plano corporativo; recolorir e recompor |
| **Open Doodles** | 33 ilustrações de pessoas, em SVG, PNG e algumas em GIF; um gerador [F] | CC0: "No need to credit, license, or anything" [F] | Não informado [F] | Nenhum | Estado vazio, 404, confirmação; pouco acervo, muito visto [I] |
| **Humaaans** | Pessoas por partes (cabelo, tronco, pernas), "like legos"; Sketch e Studio, SVG na página [F] | CC0, "Free for commercial or personal use" [F] | Não informado [F] | O `humaaans` do npm (1.7.0) não declara licença nem é do autor [F, registro; I, autoria]: não usar | O plano corporativo que mais se vê [I]; só recomposto e recolorido |
| **IRA Design** | Personagens e objetos em degradê e em contorno, cinco cores de degradê; AI, SVG e PNG; da Creative Tim [F] | MIT [F, site e repositório `ira-design/ira-illustrations`] | Não; o repositório é público [F] | Nenhum | Só a versão de contorno; o degradê arrisca as marcas de cor do anti-IA [I]; repositório parado desde 09.10.2023 [F] |
| **DrawKit** | Pacotes de ilustração 2D e 3D, ícones e animação; cada pacote é "Free" ou "Pro"; Figma, SVG, PNG, Lottie e GIF [F] | Licença própria: comercial, "Attribution is not required", pode alterar [F]; veda o pacote, a revenda, o treino de IA e o uso "in design templates" [F] | Não informado; pede cadastro para favoritos [F] | Nenhum | CONDICIONAL: só no repositório do cliente, nunca no kit nem na base, que são modelo [I]; só os pacotes "Free" |
| **ManyPixels** | Galeria em cinco estilos (Playstroke, Birdview, Chromablue, Colossalflat, Azureline), por categoria [F] | Licença própria: "any project, commercial or personal without attribution or any costs"; veda o pacote e o serviço concorrente [F] | Não informado [F] | Nenhum | CONDICIONAL; o formato e a troca de cor não foram verificados |
| **unDraw** | Ilustrações planas com a cor principal trocada no site ("Customize your main color on-the-fly"); SVG e PNG [F]; cerca de 1.800 pela paginação [I] | Licença própria: comercial, sem crédito, pode alterar [F]; veda o treino e o desenvolvimento de IA, o serviço concorrente, o pacote e a descarga por automação sem consentimento [F] | Não informado [F] | Nenhum | CONDICIONAL; a figura mais reconhecível do modelo de SaaS [I]: o último recurso |
| **Blush** | Coleções de vários ilustradores, com composição no editor; o grátis baixa PNG; o Pro, SVG, alta resolução e filtros de cor [F, documentação do Pro] | Licença própria, a mesma nos dois planos: comercial e sem crédito; veda a revenda, o produto de loja e o serviço concorrente [F] | O plano grátis começa com o cadastro [I] | Nenhum | Para Humaaans, Open Peeps e Open Doodles, baixar das origens, que são CC0 [I]; o resto fica fora sem o Pro (o PNG do grátis não se recolore) |
| **Storyset** | Cinco estilos (Rafiki, Bro, Amico, Pana, Cuate); troca de cor, fundo (oculto, simples, detalhado), camadas e animação no editor [F] | Grátis com crédito "as stated by the Company from time to time"; sem crédito só com a assinatura do Flaticon [F] | Não informado; há limite de descargas por dia [F] | Nenhum | Fora pela política do crédito |
| **Ouch! (Icons8)** | Ilustrações em vários estilos [I] | O contrato da Icons8: o grátis com vínculo e sem alterar; o pago sem vínculo [F, contrato]; o grátis em PNG e o SVG no pago [I] | O contrato fala em conta grátis [F] | Nenhum | Fora: o crédito e a proibição de alterar |

### 4.1 · Notas de uso que valem para as dez

- **O kit não guarda o arquivo de ninguém.** unDraw, ManyPixels, DrawKit e Blush vedam reunir os desenhos em pacote [F]; o DrawKit veda também o uso "in design templates" [F]. A pasta `producao/` e a `base/` são modelo de site [I]. O arquivo entra no repositório do cliente, baixado à mão, com a origem e a data no `decisoes.md`.
- **O CC0 dispensa o crédito e o aviso** [F, as páginas de Open Peeps, Open Doodles e Humaaans]. O MIT do IRA Design pede o aviso na cópia, e não na página [I, leitura do MIT]. O arquivo vai ao lado: `LICENCA-ira-design.txt`, como manda a seção 3.2 do `componentes/README.md`.
- **A troca de cor** no SVG é a troca do `fill` e do `stroke` pelos tokens da paleta (`currentColor` ou `var(--…)`) [I]. Num PNG não se faz com qualidade. Por isso, o PNG do grátis do Blush e do Flaticon não serve à identidade [I].
- **A composição:** Open Peeps e Humaaans trocam as partes nos arquivos de Sketch e Figma [F]. O DrawKit e a Storyset separam as camadas [F]. A recomposição é o que tira a figura da cara de banco [I].
- **Na saúde,** as regras do conselho valem para a figura como para a foto [I, por analogia com `08-imagem-e-fotografia.md`, seção 2.1]. Nada de corpo, de resultado, de prato "ideal" (`nichos/nutricao.md`, linha 159) nem de figura que se passe pelo profissional ou pelo paciente.

---

## 5. O risco de parecer genérico

Li o catálogo de marcas (`esteira/11-anti-ia.md`, seção 5). As que tocam este repertório:

| Marca | O que acusa | Como cada fonte cai nela | Como evitar |
|---|---|---|---|
| **K5** (linha 349) | Emoji ou glifo como ícone | Nenhuma das dez de ícone; cai quem não usa nenhuma | Uma biblioteca, num peso |
| **D4** (linha 405) | A ausência de ícones desenhados, num traço e num peso | Misturar Lucide e Heroicons na mesma página; misturar autores do Noun Project ou do SVG Repo | Um conjunto por site, registrado no `identidade.md`; o ícone que falta é desenhado por cima da grade do conjunto, no mesmo traço |
| **L3** (linha 332) | O quadradinho com ícone acima de cada título | Qualquer biblioteca grande, que tem um ícone para tudo [I] | Tirar o ícone, e não trocá-lo; o ícone fica na linha do texto, no tamanho da letra, ou vira o objeto do ofício em foto |
| **L8** (linha 337) | O componente de biblioteca sem adaptação | O Lucide com o traço de 2 px de fábrica; o Heroicons no `size-6` de fábrica | O traço e o tamanho saírem do tipo, por um componente só (`components/icone.tsx`, mudança 2) |
| **M1** (linha 360) | O mesmo efeito em série | O ícone animado em todo cartão (os ícones animados do catálogo) | Um ícone que responde, num papel só (`09-movimento.md`, seção 13) |
| **I1** (linha 387) | A ilustração genérica | A cena plana de escritório na cor de fábrica (unDraw, Storyset, ManyPixels, Humaaans) | Transformar: a paleta, a recomposição, o traço; ou não usar |
| **I3** (linha 389) | A ilustração montada com formas primitivas | Montar a figura de partes simples sem desenho; o degradê do IRA Design sobre formas geométricas [I] | Partir de desenho real (Open Peeps, à mão), e não de círculo e retângulo |
| **Os clichês do ramo** (`nichos/`) | A maçã e a balança na nutrição; o dente com brilho; o estetoscópio | O acervo grande oferece o clichê primeiro na busca [I] | Procurar o objeto do ofício deste cliente (o que ele usa, o que está no consultório), e não o símbolo do ramo |

**Como cada fonte se usa sem cair numa marca** [I, salvo onde marcado]:

1. **Personalizar.** O traço (Lucide, Iconoir, Heroicons) ou o peso (Phosphor) sai do peso do texto. A cor é `currentColor`, nunca o acento em todo ícone. O tamanho é o da letra ao lado, ou uma escala própria, registrada.
2. **Combinar.** Numa página, um conjunto. Entre os sites, a escolha muda: o teste de unicidade (`04-direcao-de-arte.md`, passo 9) passa a ter mais um eixo.
3. **Desenhar por cima.** O ícone que falta sai da grade do conjunto (24 no Lucide, no Iconoir e no Heroicons; 256 no Phosphor [F, os `viewBox`]), no mesmo traço e com os mesmos cantos. As licenças MIT, ISC e CC0 e a do Remix permitem alterar [F]. A grátis da Icons8 não [F]. O ícone de um autor do Noun Project ou do Flaticon, redesenhado a partir do original, é obra derivada: ou se tem a licença, ou se desenha do zero, só com a ideia [I, não é parecer jurídico].
4. **Ligar ao mundo da marca.** A ilustração entra na matéria da marca (o papel, o linho, a cerâmica, o latão), e não como figura solta sobre o fundo. Por exemplo, o desenho de traço à mão impresso no cartão do consultório [I].

**O que substitui melhor cada elemento genérico** [I]:

| Elemento genérico | O melhor substituto | Por quê |
|---|---|---|
| Emoji na navegação ou no botão | Phosphor no peso do texto | Os seis pesos acompanham a tipografia sem desenho próprio |
| O ícone de traço de 2 px do shadcn | Iconoir de 1,5, ou o Lucide com o traço acertado | O traço fino lê como escolha, não como padrão |
| A fileira de cartões com ícone | Nenhum ícone; o conteúdo, a foto, o número com fonte | A marca está na forma, não no ícone escolhido |
| O pictograma do ofício que a biblioteca não tem | O SVG próprio, por cima da grade do conjunto; ou o domínio público do Noun Project | Mantém o traço único |
| A ilustração de pessoas em escritório | A foto real; ou o Open Peeps recomposto, na paleta, no estado vazio e na 404 | O traço à mão é menos associado ao modelo de SaaS |
| A cena "hero" ilustrada | Nenhuma ilustração de biblioteca: a foto, o diagrama do ofício ou a peça-assinatura encomendada | A capa é o momento de exibição (`00-principios.md`, seção 9); a figura de banco a esvazia |

---

## 6. As recomendações de maior peso

1. **Um conjunto de ícones por site, decidido na direção de arte,** com o peso ou o traço tirado do texto e registrado no `identidade.md` (mudanças 2, 3, 4 e 7). É a mudança que mais tira o site da cara de modelo, e custa uma linha de decisão.
2. **Quatro pacotes na lista aprovada,** com a versão conferida: `@phosphor-icons/react` 2.1.10, `@heroicons/react` 2.2.0, `iconoir-react` (a 7.12.1 até 11.11.2026) e `lucide-react` (a 1.66.0 até a 1.70.0 completar sete dias, em 13.11.2026) (mudança 1). No Essencial, o padrão continua o SVG próprio copiado, com a licença ao lado.
3. **Um componente só para o ícone** (`components/icone.tsx`), que fixa o tamanho, o traço, o `currentColor` e o `aria-hidden` [I]. A biblioteca troca sem mexer nas páginas, e a régua confere um lugar.
4. **A ilustração de licença livre volta, transformada e no lugar certo:** o estado vazio, a 404, o erro, a confirmação e o passo a passo. Nunca a capa nem a peça-assinatura (mudança 6). A ordem de escolha é Open Peeps, Open Doodles, Humaaans e IRA Design (contorno); depois DrawKit, ManyPixels e unDraw.
5. **Corrigir o unDraw no kit** (mudança 16) e **registrar os que ficam fora** pelo crédito: Flaticon, Icons8 e Ouch!, Storyset, Noun Project grátis, Blush grátis e SVG Repo CC BY (mudança 17).
6. **Levar aos sócios a licença paga** (Noun Pro, de US$ 40 por ano [F, US$ 3,33 × 12], ou o Flaticon Premium), que abre o pictograma do ofício sem crédito (mudança 18).

---

## 7. As fontes

**Ícones**
- Phosphor: https://github.com/phosphor-icons/react (README; LICENSE); https://github.com/phosphor-icons/homepage/blob/master/LICENSE; https://github.com/phosphor-icons/core/blob/main/LICENSE; https://registry.npmjs.org/@phosphor-icons/react; https://cdn.jsdelivr.net/npm/@phosphor-icons/react@2.1.10/; https://data.jsdelivr.com/v1/packages/npm/@phosphor-icons/core@2.1.1
- Lucide: https://github.com/lucide-icons/lucide/blob/main/LICENSE; https://lucide.dev/guide/react/basics/stroke-width; https://registry.npmjs.org/lucide-react; https://cdn.jsdelivr.net/npm/lucide-react@1.70.0/dist/esm/Icon.mjs; https://data.jsdelivr.com/v1/packages/npm/lucide-static@1.70.0
- Iconoir: https://github.com/iconoir-icons/iconoir/blob/main/LICENSE; https://registry.npmjs.org/iconoir-react; https://cdn.jsdelivr.net/npm/iconoir-react@7.12.2/
- Heroicons: https://github.com/tailwindlabs/heroicons/blob/master/LICENSE; https://registry.npmjs.org/@heroicons/react; https://cdn.jsdelivr.net/npm/@heroicons/react@2.2.0/24/outline/esm/SunIcon.js
- Feather: https://github.com/feathericons/feather/blob/main/LICENSE; https://registry.npmjs.org/react-feather; https://registry.npmjs.org/feather-icons
- Remix Icon: https://github.com/Remix-Design/RemixIcon/blob/master/License; https://registry.npmjs.org/@remixicon/react; https://registry.npmjs.org/remixicon
- Flaticon: https://www.flaticon.com/pricing (lida); https://www.flaticon.com/legal (não lida, 403)
- Icons8: https://intercom.help/icons8-7fb7577e8170/en/articles/5534926-universal-multimedia-license-agreement-for-icons8 (lida); https://intercom.help/icons8-7fb7577e8170/en/articles/5136841-are-your-icons-free-for-commercial-use (lida); https://icons8.com/license (não lida, 403)
- SVG Repo: https://www.svgrepo.com/page/licensing/ (não lida, 429; resumo de busca)
- Noun Project: https://thenounproject.com/legal/terms-of-use/; https://thenounproject.com/pricing/
- Next.js: https://nextjs.org/docs/app/api-reference/config/next-config-js/optimizePackageImports (atualizada em 19.12.2025)

**Ilustrações**
- Storyset: https://storyset.com/terms; https://storyset.com/
- unDraw: https://undraw.co/license; https://undraw.co/; https://undraw.co/illustrations
- DrawKit: https://www.drawkit.com/license; https://www.drawkit.com/
- ManyPixels: https://www.manypixels.co/gallery (a licença está na própria página)
- Ouch! e Icons8: o contrato acima; https://icons8.com/blog/articles/ouch-vector-illustrations/ e https://icons8.com/illustrations (não lidas, 403; resumo de busca)
- IRA Design: https://iradesign.io/; https://github.com/ira-design/ira-illustrations (MIT, pela API do GitHub)
- Humaaans: https://www.humaaans.com/; https://registry.npmjs.org/humaaans
- Open Doodles: https://www.opendoodles.com/
- Blush: https://blush.design/license; https://docs.blush.design/welcome-to-blush/blush-pro; https://intercom.help/blushdesign/en/articles/4865890-what-does-the-free-plan-include (404; o plano grátis, só pelo resumo de busca)
- Open Peeps: https://www.openpeeps.com/

---

## 8. O que não verifiquei

- O texto da licença do Flaticon, inclusive a proibição de logotipo e a obrigação da conta.
- A página de licença da Icons8 e a de ilustrações (o Ouch!): o formato do grátis e o do pago estão só pelo resumo de busca.
- A lista de licenças do SVG Repo e a obrigação da conta.
- O formato de descarga e a troca de cor do ManyPixels; o total de ilustrações do unDraw (o 1.800 é a paginação vezes 40); o formato de saída da Storyset.
- O preço do Blush Pro e o do plano pago da Icons8. As fontes de busca divergem, e não os uso.
- Se o plano grátis do Blush, da Storyset, do DrawKit, do unDraw e do ManyPixels exige conta: as páginas não dizem.
- O peso real de cada pacote no build: o que medi é o arquivo publicado comprimido, sem minificar.

---

## 9. Mudanças no kit

Cada mudança traz o arquivo e a linha, o texto atual copiado exato, a ação, o texto novo e o motivo. Nenhuma está aplicada. Onde o texto novo cita a aprovação, a data fica entre colchetes para quem aplicar.

### Mudança 1 · A pilha: os ícones

- **Arquivo e linha:** `esteira/13-tecnologia-e-estrutura.md`, linha 31.
- **Texto atual:** "| Ícones | **lucide-react** em três ícones, e SVG próprio | 1.49 | No Atlas, o de copiar e o de confirmado (o botão de copiar) e o de fechar (o painel do menu); o resto é SVG do projeto | O glifo do WhatsApp é o oficial (Simple Icons, CC0); ícone desenhado à mão para cada marca quando a identidade pede |"
- **Ação:** alterar.
- **Texto novo:**
  > | Ícones | **Um conjunto por site**, escolhido na direção de arte: o SVG próprio (`components/simbolos.tsx`, o padrão do Essencial) ou um destes pacotes: `@phosphor-icons/react` (MIT), `@heroicons/react` (MIT), `iconoir-react` (MIT) e `lucide-react` (ISC). No Atlas, o `lucide-react` 1.49 em três ícones | 2.1.10 · 2.2.0 · 7.12.2 · 1.70.0, conferidas no npm em 08.11.2026; entra a mais nova com sete dias ou mais (seção 10, regra 3) | Os ícones da interface, num traço e num peso, acertados ao texto (`../03-da-identidade-ao-codigo.md`, seção 6.1) | O glifo do WhatsApp é o oficial (Simple Icons, CC0). O `lucide-react` e o `iconoir-react` marcam os módulos com `"use client"`; o Heroicons não; o Phosphor tem a entrada `@phosphor-icons/react/ssr` para o servidor. Sem script (o Essencial), copia-se o desenho para o SVG próprio, com a licença ao lado (`../componentes/README.md`, seção 3.2) |
- **Motivo:** o condutor liberou acrescentar dependências à lista aprovada (08.11.2026). A linha só conhecia o Lucide. A versão do kit (1.49) ficou 21 versões atrás. E o custo de script de cada pacote decide o uso no Essencial [F, seções 3.1 a 3.4].

### Mudança 2 · A ponte: os ícones da interface

- **Arquivo e linha:** `03-da-identidade-ao-codigo.md`, depois da linha 123.
- **Texto atual (a linha de referência):** "3. **Confira o resultado:** o `npm run pronto` acusa o ícone de fábrica."
- **Ação:** acrescentar, depois dela.
- **Texto novo:**
  > ### 6.1 · Os ícones da interface
  >
  > 1. **Escolha um conjunto para o site**, na direção de arte, e registre-o no `identidade.md` ("Forma", a linha "Ícones"). As opções e o custo de cada uma estão em `producao/componentes/catalogo.md`, seção 13, e no estudo `producao/estudos/2026-11-08-repertorio-icones-e-ilustracoes.md`.
  > 2. **Acerte o peso ao texto ao lado** (`producao/esteira/19-o-padrao-atlas.md`, seção 6.1, item 9):
  >    - no Phosphor, pelo `weight`, do thin ao bold;
  >    - no Lucide, no Iconoir e no contorno do Heroicons, pelo `strokeWidth`.
  >
  >    O traço de fábrica (2 no Lucide, 1,5 no Iconoir e no Heroicons) só fica se for a escolha registrada.
  > 3. **Um componente só** (`components/icone.tsx`) recebe o ícone e fixa o tamanho, o traço, o `currentColor` e o `aria-hidden="true"`. O ícone que significa algo ganha o nome (`producao/esteira/16-acessibilidade.md`, seção 3.12). Nenhuma página importa a biblioteca direto.
  > 4. **No servidor:**
  >    - o Heroicons e o SVG próprio servem sem script;
  >    - o Phosphor, pela `@phosphor-icons/react/ssr`;
  >    - o Lucide e o Iconoir levam `"use client"`, por isso, no Essencial, copie o `<path>` para o SVG próprio, com a linha de origem e a licença ao lado (`producao/componentes/README.md`, seção 3.2).
  >
  >    Fora do Lucide e do Heroicons, que o Next já otimiza, ponha o pacote em `experimental.optimizePackageImports` no `next.config.ts`.
  > 5. **O ícone que falta** se desenha na grade do conjunto (24, ou 256 no Phosphor), com o mesmo traço e os mesmos cantos, e fica em `components/simbolos.tsx`. Nunca se mistura outra biblioteca na mesma página.
  > 6. **Confira:**
  >    - `grep` do pacote fora de `components/icone.tsx` não acha nada;
  >    - o script inicial da página não cresce com o ícone (`producao/qualidade/08-desempenho.md`).
- **Motivo:** a seção 6 só trata do ícone da aba. A decisão do ícone da interface não tinha lugar na ponte da identidade ao código. Sem ela, vale o padrão de fábrica, que é a marca L8 [I].

### Mudança 3 · O modelo de identidade: o campo dos ícones

- **Arquivo e linha:** `esteira/modelos/identidade.md`, depois da linha 156.
- **Texto atual (a linha de referência):** "| Textura | | |"
- **Ação:** acrescentar, depois dela.
- **Texto novo:**
  > | Ícones (o conjunto, o peso ou o traço, o tamanho junto do texto, a origem e a licença; o que se desenha à parte) | | |
- **Motivo:** a D4 e o `19`, linha 329, pedem um traço e um peso. Sem o campo, a escolha não se registra nem se confere no teste de unicidade.

### Mudança 4 · A marca D4: o traço acertado ao texto

- **Arquivo e linha:** `esteira/11-anti-ia.md`, linha 405.
- **Texto atual:** "| D4 | **Ícones desenhados**, de uma biblioteca real ou SVG autoral, num traço e num peso | Nenhum emoji, nenhum glifo Unicode como ícone | — |"
- **Ação:** alterar.
- **Texto novo:**
  > | D4 | **Ícones desenhados**, de uma biblioteca real ou SVG autoral, num traço e num peso, **acertados ao texto ao lado** (o peso ou a espessura escolhidos na direção de arte, e não o de fábrica) | Nenhum emoji, nenhum glifo Unicode como ícone; um conjunto só por site; o conjunto e o traço registrados no `identidade.md` | `../03-da-identidade-ao-codigo.md`, seção 6.1; `../componentes/catalogo.md`, seção 13 |
- **Motivo:** o ícone de fábrica é o mesmo em todo site gerado. A D4 já pede um traço só, e o acerto ao texto está no `19`, linha 329, mas não no catálogo que a avaliação anti-IA usa. A coluna "Onde se faz" estava vazia.

### Mudança 5 · A marca I1: a exceção da ilustração transformada

- **Arquivo e linha:** `esteira/11-anti-ia.md`, depois da linha 394 (a linha da I8, a última da tabela 5.7), com uma linha em branco antes.
- **Texto atual (a linha de referência, começo):** "| I8 | **A figura cortada pela caixa** (desde 17.10.2026; a carta de /para-quem do Atlas) |"
- **Ação:** acrescentar, depois da tabela.
- **Texto novo:**
  > **Exceção (I1), desde [data da aprovação]:** não é a I1 a ilustração de biblioteca de licença livre transformada, nas condições de `08-imagem-e-fotografia.md`, seção 2.3: recolorida pela paleta, recomposta, no traço da marca, num estado vazio, num erro ou num passo a passo, que passa no teste do desconhecido (passo 5). A mesma figura como veio, na cor de fábrica e na cena de escritório, é a I1 [NV, até a primeira avaliação com ela].
- **Motivo:** a reforma pede uma esteira que substitui, e não só retira. Sem a exceção, a I1 veda as dez fontes de ilustração por igual, inclusive as CC0 de traço à mão.

### Mudança 6 · A ilustração de biblioteca

- **Arquivo e linha:** `esteira/08-imagem-e-fotografia.md`, depois da linha 84.
- **Texto atual (a linha de referência):** "Montado com formas primitivas que fingem ser figura, sem referência, é a marca I3 (`11-anti-ia.md`)."
- **Ação:** acrescentar, depois dela.
- **Texto novo:**
  > **Não é figura improvisada: a ilustração de biblioteca de licença livre** (desde [data da aprovação], a pedido do condutor, na reforma de 08.11.2026). A suspensão trata do que a produção desenha. A figura de um acervo de terceiros pode entrar [P][C], com seis condições:
  > 1. **A licença sem crédito na página,** lida no dia e registrada no `decisoes.md`, com a origem e a data: CC0 (Open Peeps, Open Doodles, Humaaans), MIT (IRA Design), ou a própria que permite o site de cliente sem crédito (unDraw, DrawKit nos pacotes grátis, ManyPixels). Baixada à mão, uma a uma: o unDraw e o ManyPixels vedam a descarga por automação sem consentimento. O arquivo mora no repositório do cliente, nunca no kit nem na base.
  > 2. **Transformada:** as cores trocadas pelos tokens da paleta, no SVG; a figura recomposta (as partes do Open Peeps e do Humaaans, as camadas do DrawKit); o traço e os cantos da marca. A figura como veio é a I1 (`11-anti-ia.md`).
  > 3. **No lugar certo:** o estado vazio, a página de erro e a 404, a confirmação do formulário, o passo a passo. Nunca a capa, nunca a peça-assinatura, nunca no lugar da foto onde gente e lugar são a prova (I6).
  > 4. **Na saúde,** nada de corpo, de resultado, de prato "ideal" nem de figura que se passe pelo profissional ou pelo paciente (seção 2.1, item 2; `nichos/nutricao.md`).
  > 5. **Um acervo e um estilo por site,** como os ícones.
  > 6. **O teste do desconhecido e o de unicidade** (`04-direcao-de-arte.md`, passos 8 e 9).
  >
  > Fica fora o que exige crédito no plano grátis (Storyset, Ouch!, Flaticon) e o PNG que não se recolore (o grátis do Blush). Humaaans, Open Peeps e Open Doodles se baixam das origens, que são CC0, e não do Blush. As fontes e as licenças estão em `../estudos/2026-11-08-repertorio-icones-e-ilustracoes.md`, seção 4.
- **Motivo:** a seção 2.3 suspende a figura desenhada pela produção e não trata da figura de terceiros. A lacuna se lia como vedação, e o pet shop ficou sem a imagem que as referências do nicho usam (`nichos/pet-shop.md`, linha 215). A licença das sete fontes permite o site de cliente sem crédito [F].

### Mudança 7 · O padrão Atlas: o peso do ícone

- **Arquivo e linha:** `esteira/19-o-padrao-atlas.md`, linha 329.
- **Texto atual:** "   - **Os ícones:** com o peso do texto ao lado; na Apple, cada peso dos símbolos corresponde a um peso da fonte [V]."
- **Ação:** alterar, mantendo o recuo de três espaços da linha atual (é o subitem do item 9).
- **Texto novo:**
  > - **Os ícones:** com o peso do texto ao lado; na Apple, cada peso dos símbolos corresponde a um peso da fonte [V]. No site, o peso sai do `weight` do Phosphor ou do `strokeWidth` do Lucide, do Iconoir e do Heroicons. Ele fica no `identidade.md` e entra por um componente só (`../03-da-identidade-ao-codigo.md`, seção 6.1).
- **Motivo:** a regra existia, mas não dizia como se cumpre com as bibliotecas do kit nem onde se registra.

### Mudança 8 · O catálogo: a abertura da seção 13

- **Arquivo e linha:** `componentes/catalogo.md`, linha 4034.
- **Texto atual:** "O ícone desenhado num traço e num peso (`../esteira/11-anti-ia.md`, K5): um conjunto por site, no traço da identidade. Ilustração genérica de banco é marca de IA; o glifo de marca de terceiro, só o oficial."
- **Ação:** alterar.
- **Texto novo:**
  > O ícone desenhado num traço e num peso (`../esteira/11-anti-ia.md`, K5 e D4): um conjunto por site, com o peso ou o traço acertado ao texto e registrado no `identidade.md` (`../03-da-identidade-ao-codigo.md`, seção 6.1). Ilustração de banco **como veio** é marca de IA (I1). A de licença livre, transformada, entra nas condições de `../esteira/08-imagem-e-fotografia.md`, seção 2.3. O glifo de marca de terceiro, só o oficial. O estudo das fontes, com as licenças lidas em 08.11.2026: `../estudos/2026-11-08-repertorio-icones-e-ilustracoes.md`.
- **Motivo:** liga a seção às mudanças 2, 4 e 6 e ao estudo.

### Mudança 9 · O catálogo: Heroicons

- **Arquivo e linha:** `componentes/catalogo.md`, linha 4090.
- **Texto atual:** "- **Cuidados:** Visual do Tailwind, muito visto. Fixar a versão."
- **Ação:** alterar.
- **Texto novo:**
  > - **Cuidados:** Visual do Tailwind, muito visto: o `strokeWidth` (1,5 de fábrica) acertado ao texto. 2.2.0 (18.11.2024), conferida em 08.11.2026. São 324 de contorno, 324 sólidos, 324 mini e 316 micro. Sem `"use client"`: serve no servidor, sem script. O Next já o otimiza (`optimizePackageImports`). Acervo pequeno: sem os pictogramas do ofício.
- **Motivo:** a versão, o tamanho do acervo e o comportamento no servidor, conferidos [F, seção 3.4].

### Mudança 10 · O catálogo: Iconoir

- **Arquivo e linha:** `componentes/catalogo.md`, linha 4123.
- **Texto atual:** "- **Cuidados:** Fixar a versão ao instalar."
- **Ação:** alterar.
- **Texto novo:**
  > - **Cuidados:** 7.12.2 (04.11.2026); pela regra dos sete dias, a 7.12.1 até 11.11.2026. São 1.383 de traço e 288 preenchidos. Cada ícone leva `"use client"` e lê o `IconoirProvider`: no Essencial, copiar o desenho para o SVG próprio. Fora do `optimizePackageImports` padrão: acrescentar no `next.config.ts`.
- **Motivo:** a versão e o custo de script no servidor, conferidos [F, seção 3.3]. O texto atual não diz nada que a regra geral não diga.

### Mudança 11 · O catálogo: Lucide

- **Arquivo e linha:** `componentes/catalogo.md`, linha 4169.
- **Texto atual:** "- **Cuidados:** É o visual shadcn mais reconhecível: usar pouco. Os derivados do Feather são MIT; versão do kit: 1.49."
- **Ação:** alterar.
- **Texto novo:**
  > - **Cuidados:** É o visual shadcn mais reconhecível: nunca com o traço de 2 px de fábrica onde o texto é fino. O `strokeWidth`, o `absoluteStrokeWidth` e o `nonScalingStroke` acertam o traço. Os derivados do Feather são MIT. Versão do kit: 1.49; no npm, 1.70.0 (06.11.2026), com uma versão por dia: entra a mais nova com sete dias ou mais (a 1.66.0 em 08.11.2026). São 2.322 ícones. O `Icon` e o contexto levam `"use client"`: no Essencial, copiar o desenho para o SVG próprio. O Next já o otimiza.
- **Motivo:** a versão de hoje, o ritmo de lançamento contra a regra dos sete dias, e o custo de script no servidor [F, seção 3.2].

### Mudança 12 · O catálogo: Phosphor

- **Arquivo e linha:** `componentes/catalogo.md`, linha 4203.
- **Texto atual:** "- **Cuidados:** Versão não nas notas: fixar ao instalar."
- **Ação:** alterar.
- **Texto novo:**
  > - **Cuidados:** 2.1.10 (22.05.2025), conferida em 08.11.2026; são 1.512 ícones em seis pesos. Cada ícone leva os seis pesos no módulo (cerca de 1,4 KB comprimido): contar no Essencial. No componente de servidor, importar de `@phosphor-icons/react/ssr`, sem o `IconContext`. Fora do `optimizePackageImports` padrão: acrescentar no `next.config.ts`. O peso sai do peso do texto.
- **Motivo:** a versão, o custo por ícone e a entrada de servidor, conferidos [F, seção 3.1].

### Mudança 13 · O catálogo: Remix Icon

- **Arquivo e linha:** `componentes/catalogo.md`, linha 4247.
- **Texto atual:** "- **Cuidados:** Remix Icon License v1.0 (jan/2026), não mais Apache: proibido usar ícone como logotipo ou identificador da marca e vender os ícones; só no repositório do cliente."
- **Ação:** alterar.
- **Texto novo:**
  > - **Cuidados:** Remix Icon License v1.0 (jan/2026), não mais Apache. Proibido usar ícone como logotipo, identificador da marca ou "app icon": nunca no `app/icon.svg`, no `apple-icon.png` nem no `favicon.ico`. Proibido também vender os ícones e fazer biblioteca concorrente. Crédito opcional; no site, sem aviso. Só no repositório do cliente. O pacote `remixicon` (4.9.1) ainda declara Apache-2.0 no `package.json`: vale o `License` do repositório. `@remixicon/react` 4.9.0 (29.01.2026). Ícones de preenchimento: sem espessura de traço.
- **Motivo:** a licença cita "app icon" [F]. O kit gera o ícone da aba do símbolo da marca (`03-da-identidade-ao-codigo.md`, seção 6). A divergência do `package.json` engana quem confere só pelo npm [F].

### Mudança 14 · O catálogo: o Feather e as ilustrações de biblioteca

- **Arquivo e linha:** `componentes/catalogo.md`, depois da linha 4286 (a origem do Tabler Icons, a última entrada da seção 13).
- **Texto atual (a linha de referência):** "- **Origem:** [repositório](https://github.com/tabler/tabler-icons) · [site](https://tabler.io/icons) · aviso: «Copyright (c) 2020-2026 Paweł Kuna» · inventário: estudo de 12.10.2026"
- **Ação:** acrescentar, depois dela, com uma linha em branco antes de cada entrada.
- **Texto novo:**
  > ### Feather
  >
  > [todos] · MIT · **não entra** · pacote npm · dependência nova: **sim** (react-feather)
  >
  > - **Peças:**
  >   - `react-feather`: 287 ícones de traço
  > - **Por quê:** Nenhum: o Lucide é o derivado mantido, com o mesmo desenho.
  > - **Cuidados:** O `react-feather` 2.0.10 é de 30.05.2022, e o repositório está sem envio desde 13.02.2024. Usar o Lucide.
  > - **Origem:** [repositório](https://github.com/feathericons/feather) · aviso: «Copyright (c) 2013-2023 Cole Bemis» · inventário: estudo de 08.11.2026
  >
  > ### Open Peeps ★
  >
  > [P][C] · CC0 · LIBERADO · cópia do arquivo · dependência nova: não
  >
  > - **Peças:**
  >   - `figuras por partes`: braços, pernas, rostos, roupas e cabelos de traço à mão, em Sketch, Figma, XD, Studio, SVG e PNG
  > - **Por quê:** A figura humana de traço à mão, menos associada ao modelo de SaaS; recomposta e na paleta.
  > - **Cuidados:** Só transformada, nas condições de `../esteira/08-imagem-e-fotografia.md`, seção 2.3. Baixar da origem (CC0), e não do Blush.
  > - **Trazer:** baixar à mão de openpeeps.com
  > - **Origem:** [site](https://www.openpeeps.com) · Pablo Stanley · inventário: estudo de 08.11.2026
  >
  > ### Open Doodles
  >
  > [P][C] · CC0 · LIBERADO · cópia do arquivo · dependência nova: não
  >
  > - **Peças:**
  >   - `33 ilustrações`: pessoas em traço à mão, em SVG, PNG e GIF
  > - **Por quê:** Estado vazio, 404 e confirmação, no traço à mão.
  > - **Cuidados:** Acervo pequeno e muito visto: recompor. Condições de `../esteira/08-imagem-e-fotografia.md`, seção 2.3.
  > - **Trazer:** baixar à mão de opendoodles.com
  > - **Origem:** [site](https://www.opendoodles.com) · Pablo Stanley · inventário: estudo de 08.11.2026
  >
  > ### Humaaans
  >
  > [P][C] · CC0 · LIBERADO · cópia do arquivo · dependência nova: não
  >
  > - **Peças:**
  >   - `figuras por partes`: cabelo, tronco e pernas, em Sketch e Studio, e SVG
  > - **Por quê:** A figura montável, para o passo a passo.
  > - **Cuidados:** O estilo plano mais visto: só recomposto e recolorido. O `humaaans` do npm não declara licença nem é do autor: não usar.
  > - **Trazer:** baixar à mão de humaaans.com
  > - **Origem:** [site](https://www.humaaans.com) · Pablo Stanley · inventário: estudo de 08.11.2026
  >
  > ### IRA Design
  >
  > [P][C] · MIT · LIBERADO · cópia do repositório · dependência nova: não
  >
  > - **Peças:**
  >   - `personagens e objetos`: em degradê e em contorno, em AI, SVG e PNG
  > - **Por quê:** A versão de contorno aceita o traço e a cor da marca.
  > - **Cuidados:** O degradê arrisca as marcas de cor do anti-IA: preferir o contorno. Repositório parado desde 09.10.2023. Manter o LICENSE ao lado (seção 3.2 do README).
  > - **Trazer:** copiar do repositório
  > - **Origem:** [repositório](https://github.com/ira-design/ira-illustrations) · [site](https://iradesign.io) · Creative Tim · inventário: estudo de 08.11.2026
  >
  > ### DrawKit (pacotes grátis)
  >
  > [P][C] · licença própria · **CONDICIONAL**, só no repositório do cliente · cópia do arquivo · dependência nova: não
  >
  > - **Peças:**
  >   - `pacotes "Free"`: ilustrações 2D e 3D, em Figma, SVG, PNG, Lottie e GIF
  > - **Por quê:** Camadas separadas, que se recompõem.
  > - **Cuidados:** Sem crédito e com alteração permitida. Vedados o pacote, a revenda, o treino de IA e o uso "in design templates": nunca no kit nem na base. Os pacotes "Pro" são pagos.
  > - **Trazer:** baixar à mão de drawkit.com
  > - **Origem:** [licença](https://www.drawkit.com/license) · inventário: estudo de 08.11.2026
  >
  > ### ManyPixels
  >
  > [P][C] · licença própria · **CONDICIONAL**, só no repositório do cliente · cópia do arquivo · dependência nova: não
  >
  > - **Peças:**
  >   - `galeria`: cinco estilos (Playstroke, Birdview, Chromablue, Colossalflat, Azureline)
  > - **Por quê:** Acervo amplo por assunto, sem crédito.
  > - **Cuidados:** Vedados o pacote, o serviço concorrente e a descarga automatizada sem consentimento: baixar à mão. Estilo plano: só transformado. Formato e troca de cor não verificados.
  > - **Trazer:** baixar à mão de manypixels.co/gallery
  > - **Origem:** [galeria e licença](https://www.manypixels.co/gallery) · inventário: estudo de 08.11.2026
  >
  > ### unDraw
  >
  > [P][C] · licença própria · **CONDICIONAL**, só no repositório do cliente · cópia do arquivo · dependência nova: não
  >
  > - **Peças:**
  >   - `ilustrações planas`: com a cor principal trocada no site, em SVG e PNG
  > - **Por quê:** O acervo grande, com a cor da marca na descarga.
  > - **Cuidados:** Vedados o treino e o desenvolvimento de IA, o pacote, o serviço concorrente e a descarga por automação sem consentimento: baixar à mão, uma a uma. É a figura mais associada ao modelo de SaaS: o último recurso, e só transformada.
  > - **Trazer:** baixar à mão de undraw.co
  > - **Origem:** [licença](https://undraw.co/license) · inventário: estudo de 08.11.2026
- **Motivo:** o catálogo não tinha o Feather nem as ilustrações de biblioteca, e o condutor pediu o repertório com a usabilidade de cada recurso. Os vereditos seguem a tabela 3.1 do `componentes/README.md`: o CC0 e o MIT são LIBERADO; a licença própria, que permite o site de cliente e veda a redistribuição, é CONDICIONAL.

### Mudança 15 · O catálogo: o índice

- **Arquivo e linha:** `componentes/catalogo.md`, linha 52.
- **Texto atual:** "| 13 | Ícones e ilustração | 22 | morphicons, dotLottie (runtime), Hairline |"
- **Ação:** alterar.
- **Texto novo:**
  > | 13 | Ícones e ilustração | 30 | morphicons, dotLottie (runtime), Hairline, Open Peeps |
- **Motivo:** as oito entradas da mudança 14. O Open Peeps leva a estrela de destaque.

### Mudança 16 · O que não entra: o unDraw

- **Arquivo e linha:** `componentes/README.md`, linha 369.
- **Texto atual:** "- **unDraw** — proíbe uso em IA; ilustração genérica (slop)"
- **Ação:** retirar (o unDraw passa ao catálogo, mudança 14).
- **Texto novo:** nenhum.
- **Motivo:** a licença proíbe treinar, ajustar ou desenvolver modelos de IA com os desenhos, e não o uso num site composto por um agente [F, https://undraw.co/license]. O uso comercial, sem crédito e com alteração, é permitido [F]. O risco de genérico fica tratado pela condição da transformação (mudança 6).

### Mudança 17 · O que não entra: o crédito obrigatório e a alteração vedada

- **Arquivo e linhas:** `componentes/README.md`, seção 6, na ordem alfabética.
- **Ação:** acrescentar seis linhas, cada uma depois da linha de referência indicada.
- **Texto novo:**
  - depois da linha 238 ("- **Blocos gratuitos do Flowbite** — …"):
    > - **Blush (plano grátis)** — só PNG, que não se recolore; o SVG e os filtros de cor são do Pro (pago). Humaaans, Open Peeps e Open Doodles se baixam das origens, CC0
  - depois da linha 269 ("- **Fancybox** — licença própria paga (VETADO)"):
    > - **Flaticon (grátis)** — vínculo ao Flaticon e crédito ao autor; só PNG (crédito obrigatório). O Premium dispensa o crédito (pago)
  - depois da linha 281 ("- **iconly.pro** — licença comercial só no plano vitalício (pago)"):
    > - **Icons8 e Ouch! (grátis)** — vínculo visível onde o material aparece, e a conta grátis não pode alterar (crédito obrigatório). O pago dispensa os dois (pago)
  - depois da linha 311 (a do Needle Engine):
    > - **Noun Project (grátis)** — CC BY 3.0, com crédito ao autor (crédito obrigatório). Entra o ícone de domínio público, conferido um a um; o Noun Pro dispensa o crédito (pago)
  - depois da linha 352 (a do Spline):
    > - **Storyset** — crédito "as stated by the Company"; sem crédito só com a assinatura do Flaticon (crédito obrigatório)
  - depois da linha 354 ("- **sunlit** — luz do sol pela janela em CSS, sem LICENSE (VETADO)"):
    > - **SVG Repo (arquivos CC BY e os de licença incerta)** — crédito obrigatório ou origem duvidosa; o de licença livre se confere e se registra na coleção de origem
- **Motivo:** as seis fontes estavam no pedido do condutor e não constavam da lista. As condições estão nas seções 3 e 4 deste estudo, com a marca de cada uma.

### Mudança 18 · A licença paga que dispensa o crédito (para os sócios)

- **Arquivo e linha:** `componentes/README.md`, depois da linha 105.
- **Texto atual (a linha de referência):** "**O crédito obrigatório fica fora** por política do Atlas: o site não leva crédito de terceiros na página. Isso vale para CC BY, ícones \"free with attribution\" e marca d'água de plano gratuito. A exceção são os créditos que a norma exige, como o do OpenStreetMap no mapa (`../esteira/14-funcionalidades/01-base-de-todo-site.md`, seção 3)."
- **Ação:** acrescentar, depois dela, **só se os sócios aprovarem o custo**.
- **Texto novo:**
  > **A licença paga que dispensa o crédito** (desde [data da decisão dos sócios]). Ela entra quando o Atlas mantém a assinatura e guarda a prova da licença de cada arquivo em `registros/`, no dia da descarga. As opções: o Noun Pro (US$ 3,33 por mês, no plano anual, conferido em 08.11.2026), o Flaticon Premium (R$ 499,99 por ano) e o plano pago da Icons8. O Flaticon só emite o documento da licença com a assinatura ativa. O custo de um site entra no orçamento dele (`../esteira/03-planos.md`, seção 7). Sem a decisão, vale o parágrafo anterior.
- **Motivo:** o pictograma do ofício (a balança de cozinha, a cadeira do dentista) está sobretudo nesses acervos [I]. A política do crédito é do Atlas, e não da lei. A decisão é de custo e de sociedade, e não de produção (`esteira/13-tecnologia-e-estrutura.md`, seção 9.1, regra 6). A exigência do documento da licença no Flaticon só apareceu em páginas secundárias da Freepik e da Magnific [I]: confirmar na página de licença, que não abriu hoje.

### Mudança 19 · O pet shop: a ilustração de biblioteca

- **Arquivo e linha:** `esteira/nichos/pet-shop.md`, linha 128.
- **Texto atual:** "- **A ilustração** é o substituto que as referências usam (JustRussel: 48 de 80 imagens em SVG; Kindred: Lottie), mas a produção de figuras do Atlas está **suspensa**: em setembro, dez figuras improvisadas foram recusadas, inclusive a mesa de tosa e a tesoura. Ilustração só **encomendada**, e só no Completo."
- **Ação:** alterar, se a mudança 6 for aprovada.
- **Texto novo:**
  > - **A ilustração** é o substituto que as referências usam (JustRussel: 48 de 80 imagens em SVG; Kindred: Lottie), mas a produção de figuras do Atlas está **suspensa**: em setembro, dez figuras improvisadas foram recusadas, inclusive a mesa de tosa e a tesoura. A peça-assinatura ilustrada, só **encomendada**, e só no Completo. A ilustração de biblioteca de licença livre, transformada, entra [P][C] no estado vazio, na 404 e no passo a passo (`../08-imagem-e-fotografia.md`, seção 2.3), nunca no lugar das fotos dos animais da casa.
- **Motivo:** o nicho é o que mais perde com a lacuna. A análise mede de 16 a 48 peças de ilustração nas referências, contra 0 no Atlas (`pet-shop.md`, linha 215).

### Mudança 20 · A direção de arte: a ilustração improvisada

- **Arquivo e linha:** `esteira/04-direcao-de-arte.md`, linha 278.
- **Texto atual:** "| Ilustração improvisada pelo agente | Ilustração é ofício. Em setembro, dez figuras desenhadas foram recusadas (panela, mesa de tosa, tesoura, elevador, manômetro); só o globo, medido do cartão impresso com 94,9% de sobreposição, passou |"
- **Ação:** alterar, se a mudança 6 for aprovada.
- **Texto novo:**
  > | Ilustração improvisada pelo agente | Ilustração é ofício. Em setembro, dez figuras desenhadas foram recusadas (panela, mesa de tosa, tesoura, elevador, manômetro); só o globo, medido do cartão impresso com 94,9% de sobreposição, passou. A ilustração de biblioteca de licença livre, transformada, não é improvisada: segue `08-imagem-e-fotografia.md`, seção 2.3 |
- **Motivo:** sem a nota, a proibição se lê como vedação de toda ilustração, e contradiz a mudança 6.

### Mudança 21 · O mapa do kit: o estudo novo

- **Arquivo e linha:** `README.md`, linha 75 (a linha de `estudos/` no mapa).
- **Texto atual (o trecho que muda):** "Desde 08.11.2026, a pedido do condutor: por que o site da Andreia Meireles saiu simples, com as dez causas na esteira e as propostas (`estudos/2026-11-08-por-que-o-site-saiu-simples.md`)."
- **Ação:** alterar o trecho (o resto da linha fica).
- **Texto novo:**
  > Desde 08.11.2026, a pedido do condutor: por que o site da Andreia Meireles saiu simples, com as dez causas na esteira e as propostas (`estudos/2026-11-08-por-que-o-site-saiu-simples.md`); e o repertório de ícones e de ilustrações, com a licença, a conta, o pacote e o uso de vinte fontes (`estudos/2026-11-08-repertorio-icones-e-ilustracoes.md`).
- **Motivo:** o mapa lista os estudos da pasta. Outros estudos do mesmo dia podem ter entrado depois (há também `estudos/2026-11-08-matriz-de-maturidade.md`): quem aplicar confere a linha no dia.
