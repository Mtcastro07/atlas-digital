---
tipo: regra
estado: vigente
atualizado: 2026-11-10
descricao: "Construir a paleta, medir o contraste, decidir os cantos, as sombras, as bordas, as texturas, os degradês e o vidro, e acertar as partes da página que o navegador desenha sozinho."
---

# 06 · Cor, forma e superfície

> **Para que serve.** Construir a paleta, medir o contraste, decidir os cantos, as sombras, as bordas, as texturas, os degradês e o vidro, e acertar as partes da página que o navegador desenha sozinho.
>
> **Quando ler.** Ao registrar a identidade (`04-direcao-de-arte.md`), antes de escrever os tokens, e na revisão.
>
> **Depende de.** `04-direcao-de-arte.md` (a direção de arte, de onde a cor sai), `19-o-padrao-atlas.md` (seção 5: o mapa de valor da página), `nichos/<nicho>.md` (o clima de cor do ramo, como ponto de partida), `11-anti-ia.md` (as cores e as superfícies que denunciam um site gerado por omissão), `16-acessibilidade.md` (o contraste como obrigação legal), `../qualidade/regua/conferir-cor.mjs` (a conferência medida da estrutura de cor).
>
> **Atualizado em:** 08.11.2026, na reforma da esteira ordenada pelo condutor, Matheus Castro Oliveira de Luna Garcia ("a esteira não pode ser limitante; tem de ser criativa"; a cor por "teoria das cores e adaptação das paletas oferecidas com harmonia"): a teoria aplicada (seção 2.0), o método de adaptação de paleta (seção 2.1), a ação e o acento como dois papéis, com a proporção por papel (seção 3), a NBR 17225:2025 lida no texto (seção 4), a forma da direção (seção 6), o degradê como ferramenta de cor (seção 9) e as emendas entre as cenas (seção 9.1). O estudo que fundamenta: `../estudos/2026-11-08-cor-e-harmonia.md`. Antes, 03.11.2026: o vidro durante a rolagem (seção 10).

---

## 1. Tokens com nome de função

**Regra.** Toda cor do site é um **token com nome de função** (o vocabulário do shadcn). **Nenhum hexadecimal em componente.** A cor fica no valor do token, numa folha só.

**Objetivo.**
- **Trocar a identidade sem caçar cores** pelo código.
- **Mudar a superfície** (claro, escuro) mudando só o tom.
- **Deixar o contraste anotado** onde a cor é definida.

**Como fazer.**

| Token | Função |
|---|---|
| `--background` · `--foreground` | Fundo e texto da superfície |
| `--card` · `--card-foreground` | Cartão sobre o fundo |
| `--popover` · `--popover-foreground` | Painéis por cima (menu, balão) |
| `--primary` · `--primary-foreground` · `--primary-hover` | A ação (o botão principal) e o texto sobre ela |
| `--secondary` · `--secondary-foreground` | A ação secundária |
| `--muted` · `--muted-foreground` | Superfície apagada; texto secundário |
| `--accent` | Vínculo e destaque de texto |
| `--border` | Divisória (translúcida) |
| `--input` | Contorno de controle (precisa de 3:1) |
| `--ring` | O anel de foco |
| `--radius` | O raio base |

Tokens próprios da marca são permitidos com nome de função, nunca de cor: `--deep` (o fundo mais profundo), `--marca` (a cor do logotipo); nunca `--azul` nem `--laranja` (convenção de `demos/PADRAO.md`, seção 2, no repositório do Atlas).

**Tons por superfície.** Cada superfície declara um tom por atributo (`data-tom="escuro" | "claro" | "branco"`), e o tom redefine os tokens. Um bloco de outro tom dentro de uma seção recebe uma classe que redefine os tokens: `.dp-cal`, a etiqueta clara dentro do grafite no depósito de exemplo.

**O modelo** (o tom escuro do Atlas, `web/app/globals.css`, com os contrastes anotados ao lado):

```css
:root,
[data-tom="escuro"] {
  --background: #0f2a47;
  --foreground: #f3efec; /* 12,73:1 */
  --card: #132f50;
  --primary: #c08a4a; /* ação: 4,84:1 */
  --primary-hover: #d9a76b; /* navy sobre ele: 6,7:1 */
  --primary-foreground: #08203b;
  --muted-foreground: #9fb2c6; /* 6,70:1 */
  --accent: #d9a76b; /* vínculo: 6,72:1 */
  --border: rgb(243 239 236 / 0.13); /* divisória */
  --input: rgb(243 239 236 / 0.45); /* contorno de controle: 3,6:1 */
  --ring: #d9a76b;
  --radius: 1.125rem;
}
```

Nos sites de marca, o `[data-demo="<site>"]` (ou a raiz do site do cliente) redefine os mesmos tokens com a paleta da marca (`web/app/demos/deposito/deposito.css`, no repositório do Atlas).

**Como conferir.**
- **Busca no código:** `grep -rnE "#[0-9a-fA-F]{3,8}\b" components/` não acha cor em componente. Exceções conhecidas: o `themeColor` do `viewport`, que o Next exige em hexadecimal, e as folhas de identidade.
- **Na folha:** todo token de texto tem o contraste anotado ao lado.

**Tokens que parecem um só e são dois** (lições dos demos estáticos de setembro; ESTEIRA v2.1, Anexo A, no repositório do Atlas):
- **O acento do texto sobre fundo claro e o acento do toque** são tokens distintos: um escurece para dar contraste; o outro clareia na resposta ao toque. Fundidos, um dos dois papéis perde.
- **A largura da peça-assinatura no celular** tem token próprio: ela não se deduz da largura na mesa.
- **O tamanho máximo do título** é da marca (ou do sistema do nicho): tipografia larga em corpo alto dá quatro linhas de título onde se esperavam duas (`05-tipografia.md`, seção 6).

---

## 2. A paleta em OKLCH

**Regra.** A paleta se constrói em **OKLCH**, a partir do material do cliente (o logotipo primeiro), pelo método da seção 2.1: a estrutura de valor da página antes da cor; cada cor com papel e área; o croma conforme o papel (baixo nos neutros, alto só no acento e na ação), dentro do sRGB; o matiz pode girar alguns graus ao longo de uma rampa. De quatro a seis cores nomeadas, mais os neutros tingidos da marca.

**Objetivo.**
- No OKLCH, a luminosidade é perceptual: mudar o matiz não muda a claridade aparente, o que torna os degraus previsíveis e o contraste mais fácil de garantir (Sitnik e Turner, Evil Martians, https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl) [V]. É o espaço em que o próprio Tailwind 4 publica a sua paleta: o slate-900, por exemplo, é `oklch(20.8% 0.042 265.755)` (https://tailwindcss.com/docs/colors) [V].
- **Até 08.11.2026, a regra pedia "matiz fixo" e "croma no limite do que a tela mostra".** O matiz fixo proibia os neutros tingidos que giram do creme ao oliva, e o croma no limite empurrava a paleta para a saturação, contra o papel dos neutros, que pedem croma baixo (`../estudos/2026-11-08-cor-e-harmonia.md`, seções 3.5 e 7.1, C-01). **REVISTO em 08.11.2026, pelo condutor.**

**Como fazer.**
1. **O matiz da marca.** Do material do cliente: o logotipo, o que ele já publica, as fotos dele (`04-direcao-de-arte.md`). Sem material, do assunto, do lugar e dos adjetivos do briefing visual, com o clima do nicho (`nichos/<nicho>.md`) como ponto de partida, nunca como resultado. O clima do nicho como fonte do matiz leva à cor da categoria, que a marca C13 condena (`11-anti-ia.md`).
2. **Os degraus de luminosidade** para fundo, superfície, campo, texto secundário, texto e ação, desenhados no mapa de valor da página (seção 2.1, passo 4).
3. **O croma de cada degrau,** pelo papel: baixo nos neutros, que recuam; alto só no acento e na ação, que chamam. Sempre dentro da gama (cuidado com o recorte: cor fora do sRGB vira outra coisa; o seletor https://oklch.com mostra as fronteiras do sRGB e do P3) [V].
4. **A sintaxe de cor relativa** (`oklch(from var(--primary) calc(l - 0.1) c h)`) gera as variações de hover sem uma cor nova.
5. **As 4 a 6 cores com nome, origem, papel e área,** mais os neutros tingidos, no `identidade.md`.

**Atenção à aproximação do HCT do Material:** uma diferença de tom de 50 dá ~4,5:1 e de 40 dá ~3:1, mas 50 contra o branco dá 4,48 e **reprova** (O'Leary, https://material.io/blog/science-of-color-design) [FU; confirmado com `Contrast.ratioOfTones` da biblioteca oficial em 08.11.2026: 50 e 100 dão 4,48:1; 50 e 90, 3,47:1]. Toda cor de texto se mede (seção 4).

### 2.0 · O que a teoria ensina à página

**Regra.** A cor se julga **na composição**, com a vizinha, a área e a luz que ela vai ter no site, e nunca num quadradinho da ferramenta.

**Objetivo.** "In visual perception a color is almost never seen as it really is—as it physically is. This fact makes color the most relative medium in art" (Josef Albers, *Interaction of Color*, 1963, citado pela Josef & Anni Albers Foundation, https://www.albersfoundation.org/alberses/teaching/interaction-of-color) [V]. No site da Andreia Meireles (08.11.2026), o azul do kit, que era a luz das fotos dela, pareceu "do nada" por causa do lugar e da área, e não do matiz (`../estudos/2026-11-08-cor-e-harmonia.md`, seção 0).

**As quatro grandezas, e o que cada uma faz no site:**

| Grandeza | No OKLCH | O que faz | A consequência |
|---|---|---|---|
| **Valor** (luminosidade) | `L`, de 0 a 1 | Carrega a hierarquia, a leitura e o contraste legal: o WCAG calcula só com a luminância relativa, o matiz não entra na conta [V] | É a primeira decisão de cor de uma página. O teste: a captura em tons de cinza; se a hierarquia some, nenhuma cor a salva |
| **Matiz** | `h`, em graus | Carrega a identidade e a harmonia | Num quase-neutro (croma abaixo de ~0,03), o matiz pesa pouco e o valor pesa muito: um ponto de diferença no hexadecimal girou o azul do kit de 223° para 216° [V, medido] |
| **Croma** | `C` | Separa o neutro, que recua, do acento, que chama | Sai do papel (seção 3), não do "quanto a tela mostra" |
| **Temperatura** | Sai do matiz e do croma | Faz avançar ou recuar | Mede-se pela fórmula de Ou, Woodcock e Wright, que a biblioteca `@material/material-color-utilities` implementa (Apache-2.0) [V]. A única cor fria de uma paleta quente pede ponte (seção 2.1, passo 8) |

**Os contrastes de Itten que mais pesam num site** (Itten descreve sete: de matiz, de claro e escuro, de quente e frio, de complementares, simultâneo, de saturação e de extensão; resumo de curso de *The Elements of Color*, https://www.olli-dc.org/uploads/PDFs/2024_Spring/599_Miklitsch/599colortheoryweek3handout.pdf) [FU]:
- **O simultâneo:** cada cor empurra a vizinha para o oposto dela. Cercado de verde-amarelo quente, o azul acinzentado parece mais frio e mais azul do que é.
- **O de extensão:** a mesma cor muda de peso conforme a área. As claras e vivas pesam mais e pedem área menor (os valores de luz atribuídos a Goethe: amarelo 9, laranja 8, vermelho 6, verde 6, azul 4, violeta 3; as áreas harmônicas são o inverso) [FU].
- **A mistura das complementares dá cinza:** a caixa translúcida de uma cor quase complementar à pele acinzenta o rosto (medido: o azul do kit a 70% sobre um tom de pele médio deu croma 0,004) [V, medido]. A tinta translúcida vai sobre a parede, o objeto ou a mesa, nunca sobre o rosto.

**As harmonias, e quando cada uma serve:**

| Harmonia | O que é | Quando serve | O risco |
|---|---|---|---|
| **De valor** | Um claro e um escuro quase sem cor | A mais comum nos premiados verificados (12 de 15 registram um par claro e escuro) [V, contado]; quando a foto e a tipografia carregam a marca | Sem foto forte, a página sem cor (P2) |
| **Monocromática** | Um matiz, vários valores e cromas | A marca de uma cor só | Monotonia, se o valor não varia com intenção |
| **Análoga** | Matizes vizinhos (até ~30° a 60°) | O clima de um material: a madeira, a folha, o papel | Ficar morna: pede contraste de valor forte |
| **Complementar** | Matizes opostos | O acento que precisa saltar: a ação, o estado | Vibração e lama: misturadas ou translúcidas, viram cinza |
| **Complementar dividida, tríade, quadrado** | Três ou quatro matizes | Ilustração, marca lúdica, infantil | Três matizes fortes disputam; pedem um dominante claro |

As rodas das ferramentas usam o HSV ou a roda de pintor: a "complementar" delas não é a do OKLCH. A roda é ponto de partida; quem decide é a composição [I].

### 2.1 · Como adaptar uma paleta oferecida

**Regra.** A paleta oferecida (do cliente, de um kit comprado, de uma ferramenta) é **matéria-prima, e não resultado**:
- **o logotipo não muda:** o matiz das cores do logotipo do cliente não se move;
- **as cores adotadas** (o kit do Canva, o modelo comprado) se adaptam;
- **a cor sugerida por ferramenta** é só hipótese de relação.

**Objetivo.** No site da Andreia Meireles (08.11.2026), a paleta do kit do Canva entrou inteira e sem proporção: o azul do kit virou 19% da página inicial, num corte seco com salto de 0,49 de L e 91° de matiz depois da capa escura. A cor era dela; o erro foi de valor, de lugar e de área (`../estudos/2026-11-08-cor-e-harmonia.md`, seção 3). Até então, o kit só dizia que a paleta do modelo "entra", sem método.

**Como fazer** (o estudo traz o exemplo resolvido, na seção 3):
1. **Inventariar e separar a origem:** o hexadecimal exato e a origem de cada cor (o logotipo, o que o cliente publica, o kit adotado, a foto, a ferramenta). A cor do logotipo manda; a do kit se adapta; a da ferramenta é hipótese.
2. **Medir em OKLCH,** localmente: L, C, h e a temperatura [V]. A paleta do cliente não se cola em serviço on-line com conta (princípio 3, a privacidade).
3. **Ler a estrutura:**
   - as famílias de matiz (as cores a até ~40° umas das outras);
   - a harmonia existente (monocromática, análoga, complementar…; seção 2.0);
   - os claros, os médios e os escuros;
   - os pares que passam 4,5:1.
4. **Desenhar o mapa de valor da página antes de distribuir a cor** (`19-o-padrao-atlas.md`, seção 5): o valor dominante (claro ou escuro), onde fica o escuro (a capa, o clímax, o rodapé), quantos cortes secos a página aguenta e por onde passam as emendas (seção 9.1). Primeiro a tira da página em cinza, depois a cor. O mapa fica no `identidade.md`.
5. **Dar papel e área a cada cor** (seção 3): fundo, superfície, campo, tinta, ação, acento, estado, borda e foco, com a área prevista por papel na **página inteira**. A cor mais clara e mais viva recebe a menor área (o contraste de extensão); a mais escura e neutra aguenta área grande.
6. **Ajustar nesta ordem:**
   - primeiro o **L**, para o contraste e o mapa de valor;
   - depois o **C**: baixo nos neutros, alto só no acento e na ação;
   - por último o **h**, só das cores adotadas, até 15° em direção à família principal. É a harmonização do Material, `Blend.harmonize`: metade da diferença, no máximo 15°, com o croma e o tom mantidos, "recognizably shifted towards the key color" [V, lido no código da biblioteca 0.4.0]. O matiz do logotipo não se move.
   - **Cuidado com a faixa rejeitada:** o Material evita o verde-amarelo escuro (matiz HCT de 90° a 111°, croma acima de 16, tom abaixo de 65; "universal distaste for dark yellow-greens", Palmer e Schloss, 2010, citados no código) [V]. Não "esquente" um oliva na direção do amarelo escuro.
7. **Gerar as rampas e os neutros tingidos:**
   - os neutros pela interpolação em OKLCH entre o claro e o escuro da marca: eles saem tingidos do matiz dela, e o matiz pode girar ao longo da rampa (do creme ao oliva);
   - ou as rampas por contraste-alvo, com o Leonardo (`@adobe/leonardo-contrast-colors`, Apache-2.0, que calcula pelo WCAG 2 e pelo APCA) [V];
   - de 9 a 12 degraus, cada um com papel (no Radix: 1 e 2 os fundos, 3 a 5 os fundos de componente, 6 a 8 as bordas e o foco, 9 e 10 os sólidos, 11 e 12 o texto; https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale) [V].
8. **Construir a ponte de toda cor de fora da família:**
   - **o eco:** a cor em dois ou três lugares pequenos da página, e não uma vez só;
   - **o vizinho intermediário:** uma análoga entre as duas famílias;
   - **a foto que contém as duas** (a cor da foto se tira com o quantizador do Material, `QuantizerCelebi`, localmente);
   - **a emenda com parada de croma** (seção 9.1);
   - **a peça que atravessa a divisa** entre as cenas.

   Sem ponte, a cor fica em detalhe (até ~5% da área).
9. **Testar em composição:**
   - o painel de estilo com as áreas reais;
   - a tira da página em cinza;
   - a simulação de daltonismo;
   - `node ferramentas/regua/conferir-cor.mjs` (a conferência medida, `../qualidade/regua/conferir-cor.mjs`);
   - o lado a lado com três premiados do nicho (`12-inspiracao-e-referencias.md`).

   **Toda cor nova, e toda troca de tom de uma cena, vai ao condutor antes de entrar.**

**Por que nessa ordem.** O valor primeiro: é o que a lei mede e o que se vê de longe. O croma depois: é o que separa o fundo do acento. O matiz por último: é o que identifica a marca, e o que menos se deve mexer.

**Varia por:** nada. Em todo plano, a paleta é a da marca, adaptada por este método; o sistema do nicho é ponto de partida só quando o cliente não tem cor própria.

**Como conferir.** A tabela de origem, de papel e de área no `identidade.md`; o mapa de valor desenhado; a conferência de cor sem aviso fora do orçamento declarado; o contraste na régua (bloco 4).

**As ferramentas, todas locais:** `@material/material-color-utilities` (a harmonização, a temperatura, a cor tirada da foto) e `@adobe/leonardo-contrast-colors` (as rampas), ambas Apache-2.0, na lista aprovada como dependências de desenvolvimento (`13-tecnologia-e-estrutura.md`, seção 10.0). Nada da paleta do cliente vai a serviço externo.

---

## 3. Os papéis, a ação, o acento e a proporção

**Regra.** **A ação e o acento são dois papéis.**
- **A ação:** a cor do que se toca. Tem um só sentido no site e marca também o foco e a seleção.
- **O acento:** a luz expressiva da marca, na folha, no número ou no detalhe da peça. Pode ser a mesma cor da ação sobre outro fundo, ou outra cor da família.
- **As áreas:** saem do orçamento por papel do `identidade.md`. Por omissão, a ação e o acento somam até ~10% da página inteira.

**Os papéis de cada cor:**

| Papel | O que faz | A medida que importa |
|---|---|---|
| **Fundo** | A superfície dominante da página | A área; o valor |
| **Superfície** | A segunda superfície: um painel, uma cena calma | A diferença de valor para o fundo (ΔL de 0,04 ou mais, `19-o-padrao-atlas.md`, seção 5) |
| **Tinta** | O texto | 4,5:1 sobre todo fundo onde aparece (lei; seção 4) |
| **Campo** | A cor da marca em área grande, de sangria | O lugar no mapa de valor; a emenda com as vizinhas (seção 9.1) |
| **Ação** | O que se toca | 3:1 do contorno contra o fundo e entre os estados; 4,5:1 do texto dela; um só sentido no site |
| **Acento** | O destaque expressivo: a folha, o número, a luz | A área pequena; não se confunde com a ação |
| **Estado** | O erro, o sucesso, o "aberto agora" | Nunca só pela cor (WCAG 1.4.1; NBR 17225, 5.11.1) |
| **Borda e foco** | O limite e o anel | 3:1 (WCAG 1.4.11; NBR 17225, 5.11.4 e 5.11.6) |

**Objetivo.**
- **A ação** é o sinal de "aqui se age": espalhada por peças inertes, deixa de sinalizar. Por isso tem um sentido só.
- **Até 08.11.2026, a regra fundia os dois papéis** ("um acento, em até 10% da tela, reservado à ação e ao foco"). Fundidos, eles obrigavam a cor viva da marca a só aparecer em botão. O Material também tem mais de um papel de cor além da principal (a secundária e a terciária) [V: os nomes dos papéis no código da biblioteca oficial, `dynamiccolor/material_dynamic_colors.js`, 0.4.0]. **REVISTO em 08.11.2026, pelo condutor** (`../estudos/2026-11-08-cor-e-harmonia.md`, C-04).

**Como fazer.**
- **O 60-30-10 é regra de decoração, não pesquisa** (nenhuma fonte achada aponta origem de pesquisa) [NV].
  - Use a ideia, e não o número: um papel dominante, um secundário e um pequeno, planejados **por papel**, e não por matiz, e medidos na **página inteira**.
  - Itten dá o porquê: a cor clara e viva pesa mais e pede área menor (o contraste de extensão, seção 2.0) [FU].
  - As variações valem: 70-20-10 numa página de leitura; 50-40-10 quando há duas superfícies de valor próximo. O número sai do mapa de valor, não de uma tabela.
  - O orçamento de cada página fica no `identidade.md`; `conferir-cor` o mede.
- **No site do Atlas,** a paleta v3.1 é "Atlas Navy dominante, na proporção 60/30/10" (ata v3.0, V), com o bronze no papel do acento.
- **A cor da ação, ou um tom dela, marca também o anel de foco** (`--ring`) e a seleção de texto (seção 11).
- **Uma cor sem contraste para texto continua livre** como campo, como fundo de botão com tinta escura, ou como luz: o contraste limita o **valor** dos pares de texto, e não o matiz nem a área (o lima da Andreia sobre o creme dá 1,37:1 e serve de campo) [V, medido].

**Como conferir.** `node ferramentas/regua/conferir-cor.mjs <endereço> <páginas>` (`../qualidade/regua/conferir-cor.mjs`): os fundos distintos, a área de cada um e os cortes secos de cada página, contra o orçamento do `identidade.md`. A área da ação e do acento se lê na captura da **página inteira**, e não só da primeira tela: a primeira tela não mostrava o azul de 19% que estava na segunda cena da Andreia.

---

## 4. O contraste, medido

**Regra.** Contraste **medido no que o navegador desenha**, não calculado do hexadecimal: inclusive sobre degradê, imagem, vidro, vídeo e WebGL.

| O quê | Mínimo | Critério |
|---|---|---|
| Texto comum | **4,5:1** | WCAG 2.2, 1.4.3 (AA) |
| Texto grande (≥ 24 px, ou ≥ 18,66 px, isto é, 14 pt, em negrito) | **3:1** | WCAG 2.2, 1.4.3 (AA) |
| Componente de interface (contorno de campo, ícone de ação) | **3:1** contra o fundo **e entre os seus estados** | WCAG 2.2, 1.4.11 (AA); NBR 17225:2025, 5.11.4 (requisito) |
| Objeto gráfico necessário para entender o conteúdo | **3:1** | WCAG 2.2, 1.4.11 (AA); NBR 17225:2025, 5.11.5 (requisito) |
| Indicador de foco | **3:1** contra o fundo **e entre o estado com foco e sem foco**, em área de pelo menos 2 px de perímetro | NBR 17225:2025, 5.11.6 (**requisito**); no WCAG 2.2, o equivalente é o 2.4.13 (AAA), que o Atlas já adotava |

**Sem arredondar: 4,499 reprova** ("the computed values should not be rounded", https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) [V]. Os 14 e 18 pontos do texto grande equivalem a ~18,5 e 24 px. Logotipos são isentos.

**A NBR 17225:2025 diz o mesmo, e um pouco mais** (ABNT, "Acessibilidade em conteúdo e aplicações web — Requisitos", primeira edição de 11.03.2025, seção 5.11, lida no texto em 08.11.2026, na cópia hospedada pela Câmara dos Deputados: https://www2.camara.leg.br/a-camara/estruturaadm/gestao-na-camara-dos-deputados/responsabilidade-social-e-ambiental/acessibilidade/pdfs/ABNTNBR17225AcessibilidadeDigitalparaWeb.pdf) [V]. São requisitos:
- nada só pela cor (5.11.1: "Não há elementos que fazem uso somente de cores para transmitir informações, indicar uma ação, pedir uma resposta ou distinguir um elemento visual");
- texto com 4,5:1, e texto grande (18 pt, ou 14 pt em negrito; definição 3.57) com 3:1 (5.11.3);
- componente de interface com 3:1 contra o fundo **e entre os seus estados** (5.11.4): o hover, o pressionado e o selecionado se distinguem entre si, e não só do fundo;
- objeto gráfico necessário com 3:1 (5.11.5);
- **indicador de foco com 3:1 contra o fundo e entre o estado com foco e sem foco** (5.11.6). No WCAG 2.2 é AAA; na NBR, é requisito.
- O 7:1 é recomendação (5.11.2).

A norma declara que "a conformidade com esta norma visa atender à legislação vigente" e alinha a conformidade regular ao nível AA do WCAG 2.2 (`16-acessibilidade.md`, seção 1).

**Objetivo.** Acessibilidade é obrigação legal (Lei 13.146/2015, art. 63, que chama "as melhores práticas e diretrizes de acessibilidade adotadas internacionalmente"; a NBR 17225:2025 as traz para o Brasil) e é o critério em que até os premiados do Awwwards mais falham: a acessibilidade foi a nota técnica mais baixa em 18 de 24 sites do dia amostrados (`12-inspiracao-e-referencias.md`). É a vantagem mais barata do Atlas. **O contraste é restrição legal e fica:** a reforma de 08.11.2026 libera a cor, não o contraste. Ele limita o **valor** dos pares de texto e de controle, e não o matiz nem a área da cor (seção 3).

**O WCAG 3 ainda não decide.** No rascunho de trabalho de 10.09.2026, o contraste é "contrast measure to be determined" (https://www.w3.org/TR/wcag-3.0/) [V]: a porta legal continua o WCAG 2.2 e a NBR 17225, e o APCA continua conselho (abaixo).

**Como fazer.**
1. Anote o contraste de cada token de texto contra o fundo do próprio tom (seção 1).
2. Rode a régua (`../qualidade/02-regua.md`, bloco 4). Ela fotografa cada tela com e sem texto e mede só os pixels em que o texto está desenhado.
3. Onde o texto passa sobre degradê, imagem ou textura, vale o pior trecho, não a média.

**As lições medidas.**
- **Textura atrás de texto pequeno.** No depósito de exemplo, o laranja de texto `#a8431a` dava 4,93:1 contra a cal lisa e caía a **4,41:1** sobre as linhas do papel quadriculado. Virou `#9a3c16`: 5,7:1 na cal e 5,0:1 no pior ponto do quadriculado, conferido pela régua em 07.10.2026 (`web/app/demos/deposito/deposito.css`, no repositório do Atlas).
- **As cores do Tailwind 4 vêm em `oklab()`** no `getComputedStyle`. Uma ferramenta que lê os números como RGB mede contraste errado: a régua acusava 1,21:1 no menu do Atlas, que tem mais de 5:1. A conversão certa passa pelo `canvas` (`../qualidade/02-regua.md`).
- **Os gestos com cópia decorativa por cima** (a tarja, a onda, o brilho do Spell UI) e o texto pintado por degradê se conferem à mão: a régua os lista em aviso.

**Texto secundário sobre superfície colorida.** Tinja o texto do próprio matiz do fundo, ou use o quase-branco. **Nunca cinza:** cinza sobre cor parece lavado (Impeccable, `gray-on-color`; piso de ofício) [FU].

**APCA, só como conselho.** O método candidato ao WCAG 3 é usado como segunda opinião, nunca como critério de aprovação: Lc ≥ 75 no corpo (90 é o preferido), Lc ≥ 60 no texto de conteúdo, Lc ≥ 45 nos títulos, Lc ≥ 30 em placeholder e desabilitado, Lc ≥ 15 em elemento não textual (https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell) [V].

---

## 5. Claro e escuro

**Regra.** A superfície escura é **tingida**, não `#000`. O site declara `color-scheme` e `theme-color`. Claro ou escuro se escolhem pela **cena de uso** — quem lê, onde, sob que luz —, não pela categoria do negócio.

**Objetivo.**
- **O cinza escuro deixa as sombras visíveis,** e com elas a profundidade, que o preto apaga; e suaviza o contraste do texto claro, o que cansa menos (Material 2, tema escuro, base `#121212`, https://m2.material.io/design/color/dark-theme) [V].
- **Escolher pela cena** (o piso de ofício do Impeccable) [FU]. Dois exemplos:
  - **Barbearia:** noite, luz quente e baixa → escuro;
  - **Nutrição:** consultório claro, papel impresso → claro.
- **O quase-preto tingido usado por omissão (#0B0B0B, #111) é marca de IA:** aparece qualquer que seja o assunto (skill `frontend-design` da Anthropic).

**Como fazer.**
- **`theme-color`:** no `viewport` do Next (`export const viewport = { themeColor: "#0f2a47" }`).
- **`color-scheme`:** `light` ou `dark` no `html`, conforme o tom dominante, para que os controles nativos (barra de rolagem, campo de data) sigam a superfície.

---

## 6. A forma: os cantos

**Regra.** **A forma vem da direção de arte de cada marca** (desde 08.11.2026): o canto vivo, o arredondado, o chanfro ou a mistura com hierarquia. A preferência do usuário de 03.10.2026 ("priorizar arredondamentos na interface") vale para o site do Atlas, e o arredondado continua sendo o ponto de partida quando a direção não pede outra forma. Em qualquer forma:
- a forma segue a **hierarquia**, não um valor só para tudo;
- no arredondado, a pílula nos botões e o raio nos cartões, nas faixas e nas marcações é o padrão.

**Objetivo.**
- **A forma é parte da matéria da marca:** o canto vivo da ficha técnica, o chanfro do cupom, a pílula do papel macio. Fixar o arredondado em todo cliente punha a cara da casa no lugar da cara da marca. **REVISTO em 08.11.2026, pelo condutor** (`../estudos/2026-11-08-limitadores-e-conducao.md`, M-17): a ata v3.0, V.1, já dizia que, nos sites de cliente, "fonte, paleta, degradês, texturas e sombras seguem a identidade de cada marca".
- **Raio por hierarquia** porque o mesmo raio em todo elemento é o "kit de cartões de SaaS", marca de IA por omissão (skill `frontend-design`).

**Como fazer.**

| Token (Atlas) | Valor | Uso |
|---|---|---|
| `--radius-sm` | 0,5 × base | Marcações, etiquetas pequenas |
| `--radius-md` | 0,75 × base | Campos |
| `--radius-lg` | base (1,125 rem no Atlas) | Cartões |
| `--radius-xl` | 1,55 × base | Painéis grandes |
| `rounded-full` | — | Botões (pílula), avatares |

- **Raio dentro de raio:** o raio de dentro é menor que o de fora, na medida do recuo entre os dois. Senão, a curva de dentro "vaza" (prática comum de desenho) [NV].
- **Borda grossa de acento num cartão arredondado** briga com o raio: marca de IA (Impeccable, `border-accent-on-rounded`) [FU].

**A forma da marca se escreve no `identidade.md`,** com o motivo. O depósito de exemplo tem cantos retos e botão chanfrado, por ser uma ficha técnica de obra (registrado em 03.10.2026): desde 08.11.2026, é o exemplo da regra, e não uma exceção a decidir.

**Como conferir: a régua de cantos.** Em 390 e 1440 px, liste as caixas visíveis (com fundo ou borda) e confira o raio de cada uma contra a forma escrita no `identidade.md`: o canto que não é o da marca é o defeito, seja vivo num site arredondado, seja arredondado num site de canto vivo. Usada no Atlas em 03.10.2026: a única caixa de canto vivo era a tarja do Spell UI, que ganhou raio de 0,16 em.

---

## 7. Sombras

**Regra.** Sombra tem **deslocamento e desfoque**, vem de **uma luz só** (a da cena, decidida na direção de arte) e é **tingida do matiz do fundo**. O comprimento e a dureza saem dessa luz: a sombra longa da luz baixa de fim de tarde, a curta da luz alta, a dura do sol direto. A sombra que se evita é a genérica: preta, sem fonte de luz, igual em toda peça. As sombras longas da identidade do Atlas (escada, planos, passos, montador, simulador) são identidade decidida (03.10.2026: "coloque de volta").

**Objetivo.** A sombra diz onde a peça está em relação ao fundo; sombra genérica e pesada envelhece a página (Josh Comeau, https://www.joshwcomeau.com/css/designing-shadows) [V]. Até 08.11.2026, a regra pedia "sombra nova, só curta" em todo site; a ata v3.0, V.1, manda as sombras dos clientes seguirem a identidade de cada marca. **REVISTO em 08.11.2026, pelo condutor** (`../estudos/2026-11-08-limitadores-e-conducao.md`, M-17).

**Como fazer.**
- **Camadas:** uma sombra curta e firme mais uma longa e suave, na cor do fundo escurecida, nunca preto puro:
  ```css
  box-shadow: 0 1px 2px rgb(15 42 71 / 0.08), 0 12px 32px -14px rgb(15 42 71 / 0.25);
  ```
- **Por omissão, sem halo colorido de deslocamento zero** (o brilho colorido em volta, num fundo escuro): marca de IA (Impeccable, `dark-glow`) [FU]. Entra quando a luz da cena é aquela (a lâmpada, o neon da marca), escrita no `identidade.md`. A linha de base do Atlas registra o brilho bronze das ações (`11-anti-ia.md`).
- **Sem filete fino e sombra larga em todo cartão de uma fileira:** marca de IA (Impeccable, `gpt-thin-border-wide-shadow`) [FU]. Um painel flutuante pode; a fileira inteira, não (é série: `20-repeticao-dentro-do-site.md`).
- **Sombra dura sem desfoque** (`4px 4px 0`) quando o mundo da marca é neobrutalista ou de sol direto, escolhido na direção de arte (piso de ofício do Impeccable) [FU].
- **Recorte chanfrado corta a sombra:** no depósito, as sombras da etiqueta e do cupom ficam invisíveis por causa do recorte (registrado em 03.10.2026). Peça recortada não depende de sombra.

---

## 8. Bordas

**Regra.** Bordas **translúcidas**, na cor do texto com pouca opacidade. A divisória (`--border`) é sutil; o contorno de controle (`--input`) tem pelo menos 3:1.

**Objetivo.** A borda translúcida se ajusta ao tom de baixo e não cria uma cor nova a manter.

**Como fazer.**
- **Escuro:** `--border: rgb(243 239 236 / 0.13)`.
- **Claro:** `--border: rgb(98 72 45 / 0.15)`, no tom quente da marca.

**Marcas de IA a evitar:**
- **Borda colorida grossa num lado** de cartão, item de lista, aviso ou chamada: a marca mais reconhecível de interface gerada (Impeccable, `side-tab`; piso de ofício) [FU];
- **cartão dentro de cartão:** sempre errado (Impeccable, `nested-cards`) [FU].

---

## 9. Texturas e degradês

**Regra.** O degradê e a textura são **ferramentas de cor da direção de arte** (desde 08.11.2026).
- **O degradê entra quando:**
  - tem uma razão: a luz da cena, a emenda entre cenas (seção 9.1), a máscara de contraste, a matéria da marca (o papel, o vidro, o metal);
  - sai da paleta ou da foto;
  - é interpolado em OKLab ou OKLCH, e não no sRGB do hexadecimal;
  - não deixa névoa: o meio não fica cinza, e a emenda entre pontas quase neutras leva uma parada de croma.
- **A textura entra** como matéria da marca: o grão do papel, o linho, a pedra, a folha contra a luz; vetor autoral ou textura fotográfica licenciada (`08-imagem-e-fotografia.md`, seção 2.2), tratada na paleta. **Desde 10.11.2026, com uma tarefa escrita no roteiro de cenas,** e não só como matéria (seção 9.2).
- **Os efeitos do Atlas** devolvidos em 03.10.2026 (o orbe de bronze sob o cursor, a cena, o grão e o reflexo da chamada final, o halo da esfera, o titânio do celular, o brilho e a faixa de luz das ações) continuam como identidade decidida do Atlas.
- **Não entram, por omissão:** os clichês da tabela abaixo (o roxo-violeta, o texto em degradê, o halo sem fonte de luz). Com o motivo da marca escrito e as cinco perguntas de `11-anti-ia.md`, seção 6, entram.

**Objetivo.**
- **Até 08.11.2026, a regra dizia "nenhum degradê decorativo novo".** Somada à marca C15, ela deixou ao site da Andreia Meireles só o corte seco: seis cortes no Início, com salto médio de L de 0,57 (`../estudos/2026-11-08-cor-e-harmonia.md`, seção 6.3). **REVISTO em 08.11.2026, pelo condutor.**
- A regra 3 das Diretrizes ("Evite gradientes 'bregas'") fala do degradê breguinha, e não de todo degradê.
- A medida mostra o que faz um degradê ser bom: do oliva ao creme, a parada de croma na sálvia tira a névoa de 51% para 4% do comprimento (seção 9.1) [V, medido].

**Como fazer** (o degradê sem névoa):

```css
/* Do campo escuro ao fundo claro, sem névoa. Os tokens têm nome de função (seção 1):
   --campo é a cor de campo da marca; --parada, a cor viva da família que segura o meio. */
.emenda-campo-fundo {
  background: linear-gradient(to bottom in oklch,
    var(--campo) 0%, var(--campo) 55%,
    var(--parada) 78%,           /* a parada de croma: o meio não fica cinza */
    var(--background) 100%);
}
```

- **O espaço de interpolação:** o CSS Color 4 interpola as cores modernas em OKLab por padrão, mas os hexadecimais, os nomes, o `rgb()` e o `hsl()` em sRGB com gama (https://www.w3.org/TR/css-color-4/) [V]. Entre hexadecimais, peça `in oklch` ou `in oklab`; entre tokens `oklch()`, o padrão já é OKLab. Os modos de matiz (`shorter`, o padrão; `longer`, `increasing`, `decreasing`) estão na MDN (https://developer.mozilla.org/en-US/docs/Web/CSS/color-interpolation-method) [V].
- **Entre duas pontas quase neutras, o espaço de cor não basta:** o cinza do meio vem das pontas. A cura é a parada de croma, e não proibir o degradê (Josh W. Comeau, "desaturated midsection", https://www.joshwcomeau.com/css/make-beautiful-gradients/) [V].
- **O grão em cima do degradê** quebra as faixas de cor (o *banding*) nas telas de 8 bits: use o grão da seção abaixo.

**Máscara e degradê funcionais não deixam aresta.** Um anteparo retangular atrás do texto da capa do Atlas recortava o globo e o halo em linha reta (01.10.2026). A correção: máscara radial nos traços, num invólucro proporcional ao bloco de texto, e o degradê contido, transparente nas quatro bordas; o contraste também subiu (título ≥ 10,9:1, lide ≥ 6,45:1, vínculo ≥ 5,96:1, contra 9,3, 6,44 e 5,8 com o anteparo retangular; só a máscara, sem o degradê contido, deixava o halo quente atrás do lide e dava 5,1:1, que passa no AA e fica abaixo do que havia). O contraste se mede no pior quadro de 10 instantes da rotação da esfera, em 390, 768, 1024 e 1440 px, com o texto oculto e o fundo real. **Cuidado do Chromium:** o raio de um gradiente radial não aceita `calc()` que mistura porcentagem e pixel; use porcentagem pura num invólucro proporcional (especificação do site do Atlas, seções 3 e 7). **Como conferir:** capturas em 390, 768, 1024 e 1440 px, procurando aresta reta no halo; o contraste medido sobre o fundo real (régua, bloco 4).

**A regra 3 das Diretrizes de Design Premium e como ela se aplica.** O texto do usuário (`CLAUDE.md` do repositório do Atlas): "**Contraste Moderno:** Utilize fundos limpos (slate-900 para dark mode, slate-50 para light mode) com bordas sutis (border-slate-200/10). Evite gradientes "bregas" ou sombras pesadas dos anos 2010." A aplicação, decidida pelo usuário em 03.10.2026 (RATIFICADO):
- **O slate não entra.** No site do Atlas ficam o navy e o creme do manual v3.1; nos sites de cliente e de exemplo, a paleta, os degradês, as texturas e as sombras são os da identidade da marca (seções 2 e 7).
- **No site do Atlas,** valem: fundo liso; borda translúcida (seção 8); nenhum degradê decorativo fora da identidade decidida; sombra nova, só curta.
- **Nos sites de marca** (desde 08.11.2026), vale a superfície da direção de arte: o degradê com as condições desta seção, a textura da matéria e a sombra da luz da cena (seção 7). A borda translúcida continua o padrão (seção 8). **REVISTO em 08.11.2026, pelo condutor:** a regra estendia aos clientes o que a ata escreveu para o site do Atlas.
- **Objetivo:** a regra combate o enfeite genérico, não a cor da marca. Trocar a paleta da marca pelo slate apagaria a identidade que a esteira exige (`04-direcao-de-arte.md`).

**Objetivo.** Degradê e textura sem papel são o enfeite mais comum de página gerada; com papel, saídos da paleta e sem névoa, são a luz e a matéria que separam o site premiado do chapado (`19-o-padrao-atlas.md`).

**Os clichês, por omissão, com a fonte:**

| Clichê | Fonte |
|---|---|
| Texto em degradê | Impeccable, `gradient-text`; piso de ofício [FU] |
| Degradê roxo-violeta; ciano sobre escuro | Impeccable, `ai-color-palette` [FU]; o próprio criador do Tailwind se desculpou, em 07.08.2025, pelo `bg-indigo-500` em todo botão do Tailwind UI, o que fez toda interface gerada por IA também sair em índigo ("I'd like to formally apologize for making every button in Tailwind UI bg-indigo-500 five years ago, leading to every AI generated UI on earth also being indigo"; Adam Wathan, https://x.com/adamwathan/status/1953510802159219096) [FU] |
| Halo radial colorido atrás do conteúdo, num fundo escuro | Impeccable, `radial-halo` [FU] |
| "Holofote" radial na cor do acento atrás da capa | Impeccable, `radial-spotlight-glow` [FU] |
| Listras em degradê repetido como superfície | Impeccable, `repeating-stripes-gradient` [FU] |
| Grade de linhas finas como fundo decorativo | Impeccable, `codex-grid-background` [FU] |
| Recorte orgânico em `clip-path` com muitos vértices | Impeccable, `organic-clip-path` [FU] |
| Imagem enterrada sob véu quase opaco | Impeccable, `buried-raster` [FU] |

**Linha de base, 07.10.2026** (marcas a decidir, `11-anti-ia.md`):
- **Atlas:** o orbe sob o cursor e o halo da esfera são halos radiais. São identidade decidida em 03.10.2026, mas o detector os acusa.
- **Depósito:** a faixa zebrada é listra repetida; o papel milimetrado é grade de linhas.

Ficam até a decisão dos sócios; em site novo, não se repetem sem motivo escrito.

**O grão.** Grão de ruído por imagem `data:` em SVG é barato e passa na política de conteúdo (`img-src 'self' data:`). Use-o onde é a matéria da marca (o papel, a chamada final do Atlas), nunca em tudo, e **nunca sobre o rosto** de uma pessoa real (`08-imagem-e-fotografia.md`, seção 8.1).

---

## 9.1 · As emendas entre as cenas

**Regra.** A passagem entre duas cenas é desenhada no mapa de valor da página (seção 2.1, passo 4; `19-o-padrao-atlas.md`, seção 5), com uma das cinco emendas:

| Emenda | Como é | Quando funciona |
|---|---|---|
| **1. O corte seco** | Um fundo termina, o outro começa | Quando muda **uma** grandeza com força: o valor ou o matiz, e não as duas |
| **2. O degradê com parada de croma** | Do escuro ao claro, passando por uma cor viva da família, em `linear-gradient(to bottom in oklch, …)` (seção 9) | A passagem de valor grande sem a névoa cinza |
| **3. A cor tirada da foto** | A cena seguinte começa numa cor que a foto já tem | Quando a foto chega à divisa; a emenda mais natural de um site fotográfico |
| **4. A peça que atravessa a divisa** | A foto, o recorte, a caixa ou o objeto que cruza de uma cena para a outra | Quando a mudança de valor é grande e a composição pede continuidade |
| **5. A cortina** | A faixa da cor da marca que passa entre as páginas ou entre as cenas | Como assinatura (o Tengile Malamala usa o oliva como cortina entre as páginas, `19-o-padrao-atlas.md`, seção 4.1) [FU] |

**O salto duplo** (corte seco com ΔL de 0,35 ou mais e Δh de 45° ou mais, ao mesmo tempo) só entra desenhado e com o motivo no `identidade.md`.

**Objetivo.** O Início da Andreia Meireles tinha seis cortes secos, com salto médio de L de 0,57, e o corte da capa escura para o azul juntava ΔL 0,49 e Δh 91°, o salto duplo (medido em 08.11.2026; `../estudos/2026-11-08-cor-e-harmonia.md`, seção 6.3). A seção substitui, com algo melhor, a proibição do degradê decorativo e a regra de inverter o valor a cada duas ou três cenas.

**Como fazer.**
- **Interpolar em OKLab ou OKLCH** (seção 9).
- **Entre duas pontas quase neutras, a parada de croma:** do oliva (#26301A) ao creme (#FBF8EE), o degradê de duas paradas passa 51% do comprimento na névoa (L de 0,45 a 0,80, C abaixo de 0,035), em sRGB e em OKLCH; com a parada na sálvia (#58714F), 4%; com a sálvia e o lima, 0% [V: medido com `culori`].
- **A cor da foto se tira localmente,** com o quantizador do Material (`QuantizerCelebi`), e se aproxima da paleta (ΔE em OKLab).
- **A peça que atravessa** se compõe na grade, com a sangria (`07-composicao.md`), e leva a sombra da luz da cena (seção 7).

**Como conferir.** `node ferramentas/regua/conferir-cor.mjs` (`../qualidade/regua/conferir-cor.mjs`): o tipo de cada emenda, os cortes secos contra o orçamento do `identidade.md`, a névoa (40% ou mais da passagem e 60 px ou mais com L de 0,45 a 0,80 e C abaixo de 0,035) e o salto duplo, em aviso. O crítico de fora confere se a passagem foi desenhada ou só aconteceu.

---

## 9.2 · O fundo com uma tarefa: os sistemas que funcionaram (desde 10.11.2026)

> **DECIDIDO em 10.11.2026,** pelo condutor (Matheus Castro Oliveira de Luna Garcia), sobre o estudo `../estudos/2026-11-10-percepcao-premium/03-fundos.md` (o diagnóstico, as 22 fichas, as redundâncias e os sistemas, seção 5).

**Regra.** Cada fundo tem uma **tarefa** escrita no roteiro de cenas (o documento, a luz, o lugar, o impresso, a óptica, a atmosfera, o sinal, a medida ou o espaço), e não só uma matéria. Os sistemas abaixo são **exemplos de tarefas que funcionaram**, e não um catálogo fechado: a rota pode escrever outra, com a natureza do fundo, a tipografia e o movimento que ela pede, e passa no teste do desconhecido (`04-direcao-de-arte.md`, passo 8) (REVISTO em 10.11.2026, pelo condutor; antes, oito sistemas fechados). O fundo que sai do comportamento do ofício, do dado ou da ideia segue a ficha de `19-o-padrao-atlas.md`, seção 3.1. A textura sem tarefa é pele. A escala da matéria sob o texto corrido fica abaixo do limiar de leitura (um desvio de cerca de 2 níveis de cinza, medido no site anterior da Andreia Meireles); a matéria em escala de objeto, só onde há objeto. Cada rota da direção escolhe o seu sistema (`04-direcao-de-arte.md`, passo 4), e uma página pode combinar dois, cada um com o seu papel.

**Objetivo.** Os fundos do site anterior da Andreia Meireles (o papel, a areia e o linho) eram a mesma coisa em três peles: uma foto de matéria em close, ladrilhada na mesma escala atrás do título, do mapa e da agenda; trocavam o grão e o valor, nunca a função. O defeito não era de legibilidade (o pior contraste medido foi 5,51:1) nem de peso (um ladrilho AVIF de 512 px pesa 7,8 KB): a causa estava aqui, porque a seção 9 pedia ao fundo uma matéria, e não uma tarefa. A única tela da direção em que o fundo carregava o conceito, a luz da hora em Agendar, foi a mais forte do caderno.

**Os sistemas.** Dois sistemas são distintos quando o fundo tem outra natureza, e não quando só muda o grão (o papel, o feltro, o grafite, a relva e o linho são um sistema só):

A coluna "Exemplos de ofício" é exemplo, nunca recomendação: o sistema se escolhe pela cena e pela tarefa, e não pela categoria (C13).

| Sistema | O fundo é | A tipografia | O movimento | Exemplos de ofício | O custo |
|---|---|---|---|---|---|
| **A matéria do ofício** | A superfície do trabalho (a folha, a bancada, o tecido): um objeto, com borda, espessura e uso | Serifa de texto; a mão só como gesto de uma palavra | A marca que fica: o risco que pega na fibra, o carimbo, a folha que pousa; nada se move sozinho | Consultório, direito, contabilidade, ateliê, café | Leve |
| **A luz do lugar** | A luz que entra (a janela, a persiana, a hora): imaterial e temporal | Exibição grande, que recebe a sombra; os algarismos da hora | Pela hora real e pela rolagem (a tarde que avança); repinta por hora, e não por quadro | Consultório com horário, hotel, restaurante, terapia | Leve a médio |
| **A cartografia** | O lugar medido: o terreno, a planta, o bairro | Grotesca nos rótulos; mono só em coordenada e medida; algarismos tabulares | O traço que se desenha pela rolagem; o ponto do endereço, uma vez | Imobiliária, turismo, arquitetura, clínica de bairro | Leve (SVG no build), com a atribuição do dado |
| **A retícula** | O impresso: o ponto, o cartaz, o fanzine | Grotesca de cartaz; a serifa de jornal no texto | A escala do ponto que muda com a rolagem | Café, livraria, música, barbearia, gráfica | Leve; pesado só em shader |
| **A óptica** | O que se vê através do vidro, da lente ou da água | Sans limpa, leve, fora da área refratada | Pelo ponteiro e pela rolagem; a refração sai durante a rolagem (`15-desempenho.md`, seção 5.19) | Óptica, vidraçaria, joalheria, estética | Médio a pesado; contraste instável |
| **A atmosfera** | A paisagem distante ou a pintura em domínio público | Serifa de alto contraste, em cartaz, na zona calma | Lento: planos só com `transform`, ou a cor do céu pela hora | Pousada, galeria, cerimonial, vinícola | Médio (o LCP) |
| **O sinal digital** | A tela: o pixel, o caractere, o 1 bit | Mono de verdade, com conteúdo de código ou dado | A resolução que sobe; o caractere que resolve | Tecnologia, games, assistência técnica | Leve pré-gerado; pesado ao vivo. Fora da tecnologia, só com a tarefa escrita e os três testes de `19-o-padrao-atlas.md`, seção 3 |
| **O fundo como medida** | Um dado real do negócio na cor e na forma (a lotação, o esforço, o tempo a pé) | Algarismos tabulares; legenda curta | Muda quando o dado muda; sem laço | Agenda, academia, fisioterapia, coworking | Leve. Onde é informação, 3:1 (WCAG 1.4.11) e legenda |
| **O espaço** | O campo liso, neutro ou na cor da marca, sem matéria, cuja tarefa é dar lugar à peça dominante (a foto, o título, o objeto) | A exibição em escala, ou o texto pequeno e preciso quando a imagem é o título (`05-tipografia.md`, seção 6.3) | O fundo não se move; move-se a peça | Qualquer ofício em que a prova é a foto ou a letra | Leve. A peça dominante ocupa a primeira tela da cena, e a área dela se mede (`11-anti-ia.md`, passo 6, item 2) |

**As pinturas, as fotos e as texturas de terceiros,** só com a licença aberta conferida no acervo, no dia, e guardada (`08-imagem-e-fotografia.md`, seção 2.2): o The Met, o Smithsonian e o Rijksmuseum (CC0 ou domínio público), a National Gallery of Art (uso livre), o Wikimedia Commons (a licença de cada arquivo), o Poly Haven e o ambientCG (texturas CC0). O Unsplash tem licença própria, e não CC0. A CC0 cobre o direito autoral, e não a marca nem a imagem da pessoa retratada. O prazo de 70 anos da Lei 9.610/1998 para o domínio público no Brasil não foi conferido na fonte no estudo e se confere antes do primeiro uso.

**Como conferir.** O roteiro de cenas do `identidade.md` diz, em cada cena, o sistema e a tarefa do fundo; a rota que tem só matéria volta à direção; o contraste se mede sobre o fundo real, no pior ponto (seção 4); a checagem da percepção premium, itens 1 e 20 (`../qualidade/11-design-e-anti-ia.md`, seção 12).

---

## 10. Vidro

**Regra.** Vidro (desfoque do que passa por trás) onde a direção de arte o desenha como matéria da marca, sempre com **reserva opaca**. Nas **superfícies pequenas** (os controles, o cabeçalho, o menu), ele entra sem medida própria; na superfície grande ou sob a rolagem, entra quando a régua dos quadros aprova no aparelho médio, e a medida fica no `decisoes.md` (`15-desempenho.md`, seção 5.19).

**Objetivo.** O desfoque custa placa de vídeo, e o vidro decorativo por omissão está na lista do que recusar do piso de ofício do Impeccable e entre as marcas contadas por Krebs ("glassmorphism") (`11-anti-ia.md`, C10) [V]. Até 08.11.2026, a regra o limitava às superfícies pequenas em todo site; o limite real é o desempenho medido, e não a área (no Atlas, o vidro é material da marca desde 01.10.2026; no site da Andreia Meireles, a faixa de vidro sobre a foto foi decisão do condutor). **REVISTO em 08.11.2026, pelo condutor.**

**Como fazer** (o vidro do Atlas, `web/app/vidro.css`, no repositório do Atlas):

```css
.vd-vidro {
  background: var(--vidro); /* tinta translúcida do tom */
  -webkit-backdrop-filter: blur(20px) saturate(170%);
  backdrop-filter: blur(20px) saturate(170%);
  border: 1px solid var(--vidro-borda);
  box-shadow: inset 0 1px 0 var(--vidro-brilho), 0 12px 32px -14px var(--sombra);
}
/* Sem suporte, ou com menos transparência pedida: superfície opaca do mesmo tom. */
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .vd-vidro { background: var(--card); }
}
@media (prefers-reduced-transparency: reduce) {
  .vd-vidro { -webkit-backdrop-filter: none !important; backdrop-filter: none !important; background: var(--card); }
}
```

- **A refração do vidro líquido** (`backdrop-filter: url()`) só funciona no Chromium. Nos outros, fica o vidro fosco, e a refração só liga com ponteiro fino.
- **Contraste sobre vidro se mede em muitas posições.** O menu do Atlas foi medido em 87 posições da página, todas acima de 5,1:1 (01.10.2026). Toda mudança no vidro remede.
- **Cabeçalho que muda de tom com o que passa por trás.** O do Atlas lê o fundo em 13 pontos a cada ~80 ms durante a rolagem, e a auditoria de 07.10.2026 recomendou trocar por um `IntersectionObserver` sobre os `data-tom` (`15-desempenho.md`).
- **Nunca** um `view-transition-name` fixo num ancestral do vidro: ele vira raiz de fundo e apaga o desfoque (lição do Atlas).
- **Enquanto a página rola, o vidro sai** e fica numa tinta densa do mesmo tom; sobre fundo liso que anda junto, o desfoque não entra (`15-desempenho.md`, seção 5.19; desde 03.11.2026).

---

## 11. As superfícies do navegador

**Regra.** As partes que o navegador desenha sozinho recebem a paleta: seleção de texto, cursor de texto, barra de rolagem, anel de foco, sublinhado, toque.

**Objetivo.** "Os padrões do navegador fazem a página parecer montada" (piso de ofício do Impeccable) [FU]: acertá-los custa minutos e mostra que a página foi construída. No site do Atlas, em 08.10.2026, faltavam o cursor de texto, a barra de rolagem e o `color-scheme` (`11-anti-ia.md`, seção 7).

| Superfície | Como | Conferir |
|---|---|---|
| Seleção de texto | `::selection { background: var(--primary); color: var(--primary-foreground); }` | Contraste ≥ 4,5:1 |
| Cursor de texto | `caret-color: var(--primary)` nos campos | Visível sobre o fundo |
| Barra de rolagem | `scrollbar-color: <polegar> <trilho>`; `scrollbar-gutter: stable` onde a barra aparece e some (Chrome 121/94, Firefox 64/97, Safari 26.2/18.2 [V]) | Sem pulo de leiaute ao abrir um painel |
| Anel de foco | `:focus-visible { outline: 2px solid var(--ring); outline-offset: 3px; }` | Mudança ≥ 3:1, em todo controle (régua, bloco 4) |
| Sublinhado | `text-underline-offset: 0.28em` e espessura própria | Não corta os descendentes (g, p, ç) |
| Toque no Android | `-webkit-tap-highlight-color: transparent` **e** uma resposta própria de toque (`:active` em cor) | Toda peça tocável responde ao toque |
| Cores forçadas (Windows) | `@media (forced-colors: active)`, revisando o que some (ícones em `currentColor`, bordas) | Nada essencial desaparece |
| Menos transparência | `@media (prefers-reduced-transparency: reduce)` → vidro opaco | Seção 10 |

**Estados e esperas de um controle** (padrão de design de 08.10.2026):
- **Como se especifica uma microinteração:** gatilho → regras → resposta → repetições e modos (Saffer, 2013) [FU]; a NN/g a descreve como pares de gatilho e resposta (https://www.nngroup.com/articles/microinteractions/) [V].
- **Estados:** hover só com ponteiro fino; foco com 2 px ou mais e mudança de 3:1 ou mais (o alvo AAA do WCAG 2.4.13) [V]; e também ativo, desabilitado, erro e vazio, cada um visível.
- **Carregando:** mantém o rótulo, aparece depois de 150 a 300 ms e fica pelo menos 300 a 500 ms, para não piscar (https://vercel.com/design/guidelines) [FU].
- **Esperas:** nada abaixo de 1 s; esqueleto de 2 a 10 s; barra de progresso acima disso (https://www.nngroup.com/articles/skeleton-screens/) [V].
- **No Atlas,** a espera visível de um painel sob demanda (o menu do celular, o simulador) fica no gatilho (`aria-busy` com as barras de espera, `09-movimento.md`, seção 6.2), e não num esqueleto do painel, que piscaria ao ser trocado pelo diálogo real.

---

## 12. Lista de conferência

1. Nenhuma cor em componente; todo token com nome de função; cada tom redefine os tokens.
2. Paleta de 4 a 6 cores nomeadas, mais os neutros tingidos, em OKLCH, com a origem, o papel e a área de cada uma no `identidade.md`; a paleta oferecida adaptada pelo método da seção 2.1; o matiz do logotipo intocado.
3. A ação e o acento como papéis distintos, com a área no orçamento da página; o mapa de valor desenhado e conferido por `conferir-cor`; toda cor de fora da família com ponte.
4. Contraste medido pela régua em todas as páginas e larguras, pelo WCAG 2.2 AA e pela NBR 17225:2025 (o foco com 3:1 contra o fundo e entre os estados; o componente com 3:1 entre os estados); os gestos com cópia decorativa conferidos à mão.
5. Texto secundário sobre cor tingido do matiz, nunca cinza.
6. Escuro tingido; `color-scheme` e `theme-color` declarados; claro ou escuro escolhido pela cena de uso.
7. A forma escrita no `identidade.md` e seguida em toda caixa visível; raio (ou canto) por hierarquia.
8. Sombras com deslocamento, desfoque e tinta do fundo, saídas da luz da cena; nenhum halo colorido por omissão.
9. Bordas translúcidas; nenhuma borda grossa de acento num lado; nenhum cartão dentro de cartão.
10. Todo degradê com razão, saído da paleta ou da foto, interpolado em OKLab ou OKLCH e sem névoa; as emendas do mapa de valor (seção 9.1), nenhum salto duplo sem motivo; nenhum dos clichês da seção 9 por omissão.
11. Vidro com reserva opaca e contraste remedido; na superfície grande ou sob a rolagem, a régua dos quadros aprovando.
12. Seleção, cursor, barra de rolagem, foco, sublinhado e toque na paleta.

---

## Fontes citadas

- WCAG 2.2: contraste mínimo, contraste não textual e aparência do foco — https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html · https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html
- ABNT NBR 17225:2025, seção 5.11 (lida em 08.11.2026): https://www2.camara.leg.br/a-camara/estruturaadm/gestao-na-camara-dos-deputados/responsabilidade-social-e-ambiental/acessibilidade/pdfs/ABNTNBR17225AcessibilidadeDigitalparaWeb.pdf
- WCAG 3, rascunho de 10.09.2026: https://www.w3.org/TR/wcag-3.0/
- Albers, *Interaction of Color*: https://www.albersfoundation.org/alberses/teaching/interaction-of-color · Itten, resumo de *The Elements of Color*: https://www.olli-dc.org/uploads/PDFs/2024_Spring/599_Miklitsch/599colortheoryweek3handout.pdf
- Material Color Utilities (a harmonização, a temperatura, o quantizador, a faixa rejeitada): https://github.com/material-foundation/material-color-utilities · Leonardo (Adobe): https://github.com/adobe/leonardo · Radix, a escala de 12 degraus: https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale · oklch.com
- CSS Color 4 (a interpolação): https://www.w3.org/TR/css-color-4/ · MDN, `color-interpolation-method`: https://developer.mozilla.org/en-US/docs/Web/CSS/color-interpolation-method · Josh W. Comeau, degradês: https://www.joshwcomeau.com/css/make-beautiful-gradients/
- O estudo de 08.11.2026, com as medidas e o exemplo resolvido: `../estudos/2026-11-08-cor-e-harmonia.md`
- APCA: https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell
- OKLCH (Evil Martians): https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl
- Tailwind, cores: https://tailwindcss.com/docs/colors
- Material, a ciência da cor: https://material.io/blog/science-of-color-design · tema escuro: https://m2.material.io/design/color/dark-theme
- Josh Comeau, sombras: https://www.joshwcomeau.com/css/designing-shadows
- Impeccable (marcas e piso de ofício): https://github.com/pbakaus/impeccable
- Adam Wathan sobre o `bg-indigo-500`: https://x.com/adamwathan/status/1953510802159219096
- MDN e browser-compat-data (`scrollbar-color`, `scrollbar-gutter`, `backdrop-filter`)
