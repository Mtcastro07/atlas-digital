---
tipo: estudo
estado: historico
atualizado: 2026-11-09
descricao: "Em 08.11.2026, o condutor do projeto, Matheus Castro Oliveira de Luna Garcia, mandou reformar a esteira para que ela seja criativa, e não limitante: a direção de arte visual como etapa primordial, desenhada em telas-chave da mesa e num…"
---

# A integração 5: o código que sobrou (registro de 08.11.2026)

**O pedido.** Em 08.11.2026, o condutor do projeto, Matheus Castro Oliveira de Luna Garcia, mandou reformar a esteira para que ela seja criativa, e não limitante: a direção de arte visual como etapa primordial, desenhada em telas-chave da mesa e num caderno em PDF aprovado antes de qualquer código; a escala tipográfica fixa por projeto; as referências premiadas como fonte; o movimento e o 3D livres com critério; o portão de qualidade das fotos; a instalação de programas e o acréscimo de dependências da lista aprovada, liberados. Ficam a lei, a norma do conselho, as licenças, o direito de imagem, a acessibilidade e a privacidade. Quatro integradores reformaram os documentos; esta integração fez o código que eles deixaram pendente (`2026-11-08-integracao-1-processo.md`, seções 4 e 7; `2026-11-08-integracao-2-cor-imagem-movimento.md`, seção 3) e, a pedido da coordenação durante o trabalho, o porte das três réguas novas da integração 3.

**O escopo.** Só estes arquivos: `base/` (o código, os testes e a documentação); `base/ferramentas/`; `ferramentas/conferir-ambiente.mjs`, `novo-site.mjs`, `portar-regua.mjs` e o `README.md` deles; `esteira/modelos/licencas-de-imagem.md` e a linha dele no `esteira/modelos/README.md`; `claude/ferramental.md`, seção 1.1 (e a frase da seção 2 que descrevia o defeito da conferência do ambiente, corrigido aqui); `gestos/` (a ilha de pausa, o CSS e o README). Nada em `esteira/11`, `12`, `19`, `20`, `99`, `esteira/README.md` nem em `qualidade/`, que eram da integração 3. Nada no site da raiz do projeto (`app/`, `components/` etc.), nada no servidor da porta 3100, nenhuma leitura de `material/painel-do-prototipo.txt` nem de `.env.local`, nenhum commit.

**O método dos testes.** Tudo se compilou e se mediu fora do projeto, na pasta de rascunho da sessão (`/private/tmp/claude-501/…/scratchpad`): uma cópia da base para os testes de desenvolvimento (`base-teste`), uma cópia limpa para a conferência final (`base-final`), e sites criados pelo próprio `novo-site` a partir do kit (`sites/` e `sites-final/`), servidos nas portas 3610 a 3614. Os servidores do rascunho foram parados no fim; o da porta 3100 não foi tocado.

---

## 1. As mudanças, o teste e o resultado

### 1.1 A escala da direção na base (DA M59; `esteira/05-tipografia.md`, seção 6.0)

**O que mudou.**
- **`base/lib/escala.ts` (novo):** a conta pura da escala. `calcularEscala(config)` parte do caráter (Sereno, Editorial, Expressivo, Monumental, com a razão e os degraus da tabela da seção 6.0, item 1), do corpo (18 e 16 px) e das larguras das telas-chave (390 e 1440 px); calcula os oito papéis num `clamp()` pela conta do Utopia (item 2); o display é um degrau acima do h1; a legenda e o rótulo têm o piso de 13 e 12 px. Aplica os ajustes da regra (o h1 do celular abaixo de 40 px, ou a faixa acima de 2,5 vezes, sobe o degrau do celular, e o ajuste fica escrito). Recusa o que fere a seção (a ordem dos papéis, o salto entre títulos vizinhos abaixo de 1,25 na mesa e de 1,2 no celular, o corpo do celular abaixo de 16 px, a faixa acima de 2,5 vezes) e avisa o que pede motivo (a razão fora da tabela, a entrelinha e o espaçamento fora das faixas do item 7, o h1 abaixo de 4 vezes o corpo, seção 6.3). `cssDaEscala` escreve a folha.
- **`base/app/escala.ts` (novo):** o arquivo que a direção preenche, com o padrão documentado no comentário: só o `carater` é obrigatório; `razao`, `corpo`, `larguras`, `degraus`, `display`, `entrelinha`, `espacamento`, `apelidos` e `soAEscala` afinam, com o motivo no `identidade.md`. A de fábrica é o Editorial, o exemplo resolvido do `03`, seção 3, dita "não é modelo".
- **`base/ferramentas/gerar-escala.mjs` (novo):** `npm run escala` grava `app/escala.css` e mostra a tabela, os saltos e os avisos; `--conferir` não grava e sai com 1 se a folha não é a que o `app/escala.ts` gera.
- **`base/app/escala.css` (gerado):** o bloco `@theme` com os oito papéis, a entrelinha e o espaçamento de cada um; os apelidos dos nomes antigos (`text-nota` = legenda, `text-destaque` = lide, `text-numero` = h3, `text-titulo` = h2), porque os módulos do kit ainda os usam (14 arquivos em `modulos/agenda` e `modulos/formulario`); e a saída dos tamanhos de fábrica do Tailwind (`--text-xs` a `--text-9xl: initial`), para nenhum tamanho escapar da escala. A tabela dos degraus vai no comentário do alto.
- **`base/app/globals.css`:** importa `./escala.css` depois da identidade; o h1, o h2 e o h3 recebem o tamanho, a entrelinha e o espaçamento do papel na folha global, dentro do `@layer base` (item 4); o `[data-papel="display"]` recebe o display (item 5).
- **`base/app/identidade.css`:** saíram os sete degraus antigos; o comentário diz onde fica a escala.
- **As páginas e os componentes de fábrica** (`app/page.tsx`, `servicos/`, `onde/`, `not-found.tsx`, `error.tsx`, `global-error.tsx`, `components/cabecalho.tsx`, `rodape.tsx`, `horario.tsx`, `texto-legal.tsx`, `ilhas/menu-celular.tsx`): os nomes antigos trocados pelos papéis (`text-nota` → `text-legenda`, `text-destaque` → `text-lide`, `text-numero` → `text-h3`; o vínculo do menu, `text-h2`); nenhum h1 com classe de tamanho; os h2 de cena sem classe. Em Serviços, o nome de cada serviço passou a h3 (o título de item), sob um h2 à vista com o título da tabela (`conteudo/site.ts`, `servicosPagina.tabela`), para não haver salto de nível: a primeira tentativa, com o h2 só para o leitor de tela, fez a régua avisar "1 salto de nível", porque ela não conta o título que não se desenha. No texto legal, a medida passou de 68ch a 66ch: com o corpo de 18 px, uma linha de 81 caracteres passou do teto de 80 da régua.
- **`base/package.json`:** os scripts `prebuild` (a escala conferida antes de todo build), `escala`, `direcao` e `fotos`.
- **`base/ferramentas/conferir-pronto.mjs`:** reprova o `app/escala.css` que não confere com o `app/escala.ts`, e o `app/escala.ts` que fere a seção 6.0.
- **`ferramentas/novo-site.mjs`:** marca o `app/escala.ts` com `[EXEMPLO]`, como os outros arquivos de fábrica: o `pronto` não aprova até a direção escolher o caráter.

**A exceção, deixada de propósito.** Os títulos das colunas do rodapé (`components/rodape.tsx`) continuam `<h2>` com a classe `text-rotulo`: o leitor de tela pede o título (WCAG 1.3.1, lei), e o papel deles é o do rótulo; com o tamanho do h2 de cena (57 px na mesa), o rodapé ficaria desmedido. É a única classe de tamanho num título da base, com o motivo no comentário. A seção 6.0, item 4, de `05-tipografia.md` não prevê o título de rótulo: fica para o dono do `05` decidir se o escreve como exceção.

**Os testes e o resultado.**
- `testes/escala.test.ts` (novo, 7 testes): os oito `clamp()` do Editorial iguais, caractere a caractere, aos do exemplo do `03`, seção 3 (o h1, `clamp(2.986rem, 1.7508rem + 5.0675vw, 6.3115rem)`, o mesmo medido no Chrome pela integração 1); o h1 dos quatro caracteres (86 e 57 px; 101 e 48; 91 e 49; 123 e 51), como na tabela da seção 6.0; nenhuma faixa acima de 2,5 vezes nos quatro, e o display do Monumental subindo do degrau 5 ao 6 no celular (de 2,97 para 2,23 vezes); o h1 do celular forçado ao degrau 4 sobe até o 6 (33,2 e 39,8 px ficam abaixo de 40); o piso de 13 px do rótulo do Monumental na mesa e o de 12 no celular com a razão 1,5; a recusa do salto curto, do corpo de 15 px e da ordem trocada; o aviso da razão fora da tabela; o `clamp()` de inclinação negativa; e o `app/escala.css` da base igual ao que o `app/escala.ts` gera. **7 de 7.**
- `npm test` da base: **18 de 18** (os 11 antigos e os 7 novos).
- `npm run build` sem erro, com o `prebuild` ("escala conferida: Editorial, 8 papéis"). Com o `app/escala.ts` mudado e a folha antiga, o `prebuild` sai com 1 e o build não corre; com a folha gerada, corre. A escala que fere a regra (o h2 no degrau do h1) não se grava: "na mesa, o h1 (100,98 px) não é maior que o h2", "no celular, o salto do h2 ao h1 é 1,000: o mínimo é 1,2".
- A conferência da escala da integração 3 (`qualidade/regua/conferir-escala.mjs`) sobre as 6 páginas da base (o Início, Serviços, Onde, as duas legais e a 404), a 1440 e a 390 px: **APROVA**, "todo texto na escala; o mesmo h1 em todas as páginas" (100,98 px na mesa, 47,78 no celular). Os avisos de entrelinha que ela deu na primeira rodada (a legenda a 1,45 lida como o rótulo a 1,3, porque os dois papéis têm o mesmo tamanho) sumiram com a mesma entrelinha nos dois, 1,4, onde as duas faixas do item 7 se encontram. Fica um aviso: o nome no cabeçalho, com `leading-none` sobre o papel do lide, de propósito.
- No CSS compilado: os tokens `--text-*` dos oito papéis e dos apelidos; `h1{font-size:var(--text-h1);…}`; `[data-papel=display]{…}`; nenhum `.text-sm` nem `.text-xl`. Numa página de teste, o `text-sm` ficou do tamanho do corpo (a classe não existe) e o `text-nota` do tamanho da legenda (13,33 px a 390 px). O CSS do exemplo foi de ~24 KB a 25,98 KB.

### 1.2 A grade de 12 colunas (DA M60; `esteira/07-composicao.md`, seção 2)

**O que mudou.** `base/app/globals.css` ganhou os utilitários `grade` (4 colunas no celular, 8 da faixa média, a 768 px, e 12 na mesa, a 1024 px, com as linhas `sangria-inicio`, `conteudo-inicio`, `conteudo-fim` e `sangria-fim`), `sangria` (o filho de borda a borda), `conteudo` (o filho nas colunas) e `subgrade` (com `conteudo`, os netos contam as colunas de 1 a 12 pelo `col-span-*` e `col-start-*` do Tailwind). As medidas são tokens da direção no `app/identidade.css` (`--grade-margem-celular`, `--grade-margem`, `--grade-coluna`), num `:root` depois das cores, porque o `npm run paleta` lê o primeiro `:root` do arquivo. O vão entre a margem e a primeira coluna conta na margem: a distância da borda ao texto é a do token.

**O teste e o resultado.** A receita do `03`, seção 3 [NV], compilada no Tailwind 4.3.3, punha a margem do celular em `minmax(…, 1fr)` junto das colunas de `1fr`: a sobra se dividia entre as seis faixas, e a primeira coluna ficava a 68 px da borda a 390 px (e a 82 a 800 px), contra os 24 do envelope. Corrigido (a margem fixa no celular e na faixa média; o `1fr` só nas margens da mesa, onde as colunas têm teto), a página de teste mediu, no Chrome:

| Largura | A sangria | A primeira coluna | Metade (6 de 12) | Rolagem lateral |
|---|---|---|---|---|
| 320 | 0 a 320 | 24 px, 272 de largura | — (4 colunas) | 0 |
| 390 | 0 a 390 | 24 px, 342 | — | 0 |
| 800 | 0 a 800 | 40 px, 720 | — (8 colunas) | 0 |
| 1100 | 0 a 1100 | 40 px, 1.020 | 498 | 0 |
| 1440 | 0 a 1440 | 60 px, 1.320 | 648 (6 × 88 + 5 × 24) | 0 |
| 1920 | 0 a 1920 | 300 px, 1.320 (centrada) | 648 | 0 |

A coluna 7 começou a 732 px na mesa (60 + 6 × 112), como a conta manda. As páginas de fábrica não usam a grade: ela é da direção.

### 1.3 O andaime que nunca vai ao ar (DA M58)

**O que mudou.** O comentário `// ANDAIME` de `base/app/page.tsx` diz agora que a página "NUNCA VAI AO AR", que o `npm run pronto` reprova no site de cliente e no de exemplo enquanto o comentário existir e que só a base de fábrica o leva. O `conferir-pronto.mjs` passou a reprovar também o site de exemplo (antes, só o de cliente), salvo a própria base de fábrica (o banho e tosa, pelo nome).

**O teste.** No site de cliente criado pelo `novo-site`: "FALHA app/page.tsx ainda traz a marca de andaime da base". Na base de fábrica, nenhuma falha de andaime.

### 1.4 O `sharp` na base (IMG M22; `esteira/13-tecnologia-e-estrutura.md`, seção 10.0)

**O que mudou.** `"sharp": "0.35.5"` em `devDependencies` de `base/package.json` (a versão da lista, de 27.09.2026, Apache-2.0) e o `package-lock.json` refeito pelo `npm install` na cópia (o `sharp` já vinha como dependência opcional do Next 16.3.8, `^0.35.4`; o lockfile ganhou a linha do `sharp` na raiz e trocou as marcas de 30 pacotes, 27 para `dev` e 3 de `optional` para `devOptional`, nas mesmas versões). O script `npm run fotos` chama o `preparar-fotos`.

**O teste.** `npm ci` na cópia limpa, sem erro (o lockfile confere com o `package.json`); `npm ls sharp`: 0.35.5, uma cópia só; `npm audit --omit=dev`: a mesma vulnerabilidade crítica de antes, do `next` 16.3.8 (registrada no "Estado" do site em 04.11.2026), e nenhuma nova. **A divergência:** a seção 10.0 do `13` diz "Nenhum entra na base: cada site leva só o que usa"; o `sharp` entra porque as ferramentas da própria base o usam (o `preparar-fotos` e o `conferir-fotos`). Fica para o dono do `13` escrever a exceção.

**A qualidade medida, enfim rodada** (a pendência [NV] da integração 2). Com o SSIMULACRA 2 instalado (seção 1.8), o `preparar-fotos` numa imagem sintética de 4000 × 2667 (um degradê com ruído e linhas finas, nenhuma foto real), com a moldura de 560 px e o celular de 358: as quatro larguras (560, 716, 1074 e 1120 px), com a qualidade escolhida pela medida ("Qualidade escolhida pelo SSIMULACRA 2 ≥ 85"): AVIF de 83 a 86 e WebP 98 (o ruído é o pior caso da compressão), de 24 a 225 KB em AVIF; 42 s.

### 1.5 As ferramentas da base: `fotografar.mjs` e `exportar-direcao.mjs` (LIM M-20; IA, mudança 47; DA M75)

**`base/ferramentas/fotografar.mjs`, reescrita pelo protocolo de `qualidade/11-design-e-anti-ia.md`, seção 11.3:**
- PNG, a mesa a 1440 × 900 com densidade 2 e o celular a 390 × 844 com densidade 3 e toque (`--densidade=2,3` muda); as barras de rolagem ocultas;
- o movimento normal por padrão, rolando a página antes para as revelações entrarem; `--reduzido` para a versão reduzida (`--movimento`, o padrão antigo, continua aceito, sem efeito);
- a página inteira (`<página>-<largura>.png`) e a primeira tela (`-primeira-tela-`); acima de 16.000 px na densidade, a página inteira sai a 1 px por px CSS, com aviso (o limite da textura do Chrome; a seção 11.3, item 2, diz que ela nunca serve à nitidez);
- `--cenas` (uma captura por altura de tela), `--quadros[=24]` (a tira da rolagem, um quadro a cada ~150 ms), `--video` (a rolagem de cada página em WebM, um por página), `--larguras`, `--sem-pele`, `--pagina`;
- os recortes 1:1 das fotos ficam com a régua da imagem (`conferir-imagem --recortes`), como a seção 11.3, item 3, manda; os estados (o menu aberto, o hover, o formulário com erro) se fotografam à mão, pelo seletor de cada site.

**Os testes:** a base inteira (6 páginas × 2 larguras, 24 PNG) em 29 s; a primeira tela da mesa a 2880 × 1800 e a do celular a 1170 × 2532; a página inteira do Início a 2880 × 4260; `--cenas --quadros=4` no Início: 4 cenas no celular e 3 na mesa, 8 quadros; `--densidade=2,6` em Serviços no celular (3.232 px de altura × 6 > 16.000): o aviso e a página inteira a 1 px por px CSS. **O vídeo** pediu o ffmpeg do Playwright, que não estava na máquina, e a primeira versão parou com erro; a ferramenta passou a testar o ffmpeg antes e, sem ele, avisar ("`npx playwright install ffmpeg`") e seguir com as fotos. Com o ffmpeg instalado (seção 1.8), saiu `inicio-1440.webm`, de 2,3 MB.

**`base/ferramentas/exportar-direcao.mjs` (novo), da receita do `03`, seção 0, testada pela integração 1:** compila o `direcao/caderno.css` pelo mesmo `@tailwindcss/postcss` do site, fotografa cada `<section class="tela" data-tela>` a dpr 2 (2880 × 1800) e grava o caderno em PDF, uma tela por página; `--celular` (o `caderno-celular.html`, 390 × 844, densidade 3), `--caderno`, `--pasta`, `--saida`, `--largura`, `--altura`, `--densidade`. Falha sem tela, com nome repetido, com tela de outro tamanho e com o PDF de outro número de páginas; avisa a escala desatualizada. Dois defeitos da receita, achados no teste e corrigidos:
- **A faixa no pé da tela.** A foto do elemento (`locator.screenshot`) saía com uma faixa de ~40 px do fundo da página no pé da segunda tela em diante (o `scroll-padding-top` do site deslocava a rolagem). A ferramenta rola até o alto de cada tela e fotografa a janela; o pixel do topo e o do pé da tela de tipografia saíram iguais (244, 239, 231, o `--muted`).
- **A conferência da escala não conferia pelo `file://`.** No `file://`, o Chrome trata cada arquivo como origem própria, e a conferência da escala não lê as folhas: sobre o caderno de teste, ela disse "nenhum token --text-*" e APROVOU sem conferir nada. A ferramenta abre o caderno por um servidor local, só em 127.0.0.1, com a raiz do site (os caminhos fora dela respondem 404, testado com `../` e `%2e%2e`); com `--servir=<porta>`, ele fica de pé para a conferência. Assim, a conferência leu os 7 tokens e aprovou o caderno de teste; com um texto em `text-[19px]` acrescentado, REPROVOU: "(a) 19 px fora da escala".

**O teste do caderno:** duas telas (a capa, com a sangria em `bg-primary`, o h1 da escala na grade, o lide; a tipografia, com o display, o h2 e o h3 numa subgrade e a legenda): os dois PNG a 2880 × 1800, o PDF de 2 páginas de 1080 × 675,12 pt (1440 × 900 px a 96 ppp); o h1 a 100,98 px, o display a 134,61 px e a margem da grade a 60 px, conferidos na imagem.

**Documentadas** em `base/ferramentas/README.md` (as linhas do `fotografar`, do `exportar-direcao`, do `gerar-escala`, do `conferir-pronto` e do `regua/conferir-escala`) e em `base/README.md` (os comandos, a tabela do que é do cliente, a seção "A escala, a grade e as ferramentas da direção").

### 1.6 As ferramentas do kit (DA M73; IMG M27; integração 1, seção 7)

**`ferramentas/conferir-ambiente.mjs`.** Cada item tem agora um tipo: "BLOQUEIA" (o Node 22, o npm, o Chrome: só eles dão código 1); "falta, instalável" (a lista de instalação de `claude/ferramental.md`, seção 1.1: o `typescript-language-server`, o `poppler`, o exiftool, o vips, o avifenc e o cwebp, o SSIMULACRA 2, o Real-ESRGAN, o ffmpeg do Playwright, e o `sharp` da lista aprovada, que vem com o `npm ci` do site); "falta, o usuário instala" (o Homebrew, o git, o Playwright MCP e os plugins, que são comandos `claude`); "recomendado" (a rede); "opcional" (o Lighthouse, o Blender, o Upscayl, o Docker e o **MCP do Figma, que deixou de bloquear**). O resumo conta os instaláveis e diz que o Claude Code os instala com o comando mostrado e registrado. **O teste:** na raiz do projeto, "Nada bloqueia a produção", com o exiftool, o vips e o avifenc em "falta, instalável" (o cwebp já estava); num ambiente vazio (`env -i`, sem o npm no `PATH`, sem o Homebrew, sem `.mcp.json`), código 1 só pelo npm, os sete instaláveis listados com o comando, e o Figma em "opcional".

**`ferramentas/novo-site.mjs`.**
- **O relógio, pelo quadro DEPENDE DOS SÓCIOS da integração 1** (`01-roteiro-da-sessao.md`, seção 3): até a revisão da ata pelos três sócios, o `CLAUDE.md` do site recebe os dois marcos. A linha "Briefing completo no grupo" diz que ali começa o prazo da direção (2, 3 ou 5 dias úteis, pelo plano) e, pela ata (IV.4), o relógio das 24 horas; a "Rascunho prometido" traz o marco da ata (24 horas do briefing completo, que vale nos contratos em curso) e o da regra de 08.11.2026 (24 horas da aprovação do caderno, com o prazo do caderno); a "Caderno da direção aprovado" (do modelo novo) recebe o prazo. Os dias úteis contam de segunda a sexta na hora de Niterói, sem os feriados, o que a linha diz. **O teste:** uma ordem de cliente no Completo com o briefing completo na sexta, 06.11.2026, às 22:00: o caderno até a sexta seguinte, 13.11.2026, às 22:00 (5 dias úteis); o rascunho pela ata em 07.11.2026, às 22:00.
- **O modelo de licenças:** o `registros/licencas-de-imagem.md` sai do modelo, sem o comentário de modelo e com o nome do cliente; o `registros/README.md` o cita. **O teste:** o arquivo criado, começando por "# As licenças do material de terceiros · Clínica de Teste".
- A marca `[EXEMPLO]` também no `app/escala.ts` (seção 1.1); a linha do `decisoes.md` com a base "versão de 08.11.2026".

**`ferramentas/portar-regua.mjs`** (o pedido da coordenação durante o trabalho): copia também `conferir-imagem.mjs`, `conferir-cor.mjs` e `conferir-escala.mjs` para `ferramentas/regua/` do site (a de cor importa o `png.mjs`, que já se copiava). **O teste:** no site de exemplo criado pelo `novo-site`, os três copiados; os autotestes rodando de lá: a escala, 22 casos; a imagem, 10; a cor, 14, todos conferem; a escala sobre as 5 páginas do exemplo, de `ferramentas/regua/`, APROVA; a imagem no Início, APROVA (nenhuma foto).

**`ferramentas/README.md`:** as três linhas e a verificação de 08.11.2026.

### 1.7 O modelo das licenças de imagem (IMG M33; `esteira/22-repertorio.md`, seções 1.5 e 1.6)

**O que mudou.** `esteira/modelos/licencas-de-imagem.md` (o fork B da integração 1 o tinha criado com uma tabela de onze colunas) passou a três tabelas: **o registro** de cada arquivo (o arquivo, o tipo, a fonte com a URL do item, a licença com a URL lida no dia, a data, o PDF da licença, a atribuição exigida, como a licença a pede, e onde ela aparece: nenhum lugar, a página de créditos ou junto do material); **a conferência** (o que se alterou, a pessoa reconhecível e o termo, a marca visível, a ampliação por IA com a ferramenta, a versão, o modelo e o fator, a hospedagem no próprio domínio e a norma do conselho); e **as linhas da página de créditos**, com o que a CC BY 4.0, seção 3(a)(1), pede (a obra, o autor, o vínculo do item, a licença com o vínculo dela, "adaptado"). Diz o que fica fora dele (a fonte, o código copiado, o pacote do npm) e o que o crédito não resolve. A linha do `esteira/modelos/README.md` diz que o `novo-site` o copia e descreve as três tabelas.

### 1.8 A lista de instalação: o Real-ESRGAN e o SSIMULACRA 2 (IMG M27; `esteira/13`, seção 10.0)

**O que mudou** em `claude/ferramental.md`, seção 1.1: três linhas novas, com o comando conferido na fonte, e o parágrafo do que se conferiu. Na seção 2, a frase da "Pendência do código" do Figma deu lugar ao estado novo da conferência do ambiente.

**As instalações nesta máquina** (o macOS 27.2 num Apple M2, Homebrew 7.0.10; liberadas pelo condutor em 08.11.2026; a registrar no "Estado" do site pela regra da seção 1.1):
- **O SSIMULACRA 2:** `brew install jpeg-xl`. Não há fórmula `ssimulacra2` no Homebrew ("No available formula"); a fórmula `jpeg-xl` 0.12.0 compila o libjxl com `-DJPEGXL_ENABLE_DEVTOOLS=ON` (lido na fórmula) e instalou o `/opt/homebrew/bin/ssimulacra2`, com as dependências do engarrafamento (entre elas o `openexr` 3.5.3, o `openjph` 0.33.0, o `jpeg-turbo` 3.2.1 e o `libdeflate` 1.26). Conferido: a imagem contra ela mesma, 100; contra a cópia em JPEG de qualidade 20, 60,77. Licença BSD-3-Clause (o libjxl e o repositório da Cloudinary, pela API do GitHub em 08.11.2026).
- **O Real-ESRGAN:** o zip `realesrgan-ncnn-vulkan-20220424-macos.zip` da versão 0.2.5.0 do repositório oficial (o arquivo existe na API das versões, com 51.817.124 bytes; o GitHub não publica o resumo, e o SHA-256 desta descarga, `e0ad05580abfeb25f8d8fb55aaf7bedf552c375b5b4d9bd3c8d59764d2cc333a`, ficou escrito no ferramental), em `~/Ferramentas/realesrgan`, fora de qualquer projeto. O binário é universal (arm64 e x86_64, pelo `file`); sem a marca de quarentena (o `curl` não a põe), abriu sem pedir liberação. Ampliou a imagem de exemplo do zip de 220 para 880 px em 4,2 s, pela GPU do M2. A licença: o `Real-ESRGAN-ncnn-vulkan` é MIT (o `LICENSE` lido em 08.11.2026; a API do GitHub diz "NOASSERTION", por isso a leitura do arquivo), e o `Real-ESRGAN`, dos modelos, BSD-3-Clause. O `README_macos.md` do zip sugere `sudo spctl --master-disable` (desligar o Gatekeeper): o ferramental diz para nunca fazê-lo.
- **O ffmpeg do Playwright:** `npx playwright install ffmpeg`, pelo Playwright 1.64.0 do site: 1,4 MiB em `~/Library/Caches/ms-playwright/ffmpeg-1013`. Não estava na lista; entrou nela porque o `fotografar --video` (o vídeo que a seção 11.3 de `qualidade/11` pede ao condutor) não roda sem ele, e é um componente do Playwright, que é da lista aprovada.

### 1.9 A ilha de pausa com "Reduzir movimento" (`esteira/09-movimento.md`, seção 15.3, item 7)

**O que o `09` pede:** "o botão de pausa do cabeçalho passa a oferecer também 'Reduzir movimento', que desliga a inércia e solta as cenas presas, para quem não ajustou o sistema [...] A escolha vale só para a visita: nada se grava no aparelho" (e `esteira/14-funcionalidades/01-base-de-todo-site.md`, seção 15; `esteira/16-acessibilidade.md`).

**O que mudou.**
- **`gestos/components/ilhas/controle-do-movimento.tsx`:** a propriedade `comReduzir` acrescenta o botão "Reduzir movimento" (`aria-pressed`, com o texto à vista, alvo de 44 px, o papel do rótulo). Ligado, ele põe `movimento-reduzido` e `ambiente-pausado` na `<html>` e dispara o evento `movimento-reduzido` na janela; a pausa sai de cena enquanto ele vale (nada se move). Exporta `prefereMenosMovimento()` (o sistema ou o controle) e `aoMudarOMovimento(fazer)`, com a receita do Lenis, do GSAP e do 3D no comentário. Com o movimento reduzido no sistema, os dois botões ficam indisponíveis e ocultos, com o lugar reservado, como antes. Nada se grava.
- **`gestos/app/gestos.css`:** o bloco final leva, com a classe na `<html>`, toda animação e toda transição do CSS ao estado final (1 ms, uma iteração, sem atraso) e a rolagem suave a `auto`.
- **`gestos/README.md`:** a nota "a ilha deste kit ainda não o tem" deu lugar ao uso (`<ControleDoMovimento comReduzir />`) e à tabela.

**O teste** (numa página da cópia da base, com a ilha, um laço infinito dentro de um `[data-ambiente]` e uma transição de 3 s), no Chrome: **20 de 20.** Os dois botões habilitados e o laço rodando antes; ligado o "Reduzir movimento", a `<html>` com as duas classes, `aria-pressed="true"`, nenhuma animação infinita rodando, o evento com `true`, a transição a 1 ms e no estado final na hora (200 px), a pausa indisponível, nada no `localStorage`, no `sessionStorage` nem nos cookies; desligado, as classes saem, o laço volta e o evento vem com `false`; a pausa sozinha continua a pausa (o laço `paused`, sem a classe da redução); o Tab chega ao botão e o espaço o liga, com o foco visível (contorno sólido); com o sistema reduzido, a 390 px, os dois indisponíveis e ocultos. A conferência da pausa do kit (`ferramentas/conferir-pausa.mjs`) na mesma página: achou "Pausar animações" (e não o botão novo), 0 px mudando com a pausa e com o movimento reduzido, a 1440 e a 390 px, nenhuma infinita rodando.

### 1.10 Um defeito do kit corrigido de passagem

`base/testes/lib.test.ts`, o teste do `llms.txt`, supunha a base de fábrica (`exemplo: true`) e reprovava todo site de cliente recém-criado: o mesmo defeito que o site de Andreia Meireles corrigiu no próprio repositório em 04.11.2026 ("depois de corrigir no site o teste do `llms.txt` (defeito do kit)"). Achado de novo no teste do `novo-site` desta integração (17 de 18 no cliente) e corrigido na base pela mesma forma (o valor forçado e devolvido no fim): **18 de 18** na base, no exemplo e no cliente.

### 1.11 A conferência final, do zero

- **Uma cópia limpa da base** (`base-final`): `npm ci` (o lockfile confere), `npm test` **18 de 18**, `npm run build` sem erro, com a escala conferida.
- **Um site de exemplo criado pelo `novo-site` com o kit final** (`sites-final/banho-e-tosa-fonseca`): `npm ci`, `npm test` **18 de 18**, `npm run build`; a régua portada **APROVA, 0 falha em 5 de 5 páginas, 2 avisos** (os esperados das páginas legais: "no celular, nenhuma ação até 60% da primeira tela"; o mesmo resultado da base em 08.10.2026); a escala nas 6 páginas, a 1440 e a 390 px, APROVA; a régua dos quadros no Início e em Serviços, na mesa e no celular 4× e 6× (a rolagem, o menu e a navegação), **16 de 16** aprovadas, as de Serviços com 100% dos quadros em dia e o p95 de 17 ms.

---

## 2. O que não se fez, e por quê

| O quê | Por quê | O que falta, e de quem |
|---|---|---|
| A troca dos nomes antigos nos módulos do kit (`modulos/agenda`, `modulos/formulario`: 14 arquivos com `text-nota`, `text-destaque`, `text-numero`, `text-titulo` e `text-display` em h1) | Fora da lista desta integração. Os apelidos da escala os mantêm de pé; mas o h1 deles com `text-display` sai do tamanho do display, e a conferência da escala vai acusar o h1 que muda entre as páginas num site com a Agenda | Quem mantém os módulos: o h1 sem classe e os papéis no lugar dos nomes antigos; depois, `apelidos: false` |
| A conferência de fidelidade das âncoras (`ferramentas/conferir-fidelidade.mjs`, o esboço do `03`, seção 1, item 8) | Não pedida nesta integração e marcada [NV] no `03` para "quando o primeiro site o usar" | O primeiro site com caderno aprovado |
| Os estados nas capturas (o menu aberto, o hover da ação, o formulário com erro: `qualidade/11`, seção 11.3, item 5) | Dependem do seletor de cada site; a ferramenta não os adivinha | À mão, no site |
| A captura das referências pelo mesmo protocolo (seção 11.3, item 6) | O `fotografar --pagina=<endereço inteiro>` já aceita um site de fora; não se testou contra um site de terceiro (nenhum pedido a outro domínio nesta integração) | O condutor, na rodada |
| O caderno do exemplo resolvido (`exemplo/direcao/`) | Fora da lista | A integração do exemplo |
| A densidade 3 do celular pelo `exportar-direcao --celular` com um caderno de celular real | Testado só o caderno da mesa | O primeiro site, na N7 |

**Os documentos que ficaram desatualizados pelo código desta integração** (fora da lista da primeira rodada; **atualizados na segunda, a pedido da coordenação: seção 4**):
- `03-da-identidade-ao-codigo.md`, seção 0: "enquanto a base não o traz" (o `exportar-direcao.mjs` e a tabela dos arquivos); a conferência da escala com `--base=file://$PWD/direcao`, que **não confere** (seção 1.5): passa a `npm run direcao -- --servir=<porta>` e `--base=http://127.0.0.1:<porta>/direcao`. Seção 3: "a base de fábrica ainda traz os sete degraus antigos [...]; a base não muda nesta reforma", os itens 1 a 3 da receita (a base já gera a escala, o h1 único e a grade) e os [NV] dos apelidos e da grade, agora testados.
- `01-roteiro-da-sessao.md`, linhas 121 e 304, e `claude/commands/direcao-de-arte.md`: a mesma conferência pelo `file://`.
- `esteira/05-tipografia.md`, seção 6.0, item 4 ("a base de fábrica ainda tem os sete degraus antigos"), e seção 6.2 (os nomes da base de fábrica); e a exceção do título de rótulo (seção 1.1).
- `esteira/07-composicao.md`, seção 2: "O utilitário `grade` não está na base".
- `esteira/13-tecnologia-e-estrutura.md`, seção 10.0: "Nenhum entra na base" (o `sharp`, seção 1.4); e os dois programas "que a lista de instalação ainda não traz", que agora ela traz.
- `02-ordem-de-producao.md`, linha 36: a pendência do relógio do `novo-site`, resolvida com os dois marcos.
- `claude/novo-site.md`, linha 15, e `esteira/99-rastreabilidade.md`, linha 447: o Figma "que ela ainda acusa como bloqueio".
- `qualidade/02-regua.md`, seção 9, passo 1, e `qualidade/regua/README.md`, linha 49: "O `portar-regua` ainda não as copia" (agora copia; o caminho no site passa a `ferramentas/regua/`).
- `esteira/99-rastreabilidade.md`: o registro desta integração.

---

## 3. As pendências, por dono (as da primeira rodada; o que se resolveu está na seção 4)

| Dono | A pendência |
|---|---|
| A coordenação | Os documentos desatualizados da seção 2; o registro em `esteira/99-rastreabilidade.md` |
| O dono de `esteira/05-tipografia.md` | A exceção do título de rótulo (o rodapé) na seção 6.0, item 4 |
| O dono de `esteira/13-tecnologia-e-estrutura.md` | A exceção do `sharp` na base, na seção 10.0 |
| Quem mantém os módulos | Os papéis da escala na Agenda e no formulário; o h1 sem classe |
| A integração 3 (a régua) | Uma conferência da escala que avise, em vez de aprovar, quando não acha nenhuma folha legível (o caso do `file://`): hoje ela diz o aviso (f) e APROVA |
| O condutor | Registrar no "Estado" do próximo site as três instalações desta máquina (o `jpeg-xl`, o Real-ESRGAN em `~/Ferramentas/realesrgan`, o ffmpeg do Playwright), pela regra da seção 1.1 do ferramental |

---

## 4. A segunda rodada: os documentos, os módulos e a régua (08.11.2026, a pedido da coordenação)

**O pedido.** Terminadas as outras integrações, a coordenação pediu que esta resolvesse as próprias pendências: os documentos que o código deixou desatualizados (o `03`, o `05`, o `07`, o `13`, o `01-roteiro`, o `qualidade/02`), os módulos e a exceção do rodapé, mudando só o necessário para a coerência, sem desfazer a reforma e com os quadros DEPENDE DOS SÓCIOS mantidos.

### 4.1 Os documentos, o que mudou

| Arquivo | O que mudou |
|---|---|
| `03-da-identidade-ao-codigo.md` | O "Atualizado em". Seção 0: a tabela dos arquivos (o `exportar-direcao.mjs` na base; o `caderno.css` importa também o `app/escala.css`); a receita do script deu lugar à descrição da ferramenta (`npm run direcao`, `--celular`, `--servir`), com o porquê do servidor local e da foto pela janela; a conferência da escala sobre as telas pelo caderno servido, e não pelo `file://`. Seção 2: a escala sai do `@theme` do `app/identidade.css` (fica em `app/escala.css`); a linha das medidas da grade, num `:root` depois das cores. Seção 3: os itens 1 a 4 da receita deram lugar ao que a base faz (`app/escala.ts` → `npm run escala` → `app/escala.css`, os oito `clamp()` do Editorial, a recusa do `prebuild` e do `pronto`, a marca `[EXEMPLO]`, os tamanhos de fábrica fora, os apelidos, o h1 único e o display na folha global, a exceção do rodapé); o caminho da conferência em `ferramentas/regua/`; a grade como utilitário da base, com a tabela dos quatro utilitários, um exemplo e a medida (os dois [NV] da receita, os apelidos e a grade, saíram: estão medidos). Seção 8: o `fotografar` a dpr 2 e 3, as cenas, os quadros, o vídeo e o `--reduzido` |
| `01-roteiro-da-sessao.md` | Etapa 2: o que o `novo-site` faz a mais (os dois marcos e o prazo do caderno no `CLAUDE.md`, o registro de licenças, a escala marcada). N3: a rota escolhida vai também a `app/escala.ts`. N4: a conferência da escala pelo caderno servido. Etapas 6 e 7: as réguas novas por `ferramentas/regua/`. Seção 3: a frase do que o `novo-site` escreve, antes do quadro DEPENDE DOS SÓCIOS, que ficou como estava. Seção 4: as linhas do `npm run direcao`, do `npm run escala`, das réguas portadas, do `npm run fotos` (pelo `sharp`, sem o Chrome) e do `fotografar`; dois problemas novos na tabela de defeitos (o "nenhum token" pelo `file://`; o `prebuild` que para na escala) |
| `02-ordem-de-producao.md` | O campo `briefingCompletoEm`: a "Pendência" do relógio deu lugar aos dois marcos que o `novo-site` escreve |
| `04-construcao.md` | O exemplo da página: a grade pelos utilitários da base (`grade`, `conteudo subgrade`, `col-span-*`), sem os colchetes de linha nomeada |
| `esteira/04-direcao-de-arte.md` | A conferência da escala sobre as telas pelo caderno servido |
| `esteira/05-tipografia.md` | O "Atualizado em". Seção 6.0, item 4: **a exceção do título de rótulo** (o `<h2>` com `text-rotulo` que o leitor de tela pede, com o motivo no comentário) e a escala gerada pela base. Item 8: o caderno servido, e não o `file://`; a cópia portada. Seções 6.1 e 6.2: os tokens gerados; os nomes antigos como apelidos |
| `esteira/07-composicao.md` | O "Atualizado em". Seção 2: a fórmula com os tokens da base (`--grade-coluna`) e as 8 colunas da faixa média; "O utilitário `grade` não está na base" deu lugar aos quatro utilitários e aos tokens |
| `esteira/11-anti-ia.md` | O `fotografar` já faz o protocolo da seção 11.3 de `qualidade/11` |
| `esteira/13-tecnologia-e-estrutura.md` | O "Atualizado em". Seção 4: o `sharp` em `devDependencies`, o `fotografar` novo, o `gerar-escala` e o `exportar-direcao`. Seção 10.0: "Nenhum entra na base, salvo o `sharp`"; o [NV] do `sharp` no `standalone` virou medida (ele já entrava antes da linha, como dependência opcional do Next: `.next/standalone/node_modules/sharp` no site de Andreia Meireles, sem a linha, e no cliente de teste, com ela); os programas da máquina com o SSIMULACRA 2, o Real-ESRGAN e o ffmpeg na lista, sem a nota "a lista ainda não traz" |
| `esteira/99-rastreabilidade.md` | A integração 5 na tabela das integrações ("as cinco integrações") e o registro 17.3. O registro datado da seção 12 (03.11.2026, o Figma obrigatório) ficou como estava: é registro |
| `esteira/modelos/claude-do-projeto.md` | Os comandos (`npm run escala`, `npm run direcao`, a conferência da escala por `ferramentas/regua/`) e a lista das ferramentas. As linhas que o `novo-site` lê não mudaram |
| `qualidade/02-regua.md` | Seção 9, passo 1: o `portar-regua` copia as três réguas novas (e o `conferir-passivas`), que rodam de `ferramentas/regua/`. Seção 15: a falha (g), o aviso (f) só com as folhas legíveis, o caminho portado e o caderno servido, o autoteste com 24 casos |
| `qualidade/11-design-e-anti-ia.md` | Seção 11.3: o `fotografar` faz o protocolo; o trecho de código fica para o site com a ferramenta anterior |
| `qualidade/regua/README.md` | A nota "O `portar-regua` ainda não as copia" e a linha do `conferir-escala` (o caso g, 24 casos) |
| `claude/novo-site.md` | A conferência da máquina: o "falta, instalável" e o Figma opcional, que não bloqueia |
| `claude/commands/direcao-de-arte.md` | O `npm run direcao` da base, a conferência pelo caderno servido, o caráter em `app/escala.ts` |
| `base/` (comentários e mensagens) | `app/escala.ts`, `lib/escala.ts` e o `app/escala.css` gerado: os apelidos "para a peça anterior que ainda os use" (os módulos já migraram); `README.md`, a mesma frase; as mensagens do `gerar-escala` e do `exportar-direcao` apontam para `ferramentas/regua/conferir-escala.mjs` |

### 4.2 A régua da escala, o caso (g) (a pendência da integração 3)

`qualidade/regua/conferir-escala.mjs` conta as folhas que não se leem (a outra origem, o `file://`); sem nenhum token achado e com folha ilegível, **reprova** pelo caso (g), em vez de dar o aviso (f) e aprovar. O autoteste ganhou o caso "folha-ilegivel" (a folha dos tokens servida de outra origem): **24 de 24** conferem. Sobre o caderno de teste: pelo `file://`, REPROVA com o (g) ("1 folha(s) de estilo não se leem"); pelo servidor local, APROVA. O `portar-regua` copia a versão nova.

### 4.3 Os módulos (`modulos/agenda/`, `modulos/formulario/`)

**O que mudou.** As oito páginas e ilhas com os nomes antigos passaram aos papéis: `text-nota` → `text-legenda`, `text-destaque` → `text-lide`; nenhum h1, h2 ou h3 com classe de tamanho (saíram `text-display` e `text-titulo` dos h1, `text-titulo` e `text-numero` dos h2 e `text-destaque` dos h3 do painel). O `README.md` dos módulos registra a revisão. **De passagem, um defeito antigo:** o teste "o aviso ao dono leva o contato da pessoa" esperava "(21) 90000-0000" com o espaço comum, e o `telefoneVisivel` da base põe um espaço sem quebra depois do DDD desde o primeiro commit: reprovava em todo site. O teste passou a esperar o telefone pela própria função.

**O teste.** Um site de cliente criado pelo `novo-site` com o kit final, com os dois módulos pelos passos 1 a 4 da seção 6 do `README.md` deles (as páginas registradas em `conteudo/site.ts`, o `nodemailer` 10.0.13 e o `mysql2` 3.24.5 instalados na cópia): `npm test`, **144 de 144** (143 antes da correção do teste do telefone); `npm run build` no modo servidor, sem erro; servido com a Agenda em memória e o e-mail de teste (porta 3615), as cinco páginas respondem 200; **a conferência da escala em `/`, `/servicos`, `/contato`, `/contato/enviado`, `/agendar` e `/painel`, a 1440 e a 390 px: APROVA**, o mesmo h1 (100,98 e 47,78 px); **a régua: as 14 falhas são todas da conformidade** (duas por página, o site de teste sem CNPJ, o esperado), nenhuma de geometria, contraste, teclado ou tipografia; os avisos, a pré-busca abortada do `<Link>` e as páginas legais sem ação na primeira tela, os de sempre.

### 4.4 Os vínculos

Um roteiro conferiu, nas linhas mudadas de cada arquivo tocado, os caminhos entre crases que começam por `../`, `./` ou `producao/`, ou que terminam em `.md` com uma pasta: todos os desta integração apontam para arquivos que existem, ou são do site, e não do kit (`registros/licencas-de-imagem.md`, `direcao/`, `material/`). Os que o roteiro achou sem arquivo são de outras integrações e falam de grupos de documentos (`producao/esteira/04` a `09`) ou de arquivos do repositório do Atlas; um desta integração, no registro, foi corrigido (`esteira/14-funcionalidades/01-base-de-todo-site.md`).

### 4.5 A conferência depois da segunda rodada

Na cópia limpa da base: `npm test`, **18 de 18**; `npm run build`, sem erro, com a escala conferida (o `app/escala.css` regenerado só no comentário dos apelidos; os 7 testes da escala, de novo, 7 de 7). Os servidores do rascunho (3610 a 3615) foram parados; o da porta 3100 não foi tocado. Nenhum commit.

### 4.6 O que continua pendente

| Dono | A pendência |
|---|---|
| O condutor | Registrar no "Estado" do próximo site as três instalações desta máquina (o `jpeg-xl`, o Real-ESRGAN em `~/Ferramentas/realesrgan`, o ffmpeg do Playwright) |
| Quem mantém o exemplo resolvido | O caderno do exemplo (`exemplo/direcao/`) e o `app/escala.ts` dele, quando ele for refeito pela regra nova |
| O primeiro site com caderno aprovado | A conferência de fidelidade das âncoras como ferramenta (`03-da-identidade-ao-codigo.md`, seção 1, item 8, [NV]); o `exportar-direcao --celular` com um caderno de celular de verdade |
