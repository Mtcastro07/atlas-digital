---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "Explicar por que os fundos do site de Andreia Meireles parecem \"só texturas diferentes\", descrever 22 estilos de fundo (e os derivados que trazem implementação ou efeito próprio), avaliá-los contra a nota Atlas e os portões da régua, e…"
---

# Estudo 03 · Os fundos: função, matéria e sistema (10.11.2026)

> **Para que serve.** Explicar por que os fundos do site de Andreia Meireles parecem "só texturas diferentes", descrever 22 estilos de fundo (e os derivados que trazem implementação ou efeito próprio), avaliá-los contra a nota Atlas e os portões da régua, e propor sistemas que juntem fundo, tipografia e movimento.
>
> **Escopo.** Estudo, não norma. Nada no site nem no kit foi alterado; o único arquivo escrito é este. O site da Andreia está em espera: as observações sobre ele são diagnóstico, não pedido de mudança.
>
> **Fontes lidas no projeto (só leitura):** `direcao/combinada/combinada.css`, `luz.js`, `notas.md` (por busca), `licencas.md`; as telas `material/direcao/combinada/03-inicio-capa@2x.png`, `05-inicio-crencas@2x.png`, `10-onde@2x.png`, `12-agendar@2x.png`; os arquivos de textura em `material/direcao/combinada/repertorio/`; o grão do site anterior em `app/marca.css`; no kit, `producao/esteira/06-cor-forma-e-superficie.md` (seções 9, 9.1 e 10), `08-imagem-e-fotografia.md`, `11-anti-ia.md` (C9, C10, C12, C14, C15, T10), `15-desempenho.md` (seções 2.4 e 5.19), `19-o-padrao-atlas.md` (seções 4.3 e 5), `22-repertorio.md` (seções 5 e 6) e `producao/qualidade/11-design-e-anti-ia.md`, seção 11.8.

**Como ler as marcas de cada número:**

| Marca | Quer dizer |
|---|---|
| **[E]** | Especificação: norma, documentação oficial ou licença, lida na fonte citada |
| **[H]** | Heurística: prática de ofício ou fonte secundária confiável, lida na fonte citada; não é lei |
| **[O]** | Opinião: juízo deste estudo ou do autor citado |
| **[M]** | Medido ou calculado neste estudo, com o método dito no lugar (scripts no diretório temporário da sessão, fora do projeto) |
| **[K]** | O que o kit já diz, com a seção |

As fontes numeradas `[n]` estão na seção 8, com a data de acesso.

---

## 0. Em uma página

- **O diagnóstico.** Os três fundos do site (o papel, a areia e o linho) são a mesma coisa em três peles: uma foto macro de matéria, ladrilhada na mesma escala atrás de tudo, sem função própria. O fundo muda de grão e de valor; não muda de papel, não responde à tipografia nem ao movimento, e a única cena em que ele carrega o conceito (a luz da hora, em Agendar) é a mais forte do caderno. Pior: a fibra medida é de papel artesanal (washi), não de folha timbrada, e contradiz o conceito "a folha da consulta".
- **Os 22 estilos** viram 22 fichas e 66 derivados distintos (73 listados, 7 fundidos a outro item). Pelo veredito por omissão: 5 beneficiam com condição (6, 8, 9, 12, 13), 8 são indiferentes (1, 5, 10, 11, 14, 17, 18, 21) e 9 pioram (2, 3, 4, 7, 15, 16, 19, 20, 22); destes, 4 passam a beneficiar quando a matéria ou o dado é do cliente (2, 3, 7, 15) (seção 3).
- **Os sistemas** são 8, distintos pelo que o fundo **é** (superfície, luz, lugar, impressão, óptica, atmosfera, sinal, medida), e não pelo grão (seção 5).
- **As redundâncias** fundem 9 pares ou trios (seção 6).
- **As lacunas do kit:** o kit cobre o grão, o papel, o linho, o degradê, a emenda e o vidro; não cobre a retícula, o dithering, a iridescência, o feltro, o gradiente térmico, o ASCII como fundo, as curvas de nível do lugar real nem os acervos de domínio público dos museus (seção 7).

---

## 1. O diagnóstico: por que os fundos parecem "só texturas diferentes"

### 1.1 · O que as telas mostram

| Tela | O fundo | O que ele faz pela cena |
|---|---|---|
| 03, a capa | O papel creme com fibra (`.m-papel`, a foto do item 1 de `licencas.md`, a 1440 px CSS), mais a `.luz-de-janela` (um radial claro no alto à esquerda e uma queda a 158°) | Nada de próprio: está igual atrás do título de 179 px, do lide de 24 px e da legenda de 13 px. A única conversa entre fundo e letra é o risco da caneta, cuja máscara sai do relevo do mesmo papel ("a tinta pega na fibra e falha nos vales", `combinada.css`, linha 232). |
| 05, as crenças | O linho oliva (a foto do item 2, tratada no campo #26301A) | Muda o valor e a trama; a cena é tipográfica e funciona pelo risco lima e pela resposta em itálico, não pelo linho. Com o linho trocado por um oliva liso, a tela diria o mesmo. |
| 10, Onde | O mesmo papel, com o mapa do bairro por cima | Duas texturas competem com o mesmo peso: a fibra escura do papel e os traços do mapa (cinza-oliva, translúcidos). O mapa, que é o único fundo com informação, fica no mesmo plano e no mesmo contraste da fibra. |
| 12, Agendar | O mesmo papel; a folha de areia; a luz das lâminas da persiana sobre a folha e o papel em volta | **A única tela em que o fundo tem função:** a luz é a hora escolhida (`luz.js`), muda de forma, de cor e de comprimento das 13h às 18h, e a sombra de cada peça segue o mesmo vetor (`notas.md`, linha 67). É a tela que o teste do estranho leu como "luz de verdade passando por uma persiana" (`notas.md`, linha 285). |

### 1.2 · As medidas

Medido sobre os arquivos que o caderno usa (`material/direcao/combinada/repertorio/`), com o `sharp` do projeto, só leitura [M]:

| Medida | Papel creme | Areia | Linho oliva | Grão do site anterior (`app/marca.css`) |
|---|---|---|---|---|
| Arquivo | 2880 × 3360, JPEG, 881.906 B | 1800 × 2400, 275.609 B | 2880 × 2400, 523.783 B | SVG `feTurbulence` em `data:`, 334 a 373 caracteres por regra |
| Desvio do cinza (0 a 255) | **4,69 níveis** (mín. 221, máx. 255) | 3,39 | 3,11 | 2,1 níveis no papel (medido pelo próprio projeto, comentário da linha 209) |
| Contraste da fibra mais escura (p0,1) contra o papel mediano | 1,22:1 | — | — | — |
| Texto secundário #585A48 sobre o fundo: mediana · pior (p0,1 ou p99,9) | 6,72:1 · **5,51:1** | 5,86:1 · 5,24:1 | — | — |
| Texto #1A220C · papel #FBF8EE sobre o linho | 15,63 · 12,80:1 | — | 12,84 · 11,67:1 | — |

Pesos da mesma matéria em outros formatos [M] (`sharp`, AVIF q50 e WebP q70): o papel inteiro em AVIF, 315.337 B, e em WebP, 278.474 B (contra 881.906 B do JPEG); um ladrilho de 512 × 512 do mesmo papel, **7.849 B em AVIF** e 6.470 B em WebP. As três matérias somam ~1,6 MB no caderno; o site não as levaria assim, mas a conta mostra que o custo de rede não é o problema: o ladrilho resolve. O problema é de função.

**A legibilidade passa.** O pior caso do texto secundário sobre a fibra, 5,51:1, fica acima de 4,5:1 (WCAG 1.4.3 [1]; o kit manda valer o pior trecho [K: 06, seção 4]). O defeito não é de acessibilidade.

### 1.3 · As quatro perguntas

1. **O fundo muda de função ou só de grão?** Só de grão e de valor. As três matérias são fotos macro, tratadas da mesma maneira (`texturas.mjs`: passa-alta, amplitude de 2,6%, 1,5% e 8,5%), aplicadas pela mesma regra CSS (`background: cor url() 0 0 / 1440px auto`), atrás de cenas com tarefas diferentes: o cartaz da capa, a voz dela nas crenças, o endereço em Onde, a agenda. Uma cena muda "o fundo, o lado da foto, a escala, a matéria" (`notas.md`, linha 153), mas "a matéria" ali é a troca de pele. O site anterior fazia o mesmo com outro instrumento: grão `feTurbulence` a 5 a 10% em toda cena (`app/marca.css`, linhas 183 a 226). A direção nova trocou o ruído gerado pela fibra fotografada, 2,2 vezes mais forte (4,69 contra 2,1 níveis) [M], e a percepção continuou a mesma porque a lógica é a mesma.
2. **Ele conversa com a tipografia e com o movimento?** Em dois pontos só: o risco da caneta, mascarado pelo relevo do papel, e a luz da hora, em Agendar e no fecho. No resto, a letra pousa sobre o fundo sem que um saiba do outro: o título de 179 px e a legenda de 13 px recebem a mesma fibra, na mesma escala; nada no fundo responde à rolagem, ao ponteiro, à hora ou ao conteúdo. A `.luz-de-janela` é o mesmo radial em toda tela, e a luz só existe onde há um cartão.
3. **Há relação de escala, luz e profundidade?** Pouca. **Escala:** a fibra tem filamentos de ~30 níveis abaixo do papel, espaçados de modo esparso; diante de uma letra de 179 px, ela se lê como papel artesanal de fibra longa (washi, papel de arroz), e não como papel de escritório, cuja fibra quase não se vê à distância de leitura [O]. A rota A teve o washi recusado por "risco do spa" (`notas.md`, linha 138); a fibra atual volta ao mesmo território. **Luz:** a sombra das peças é de uma janela só, com vetor por hora (um acerto da iteração 3), mas o fundo não recebe essa luz fora de Agendar e do fecho; o papel é igualmente iluminado do alto da capa ao rodapé. **Profundidade:** o fundo é um plano; a folha de areia "pousa" pela sombra, e não pela matéria (a areia tem a mesma fibra do papel, reduzida a 900 px).
4. **O fundo carrega o conceito ou é papel de parede?** Na maior parte, papel de parede. O conceito ("a folha da consulta", "a luz da tarde") é carregado pelos **objetos**: a folha de areia, a caneta, o carimbo, a persiana. O fundo é a mesa sem ser mesa. Onde o fundo vira objeto do conceito (Agendar: a luz é a hora escolhida; Onde: o mapa é o lugar), a tela ganha força; em Onde, ela a perde de novo porque a fibra disputa com o mapa.

### 1.4 · A causa, numa frase, e o que o diagnóstico pede

**A causa:** a esteira tratou o fundo como **matéria** (o que a superfície é), e não como **função** (o que a superfície faz pela cena). O kit diz que a textura "entra como matéria da marca" [K: 06, seção 9] e que a cor deve ter "profundidade (a luz, o degradê com direção, o grão)" [K: 19, seção 5]; não diz que cada fundo precisa de uma tarefa, de uma escala ligada à tipografia e de uma resposta. Com a regra só de matéria, a resposta segura é a mesma textura em toda parte, e a variação vira troca de grão.

**O que o diagnóstico pede, sem mexer no site (para quando ele sair da espera):**
- **Uma função por fundo**, escrita no roteiro de cenas: o papel como folha (a pauta, a margem, o timbre: o fundo é o documento), a luz como hora (a tarde que avança com a rolagem, das 13h às 19h, o horário real do consultório), o linho como a voz dela (só onde ela fala), o mapa como lugar (sem fibra por baixo).
- **A fibra de escritório, e não a artesanal:** a amplitude abaixo do limiar de leitura à distância (o grão anterior, ~2 níveis, estava nessa faixa [M]); a fibra visível só no recorte 1:1 e onde a caneta e o carimbo precisam dela.
- **A escala da matéria ligada ao tipo:** a fibra mais fina sob o texto corrido; a matéria em escala de objeto só onde há objeto.
- **A luz como sistema da página**, e não do cartão: o que hoje é exceção em Agendar é o que separa a direção das demais.

---

## 2. Critérios das fichas

**Comportamento.** *Estático*: não muda depois da carga. *Animado*: muda sozinho com o tempo (exige pausa se passa de 5 s e corre ao lado de outro conteúdo, WCAG 2.2.2 [3]; o kit exige pausa em tudo o que se move sozinho, `CLAUDE.md`). *Reativo*: muda com o ponteiro, a rolagem, a hora ou um dado (não precisa de pausa, mas precisa de estado reduzido: `prefers-reduced-motion`).

**Peso no celular.** Três grandezas: os bytes de rede, o custo de GPU por quadro e a bateria (trabalho contínuo). A conta do quadro [M]: uma tela de 390 × 844 a dpr 3 tem 2,96 milhões de pixels; um shader de tela cheia a 60 quadros por segundo sombreia ~178 milhões de pixels por segundo; a dpr 2, 1,32 milhão por quadro (~79 milhões por segundo). O Paper Shaders, por exemplo, renderiza por padrão a dpr mínima de 2 e expõe um teto de pixels (`minPixelRatio`, `maxPixelCount`) [E: 17]. O `requestAnimationFrame` para nas abas em segundo plano "to improve performance and battery life" [E: 12], mas não para fora da tela: o laço precisa de um `IntersectionObserver` (o gradiente da Stripe desliga "when the gradient is not visible inside the viewport" [H: 22]). O kit mede 60 quadros por segundo em quatro gestos, no celular com CPU 4×, e reprova abaixo de 95% dos quadros em dia [K: 15, seção 2.4]; a GPU que o desfoque e o shader ocupam não aparece na régua dos quadros, que só freia a linha principal [K: 15, seção 5.19]. O LCP considera a imagem de fundo carregada por `url()` (não o degradê CSS), mas o Chromium descarta o elemento que cobre a tela inteira, tratado como fundo [E: 6]; a meta é 2,5 s no percentil 75 [E: 6], meta que avisa nos sites de marca [K: 15, seção 2.2].

Escala usada: **leve** (até ~10 KB de rede e nenhum trabalho contínuo), **média** (até ~100 KB ou trabalho só durante o gesto), **pesada** (mais de 100 KB, ou shader contínuo de tela cheia).

**Legibilidade.** Texto: 4,5:1, e 3:1 no texto grande (WCAG 1.4.3 [1]); sobre imagem, o contraste vale contra "as partes da imagem que mais se parecem com o texto e estão atrás dele" (F83 [4]). Controle e gráfico com significado: 3:1 contra a cor adjacente (WCAG 1.4.11 [2]). A conta para fundo variável [M, a fórmula do WCAG aplicada]: com o texto escuro de luminância Yt e o fundo variando de Ymin a Ymax, o pior caso é (Ymin + 0,05) / (Yt + 0,05); é o pixel mais escuro do fundo sob a letra que decide, não a média. O kit mede no que o navegador desenha, "inclusive sobre degradê, imagem, vidro, vídeo e WebGL" [K: 06, seção 4], e o projeto já tem a ferramenta (`direcao/combinada/ferramentas/contraste-titulo-na-foto.mjs`: o percentil 5 e o pior pixel sob as letras).

**Veredito.** *Beneficia*: sobe a nota Atlas quando usado na condição dita. *Indiferente*: não sobe nem desce; vale pelo que a cena fizer com ele. *Piora*: por omissão, desce a nota (cara de template, risco de portão ou conflito com a norma do kit); só entra quebrando a regra, com motivo escrito. A nota Atlas pondera design 40, usabilidade 30, criatividade 20 e conteúdo 10, e aceita a partir de 9 (júri real 7,7) [K: qualidade 11, seção 11.8]. O efeito de um fundo sobre ela é juízo [O]; o portão (desempenho, acessibilidade) é medida.

**O sinal de template.** Dois catálogos abertos neste estudo vendem a maior parte destes estilos prontos: o Paper Shaders traz "paper texture", "fluted glass", "water", "image dithering", "halftone dots", "halftone cmyk" e "grain gradient" [E: 17]; o AIDesigner oferece "Fluted Glass", "Riso Dither", "Noise Shimmer" (iridescência com grão), "Holo Foil", "Halftone" e "Liquid Glass" como fundos "tuned to your palette" para páginas geradas por IA [H: 19]. Quando o estilo está num catálogo de um clique, o preset é o que o júri já viu; o que distingue é o motivo da marca e a execução própria [O].

---

## 3. A tabela-resumo

| # | Estilo | Comport. | Técnica mais barata | Peso no celular | Legibilidade por cima | Nichos em que combina | Veredito |
|---|---|---|---|---|---|---|---|
| 1 | Felt texture | Estático | Ladrilho AVIF de 512 px | Leve | Boa se a amplitude é baixa | Ateliê, costura, infantil, café, marcenaria | Indiferente |
| 2 | Fluted glass | Estático (ou reativo) | Imagem já canelada (AVIF), feita no build | Leve estático; pesada reativa | Ruim sobre a área canelada; texto fora dela | Arquitetura, vidraçaria, estética, spa, óptica | Piora por omissão; beneficia se a matéria é o produto |
| 3 | Thermal gradients | Estático ou reativo a dado | `radial-gradient` em OKLCH + grão | Leve | Variável: medir o pior ponto | Academia, fisioterapia, energia, agenda com lotação | Piora decorativo; beneficia como dado |
| 4 | Water ripples | Reativo ou animado | SVG `feDisplacementMap` assado; cáustica em vídeo curto | Média a pesada | Ruim sob a onda | Piscina, natação, spa, hidroterapia | Piora por omissão |
| 5 | Speckled graphite | Estático | Ladrilho AVIF ou `feTurbulence` + limiar | Leve | Boa com salpico esparso | Arquitetura, granilite, papelaria, escola de desenho | Indiferente |
| 6 | Single-hue landscape | Estático (parallax opcional) | SVG de planos em uma rampa OKLCH | Leve | Boa no plano mais claro ou mais escuro | Turismo, pousada, terapia, psicologia | Beneficia com o lugar real |
| 7 | Blueprint grids | Estático | `linear-gradient` repetido; SVG `<pattern>` | Leve | Boa (linhas finas, baixo contraste) | Arquitetura, engenharia, marcenaria, reforma | Piora decorativo (C9); beneficia como planta real |
| 8 | Halftone | Estático (ou reativo) | `radial-gradient` + `mask`; foto pré-reticulada no build | Leve | Ruim sobre retícula grossa | Café, livraria, música, barbearia, gráfica | Beneficia com motivo de impressão |
| 9 | Grainy gradients | Estático | Degradê OKLCH + `feTurbulence` em `data:` (~0,3 KB) | Leve | Boa (o grão é de 1 a 5 níveis) | Quase todos | Beneficia como luz com direção; piora como "aura" |
| 10 | Grass texture | Estático (ou animado na borda) | Foto AVIF; silhueta SVG na borda | Leve a média | Ruim sobre a foto; boa sobre a silhueta | Paisagismo, campo, escola, esporte, horta | Indiferente |
| 11 | Dithered images | Estático | Imagem em duas tintas pré-processada (PNG paletado) + `image-rendering: pixelated` | Leve | Ruim sobre o pontilhado; texto em caixa | Música, tecnologia, editorial, gráfica | Indiferente; piora no rosto |
| 12 | Paper texture | Estático | Ladrilho AVIF de 512 px (7,8 KB [M]) | Leve | Boa com amplitude baixa (5,51:1 no pior [M]) | Saúde, direito, escritório, editorial, café | Beneficia com função; indiferente como pele |
| 13 | Contour lines | Estático ou desenhado pela rolagem | SVG gerado no build (`d3-contour`) | Leve | Boa (traço fino) | Imobiliária, turismo, corrida, arquitetura, clínica de bairro | Beneficia com o terreno real; piora genérico |
| 14 | Cloud sky | Estático (ou pela hora) | Foto ou pintura de céu em AVIF | Média | Boa no céu liso; medir | Pousada, terapia, aviação, cerimonial | Indiferente |
| 15 | Pixel mosaics | Estático ou revelação | Imagem minúscula ampliada com `pixelated` | Leve | Ruim sobre o mosaico | Tecnologia, games, pastilhas, azulejo | Piora em saúde; beneficia com pastilha real |
| 16 | Lens distortion | Reativo | SVG `feDisplacementMap` com mapa radial; WebGL | Média a pesada | Ruim sob a lente | Óptica, joalheria, relojoaria, fotografia | Piora por omissão |
| 17 | Stippled gradients | Estático | Pontos SVG gerados no build | Leve a média | Boa com pontos esparsos | Editorial, gravura, botânica, farmácia de manipulação | Indiferente (funde-se ao 9 ou ao 8) |
| 18 | Squared-dot grids | Estático ou reativo | `radial-gradient` repetido (0 KB de rede) | Leve | Boa | Papelaria, educação, planejamento, agenda | Indiferente; beneficia como medida real |
| 19 | Blurred photos | Estático | A foto em 32 a 64 px, ampliada (o desfoque pela escala) | Leve | Boa se o valor é uniforme | Hotel, restaurante, estética | Piora como fundo genérico; indiferente com a foto do lugar |
| 20 | Iridescent shapes | Reativo | `conic-gradient` OKLCH + `@property` | Leve (CSS); pesada (WebGL) | Ruim (muda de valor) | Cosméticos, unhas, joias, eventos | Piora por omissão |
| 21 | Impressionist paintings | Estático | Pintura em domínio público, AVIF, recortada | Média | Ruim sobre pinceladas; caixa ou zona calma | Galeria, pousada, escola de arte, psicologia | Indiferente; beneficia com motivo e acervo |
| 22 | ASCII and pixels | Estático ou reativo | `<pre aria-hidden>` gerado no build | Leve | Ruim (texto sobre texto) | Tecnologia, programação, games | Piora fora da tecnologia (T10) |

---

## 4. As fichas

Cada ficha: o que é e o princípio; como implementar (a técnica mais barata em negrito); o comportamento; o peso; a legibilidade; os nichos; o custo e o risco; quando quebrar a regra e as alternativas; os derivados; a cobertura do kit; o veredito.

### 4.1 · Felt texture (feltro)

- **O que é.** A superfície de lã prensada: fibra curta, sem trama, fosca, com relevo que absorve a luz. **Princípio:** textura como sinal de material e de tato; o feltro diz "feito à mão, macio, sem brilho" e baixa o preço percebido para o registro artesanal [O]. Absorve a luz: tira o reflexo, não dá profundidade.
- **Implementar.** **Ladrilho AVIF de 512 px**, de foto macro CC0 (Poly Haven e ambientCG publicam texturas CC0 [E: 34, 35]), tratado na paleta como o papel do projeto (passa-alta, amplitude baixa). Procedural: `feTurbulence` de frequência alta e `feDiffuseLighting` para o relevo, assado num ladrilho no build (o filtro ao vivo repinta a cada mudança de camada) [H].
- **Comportamento.** Estático.
- **Peso no celular.** Leve: o ladrilho de 512 px de uma matéria parecida (o papel) pesa 7,8 KB em AVIF [M].
- **Legibilidade.** O feltro tem pouca variação de valor; com amplitude de 3 a 5 níveis, o texto passa como no papel [M, por analogia ao papel]. Medir o pior pixel.
- **Nichos.** Combina: ateliê de costura, brinquedos, educação infantil, café de bairro, marcenaria. Piora: saúde clínica (lê como infantil), direito, finanças.
- **Custo e risco.** Baixo desempenho; risco de "scrapbook" se vier com recortes de feltro em toda a página [O].
- **Quebrar a regra / alternativas.** Quando o feltro é o produto (a costureira, o ateliê de feltragem), em escala de objeto, com a foto do cliente. Alternativa: o tecido real do lugar (o linho da camisa dela, no caso da Andreia, já é isso).
- **Derivados.** (a) **Feltro de mesa** (a superfície plana, macro fotográfico): o acima. (b) **Feltro recortado em camadas**: formas recortadas com sombra curta, como cena em relevo; SVG com `clip-path` e a mesma textura, sombra de uma luz só [K: 06, seção 7]; efeito distinto: profundidade por camada. (c) **Quadro de letras de feltro** (letter board): a tipografia é o fundo; letras brancas em ranhuras; efeito de "aviso de balcão"; implementação em CSS com `repeating-linear-gradient` para as ranhuras e a fonte da marca em caixa alta. Funciona para cardápio de café e de barbearia [O].
- **Kit.** Lacuna (o kit cita o papel, o linho e a pedra como matéria [K: 06, seção 9]; não o feltro).
- **Veredito.** **Indiferente**; beneficia só quando o feltro é matéria do ofício do cliente.

### 4.2 · Fluted glass (vidro canelado)

- **O que é.** O vidro com caneluras verticais que fatiam e refratam o que está atrás em faixas. **Princípio:** profundidade por refração (há algo atrás, e há vidro na frente) e privacidade (vê-se a presença, não o detalhe). Sinal de preço: arquitetura de interiores contemporânea [O].
- **Implementar.** **A imagem já canelada, feita no build** (um script com `sharp` desloca colunas de pixels pela função da canelura; o resultado é um AVIF comum). Reativo: shader de fragmento (o Paper Shaders tem `FlutedGlass`, com `distortionShape` "prism", "lens", "contour" [E: 17]); a biblioteca está em 0.0.82, Apache-2.0, 880.848 B descompactada, e avisa "Please pin your dependency – we will ship breaking changes under 0.0.x versioning" [E: 17, 18]. CSS puro (listras de `repeating-linear-gradient` com `backdrop-filter`) não refrata: imita listras e cai na marca C9 [K: 11].
- **Comportamento.** Estático (assado) ou reativo (deslocamento com o ponteiro ou a rolagem).
- **Peso no celular.** Assado: o peso de uma foto. Reativo: pesada (shader de tela cheia, ~79 a 178 milhões de pixels por segundo a 60 quadros [M]); com `backdrop-filter: url()`, só no Chromium [K: 06, seção 10].
- **Legibilidade.** As faixas alternam claro e escuro em alta frequência: o pior pixel cai muito. Texto fora da área canelada, ou numa caixa opaca.
- **Nichos.** Combina: vidraçaria, arquitetura, estética de alto padrão, spa, óptica. Piora: saúde com rosto (o vidro sobre a foto de uma pessoa real é filtro sobre o rosto, vedado [K: 08, "Rosto de pessoa real não recebe filtro"]), comércio popular.
- **Custo e risco.** **Cara de template alta:** está pronto em dois catálogos [17, 19]. Contraste instável. Se reativo, GPU contínua.
- **Quebrar a regra.** Quando o vidro é o produto (uma vidraçaria, como a Fluid Glass, Site do Dia com 7,77, cujo assunto é o vidro arquitetônico [H: 36]) ou quando há um vidro canelado real no lugar, fotografado. Alternativa: a foto do biombo ou da persiana do próprio lugar (a Andreia tem o biombo de papel e madeira na foto 19), que dá a mesma promessa de "atrás há luz" sem efeito.
- **Derivados.** (a) **Canelado assado sobre foto sem pessoa**: estático, uma imagem. (b) **Canelado reativo**: a fatia se move com o ponteiro; shader. (c) **Canelado como transição**: a cena seguinte entra fatiada e se recompõe (máscara de faixas animada em `clip-path`, só `transform` e `opacity` nas faixas); efeito distinto, de cortina. (d) **Reeded em tipografia**: o título visto através das caneluras; quebra a leitura, só como gesto de uma palavra.
- **Kit.** Parcial: o kit cobre o vidro fosco e o vidro líquido, com reserva opaca e a saída do desfoque na rolagem [K: 06, seção 10; 15, seção 5.19]; não cobre o canelado.
- **Veredito.** **Piora** por omissão; **beneficia** quando o vidro é a matéria do cliente, assado, com o texto fora dele.

### 4.3 · Thermal gradients (gradiente térmico)

- **O que é.** Manchas de cor de alto croma em escala de temperatura (do azul ao vermelho, ou do roxo ao amarelo), como câmera térmica. **Princípio:** o mapa de calor diz "medida"; usado sem dado, vira aura decorativa.
- **Implementar.** **Vários `radial-gradient` em OKLCH sobre um campo**, com grão por cima contra as faixas. Ligado a dado: cada célula recebe a cor por variável CSS calculada no servidor (a lotação de um dia, a ocupação de uma hora). WebGL só para campo animado contínuo (a "malha de degradê" da Stripe é WebGL, com o laço desligado fora da tela [H: 22]).
- **Comportamento.** Estático ou reativo a dado; animado no modo aura.
- **Peso no celular.** Leve em CSS; pesada em WebGL contínuo.
- **Legibilidade.** Muda de valor de ponta a ponta: medir o pior ponto; o WCAG isenta o degradê "que representa uma medida, como mapas de calor" só como gráfico, não o texto por cima [E: 2].
- **Nichos.** Combina como dado: academia (esforço), fisioterapia (zona de dor, com cuidado da norma do conselho), energia solar, a agenda com a lotação. Piora como aura: saúde, direito, luxo discreto.
- **Custo e risco.** O degradê sem direção nem origem é a "lavagem do kit de cartões de SaaS" (C12) [K: 19, seção 5]; o halo radial colorido é clichê [K: 06, seção 9]; a névoa no meio (C15) se as pontas forem quase neutras [K: 06, seção 9.1].
- **Quebrar a regra.** Quando a cor é um dado do negócio e se lê como tal (com legenda). Alternativa: a lotação em tipografia ("3 livres", "lotado"), como já faz Agendar.
- **Derivados.** (a) **Mapa de calor de dado**: reativo ao dado, com legenda; efeito informativo. (b) **Aura térmica decorativa**: animada, template. (c) **Foto térmica real** (câmera térmica): exige o equipamento e o motivo; raríssimo.
- **Kit.** Lacuna (o kit cobre o degradê com motivo [K: 06, seção 9], não o térmico como dado).
- **Veredito.** **Piora** como aura; **beneficia** como dado legível.

### 4.4 · Water ripples (ondulação da água)

- **O que é.** A superfície da água: ondas concêntricas, cáusticas de luz no fundo da piscina, reflexo partido. **Princípio:** movimento orgânico e frescor; a cáustica é luz, não matéria.
- **Implementar.** **Estático: SVG com `feTurbulence` e `feDisplacementMap` aplicado à foto, assado no build** (a fórmula do deslocamento: P'(x,y) ← P(x + scale·(XC − 0,5), y + scale·(YC − 0,5)) [E: 9]). Reativo ao toque: WebGL (o `jquery.ripples`, MIT, "Add a water ripple effect to your background using WebGL" [E: 20]; o Paper Shaders tem `Water` com cáustica [E: 17]). A cáustica como vídeo curto sem som, com pausa e pôster [K: 08, vídeo de fundo].
- **Comportamento.** Animado (cáustica) ou reativo (onda ao toque).
- **Peso no celular.** Média (vídeo curto) a pesada (simulação contínua: duas texturas de ping-pong por quadro).
- **Legibilidade.** Ruim sob a onda (o texto parece tremer); o texto vai em zona calma.
- **Nichos.** Combina: piscina, natação, hidroterapia, spa. Piora: o resto (o efeito chama o olho para o fundo).
- **Custo e risco.** Animado: exige pausa (WCAG 2.2.2 [3]); vestibular. Reativo: GPU contínua. Template: catálogo [17].
- **Quebrar a regra.** Quando a água é o lugar (a piscina da academia), com vídeo do próprio lugar. Alternativa: a luz de cáustica assada numa foto estática.
- **Derivados.** (a) **Cáustica** (luz de piscina projetada numa superfície): animada; efeito de luz. (b) **Onda ao toque**: reativa; efeito de brinquedo. (c) **Reflexo partido** (a foto refletida, deslocada por ruído): estático; efeito de distância.
- **Kit.** Parcial: o kit admite a água como vídeo de ambiente [K: 08, seção do vídeo; 22, seção 5].
- **Veredito.** **Piora** por omissão; **indiferente** como vídeo do lugar real.

### 4.5 · Speckled graphite (grafite salpicado)

- **O que é.** A superfície cinza com salpicos e grânulos, como grafite, granito fino, granilite ou papel salpicado. **Princípio:** matéria mineral, peso, durabilidade; o salpico esparso dá "pedra" sem precisar de foto.
- **Implementar.** **`feTurbulence` de frequência alta com `feComponentTransfer` (limiar) para virar pontos, assado num ladrilho**; ou ladrilho AVIF de foto CC0 [E: 34, 35].
- **Comportamento.** Estático.
- **Peso no celular.** Leve.
- **Legibilidade.** Boa se os salpicos são esparsos e de valor próximo ao do campo; o salpico escuro sob o texto escuro é o pior pixel.
- **Nichos.** Combina: arquitetura, marmoraria, granilite, papelaria, escola de desenho, barbearia (a bancada). Piora: saúde (frio), infantil.
- **Custo e risco.** Baixo. O salpico colorido (terrazzo) vira tendência de "loja de conceito" [O].
- **Quebrar a regra.** Quando a pedra é a bancada real do lugar. Alternativa: a foto da bancada.
- **Derivados.** (a) **Grafite** (cinza, brilho de lápis): o acima. (b) **Granilite/terrazzo** (salpicos de várias cores em campo claro): SVG com pontos gerados por semente fixa; efeito decorativo de piso. (c) Papel salpicado: funde-se ao papel (4.12).
- **Kit.** Lacuna (o kit cita a pedra [K: 06, seção 9], não o salpico).
- **Veredito.** **Indiferente**.

### 4.6 · Single-hue landscape (paisagem de um matiz)

- **O que é.** A paisagem em planos de um só matiz, do claro ao escuro, como gravura ou serigrafia: os morros em camadas, a névoa ao fundo. **Princípio:** profundidade por perspectiva aérea (o plano distante é mais claro e com menos croma) e contraste de escala (a paisagem imensa contra a letra).
- **Implementar.** **SVG com 4 a 6 caminhos, cada um num degrau da rampa OKLCH da marca** (o kit já pede rampas de 10 a 12 degraus por matiz [K: 19, seção 5]); alguns KB. A paisagem real: o contorno do horizonte do lugar, tirado de foto ou de dado de elevação. Duotônico de foto de paisagem (sem pessoa: o kit veda o filtro só no rosto [K: 08]).
- **Comportamento.** Estático; parallax de planos pela rolagem (só `transform`) como opção.
- **Peso no celular.** Leve.
- **Legibilidade.** Boa no plano mais claro ou no mais escuro; ruim na emenda de planos. Texto num plano só.
- **Nichos.** Combina: turismo, pousada, psicologia, terapias, vinícola. Piora: comércio urbano, tecnologia.
- **Custo e risco.** Paisagem genérica (morros que não são de lugar nenhum) é ilustração improvisada, vedada [K: CLAUDE.md, "nenhuma ilustração improvisada"; 08, seção 2.3]. Parallax de camadas é gesto conhecido [O].
- **Quebrar a regra.** Só com o horizonte real (Niterói tem o Pão de Açúcar visto de Icaraí, por exemplo) e com a decisão de identidade.
- **Derivados.** (a) **Planos vetoriais de um matiz**: estático ou parallax. (b) **Foto de paisagem em duotônico**: estático, imagem. (c) **Névoa atmosférica** (degradê vertical de valor sobre a foto, com parada de croma [K: 06, seção 9.1]): efeito de distância sem desenho.
- **Kit.** Parcial: as rampas e o duotônico sem rosto estão no kit; a paisagem desenhada, não (cai na regra da figura).
- **Veredito.** **Beneficia** com o horizonte real do lugar; **piora** genérico.

### 4.7 · Blueprint grids (grade de planta)

- **O que é.** A grade de linhas finas, às vezes em azul de cianotipia, com cotas. **Princípio:** sinal de projeto, de precisão, de "medido".
- **Implementar.** **`linear-gradient` repetido em dois eixos** (zero byte de rede); SVG `<pattern>` para a grade com linha mestra a cada cinco.
- **Comportamento.** Estático; o traço que se desenha pela rolagem (`stroke-dashoffset`) quando há planta.
- **Peso no celular.** Leve.
- **Legibilidade.** Boa (linhas de 1 px, contraste baixo); se a linha passa de 3:1 contra o fundo, passa a competir com o texto.
- **Nichos.** Combina: arquitetura, engenharia, marcenaria, reforma, imobiliária (a planta do imóvel). Piora: saúde, beleza.
- **Custo e risco.** **Clichê catalogado:** "grade de linhas finas como fundo decorativo" (Impeccable, `codex-grid-background`) [K: 06, seção 9; 11, C9]. O kit admite a grade "em superfície real de medida, mapa ou planta" [K: 11, C9].
- **Quebrar a regra.** Quando a grade é a planta do cliente (o kit chama de "diagrama do ofício" [K: 08, seção 2.3]).
- **Derivados.** (a) **Grade de construção** (a grade do leiaute à vista, alinhada às 12 colunas): efeito de "bastidor"; risco C9. (b) **Planta real** (o desenho do imóvel do cliente): diagrama, não fundo. (c) **Cianotipia** (o azul-da-prússia com a imagem em branco): processo fotográfico, implementado como duotônico de foto sem pessoa; efeito de arquivo. (d) Papel milimetrado: funde-se ao 18.
- **Kit.** Coberto (C9 e o diagrama do ofício).
- **Veredito.** **Piora** decorativo; **beneficia** como planta real.

### 4.8 · Halftone (meio-tom, retícula)

- **O que é.** O tom feito de pontos de tamanho variável numa grade inclinada, como na impressão offset. **Princípio:** o sinal de "impresso", o contraste de escala (de longe, imagem; de perto, pontos) e a economia de tinta como estética.
- **Implementar.** **Tom chapado: `radial-gradient` repetido como máscara, com o raio variando por um degradê** (o tamanho do ponto codifica o tom). **Foto: pré-reticulada no build** (um script percorre a grade e desenha círculos em SVG ou PNG de duas cores). Ao vivo: shader (o Paper Shaders tem "halftone dots" e "halftone cmyk" [E: 17]).
- **Comportamento.** Estático; reativo (a retícula engrossa com a rolagem, ou abre sob o ponteiro) como gesto.
- **Peso no celular.** Leve (CSS, SVG) a média (foto reticulada em PNG; testar AVIF, que não guarda bem pontos de borda dura).
- **Legibilidade.** Ruim sobre retícula grossa (o ponto escuro é o pior pixel); o texto vai em área de tom liso.
- **Nichos.** Combina: café, livraria, música, barbearia, gráfica, fanzine, esporte de rua. Piora: saúde clínica (a menos que o motivo seja impresso, como a revista dela), luxo silencioso.
- **Custo e risco.** Template: está em dois catálogos [17, 19]. Moiré na tela com dpr fracionário (pontos que não caem em pixel inteiro) [H].
- **Quebrar a regra.** Quando o cliente tem impresso com retícula (o jornal do bairro, o cardápio em risografia). Alternativa: a foto do impresso real.
- **Derivados.** (a) **Retícula AM sobre foto** (sem rosto do cliente, porque altera a foto [K: 22, seção 1.4]). (b) **Retícula como degradê** (pontos que crescem de um lado a outro, em CSS): efeito de luz gráfica, sem foto. (c) **CMYK com registro desalinhado** (quatro retículas a ângulos diferentes, uma deslocada): efeito de impressão barata, deliberado. (d) **Risografia** (duas tintas chapadas com grão e desalinhamento): funde-se a (c) e ao dithering em duas tintas.
- **Kit.** Lacuna (o termo "meio-tom" no kit é o meio-tom de cor, não a retícula [K: 19, seção 5]).
- **Veredito.** **Beneficia** com motivo de impresso e execução própria; **indiferente** sem motivo.

### 4.9 · Grainy gradients (degradê com grão)

- **O que é.** O degradê com ruído fino por cima. **Princípio:** o ruído quebra as faixas do degradê em telas de 8 bits (256 níveis por canal) e tira a "cara de vetor" [K: 06, seção 9; 19, seção 5]. A conta do banding [M]: do papel #FBF8EE à areia #F6E9C8, o canal verde muda 15 níveis; a 1440 px, cada faixa teria ~96 px, visível. O grão de 1 a 2 níveis dilui o degrau ("a gradient that gradually dithers away" [H: 14]).
- **Implementar.** **Degradê CSS em OKLCH, com parada de croma contra a névoa [K: 06, seção 9.1; H: 15], e o grão de `feTurbulence` num SVG em `data:`**, como o site anterior (334 a 373 caracteres por regra [M]); `mix-blend-mode: soft-light` ou `multiply` a 5 a 10% [K: 19, seção 5]. Não usar ruído branco em imagem: um ladrilho de 256 × 256 pesa 94 KB em PNG, 33 KB em WebP e 17 KB em AVIF [M], contra ~0,3 KB do SVG.
- **Comportamento.** Estático. (O grão animado, "film grain", é animado e pede pausa; o WCAG isenta do limite de clarões o "padrão fino e equilibrado, como ruído branco" [E: 3], mas não do 2.2.2.)
- **Peso no celular.** Leve na rede. O `feTurbulence` em imagem de fundo é rasterizado uma vez por tamanho; o filtro aplicado como `filter: url()` a um elemento repinta quando o elemento muda [H].
- **Legibilidade.** Boa: o grão é de poucos níveis; o degradê decide o pior ponto.
- **Nichos.** Quase todos, como acabamento.
- **Custo e risco.** O degradê-aura (manchas de cor sem direção) é o enfeite mais comum de página gerada [K: 06, seção 9]; o grão em tudo vira pele [O]. Nunca sobre o rosto [K: 06, seção 9].
- **Quebrar a regra.** O grão visível como estética (papel de filme) só com motivo escrito. Alternativa ao degradê: a cor tirada da foto [K: 06, seção 9.1, emenda 3].
- **Derivados.** (a) **Degradê com direção de luz** (do lado da janela): o kit chama de "a cor como luz" [K: 19, seção 5]; beneficia. (b) **Malha de degradê animada** (mesh gradient, como a da Stripe [H: 22]): animado; template. (c) **Aura borrada** (manchas desfocadas): template. (d) **Emenda entre cenas com grão** (o degradê de valor grande com parada de croma): coberto pelo kit [K: 06, seção 9.1].
- **Kit.** Coberto.
- **Veredito.** **Beneficia** como luz com direção e como emenda; **piora** como aura.

### 4.10 · Grass texture (relva)

- **O que é.** A relva vista de cima ou de perfil. **Princípio:** natureza, frescor, ar livre; o perfil na borda inferior dá chão à página.
- **Implementar.** **Foto CC0 em AVIF** (Poly Haven, ambientCG [E: 34, 35]); **silhueta SVG na borda** (poucos KB); a pintura em domínio público como matéria (Albrecht Dürer, "The Large Piece of Turf", 1503, no Wikimedia Commons, marcada "Public domain", 3037 × 3901 [E: 31]); lâminas em WebGL instanciado só em peça-assinatura.
- **Comportamento.** Estático; a silhueta pode balançar (animado, com pausa).
- **Peso no celular.** Leve (silhueta) a média (foto); pesada (WebGL).
- **Legibilidade.** Ruim sobre a foto (alto contraste local); boa sobre a silhueta, com o texto acima dela.
- **Nichos.** Combina: paisagismo, escola, esporte de campo, horta, veterinária rural. Piora: urbano, saúde clínica.
- **Custo e risco.** A foto de relva é banco genérico ("serviria a outro negócio do mesmo ramo?" [K: 22, seção 5, item 7]).
- **Quebrar a regra.** O gramado real do cliente, fotografado.
- **Derivados.** (a) **Foto macro**. (b) **Silhueta na borda**. (c) **Gravura de relva em domínio público** (Dürer): efeito de herbário, distinto da foto.
- **Kit.** Parcial (o kit cita a folha e a planta como textura [K: 08, seção 2.2]).
- **Veredito.** **Indiferente**.

### 4.11 · Dithered images (imagem pontilhada por dithering)

- **O que é.** A imagem reduzida a poucas cores (às vezes 1 bit) por um padrão que distribui o erro: ordenado (Bayer) ou por difusão (Floyd–Steinberg). **Princípio:** o sinal de tela antiga e de impressão barata; o contraste de escala entre o padrão e a imagem. O Bayer usa "a Bayer matrix as the threshold map" [H: 16].
- **Implementar.** **Pré-processar no build** (duas tintas da marca; PNG paletado comprime bem padrões de 1 bit) e exibir com `image-rendering: pixelated` para ampliar sem borrar (o vizinho mais próximo, em múltiplos inteiros [E: 11]). Ao vivo: shader (o Paper Shaders tem "image dithering" e "dithering" animado [E: 17]).
- **Comportamento.** Estático; animado no shader.
- **Peso no celular.** Leve (PNG de 2 cores).
- **Legibilidade.** Ruim sobre o padrão; o texto vai em caixa ou em área lisa.
- **Nichos.** Combina: música eletrônica, tecnologia, editorial independente, gráfica. Piora: saúde, luxo, e **qualquer foto com rosto do cliente** (altera a foto [K: 22, seção 1.4; 08]).
- **Custo e risco.** Template: dois catálogos [17, 19]. Em dpr fracionário, o pixel do padrão não cai em pixel inteiro e cintila na rolagem [H].
- **Quebrar a regra.** Objeto ou paisagem sem pessoa, no nicho de tecnologia ou de música.
- **Derivados.** (a) **Floyd–Steinberg sobre foto** (textura orgânica). (b) **Bayer como degradê** (o padrão ordenado como transição de cor, sem foto): efeito gráfico de grade. (c) **Duas tintas da marca** (o dithering como duotônico): o mais aproveitável em marca.
- **Kit.** Lacuna.
- **Veredito.** **Indiferente**; **piora** com rosto.

### 4.12 · Paper texture (papel)

- **O que é.** A superfície de papel: fibra, gramatura, cor. **Princípio:** textura como sinal de material e de preço; o papel diz "documento, escrita, cuidado". A **escala da fibra** decide o registro: fibra quase invisível é papel de escritório; fibra longa e visível é papel artesanal [O; a medida do caso na seção 1.2].
- **Implementar.** **Ladrilho AVIF de 512 px** (7.849 B do papel do projeto [M]), tratado na paleta; ou `feTurbulence` com `feDiffuseLighting` assado. O papel inteiro de 2880 × 3360 em JPEG (881.906 B) é desperdício: em AVIF, 315.337 B, e o ladrilho resolve [M].
- **Comportamento.** Estático; reativo quando o papel recebe a luz da hora ou a tinta (a máscara da caneta).
- **Peso no celular.** Leve.
- **Legibilidade.** Boa com amplitude baixa: o pior caso do texto secundário sobre a fibra do projeto é 5,51:1 [M].
- **Nichos.** Combina: saúde (a folha do consultório), direito, contabilidade, editorial, café, papelaria. Piora: tecnologia, academia.
- **Custo e risco.** Papel de parede (o diagnóstico da seção 1); o washi lê "spa" [O, e `notas.md`, linha 138].
- **Quebrar a regra.** A fibra visível só no recorte 1:1 e onde a tinta precisa dela.
- **Derivados.**
  - (a) **Papel com fibra** (foto macro): estático; o atual.
  - (b) **Papel vegetal translúcido** (uma camada clara e semitransparente sobre a foto ou o mapa, com a borda do corte): estático; efeito de sobreposição e de "rascunho sobre o real". CSS: `background-color` com alfa e a fibra em `multiply`; sem `backdrop-filter` (não é vidro). Distinto: dá profundidade de duas camadas.
  - (c) **Papel dobrado** (o vinco com luz e sombra): estático; um degradê estreito em cada lado do vinco, na direção da luz da cena. Distinto: a dobra organiza a página em painéis (a folha de consulta dobrada em três).
  - (d) **Papel timbrado com pauta e margem** (a folha funcional: o timbre no alto, a linha vermelha da margem, a pauta): estático; a pauta é **grade com função** (C9 admite) [K: 11]. Distinto: o fundo é o documento, e o texto se alinha a ele.
  - (e) **Papel em camadas recortadas** (papercut): profundidade por sombra curta; distinto pela camada.
  - (f) Papel impresso em risografia: funde-se ao 4.8 (d).
- **Kit.** Coberto como matéria [K: 06, seção 9; 08, seção 2.2]; não cobre a escala da fibra nem a função.
- **Veredito.** **Beneficia** quando tem função (timbre, pauta, luz, tinta); **indiferente** como pele.

### 4.13 · Contour lines (curvas de nível)

- **O que é.** Linhas que unem pontos de mesma altura (ou de mesmo valor). **Princípio:** o lugar medido; ritmo de linha sem grade rígida; profundidade sugerida pela densidade das linhas.
- **Implementar.** **SVG gerado no build com `d3-contour`** ("Compute contour polygons using marching squares", licença ISC [E: 23]), a partir de um modelo digital de elevação do lugar real ou de um campo de ruído com semente fixa. Desenho pela rolagem: `stroke-dashoffset`.
- **Comportamento.** Estático; reativo (o traço se desenha pela rolagem); animado (curvas de ruído que fluem) no shader.
- **Peso no celular.** Leve (SVG simplificado; limitar o número de vértices).
- **Legibilidade.** Boa com traço fino e contraste baixo; as linhas abaixo de 3:1 não competem com o texto, e não precisam passar no 1.4.11 porque não são informação necessária [E: 2] — a menos que o mapa seja a informação.
- **Nichos.** Combina: imobiliária, turismo, corrida e trilha, arquitetura, clínica de bairro (o lugar). Piora: decorativo genérico (o "topográfico" de template).
- **Custo e risco.** O padrão topográfico genérico é tendência de template [O]. O terreno real exige dado de elevação com licença.
- **Quebrar a regra.** Só com o terreno real ou com um dado real (isolinhas de horário, de distância a pé).
- **Derivados.** (a) **Terreno real do lugar**: estático, identidade. (b) **Isolinhas de dado** (o tempo a pé até o consultório, em curvas de 5 minutos): estático; informativo, distinto. (c) **Contornos animados de ruído**: animado; template. (d) **Contorno da foto** (as isolinhas de luminância da foto de um objeto): estático; efeito de gravura.
- **Kit.** Lacuna (o mapa do bairro existe no projeto, por OpenStreetMap, ODbL [licencas.md, item 3], mas o kit não trata as curvas).
- **Veredito.** **Beneficia** com o terreno ou o dado real; **piora** genérico.

### 4.14 · Cloud sky (céu com nuvens)

- **O que é.** O céu aberto, com nuvens. **Princípio:** escala (o céu é o maior objeto), ar, tempo; o céu muda com a hora, o que o liga à luz.
- **Implementar.** **Foto ou pintura de céu em AVIF.** Em domínio público: John Constable, "Cloud Study", Wikimedia Commons, marcada "Public domain", 3661 × 2168 [E: 31]. Céu procedural (shader de nuvens): pesado.
- **Comportamento.** Estático; reativo à hora (o degradê do céu ligado ao relógio do lugar).
- **Peso no celular.** Média (foto grande; o LCP se for a maior imagem fora da tela cheia [E: 6]).
- **Legibilidade.** Boa no céu liso; ruim na borda das nuvens; medir.
- **Nichos.** Combina: pousada, terapias, cerimonial, aviação, energia solar. Piora: saúde (vira "bem-estar genérico"), comércio.
- **Custo e risco.** Banco de céu é o clichê de "serenidade" [O].
- **Quebrar a regra.** O céu do lugar, pela janela do cliente; ou a pintura com motivo.
- **Derivados.** (a) **Foto do céu do lugar**. (b) **Pintura de céu em domínio público**. (c) **Céu pela hora** (só degradê, ligado ao relógio): sem imagem; funde-se ao sistema da luz (seção 5.2).
- **Kit.** Parcial (o céu como ampliação livre [K: 08, seção 6]).
- **Veredito.** **Indiferente**.

### 4.15 · Pixel mosaics (mosaico de pixels)

- **O que é.** A imagem em blocos quadrados grandes. **Princípio:** o sinal de digital, de baixa resolução; ou, no físico, a pastilha.
- **Implementar.** **A imagem reduzida a poucos pixels (ex.: 24 × 16) e ampliada com `image-rendering: pixelated`** [E: 11]: o arquivo tem bytes, não KB. A revelação (do bloco ao nítido) troca a imagem em etapas.
- **Comportamento.** Estático; reativo como revelação.
- **Peso no celular.** Leve.
- **Legibilidade.** Ruim sobre o mosaico (blocos de valores muito diferentes).
- **Nichos.** Combina: tecnologia, games, assistência técnica; **pastilhas e azulejos** (matéria real). Piora: saúde, luxo.
- **Custo e risco.** A revelação por pixel é gesto de template [O]. Pixelar a foto do cliente altera a foto.
- **Quebrar a regra.** O azulejo ou a pastilha do lugar, fotografados.
- **Derivados.** (a) **Pixelado digital**. (b) **Pastilha/azulejo real**: matéria, não efeito. (c) Mosaico generativo de cores da marca: funde-se ao 18 (grade) e ao 22.
- **Kit.** Lacuna.
- **Veredito.** **Piora** em saúde; **beneficia** quando é pastilha real.

### 4.16 · Lens distortion (distorção de lente)

- **O que é.** A deformação ótica: a lupa, o barril, o olho de peixe, a bolha. **Princípio:** atenção dirigida (o que está sob a lente cresce); profundidade por refração.
- **Implementar.** **SVG `feDisplacementMap` com mapa radial** [E: 9] sobre um elemento; reativo ao ponteiro só em WebGL ou com `backdrop-filter: url()` (só Chromium [K: 06, seção 10]). O projeto já teve o vidro líquido com lupas nos números, retirado pelo condutor (Estado de 06.11.2026, madrugada).
- **Comportamento.** Reativo.
- **Peso no celular.** Média a pesada; o kit registrou que "a lente escondida parava a rolagem do celular" (Estado de 06.11.2026).
- **Legibilidade.** Ruim sob a lente (o texto distorcido falha no 1.4.3 enquanto distorcido).
- **Nichos.** Combina: óptica, joalheria, relojoaria, fotografia. Piora: os demais.
- **Custo e risco.** Desempenho; vestibular; cara de demo técnica [O].
- **Quebrar a regra.** A ótica do cliente (a lupa sobre a armação).
- **Derivados.** (a) **Lupa sob o ponteiro**. (b) **Barril pela rolagem** (a página curva nas bordas): pesado; vestibular. (c) **Bolha estática** (uma lente parada sobre um detalhe): estático; aproveitável como ênfase única.
- **Kit.** Parcial (o vidro líquido e suas restrições [K: 06, seção 10; 15, seção 5.19]).
- **Veredito.** **Piora** por omissão.

### 4.17 · Stippled gradients (degradê pontilhado)

- **O que é.** O tom feito de pontos do mesmo tamanho em densidade variável (pontilhismo de gravura). **Princípio:** o contraste de escala e o sinal de trabalho manual (a gravura científica, o desenho botânico).
- **Implementar.** **Pontos SVG gerados no build** (amostragem por densidade, ou pontilhismo de Voronoi ponderado); para um degradê simples, o grão (4.9) ou a retícula (4.8) entregam o efeito mais barato.
- **Comportamento.** Estático.
- **Peso no celular.** Leve a média (milhares de círculos num SVG pesam; passar a PNG se passar de ~50 KB).
- **Legibilidade.** Boa com pontos esparsos.
- **Nichos.** Combina: editorial, farmácia de manipulação, botânica, vinícola (o rótulo de gravura). Piora: tecnologia.
- **Custo e risco.** Baixo. **Redundância:** o efeito percebido, num degradê, é o do grão; num objeto, o da gravura.
- **Derivados.** (a) **Pontilhado de gravura** (sombreado de um objeto): distinto. (b) Pontilhado como degradê: funde-se ao 4.9.
- **Kit.** Lacuna.
- **Veredito.** **Indiferente**.

### 4.18 · Squared-dot grids (grade de pontos)

- **O que é.** A grade de pontos, como o caderno pontilhado. **Princípio:** a medida discreta (há uma grade, mas ela não domina); o caderno de planejamento.
- **Implementar.** **`radial-gradient` repetido** (`background-size` em múltiplos de 4 px), zero byte de rede.
- **Comportamento.** Estático; reativo (os pontos perto do ponteiro crescem) como gesto.
- **Peso no celular.** Leve (o reativo, só durante o gesto, com `transform`).
- **Legibilidade.** Boa.
- **Nichos.** Combina: papelaria, educação, planejamento, organização pessoal, a agenda (cada ponto, um horário). Piora: luxo, beleza.
- **Custo e risco.** Template de produto digital [O]; a grade decorativa é C9 [K: 11].
- **Quebrar a regra.** Quando cada ponto é uma unidade real (um dia, uma hora, um metro).
- **Derivados.** (a) **Caderno pontilhado**. (b) **Grade de pontos como dado** (o calendário em que cada ponto é um horário, aceso se livre): reativo a dado; distinto e aproveitável numa agenda. (c) **Pontos reativos ao ponteiro**: template.
- **Kit.** Coberto pela C9 (só com medida real).
- **Veredito.** **Indiferente**; **beneficia** como medida real.

### 4.19 · Blurred photos (foto desfocada)

- **O que é.** A foto fora de foco como campo de cor e luz. **Princípio:** profundidade de campo (o que está desfocado está longe), atmosfera do lugar sem detalhe.
- **Implementar.** **A foto reduzida a 32 a 64 px e ampliada no CSS**: a interpolação bilinear já borra [E: 11, `smooth`]; poucos KB. Evitar `filter: blur()` ao vivo em área grande (repinta a camada) e o `backdrop-filter` contínuo [K: 15, seção 5.19].
- **Comportamento.** Estático.
- **Peso no celular.** Leve.
- **Legibilidade.** Boa se o valor do campo é uniforme; medir o pior ponto (a mancha clara de uma janela pode derrubar o texto claro).
- **Nichos.** Combina: hotel, restaurante, estética, com a foto do próprio lugar. Piora: o fundo de "app" genérico.
- **Custo e risco.** Desfocar a foto com rosto é filtro no rosto [K: 08]. A "imagem enterrada sob véu" é clichê [K: 06, seção 9, `buried-raster`].
- **Quebrar a regra.** A foto do lugar sem pessoa, como luz.
- **Derivados.** (a) **Desfoque pela escala** (a foto minúscula ampliada). (b) **Bokeh** (luzes desfocadas): só de foto real, à noite. (c) **Desfoque progressivo** (nítido embaixo, desfocado em cima, como profundidade de campo, por máscara de degradê sobre duas camadas): estático; distinto, dá profundidade.
- **Kit.** Parcial (o desfoque como custo [K: 15]; o `buried-raster` como clichê).
- **Veredito.** **Piora** como fundo genérico; **indiferente** com a foto do lugar.

### 4.20 · Iridescent shapes (iridescência)

- **O que é.** A cor que muda com o ângulo, como bolha de sabão, nácar ou holograma (interferência de película fina). **Princípio:** o material precioso que reage ao olhar.
- **Implementar.** **`conic-gradient` em OKLCH com a matiz girando, e uma variável registrada com `@property` ligada ao ponteiro** (o kit manda registrar a variável animada com `inherits: false` para não forçar repintura [K: 15, seção 5]). Física: shader de película fina.
- **Comportamento.** Reativo (ou animado).
- **Peso no celular.** Leve (CSS) a pesada (WebGL).
- **Legibilidade.** Ruim: o valor muda com o ângulo; o pior pixel varia com o gesto.
- **Nichos.** Combina: cosméticos, unhas, joias, festa. Piora: saúde, direito, finanças.
- **Custo e risco.** **Cara de template alta** ("Holo Foil", "Noise Shimmer" [H: 19]); o roxo-violeta é clichê de IA [K: 06, seção 9].
- **Quebrar a regra.** O produto iridescente real (o esmalte, a pérola).
- **Derivados.** (a) **Película fina** (bolha). (b) **Holográfico reativo** (o cartão que gira). (c) Iridescente estático: funde-se ao 4.9 (degradê).
- **Kit.** Lacuna (só o clichê do roxo).
- **Veredito.** **Piora** por omissão.

### 4.21 · Impressionist paintings (pinturas impressionistas)

- **O que é.** A pintura de pincelada visível e luz natural. **Princípio:** a luz pintada; a pincelada como textura em escala de objeto; o sinal cultural (acervo de museu).
- **Implementar.** **A pintura em domínio público, recortada, em AVIF.** Conferidos neste estudo, por item: Vincent van Gogh, "Wheat Field with Cypresses", 1889, The Met, objeto 436535, `isPublicDomain: true` [E: 25]; Claude Monet, "Water Lilies", 1906 (Ryerson), Wikimedia Commons, "Public domain" [E: 31]. A licença de cada acervo está na seção 4.23.
- **Comportamento.** Estático; parallax lento como opção.
- **Peso no celular.** Média (foto grande, alta frequência de detalhe comprime mal).
- **Legibilidade.** Ruim sobre pinceladas; texto em zona calma ou em caixa.
- **Nichos.** Combina: galeria, escola de arte, pousada, psicologia (com motivo), cerimonial. Piora: saúde clínica sem motivo, tecnologia.
- **Custo e risco.** A obra famosa vira pôster de banco [O]. **Gerar "pintura" a partir da foto do cliente** altera a foto [K: 22, seção 1.4] e se aproxima da imagem por IA, vedada [K: CLAUDE.md].
- **Quebrar a regra.** O detalhe ampliado de uma obra com relação ao assunto (o trigo, as ninfeias, o pão).
- **Derivados.** (a) **A obra inteira como campo**. (b) **O detalhe ampliado** (a pincelada como textura): distinto, quase abstrato. (c) **A obra recortada atrás do texto, com a zona calma escolhida pela medida**.
- **Kit.** **Lacuna:** o kit não lista acervos de domínio público.
- **Veredito.** **Indiferente**; **beneficia** com motivo e com o recorte medido.

### 4.22 · ASCII and pixels (ASCII e pixels)

- **O que é.** A imagem feita de caracteres de texto ou de pixels de tela. **Princípio:** o sinal de código, de terminal; o contraste de escala entre o caractere e a imagem.
- **Implementar.** **`<pre aria-hidden="true">` gerado no build**; ao vivo, o `AsciiEffect` do three.js [E: 21]. O WCAG classifica a arte ASCII como "non-text content" [E: 1]: se tem sentido, precisa de alternativa textual; se é decoração, fica oculta ao leitor de tela.
- **Comportamento.** Estático ou reativo.
- **Peso no celular.** Leve (texto); pesada ao vivo.
- **Legibilidade.** Ruim: texto sobre texto.
- **Nichos.** Combina: programação, tecnologia, games, o site do Atlas (opção decidida e retirada [K: 19, seção 4.3]). Piora: todo o resto.
- **Custo e risco.** O kit veda o código como textura (marca T10: "o código é conteúdo de um objeto, nunca textura" [K: 19, seção 4.3; 11, T10]).
- **Derivados.** (a) **ASCII de imagem**. (b) **Texto real como textura** (as palavras do próprio conteúdo em corpo minúsculo): distinto e próximo do editorial; risco T10 se for código. (c) **Terminal/CRT** (linhas de varredura, brilho): template.
- **Kit.** Coberto (vedado como textura).
- **Veredito.** **Piora** fora da tecnologia.

### 4.23 · Acervos abertos, conferidos na fonte

| Acervo | Licença das imagens | O que a fonte diz | Item conferido |
|---|---|---|---|
| The Met | CC0, desde 07.02.2017 | "images of artworks it believes to be in the public domain widely and freely available for unrestricted use, and at no cost, in accordance with the Creative Commons Zero (CC0) designation"; mais de 406 mil imagens [E: 24] | 436535, van Gogh, `isPublicDomain: true` [E: 25] |
| Art Institute of Chicago | CC0 | "over 50,000 images … made available under Creative Commons Zero (CC0)"; pede a legenda "Artist. Title, Date. The Art Institute of Chicago." [E: 26] | Nenhum: a API respondeu com o desafio da Cloudflare e não foi contornada |
| National Gallery of Art (EUA) | Uso livre, comercial ou não | "available free of charge for any use, whether commercial or non-commercial"; os dados em CC0 [E: 27] | — |
| Smithsonian Open Access | CC0 | "released these images and data into the public domain as Creative Commons Zero (CC0)"; "CC0 only applies to copyright" [E: 28] | — |
| Rijksmuseum | Domínio público ou CC0; às vezes CC BY 4.0 | "a Public Domain or Creative Commons Zero (CC0) … under the copyright notice"; onde há direito, CC BY 4.0 com crédito [E: 29] | — |
| Wikimedia Commons | **Por arquivo** | aceita só conteúdo livre; "it is the responsibility of reusers to ensure that the use of the media is according to the license" [E: 30] | Quatro arquivos, todos "Public domain": Monet, Constable, Dürer, van Gogh [E: 31] |
| Poly Haven (texturas) | CC0 | "Our assets are all licensed as CC0" [E: 34] | — |
| ambientCG (texturas) | CC0 1.0 | "All ambientCG assets are provided under the Creative Commons CC0 1.0 Universal License" [E: 35] | — |
| **Unsplash** | **Licença própria, não CC** | gratuita, comercial, sem crédito obrigatório; veda vender sem modificação significativa e compilar para serviço concorrente [E: 32]; os termos são um contrato com arbitragem [E: 33]. Não é CC0: é revogável pelos termos do serviço e tem vedações que a CC0 não tem | As duas texturas do projeto (`licencas.md`) |

**Notas.** (1) A obra em domínio público nos EUA pode ter regra própria no Brasil; os quatro artistas acima morreram há mais de 70 anos, prazo da lei brasileira de direitos autorais (Lei 9.610/1998), que este estudo **não conferiu no dia**: o site do Planalto não respondeu. (2) A CC0 cobre o direito autoral, não a marca nem a imagem da pessoa retratada [E: 28]. (3) O registro de cada arquivo segue o modelo do kit [K: 22, seção 1.5].

---

## 5. Os sistemas de fundo

Um sistema é um par **o que o fundo é** + **o que ele faz**, com a tipografia e o movimento que saem disso. Dois sistemas são distintos quando o fundo tem outra natureza (superfície, luz, lugar, impressão, óptica, atmosfera, sinal, medida), e não quando só muda o grão. Por isso o papel, o linho, o feltro, o grafite e a relva entram num sistema só (5.1).

### 5.1 · A matéria do ofício

- **Conceito.** O fundo é a superfície em que o trabalho acontece: a folha da consulta, a bancada, o tecido do avental. A página é o objeto do ofício, e o texto é escrito nele.
- **Estilos.** Paper texture (com fibra de escritório, timbre, pauta, dobra), felt, speckled graphite, grass (como superfície), o linho.
- **Tipografia.** Serifa de texto ou de escrita; a mão (caneta, carimbo) só como gesto de uma palavra.
- **Movimento.** A marca deixada: o risco que pega na fibra, o carimbo, a folha que pousa com a sombra de uma luz só; nada se move sozinho.
- **Nichos.** Saúde de consultório, direito, contabilidade, papelaria, ateliê, café.
- **Custo.** Leve (ladrilhos de ~8 KB; máscaras em PNG).
- **O que o diferencia.** O fundo é **objeto**: tem borda, espessura e uso. **A regra que evita o papel de parede:** cada matéria com uma tarefa (o documento, a voz, a ação) e a escala da fibra abaixo da leitura sob o texto.

### 5.2 · A luz do lugar

- **Conceito.** O fundo é a luz que entra no lugar: a janela, a persiana, a hora. O fundo liso recebe a luz; a luz é a informação (a hora, a passagem do dia).
- **Estilos.** Grainy gradients (como luz com direção), a luz projetada por anteparo (persiana, folhagem), blurred photos do lugar, cloud sky pela hora.
- **Tipografia.** Display grande, que recebe a sombra (a letra como objeto na luz); algarismos da hora.
- **Movimento.** Reativo à hora (o relógio do lugar) e à rolagem (a tarde que avança com a página); a troca em 320 ms, seca no movimento reduzido. Em SVG desenhado uma vez por hora, como o `luz.js` do projeto, sem laço contínuo.
- **Nichos.** Consultório com horário, hotel, restaurante, estúdio de foto, terapia.
- **Custo.** Leve (SVG com desfoque assado por hora); médio se a luz acompanha a rolagem (repintar a cada hora inteira, não a cada quadro).
- **O que o diferencia.** O fundo é **imaterial e temporal**: muda com o tempo real. É o sistema que a direção combinada já tem em Agendar e que falta ao resto.

### 5.3 · A cartografia

- **Conceito.** O fundo é o lugar medido: o terreno, o bairro, a planta, a distância.
- **Estilos.** Contour lines (terreno real, isolinhas de dado), blueprint grids (a planta real), squared-dot grids (como medida), single-hue landscape (o horizonte real).
- **Tipografia.** Grotesca para os rótulos de lugar; a mono só para coordenadas e medidas (T10 [K: 11]); algarismos tabulares.
- **Movimento.** O traço que se desenha (`stroke-dashoffset`) pela rolagem; o ponto do endereço que pulsa uma vez.
- **Nichos.** Imobiliária, turismo, arquitetura, corrida e trilha, clínica de bairro, entrega.
- **Custo.** Leve (SVG gerado no build).
- **O que o diferencia.** O fundo é **informação de lugar**; tem legenda e fonte do dado (a atribuição do OpenStreetMap, ODbL).

### 5.4 · A retícula

- **Conceito.** O fundo é o impresso: o jornal, o cartaz, o fanzine. A imagem se revela pelos pontos.
- **Estilos.** Halftone, dithered images, stippled gradients, a risografia.
- **Tipografia.** Grotesca de cartaz, condensada, em escala grande; a serifa de jornal no texto.
- **Movimento.** A retícula muda de escala com a rolagem (de pontos grossos ao tom contínuo), ou o registro se alinha ao chegar; reativo, sem laço.
- **Nichos.** Café, livraria, música, barbearia, gráfica, esporte de rua.
- **Custo.** Leve (CSS e imagens pré-processadas); pesado só no shader.
- **O que o diferencia.** O fundo **muda de resolução**: o contraste de escala entre o ponto e a imagem é o assunto.

### 5.5 · A óptica

- **Conceito.** O fundo é visto através de algo: o vidro canelado, a lente, a água, a película. A promessa é "há luz e há coisa atrás".
- **Estilos.** Fluted glass, lens distortion, water ripples, iridescent shapes, o vidro fosco do kit.
- **Tipografia.** Sans limpa, peso leve, fora da área refratada.
- **Movimento.** Reativo ao ponteiro e à rolagem; a refração sai durante a rolagem [K: 15, seção 5.19].
- **Nichos.** Vidraçaria, óptica, arquitetura, joalheria, estética, piscina.
- **Custo.** Médio a pesado; contraste instável; só Chromium para a refração por CSS.
- **O que o diferencia.** O fundo **é uma camada na frente de outra**: a profundidade vem da refração, não da sombra.

### 5.6 · A atmosfera

- **Conceito.** O fundo é a paisagem distante ou a pintura: o céu, o campo, a ninfeia. Escala grande, pouco detalhe sob o texto.
- **Estilos.** Impressionist paintings, cloud sky, single-hue landscape (como névoa), blurred photos de paisagem.
- **Tipografia.** Serifa de alto contraste, em escala de cartaz, sobre a zona calma.
- **Movimento.** Lento: parallax de planos só com `transform`, ou a cor do céu pela hora.
- **Nichos.** Pousada, hotel, galeria, cerimonial, terapias, vinícola.
- **Custo.** Médio (imagem grande; o LCP).
- **O que o diferencia.** O fundo está **longe**: a profundidade é atmosférica (o mais distante é mais claro), e não de objeto (5.1) nem de luz projetada (5.2).

### 5.7 · O sinal digital

- **Conceito.** O fundo é a tela: o pixel, o caractere, o 1 bit.
- **Estilos.** ASCII and pixels, pixel mosaics, dithered images em 1 bit, squared-dot grids como matriz.
- **Tipografia.** Mono de verdade (com conteúdo de código ou dado) ou grotesca técnica.
- **Movimento.** A resolução que sobe; o caractere que resolve; reativo.
- **Nichos.** Tecnologia, programação, games, assistência técnica, música eletrônica.
- **Custo.** Leve (pré-gerado); pesado ao vivo.
- **O que o diferencia.** O fundo é **o meio** (a tela), não um objeto do mundo. Piora em saúde, beleza e luxo.

### 5.8 · O fundo como medida

- **Conceito.** O fundo é um dado real do negócio: a lotação da semana, o esforço do treino, a temperatura, o tempo a pé. A cor e a forma do fundo codificam esse dado.
- **Estilos.** Thermal gradients (como dado), squared-dot grids (cada ponto, um horário), contour lines (isolinhas de dado).
- **Tipografia.** Algarismos tabulares; legenda curta; o número grande onde o dado é a mensagem.
- **Movimento.** Reativo ao dado (muda quando a agenda muda); sem laço.
- **Nichos.** Agenda de consultório, academia, fisioterapia, energia, coworking.
- **Custo.** Leve (CSS com variáveis vindas do servidor).
- **O que o diferencia.** O fundo é **legível como gráfico** e tem legenda; o WCAG o trata como gráfico que precisa de 3:1 onde é informação [E: 2]. Distinto de 5.3 porque o dado não é o lugar, e de 5.2 porque não simula um fenômeno físico.

### 5.9 · Qual sistema para a Andreia (opinião, para quando o site sair da espera)

**[O]** O 5.1 sozinho é o que o caderno já tem e o que o diagnóstico mostra que não basta. A combinação que o próprio caderno sugere: **5.2 como sistema da página** (a tarde que avança pela rolagem, das 13h às 19h, o horário real; a luz da persiana dela em toda cena clara, e não só em Agendar), **5.1 só onde há documento** (a folha da consulta, a reserva, com fibra de escritório e pauta) e **5.8 em Agendar** (a lotação como forma, já iniciada com "3 livres", "lotado"). O linho fica como campo da voz dela (as crenças), sem a pretensão de ser matéria. O mapa de Onde fica sobre papel liso (5.3), sem a fibra por baixo.

---

## 6. Redundâncias

| Fusão | Por quê | O que fica |
|---|---|---|
| **Grainy gradients + Stippled gradients** (como degradê) | O mesmo efeito percebido (o tom contínuo quebrado em pontos finos); só muda o gerador | 4.9; o pontilhado fica só como gravura de objeto (4.17 a) |
| **Halftone + Dithered images + risografia** | Todos reduzem tons a pontos de poucas tintas; diferem no padrão (grade de pontos, matriz de limiar, difusão), não no efeito de "impresso" | O sistema da retícula (5.4); fichas 4.8 e 4.11 mantidas pela implementação distinta |
| **Pixel mosaics + ASCII and pixels** | A imagem reduzida a unidades de tela (o bloco ou o caractere) | O sistema do sinal digital (5.7) |
| **Fluted glass + Lens distortion + Water ripples (onda)** | Todos deslocam o que está atrás (`feDisplacementMap` ou shader de refração); difere a forma do mapa de deslocamento | O sistema da óptica (5.5) |
| **Iridescent shapes (estático) + degradê** | Sem reação ao ângulo, a iridescência é um degradê de matiz | 4.9 |
| **Blueprint grids (papel milimetrado) + Squared-dot grids** | Grade de medida; difere linha ou ponto | 4.18, quando a grade é medida real |
| **Paper texture + Felt + Speckled graphite + Grass (superfície) + linho** | Matérias fotográficas ladrilhadas; trocar uma pela outra é trocar o grão | O sistema da matéria do ofício (5.1); a escolha da matéria é do cliente, não do sistema |
| **Cloud sky pela hora + a luz da hora** | Os dois ligam o fundo ao relógio; o céu é a luz vista de fora | O sistema da luz (5.2) |
| **Single-hue landscape (névoa) + Blurred photos de paisagem** | A profundidade atmosférica, feita por valor ou por desfoque | O sistema da atmosfera (5.6) |

---

## 7. A cobertura do kit, em resumo

| Coberto | Parcial | Lacuna |
|---|---|---|
| O grão `feTurbulence` a 5 a 10% [K: 19, seção 5; 06, seção 9]; o degradê com motivo, em OKLCH, sem névoa, e as cinco emendas [K: 06, seções 9 e 9.1]; o papel e o linho como matéria [K: 06, seção 9; 08, seção 2.2]; a grade só com medida (C9) [K: 11]; o código nunca como textura (T10) [K: 19, seção 4.3]; o vidro com reserva opaca e a saída na rolagem [K: 06, seção 10; 15, seção 5.19]; o contraste sobre fundo variável, no pior trecho [K: 06, seção 4] | O vidro canelado e a lente (só o vidro fosco e o líquido); a água e o céu (como vídeo e foto de banco); a paisagem (as rampas, sem o horizonte real); a relva (como planta) | **A função do fundo** (o kit pede matéria, não tarefa); **a escala da textura ligada à tipografia**; a retícula e o dithering; a iridescência; o feltro e o salpico; o gradiente térmico como dado; as curvas de nível do lugar real; os acervos de domínio público dos museus (The Met, AIC, NGA, Smithsonian, Rijksmuseum) e as texturas CC0 (Poly Haven, ambientCG); o sinal de template dos catálogos de shader prontos |

**Proposta de texto para o kit** (a decidir pelos sócios; o kit se corrige no repositório do Atlas): na seção 9 de `06-cor-forma-e-superficie.md`, depois da regra da textura, uma linha: "Cada fundo tem uma tarefa escrita no roteiro de cenas (o documento, a luz, o lugar, a medida, a voz); a textura sem tarefa é pele. A escala da matéria sob o texto corrido fica abaixo do limiar de leitura (o desvio do cinza de ~2 níveis, medido no site anterior); a matéria em escala de objeto, só onde há objeto."

---

## 8. Fontes

Acessadas em 10.11.2026, salvo indicação.

1. W3C. *Understanding SC 1.4.3: Contrast (Minimum)*, WCAG 2.2. https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html [E]
2. W3C. *Understanding SC 1.4.11: Non-text Contrast*, WCAG 2.2. https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html [E]
3. W3C. *Understanding SC 2.2.2: Pause, Stop, Hide*, WCAG 2.2 (inclui a definição de clarão com a exceção do ruído branco). https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html [E]
4. W3C. *F83: Failure … due to using background images that do not provide sufficient contrast*. https://www.w3.org/WAI/WCAG22/Techniques/failures/F83 [E]
5. W3C. *G18: Ensuring that a contrast ratio of at least 4.5:1 exists*. https://www.w3.org/WAI/WCAG22/Techniques/general/G18 [E]
6. Walton, P.; Pollard, B. *Largest Contentful Paint (LCP)*, web.dev, atualizado em 04.09.2025. https://web.dev/articles/lcp [E]
7. web.dev. *Using AVIF to compress images on your site* ("greater than 50% savings vs. JPEG"). https://web.dev/articles/compress-images-avif [H]
8. MDN. *`<feTurbulence>`*. https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feTurbulence [E]
9. MDN. *`<feDisplacementMap>`*. https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap [E]
10. MDN. *`background-blend-mode`* (Baseline desde janeiro de 2020; não animável). https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-blend-mode [E]
11. MDN. *`image-rendering`*. https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/image-rendering [E]
12. MDN. *`Window.requestAnimationFrame()`*. https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame [E]
13. MDN. *`prefers-reduced-transparency`* (experimental, fora do Baseline). https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-transparency [E]
14. Chion, J. *Grainy Gradients*, CSS-Tricks, 13.09.2021. https://css-tricks.com/grainy-gradients/ [H]
15. Comeau, J. W. *Make Beautiful Gradients* ("gray dead zone"). https://www.joshwcomeau.com/css/make-beautiful-gradients/ [H]
16. Surma. *Ditherpunk: The article I wish I had about monochrome image dithering*. https://surma.dev/things/ditherpunk/ [H]
17. Paper. *Paper Shaders* (catálogo, `llms.txt`, a página do Fluted Glass) e o repositório. https://shaders.paper.design/ · https://shaders.paper.design/llms.txt · https://shaders.paper.design/fluted-glass · https://github.com/paper-design/shaders [E, documentação do próprio produto]
18. npm. *@paper-design/shaders*, 0.0.82, Apache-2.0, `unpackedSize` 880.848 B. https://registry.npmjs.org/@paper-design/shaders/latest [E]
19. AIDesigner. *Animated Backgrounds* (Fluted Glass, Riso Dither, Noise Shimmer, Holo Foil, Halftone, Liquid Glass, "tuned to your palette"). https://www.aidesigner.ai/backgrounds [H, como evidência de comoditização]
20. sirxemic. *jquery.ripples* ("Add a water ripple effect to your background using WebGL"), MIT. https://github.com/sirxemic/jquery.ripples [E]
21. three.js. *webgl_effects_ascii*. https://threejs.org/examples/webgl_effects_ascii.html [E]
22. Hufnagl, K. *How to create the Stripe website gradient effect* (minigl; o laço desligado fora da tela). https://kevinhufnagl.com/how-to-stripe-website-gradient-effect/ [H, engenharia reversa]
23. d3. *d3-contour* ("marching squares"), ISC. https://github.com/d3/d3-contour [E]
24. The Metropolitan Museum of Art. *Image and Data Resources / Open Access*. https://www.metmuseum.org/policies/image-resources [E]
25. The Met Collection API. Objeto 436535 (`isPublicDomain: true`). https://collectionapi.metmuseum.org/public/collection/v1/objects/436535 · https://www.metmuseum.org/art/collection/search/436535 [E]
26. Art Institute of Chicago. *Open Access Images*. https://www.artic.edu/open-access/open-access-images [E]
27. National Gallery of Art. *Free Images and Open Access*. https://www.nga.gov/artworks/free-images-and-open-access [E]
28. Smithsonian Institution. *Open Access* e *Open Access FAQ*. https://www.si.edu/openaccess · https://www.si.edu/openaccess/faq [E]
29. Rijksmuseum. *Information and Data Policy*. https://www.rijksmuseum.nl/en/research/conduct-research/data/policy [E]
30. Wikimedia Commons. *Commons:Licensing*. https://commons.wikimedia.org/wiki/Commons:Licensing [E]
31. Wikimedia Commons, API `imageinfo`/`extmetadata`, quatro arquivos, todos "Public domain": `File:Claude Monet - Water Lilies - 1906, Ryerson.jpg` (2342 × 2250); `File:John Constable - Cloud Study - Google Art Project.jpg` (3661 × 2168); `File:Albrecht Dürer - The Large Piece of Turf, 1503 - Google Art Project.jpg` (3037 × 3901); `File:Vincent van Gogh - Wheat Field with Cypresses - Google Art Project.jpg` (3112 × 2448). https://commons.wikimedia.org/w/api.php [E]
32. Unsplash. *License*. https://unsplash.com/license [E]
33. Unsplash. *Terms & Conditions*. https://unsplash.com/terms [E]
34. Poly Haven. *License* (CC0). https://polyhaven.com/license [E]
35. ambientCG. *License* (CC0 1.0). https://docs.ambientcg.com/license/ [E]
36. Awwwards. *Fluid Glass*, Site do Dia, 7,77 (vidraçaria arquitetônica; a página não foi aberta pelo navegador, só pelo resumo da busca). https://www.awwwards.com/sites/fluid-glass [H]

**Não acessadas, com o motivo:** a API do Art Institute of Chicago (desafio da Cloudflare; não contornado); a Lei 9.610/1998 no site do Planalto (sem resposta); o Firecrawl (erro 401 na conta). As medidas [M] foram feitas com o `sharp` do `node_modules` do projeto, em scripts no diretório temporário da sessão, sobre os arquivos de `material/direcao/combinada/repertorio/`, sem alterá-los.
