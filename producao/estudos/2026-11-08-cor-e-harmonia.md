---
tipo: estudo
estado: historico
atualizado: 2026-11-08
descricao: "O condutor, Matheus Castro Oliveira de Luna Garcia, em 08.11.2026, dentro da reforma da esteira: \"Busque compreender teoria das cores, como funciona utilizar as paletas que são oferecidas, não utilizar de forma qualquer, mas sim adaptar…"
---

# A cor e a harmonia: a teoria, a adaptação de paletas oferecidas e a regra do kit (estudo de 08.11.2026)

**O pedido.** O condutor, Matheus Castro Oliveira de Luna Garcia, em 08.11.2026, dentro da reforma da esteira: "Busque
compreender teoria das cores, como funciona utilizar as paletas que são oferecidas, não utilizar de forma qualquer, mas
sim adaptar para que seja possível utilizar elas mantendo harmonia dentro da composição do site. Caso veja alguma
discordância para esse estudo dentro do kit, apenas retire."

**As diretrizes que valem para este estudo** (do condutor, 08.11.2026): a esteira não limita a criação; a direção de arte
é a etapa mais crítica; as referências premiadas e o repertório de inspiração são fonte da direção; o que se retira é
substituído por algo melhor; ficam as regras legais e de privacidade (o conselho profissional, a LGPD, as licenças, a
acessibilidade da Lei 13.146/2015, que inclui o contraste do texto); instalar programas e acrescentar dependências está
liberado; de ferramenta com conta, só o que é público.

**O ponto de partida.** O diagnóstico do mesmo dia (`producao/estudos/2026-11-08-por-que-o-site-saiu-simples.md`,
seções 2.2 e 3, fator 3): seis cortes secos de fundo no Início, salto médio de luminosidade de 0,57 entre cenas vizinhas,
e o azul do kit do Canva da cliente (matiz 216°) numa faixa de 21% da página, entre fundos de 87° a 138°.

**As marcas deste estudo.**
- **[F]** fato verificado hoje na fonte citada, ou medido hoje por mim, com o instrumento citado;
- **[I]** inferência minha, a partir dos fatos.

O que não consegui verificar está dito no lugar. Na seção 7, o texto pronto para o kit usa as marcas do kit
(`producao/esteira/README.md`, seção 3): [F] de fonte primária vira [V]; [F] de fonte secundária vira [FU]; [I] vira [NV].

**Como foi feito.**
- A leitura do kit: `esteira/04`, `06`, `11`, `19`, `03-da-identidade-ao-codigo.md`, `esteira/modelos/identidade.md`,
  `esteira/nichos/nutricao.md`, `qualidade/02` e `11`, `base/ferramentas/medir-cor.mjs` e `conferir-paleta.mjs`, mais a
  busca por "paleta", "cor-mestra", "virada", "degradê", "OKLCH", "60-30-10" e "campo de cor" em `producao/`.
- As fontes externas, lidas hoje (as URLs estão em cada afirmação e no anexo).
- As contas de cor, feitas localmente, numa pasta temporária fora do projeto, com quatro bibliotecas públicas:
  - `culori` 4.0.1 (MIT): conversão e interpolação;
  - `apca-w3` 0.1.9: o APCA;
  - `@material/material-color-utilities` 0.4.0 (Apache-2.0): o HCT, a harmonização, a temperatura e a quantização de
    foto;
  - `@adobe/leonardo-contrast-colors` 1.1.0 (Apache-2.0): as escalas por contraste-alvo.
- A medição do site da cliente, servido localmente (porta 3100), com o Chrome do Playwright, a 1440 e a 390 px.
- A extração de cor de quatro fotos do site (`public/fotos/`), só na máquina.

**Privacidade.** Nenhuma cor, foto ou dado da cliente foi enviado a serviço externo: as ferramentas on-line da seção 5
foram só lidas, nas páginas públicas, sem receber nenhum dado. O Canva não foi tocado. Não li
`material/painel-do-prototipo.txt` nem `.env.local`.

---

## 0. A resposta curta

1. **A paleta da Andreia é harmoniosa na origem, e o azul não é "do nada": é a luz das fotos dela.** [I, a partir de F]
   - O logotipo é uma harmonia monocromática: o oliva e o lima têm o mesmo matiz (125,8° e 128,4° em OKLCH; 2,7° de
     diferença), separados só pela luminosidade e pelo croma [F, medido].
   - Com o creme (93°) e a areia (89°), a família inteira cabe em 40° de matiz: uma harmonia análoga, quente, de
     verde-amarelo [F, medido].
   - O azul do kit (#A2B9C2) é um quase-neutro frio (croma 0,028), a cerca de 95° da família. Não é a complementar do
     oliva, que fica perto de 306° [F, medido].
   - Medidas as fotos do site, de 45% a 47% dos pixels da capa e da faixa do prato são cinza-azulados claros. Um deles
     fica a ΔE 0,029 do azul do kit: é a cor da paleta mais perto da luz das fotos [F, medido].
2. **O erro foi de estrutura de valor, de lugar e de proporção, e não de matiz.** [I, a partir de F]
   - O azul entrou como campo de 19% da área, logo depois da capa escura. O corte junta um salto de luminosidade de 0,49 e
     um de matiz de 91°: o "salto duplo" [F, medido hoje].
   - Ele aparece uma vez, sem eco nem ponte.
   - Cercado de verdes quentes, o contraste simultâneo o faz parecer mais frio do que é (Albers; Itten) [I, apoiado
     em F].
3. **Como o azul entra com harmonia:** como a luz fria junto às fotos e como a caixa translúcida que ela já usa, em até
   5% da área, com eco em dois ou três lugares. Quando vira superfície, ele é harmonizado 15° em direção ao verde
   (#A0BABD) ou clareado até a névoa azul (#E4F1F4), perto do valor do creme. Não entra como campo entre duas cenas
   escuras (seção 3.7) [I].
4. **No kit, o que limita sai, e entra algo melhor no lugar:** [I]
   - sai a escolha fechada entre três estratégias e "o valor se inverte a cada duas ou três cenas"; entra o mapa de valor
     da página, desenhado na direção de arte;
   - sai "nenhum degradê decorativo novo"; entra a emenda como ferramenta de cor, com as condições que a tornam bonita;
   - a C15 deixa de condenar a emenda e passa a medir a névoa;
   - "a paleta do modelo entra" vira o método de adaptação com papel e proporção;
   - entram a conferência medida da cor (a seção 6, com o código testado) e a NBR 17225, conferida no texto.

---

## 1. A teoria das cores aplicada a sites

### 1.1 · A cor é relativa

> "In visual perception a color is almost never seen as it really is—as it physically is. This fact makes color the most
> relative medium in art." (Josef Albers, *Interaction of Color*, Yale University Press, 1963, citado pela Josef &
> Anni Albers Foundation, https://www.albersfoundation.org/alberses/teaching/interaction-of-color) [F]

**A consequência para a esteira** [I]:
- uma cor da paleta não se julga sozinha, num quadradinho da ferramenta: julga-se **na composição**, com a vizinha, a
  área e a luz que ela vai ter no site;
- por isso, a adaptação de uma paleta (seção 2) termina sempre num teste em composição, e a conferência (seção 6) mede a
  página, e não o arquivo de tokens.

### 1.2 · As quatro grandezas: valor, matiz, croma e temperatura

| Grandeza | O que é | No OKLCH | O que ela faz no site |
|---|---|---|---|
| **Valor** (luminosidade) | Claro ou escuro | `L`, de 0 a 1 | Carrega a hierarquia, a leitura e o contraste legal. O contraste do WCAG é calculado só com a luminância relativa: o matiz não entra na conta (https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) [F] |
| **Matiz** | Qual cor | `h`, em graus | Carrega a identidade e a harmonia entre as cores |
| **Croma** | Quão viva | `C`, de 0 ao limite da tela | Separa o neutro (que recua) do acento (que chama) |
| **Temperatura** | Quente ou fria | Não é eixo; sai do matiz e do croma | Faz avançar ou recuar; é a base das análogas e das complementares |

**O valor.** A estrutura de valor (onde fica o claro e onde fica o escuro) é a primeira decisão de cor de uma página, e a
mais visível de longe [I].
- **O teste:** a captura da página em tons de cinza. Se a hierarquia continua legível em cinza, o valor está certo; se
  some, nenhuma cor salva [I].
- **No Início da Andreia,** a estrutura de valor era de sete faixas: escuro, médio-claro, médio, claro, escuro, claro e
  escuro (seção 6.3) [F, medido].

**O matiz é frágil quando o croma é baixo.** [F, medido]
- O azul do kit aparece em dois valores no projeto: #A2B9C2 em `registros/analise-de-marca.md` e #A1BAC1 no comentário de
  `app/identidade.css`, cujo token é `oklch(0.772 0.029 216.5)`.
- Um só ponto de diferença em cada canal muda o matiz de 223,3° para 216,5°, porque o croma é de 0,028.
- **A consequência** [I]: num quase-neutro, o matiz pesa pouco e o valor pesa muito. O azul do kit age mais como "cinza
  frio de valor médio" do que como "azul".

**A temperatura.** [F, lido no código e medido]
- Itten separa as cores quentes (o vermelho, o laranja e o amarelo) das frias (o azul, o verde e o violeta). Fonte:
  apostila de curso que resume *The Elements of Color*,
  https://www.olli-dc.org/uploads/PDFs/2024_Spring/599_Miklitsch/599colortheoryweek3handout.pdf. Não li o livro de Itten.
- A biblioteca de cor do Material implementa a fórmula de quente e frio de Ou, Woodcock e Wright e cita os capítulos 19 e
  21 de Albers (`temperature/temperature_cache.js`, `@material/material-color-utilities` 0.4.0, Apache-2.0,
  https://github.com/material-foundation/material-color-utilities).
- Medida nas cores da Andreia (abaixo de 0 é frio; o valor serve para comparar):

| Cor | Temperatura (Ou et al.) |
|---|---|
| Areia #F6E9C8 | −0,18 |
| Lima #BCE28E | −0,20 |
| Oliva #1A220C | −0,40 |
| Creme #FBF8EE | −0,42 |
| Sálvia #58714F e sálvia clara #DCE3D2 | −0,45 |
| **Azul #A2B9C2** | **−0,72** |

O azul fica 0,27 abaixo da cor mais fria seguinte: é a única cor fria da paleta [F, medido]. Isso confirma o que o
diagnóstico viu a olho.

### 1.3 · Os contrastes de Itten

Itten descreve sete contrastes (resumo citado acima, [F] na apostila, sem a leitura do livro):
1. o de matiz;
2. o de claro e escuro;
3. o de quente e frio;
4. o de complementares;
5. o simultâneo;
6. o de saturação;
7. o de extensão (a proporção).

Dois deles explicam o "azul do nada" [I]:
- **O contraste simultâneo:** cada cor empurra a vizinha para o oposto dela. Cercado de verde-amarelo quente, o azul
  acinzentado parece mais frio e mais azul do que é (Albers, seção 1.1).
- **O contraste de extensão:** a mesma cor muda de peso conforme a área. Em 19% da página, o quase-neutro frio vira a
  terceira cor dominante, e deixa de ser um detalhe.

**A mistura das complementares dá cinza.** "they annihilate each other, to gray-black, when mixed" (Itten, *The Elements
of Color*, citado na mesma apostila) [F].
- Medido hoje [F]: o azul do kit a 70% de opacidade sobre um tom de pele médio (#B07A5A, hipotético) resulta em #A6A6A3,
  de croma 0,004: cinza puro. O matiz da pele (cerca de 55°) fica a cerca de 168° do azul (223°): quase complementar.
- **A consequência** [I]: a caixa azul translúcida, gesto do Instagram dela, acinzenta o rosto quando passa sobre a
  pele. É o mesmo mecanismo da marca C14 do kit. A caixa vai sobre a parede, o prato ou a mesa, nunca sobre o rosto.

### 1.4 · As harmonias e quando cada uma serve

As ferramentas oferecem as harmonias como posições na roda de cores. A página do Adobe Color nomeia "complementary,
split-complementary, analogous, triadic, and monochromatic", e diz que a roda "does not use generative AI"
(https://color.adobe.com/create/color-wheel) [F]. A lista mais longa do Adobe Color (com o quadrado, o composto, os tons
e o personalizado) aparece só em tutoriais de terceiros; não a confirmei numa página da Adobe hoje [I].

| Harmonia | O que é | Quando serve num site | O risco |
|---|---|---|---|
| **De valor** (neutros e um escuro) | Um claro e um escuro quase sem cor | A mais comum nos premiados verificados: 12 de 15 registram um par claro e escuro (seção 4) [F, contado]. Serve quando a foto e a tipografia carregam a marca | Sem a foto forte, vira a página sem cor (marca P2 do kit) |
| **Monocromática** | Um matiz, vários valores e cromas | A marca de uma cor só, como o logotipo da Andreia (oliva e lima) | Monotonia, se o valor não variar com intenção |
| **Análoga** | Matizes vizinhos (até cerca de 30° a 60° de distância) | O clima de um material: a madeira, a folha, o papel. É a família inteira da Andreia | Ficar morna; precisa de um contraste de valor forte |
| **Complementar** | Matizes opostos | O acento que precisa saltar: a ação, o estado | Vibração e lama: misturadas ou translúcidas, viram cinza (seção 1.3) |
| **Complementar dividida** | Uma cor e as duas vizinhas da oposta | Um contraponto mais suave que a complementar | Três matizes fortes disputam |
| **Tríade e quadrado** | Três ou quatro matizes equidistantes | Ilustração, marca lúdica, infantil | Dificilmente cabe em interface sem um dominante claro |

**Uma ressalva técnica** [I]:
- As rodas das ferramentas costumam usar o HSV ou uma roda de pintor (RYB). No OKLCH, os ângulos não coincidem: a
  "complementar" de uma ferramenta não é a do OKLCH.
- Use a roda como ponto de partida e julgue na composição (seção 1.1).
- A roda do Adobe Color usar o RYB é uma observação de usuário no fórum da Adobe, não uma documentação; não a confirmei.

### 1.5 · A proporção: o 60-30-10 e as variações

- **O 60-30-10 vem da decoração de interiores** (as paredes, os móveis e os acessórios), segundo os resultados de busca
  de hoje, que não apontam autor nem pesquisa de origem [I]. **Não verifiquei numa fonte de referência:** as páginas de
  decoração que a busca trouxe (por exemplo,
  https://www.apartmenttherapy.com/interior-design-rule-60-30-10-explained-37504313 e
  https://idealhome.co.uk/all-rooms/all-rooms-decor/60-30-10-rule) recusaram a leitura automática ou vieram cortadas. O
  kit já o trata como "regra de decoração, não pesquisa" (`esteira/06`, linha 99), e este estudo concorda [I].
- **Itten dá um porquê para a proporção:** as cores claras pesam mais e pedem área menor. [F, na apostila citada; atribuído
  a Goethe]
  - Os valores de luz são amarelo 9, laranja 8, vermelho 6, verde 6, azul 4 e violeta 3.
  - As áreas harmônicas são o inverso. Por exemplo, o amarelo ocupa um terço da área do violeta.
  - Uma pesquisa italiana atribui a sequência a Schopenhauer, segundo o resumo da busca; não abri o artigo (a página
    recusou a leitura).
- **O que isso ensina ao site** [I]:
  - A proporção se planeja **por papel**: o fundo dominante, a superfície, o campo escuro, a ação, o acento. Não se
    planeja por matiz.
  - A proporção se mede **na página inteira**, e não só na primeira tela.
  - A cor mais clara e mais viva (o lima) recebe a menor área. A cor mais escura e mais neutra (o oliva) aguenta área
    grande.
  - **As variações valem:** 70-20-10 numa página de leitura; 50-40-10 quando há duas superfícies de valor próximo. O
    número sai do mapa de valor (seção 2, passo 4), não de uma tabela.

### 1.6 · Os papéis de cada cor

| Papel | O que faz | Medida que importa |
|---|---|---|
| **Fundo** | A superfície dominante da página | A área; o valor |
| **Superfície** | A segunda superfície: um painel, uma cena calma | A diferença de valor para o fundo: o kit pede ΔL de 0,04 ou mais (`esteira/19`, linha 241) |
| **Tinta** | O texto | 4,5:1 sobre todo fundo onde aparece (lei) |
| **Campo** | A cor da marca em área grande, de sangria | O lugar no mapa de valor; a emenda com as vizinhas |
| **Ação** | O que se toca | 3:1 do contorno contra o fundo; 4,5:1 do texto dela; um só sentido no site |
| **Acento** | O destaque expressivo: a folha, o número, a luz | A área pequena; não se confunde com a ação |
| **Estado** | O erro, o sucesso, o "aberto agora" | Nunca só pela cor: o WCAG 1.4.1 e a NBR 17225, item 5.11.1 |
| **Borda e foco** | O limite e o anel | 3:1 (WCAG 1.4.11; NBR 17225, itens 5.11.4 e 5.11.6) |

**Os sistemas de referência:**
- **O Material 3** tem a cor principal (`primary`), a secundária (`secondary`) e a terciária (`tertiary`), mais o
  erro, as superfícies e os seus recipientes (`surface`, `surfaceContainer`), a tinta sobre elas (`onSurface`) e os
  contornos (`outline`, `outlineVariant`). Os nomes dos papéis foram lidos no código da biblioteca oficial
  (`dynamiccolor/material_dynamic_colors.js`, 0.4.0) [F]. A página dos papéis (https://m3.material.io/styles/color/roles)
  é montada por script e não abriu na leitura automática: o texto de lá não foi verificado.
- **O Radix** usa doze degraus por cor, cada um com um papel [F]:
  - 1 e 2: o fundo da aplicação e o fundo sutil;
  - 3 a 5: o fundo do componente, no repouso, no ponteiro e no ativo;
  - 6 a 8: as bordas e o anel de foco;
  - 9 e 10: os sólidos;
  - 11 e 12: o texto.
  - Os degraus 11 e 12 têm "Lc 60 and Lc 90 APCA" garantidos sobre o degrau 2
    (https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale).

**A separação entre a ação e o acento** [I]:
- O kit hoje funde os dois: "Um acento [...] reservado à ação e ao foco", em `esteira/06`, linha 94.
- A fusão obriga a cor expressiva da marca a só aparecer em botão. Ou espalha o sinal de "aqui se toca" por peças
  inertes.
- Separados, a ação mantém um só sentido, e a marca ganha uma cor de luz (no Material, o papel da terciária).

### 1.7 · O OKLCH e as escalas com luminosidade perceptual

- **O OKLCH tem a luminosidade previsível.** [F] "Thanks to OKLCH's predictable lightness, we can work with colors from
  user input and have good a11y on our sites". E o L do HSL "is not accurate" (Andrey Sitnik e Travis Turner, Evil
  Martians, 17.09.2025, https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl).
- **Os limites, ditos pelo mesmo artigo:** [F]
  - "each hue has a different maximum chroma";
  - nem toda combinação de L, C e h existe na tela;
  - o Chrome e o Safari recortam a cor fora da gama pelo método rápido e impreciso.
- **O seletor oklch.com** (Evil Martians) mostra as fronteiras do sRGB, do P3 e do Rec2020 e sugere o substituto mais
  próximo no sRGB [F] (https://oklch.com).
- **O tom do HCT não garante o contraste em toda a escala.** [F, medido com `Contrast.ratioOfTones` do Material]

| Tons | Contraste |
|---|---|
| 50 e 100 | 4,48:1 (reprova) |
| 40 e 90 | 5,00:1 |
| 50 e 90 | 3,47:1 |

  Uma diferença de 50 dá quase sempre 4,5:1, mas não sempre. O kit já avisa disso (`esteira/06`, linha 88), e a
  medição confirma.
- **A escala por contraste-alvo (Leonardo, da Adobe).** [F, lido no pacote 1.1.0]
  - Gera cada degrau para atingir uma razão de contraste com o fundo ("generating colors by target contrast ratio").
  - Interpola em OKLCH, OKLab, CAM02, LCH e outros espaços.
  - Calcula pela fórmula do WCAG 2 ou pela do APCA (`'wcag2' | 'wcag3'` em `index.d.ts`).
  - É de código aberto, Apache-2.0 (https://github.com/adobe/leonardo; https://leonardocolor.io).
  - Gerada com as cores da Andreia, na máquina, a rampa dele saiu quase igual à interpolação direta entre o creme e o
    oliva (seção 3.5).
- **A harmonização do Material.** [F, lido em `blend/blend.js`, 0.4.0]
  - A função `Blend.harmonize` gira o matiz de uma cor em direção ao da cor principal pela metade da diferença, até 15°.
    O croma e o tom ficam: "leaves the original color recognizable and recognizably shifted towards the key color".
  - É o método mais conservador que encontrei para trazer uma cor de fora para a família [I].
- **A cor que o público rejeita.** [F, lido em `dislike/dislike_analyzer.js`, 0.4.0]
  - O Material evita o verde-amarelo escuro: matiz HCT de 90° a 111°, croma acima de 16 e tom abaixo de 65. O código
    cita Palmer e Schloss (2010) e diz: "universal distaste for dark yellow-greens".
  - O oliva da Andreia tem matiz HCT de 128,5°: fica fora da faixa [F, medido].
  - **A consequência** [I]: o oliva não deve ser "esquentado" na direção do amarelo, onde entraria na faixa rejeitada.

### 1.8 · As transições entre cenas

**As cinco emendas** [I, salvo onde marcado]:

| Emenda | Como é | Quando funciona |
|---|---|---|
| **O corte seco** | Um fundo termina, o outro começa | Quando muda **uma** grandeza com força: só o valor, ou só o matiz. Com as duas ao mesmo tempo, é o "salto duplo" |
| **O degradê com parada de croma** | A passagem atravessa uma cor viva intermediária | Do escuro ao claro sem passar pelo cinza (medido abaixo) |
| **A cor tirada da foto** | A cena seguinte começa numa cor que a foto já tem | Quando a foto chega à divisa; é a emenda mais natural de um site fotográfico |
| **A peça que atravessa** | A foto, o recorte ou o objeto que cruza a divisa | Quando a mudança de valor é grande e a composição pede continuidade |
| **A cortina** | Uma faixa da cor da marca que passa entre páginas ou cenas | Como assinatura; o Tengile Malamala usa o oliva como cortina entre as páginas (`esteira/19`, seção 4.1, [FU] do kit) |

**O degradê, medido.** Do oliva de campo (#26301A) ao creme (#FBF8EE), contando a fração do comprimento que fica na
"névoa" (L de 0,45 a 0,80 e croma abaixo de 0,035) [F, medido com `culori`]:

| Degradê | Na névoa | O ponto do meio |
|---|---|---|
| Duas paradas, em sRGB (o padrão do hexadecimal) | 51% | #919484, croma 0,023 |
| Duas paradas, em OKLCH | 51% | #8B8D7A, croma 0,027 |
| Três paradas, pela sálvia (#58714F), em OKLCH | **4%** | #58714F, croma 0,060 |
| Quatro paradas, pela sálvia e pelo lima, em OKLCH | **0%** | — |

**O que a medida ensina** [I]:
- interpolar em OKLCH não basta quando as pontas são quase neutras: o cinza do meio vem das pontas, e não do espaço de
  cor;
- a névoa da marca C15 se cura com uma parada de croma, e não proibindo o degradê;
- Josh W. Comeau descreve a "desaturated midsection" dos degradês em RGB e recomenda gerar pontos intermediários num modo
  de cor melhor (publicado em 11.01.2022, atualizado em 28.10.2025,
  https://www.joshwcomeau.com/css/make-beautiful-gradients/) [F].

**A sintaxe e o padrão do navegador.** [F]
- O CSS Color 4 (Candidate Recommendation Draft de 03.11.2026, https://www.w3.org/TR/css-color-4/) diz que a interpolação
  "defaults to Oklab". E diz que o navegador "must handle interpolation between legacy sRGB color formats (hex colors,
  named colors, rgb(), hsl() or hwb() [...]) in gamma-encoded sRGB space".
- **A consequência** [I]:
  - um degradê entre hexadecimais é em sRGB, salvo se pedir `in oklab` ou `in oklch`;
  - um degradê entre tokens `oklch()` já é em OKLab.
- A sintaxe de interpolação e de matiz, na MDN (https://developer.mozilla.org/en-US/docs/Web/CSS/color-interpolation-method):
  - `linear-gradient(in oklch longer hue to right, blue, red)`;
  - os modos de matiz `shorter`, `longer`, `increasing` e `decreasing`;
  - o padrão é "shorter hue".
- O suporte, segundo Comeau, é de "around 91%" [F]. Não conferi a tabela de compatibilidade da MDN, que não veio na
  leitura.

**O exemplo de CSS** [I]:

```css
/* Do campo escuro ao fundo claro, sem névoa. Os tokens têm nome de função (esteira/06, seção 1):
   --campo é o oliva de campo; --parada, a sálvia, a cor viva da família que segura o meio. */
.emenda-campo-fundo {
  background: linear-gradient(to bottom in oklch,
    var(--campo) 0%, var(--campo) 55%,
    var(--parada) 78%,           /* a parada de croma: o meio não fica cinza */
    var(--background) 100%);
}
```

**A cor tirada da foto.**
- A biblioteca do Material tem um quantizador (`QuantizerCelebi`) que reduz a imagem às cores dominantes [F, código
  0.4.0].
- Usado nas fotos do site da Andreia, ele mostra que cor cada foto oferece à cena vizinha (seção 3.3).

### 1.9 · O contraste, como restrição legal (fica)

- **A lei.** [F] "Art. 63. É obrigatória a acessibilidade nos sítios da internet mantidos por empresas com sede ou
  representação comercial no País [...] conforme as melhores práticas e diretrizes de acessibilidade adotadas
  internacionalmente." (Lei 13.146/2015, https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm)
- **A norma brasileira.** [F] A ABNT NBR 17225:2025, "Acessibilidade em conteúdo e aplicações web — Requisitos", primeira
  edição de 11.03.2025, lida hoje no texto, em cópia hospedada pela Câmara dos Deputados
  (https://www2.camara.leg.br/a-camara/estruturaadm/gestao-na-camara-dos-deputados/responsabilidade-social-e-ambiental/acessibilidade/pdfs/ABNTNBR17225AcessibilidadeDigitalparaWeb.pdf).
  Os requisitos de cor:
  - **5.11.1 (requisito):** "Não há elementos que fazem uso somente de cores para transmitir informações, indicar uma
    ação, pedir uma resposta ou distinguir um elemento visual";
  - **5.11.3 (requisito):** texto com 4,5:1, e texto grande com 3:1. O texto grande é o de "pelo menos 18pt em fonte
    normal ou 14pt quando em negrito" (definição 3.57);
  - **5.11.4 (requisito):** "Todos os componentes de interface têm relação de contraste de pelo menos 3:1 com o fundo e
    entre seus estados";
  - **5.11.5 (requisito):** os objetos gráficos necessários para compreender o conteúdo têm 3:1;
  - **5.11.6 (requisito):** o indicador de foco tem 3:1 "com o fundo e entre os estados em foco e sem foco". No WCAG 2.2,
    o equivalente (2.4.13) é AAA; na NBR, é requisito;
  - **5.11.2 (recomendação):** 7:1 e 4,5:1.
  - O kit cita a NBR como [FU] (`esteira/16`, linha 29). Agora ela está lida no texto.
- **O WCAG 2.2.** [F] "the computed values should not be rounded (e.g., 4.499:1 would not meet the 4.5:1 threshold)"; os
  14 e 18 pontos "are equivalent to approximately 18.5px and 24px"; os logotipos são isentos
  (https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- **O APCA.** [F] Os níveis, na documentação oficial (https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell):
  - Lc 90: "Preferred level for fluent text";
  - Lc 75: "The minimum level for columns of body text";
  - Lc 60: o texto de conteúdo que não é corpo;
  - Lc 45: o texto maior e mais pesado;
  - Lc 30: qualquer outro texto;
  - Lc 15: o não textual discernível.
  - A página o chama de "the candidate contrast method for the future WCAG 3".
- **O WCAG 3.** [F] No rascunho de trabalho de 10.09.2026 (https://www.w3.org/TR/wcag-3.0/), o contraste ainda é
  "contrast measure to be determined"; a nota do editor diz "The contrast algorithm used in WCAG 3 is yet to be
  determined", e o APCA não é citado.
  - **A consequência** [I]: a porta legal continua o WCAG 2.2 e a NBR 17225, e o APCA continua conselho, como o kit já
    diz.
- **A restrição como ferramenta, e não como freio** [I]:
  - o contraste limita o **valor** dos pares de texto, e não o matiz nem a área;
  - uma cor sem contraste para texto (o lima sobre o creme dá 1,37:1) continua livre como campo, como fundo de botão com
    tinta escura, ou como luz.

---

## 2. Como adaptar uma paleta oferecida: o método

**A regra de ouro** [I]: a paleta oferecida (do cliente, de um kit do Canva, de uma ferramenta) é **matéria-prima, não
resultado**. O que é do cliente (o logotipo) fica intocado no matiz; o que foi adotado (o kit comprado) se adapta; o que
a ferramenta gerou é só ideia de relação.

| Passo | O que fazer | O que sai |
|---|---|---|
| 1 · **Inventariar e separar a origem** | Listar cada cor com o hexadecimal exato e a origem: o logotipo (do cliente), o material que ele publica, o kit adotado, a foto, a ferramenta | A tabela de origem. A cor do logotipo manda; a do kit se adapta; a da ferramenta é hipótese |
| 2 · **Medir** | Converter para OKLCH (L, C, h) e medir a temperatura (seção 1.2), localmente, com um script e sem colar a paleta do cliente em serviço on-line | O mapa L × h da paleta |
| 3 · **Ler a estrutura** | Agrupar as famílias de matiz (as cores a até cerca de 40° umas das outras), nomear a harmonia existente (monocromática, análoga, complementar…), separar os claros, os médios e os escuros, e listar os pares que passam 4,5:1 | "Esta paleta é uma análoga quente, com um quase-neutro frio de fora" |
| 4 · **Desenhar a estrutura de valor da página** | Antes de distribuir as cores: o valor dominante (claro ou escuro), onde fica o escuro (a capa, o clímax, o rodapé), quantos cortes secos a página aguenta e por onde passam as emendas. Primeiro a tira em cinza, depois a cor | O mapa de valor no `identidade.md` |
| 5 · **Dar papel e área a cada cor** | Fundo, superfície, campo, tinta, ação, acento, estado (seção 1.6), com a área prevista por papel na página inteira (seção 1.5): a mais clara e viva recebe a menor área | O orçamento de cor por página |
| 6 · **Ajustar, nesta ordem** | Primeiro o **L**, para o contraste e o mapa de valor. Depois o **C**: baixo nos neutros, alto só no acento e na ação. Por último o **h**, e só nas cores adotadas: até 15° em direção à família principal (a harmonização do Material). O matiz das cores do logotipo não se move | Os tokens em OKLCH, com o contraste anotado |
| 7 · **Gerar as escalas e os neutros tingidos** | Interpolar em OKLCH entre o claro e o escuro da marca (os neutros saem tingidos do matiz dela), ou gerar por contraste-alvo (Leonardo); de 9 a 12 degraus, cada um com papel (seção 1.6, o Radix) | As rampas, com o contraste de cada degrau |
| 8 · **Construir as pontes entre matizes distantes** | Para cada cor de fora da família: (a) o **eco**, em dois ou três lugares pequenos da página; (b) o **vizinho intermediário**, uma análoga entre as duas famílias; (c) a **foto** que contém as duas; (d) a **emenda com parada de croma**; (e) a **peça que atravessa** a divisa. Sem ponte, a cor fica em detalhe | As pontes, escritas no mapa de valor |
| 9 · **Testar em composição** | O painel de estilo com as áreas reais; a tira da página em cinza; o simulador de daltonismo; a conferência medida (seção 6); o lado a lado com três premiados do nicho | O registro no `identidade.md`; toda cor nova vai ao condutor antes |

**Por que nessa ordem** [I]:
- **O valor primeiro:** é o que a lei mede e o que se vê de longe.
- **O croma depois:** é o que separa o fundo do acento.
- **O matiz por último:** é o que identifica a marca, e o que menos se deve mexer.

**O que este método substitui no kit** [I]:
- "Reprovou: ajuste a luminosidade (o `L` do OKLCH), nunca o matiz que veio da referência" (`03-da-identidade-ao-codigo.md`,
  linha 53);
- "Do modelo, ele adotou a paleta e as fontes: entram, com a origem escrita" (`esteira/04`, linha 87).

Os dois diziam o que fazer com a cor, e não com a composição (seção 7).

---

## 3. O exemplo resolvido: a paleta da Andreia Meireles

### 3.1 · A leitura

| Cor | Hex | Origem | L | C | h (OKLCH) | Papel possível |
|---|---|---|---|---|---|---|
| Oliva | #1A220C | Logotipo | 0,238 | 0,040 | 125,8° | Tinta; campo escuro |
| Oliva de campo | #26301A | O oliva levado a campo (`registros/analise-de-marca.md`) | 0,293 | 0,040 | 128,5° | Campo escuro |
| Lima | #BCE28E | Logotipo (versão sobre fundo escuro) | 0,866 | 0,117 | 128,4° | Acento e ação sobre o escuro |
| Creme | #FBF8EE | Logotipo (o fundo dele) | 0,979 | 0,014 | 93,0° | Fundo |
| Areia | #F6E9C8 | Kit do Canva (o token `--areia` é `oklch(0.938 0.048 90.1)`, #F7EAC7) | 0,936 | 0,045 | 89,1° | Superfície quente |
| Sálvia | #58714F | Kit do Canva | 0,519 | 0,060 | 137,6° | Ação sobre o claro; parada de croma |
| Sálvia clara | #DCE3D2 | Kit do Canva | 0,906 | 0,024 | 125,2° | Superfície fria da família |
| Azul | #A2B9C2 | Kit do Canva e Instagram (a caixa translúcida sobre a foto) | 0,771 | 0,028 | 223,3° | Luz fria; detalhe |

Todas as medidas acima são [F, medido com `culori`].

**A estrutura** [F, medido; I, a leitura]:
- **A família principal** vai de 89° a 138°: o creme, a areia, a sálvia clara, o oliva, o lima e a sálvia.
  - O oliva e o lima formam uma monocromática (Δh 2,7°).
  - O creme e a areia são quase o mesmo matiz (Δh 3,9°), a ΔL 0,043: superfícies vizinhas, não cenas contrastantes.
- **O azul fica fora:** a 97,6° do oliva, a 94,9° do lima e a 130,4° do creme.
  - Não é a complementar: a do oliva fica perto de 306°.
  - Pela temperatura do Material, a complementar do oliva é #2B1A2A (h 329°), um vinho escuro [F, medido].
  - **O vinho dos destaques do Instagram dela (#6C3755, h 346°) era a complementar natural da paleta.** Ele saiu por
    decisão do condutor (`registros/analise-de-marca.md`), e o estudo não o recoloca.
- **O valor:**
  - três claros: o creme (0,98), a areia (0,94) e a sálvia clara (0,91);
  - um médio-claro, o azul (0,77);
  - um médio, a sálvia (0,52);
  - dois escuros: o oliva de campo (0,29) e o oliva (0,24);
  - um claro vivo, o lima (0,87, croma 0,117).
- **Os pares que passam para texto:** o oliva sobre todos os claros (de 8,02:1 sobre o azul a 15,46:1 sobre o creme); o
  creme e o lima sobre os escuros; o creme sobre a sálvia (5,08:1). O lima e o azul nunca servem de texto sobre o claro
  (1,37:1 e 1,93:1) [F, medido].

### 3.2 · Por que o azul pareceu "do nada"

Medido hoje no site servido, a 1440 px (seção 6.3) [F]: o azul ocupa 19,2% da página, como segundo fundo, logo depois da
capa escura, num **corte seco** com ΔL de 0,49 e **Δh de 91°**. A conferência o acusa como "salto duplo".

As cinco razões, pela teoria [I]:
1. **Fora da família, e sem ponte:** é a única cor a mais de 50° das outras, e não há cor intermediária, foto ou peça na
   divisa.
2. **O valor no lugar errado:** um médio-claro (0,77) logo depois de um escuro (0,29) é um salto grande de valor somado a
   um salto grande de matiz.
3. **A área de dominante:** em 19%, o contraste de extensão o promove de detalhe a terceira cor dominante (seção 1.5).
4. **Sem eco:** ele aparece uma vez. A cor que aparece uma vez, em área grande, lê-se como estranha; a que volta em dois
   ou três pontos lê-se como sistema.
5. **O contraste simultâneo:** cercado de verde-amarelo quente, ele parece mais azul e mais frio do que é (seção 1.3).

### 3.3 · O que as fotos dela dizem

As cores dominantes, por quantização (Celebi, do Material), nas cópias servidas pelo site [F, medido; as fotos são as
versões reduzidas que o diagnóstico já apontou]:

| Foto | Os cinzas claros, neutros ou frios (L de 0,72 a 0,86; croma até 0,022) | Os quentes (madeira e pele; h de 47° a 81°; croma de 0,047 a 0,073) | O escuro (o cabelo) | A cor da paleta mais perto do maior cinza frio |
|---|---|---|---|---|
| Capa (`capa-19-sangria-960`) | 46% (#CBD2D8 e #B7BABB) | 31% | 10,5% | O azul, a ΔE 0,029 |
| Faixa do prato (`prato-10-faixa-960`) | 47% (#CDD2D9 e #BBBABA) | 31% | 10,3% | O azul, a ΔE 0,035 |
| Onde (`onde-14-800`) | 31% (#A5A5A8, #CECED2) | 22% | 12,9% | O azul, a ΔE 0,055 |
| A consulta (`consulta-18-800`) | 17% (#C1CDDA) | 42% | 5,1% | O azul, a ΔE 0,073 |

**O que isso quer dizer** [I]:
- A luz das fotos dela é fria e clara: as paredes e as janelas, sob luz do dia.
- **O azul do kit é a cor da paleta que conversa com essa luz.** Ele é a dobradiça entre a marca (verdes e cremes quentes)
  e as fotos (luz fria, madeira e pele).
- Os quentes das fotos (laranja-castanho, h de 47° a 81°) não têm par na paleta: nenhuma cor dela fica a menos de ΔE
  0,076 deles [F, medido].
- **A consequência:** o azul tem lugar quando está **junto da foto**, como a luz dela. Fora dela, no meio das cenas
  verdes, ele perde a razão de estar ali.
- Isso é exatamente o que ela faz no Instagram: a caixa azul translúcida **sobre** a foto (`registros/analise-de-marca.md`).

### 3.4 · A paleta adaptada, por papel e área

O orçamento abaixo é por página, na área de fundo da página inteira, fora as fotos. É a minha proposta para a decisão do
condutor [I]; os contrastes são [F, medidos].

| Papel | Cor | Área prevista | Pares e contraste (WCAG · APCA) |
|---|---|---|---|
| **Fundo** (o papel) | Creme #FBF8EE | 55% a 65% | Oliva sobre ele: 15,46:1 · Lc 99,1 |
| **Superfície** (uma por página) | Areia #F6E9C8 **ou** sálvia clara #DCE3D2 | 10% a 15% | Oliva: 13,62:1 · Lc 90,8 (areia); 12,49:1 · Lc 85,3 (sálvia clara). Texto secundário (#656754) sobre a areia: 4,81:1 · Lc 66,4 |
| **Campo escuro** | Oliva de campo #26301A | 20% a 30%, em no máximo dois lugares: a capa (quando não é a foto) e o clímax junto do rodapé | Creme: 13,00:1 · Lc −98,8; lima: 9,48:1 · Lc −77,2 |
| **Tinta** | Oliva #1A220C | O texto | Acima |
| **Ação sobre o claro** | Sálvia #58714F, com o texto em creme | Até 3% | Creme sobre ela: 5,08:1 · Lc −77,5; ela como vínculo sobre o creme: 5,08:1 · Lc 72,7 |
| **Ação sobre o escuro** | Lima #BCE28E, com o texto em oliva | Até 3% | Oliva sobre o lima: 11,27:1 · Lc 79,3 |
| **Acento** (a luz da marca: a folha do ramo, um número, o foco no escuro) | Lima | Até 3%, só sobre o escuro ou como preenchimento | Sobre o creme, 1,37:1: nunca texto nem contorno no claro |
| **Luz fria** | Azul #A2B9C2 (a caixa sobre a foto, como no Instagram) e o eco em dois ou três detalhes | Até 5% | Oliva sobre ele: 8,02:1 · Lc 61,3 (bom para título e rótulo; abaixo de Lc 75 para colunas de corpo) |
| **Borda de controle** | Degrau 6 dos neutros (#8E8E7C) | — | 3,13:1 sobre o creme (WCAG 1.4.11; NBR 5.11.4) |
| **Texto secundário** | Degrau 8 dos neutros (#656754) | — | 5,46:1 · Lc 74,8 sobre o creme |

**A conferência deste orçamento:** de três a quatro fundos distintos por página, contando a foto como peça; no máximo dois
cortes secos (seção 6).

### 3.5 · Os neutros tingidos

A interpolação em OKLCH entre o creme e o oliva do logotipo dá uma rampa de neutros com o matiz da marca. O matiz gira
sozinho de 93° (o creme) a 126° (o oliva), e o croma sobe de 0,014 a 0,040 [F, medido]:

| Degrau | Hex | L | C | h | Sobre o creme | Uso |
|---|---|---|---|---|---|---|
| 1 | #FBF8EE | 0,979 | 0,014 | 93° | 1,00 | Fundo |
| 2 | #E5E2D6 | 0,911 | 0,016 | 96° | 1,22 | Superfície sutil, divisória |
| 3 | #CECCBF | 0,844 | 0,018 | 99° | 1,51 | Borda decorativa |
| 4 | #B9B7A8 | 0,777 | 0,021 | 102° | 1,90 | — |
| 5 | #A3A292 | 0,709 | 0,023 | 105° | 2,42 | Desabilitado (fora da exigência, legível) |
| 6 | #8E8E7C | 0,642 | 0,026 | 108° | 3,13 | Contorno de campo, ícone de interface (≥ 3:1) |
| 7 | #797A68 | 0,574 | 0,028 | 111° | 4,10 | Texto grande secundário (≥ 3:1) |
| 8 | #656754 | 0,507 | 0,030 | 114° | 5,46 | Texto secundário (≥ 4,5:1) |
| 9 | #515540 | 0,440 | 0,033 | 117° | 7,26 | Texto de apoio |
| 10 | #3E432E | 0,372 | 0,035 | 120° | 9,63 | — |
| 11 | #2B321D | 0,305 | 0,038 | 123° | 12,49 | Campo escuro alternativo |
| 12 | #1A220C | 0,238 | 0,040 | 126° | 15,46 | Tinta |

**O Leonardo confirma a rampa.** Gerado por contraste-alvo sobre o creme, em OKLCH, com as razões 1,08; 1,2; 1,45; 3; 4,5;
7 e 12, ele dá #F1EEE3, #E6E3D7, #D2D0C2, #919180, #727461, #545743 e #2E351F [F, medido]: os mesmos matizes, a menos de
um degrau.

**Por que isso importa** [I]: os cinzas do site (as bordas, o texto secundário, o desabilitado) saem da marca, e não do
`slate` nem do cinza puro. É a "ponte" mais barata entre o creme e o oliva. O kit já pede o texto secundário tingido
(`esteira/06`, linha 132); a rampa dá o como.

### 3.6 · O mapa de valor do Início (a proposta)

A proposta abaixo vai para a direção de arte, que decide a composição. O que ela fixa é a **estrutura** [I]:

| Cena | Fundo | L | A emenda com a seguinte | A cor |
|---|---|---|---|---|
| 1 · Capa | A foto de sangria, que é clara e fria (L de 0,79 a 0,86 no fundo da foto, seção 3.3), com o título sobre ela e uma máscara só onde o contraste pede | ~0,8 | **Pela foto:** a parte clara da foto encontra o creme (ΔL de cerca de 0,12), sem a queda para o oliva | — |
| 2 · Abordagem | Creme | 0,98 | **Pela peça:** a caixa azul translúcida, sobre a parede da foto, atravessa a divisa (o primeiro eco do azul) | Azul (a caixa) |
| 3 · A consulta | Areia | 0,94 | Troca de superfície: ΔL de 0,04, sem salto | — |
| 4 · O horário e o lugar | Creme | 0,98 | **O degradê com parada de croma** (campo, sálvia e creme, seção 1.8), ou uma foto que atravessa | O segundo eco do azul: a etiqueta de "aberto agora", sobre o claro, com o texto em oliva |
| 5 · A agenda e o rodapé, num só bloco escuro | Oliva de campo | 0,29 | Fim da página | Lima na ação e na folha do ramo |

**O resultado esperado** [I]:
- dois cortes secos no máximo, contra os seis medidos hoje;
- três fundos (creme, areia e oliva), contra seis;
- o azul em cerca de 3% a 5% da área, sempre junto da foto ou em detalhe;
- o escuro no começo (a própria foto, com o cabelo e a sombra) e no fim.

### 3.7 · A resposta: o azul entra, e em que proporção

**Entra, com harmonia, por cinco caminhos** (a minha recomendação; a decisão é do condutor) [I]:
1. **Como luz fria junto às fotos,** que é onde ele está na marca dela (a caixa sobre a foto) e nas próprias fotos (a luz
   das janelas, seção 3.3).
2. **Em até 5% da área** de cada página, com eco em dois ou três lugares: a caixa sobre a foto, uma etiqueta ou um estado,
   um detalhe da ilustração do ramo.
3. **Quando vira superfície** (o fundo de uma nota ou de um painel), em duas versões:
   - o **azul harmonizado** #A0BABD: 15° em direção à família (de 223° para 205°), com o mesmo L e o mesmo C, pelo
     `Blend.harmonize` do Material. Ele é o quinto passo da sequência análoga da sálvia, pela temperatura do Material
     (#58714F → #4B725E → #447176, h 205°) [F, medido];
   - ou a **névoa azul** #E4F1F4 (L 0,95, C 0,014): perto do valor do creme (ΔL 0,03), que troca a temperatura sem
     trocar o valor. Oliva sobre ela: 14,23:1 · Lc 93,6 [F, medido].
4. **Quando precisa de ponte com a sálvia,** o intermediário é o eucalipto #4B725E (h 161°), da mesma sequência análoga
   [F, medido], usado como parada de um degradê ou em detalhe. Não vira fundo de cena.
5. **Nunca sobre o rosto:** a caixa translúcida passa sobre a parede, o prato ou a mesa (seção 1.3).

**Não entra como campo de cena** entre cenas escuras ou verdes, porque junta as cinco razões da seção 3.2 [I].

**A alternativa mais conservadora:** a paleta só do logotipo (oliva, lima e creme), mais a areia e a sálvia como
superfície e ação, e o azul só na caixa sobre a foto, em 1% a 2%. O diagnóstico de 08.11 pende para ela (seção 8, item 6
de lá). O método da seção 2 serve às duas.

**Os tokens** (proposta para `app/identidade.css`; o contraste está anotado como o kit pede) [I]:

```css
:root {
  --luz-fria: oklch(0.771 0.028 223.3);        /* o azul do kit, #A2B9C2: só junto da foto e em detalhe; oliva sobre ele 8,02:1 */
  --luz-fria-superficie: oklch(0.770 0.029 205.1); /* harmonizado 15° em direção à família (#A0BABD); oliva 8,02:1 */
  --nevoa: oklch(0.949 0.014 213);             /* a névoa azul (#E4F1F4): a temperatura sem o salto de valor; oliva 14,23:1 */
  --ponte: oklch(0.517 0.055 161);             /* o eucalipto (#4B725E): parada de degradê entre a sálvia e o azul */
}
```

---

## 4. Como os sites premiados usam a cor

### 4.1 · As cores registradas no Awwwards

Cada página de prêmio do Awwwards mostra uma ou duas cores, sob "Colors" [F, nas páginas abaixo, lidas hoje]. Não
verifiquei como elas são escolhidas, se pelo autor ao inscrever o site ou pelo Awwwards. O Awwwards também filtra os sites
por cor: há amostras que levam a endereços como `/websites/%23CDDE7E/` [F,
https://www.awwwards.com/websites/%23C5E5A3/, que caiu na amostra mais próxima, #CDDE7E].

**Os dez Sites do Dia mais recentes que abri** (de 11.09 a 08.11.2026), mais cinco de saúde. A leitura em OKLCH é
minha [F, medido]:

| Site | Prêmio e data | Notas (design · usabilidade · criatividade · conteúdo) | Cores registradas | A leitura | Contraste do par |
|---|---|---|---|---|---|
| Extrafazant | Site do Dia, 08.11.2026 | 7,23 · 7,23 · 7,28 · 7,22 | #f4f4f4, #101010 | Neutro claro e neutro escuro | 17,30:1 |
| ViV | Site do Dia, 06.11.2026 | 7,47 · 7,05 · 7,14 · 7,55 | #000000, #ffffff | Preto e branco | 21:1 |
| Agrumea Farm | Site do Dia, 05.11.2026 | 7,40 · 7,29 · 7,23 · 7,40 | #762530, #E94E1B | Dois cromáticos análogos e quentes (vinho, h 16°; laranja, h 37°) | 2,68:1 |
| Grail | Site do Dia, 04.11.2026 | 7,40 · 6,98 · 7,65 · 7,71 | #182124, #f2f0f0 | Neutro escuro frio e neutro claro | 14,43:1 |
| A24 (Ravi Klaassens) | Site do Dia, 26.10.2026 | 7,65 · 7,31 · 8,01 · 7,95 | #000, #F2F2F2 | Neutros | 18,76:1 |
| Cartier, Le Chœur des Pierres | Site do Dia, 20.10.2026 | 7,33 · 7,51 · 7,71 · 7,79 | #fafafa, #000000 | Neutros | 20,12:1 |
| Belgrade Arbor | Site do Dia, 17.10.2026 | 7,38 · 6,84 · 7,38 · 7,41 | #F4F0DB, #2E3A26 | **Creme e verde-oliva escuro** (h 98° e 133°) | 10,48:1 |
| Odyssée (clínica de medicina estética) | Site do Dia, 08.10.2026 | 7,56 · 7,21 · 7,17 · 7,63 | #1E305E, #F6F4F2 | Azul-marinho e quase branco | 11,67:1 |
| Tengile Malamala Collection | Site do Dia, 03.10.2026 | 7,30 · 7,26 · 6,91 · 7,43 | #FBF8F6, #5C6E21 | **Quase branco e oliva** (h 122°) | 5,36:1 |
| White Desert | Site do Dia, 11.09.2026 | 7,28 · 7,27 · 7,21 · 7,74 | #1F2A44, #E9E7E1 | Azul-marinho e cinza quente | 11,53:1 |
| HEVA Health (bem-estar, emagrecimento e hormônios) | Site do Dia, 26.07.2024 | 7,18 · 7,04 · 7,04 · 7,25 | #fdfdf1, #39442b | **Creme e oliva** (h 107° e 128°) | 10,07:1 |
| Vibrant Wellness (diagnóstico de saúde) | Site do Dia, 20.02.2026 | 7,12 · 7,36 · 7,60 · 7,35 | #8EBEF9, #0774C4 | Dois azuis: monocromática | 2,53:1 |
| Institute of Health (ensino de medicina funcional e nutrição) | Menção Honrosa, 05.02.2026 | Só votos da comunidade | #F8F4ED, #242424 | Creme e quase preto | 14,16:1 |
| Roveia Health (agência de saúde) | Menção Honrosa, 11.10.2026 | Só votos da comunidade | #FFFFFF, #218AFF | Branco e um azul vivo | 3,42:1 |
| Pomegranate Health (saúde por assinatura) | Menção Honrosa, 26.07.2025 | Só votos da comunidade | #FFF9EE, #3A001D | Creme e vinho escuro | 16,73:1 |

As páginas lidas estão no anexo. A Renate Rechner, citada no diagnóstico, é Site do Dia de 13.05.2016 (notas 7,81 · 6,95
· 8,07 · 7,02; cores #49c5b6, #D14836 e #9C9C9C) [F]: não é exemplo atual. A Maxima Therapy não tem página no Awwwards
que eu tenha achado hoje.

**O que os números dizem** [I, a partir da contagem F]:
1. **O par registrado é, quase sempre, uma estrutura de valor.** 12 de 15 são um claro e um escuro (de 5,36:1 a 21:1).
   Um é um neutro com um acento vivo (a Roveia Health, branco e azul, 3,42:1). Só dois são dois cromáticos, e os dois são
   de uma família só: a Agrumea Farm é análoga (vinho e laranja), e a Vibrant Wellness, monocromática (dois azuis).
   **Nenhum registra uma complementar.**
2. **Nos dez Sites do Dia recentes,** cinco são neutro e neutro; quatro, neutro e um escuro cromático (o oliva, o
   azul-marinho); um, dois cromáticos análogos. O diagnóstico de 08.11 contou o mesmo num ano inteiro: 54% neutro e
   neutro; 37% neutro e acento.
3. **O creme e o oliva estão premiados agora:** o HEVA Health, a Belgrade Arbor e o Tengile Malamala usam a família do
   logotipo da Andreia.
   - Isso prova que o par dela está no registro dos premiados.
   - Isso também avisa que o par está em convergência: a unicidade do site dela não vem da cor. Vem da foto, da
     tipografia e do ramo.
4. **A cor dominante da página não é a terceira cor.** Nenhum dos quinze registra três cores (só a Renate Rechner, de
   2016). A terceira cor,
   quando existe, é detalhe [I: não medi a área no site ao vivo, só li o registro].

**O que não verifiquei:** a área de cada cor nos sites ao vivo. A leitura do CSS publicado de nove premiados está no estudo
de 09.10.2026 do kit (`esteira/19`, seção 4.1), que não refiz.

### 4.2 · O Godly, o SiteInspire e as outras galerias

- **Godly:** `https://godly.website` responde hoje com um redirecionamento permanente (301) para
  `http://recent.design/?ref=godly` [F]. A página "Recent" se descreve como "The best design inspiration on the
  Internet". Não mostra filtro de cor, dado de paleta por site, nem categoria de saúde [F]. Não achei como as duas se
  relacionam.
- **SiteInspire:** a página respondeu com uma verificação contra robôs e não abriu na leitura automática; **não verificado
  hoje**. Fontes secundárias dizem que ele filtra por estilo, tipo, assunto e plataforma
  (https://toolradar.com/tools/siteinspire) [F de que a fonte secundária diz isso; o filtro em si, não verificado].
- **Land-book, Lapa Ninja e Lookup.design:** não verifiquei o filtro de cor deles hoje.
- **A consequência para o kit** [I]: das galerias, só o Awwwards entrega a cor registrada e o filtro por cor de modo
  verificável. As outras servem à composição e ao acabamento, e a cor delas se lê na captura, pelo método da seção 2.

---

## 5. O repertório de paletas

| Ferramenta | O que faz | Público, sem conta | O que pede conta ou plano | Etapa da esteira | A limitação |
|---|---|---|---|---|---|
| **Coolors** (https://coolors.co) | Gera paletas com a barra de espaço; explora mais de 10 milhões de paletas por cor, estilo e tema; tem o seletor de foto, o verificador de contraste e a visualização sobre telas [F] | O gerador, a exploração e o verificador de contraste, segundo a página [F; a página não diz claramente o que funciona sem conta] | A conta gratuita guarda até 10 paletas; o Pro tira os anúncios e dá a IA, paletas de até 10 cores, o contraste da paleta e as variações. O preço visto foi de US$ 3 por mês, numa janela [F] | A exploração, nos painéis de estilo; o contraste rápido | As paletas em alta são as que todos veem: a convergência. O contraste da paleta inteira é do Pro |
| **Color Hunt** (https://colorhunt.co) | Paletas "hand-picked", em listas de novas, populares (no mês, no ano, de sempre), aleatórias e por etiqueta (pastel, vintage, neon…) [F] | A navegação; a página não fala de conta [F] | Não verificado | A exploração de relações de cor | A curadoria por popularidade é a "moda"; a página não diz quantas cores tem cada paleta |
| **Khroma** (https://www.khroma.co) | Um algoritmo de rede neural, treinado no navegador com as cores que o usuário escolhe, que gera as combinações de que ele tende a gostar; mostra em tipografia, degradê, paleta ou imagem; dá o hexadecimal, o RGB, o CSS e a nota WCAG de cada par [F] | A página não diz se pede conta nem o preço [F] | Não verificado | A exploração pessoal do diretor de arte | Aprende o gosto de quem usa: reforça o próprio viés |
| **Colormind** (http://colormind.io) | Paletas de cinco cores por uma GAN (o pix2pix modificado), treinada em paletas do Adobe Color e do Dribbble; completa as cores que faltam [F] | O site; a API "is free for personal and non-commercial use" [F] | O uso comercial da API pede contato com o autor [F] | A exploração | Os modelos são treinados no que já é popular. O próprio autor diz que a maioria das fotos "don't actually make for good color palettes" [F] |
| **BrandColors** (https://brandcolors.net) | As cores oficiais de mais de 600 marcas (1.600 cores), em ASE, CSS, SCSS, LESS e Stylus [F] | Tudo; a página não fala de conta [F] | — | A conferência: a paleta do cliente não imita uma marca famosa | Não diz como as cores são verificadas [F]; é das grandes marcas, não do nicho local |
| **ColorSpace** (https://mycolor.space) | Paletas geradas a partir de uma cor; o degradê de duas e de três cores [F] | O uso; a página não fala de conta [F] | — | A exploração a partir da cor do logotipo | Não explica como as paletas são construídas [F]; trabalha em sRGB [I] |
| **Adobe Color** (https://color.adobe.com) | A roda com as harmonias (complementar, complementar dividida, análoga, tríade, monocromática…), a extração de paleta e de degradê de imagem, o verificador de contraste, a simulação de daltonismo [F]; a roda "does not use generative AI" [F] | A página mostra as ferramentas de criação; o que pede conta não foi verificado hoje (a ajuda da Adobe recusou a leitura) | A gravação nas Bibliotecas da Creative Cloud pede a conta Adobe [I, não verificado hoje] | Os painéis de estilo (a harmonia); a acessibilidade (o daltonismo) | A roda de pintor não é perceptual (seção 1.4) |
| **Leonardo** (https://leonardocolor.io; https://github.com/adobe/leonardo) | Projeto de código aberto da Adobe: escalas e temas por contraste-alvo, escalas perceptuais para dados; exporta SVG, propriedades CSS e tokens no formato do W3C [F]. O pacote `@adobe/leonardo-contrast-colors` 1.1.0 (Apache-2.0) interpola em OKLCH, OKLab, CAM02, LCH e outros, e calcula pelo WCAG 2 ou pelo APCA [F] | Tudo: é código aberto, roda local | — | **A adaptação:** as rampas e os neutros com o contraste garantido (seções 2 e 3.5) | Gera a escala, e não a harmonia: a escolha das cores-chave continua do diretor de arte |
| **Huemint** (https://huemint.com) | Paletas por aprendizado de máquina (transformador, difusão ou aleatório) para um leiaute: marca, site, degradê, ilustração. O contraste entre os pares é um grafo de ΔE; trava as cores escolhidas; aceita imagem de áreas lisas [F] | O uso; a API pública "for non-commercial applications" [F]; a página não fala de conta | O uso comercial da API não está autorizado na página [F] | Os painéis de estilo: testar uma paleta num leiaute de site | Sem garantia de funcionamento [F]; o ΔE não é o contraste do WCAG [I] |
| **Huetone** (https://huetone.ardov.me) | Editor de paletas em LCH com o APCA. O kit já o cataloga (MIT, parado desde 2023) | — | — | A adaptação | Não verificado hoje |
| **oklch.com** | O seletor de OKLCH da Evil Martians, com as gamas sRGB, P3 e Rec2020 e o substituto mais próximo [F] | Tudo | — | A adaptação: o token | Só uma cor por vez |

**A privacidade, no uso destas ferramentas** [I]:
- a cor de uma marca não é dado pessoal;
- mesmo assim, a regra do kit é não colar o material do cliente (a foto, o logotipo, a paleta inteira) em serviço
  on-line com conta;
- a adaptação da paleta do cliente se faz com as bibliotecas locais (Leonardo, Material, `culori`), e as ferramentas
  on-line servem à exploração com cores genéricas.

**Como evitar a paleta "da moda", que vira marca de IA** [F nas citações; I no método]:
1. **A fonte diz que o problema é a omissão, e não a cor.** A habilidade `frontend-design` da Anthropic lista os
   agrupamentos do design gerado (o creme com serifa e terracota; o quase-preto com um acento ácido, verde-limão ou
   vermelhão; o kit de cartões com "gradient washes as decoration") e diz:
   > "All traits are legitimate for some briefs, but they are defaults rather than choices [...] Where the brief pins down
   > a visual direction, follow it exactly"
   (https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md, lida hoje) [F].
   - **A consequência:** o logotipo da Andreia, um quase-preto oliva com um lima, parece o agrupamento 2. Mas é dela, e
     o briefing o fixa. **A cor do logotipo do cliente nunca é marca de IA** [I].
2. **Nunca começar das listas "em alta" ou "populares"** (o Coolors, o Color Hunt): elas são a convergência, por
   definição [I].
3. **Começar do material e da foto do cliente** (seção 2, passos 1 e 3.3), e usar a ferramenta só para testar uma
   relação [I].
4. **O teste do pedido parecido, para a cor:** pedir a outro modelo "uma paleta para uma nutricionista" e medir a
   distância (ΔE em OKLab) entre o resultado e a paleta do site. Se a paleta do site cai perto da resposta média, ela é a
   escolha por omissão (`esteira/11`, passo 3) [I].
5. **Conferir o que está convergindo agora:** na amostra da seção 4, o creme com o oliva aparece em três de quinze
   premiados [F]. Quando a paleta do cliente cai numa família em convergência, a unicidade vem da foto, da tipografia e da
   peça [I].
6. **A unicidade entre os clientes do Atlas** continua a do kit (`qualidade/11`, seção 9) [F do kit].

---

## 6. A conferência medível

### 6.1 · O que mede

| Medida | Como | Classe |
|---|---|---|
| **Os fundos de cena distintos por página** | O fundo de cada cena sai dos pixels da captura: a cor mais frequente dentro da caixa, em baldes de OKLab, para valer o pseudo-elemento, o grão e o degradê. Dois fundos a ΔE OKLab abaixo de 0,03 são o mesmo | Aviso acima do orçamento declarado no `identidade.md` |
| **A área de cada fundo** | A captura inteira, amostrada a cada 6 × 12 px, com cada pixel atribuído ao fundo mais próximo (ΔE abaixo de 0,035); o resto é foto, texto e peça | Aviso fora da faixa declarada por papel |
| **O salto entre cenas vizinhas** | ΔL, ΔC e Δh, com o Δh só quando as duas têm croma de 0,02 ou mais (abaixo disso, o matiz é instável, seção 1.2) | Medida |
| **O tipo de emenda** | Pela linha média de cada linha de pixels em volta da divisa: **corte seco** quando um só salto entre linhas vizinhas (2 px) leva 60% ou mais da diferença de L de 40 px acima a 40 px abaixo; **foto ou peça sobre a divisa** quando a linha tem desvio de L acima de 0,06 (o grão fica abaixo); senão, **degradê** de N px; **névoa** quando 40% ou mais da passagem, e pelo menos 60 px, têm L de 0,45 a 0,80 e croma abaixo de 0,035 | Aviso acima do orçamento de cortes; aviso na névoa |
| **O salto duplo** | Corte seco com ΔL de 0,35 ou mais **e** Δh de 45° ou mais | Aviso |

O contraste, que é lei, continua na régua (bloco 4), como falha. Esta conferência só avisa, até ser calibrada pela regra
do kit (`qualidade/02-regua.md`, seção 10: nasce como aviso, roda dez vezes e só vira falha sem alarme falso) [F do kit].

### 6.2 · O código (testado hoje)

Para entrar em `base/ferramentas/conferir-cor.mjs`, ao lado de `medir-cor.mjs`. Usa o Playwright com o Chrome e o
leitor de PNG da régua, os dois já no kit. Nenhuma dependência nova.

```js
// ferramentas/conferir-cor.mjs — a estrutura de cor de cada página, medida no que o navegador desenha (estudo de
// 08.11.2026, producao/estudos/2026-11-08-cor-e-harmonia.md, seção 6). Uso, com o site servido:
//   node ferramentas/conferir-cor.mjs http://localhost:3000/ [/sobre ...] [--larguras=1440,390] [--fundos=3] [--cortes=2]
// Mede: os fundos de cena distintos, a área de cada um (pixels da captura), os saltos de L, C e h entre cenas vizinhas
// e o tipo de emenda (corte seco, degradê, névoa, foto sobre a divisa). Só avisa: o contraste, que é lei, continua na
// régua (bloco 4). Os números de orçamento vêm do mapa de valor do identidade.md.
import { chromium } from "playwright";
import { lerPng } from "./regua/png.mjs";

const args = process.argv.slice(2);
const base = args.find((a) => /^https?:/.test(a)) ?? "http://localhost:3100/";
const paginas = args.filter((a) => a.startsWith("/")); if (!paginas.length) paginas.push("/");
const larguras = (args.find((a) => a.startsWith("--larguras="))?.split("=")[1] ?? "1440,390").split(",").map(Number);
// O orçamento declarado no identidade.md (a estrutura de valor): quantos fundos e quantos cortes secos a página prevê.
const orcamento = (nome, padrao) => Number(args.find((a) => a.startsWith(`--${nome}=`))?.split("=")[1] ?? padrao);
const MAX_FUNDOS = orcamento("fundos", 3), MAX_CORTES = orcamento("cortes", 2);

// sRGB 8 bits → OKLab → OKLCH (Ottosson)
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
function oklch([r, g, b]) {
  const [R, G, B] = [lin(r), lin(g), lin(b)];
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const Bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { L, a: A, b: Bb, C: Math.hypot(A, Bb), h: ((Math.atan2(Bb, A) * 180) / Math.PI + 360) % 360 };
}
const dE = (x, y) => Math.hypot(x.L - y.L, x.a - y.a, x.b - y.b);
const dh = (x, y) => { const d = Math.abs(x.h - y.h) % 360; return d > 180 ? 360 - d : d; };
const CROMA_MATIZ = 0.02; // abaixo disso o matiz não conta (cor quase neutra: o matiz é instável)
const f = (x, d = 2) => x.toFixed(d).replace(".", ",");

const navegador = await chromium.launch({ channel: "chrome" });
try {
  for (const largura of larguras) {
    const ctx = await navegador.newContext({ viewport: { width: largura, height: 900 }, reducedMotion: "reduce", deviceScaleFactor: 1 });
    const pagina = await ctx.newPage();
    for (const caminho of paginas) {
      await pagina.goto(new URL(caminho, base).href, { waitUntil: "networkidle" });
      // desce a página para carregar o que é preguiçoso, e volta
      await pagina.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
      // 1. As cenas: [data-cena], senão os filhos de <main> e o <footer>, com 120 px de altura ou mais.
      const cenas = await pagina.evaluate(() => {
        let lista = [...document.querySelectorAll("[data-cena]")];
        if (!lista.length) lista = [...(document.querySelector("main")?.children ?? []), ...document.querySelectorAll("body > footer, main + footer, footer")];
        lista = [...new Set(lista)].filter((e) => e.getBoundingClientRect().height >= 120);
        return lista.map((e) => {
          const r = e.getBoundingClientRect();
          return { tom: e.getAttribute("data-cena") ?? e.closest("[data-tom]")?.getAttribute("data-tom") ?? e.tagName.toLowerCase(), topo: r.top + scrollY, altura: r.height };
        });
      });
      // 2. A captura inteira: a área de cada cor e a costura entre cenas, lidas nos pixels.
      const png = lerPng(await pagina.screenshot({ fullPage: true }));
      const px = (x, y) => { const i = (y * png.largura + x) * png.canais; return [png.px[i], png.px[i + 1], png.px[i + 2]]; };
      // O fundo de cada cena sai dos pixels: a cor mais frequente dentro da caixa (a moda, em baldes de OKLab).
      // Assim valem o pseudo-elemento, o grão e o degradê; a cobertura diz quanto da cena a moda ocupa.
      for (const c of cenas) {
        const baldes = new Map(); let n = 0;
        for (let y = Math.max(0, Math.round(c.topo)); y < Math.min(png.altura, c.topo + c.altura); y += 6) for (let x = 0; x < png.largura; x += 12) {
          const o = oklch(px(x, y)); const k = `${Math.round(o.L / 0.04)}|${Math.round(o.a / 0.02)}|${Math.round(o.b / 0.02)}`;
          const v = baldes.get(k) ?? { n: 0, L: 0, a: 0, b: 0 }; v.n++; v.L += o.L; v.a += o.a; v.b += o.b; baldes.set(k, v); n++;
        }
        const moda = [...baldes.values()].sort((p, q) => q.n - p.n)[0];
        const L = moda.L / moda.n, a = moda.a / moda.n, b = moda.b / moda.n;
        c.ok = { L, a, b, C: Math.hypot(a, b), h: ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360 }; c.cobertura = moda.n / n;
      }
      const fundos = []; // agrupa os fundos de cena distintos (ΔE OKLab < 0,03 é o mesmo fundo)
      for (const c of cenas) { let k = fundos.findIndex((x) => dE(x.ok, c.ok) < 0.03); if (k < 0) { fundos.push({ ok: c.ok, area: 0 }); k = fundos.length - 1; } c.grupo = k; }
      let amostras = 0, outras = 0;
      for (let y = 0; y < png.altura; y += 6) for (let x = 0; x < png.largura; x += 12) {
        amostras++; const o = oklch(px(x, y)); let melhor = -1, d = 0.035;
        fundos.forEach((F, k) => { const e = dE(F.ok, o); if (e < d) { d = e; melhor = k; } });
        if (melhor >= 0) fundos[melhor].area++; else outras++;
      }
      console.log(`\n${caminho} a ${largura} px · ${cenas.length} cenas · ${fundos.length} fundos de cena distintos`);
      fundos.forEach((F, k) => console.log(`  fundo ${k + 1}: L ${f(F.ok.L)} C ${f(F.ok.C, 3)} h ${F.ok.C < CROMA_MATIZ ? "—" : f(F.ok.h, 0)} · área ${f((100 * F.area) / amostras, 1)}%`));
      console.log(`  fora dos fundos (foto, texto, peças): ${f((100 * outras) / amostras, 1)}%`);
      let cortes = 0, duplos = 0, nevoas = 0;
      for (let i = 1; i < cenas.length; i++) {
        const A = cenas[i - 1], B = cenas[i]; const y0 = B.topo;
        const dL = Math.abs(A.ok.L - B.ok.L), dC = Math.abs(A.ok.C - B.ok.C);
        const matiz = A.ok.C >= CROMA_MATIZ && B.ok.C >= CROMA_MATIZ ? dh(A.ok, B.ok) : null;
        // A costura, lida em linhas: a cor média e o desvio de L de cada linha em volta da divisa.
        const linhaEm = (y) => { let n = 0, sL = 0, sL2 = 0, sa = 0, sb = 0; const yy = Math.min(png.altura - 1, Math.max(0, Math.round(y)));
          for (let x = 0; x < png.largura; x += 6) { const o = oklch(px(x, yy)); n++; sL += o.L; sL2 += o.L * o.L; sa += o.a; sb += o.b; }
          const m = { L: sL / n, a: sa / n, b: sb / n }; m.dp = Math.sqrt(Math.max(0, sL2 / n - m.L * m.L)); m.C = Math.hypot(m.a, m.b); return m; };
        const LISO = 0.06; // o grão deixa desvio de L até ~0,06 numa linha lisa
        const cima = linhaEm(y0 - 6), baixo = linhaEm(y0 + 6);
        // Corte seco é descontinuidade: um só salto entre linhas vizinhas (2 px) leva 60% ou mais da diferença de L
        // medida entre 40 px acima e 40 px abaixo da divisa. Senão, a passagem é a faixa que vai de 10% a 90% dela.
        const perfil = []; for (let y = y0 - 40; y <= y0 + 40; y += 2) perfil.push(linhaEm(y));
        const total = Math.abs(perfil.at(-1).L - perfil[0].L) || 1e-6;
        let maior = 0; for (let j = 1; j < perfil.length; j++) maior = Math.max(maior, Math.abs(perfil[j].L - perfil[j - 1].L));
        let passagem = 0, cinza = 0;
        if (maior < 0.6 * total) { // mede a faixa de transição, até 320 px para cada lado
          const L0 = linhaEm(y0 - 320).L, L1 = linhaEm(y0 + 320).L, a10 = L0 + 0.1 * (L1 - L0), a90 = L0 + 0.9 * (L1 - L0);
          for (let y = y0 - 320; y <= y0 + 320; y += 2) { const m = linhaEm(y); const t = (m.L - a10) / (a90 - a10); if (t > 0 && t < 1 && m.dp < LISO) { passagem += 2; if (m.C < 0.035 && m.L > 0.45 && m.L < 0.8) cinza += 2; } }
        }
        const tipo = dE(A.ok, B.ok) < 0.03 ? "mesmo fundo"
          : cima.dp >= LISO || baixo.dp >= LISO ? "foto ou peça sobre a divisa"
          : maior >= 0.6 * total ? "corte seco"
          : cinza >= 0.4 * passagem && cinza >= 60 ? `névoa (${cinza} px cinzentos em ${passagem} px)`
          : `degradê de ${passagem} px`;
        if (tipo === "corte seco") cortes++; if (tipo.startsWith("névoa")) nevoas++;
        const duplo = dL >= 0.35 && matiz !== null && matiz >= 45 && tipo === "corte seco";
        if (duplo) duplos++;
        console.log(`  ${A.tom} (${f(100*A.cobertura,0)}%) → ${B.tom} (${f(100*B.cobertura,0)}%): ΔL ${f(dL)} · Δh ${matiz === null ? "—" : f(matiz, 0) + "°"} · ΔC ${f(dC, 3)} · ${tipo}${duplo ? " · AVISO: salto duplo (valor e matiz)" : ""}`);
      }
      console.log(`  resumo: ${cortes} corte(s) seco(s), ${nevoas} névoa(s), ${duplos} salto(s) duplo(s)`);
      if (fundos.length > MAX_FUNDOS) console.log(`  AVISO: ${fundos.length} fundos de cena; o orçamento declarado é ${MAX_FUNDOS}`);
      if (cortes > MAX_CORTES) console.log(`  AVISO: ${cortes} cortes secos; o orçamento declarado é ${MAX_CORTES}`);
    }
    await ctx.close();
  }
} finally { await navegador.close(); }
```

### 6.3 · O resultado no site da Andreia, hoje

Rodado contra o site servido na porta 3100, a 1440 px, com o movimento reduzido [F, medido]:

```
/ a 1440 px · 7 cenas · 6 fundos de cena distintos
  fundo 1: L 0,28 C 0,028 h 125 · área 11,0%
  fundo 2: L 0,77 C 0,029 h 216 · área 19,2%
  fundo 3: L 0,44 C 0,052 h 137 · área 9,4%
  fundo 4: L 0,97 C 0,010 h — · área 9,3%
  fundo 5: L 0,93 C 0,047 h 87 · área 9,4%
  fundo 6: L 0,21 C 0,031 h 126 · área 8,4%
  fora dos fundos (foto, texto, peças): 33,2%
  oliva (9%) → azul (68%): ΔL 0,49 · Δh 91° · ΔC 0,001 · corte seco · AVISO: salto duplo (valor e matiz)
  azul (68%) → campo (48%): ΔL 0,33 · Δh 79° · ΔC 0,023 · corte seco
  campo (48%) → section (66%): ΔL 0,54 · Δh — · ΔC 0,042 · corte seco
  section (66%) → oliva (20%): ΔL 0,69 · Δh — · ΔC 0,029 · corte seco
  oliva (20%) → areia (39%): ΔL 0,65 · Δh 39° · ΔC 0,008 · foto ou peça sobre a divisa
  areia (39%) → oliva (50%): ΔL 0,72 · Δh 38° · ΔC 0,016 · corte seco
  resumo: 5 corte(s) seco(s), 0 névoa(s), 1 salto(s) duplo(s)
  AVISO: 6 fundos de cena; o orçamento declarado é 3
  AVISO: 5 cortes secos; o orçamento declarado é 2
```

**O que a medida mostra:**
- A 390 px, a divisa da foto com a areia também é um corte seco: são seis cortes, o que o diagnóstico contou [F].
- O salto médio de L entre vizinhas é de 0,57 a 1440 px: (0,49 + 0,33 + 0,54 + 0,69 + 0,65 + 0,72) ÷ 6. É o número do
  diagnóstico [F].
- A área do azul medida aqui (19,2% a 1440 px; 18,2% a 390 px) é um pouco menor que a do diagnóstico (21% e 24%), por
  outro método: aqui, o grão e o texto saem da conta [F].
- O "section" é a cena do horário, que não declara `data-tom`. Com `data-cena="…"` nas cenas, o relatório ganha nomes
  [I].

**O teste com o degradê.** Uma página de teste local, com oito cenas, separa as três emendas a 1440 e a 390 px [F,
medido]:
- o degradê de duas paradas do oliva ao creme em OKLCH: "névoa (128 px cinzentos em 200 px)";
- o mesmo degradê com a parada de sálvia: "degradê de 232 px";
- os cortes retos: "corte seco".

**O limite conhecido** [I]: a área é medida contra os fundos das cenas. Uma foto dominante numa cena faz a moda cair na
foto: nesse caso, a cobertura sai baixa, e o relatório a mostra entre parênteses para a leitura humana. A calibração nas
referências do kit (`producao/referencias/`) e em dez rodadas fica para quem integrar, pela regra da régua.

---

## 7. Mudanças no kit

**Como ler.** Cada mudança traz:
- o arquivo e a linha, contados em 08.11.2026, no estado de hoje da pasta;
- o texto atual, copiado exato, entre aspas;
- a ação: retirar, alterar ou acrescentar;
- o texto novo, pronto para entrar, com as marcas de evidência do kit;
- o motivo;
- a classificação: **legal ou de privacidade (fica)** ou **limitador criativo (sai ou muda)**. Quando não é nenhum dos
  dois, a classe vem dita ("correção técnica", "correção de fonte").

**Ordem de integração sugerida** [I]:
1. primeiro a seção 2 de `06` (o método);
2. depois a seção 5 de `19`, a C15 e o passo 3.1 de `04`;
3. por fim, os modelos e a ferramenta.

**Os estudos paralelos de 08.11.2026 que tocam o mesmo texto:**
- `2026-11-08-limitadores-e-conducao.md`, linhas F1 (as referências, `esteira/04`, linha 80), F5 (o degradê proibido em
  `03-da-identidade-ao-codigo.md` e `00-principios.md`) e F12 (a nutrição). As propostas abaixo são compatíveis com as de
  lá; o integrador escolhe um texto só para cada linha.

### 7.1 · `esteira/06-cor-forma-e-superficie.md`

**C-01 · Linha 77 (a regra da paleta)**
- **Atual:** "**Regra.** A paleta se constrói em **OKLCH**: matiz fixo, luminosidade em degraus, croma no limite do que a
  tela mostra. De quatro a seis cores nomeadas, cada uma com papel."
- **Ação:** alterar.
- **Novo:** "**Regra.** A paleta se constrói em **OKLCH**, a partir do material do cliente (o logotipo primeiro), pelo
  método da seção 2.1: a estrutura de valor da página antes da cor; cada cor com papel e área; o croma conforme o papel
  (baixo nos neutros, alto só no acento e na ação), dentro do sRGB; o matiz pode girar alguns graus ao longo de uma rampa.
  De quatro a seis cores nomeadas, mais os neutros tingidos da marca."
- **Motivo:**
  - "matiz fixo" proíbe os neutros tingidos que giram do creme ao oliva (seção 3.5);
  - "croma no limite do que a tela mostra" contradiz o papel dos neutros, que pedem croma baixo, e empurra a paleta para
    a saturação.
- **Classe:** limitador criativo (muda).

**C-02 · Linha 82 (passo 1 de "Como fazer")**
- **Atual:** "1. **O matiz da marca.** Escolha do clima do nicho (`nichos/<nicho>.md`) e dos adjetivos do briefing visual."
- **Ação:** alterar.
- **Novo:** "1. **O matiz da marca.** Do material do cliente: o logotipo, o que ele já publica, as fotos dele
  (`04-direcao-de-arte.md`, passo 3.1). Sem material, do assunto, do lugar e dos adjetivos do briefing visual, com o
  clima do nicho (`nichos/<nicho>.md`) como ponto de partida, nunca como resultado."
- **Motivo:** o clima do nicho como fonte do matiz leva à cor da categoria, que a própria marca C13 condena. A cor sai do
  cliente.
- **Classe:** limitador criativo (muda).

**C-03 · Depois da linha 88 (fim da seção 2): uma seção nova, "2.1 · Como adaptar uma paleta oferecida"**
- **Atual:** não existe.
- **Ação:** acrescentar.
- **Novo:**

  > ## 2.1 · Como adaptar uma paleta oferecida
  >
  > **Regra.** A paleta oferecida (do cliente, de um kit comprado, de uma ferramenta) é matéria-prima, e não resultado.
  > O matiz das cores do logotipo do cliente não se move; as cores adotadas se adaptam; a cor sugerida por ferramenta é
  > só hipótese.
  >
  > **Objetivo.** No site da Andreia Meireles (08.11.2026), a paleta do kit do Canva entrou inteira e sem proporção: o
  > azul do kit virou 19% da página inicial, num corte seco com salto de 0,49 de L e 91° de matiz depois da capa escura
  > (`producao/estudos/2026-11-08-cor-e-harmonia.md`, seção 3). A cor era dela; o erro foi de valor, de lugar e de área.
  >
  > **Como fazer** (o estudo traz o exemplo resolvido):
  > 1. **Inventariar e separar a origem:** o hexadecimal exato e a origem de cada cor (o logotipo, o que o cliente
  >    publica, o kit adotado, a foto, a ferramenta).
  > 2. **Medir em OKLCH,** localmente: L, C, h e a temperatura (a de Ou, Woodcock e Wright, que a biblioteca
  >    `@material/material-color-utilities` implementa) [V]. A paleta do cliente não se cola em serviço on-line com conta.
  > 3. **Ler a estrutura:**
  >    - as famílias de matiz (as cores a até ~40° umas das outras);
  >    - a harmonia existente (monocromática, análoga, complementar…);
  >    - os claros, os médios e os escuros;
  >    - os pares que passam 4,5:1.
  > 4. **Desenhar o mapa de valor da página antes de distribuir a cor** (`19-o-padrao-atlas.md`, seção 5): o valor
  >    dominante, onde fica o escuro, quantos cortes secos e por onde passam as emendas. Primeiro a tira em cinza.
  > 5. **Dar papel e área a cada cor** (seção 3): fundo, superfície, campo, tinta, ação, acento, estado, com a área
  >    prevista na página inteira. A cor mais clara e mais viva recebe a menor área (o contraste de extensão de Itten) [FU].
  > 6. **Ajustar nesta ordem:**
  >    - primeiro o L, para o contraste e o mapa de valor;
  >    - depois o C;
  >    - por último o h, só das cores adotadas, até 15° em direção à família principal. É a harmonização do Material,
  >      `Blend.harmonize`: metade da diferença, no máximo 15°, com o croma e o tom mantidos [V].
  > 7. **Gerar as rampas e os neutros tingidos:**
  >    - os neutros pela interpolação em OKLCH entre o claro e o escuro da marca;
  >    - ou as rampas por contraste-alvo, com o Leonardo (`@adobe/leonardo-contrast-colors`, Apache-2.0, que calcula pelo
  >      WCAG 2 e pelo APCA) [V];
  >    - de 9 a 12 degraus, cada um com papel.
  > 8. **Construir a ponte de toda cor de fora da família:**
  >    - o eco em dois ou três lugares pequenos;
  >    - o vizinho intermediário (uma análoga entre as duas famílias);
  >    - a foto que contém as duas;
  >    - a emenda com parada de croma (seção 9.1);
  >    - a peça que atravessa a divisa.
  >
  >    Sem ponte, a cor fica em detalhe (até ~5% da área).
  > 9. **Testar em composição:**
  >    - o painel de estilo com as áreas reais;
  >    - a tira da página em cinza;
  >    - a simulação de daltonismo;
  >    - `node ferramentas/conferir-cor.mjs`;
  >    - o lado a lado com três premiados do nicho.
  >
  >    **Toda cor nova, e toda troca de tom de uma cena, vai ao condutor antes de entrar.**
  >
  > **Como conferir.** A tabela de origem e de papel no `identidade.md`; o mapa de valor; a conferência de cor sem aviso
  > fora do orçamento declarado; o contraste na régua (bloco 4).

- **Motivo:** o pedido do condutor ("adaptar para que seja possível utilizar elas mantendo harmonia"). O kit não tinha
  método de adaptação, só a regra de que a paleta "entra".
- **Classe:** acréscimo, no lugar do limitador retirado em C-17 e C-24.

**C-04 · Linha 94 (a regra do acento)**
- **Atual:** "**Regra.** **Um acento**, em **até 10% da tela**, reservado à **ação e ao foco**."
- **Ação:** alterar.
- **Novo:** "**Regra.** **A ação e o acento são dois papéis.**
  - **A ação:** a cor do que se toca. Tem um só sentido no site e marca também o foco e a seleção.
  - **O acento:** a luz expressiva da marca, na folha, no número ou no detalhe da peça. Pode ser a mesma cor da ação
    sobre outro fundo, ou outra cor da família.
  - **As áreas:** saem do orçamento por papel do `identidade.md`. Por omissão, a ação e o acento somam até ~10% da página
    inteira."
- **Motivo:**
  - fundidos, os dois papéis obrigam a cor viva da marca a só aparecer em botão;
  - o Material também tem mais de um papel de cor além da principal (a secundária e a terciária) [V: os nomes dos papéis
    no código da biblioteca oficial].
  - A regra de não usar a mesma cor para coisas diferentes continua: a ação tem um só sentido.
- **Classe:** limitador criativo (muda).

**C-05 · Linha 99 (o 60-30-10)**
- **Atual:** "- **O 60-30-10 é regra de decoração, não pesquisa.** Use-o só como conferência de área."
- **Ação:** alterar.
- **Novo:** "- **O 60-30-10 é regra de decoração, não pesquisa** (nenhuma fonte achada aponta origem de pesquisa) [NV].
  - Use a ideia, e não o número: um papel dominante, um secundário e um pequeno, planejados **por papel**, e não por
    matiz, e medidos na **página inteira**.
  - Itten dá o porquê: a cor clara e viva pesa mais e pede área menor (o contraste de extensão) [FU].
  - O orçamento de cada página fica no `identidade.md`; `conferir-cor` o mede."
- **Motivo:** dar fundamento e medida à proporção, que o diagnóstico apontou como a causa do azul solto.
- **Classe:** alteração (não limita).

**C-06 · Linha 103 ("Como conferir" do acento)**
- **Atual:** "**Como conferir.** Na captura da primeira tela, a área com a cor do acento não passa de ~10%."
- **Ação:** alterar.
- **Novo:** "**Como conferir.** `node ferramentas/conferir-cor.mjs <endereço> <páginas>` (estudo de 08.11.2026, seção 6):
  os fundos distintos, a área de cada um e os cortes secos de cada página, contra o orçamento do `identidade.md`. A área
  da ação e do acento se lê na captura da página inteira, e não só da primeira tela."
- **Motivo:** a primeira tela não mostra o azul de 19% que estava na segunda cena.
- **Classe:** alteração (conferência).

**C-07 · Depois da linha 118 (o contraste: a norma brasileira)**
- **Atual:** "**Sem arredondar: 4,499 reprova** (https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) [V].
  Logotipos são isentos."
- **Ação:** acrescentar, logo depois.
- **Novo:** "**A NBR 17225:2025 diz o mesmo, e um pouco mais** (primeira edição de 11.03.2025, seção 5.11, lida no texto
  em 08.11.2026) [V]. São requisitos:
  - nada só pela cor (5.11.1);
  - texto com 4,5:1, e texto grande (18 pt, ou 14 pt em negrito) com 3:1 (5.11.3);
  - componente de interface com 3:1 contra o fundo **e entre os seus estados** (5.11.4);
  - objeto gráfico necessário com 3:1 (5.11.5);
  - **indicador de foco com 3:1 contra o fundo e entre o estado com foco e sem foco** (5.11.6). No WCAG 2.2, o
    equivalente (2.4.13) é AAA; na NBR, é requisito.
  - O 7:1 é recomendação (5.11.2)."
- **Motivo:** a norma brasileira estava citada como [FU] (`16-acessibilidade.md`, linha 29). Lida no texto, ela pede o
  contraste entre os estados de um componente, que o kit não pedia.
- **Classe:** legal ou de privacidade (fica, e cresce).

**C-08 · Linhas 222 a 226 (a regra do degradê)**
- **Atual:** "**Regra.** Degradê e textura só por **função** ou por **identidade decidida**:
  - **funcionais:** a máscara que garante o contraste do texto sobre a imagem, o brilho do vidro, o padrão próprio de um
    nicho;
  - **de identidade:** os efeitos do Atlas devolvidos em 03.10.2026 — o orbe de bronze sob o cursor, a cena, o grão e o
    reflexo da chamada final, o halo da esfera, o titânio do celular, o brilho e a faixa de luz das ações.

  Fora disso, **nenhum degradê decorativo novo**."
- **Ação:** alterar.
- **Novo:** "**Regra.** O degradê e a textura são ferramentas de cor da direção de arte.
  - **O degradê entra quando:**
    - tem uma razão: a luz da cena, a emenda entre cenas (seção 9.1), a máscara de contraste, a matéria da marca;
    - sai da paleta ou da foto;
    - é interpolado em OKLab ou OKLCH, e não no sRGB do hexadecimal;
    - não deixa névoa: o meio não fica cinza, e a emenda leva uma parada de croma.
  - **Os efeitos do Atlas** devolvidos em 03.10.2026 (o orbe de bronze, o grão e o reflexo da chamada final, o halo da
    esfera, o titânio do celular, o brilho e a faixa de luz das ações) continuam como identidade decidida do Atlas.
  - **Não entram, por omissão:** os clichês da tabela abaixo (o roxo-violeta, o texto em degradê, o halo sem fonte de
    luz)."
- **Motivo:**
  - "nenhum degradê decorativo novo", somado à C15, deixou ao site da Andreia só o corte seco: seis cortes;
  - a regra 3 do condutor ("Evite gradientes 'bregas'") fala do degradê **breguinha**, e não de todo degradê;
  - a medida mostra o que faz um degradê ser bom: a parada de croma tira a névoa de 51% para 4% (estudo, seção 1.8).
- **Classe:** limitador criativo (muda). Coincide com o estudo de limitadores, linha F5.

**C-09 · Depois da seção 9 (antes da 10): uma seção nova, "9.1 · As emendas entre as cenas"**
- **Atual:** não existe.
- **Ação:** acrescentar.
- **Novo:**

  > ## 9.1 · As emendas entre as cenas
  >
  > **Regra.** A passagem entre duas cenas é desenhada no mapa de valor (`19-o-padrao-atlas.md`, seção 5), com uma das
  > cinco emendas:
  > 1. **O corte seco:** muda uma grandeza com força (o valor ou o matiz), e não as duas.
  > 2. **O degradê com parada de croma:** do escuro ao claro, passando por uma cor viva da família, em
  >    `linear-gradient(to bottom in oklch, …)`.
  > 3. **A cor tirada da foto:** a cena seguinte começa numa cor que a foto já tem.
  > 4. **A peça que atravessa a divisa:** a foto, o recorte, a caixa.
  > 5. **A cortina:** a faixa da cor da marca entre as páginas ou as cenas.
  >
  > **O salto duplo** (corte seco com ΔL de 0,35 ou mais e Δh de 45° ou mais) só entra desenhado e com o motivo no
  > `identidade.md`.
  >
  > **Objetivo.** O Início da Andreia Meireles tinha seis cortes secos, com salto médio de L de 0,57, e o corte da capa
  > escura para o azul juntava ΔL 0,49 e Δh 91° (medido em 08.11.2026).
  >
  > **Como fazer.**
  > - **Interpolar em OKLab ou OKLCH:** o CSS Color 4 interpola os hexadecimais e o `rgb()` em sRGB, e as cores
  >   modernas em OKLab [V].
  > - **Entre duas pontas quase neutras, o espaço de cor não basta:** do oliva ao creme, o degradê de duas paradas passa
  >   51% do comprimento na névoa (L de 0,45 a 0,80, C abaixo de 0,035), em sRGB e em OKLCH. Com a parada na sálvia,
  >   passa 4% [V: medido].
  > - **A cor da foto se tira localmente,** com o quantizador do Material (`QuantizerCelebi`), e se aproxima da paleta
  >   (ΔE em OKLab).
  >
  > **Como conferir.** `node ferramentas/conferir-cor.mjs`: o tipo de cada emenda, os cortes secos contra o orçamento, a
  > névoa e o salto duplo, em aviso.

- **Motivo:** substitui, com algo melhor, o que sai da C15 e da regra de inverter o valor.
- **Classe:** acréscimo, no lugar de limitador retirado.

**C-10 · Linhas 321 e 322 (a lista de conferência, itens 2 e 3)**
- **Atual:** "2. Paleta de 4 a 6 cores nomeadas, em OKLCH, registrada no `identidade.md`." e "3. Um acento, em até 10% da
  tela, para ação e foco."
- **Ação:** alterar.
- **Novo:**
  - "2. Paleta de 4 a 6 cores nomeadas, mais os neutros tingidos, em OKLCH, com a origem, o papel e a área de cada uma no
    `identidade.md`; a paleta oferecida adaptada pelo método da seção 2.1."
  - "3. A ação e o acento como papéis distintos, com a área no orçamento da página; o mapa de valor desenhado e conferido
    por `conferir-cor`."
- **Motivo:** acompanha C-01, C-03 e C-04.
- **Classe:** limitador criativo (muda).

**C-11 · Linha 329 (a lista de conferência, item 10)**
- **Atual:** "10. Nenhum degradê ou textura decorativa nova fora da identidade decidida; nenhum dos clichês da seção 9."
- **Ação:** alterar.
- **Novo:** "10. Todo degradê com razão, saído da paleta ou da foto, interpolado em OKLab ou OKLCH e sem névoa; as
  emendas do mapa de valor (seção 9.1); nenhum dos clichês da seção 9 por omissão."
- **Motivo:** acompanha C-08.
- **Classe:** limitador criativo (muda).

### 7.2 · `esteira/19-o-padrao-atlas.md`

**C-12 · Linha 192 (o nível de site premiado, regra 4)**
- **Atual:** "| 4 | **O ritmo pela inversão do tema** entre as seções, dentro da estratégia de cor do `identidade.md` (seção 5) |
  Seção 4.1 |"
- **Ação:** alterar.
- **Novo:** "| 4 | **O ritmo pelo valor, desenhado:** o mapa de valor do `identidade.md` (seção 5) diz onde o tema se
  inverte e por que emenda; a inversão é um evento da página, e não um intervalo fixo | Seção 4.1; estudo de 08.11.2026 |"
- **Motivo:** a inversão a intervalo fixo produziu os seis cortes do Início da Andreia. Nos premiados, a inversão existe,
  mas é composição.
- **Classe:** limitador criativo (muda).

**C-13 · Linhas 228 a 234 (a regra das três estratégias e a tabela)**
- **Atual:** "**Regra.** O site escolhe **uma** estratégia de cor e de valor, declarada no `identidade.md`, e a leva até o
  fim:", seguida da tabela de três linhas: "**O campo de cor**", "**A cena imersiva**" e "**A folha clara extrema**".
- **Ação:** alterar a regra; a tabela fica como exemplos.
- **Novo:**
  - "**Regra.** O site desenha o seu **mapa de valor**, no `identidade.md`, antes de distribuir a cor:
    - o valor dominante;
    - onde fica o escuro (a capa, o clímax, o rodapé) e por quê;
    - quantos fundos e quantos cortes secos cada página tem;
    - a emenda de cada passagem (`06-cor-forma-e-superficie.md`, seção 9.1);
    - o orçamento de área por papel.

    As três estratégias medidas em 09.10.2026 são **exemplos de mapas de valor que funcionaram**, e não um cardápio
    fechado. O site pode seguir uma delas, misturá-las ou desenhar outra, desde que a tira da página em cinza leia como
    estrutura."
  - A frase de abertura da tabela passa a: "Três mapas de valor medidos em 09.10.2026:".
- **Motivo:**
  - a escolha fechada entre três caminhos, tirados de seis sites do próprio Atlas, limita a direção;
  - o que fazia esses sites funcionarem era a estrutura de valor levada até o fim, e não a etiqueta.
- **Classe:** limitador criativo (muda).

**C-14 · Linha 241 (a distinção entre cenas vizinhas)**
- **Atual:** "- **Os fundos de cenas vizinhas se distinguem:** a diferença de L entre duas cenas seguidas é de pelo menos
  0,04 em OKLab. A odontologia usava três fundos a cerca de 3 pontos de L* um do outro, que se leem como um só."
- **Ação:** alterar (acrescentar uma oração).
- **Novo:** o texto atual, mais: "No outro extremo, o corte seco que muda o valor e o matiz ao mesmo tempo (ΔL de 0,35
  ou mais e Δh de 45° ou mais) só entra desenhado, com emenda ou com motivo (`06-cor-forma-e-superficie.md`, seção 9.1).
  O Início da Andreia Meireles, em 08.11.2026, ia da capa escura ao azul com ΔL 0,49 e Δh 91°."
- **Motivo:** o kit media o salto mínimo, e nunca o máximo nem o matiz (diagnóstico, fator 3).
- **Classe:** alteração (conferência; não limita: o salto desenhado continua livre).

**C-15 · Linha 243 (a cor como luz)**
- **Atual:** "- **A cor como luz:** o degradê com direção (de onde vem a luz da cena), o halo com queda, o reflexo no material,
  o grão que tira a cara de vetor. Degradê sem direção é a lavagem decorativa (C9)."
- **Ação:** alterar.
- **Novo:** "- **A cor como luz:** o degradê com direção (de onde vem a luz da cena), o halo com queda, o reflexo no
  material, o grão que tira a cara de vetor. O degradê sem direção nem origem, aplicado igual em todo cartão, é a lavagem
  do kit de cartões de SaaS (C12)."
- **Motivo:** a fonte da "lavagem de degradê" é o agrupamento 4 da habilidade `frontend-design` (o kit de cartões: "gradient
  washes as decoration"), e não o das listras e grades (C9) [V: lida em 08.11.2026].
- **Classe:** correção de fonte.

**C-16 · Linhas 250 a 253 (as cores-mestras)**
- **Atual:** "1. **Duas ou três cores-mestras e um acento.**", seguida de três itens: "**As cores-mestras:** um neutro claro, a
  cor da marca e uma tinta escura com o matiz da marca, e não `#111`, que é a marca C7. O Burrito Madre escreve o texto em
  marrom, não em preto.", "**No total,** de quatro a seis cores nomeadas, cada uma com a origem registrada no material ou
  na foto do negócio [V]." e "**Nos premiados,** a paleta declarada ao Awwwards tem duas cores, um neutro e a da marca, e
  o CSS confirma [V]."
- **Ação:** alterar o título e o terceiro item; os dois primeiros ficam.
- **Novo:**
  - O título: "1. **Poucas cores dominantes, cada uma com papel e área.**"
  - O terceiro item: "**Nos premiados,** o par registrado no Awwwards é quase sempre uma estrutura de valor: em 15 páginas
    lidas em 08.11.2026 (dez Sites do Dia recentes e cinco de saúde), 12 registram um claro e um escuro; nenhuma registra
    uma complementar, e nenhuma registra três cores [V]. A terceira cor, quando existe, é detalhe."
  - A conferência passa a contar as cores: os fundos distintos e a área de cada um, por `conferir-cor`.
- **Motivo:**
  - "duas ou três" e "um acento" eram contagem sem medida (diagnóstico, fator 3);
  - a regra nova conta os fundos e a área;
  - a amostra de hoje atualiza o dado.
- **Classe:** alteração (dá medida; não limita).

**C-17 · Linha 255 (os tokens por cena)**
- **Atual:** "3. **Os tokens por cena.** Cada cena redefine `--fundo`, `--tinta`, `--borda` e `--acento`, e o texto se inverte
  sozinho sobre o fundo escuro, como fazem o Studenterkilden e a Relume [V]. No campo de cor, o valor se inverte a cada
  duas ou três cenas."
- **Ação:** retirar a última oração ("No campo de cor, o valor se inverte a cada duas ou três cenas.") e pôr outra no
  lugar.
- **Novo** (no lugar da oração retirada): "Onde e como o valor se inverte é decisão do mapa de valor (seção 5), com a emenda
  de cada passagem; o escuro costuma morar no começo, num clímax e no fim."
- **Motivo:**
  - a regra de intervalo fixo, somada ao "nenhum degradê" e à C15, gerou os seis cortes do Início da Andreia;
  - "o escuro no começo e no fim" é a proposta do diagnóstico (fator 3).
- **Classe:** limitador criativo (sai e muda).

**C-18 · Linha 266 (o degradê, nos premiados)**
- **Atual:** "- **O degradê:** tem direção (de onde vem a luz) e é interpolado `in oklch`, o que evita a zona cinza do RGB
  [FU]."
- **Ação:** alterar.
- **Novo:** "- **O degradê:** tem direção (de onde vem a luz) e é interpolado em OKLab ou OKLCH: o CSS Color 4 interpola os
  hexadecimais em sRGB, e as cores modernas em OKLab [V].
  - **O espaço de cor evita a zona cinza entre matizes distantes, mas não entre duas pontas quase neutras.** Aí, o que
    tira a névoa é a parada de croma (`06-cor-forma-e-superficie.md`, seção 9.1) [V: medido em 08.11.2026].
  - Com `in oklch`, o matiz anda pelo caminho mais curto (`shorter hue`, o padrão) e pode atravessar matizes
    inesperados: confira na captura."
- **Motivo:** a frase dava ao `in oklch` um poder que ele não tem no caso mais comum dos sites do Atlas (o escuro e o claro
  da mesma família).
- **Classe:** correção técnica.

**C-19 · Linha 274 (o "Como conferir" da seção 5)**
- **Atual:** "**Como conferir.** `node ferramentas/medir-cor.mjs material/capturas/<página>-1440.png`: a parte escura, a clara,
  as viradas e a área com cor. O resultado se compara com a estratégia declarada."
- **Ação:** alterar.
- **Novo:** "**Como conferir.**
  - `node ferramentas/conferir-cor.mjs <endereço> <páginas> --fundos=N --cortes=N`, com o site servido, a 1440 e a 390
    px: os fundos distintos, a área de cada um, os saltos de L e de matiz entre as cenas e o tipo de cada emenda, contra o
    mapa de valor;
  - `medir-cor` continua para a leitura do escuro e do claro numa captura."
- **Motivo:** a conferência nova mede o que o diagnóstico pediu (o matiz, a contagem e a proporção).
- **Classe:** alteração (conferência).

**C-20 · Linha 464 (o crítico de fora, depois do item 4)**
- **Atual:** "4. O que um diretor de arte cortaria, e o que ele acrescentaria?"
- **Ação:** acrescentar um item 5, logo depois.
- **Novo:** "5. **A cor:**
   - a página em tons de cinza lê como estrutura (onde está o escuro, e por quê)?
   - alguma cor aparece uma vez, em área grande, sem eco nem ponte?
   - algum corte junta o salto de valor e o de matiz?
   - a paleta conversa com a luz das fotos?"
- **Motivo:** os críticos sucessivos do site da Andreia não viram o azul solto como problema de estrutura (diagnóstico,
  fator 8).
- **Classe:** acréscimo.

**C-21 · Linha 578 (a lista de conferência)**
- **Atual:** "- [ ] A estratégia de cor declarada e medida (`medir-cor`); os fundos de cenas vizinhas com ΔL de 0,04 ou mais."
- **Ação:** alterar.
- **Novo:** "- [ ] O mapa de valor desenhado e medido (`conferir-cor`): os fundos e os cortes dentro do orçamento; nenhum
  salto duplo sem motivo; nenhuma névoa; os fundos de cenas vizinhas com ΔL de 0,04 ou mais."
- **Motivo:** acompanha C-13, C-14 e C-19.
- **Classe:** limitador criativo (muda).

### 7.3 · `esteira/11-anti-ia.md`

**C-22 · Linha 314 (C9, a coluna da fonte)**
- **Atual:** "Impeccable; Anthropic ("lavagens de degradê como decoração")"
- **Ação:** alterar.
- **Novo:** "Impeccable (`repeating-stripes-gradient`, `codex-grid-background`)", e a citação "lavagens de degradê como
  decoração" passa para a fonte da C12, que é o kit de cartões de SaaS.
- **Motivo:** na habilidade `frontend-design`, "gradient washes as decoration" faz parte do agrupamento 4, o kit de
  cartões, e não das listras e grades [V: lida em 08.11.2026]. Citada na C9, ela fez o kit tratar todo degradê como
  marca (`esteira/19`, linha 243).
- **Classe:** correção de fonte.

**C-23 · Linha 319 (C14, a luz complementar em alfa baixo)**
- **Atual:** "O acento quente (bronze, laranja) em opacidade baixa sobre o fundo frio (o navy) não acende: mistura-se em
  cinza-lama. A luz numa cena escura é o próprio fundo mais claro, no mesmo matiz"
- **Ação:** alterar (acrescentar uma oração ao fim da célula).
- **Novo:** o texto atual, mais: "Vale também ao contrário e sobre a foto: a caixa fria translúcida sobre a pele (o azul
  #A2B9C2 a 70% sobre um tom de pele médio dá um cinza de croma 0,004, medido em 08.11.2026) acinzenta o rosto. A caixa
  translúcida vai sobre a parede, o prato ou a mesa; sobre a pessoa, só opaca. Itten: as complementares, misturadas, 'se
  aniquilam em cinza'."
- **Motivo:** é o mecanismo da mistura das complementares [FU: Itten, pela apostila citada no estudo], e alcança um gesto
  de marca da cliente.
- **Classe:** fica (é técnica de cor), com acréscimo.

**C-24 · Linha 320 (C15, a emenda que vira névoa)**
- **Atual:** "| C15 | **A emenda que vira névoa** (desde 17.10.2026; /duvidas do Atlas) | O degradê do escuro ao claro, entre
  duas cenas, que se lê como uma faixa cinza de 150 a 250 px, e não como passagem. Pior no celular, onde a faixa ocupa um
  quarto da tela | Avaliação A do `critique` do Impeccable, 16.10.2026 | [FU] |"
- **Ação:** alterar.
- **Novo:** "| C15 | **A emenda que vira névoa** (desde 17.10.2026; /duvidas do Atlas; medida desde 08.11.2026) | A
  passagem entre duas cenas em que 40% ou mais do comprimento, e pelo menos 60 px, fica cinza (L de 0,45 a 0,80, croma
  abaixo de 0,035): o degradê de duas paradas entre pontas quase neutras, em qualquer espaço de cor. **O degradê com
  parada de croma não é a marca:** é a emenda recomendada (`06-cor-forma-e-superficie.md`, seção 9.1). `conferir-cor`
  avisa a névoa | Avaliação A do `critique` do Impeccable, 16.10.2026; a medida do estudo de 08.11.2026 (51% de névoa
  com duas paradas, 4% com a parada de sálvia) | [FU] |"
- **Motivo:** lida como "o degradê entre cenas é marca", a C15 deixou só o corte seco (diagnóstico, fator 3). A marca é a
  névoa, e a névoa tem cura medida.
- **Classe:** limitador criativo (muda).

**C-25 · Linha 324 (as exceções de C2 e C3)**
- **Atual:** "- **C2, C3:** são legítimos quando o briefing os pede (princípio 1)."
- **Ação:** alterar.
- **Novo:** "- **C1, C2, C3, C7:** são legítimos quando o briefing os pede (princípio 1). **A cor do logotipo do cliente
  nunca conta como marca:** a fonte diz que os agrupamentos são 'defaults rather than choices' e que, quando o briefing fixa
  a direção, ele vence (habilidade `frontend-design`, lida em 08.11.2026) [V]. O logotipo da Andreia Meireles (o
  quase-preto oliva com o lima) tem a forma da C2 e é dela."
- **Motivo:**
  - sem a exceção, o catálogo empurra para longe da cor do próprio cliente;
  - o passo 3.1 de `04` já isenta a fonte do cliente (T4, T5) "porque é do cliente"; faltava a cor.
- **Classe:** limitador criativo (muda).

### 7.4 · `esteira/04-direcao-de-arte.md`

**C-26 · Linha 87 (passo 3.1, item 1)**
- **Atual:** "1. **Separar o que é dele do que é do modelo.** O kit comprado no Canva traz a persona de exemplo, os textos "insira
  aqui" e fotos de banco; outras empresas do mesmo ramo usam o mesmo kit. É dele: o logotipo, as cores do logotipo, o que
  ele já publica (o perfil), a voz das frases dele e o rosto dele. Do modelo, ele **adotou** a paleta e as fontes: entram,
  com a origem escrita."
- **Ação:** alterar a última oração.
- **Novo** (no lugar de "Do modelo, ele **adotou** a paleta e as fontes: entram, com a origem escrita."): "Do modelo, ele
  **adotou** a paleta e as fontes: entram **adaptadas**, pelo método de `06-cor-forma-e-superficie.md`, seção 2.1, com a
  origem, o papel e a área de cada cor escritos. As cores do logotipo mandam; as do modelo se ajustam a elas. Uma cor do
  modelo pode ficar fora da composição, ou só em detalhe, quando não tem ponte com a família da marca. Isso vai ao
  condutor como decisão."
- **Motivo:** "entram" sem papel nem proporção foi a origem do azul de 19% (diagnóstico, seção 5, linha `esteira/04`,
  passo 3.1).
- **Classe:** limitador criativo (muda).

**C-27 · Linha 100 (o plano de design, a linha da paleta)**
- **Atual:** "| **Paleta** | 4 a 6 cores nomeadas **pela função** (fundo, tinta, ação, acento, superfície, borda), em OKLCH, com o
  contraste medido de cada par de texto (`06-cor-forma-e-superficie.md`) |"
- **Ação:** alterar.
- **Novo:** "| **Paleta e valor** | 4 a 6 cores nomeadas **pela função** (fundo, superfície, campo, tinta, ação, acento,
  estado, borda), mais os neutros tingidos, em OKLCH, com a origem, a área prevista e o contraste medido de cada par de
  texto; o **mapa de valor** da página inicial (o valor de cada cena, os cortes e as emendas), desenhado antes do código
  (`06-cor-forma-e-superficie.md`, seções 2.1 e 9.1; `19-o-padrao-atlas.md`, seção 5) |"
- **Motivo:** a direção de arte é a etapa principal, e a cor dela começa no valor.
- **Classe:** acréscimo.

**C-28 · Linha 80 (as referências, no que toca a cor)**
- **Atual:** "**Objetivo.** As referências de sites premiados calibram o **ofício** (`12-inspiracao-e-referencias.md`), mas não
  são fonte da direção. Referência visual em excesso estreita o pensamento:"
- **Ação:** alterar.
- **Novo:** "**Objetivo.** As referências do mundo físico dão a matéria da marca, e as referências premiadas e o repertório
  de inspiração (Awwwards, Behance, Dribbble, SiteInspire, Land-book, Mobbin, Godly, Collect UI, Lapa Ninja,
  Lookup.design) são **fonte da direção**: a estrutura de valor, a proporção, a emenda, a composição. Copiar a forma
  continua vedado, e a fixação de projeto continua um risco a vigiar, por isso a referência entra lida, com o que se tira
  dela numa frase:"
- **Motivo:** é a diretriz do condutor de 08.11.2026. Para a cor, o Awwwards é a única galeria que registra e filtra a
  cor de modo verificável (estudo, seção 4).
- **Classe:** limitador criativo (muda). Coincide com o estudo de limitadores, linha F1; o integrador escolhe um texto só.

### 7.5 · `03-da-identidade-ao-codigo.md`

**C-29 · Linha 53**
- **Atual:** "- **Reprovou:** ajuste a luminosidade (o `L` do OKLCH), nunca o matiz que veio da referência."
- **Ação:** alterar.
- **Novo:** "- **Reprovou:** ajuste primeiro a luminosidade (o `L`), depois o croma (o `C`). O matiz das cores do logotipo
  do cliente não se move; o de uma cor adotada (de um kit, de um modelo) pode girar até 15° em direção à família da marca,
  com o motivo escrito (`producao/esteira/06-cor-forma-e-superficie.md`, seção 2.1)."
- **Motivo:** a regra antiga protegia o matiz de toda cor da referência, inclusive a do kit comprado, e impedia a
  harmonização.
- **Classe:** limitador criativo (muda).

**C-30 · Linhas 59 e 60 (a lista do "Proibido")**
- **Atual:** "- cor nova para "dar vida";" e "- degradê decorativo;"
- **Ação:** alterar as duas.
- **Novo:**
  - "- cor nova sem papel, sem área no orçamento e sem a aprovação do condutor;"
  - "- degradê sem razão, fora da paleta, interpolado em sRGB ou com névoa (`producao/esteira/06-cor-forma-e-superficie.md`,
    seções 9 e 9.1);"
- **Motivo:** a cor nova continua pedindo motivo e aprovação (diagnóstico: "uma cor nova só entra com aviso ao condutor"),
  e o degradê deixa de ser proibido em si.
- **Classe:** limitador criativo (muda). Coincide com o estudo de limitadores, linha F5.

### 7.6 · `esteira/modelos/identidade.md`

**C-31 · Linha 45 e a tabela das linhas 47 a 56 (a paleta)**
- **Atual:** "### Paleta (OKLCH, por função; contraste medido)", com a tabela "| Token | Valor | Papel | Contraste do par de texto |"
- **Ação:** alterar.
- **Novo:** "### Paleta (OKLCH, por função; origem, área e contraste)", com a tabela "| Token | Valor | Origem (logotipo ·
  material do cliente · kit adotado · foto · ferramenta) | Papel | Área prevista na página | Contraste do par de texto |"
  e, abaixo dela, a linha "Os neutros tingidos: [a rampa, degrau a degrau, com o contraste sobre o fundo]".
- **Motivo:** o método da seção 2.1 pede a origem e a área de cada cor.
- **Classe:** acréscimo.

**C-32 · Linhas 128 a 133 (a estratégia de cor e de valor)**
- **Atual:** "### A estratégia de cor e de valor", o parágrafo da linha 130, que começa por "*Uma das três, escolhida e levada até
  o fim", e as linhas "- **A estratégia:** [campo de cor · cena imersiva · folha clara extrema], e por quê: [ ]" e "-
  **Quanto da página inicial ela ocupa** (na captura inteira a 1440 px): [ ]"
- **Ação:** alterar.
- **Novo:**

  > ### O mapa de valor
  >
  > *Desenhado antes do código (`producao/esteira/19-o-padrao-atlas.md`, seção 5): primeiro a página em tons de cinza,
  > depois a cor. Os três mapas medidos em 09.10.2026 (o campo de cor do Atlas, a cena imersiva da barbearia, a folha
  > clara extrema da nutrição) são exemplos, e não opções obrigatórias.*
  >
  > - **O valor dominante e por quê:** [ ]
  > - **Onde fica o escuro** (a capa, o clímax, o rodapé) **e por quê:** [ ]
  > - **O orçamento por página:** [N] fundos distintos; [N] cortes secos; a área por papel (fundo [ ]%, superfície
  >   [ ]%, campo [ ]%, ação e acento [ ]%)
  >
  > | Cena | Fundo (cor e L) | A emenda com a seguinte (corte · degradê com parada de croma · foto · peça que atravessa · cortina) | A cor de fora da família, se houver, e a ponte dela |
  > |---|---|---|---|
  > | 1 · Capa | | | |
  >
  > **A medida:** `node ferramentas/conferir-cor.mjs <endereço> --fundos=N --cortes=N` (a 1440 e a 390 px): [o resultado]

- **Motivo:** acompanha C-13.
- **Classe:** limitador criativo (muda).

### 7.7 · `esteira/nichos/nutricao.md`

**C-33 · Linha 141 (a cor de partida do nicho)**
- **Atual:** "- **Partida:** fundo branco de papel (não creme); a tinta num verde de folha escuro; **um** acento tirado das fotos da
  cliente (a cor de um alimento real: beterraba, abóbora, folha), com o contraste medido."
- **Ação:** alterar.
- **Novo:** "- **Partida, quando a cliente não tem cor própria:** fundo de papel; a tinta num verde de folha escuro; **um**
  acento tirado das fotos da cliente (a cor de um alimento real: beterraba, abóbora, folha), com o contraste medido.
  **Quando ela tem logotipo ou material,** a paleta é a dela, adaptada pelo método de `../06-cor-forma-e-superficie.md`,
  seção 2.1, inclusive o creme (o creme e o oliva estão em três premiados de 2024 a 2026: HEVA Health, Belgrade Arbor,
  Tengile Malamala)."
- **Motivo:**
  - "(não creme)" contradiz o logotipo da Andreia, cujo fundo é creme;
  - o creme só é marca no agrupamento C1, quando vem por omissão.
- **Classe:** limitador criativo (muda). Coincide com o estudo de limitadores, linha F12.

### 7.8 · `qualidade/`

**C-34 · `qualidade/11-design-e-anti-ia.md`, linha 118 (a lista de 22 itens, item 9)**
- **Atual:** "| 9 | Um acento, em até 10% da tela | Avaliação anti-IA |"
- **Ação:** alterar.
- **Novo:** "| 9 | A ação e o acento como papéis distintos, dentro do orçamento de área; o mapa de valor da página (os fundos,
  os cortes, as emendas, nenhum salto duplo sem motivo, nenhuma névoa) | `conferir-cor` (aviso); avaliação anti-IA |"
- **Motivo:** acompanha C-04 e C-13.
- **Classe:** limitador criativo (muda).

**C-35 · `qualidade/02-regua.md`, bloco 6 (depois da linha 224, a última linha da tabela)**
- **Atual:** a tabela do bloco 6 não tem verificação de cor.
- **Ação:** acrescentar, **depois da calibração** (`02-regua.md`, seção 10).
- **Novo:** "| A estrutura de cor: os fundos de cena distintos e os cortes secos acima do orçamento do `identidade.md`; o
  salto duplo (ΔL ≥ 0,35 e Δh ≥ 45° num corte seco); a névoa (≥ 40% da passagem e ≥ 60 px com L de 0,45 a 0,80 e C <
  0,035) | Aviso, a 1440 e a 390 px (`ferramentas/conferir-cor.mjs`, estudo de 08.11.2026). Primeira rodada no site da
  Andreia Meireles em 08.11.2026: 6 fundos, 5 cortes a 1440 e 6 a 390, um salto duplo, nenhuma névoa; na página de
  teste, a névoa e o degradê com parada de croma separados. A calibração das dez rodadas ainda falta |"
- **Motivo:** a régua media o contraste e nunca a harmonia (diagnóstico, fator 3).
- **Classe:** acréscimo (aviso).

### 7.9 · A base e as ferramentas

**C-36 · `base/ferramentas/conferir-cor.mjs` (arquivo novo) e `base/ferramentas/README.md`, linha 25**
- **Atual:** não existe. Na linha 25 do README: "| `medir-cor.mjs` | A cor e o valor de uma página inteira, linha a linha,
  em OKLab: o escuro, o claro, as viradas de valor entre as cenas e a área com cor, sobre as capturas do `fotografar`
  (`producao/esteira/19-o-padrao-atlas.md`, seção 5) | No teste da vitrine, em cada passe |"
- **Ação:** acrescentar o arquivo (o código da seção 6.2) e uma linha nova no README, logo depois da 25.
- **Novo** (a linha do README): "| `conferir-cor.mjs` | A estrutura de cor de cada página, com o site servido: os fundos
  de cena distintos, a área de cada um, os saltos de L, C e matiz entre as cenas e o tipo de cada emenda (corte, degradê,
  névoa, foto sobre a divisa), contra o mapa de valor do `identidade.md` (`producao/esteira/06-cor-forma-e-superficie.md`,
  seções 2.1 e 9.1) | Na direção de arte, em cada passe e no teste da vitrine |". No `package.json` da base: `"cor":
  "node ferramentas/conferir-cor.mjs"`.
- **Motivo:** a conferência medível pedida (seção 6). Não traz dependência nova.
- **Classe:** acréscimo.

**C-37 · `base/ferramentas/medir-cor.mjs`, linha 81 (a mensagem final)**
- **Atual:** "console.log("\nA estratégia (producao/esteira/19-o-padrao-atlas.md, seção 5): campo de cor (muita área com cor e
  viradas), cena imersiva (80% ou mais de um valor, com a luz da matéria) ou folha clara extrema (claro, com a tipografia
  de cartaz e a textura). Claro, sem cor e sem viradas, e sem a escala e a textura da folha: a página sem cor (P2).");"
- **Ação:** alterar.
- **Novo:** "console.log("\nCompare com o mapa de valor do identidade.md (producao/esteira/19-o-padrao-atlas.md, seção 5). Três
  mapas medidos em 09.10.2026, como exemplos: o campo de cor, a cena imersiva e a folha clara extrema. Claro, sem cor e
  sem viradas, e sem a escala e a textura da folha: a página sem cor (P2). Para os fundos, os cortes e as emendas: node
  ferramentas/conferir-cor.mjs.");"
- **Motivo:** acompanha C-13.
- **Classe:** limitador criativo (muda).

**C-38 · As dependências de ferramenta (opcional)**
- **Atual:** a base não traz biblioteca de cor.
- **Ação:** acrescentar à lista aprovada, como `devDependencies` da base, só para as ferramentas:
  - `@material/material-color-utilities` (Apache-2.0): a harmonização, a temperatura e a cor tirada da foto;
  - `@adobe/leonardo-contrast-colors` (Apache-2.0): as rampas por contraste-alvo.
- **Novo:** uma ferramenta `ferramentas/gerar-escalas.mjs` que lê a paleta do `identidade.md` e devolve:
  - as rampas;
  - os neutros tingidos;
  - a versão harmonizada das cores adotadas;
  - as cores dominantes das fotos de `public/fotos/`;
  - o contraste e o APCA de cada par.

  Tudo localmente, sem enviar nada para fora.
- **Motivo:**
  - o método da seção 2.1 roda hoje à mão;
  - as duas bibliotecas foram usadas neste estudo e são públicas e de licença permissiva [V: o `package.json` de cada
    uma].
- **Classe:** acréscimo (a instalação de dependências está liberada pelo condutor).

### 7.10 · O registro

**C-39 · `esteira/99-rastreabilidade.md`, linha 103**
- **Atual:** "| 26 | A regra 60-30-10 | Conferência de área nos sites de marca; no Atlas, vale a ata |"
- **Ação:** alterar.
- **Novo:** "| 26 | A regra 60-30-10 | Desde 08.11.2026, a proporção por papel, medida na página inteira por `conferir-cor`
  (`06-cor-forma-e-superficie.md`, seções 2.1 e 3; estudo `producao/estudos/2026-11-08-cor-e-harmonia.md`); no Atlas,
  vale a ata |"
- **Motivo:** rastreabilidade.
- **Classe:** registro.

### 7.11 · O que fica sem mudança, e por quê

| Onde | A regra | Classe |
|---|---|---|
| `esteira/06`, seção 4 (linhas 107 a 134) | O contraste medido nos pixels, 4,5:1 e 3:1, sem arredondar; o APCA como conselho | Legal ou de privacidade (fica) |
| `esteira/06`, linha 132 | O texto secundário sobre cor, tingido, nunca cinza | Fica: é técnica, e a rampa da seção 3.5 a cumpre |
| `esteira/06`, seção 5 | A superfície escura tingida, o `color-scheme`, o claro ou o escuro pela cena de uso | Fica: é técnica |
| `esteira/11`, C1, C4, C5, C6, C13 | O creme com terracota por omissão, o roxo-violeta, o texto em degradê, o halo sem fonte, o claro ou escuro pela categoria | Ficam como marcas por omissão (a exceção de C-25 cobre a cor do cliente) |
| `esteira/16` e `qualidade/06` | A acessibilidade como lei | Legal ou de privacidade (fica) |
| `esteira/04`, seção 5 (a paleta do Atlas nunca vai ao cliente) | A marca do Atlas | Fica |

---

## Anexo: as fontes

**A teoria e os sistemas de cor:**
- Albers, *Interaction of Color*: https://www.albersfoundation.org/alberses/teaching/interaction-of-color
- Itten, os sete contrastes e o contraste de extensão (apostila de curso que o resume):
  https://www.olli-dc.org/uploads/PDFs/2024_Spring/599_Miklitsch/599colortheoryweek3handout.pdf
- O 60-30-10, na decoração: https://www.apartmenttherapy.com/interior-design-rule-60-30-10-explained-37504313 ·
  https://idealhome.co.uk/all-rooms/all-rooms-decor/60-30-10-rule
- Evil Martians, OKLCH: https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl · https://oklch.com
- Josh W. Comeau, degradês: https://www.joshwcomeau.com/css/make-beautiful-gradients/
- CSS Color 4 (CRD de 03.11.2026): https://www.w3.org/TR/css-color-4/
- MDN, `<color-interpolation-method>`: https://developer.mozilla.org/en-US/docs/Web/CSS/color-interpolation-method
- Radix Colors, a escala: https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale
- Refactoring UI, a paleta (lida; não sustentou nenhuma afirmação deste estudo além da quantidade de degraus, de 5 a 10,
  e de definir os degraus antes): https://www.refactoringui.com/previews/building-your-color-palette
- Material, a biblioteca de cor (o código lido: `blend`, `temperature`, `dislike`, `contrast`, `dynamiccolor`,
  `quantize`): https://github.com/material-foundation/material-color-utilities, pacote
  `@material/material-color-utilities` 0.4.0
- Adobe Leonardo: https://leonardocolor.io · https://github.com/adobe/leonardo, pacote `@adobe/leonardo-contrast-colors`
  1.1.0
- Anthropic, habilidade `frontend-design`: https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md

**O contraste e a lei:**
- WCAG 2.2, 1.4.3: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- APCA: https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell
- WCAG 3.0, rascunho de 10.09.2026: https://www.w3.org/TR/wcag-3.0/
- Lei 13.146/2015, art. 63: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm
- ABNT NBR 17225:2025:
  https://www2.camara.leg.br/a-camara/estruturaadm/gestao-na-camara-dos-deputados/responsabilidade-social-e-ambiental/acessibilidade/pdfs/ABNTNBR17225AcessibilidadeDigitalparaWeb.pdf

**Os premiados e as galerias** (lidos em 08.11.2026):
- a lista dos Sites do Dia: https://www.awwwards.com/websites/sites_of_the_day/ e `?page=2`;
- a categoria de saúde: https://www.awwwards.com/websites/health/;
- o filtro por cor: https://www.awwwards.com/websites/%23C5E5A3/;
- as páginas dos sites, todas em `https://www.awwwards.com/sites/<nome>`: extrafazant, viv, agrumea-farm, grail, a24,
  cartier-le-choeur-des-pierres, belgrade-arbor, odyssee, tengile-malamala-collection, white-desert, heva-health,
  vibrant-wellness, institute-of-health, roveia-health, pomegranate-health, bevel-health (sem cores registradas) e
  renate-rechner;
- Godly: https://godly.website (redireciona para https://recent.design/?ref=godly);
- SiteInspire: https://www.siteinspire.com (não abriu); a fonte secundária: https://toolradar.com/tools/siteinspire.

**As ferramentas de paleta:**
- Coolors: https://coolors.co
- Color Hunt: https://colorhunt.co
- Khroma: https://www.khroma.co
- Colormind: http://colormind.io/api-access/ · http://colormind.io/blog/
- BrandColors: https://brandcolors.net
- ColorSpace: https://mycolor.space
- Adobe Color: https://color.adobe.com/create/color-wheel
- Huemint: https://huemint.com/about/

**As medições locais** (em 08.11.2026):
- as cores e os contrastes da paleta: `culori` 4.0.1 e `apca-w3` 0.1.9;
- o HCT, a harmonização, a temperatura e a quantização das fotos: o Material 0.4.0;
- as rampas: o Leonardo 1.1.0;
- a conferência do site: o código da seção 6.2, contra o site servido na porta 3100, a 1440 e a 390 px.

Os scripts ficaram numa pasta temporária, fora do projeto.
