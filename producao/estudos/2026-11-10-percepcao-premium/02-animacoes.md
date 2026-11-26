---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "Estudo para a esteira, parte 2 de \"Percepção premium\" (10.11.2026)."
---

# As 20 regras de animação, os conflitos e os tokens de movimento

> **Estudo para a esteira**, parte 2 de "Percepção premium" (10.11.2026). Pergunta: quais das 20 regras de animação que circulam entre engenheiros de design aumentam a atenção, o valor percebido e a recomendação nos sites do Atlas, em que condição, a que custo, e que tokens de movimento a esteira deve ter para aplicá-las sem simplificar.
>
> **Método.** Cada número foi procurado na fonte e classificado como **especificação** (norma ou comportamento documentado de uma API: WCAG, W3C, a documentação do Motion, o código-fonte de uma biblioteca), **heurística** (sistema de design ou pesquisa publicada: Material 3, Apple, NN/g) ou **opinião** (autor, blog, designer). "Não conferido" quer dizer que a fonte não abriu ou não diz o número. O kit foi lido por busca (`producao/esteira/09-movimento.md`, `15-desempenho.md`, `19-o-padrao-atlas.md`, `22-repertorio.md`, `13-tecnologia-e-estrutura.md`, `qualidade/11-design-e-anti-ia.md` e as habilidades locais `animation-performance`, `review-animations` e `prototype`). Nada no projeto foi alterado além deste arquivo.
>
> **A nota de referência** é a nota Atlas (`../../qualidade/11-design-e-anti-ia.md`, seção 11.8): o júri do Awwwards, com design 40, usabilidade 30, criatividade 20 e conteúdo 10. O desempenho (60 quadros por segundo, `../../esteira/15-desempenho.md`, seção 2.4) e a acessibilidade são portões da régua, e não critérios de nota.
>
> **A origem da lista.** As 20 regras são, palavra por palavra, a narração de um vídeo de Charles Liu no Instagram ("You need a really sharp eye to notice some of these…"), com cerca de 50 s, transcrito pelo SavedThat [2]. O vídeo não cita fonte. Quase todas as regras têm origem anterior, rastreada abaixo regra a regra: Emil Kowalski (animations.dev, Sonner, Vaul, a habilidade `emilkowalski/skill`) [3][4][6], Jakub Krehel [13], Rauno Freiberg [9], Raphael Salaja [8], a Apple [10], o Material [5] e a NN/g [1]. **A lista, como lista, é opinião de autor;** cada número ganha a classificação da sua origem.

---

## 0. A tabela-resumo

| # | Regra | Origem conferida | Tipo de evidência do número | Veredito | Condição | No kit? |
|---|---|---|---|---|---|---|
| 1 | Ease-out for entrances | Kowalski [3][6]; NN/g [1]; Material 3 [5] | Heurística (NN/g, M3); opinião (curva de Kowalski) | **Beneficia** | Toda entrada de interface; a cena da capa segue o roteiro | Sim: `09`, §3 |
| 2 | Dropdowns at 150-250ms | Kowalski, tabela de durações [6][7] | Opinião (cabe na faixa heurística da NN/g, 100–500 ms [1]) | **Beneficia** | Menu ocasional, aberto pelo ponteiro ou pelo toque; 0 ms pelo teclado | Sim, com valor único: `09`, §2 (200 ms) |
| 3 | Stagger list rows by 30ms | Kowalski, 30–80 ms e "teto de 30 ms" [6] | Opinião | **Beneficia com teto**; o número exato é **indiferente** | Lista que entra uma vez; teto total; nunca em lista de uso frequente | Sim, com outro número: `09`, §2 (40–60 ms, 500 ms) |
| 4 | Scale to 0.97 on press | Kowalski [3] | Opinião | **Beneficia** | Todo controle pressionável habilitado; escala pelo tamanho | Sim: `09`, §3; `19`, §6.1 |
| 5 | Stretch moving knobs 12% | Princípio da Disney (squash and stretch) [8]; Studio Nine [16] | **12%: não conferido** (nenhuma fonte primária; bibliotecas usam 1,3× a 1,5×) [17][18] | **Indiferente** no site de marca; **beneficia** em chave e indicador da Agenda e do painel | Só onde há chave, controle segmentado ou indicador que corre | **Lacuna** |
| 6 | Stagger as details settle | Disney (follow through, overlapping action) [8]; Kowalski, `choreograph` [6] | Opinião | **Beneficia** em cena e confirmação | Os detalhes pendurados no assentamento do principal; nada bloqueia | **Lacuna** (só a hierarquia, `09`, §0) |
| 7 | Arcs for object movement | Disney (arcs) [8]; Material, `MaterialArcMotion` [5]; Motion `arc()` [14] | Heurística; especificação da API | **Beneficia** no momento; **piora** na interface cotidiana | Objeto que viaja na diagonal por distância grande | **Lacuna** |
| 8 | Pulse to confirm success | Disney (secondary action) [8]; Kowalski, "laço infinito vira uma vez" [6] | Opinião | **Beneficia** se uma vez; **piora** em laço | Confirmação rara (a reserva feita, o copiado), com texto | Parcial: `09`, §1; `09`, §13.2 |
| 9 | Ease-in-out for moves | Kowalski [6]; Material 3, "standard" [5]; NN/g [1] | Heurística | **Beneficia** | O que começa e termina à vista | Sim: `09`, §3 (com rótulo trocado, ver §5) |
| 10 | Start popovers at 0.95 | Kowalski (0,9–0,97) [3][6] | Opinião | **Beneficia** | Balão e menu; nunca de 0; o diálogo centrado | Sim, em faixa: `09`, §3; `19`, §6.1 |
| 11 | Enter from the trigger | Kowalski, "origin-aware" [3]; Freiberg, consistência espacial [9] | Opinião; especificação da API (Base UI, Radix) | **Beneficia** | Tudo o que nasce de um gatilho; o diálogo é a exceção | Sim: `09`, §3; `09`, §1 |
| 12 | Exit to the trigger | Kowalski, "exit the way it entered" [6] | Opinião | **Beneficia** | O caminho de volta igual ao de ida, mais curto | Parcial: só a entrada está escrita |
| 13 | No bounce on everyday UI | Apple, WWDC23 [10]; Kowalski [6]; Krehel [13] | Heurística (Apple); opinião | **Beneficia** | Quique só depois de um gesto, ou pela matéria da marca | Sim: `09`, §3; `11-anti-ia`, M3 |
| 14 | Don't tween while held | Kowalski, `gestures` [6]; Vaul e Sonner (código) [11][12]; Freiberg [9] | Especificação (código-fonte); opinião | **Beneficia** | Todo valor ligado ao dedo ou ao ponteiro | **Lacuna** (parcial: `09`, §3, molas) |
| 15 | Make exits 20% shorter | NN/g, 300 → 200–250 ms [1]; Material, 300/250 ms [5]; opendesigner [19] | Heurística (17–33%); **20% exato: opinião** | **Beneficia**; 20 ou 25% é **indiferente** | Toda saída de interface | Sim, com outro número: `09`, §2 (~25%) |
| 16 | Overlap old & new states | Disney (overlapping action) [8]; Kowalski, `popLayout` [6] | Opinião; o Material faz o contrário (fade through, limiar 0,35) [5] | **Beneficia** em troca no mesmo lugar | Estados parecidos; sequência quando o recipiente muda nos dois eixos | **Lacuna** (parcial: `09`, §8) |
| 17 | Masks for reveals & colour | Kowalski, receitas de `clip-path` [6] | Opinião; o custo é especificação do navegador | **Beneficia** | Revelação e troca de cor de alto valor; com a régua dos quadros | Parcial: `09`, §5.1; `09`, §13.1 |
| 18 | Crossfade icons + blur | Krehel (0,25, 4 px, mola 0,3 s) [13]; Kowalski (2 px) [3] | Opinião | **Beneficia** | Troca de ícone pouco frequente | Parcial: `09`, §1 e §5.1 (o desfoque de 2 px do copiar) |
| 19 | Rubber band past bounds | Apple (iOS); Kowalski, constante 0,55 [6]; Vaul, `dampenValue` [11] | Opinião (a constante é engenharia reversa); especificação (código do Vaul) | **Beneficia** no gesto próprio; **piora** na rolagem da página | Galeria de deslizar, folha, régua do painel | **Lacuna** no `09` (está na habilidade local, `STANDARDS.md`) |
| 20 | Reuse the same layoutId | Motion, documentação [14] | Especificação da API | **Beneficia com condição**; **piora** na troca de página | Ilha que não roda durante a navegação; o custo do pacote medido | **Lacuna**; contraria a pilha mínima (`13`, §1) |

**Os cinco achados de maior impacto** estão no fim da seção 4 ("O que o kit deve mudar").

---

## 1. As regras, uma a uma

Formato de cada regra: o que é e o princípio; como aplicar; o efeito no site; o custo e o risco; a faixa e o contexto; quando quebrar; o veredito; os números e as fontes; o que o kit já tem; o critério da nota Atlas; os derivados.

---

### 1.1 · Ease-out for entrances

**O que é e o princípio.** O que aparece começa rápido e assenta devagar. É o "slow out" da Disney (*slow in and slow out*) aplicado só ao fim do movimento [8]. Dois motivos: a causalidade (a resposta começa no quadro seguinte ao clique, e não depois de uma rampa) e a atenção (a desaceleração final dá ao olho tempo de prever onde o objeto para) [1]. "`ease-out` at 200ms *feels* faster than `ease-in` at 200ms" [6].

**Como aplicar.**
```css
.menu {
  transition: opacity var(--mov-dur-entrada-m) var(--mov-curva-entrada),
              scale   var(--mov-dur-entrada-m) var(--mov-curva-entrada);
  @starting-style { opacity: 0; scale: var(--mov-escala-entrada-menu); }
}
```
```tsx
<motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.2, ease: curva.entrada }} />
```
Valor de partida: a curva da casa, `cubic-bezier(0.05, 0.7, 0.1, 1)` (Material 3, "emphasized decelerate") [5]; a alternativa mais seca, `cubic-bezier(0.23, 1, 0.32, 1)` (Kowalski) [6]; nos premiados de hotelaria, `cubic-bezier(.16, 1, .3, 1)` (`19-o-padrao-atlas.md`, §6.1, item 10).

**O efeito no site.** A interface parece responder à mão; um menu de 300 ms com ease-in parece mais lento que o mesmo menu com ease-out [3]. É a base da percepção de rapidez num site de comércio local, aberto num Android médio.

**O custo e o risco.** Nenhum de desempenho (a curva não muda o custo do quadro). O risco é de manutenção: curva escrita à mão em cada componente. Na base do kit, a curva de entrada está escrita por extenso em quatro declarações de `producao/base/app/globals.css` (linhas 177, 178, 213 e 228), e não por token, contra a regra de `09`, §3 ("um token por curva, num lugar só"). "Cara de template": a curva padrão do CSS (`ease-out`) é fraca demais e se lê como genérica [3].

**A faixa e o contexto.** Toda entrada de interface. A curva forte pede duração curta (100–300 ms); numa entrada longa de cena (600 ms ou mais), a mesma curva parece um tranco no começo e uma espera no fim, e o roteiro de movimento escolhe outra (`09`, §2, "A interface e a cena"). Por distância: quanto maior o percurso, mais suave a curva no início. No celular, a mesma curva, com a duração menor (seção 3).

**Quando quebrar.** (a) A cena coreografada da capa, pela curva do roteiro; (b) a entrada que acompanha a rolagem (`animation-timeline`): a linha do tempo é a mão de quem rola, e a curva vai no keyframe, mais suave, ou é linear; (c) o que visualiza tempo (o progresso, o segurar para confirmar): linear [6].

**Veredito: beneficia,** em toda entrada de interface.

**Números e fontes.** NN/g: "Most frequently, you'll want to use an ease-out animation" (heurística) [1]. Material 3: `0.05, 0.7, 0.1, 1` "for common, M3-styled animations that enter the screen" (heurística) [5]. Kowalski: `0.23, 1, 0.32, 1` (opinião) [6].

**No kit.** `09`, §3 (a curva de entrada; "nunca `ease-in` sozinho numa entrada"); `19`, §6.1, item 10.

**Nota Atlas.** Usabilidade (a resposta percebida) e design (o acabamento).

**Derivados.**
- **A entrada sem script por `@starting-style`:** o elemento nasce no estado inicial e a transição o leva ao final; funciona sem ilha e é interrompível [7].
- **A contagem de número que desacelera** no fim (o "32" de Quem atende): a mesma curva aplicada ao valor, e não à posição; no kit, `lib/contar.ts` (`13`, regra 5).
- **O aviso que entra pela borda** (`translateY(100%)`, a porcentagem do próprio tamanho, como o Sonner) [7].

---

### 1.2 · Dropdowns at 150-250ms

**O que é e o princípio.** A faixa de duração do menu suspenso e do `select`. O princípio é o tempo de reação: abaixo de ~100 ms o movimento quase não se vê; acima de ~300 ms a interface parece esperar [1][3].

**Como aplicar.** `--mov-dur-entrada-m: 200ms` na mesa, com a curva de entrada; a saída a ~150 ms; a origem no gatilho (regra 11). Com Base UI, `transform-origin: var(--transform-origin)` [3].

**O efeito no site.** O menu do cabeçalho, o seletor de modalidade da Agenda e o filtro da Biblioteca parecem prontos, e não encenados. "A 180ms select animation feels more responsive than a 400ms one" [3].

**O custo e o risco.** Baixo, com `opacity` e `scale`. O risco é aplicar a mesma faixa a tudo: um diálogo de 200 ms parece um estalo; uma dica de 250 ms, preguiçosa.

**A faixa e o contexto.** Dica e balão pequeno: 125–200 ms; menu e `select`: 150–250 ms; diálogo e gaveta: 200–500 ms [6]. Por tamanho: o menu de 8 itens perto do mínimo; o de tela cheia (o menu do celular, no kit) já é painel (300 ms, `09`, §2). Por dispositivo: no toque, o menu suspenso costuma virar folha que sobe da borda, com outra duração (seção 3). Por frequência: aberto pelo teclado, 0 ms (`09`, §2).

**Quando quebrar.** O menu de contexto aberto muitas vezes ao dia (no macOS, aparece sem animação e some com esmaecimento [8]); o menu pelo teclado; a segunda dica de um grupo, que abre sem atraso nem animação (`data-instant` no Base UI) [3].

**Veredito: beneficia,** para o menu ocasional aberto pelo ponteiro ou pelo toque.

**Números e fontes.** 150–250 ms: Kowalski (opinião) [6][7], dentro da faixa da NN/g, 100–500 ms, "~100 ms" para resposta simples e 200–300 ms para mudança grande de tela (heurística) [1]. No Material 3, 150 a 250 ms são os tokens `short3` a `medium1` (heurística) [5].

**No kit.** `09`, §2: "Balão, dica, menu suspenso | 200 ms" (valor único, e não a faixa).

**Nota Atlas.** Usabilidade.

**Derivados.**
- **A dica com atraso só na primeira** (atraso de abertura, depois instantâneo) [3].
- **O menu de contexto: entrada seca, saída esmaecida** (a escolha por frequência de Salaja) [8].
- **O menu do celular que vira folha:** outra duração e outra curva (`--mov-curva-folha`, seção 3).

---

### 1.3 · Stagger list rows by 30ms

**O que é e o princípio.** Cada linha começa 30 ms depois da anterior, e a lista chega como cascata, e não como bloco. É o *follow through and overlapping action* da Disney aplicado a um grupo [8]; ensina a ordem de leitura [27].

**Como aplicar.**
```css
.lista > li {
  animation: entra var(--mov-dur-entrada-s) var(--mov-curva-entrada) both;
  animation-delay: calc(min(var(--i), 6) * var(--mov-passo));  /* --i no HTML do servidor */
}
@keyframes entra { from { opacity: 0; translate: 0 var(--mov-desloca-p); } }
```
```tsx
const pai = { aberto: { transition: { delayChildren: stagger(0.03, { ease: "easeOut" }) } } };
```
`stagger(0.03)` vem de `"motion"` (não existe no `motion/mini`; `13`, §1) [14].

**O efeito no site.** A lista de horários da Agenda e o índice da Biblioteca parecem montados com cuidado; sem escalonamento, "a lit-up Christmas tree" (opinião) [25].

**O custo e o risco.** Desempenho: muitos elementos animando juntos somam camadas; com `opacity` e `translate`, cabe no compositor. Acessibilidade: com movimento reduzido, o grupo aparece junto, sem atraso. Manutenção: o índice (`--i`) precisa vir do servidor, senão o React recalcula. "Cara de template": o mesmo passo uniforme em toda lista é a marca M1 (`11-anti-ia.md`); Kowalski: "Uniform stagger is forbidden… the group moves like a metronome" [6].

**A faixa e o contexto.** Interface: 30 a 80 ms por item, com o total abaixo de ~300 ms; só os primeiros itens escalonam, e o resto chega com o último [6]. Lista longa: o passo encolhe para caber no teto (seção 3). Momento de capa, uma vez por visita: 100 a 150 ms por passo [6]. Por dispositivo: no celular, menos itens à vista, e o teto vale do mesmo jeito. Por frequência: nenhuma cascata em lista aberta muitas vezes ao dia [6].

**Quando quebrar.** (a) A lista de uso frequente (o painel da Agenda, a busca): aparece junto; (b) o recipiente que já entra (o menu que desliza traz os itens prontos: "One entrance per container") [6]; (c) a saída: tudo sai junto [6].

**Veredito: beneficia com teto total;** o número 30 contra 40 ou 50 é **indiferente**.

**Números e fontes.** 30–80 ms e "teto de 30 ms por item ou 300 ms no total" ao reduzir (`remove-animations`): Kowalski, opinião [6]. 20–40 ms: wording.design, opinião [21]. 40–60 ms: Sifen Fisaha, opinião [29]. **O número exato, 30 ms:** opinião de Charles Liu, no limite inferior da faixa de Kowalski [2]. O kit: 40–60 ms, até 500 ms, marcado [NV] ("nenhum sistema de design publica número"), confirmado: nem o Material nem a Apple publicam passo de escalonamento.

**No kit.** `09`, §2 (40–60 ms, 500 ms no total); a nota da habilidade `review-animations` manda não apontar o escalonamento de 40–60 ms como defeito.

**Nota Atlas.** Design (a composição no tempo).

**Derivados.**
- **O teto total,** com o passo calculado: `passo = min(50, teto / (n − 1))`.
- **Só os primeiros seis** escalonam; o sétimo em diante chega com o sexto [6][25].
- **O passo com curva** (`stagger(0.04, { ease: "easeOut" })`): os intervalos encolhem e o grupo parece orgânico [6][14].
- **A grade a partir de uma origem** (`stagger(0.05, { grid: [c, l], from: "center" })`): a onda que nasce do item tocado [14].
- **A palavra a palavra do título** (80 ms por palavra, em Krehel) [13]: é cena, e no kit só fora do elemento do LCP (`09`, §5, item 11).

---

### 1.4 · Scale to 0.97 on press

**O que é e o princípio.** O botão cede 3% ao ser pressionado. É o *squash* da Disney em escala mínima: a peça mostra que recebeu a força [8]; a interface "should feel as if it's listening to the user" [3]. Como `scale()` também escala o rótulo e o ícone, o conjunto se lê como objeto físico [6].

**Como aplicar.**
```css
.botao { transition: scale var(--mov-dur-toque) var(--mov-curva-entrada); }
.botao:not(:disabled, [aria-disabled="true"]):active { scale: var(--mov-escala-pressao-m); }
```
No Tailwind 4: `transition-[scale,background-color] enabled:active:scale-97` (a utilidade escreve a propriedade `scale`, e não `transform`: na lista própria, ela precisa estar presente; `09`, §5, item 9).

**O efeito no site.** O toque parece ouvido, sobretudo no celular, onde não há hover. Barato e quase invisível, soma ao "feel" que o júri chama de acabamento.

**O custo e o risco.** Desempenho nenhum (compositor). Acessibilidade: com movimento reduzido, a escala é deslocamento mínimo; o kit pede que nada se desloque (`09`, §5, item 3), e a resposta passa a ser só a cor. Risco: escalar o desabilitado (Krehel acusa `:active` sem a exclusão de `:disabled`) [13]; escala abaixo de 0,96 parece desenho animado [13].

**A faixa e o contexto.** 0,95 a 0,98 [7]; Krehel não desce de 0,96 [13]. **Por tamanho:** 0,97 num botão de 160 px encolhe 4,8 px; num cartão de 400 px, 12 px, e o cartão parece afundar. A escala sai do tamanho (seção 3: de 0,96 nos pequenos a 0,99 nos grandes). Por dispositivo: no toque, no `pointerdown`, sem atraso, e sem o realce azul do sistema (`19`, §6.1).

**Quando quebrar.** No item de lista de uso frequente e na ação por teclado (nada se anima, `09`, §2); no controle desabilitado; na peça grande, onde a resposta é luz ou cor (`09`, §13.1).

**Veredito: beneficia,** em todo controle pressionável habilitado.

**Números e fontes.** 0,97: Kowalski, "A scale of `0.97` on the `:active` pseudo-class should do the job" (opinião) [3]; 160 ms `ease-out` (opinião) [7]. 0,96 como mínimo: Krehel (opinião) [13]. Em até 100 ms: `19`, §6.1; 120 ms: `09`, §2, a partir do IBM Carbon (heurística).

**No kit.** `09`, §3 ("Ao pressionar, 0,97"); `09`, §5, item 9; `09`, §11; `19`, §6.1, item 2.

**Nota Atlas.** Usabilidade.

**Derivados.**
- **A escala pelo tamanho** (seção 3).
- **A exclusão do desabilitado** (`enabled:active:`).
- **O segurar para confirmar:** a sobreposição que enche em 2 s, linear, enquanto o dedo segura, e volta em 200 ms ao soltar (`clip-path`) [6]; serve ao "Remover de vez" do painel.
- **A tecla:** a mesma resposta de cor no `:focus-visible` + Enter, sem a escala (o teclado não se anima, `09`, §13.1).

---

### 1.5 · Stretch moving knobs 12%

**O que é e o princípio.** A bolinha de uma chave (ou o indicador de um controle segmentado) se alonga enquanto corre e volta à forma ao chegar. É o *squash and stretch* da Disney: a deformação torna visível a velocidade e dá massa ao objeto, com o volume preservado (o que alonga, afina) [8].

**Como aplicar.** Duas técnicas, com custos diferentes:
1. **Por `scaleX`** (compositor), com a origem no lado de chegada; deforma as pontas redondas em ovo [16].
2. **Por duas bordas em molas diferentes** (a da frente rígida, a de trás macia e 30 ms atrás): rígida ~320/30, macia ~150/22 [17]. Com `transform` em dois elementos (as duas metades) ou com `clip-path: inset()`, para não animar `width`.
```tsx
// a chave da Agenda: a bolinha corre com mola; o alongamento sai da velocidade
const x = useSpring(ligado ? curso : 0, { stiffness: 700, damping: 48 });
const v = useVelocity(x);
const scaleX = useTransform(v, [-3000, 0, 3000], [1.12, 1, 1.12]);
```

**O efeito no site.** Num site de marca quase não há chave; no painel da Agenda ("O dia inteiro" numa chave) e num controle segmentado, a peça ganha massa e parece feita à mão.

**O custo e o risco.** `useVelocity` e `useTransform` correm na linha principal a cada quadro [7]; `width` repinta e refaz o leiaute; `scaleX`, não. Acessibilidade: com movimento reduzido, a bolinha salta e só a cor muda [18]. "Cara de template": as chaves elásticas de catálogo (1,5× no meio do curso) [18] leem-se como brinquedo.

**A faixa e o contexto.** Bibliotecas: 1,3× no pico [18], 1,5× no meio do curso [18]; a regra fala em 12%. Numa leitura da Disney para interface, o objeto rígido pede 1 a 5% e o enérgico ~10% (opinião) [28]. Por tamanho: a mesma porcentagem em peça grande vira gelatina; em indicador largo, 3 a 6%. Por dispositivo: só quando o dedo ou o clique move; na tecla, o salto.

**Quando quebrar.** Na marca séria (o tom sereno da saúde, `03-planos.md`, §5.6), alongamento visível contraria a matéria; na lista de opções frequente.

**Veredito: indiferente** no site de marca; **beneficia** no painel e na Agenda, onde há chave e indicador.

**Números e fontes.** **12%: não conferido** (nenhuma fonte primária encontrada; a busca por "12%" em Kowalski, Krehel, Apple e Material voltou vazia). 320/30 e 150/22, 30 ms: Motion Written (opinião) [17]. Largura em vez de escala: Studio Nine (opinião) [16].

**No kit.** **Lacuna.** `09`, §12 trata da matéria e da luz, não da deformação.

**Nota Atlas.** Criatividade (o detalhe próprio) e design.

**Derivados.**
- **A largura real contra o `scaleX`:** as pontas redondas preservadas [16].
- **As duas bordas em molas** [17].
- **O indicador do controle segmentado** (a pílula que corre entre opções, com `layoutId`, regra 20) que se alonga no percurso.
- **O inchaço ao segurar** (a bolinha que engorda sob o dedo antes de correr, como no iOS): não conferido na fonte.

---

### 1.6 · Stagger as details settle

**O que é e o princípio.** O elemento principal chega, e os detalhes (o rótulo, o ícone, as linhas de destaque) aparecem quando ele assenta, e não todos juntos. É o *follow through and overlapping action* e o *secondary action* da Disney [8]: o principal é a mensagem, o detalhe é o acabamento. Kowalski: cada animação de apoio "hooks onto a specific moment of the lead: its start, its impact, or its settle" [6].

**Como aplicar.**
```tsx
// a confirmação da reserva: o selo assenta, depois o texto e o .ics
const [scope, animate] = useAnimate();
await animate("[data-selo]", { scale: [0.9, 1], opacity: [0, 1] }, { duration: 0.3, ease: curva.entrada });
animate("[data-detalhe]", { opacity: [0, 1], y: [4, 0] }, { delay: stagger(0.04), duration: 0.2 });
```
Os acentos "complete as the main shape finishes": `times: [0.7, 0.9]`, o mais importante primeiro e os outros ~40 ms atrás [6]. O assentamento por borda, com `scaleX` e `scaleY` em curvas diferentes [27].

**O efeito no site.** A confirmação da Agenda, a capa e a abertura de cada página ganham um momento composto, com hierarquia (o que o júri lê como direção, e não efeito).

**O custo e o risco.** Desempenho: baixo. Acessibilidade: o conteúdo é legível desde o primeiro quadro (`09`, §5, item 11) e o leitor de tela recebe a confirmação de uma vez (`aria-live`). Risco: a cadeia de `await` que faz esperar ("the user waits for the interface to finish performing") [6].

**A faixa e o contexto.** A cadeia inteira na interface abaixo de ~300 ms; na cena, o roteiro. No celular, a mesma ideia com menos acentos.

**Quando quebrar.** Na ação frequente; quando o detalhe é a informação (o horário reservado aparece com o selo, e não depois).

**Veredito: beneficia** na cena e na confirmação.

**Números e fontes.** `times: [0.7, 0.9]` e ~40 ms: Kowalski, opinião [6].

**No kit.** **Lacuna.** `09`, §0 pede "um momento coreografado por cena, com o ponto focal", sem a mecânica do assentamento.

**Nota Atlas.** Design e criatividade.

**Derivados.**
- **O acento no assentamento** (os traços em volta do ícone, nos últimos ~20%) [6].
- **O assentamento por borda** (a base e a lateral chegam em quadros diferentes) [27].
- **O desenho com causa e efeito:** o quadrado se desenha, depois o visto, que começa um pouco antes de o quadrado fechar [6].

---

### 1.7 · Arcs for object movement

**O que é e o princípio.** O objeto que viaja de um ponto a outro descreve uma curva, e não uma reta. É o *arcs* da Disney: braço e bola não andam em linha reta [8]. Na interface, a reta diagonal parece mecânica; o arco parece lançado.

**Como aplicar.**
```tsx
import { arc } from "motion/react";
<motion.div layoutId="horario" transition={{ layout: { duration: 0.5, path: arc({ strength: 0.6 }) } }} />
```
`arc()` (`strength` 0,5 por padrão; `peak`, `direction`, `rotate`) funciona com `layout` e `layoutId`; **não existe no `motion/mini`** [14]. Sem biblioteca: dois elementos encaixados, o de fora anima `translate` em x com uma curva e o de dentro em y com outra (ease-out em x, ease-in em y).

**O efeito no site.** Um momento: o horário escolhido que voa até o resumo da reserva; a folha do ramo que desce ao rodapé. É criatividade visível.

**O custo e o risco.** O `layout` com `arc()` corre na linha principal [7]; a técnica dos dois elementos fica no compositor. Acessibilidade: com movimento reduzido, a peça aparece no destino, com esmaecimento. Manutenção: "take a lot of experimenting to get right" [8].

**A faixa e o contexto.** Distância grande e diagonal; 400 a 700 ms. Em interface de um eixo (menus, abas), o arco não cabe [8]. No celular, curso menor e arco mais raso.

**Quando quebrar.** Toda a interface cotidiana; o movimento de um eixo; a ação frequente.

**Veredito: beneficia** no momento; **piora** na interface cotidiana.

**Números e fontes.** `strength` 0,5, `peak` 0,5: Motion, especificação da API [14]. `MaterialArcMotion` e os limiares "enter w. arc": Material, heurística [5].

**No kit.** **Lacuna.** O mais perto é `09`, §14 ("o objeto com trajetória não volta pelo mesmo caminho").

**Nota Atlas.** Criatividade.

**Derivados.**
- **O `arc()` do Motion** em `layout` e `layoutId` [14].
- **Os dois eixos em curvas diferentes,** no compositor, sem biblioteca.
- **O item que voa ao destino** (o exemplo "add to basket" do Motion) [14]: na Agenda, o horário até o resumo.
- **A rotação pela tangente** (`rotate: true`): o cartão que inclina no voo [14].

---

### 1.8 · Pulse to confirm success

**O que é e o princípio.** Ao dar certo, a peça pulsa uma vez (um anel que cresce e some, ou uma leve dilatação). É a *secondary action* da Disney: o visto é a mensagem, o pulso o reforça [8].

**Como aplicar.**
```css
.feito::after {
  content: ""; position: absolute; inset: 0; border-radius: inherit;
  box-shadow: 0 0 0 2px var(--cor-acao);
  animation: pulso 500ms var(--mov-curva-entrada) 1 both;
}
@keyframes pulso { from { opacity: .6; scale: 1; } to { opacity: 0; scale: 1.06; } }
@media (prefers-reduced-motion: reduce) { .feito::after { animation: none; } }
```
O anel por `scale` e `opacity` num pseudo-elemento (o `box-shadow` não se anima: ele só existe) e sempre com o texto da confirmação e `aria-live="polite"`.

**O efeito no site.** "Reserva confirmada" ganha peso; a pessoa sabe que deu certo sem ler.

**O custo e o risco.** Barato. Acessibilidade: em laço, vira movimento automático (2.2.2, acima de 5 s, pede pausa) e marca M4; nunca mais de três ciclos por segundo (2.3.1) [15]. Com movimento reduzido, o anel some e fica a mudança de cor e o texto. "Cara de template": o pulso verde em todo sucesso.

**A faixa e o contexto.** Uma vez, 400 a 600 ms, até ~1,06 de escala. Por tamanho: anel proporcional, e não a peça inteira inchando. Por público: na saúde, um pulso só, sereno.

**Quando quebrar.** O sucesso frequente (salvar automático); o erro (que pede outra resposta, o tremor curto [8]); o carregando (o esqueleto, e não o pulso).

**Veredito: beneficia** uma vez, na confirmação rara; **piora** em laço.

**Números e fontes.** Laço infinito → "Run once, or remove the loop": Kowalski, opinião [6]. 1,05 de escala, 100 ms de subida, 400 ms de queda: aerostat-motion, opinião [26]. 5 s: WCAG 2.2.2, especificação [15].

**No kit.** Parcial: `09`, §1 ("o ícone de copiar que vira 'confirmado' só se copiou"); `09`, §13.2 (a resposta à ação útil, Profissional e Completo).

**Nota Atlas.** Usabilidade e conteúdo (a confirmação dita).

**Derivados.**
- **O anel por pseudo-elemento,** uma vez [26].
- **O visto que se desenha** (`stroke-dashoffset`, com `pathLength="100"`) e o pulso no fim [6].
- **A linha que acende uma vez** na régua do painel quando a reserva entra.
- **O anúncio ao leitor de tela** (`aria-live`): obrigatório, e não derivado estético.

---

### 1.9 · Ease-in-out for moves

**O que é e o princípio.** O que já está à vista e vai de um lugar a outro acelera e desacelera. É o *slow in and slow out* completo da Disney [8]: um carro sai do repouso e para [1].

**Como aplicar.** `transition: translate var(--mov-dur-move) var(--mov-curva-move)`, com a duração pela distância (seção 3). Para percurso longo, `--mov-curva-move-longo: cubic-bezier(0.77, 0, 0.175, 1)` [6]. Interrompível: transição, e não keyframe [13], ou mola sem quique.

**O efeito no site.** O indicador da aba, a reordenação, o cursor do seletor parecem físicos e seguros.

**O custo e o risco.** Nenhum de desempenho. A curva forte numa distância curta parece hesitar no início; por isso a duração sai da distância.

**A faixa e o contexto.** 200 a 400 ms; quanto maior o percurso, maior a duração (o Material: "duration should increase as the area/traversal of an animation increases") [5]. No celular, o teto de 300 ms.

**Quando quebrar.** O que é empurrado pelo dedo (regra 14); a mudança de cor (`ease`) [6]; o progresso (linear).

**Veredito: beneficia.**

**Números e fontes.** "Moving / morphing on screen → `ease-in-out`": Kowalski, opinião [6]. Material 3 "Standard", `0.2, 0, 0, 1`, "for utility focused animations that begin and end on screen": heurística [5].

**No kit.** `09`, §3, "Movimento no lugar (mudar de estado) | `cubic-bezier(0.2, 0, 0, 1)` | Material 3, 'emphasized'". **O rótulo está trocado:** na fonte do Material, `0.2, 0, 0, 1` é a "Standard"; a "Emphasized" é um caminho de dois trechos (`M 0,0 C 0.05, 0, 0.133333, 0.06, 0.166666, 0.4 C 0.208333, 0.82, 0.25, 1, 1, 1`), que não cabe num `cubic-bezier` só [5]. O valor está certo; o nome, não.

**Nota Atlas.** Design e usabilidade.

**Derivados.**
- **A duração pela distância** (seção 3).
- **A reordenação por FLIP** (medir, inverter, tocar), à mão ou pelo `layout` do Motion.
- **A mola sem quique,** quando o movimento pode ser interrompido e invertido no meio.

---

### 1.10 · Start popovers at 0.95

**O que é e o princípio.** O balão entra de 95% do tamanho, com a opacidade, e nunca de 0. "Nothing in the real world appears from nothing": um balão vazio ainda tem forma [3].

**Como aplicar.** Balão nativo, sem script:
```css
[popover] {
  transition: opacity var(--mov-dur-entrada-s) var(--mov-curva-entrada),
              scale var(--mov-dur-entrada-s) var(--mov-curva-entrada),
              display var(--mov-dur-entrada-s) allow-discrete, overlay var(--mov-dur-entrada-s) allow-discrete;
  transform-origin: var(--origem, top left);
}
[popover]:not(:popover-open) { opacity: 0; scale: var(--mov-escala-entrada-menu); }
@starting-style { [popover]:popover-open { opacity: 0; scale: var(--mov-escala-entrada-menu); } }
```

**O efeito no site.** A entrada parece crescer do lugar, e não aparecer.

**O custo e o risco.** Nenhum de desempenho. Risco: escala pequena demais na peça grande (0,95 num painel de 600 px salta 30 px).

**A faixa e o contexto.** 0,9 a 0,97 [7]; dica 0,97 (o exemplo de Kowalski) [3], menu 0,95, diálogo 0,96 [25]. Quanto maior a peça, mais perto de 1.

**Quando quebrar.** O diálogo e a folha (entram por deslocamento ou ficam centrados); com movimento reduzido, só a opacidade.

**Veredito: beneficia.**

**Números e fontes.** "Animating from a higher initial scale instead (0.9+)… I'm using an initial scale of 0.93": Kowalski, opinião [3]. 0,96: Denny Pratama e Roboto Studio, opinião [22][25]. O 0,95 da regra: opinião.

**No kit.** `09`, §3 ("a entrada parte de 0,9 ou mais, nunca de 0"); `19`, §6.1, item 10.

**Nota Atlas.** Design.

**Derivados.**
- **O balão nativo** (`popover`, `@starting-style`, `allow-discrete`).
- **A escala pelo tamanho** (seção 3).
- **Opacidade junto, sempre:** a entrada só por escala é marca; só por opacidade, sem escala nem deslocamento, também é acusada [7][19].

---

### 1.11 · Enter from the trigger

**O que é e o princípio.** O que se abre nasce do botão que o abriu (`transform-origin` no gatilho). O princípio é a causalidade espacial: o movimento mostra de onde a coisa veio ("Orientação", `09`, §1) e liga o painel à sua fonte [9].

**Como aplicar.** Base UI e Radix expõem a origem: `transform-origin: var(--transform-origin)` e `var(--radix-dropdown-menu-content-transform-origin)` [3]. À mão: a origem pelo lado do gatilho (`top left` se o menu desce à direita do botão).

**O efeito no site.** "In the aggregate, unseen details become visible, they compound" [3].

**O custo e o risco.** Nenhum. O padrão do CSS é `center`, "wrong in most cases" [3].

**A faixa e o contexto.** Balão, menu, dica, submenu. O diálogo fica centrado (não há botão que o ancore) [7]. No celular, a folha nasce da borda de baixo, que é o gatilho espacial do toque.

**Quando quebrar.** O diálogo; a página que entra.

**Veredito: beneficia.**

**Números e fontes.** Sem número. Kowalski, opinião [3]; a variável da Base UI e da Radix, especificação da API [3].

**No kit.** `09`, §3 ("A origem da transformação fica no gatilho: o menu cresce do botão que o abriu"); `09`, §1; `19`, §6.1, item 10.

**Nota Atlas.** Usabilidade e design.

**Derivados.**
- **A origem calculada pela biblioteca** (Base UI, Radix) [3].
- **O submenu em cascata,** que entra pelo lado do item pai.
- **O menu de tela cheia que se abre do botão** por máscara circular (`clip-path: circle(0 at <x> <y>)` → `circle(150% at …)`): no celular do kit, o menu no oliva. Funde-se com a regra 17.
- **A folha que sobe da borda** no celular, e não do botão: o gatilho é o gesto.

---

### 1.12 · Exit to the trigger

**O que é e o princípio.** O que se fecha volta para onde nasceu. "Exit the way it entered" [6]. A Apple, citada por Kowalski: "If something disappears one way, we expect it to emerge from where it came" (a sessão "Designing Fluid Interfaces", WWDC18: não conferida na fonte primária) [6].

**Como aplicar.** A mesma origem da entrada; a saída mais curta (regra 15); `[data-ending-style]` na Base UI. No Motion, a direção da saída passa por `custom` no `AnimatePresence`, porque a saída lê o estado de quando começa [6].

**O efeito no site.** O caminho de ida e volta ensina onde a coisa mora; o aviso que sobe de baixo e desce ao sair pode ser dispensado pelo mesmo gesto [6].

**O custo e o risco.** Nenhum. Risco: "Don't fade into the center" (a transcrição) [2]: a saída sem origem desfaz a orientação.

**A faixa e o contexto.** 0,75 a 0,8× a entrada. Na saída que a pessoa já decidiu, menos percurso e mais opacidade (a saída sutil: `x: "-70%"` com opacidade e desfoque, e não o percurso todo) [13].

**Quando quebrar.** Depois de escolher um item do menu, a atenção já está no resultado: a saída é só esmaecer, sem viagem (o menu de contexto do macOS) [8].

**Veredito: beneficia.**

**Números e fontes.** Sem número. Kowalski, opinião [6]; Krehel, opinião [13].

**No kit.** Parcial: `09`, §3 fala da entrada; a saída pela origem não está escrita.

**Nota Atlas.** Usabilidade.

**Derivados.**
- **A saída sutil** (percurso parcial, opacidade e desfoque) [13].
- **O aviso que sai pela mesma borda** e se dispensa pelo mesmo gesto (Sonner) [6].
- **A saída sem viagem** depois da escolha [8].

---

### 1.13 · No bounce on everyday UI

**O que é e o princípio.** Na interface do dia a dia, a mola não ultrapassa o destino. O quique diz "força aplicada"; sem força (um clique, uma tecla), ele mente [6]. "When you're not sure, use a spring with bounce 0" [10].

**Como aplicar.** `{ type: "spring", visualDuration: 0.3, bounce: 0 }` no Motion; no CSS, as curvas sem ultrapassagem (nenhum ponto de controle acima de 1). O quique só depois de um gesto: `bounce` de 0 a 0,15 (`19`, §6.1, item 10).

**O efeito no site.** Serenidade e confiança; no nicho de saúde, o quique se lê como brinquedo.

**O custo e o risco.** Nenhum. Risco inverso: a interface parada demais; a mola sem quique ainda tem a cauda viva.

**A faixa e o contexto.** "A small bounce, like around 15%, doesn't feel very bouncy yet… for larger bounce values like 30%, you do start to feel some noticeable bounciness… cautious about using values higher than around 0.4" [10]. Por tamanho: "bounce scales inversely with element size (smaller elements need more bounce to read the same)" [6].

**Quando quebrar.** O fim de um arraste (a folha solta, a galeria arremessada); a matéria da marca que pede (a borracha, o líquido), escrita no roteiro (`09`, §3).

**Veredito: beneficia.**

**Números e fontes.** 15%, 30%, 0,4: Apple, WWDC23, heurística [10]. Krehel: "bounce is always `0`" (opinião) [13]. Kowalski: 0,1–0,3, só no arrastar (opinião) [6].

**No kit.** `09`, §3 ("Nunca quique por omissão"); `11-anti-ia.md`, M3; `19`, §6.1, item 10 (0 a 0,15).

**Nota Atlas.** Design (a coerência da personalidade) e usabilidade.

**Derivados.**
- **O quique só na soltura do gesto** [6].
- **A mola superamortecida** (`bounce` negativo): começa mais rápida e assenta mais devagar, sem ultrapassar; serve à peça grande [10][14].
- **A exceção de matéria,** escrita no roteiro.

---

### 1.14 · Don't tween while held

**O que é e o princípio.** Enquanto o dedo ou o ponteiro segura, a peça segue a mão 1:1, sem transição nem mola no caminho; a animação só começa ao soltar. É a manipulação direta: qualquer atraso faz a peça "trail the finger… like dragging something through syrup" [6]. Freiberg: o gesto fluido é "immediately responsive" [9].

**Como aplicar.**
```tsx
const y = useMotionValue(0);                    // 1:1, sem renderizar o React
onPointerMove: y.set(delta)                      // nenhum `transition` aqui
onPointerUp:   animate(y, destino, { type: "spring", velocity: vel, visualDuration: 0.35, bounce: 0.15 });
```
Sem biblioteca: `transition: none` enquanto arrasta e `transform` escrito direto no elemento, nunca numa variável CSS do pai (a recalculação de estilo de todos os filhos: o Vaul ficou lento acima de ~20 itens) [6][7]. O Vaul põe `transition: 'none'` em cada quadro do arraste [11]; o Sonner, `[data-swiping='true'] { transition: none; }` [12].

**O efeito no site.** A galeria de deslizar, a folha do celular e a régua do painel parecem presas ao dedo: é o "feel" nativo que o celular do comércio local cobra.

**O custo e o risco.** O valor ligado ao dedo corre na linha principal [7]; com `transform` direto e sem `setState`, cabe nos 16,7 ms. Acessibilidade: o arrasto é da pessoa e fica; com movimento reduzido, saem o arremesso e o quique da soltura [6]. Toda ação por arraste tem um caminho por clique e por teclado (WCAG 2.5.7).

**A faixa e o contexto.** Todo gesto. Na mesa, o arraste com o mouse; no toque, `touch-action` certo e captura do ponteiro [7].

**Quando quebrar.** (a) O que só enfeita e segue o ponteiro (a luz sob o cursor): aí a mola suaviza de propósito ("interpolate with `useSpring` rather than tying value directly to mouse position… Only do this when the motion is decorative") [7]; (b) o segurar para confirmar, em que a animação é o tempo (linear) [6].

**Veredito: beneficia.**

**Números e fontes.** 1:1 e "never a spring or a transition" durante o rastreio: Kowalski, opinião [6]. `transition: 'none'` no Vaul e no Sonner: código-fonte, especificação [11][12]. A dispensa por velocidade, `> 0.11` px/ms no Sonner e 0,4 no Vaul: código-fonte [11][12].

**No kit.** **Lacuna.** `09`, §3 diz que as molas "carregam a velocidade do gesto", e `09`, §5, item 12 trata da interrupção; o rastreio 1:1 não está escrito. A habilidade local `STANDARDS.md` tem a captura do ponteiro e a proteção contra vários toques.

**Nota Atlas.** Usabilidade.

**Derivados.**
- **O valor de movimento** (`useMotionValue`) ou o `transform` direto, nunca o estado do React [7].
- **A soltura com a velocidade do gesto** (a mola recebe `velocity`).
- **A dispensa por distância ou velocidade** (um arremesso basta) [6].
- **A luz que segue o ponteiro com atraso** (a exceção decorativa) [7].

---

### 1.15 · Make exits 20% shorter

**O que é e o princípio.** A saída dura menos que a entrada. A atenção já foi para o que vem depois; "Exits are simultaneous, shorter and simpler" [6].

**Como aplicar.** `--mov-dur-saida-*` ≈ 0,75 a 0,8 × `--mov-dur-entrada-*` (seção 3). No Motion, `exit={{ …, transition: { duration: 0.15 } }}`.

**O efeito no site.** O site parece ágil ao fechar.

**O custo e o risco.** Nenhum. Risco: a saída tão curta que vira piscada (abaixo de ~90 ms).

**A faixa e o contexto.** NN/g: 300 de entrada, 200–250 de saída (17 a 33%) [1]; Material, transformação de recipiente: 300 ms de ida e 250 de volta (17%) [5]; opendesigner: "about 20% faster… a 300 ms entrance leaves in 250 ms" (opinião) [19]. A troca de página do kit: 400 ms de entrada.

**Quando quebrar.** A saída que é a informação (o item apagado, o erro que se resolve) [27]; a ação deliberada (segurar para apagar), em que a fase lenta é a do usuário [6].

**Veredito: beneficia;** 20% ou 25% é **indiferente**.

**Números e fontes.** Os 20% exatos: opinião [2][19]. A faixa de 17 a 33%: heurística (NN/g, Material) [1][5].

**No kit.** `09`, §2 ("Saída | ~25% mais curta que a entrada", da NN/g).

**Nota Atlas.** Usabilidade.

**Derivados.**
- **A saída simultânea:** nada de cascata ao fechar [6].
- **A saída sutil** (regra 12) [13].

---

### 1.16 · Overlap old & new states

**O que é e o princípio.** Na troca de um estado por outro no mesmo lugar, o novo começa enquanto o velho sai ("Bring the new state in as the old state leaves", a transcrição) [2]. É o *overlapping action* da Disney [8]: a fila vira um gesto só. "Starting the second move just before the first ends is what turns a queue into one gesture" [6].

**Como aplicar.**
```tsx
<AnimatePresence mode="popLayout" initial={false}>
  <motion.div key={passo} initial={{ opacity: 0, x: 8 * dir }} animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -8 * dir }} transition={{ duration: 0.2, ease: curva.entrada }} />
</AnimatePresence>
```
`popLayout` tira o que sai do leiaute, e os dois animam juntos [6][13]. Sem biblioteca: os dois estados no mesmo `grid-area: 1/1`.

**O efeito no site.** Os passos da Agenda, as abas e o carrossel trocam sem o vão em branco entre um e outro.

**O custo e o risco.** Dois estados ao mesmo tempo dobram as camadas por instantes. Risco: duas vistas ricas se atravessando (o recipiente que muda de largura e de altura) parecem caos; aí, sequência (`mode="wait"`) [6].

**A faixa e o contexto.** Para trocas pequenas, o deslocamento de 8 px com um desfoque leve, em vez do deslize de 110% [6]. Por dispositivo: no celular, o deslize lateral acompanha o gesto de passar.

**Quando quebrar.** O recipiente que muda nos dois eixos [6]; o Material faz o contrário na navegação de topo (o "fade through": o velho some nos primeiros 35%, e o novo cresce de 0,92) [5].

**Veredito: beneficia** na troca no mesmo lugar.

**Números e fontes.** 8 px e desfoque leve: Kowalski, opinião [6]. Limiar 0,35 e escala 0,92: Material, `FadeThroughProvider` e `MaterialFadeThrough`, heurística [5].

**No kit.** **Lacuna** (parcial: `09`, §8 e `15`, §5.15 tratam da troca de página, não do estado no mesmo lugar).

**Nota Atlas.** Design e usabilidade.

**Derivados.**
- **O `popLayout`** [6].
- **A sequência quando o recipiente muda nos dois eixos** (`mode="wait"`) [6].
- **O "fade through" do Material** (0,35 e 0,92), para a troca entre destinos sem relação [5].
- **A vista duplicada** (cópia A só entra; cópia B, absoluta, só sai) [6].

---

### 1.17 · Masks for reveals & colour

**O que é e o princípio.** A revelação por máscara (`clip-path`, `mask`) mostra o conteúdo sem movê-lo; a troca de cor por uma cópia recortada faz a cor "andar" junto do indicador. O princípio é a *staging* da Disney: a máscara dirige o olho [8].

**Como aplicar.**
```css
.revela { clip-path: inset(0 0 100% 0); transition: clip-path 600ms var(--mov-curva-move-longo); }
.revela[data-visivel] { clip-path: inset(0 0 0 0); }
/* a aba: a cópia de cor recortada no lugar da aba ativa */
.abas-ativa { clip-path: inset(0 60% 0 20%); transition: clip-path 250ms var(--mov-curva-move); }
```
[6]. A alternativa mais barata, para texto: a linha num recipiente `overflow: clip` e o texto subindo por `translate` (só compositor).

**O efeito no site.** O premiado usa revelação por máscara; o júri lê como direção. A cor que acompanha o indicador é um detalhe que a base não tem.

**O custo e o risco.** O `clip-path` está no grupo do compositor no Chrome e no Firefox atuais, com suporte desigual [7]; o kit o libera "quando a régua dos quadros aprova no aparelho médio" (`09`, §5, item 1). A máscara sobre imagem grande repinta. Acessibilidade: o conteúdo existe no documento, legível sem a máscara; com movimento reduzido, a revelação é instantânea ou por esmaecimento.

**A faixa e o contexto.** Revelação de cena: 400 a 800 ms; a cor da aba: 200 a 300 ms. No celular, a mesma técnica, medida na régua (CPU 4×).

**Quando quebrar.** Na revelação de toda seção (M1, série); quando a régua dos quadros reprova.

**Veredito: beneficia,** onde é o momento.

**Números e fontes.** Os valores das receitas: Kowalski, opinião [6]. O grupo de custo: Kowalski, a partir do comportamento do Chrome e do Firefox, não conferido nos navegadores [7].

**No kit.** Parcial: `09`, §5, item 1 (o `clip-path` e a `mask` com a régua); `09`, §13.1 ("o preço que se revela por máscara"). A rodada 16 do site usou a revelação "por véu (só transform)", a alternativa barata.

**Nota Atlas.** Design e criatividade.

**Derivados.**
- **A revelação ao rolar** (`inset(0 0 100% 0)` → `inset(0)`) [6], de preferência com `animation-timeline: view()` dentro de `@supports` (`09`, §15.1).
- **A cor da aba pela cópia recortada** [6].
- **O segurar para confirmar** (a sobreposição que enche) [6].
- **O véu que corre** (`translate` de uma camada da cor do fundo): o mesmo efeito, só no compositor.
- **O menu que abre em círculo do botão** (regra 11).

---

### 1.18 · Crossfade icons + blur

**O que é e o princípio.** Na troca de um ícone por outro (copiar → copiado), o que sai encolhe, esmaece e desfoca; o que entra faz o inverso. O desfoque junta os dois estados num só: "Without it, you see two distinct objects" [3].

**Como aplicar.**
```tsx
<AnimatePresence initial={false} mode="popLayout">
  <motion.span key={copiado ? "feito" : "copiar"}
    initial={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
    exit={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
    transition={{ type: "spring", duration: 0.3, bounce: 0 }} />
</AnimatePresence>
```
Sem biblioteca: os dois ícones na mesma célula da grade, `transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)]` [13] (no kit, pelos tokens, sem colchetes: `ease-(--mov-curva-move)`).

**O efeito no site.** A resposta ao "copiar o endereço" e ao "enviar" parece cuidada.

**O custo e o risco.** `filter: blur()` é caro, sobretudo no Safari; abaixo de 20 px [7], e o kit põe o teto em ~10 px. Num ícone de 16 a 24 px, o custo é mínimo (a exceção registrada de 2 px, `09`, §5.1). Com movimento reduzido, só a opacidade [13].

**A faixa e o contexto.** Escala de 0,25, desfoque de 4 px, 300 ms [13]; para a troca de botão inteiro, 2 px [3].

**Quando quebrar.** O ícone de aba e de navegação, e a ação revelada no hover de uma linha: alta frequência, instantâneo [13].

**Veredito: beneficia.**

**Números e fontes.** 0,25, 4 px, mola 0,3 s sem quique, `popLayout`, `initial={false}`: Krehel, opinião [13]. 2 px: Kowalski, opinião [3].

**No kit.** Parcial: `09`, §1 e §5.1 (a exceção de 2 px do ícone de copiar).

**Nota Atlas.** Design.

**Derivados.**
- **A versão sem biblioteca** (os dois na mesma célula) [13].
- **A troca de rótulo do botão** com 2 px de desfoque e a pressão de 0,97 [3].
- **A transformação de formas aparentadas** (o hambúrguer que vira X movendo as linhas, e não esmaecendo) [20].

---

### 1.19 · Rubber band past bounds

**O que é e o princípio.** Arrastado além do limite, o objeto continua a se mover, cada vez menos, e volta ao soltar. "A hard stop reads as 'frozen'; continuous resistance reads as 'responsive, but there's nothing more here'" [6]. É física percebida: as coisas reais freiam antes de parar.

**Como aplicar.**
```ts
// a constante de 0,55, a do iOS por engenharia reversa
const elastico = (excesso: number, dimensao: number, c = 0.55) =>
  (excesso * dimensao * c) / (dimensao + c * Math.abs(excesso));
```
[6]. O Vaul usa `8 * (Math.log(v + 1) - 2)` [11]. No Motion: `drag` com `dragConstraints` e `dragElastic` (0 a 1; o exemplo usa 0,1) [14]; Kowalski sugere ≈ 0,2 [6].

**O efeito no site.** A galeria de deslizar e a folha do celular ganham o "feel" do iOS.

**O custo e o risco.** O valor ligado ao dedo corre na linha principal; com `transform` direto, cabe. Risco: imitar o elástico na rolagem da página (o navegador já o faz no iOS; o falso é sequestro, a marca M8). O teclado não passa do limite.

**A faixa e o contexto.** Só no gesto próprio; a volta com mola curta, sem quique, ou com quique leve (é o fim de um gesto, regra 13). No celular, `overscroll-behavior: contain` nas áreas de rolagem interna, para o elástico do sistema não puxar a página.

**Quando quebrar.** Na rolagem da página; quando o limite precisa ser exato (o valor no controle deslizante pelo teclado).

**Veredito: beneficia** no gesto próprio; **piora** na rolagem da página.

**Números e fontes.** 0,55: a fórmula atribuída ao iOS, opinião (engenharia reversa, sem fonte da Apple) [6]. `dampenValue`: código do Vaul, especificação [11]. `dragElastic` 0,1 no exemplo: Motion [14]; o padrão da biblioteca: não conferido.

**No kit.** **Lacuna** no `09`; a habilidade local `STANDARDS.md` tem "Damping at boundaries" e "Friction over hard stops".

**Nota Atlas.** Usabilidade.

**Derivados.**
- **A fórmula de 0,55** [6] e **o logaritmo do Vaul** [11].
- **O `dragElastic` do Motion** [14].
- **O fim da galeria de deslizar** (`07-composicao.md`, §8) que resiste.
- **A rolagem nativa da página,** sem imitação.

---

### 1.20 · Reuse the same layoutId

**O que é e o princípio.** Dois elementos com o mesmo `layoutId` são o mesmo objeto para o Motion, que anima um até o outro (a aba ativa, o cartão que vira detalhe). É a continuidade: o objeto não some e reaparece; ele vai [14].

**Como aplicar.**
```tsx
{abas.map(a => <button key={a}>{a}{a === ativa && <motion.span layoutId="aba-ativa" />}</button>)}
<AnimatePresence>{aberto && <motion.dialog layoutId="cartao-3" />}</AnimatePresence>
```
A transição usada é a do elemento de destino; `LayoutGroup` sincroniza componentes; `layoutScroll` e `layoutRoot` corrigem o recipiente com rolagem e o fixo [14].

**O efeito no site.** A lista que vira detalhe e o indicador que corre dão a sensação de produto, e não de página.

**O custo e o risco.** **O maior das 20.** (a) O `layout` e o `layoutId` correm na linha principal em toda versão [7]; o indicador de aba do painel da Vercel perdeu quadros porque a página carregava no mesmo instante, e passou a CSS [4][7]. (b) O pacote: o componente `motion` não desce de 43 kB; com `m` e `LazyMotion`, 5 kB mais `domMax` (+38 kB) para ter o `layout` [14]. A pilha do kit usa só o `motion/react-mini` (`useAnimate`, 3,3 kB) e o `stagger` (`13`, §1), e a capa já mede 136,7 kB de script (o "Estado" do `CLAUDE.md`, 04.11.2026). (c) A troca de página a 60 quadros, que o kit mede e reprova (`15`, §2.4). Com movimento reduzido, `reducedMotion="user"` desliga o `layout` e mantém a opacidade [14].

**A faixa e o contexto.** Dentro de uma ilha, num gesto que não coincide com a navegação nem com a hidratação. Na mesa e no celular, medido na régua dos quadros.

**Quando quebrar.** Na troca de página e no indicador que corre enquanto a rota muda (CSS, ou a View Transition do mesmo documento com `view-transition-name`, que o kit descreve em `15`, §5.15); quando o pacote estoura o orçamento.

**Veredito: beneficia com condição;** **piora** na troca de página.

**Números e fontes.** 43 kB, 5 kB, +24 kB (`domAnimation`), +38 kB (`domMax`), 3,3 kB (`useAnimate` mini), 23 kB (híbrido): Motion, especificação [14]. A linha principal: Kowalski, a partir da documentação do Motion [7].

**No kit.** **Lacuna;** contraria a pilha mínima (`13`, §1). `15`, §5.15 registra a saída da View Transition do React pela régua dos quadros.

**Nota Atlas.** Usabilidade (continuidade) e criatividade.

**Derivados.**
- **O indicador de aba por `layoutId`,** fora da navegação; durante a navegação, por CSS (`translate` medido) [4].
- **A lista que vira detalhe** (`AnimatePresence` + `layoutId`).
- **O `layoutId` com arco** (`transition.layout.path: arc()`) [14].
- **A View Transition do mesmo documento** como alternativa sem pacote, com a régua dos quadros (`15`, §5.15).

---

## 2. Os conflitos entre as regras

| # | Conflito | Por que colidem | Como resolver |
|---|---|---|---|
| C1 | **13 No bounce × 19 Rubber band** | O elástico ultrapassa o limite e volta | O elástico é resistência sob o dedo, e não quique; a volta é mola sem ultrapassagem, ou com `bounce` ≤ 0,15 porque houve força (o fim do gesto) [6][10]. O quique continua vedado no que se abre por clique |
| C2 | **13 No bounce × 5 Stretch knobs** | A deformação parece elástica | O alongamento é deformação pela velocidade, e não ultrapassagem do destino; a bolinha chega sem passar. Na marca serena, 3 a 6% e não 12% |
| C3 | **1 Ease-out × 9 Ease-in-out** quando o elemento entra se movendo | O balão que desliza do gatilho; o cartão que voa com `layoutId` | A regra decide pelo ponto de partida: **começa invisível** (fora da tela, opacidade 0) → ease-out; **começa à vista** (o mesmo objeto indo de um lugar a outro) → ease-in-out ou mola sem quique. O `layoutId` é movimento, e não entrada |
| C4 | **1 Ease-out × a saída do kit por aceleração** | Kowalski: "Never `ease-in` on UI" [6]; o kit usa `cubic-bezier(0.3, 0, 0.8, 0.15)` na saída (`09`, §3), e a habilidade local manda não acusá-la | Dois casos: a saída **que sai da tela** (a página, a folha descendo) acelera e é curta (≤ 200 ms), como a NN/g aceita [1]; a saída **que volta ao gatilho à vista** usa a curva de movimento (`0.2, 0, 0, 1`), que começa rápida. Os tokens da seção 3 separam os dois |
| C5 | **8 Pulse × movimento reduzido, 2.2.2 e 2.3.1** | O pulso é escala; em laço, é movimento automático e pode piscar | Uma vez, nunca em laço; com movimento reduzido, só a cor e o texto; nunca mais de 3 ciclos por segundo [15] |
| C6 | **8 Pulse × 13 No bounce** | O pulso cresce além do tamanho | O anel cresce num pseudo-elemento e some: a peça não ultrapassa o destino |
| C7 | **3 Stagger 30 ms × listas longas** | 20 itens × 30 ms = 570 ms | Teto total e passo calculado; só os seis primeiros (seção 3) [6] |
| C8 | **3 Stagger × 2 Dropdowns** | Escalonar as linhas de um menu de 200 ms soma duas entradas | "One entrance per container": o menu entra, os itens vêm com ele [6] |
| C9 | **3 Stagger uniforme × o "uniform stagger is forbidden"** | O mesmo passo em tudo é metrônomo (e a M1 do kit) | O passo com curva (`stagger(…, { ease })`) e o tratamento variado por importância [6] |
| C10 | **3 e 6 Stagger × a leitura no primeiro quadro** | A cascata esconde o título e o lide | O elemento do LCP não espera (`09`, §5, item 11); a cascata só no apoio |
| C11 | **14 Don't tween while held × 4 Scale on press** | A pressão é uma interpolação durante o toque | A pressão é a mudança para um estado fixo ("pressionado"), e não um valor que segue o dedo; a regra 14 vale para o valor contínuo (a posição, o progresso do arraste) |
| C12 | **14 × o segurar para confirmar** | A sobreposição enche enquanto o dedo segura | É tempo, e não posição: linear, e volta rápida ao soltar [6]. Fica |
| C13 | **14 × a luz que segue o ponteiro** | A mola suaviza um valor seguro pela mão | Exceção decorativa: o enfeite pode atrasar; o que se manipula, não [7] |
| C14 | **11 Enter from trigger × o diálogo** | O diálogo não tem gatilho espacial | O diálogo fica centrado [7] |
| C15 | **11 e 12 × 20 layoutId** | O `layoutId` já parte do elemento de origem | Com `layoutId`, a origem é o próprio objeto; não somar `transform-origin` nem escala de entrada |
| C16 | **12 Exit to trigger × 15 Exits shorter** | Voltar ao gatilho em menos tempo pede curva mais rápida | A saída curta com percurso parcial (opacidade e desfoque fazem o resto) [13] |
| C17 | **15 20% × o kit 25%** | Dois números para a mesma regra | Indiferente; a faixa heurística vai de 17 a 33% [1][5]. Fica a faixa 0,75–0,8 (seção 3) |
| C18 | **3 30 ms × o kit 40–60 ms** | Dois números | Indiferente; o kit fica com 40 ms como passo e acrescenta o teto de 300 ms para a interface frequente (seção 3) |
| C19 | **16 Overlap × o "fade through" do Material** | O Material serializa (35%) | Sobreposição na troca no mesmo lugar entre estados parecidos; sequência quando o recipiente muda nos dois eixos ou entre destinos sem relação [5][6] |
| C20 | **18 e 17 (desfoque, máscara) × o compositor e os 60 quadros** | `filter` e `clip-path` não são garantidos no compositor | Desfoque até ~10 px (teto do kit); a régua dos quadros decide, e a medida fica no `decisoes.md` (`09`, §5, item 1) |
| C21 | **20 layoutId × os 60 quadros na navegação e o orçamento de script** | Linha principal; +38 kB | Fora da navegação, em ilha medida; dentro dela, CSS ou View Transition do mesmo documento |
| C22 | **7 Arcs × 9 Ease-in-out** | O arco pede curvas diferentes nos dois eixos | O arco é a soma de duas curvas (x ease-out, y ease-in, ou o `arc()`), e o progresso total segue o ease-in-out |
| C23 | **19 Rubber band × M8** | O elástico na rolagem da página é sequestro | Só no gesto próprio; a rolagem é nativa |
| C24 | **2 Dropdowns × o teclado** | O menu pelo teclado também é menu | 0 ms pelo teclado (`09`, §2); a faixa vale para o ponteiro e o toque |
| C25 | **Toda regra de deslocamento × a folha do celular** | O Vaul usa 500 ms com `0.32, 0.72, 0, 1` [11]; o kit, 300 ms para painel (`09`, §2) | A folha de borda inteira, de 400 a 500 ms com a curva íngreme (parece rápida); a folha pequena flutuante, ~200 ms [6]. **Pede decisão** do condutor (seção 4) |

---

## 3. Os tokens de movimento

**A regra dos tokens.** Faixas por contexto, e não um valor único; um lugar só (`app/movimento.css` e `lib/movimento.ts`), com os nomes da marca (`--mov-*`, como as classes `.mov-passiva` e `.mov-constante` do kit, `09`, §14). Os valores de partida saem das fontes da seção 1; o que é proposta deste estudo vai marcado [I] (inferência).

### 3.1 · A duração, por tipo e por tamanho (mesa, ms)

| Tipo \ tamanho | **P** · até 64 px (ícone, bolinha, dica) | **M** · até 480 px (botão, menu, balão, cartão) | **G** · painel, folha, diálogo | **T** · tela cheia, página |
|---|---|---|---|---|
| **Pressão** (o `:active`) | 100 | 120 | 120 (a peça grande responde em luz) | — |
| **Entrada** | 150 | 200 | 300 | 400 (a troca de página do kit) |
| **Saída** (0,75–0,8 × a entrada) | 110 | 150 | 230 | 300 |
| **Movimento** (de um lugar a outro, à vista) | pela distância (3.2) | pela distância | pela distância | — |
| **Retorno** (o gesto cancelado volta) | mola `retorno` | mola `retorno` | mola `retorno` | — |
| **Confirmação** (uma vez) | 300 (o ícone, regra 18) | 400–600 (o pulso, regra 8) | 400–600 | — |
| **Troca de estado** (cor, rótulo, ícone) | 300 (ícone) | 150–200 (cor, `ease`) | 200 | — |
| **Cena coreografada** | o roteiro de movimento do `identidade.md` (`09`, §2) | | | |

Fontes: NN/g [1], Kowalski [6], Material [5], o kit (`09`, §2). **No celular:** a mesma tabela, com o teto de 300 ms para o que é G e T (`09`, §11, "A transição entre páginas | A mesma, em até 300 ms") e a folha de borda inteira como exceção a decidir (C25). **Pelo teclado:** 0 (`09`, §2). **Com movimento reduzido:** seção 3.6.

### 3.2 · A duração pela distância

Material: "duration should increase as the area/traversal of an animation increases" [5]. Kowalski deriva a duração do salto e a limita (`clamp(0.15s, Δaltura / 500, 0.27s)`) [6]. A proposta [I] usa a raiz da distância, porque o olho percebe a velocidade, e não o tempo, e um percurso quatro vezes maior não pede quatro vezes o tempo:

`t(d) = clamp(120 ms, 100 ms + 6 ms × √d, t_max)`, com `d` em px; `t_max` = 400 ms na mesa e 300 ms no celular; **+40 ms** se a peça cobre mais de metade da tela (a área do Material).

| Distância | 8 px | 24 px | 64 px | 160 px | 400 px | 800 px | 1.440 px |
|---|---|---|---|---|---|---|---|
| Mesa | 120 | 129 | 148 | 176 | 220 | 270 | 328 |
| Celular | 120 | 129 | 148 | 176 | 220 | 270 | 300 |

```ts
export const duracaoPorDistancia = (px: number, celular = false, grande = false) =>
  Math.min(celular ? 300 : 400, Math.max(120, 100 + 6 * Math.sqrt(Math.abs(px)) + (grande ? 40 : 0)));
```

### 3.3 · As curvas, com nome

| Token | Valor | Para quê | Fonte |
|---|---|---|---|
| `--mov-curva-entrada` | `cubic-bezier(0.05, 0.7, 0.1, 1)` | O que aparece | Material 3, "emphasized decelerate" [5]; o kit |
| `--mov-curva-entrada-viva` | `cubic-bezier(0.23, 1, 0.32, 1)` | Entrada curta e seca (≤ 200 ms) | Kowalski [6] |
| `--mov-curva-saida` | `cubic-bezier(0.3, 0, 0.8, 0.15)` | O que sai da tela | Material 3, "emphasized accelerate" [5]; o kit |
| `--mov-curva-recolhe` | `cubic-bezier(0.2, 0, 0, 1)` | O que volta ao gatilho, à vista | Material 3, "standard" [5]; Kowalski (saída em ease-out) [6] |
| `--mov-curva-move` | `cubic-bezier(0.2, 0, 0, 1)` | O que começa e termina à vista | Material 3, "standard" [5] (o kit a chama de "emphasized") |
| `--mov-curva-move-longo` | `cubic-bezier(0.77, 0, 0.175, 1)` | Percurso longo, revelação por máscara | Kowalski [6] |
| `--mov-curva-folha` | `cubic-bezier(0.32, 0.72, 0, 1)` | A folha que sobe da borda | Vaul (Ionic) [11] |
| `--mov-curva-produtivo` | `cubic-bezier(0.2, 0, 0.38, 0.9)` | A tarefa (o painel) | IBM Carbon (o kit, `09`, §3) |
| `--mov-curva-expressivo` | `cubic-bezier(0.4, 0.14, 0.3, 1)` | O momento | IBM Carbon (o kit) |
| `--mov-curva-respira` | `cubic-bezier(0.37, 0, 0.63, 1)` | As passivas que respiram | O kit, `09`, §14 |
| `--mov-curva-assenta` | `cubic-bezier(0.33, 0, 0.2, 1)` | O primeiro trecho do que assenta amortecido | O kit, `09`, §14 |
| `--mov-curva-cor` | `ease` | Hover de cor | Kowalski [6] |
| `--mov-curva-tempo` | `linear` | O tempo que passa (segurar, progresso) | Kowalski [6] |

### 3.4 · As molas (Motion)

Duas famílias: a **perceptual** (`visualDuration` e `bounce`, como a Apple [10]; incorpora a velocidade do gesto interrompido) e a **física** (`stiffness`, `damping`, `mass`; o Motion ignora `bounce` e `duration` quando elas existem) [14]. As do Material vêm em razão de amortecimento (ζ) e rigidez; no Motion, com massa 1, `damping = ζ × 2 × √rigidez` [I, pela física da mola].

| Token | Motion | Origem | Assenta em ~ |
|---|---|---|---|
| `mola.pressao` | `{ type: "spring", visualDuration: 0.15, bounce: 0 }` | [I], na faixa da pressão | 150 ms |
| `mola.icone` | `{ type: "spring", duration: 0.3, bounce: 0 }` | Krehel [13] | 300 ms |
| `mola.pequena` | `{ type: "spring", stiffness: 1400, damping: 67, mass: 1 }` | Material, `motionSpringFastSpatial`, ζ 0,9 [5] | ~120 ms |
| `mola.media` | `{ type: "spring", stiffness: 700, damping: 48, mass: 1 }` | Material, `DefaultSpatial`, ζ 0,9 [5] | ~180 ms |
| `mola.grande` | `{ type: "spring", stiffness: 300, damping: 31, mass: 1 }` | Material, `SlowSpatial`, ζ 0,9 [5] | ~280 ms |
| `mola.efeitoPequeno` | `{ type: "spring", stiffness: 3800, damping: 123 }` | Material, `FastEffects`, ζ 1 (sem ultrapassar: cor, opacidade) [5] | — |
| `mola.efeitoMedio` | `{ type: "spring", stiffness: 1600, damping: 80 }` | Material, `DefaultEffects`, ζ 1 [5] | — |
| `mola.efeitoGrande` | `{ type: "spring", stiffness: 800, damping: 57 }` | Material, `SlowEffects`, ζ 1 [5] | — |
| `mola.retorno` | `{ type: "spring", visualDuration: 0.2, bounce: 0 }` | "Snap-back is fast" [6] | 200 ms |
| `mola.soltura` | `{ type: "spring", visualDuration: 0.35, bounce: 0.15 }` | Só depois de um gesto; 15% "doesn't feel very bouncy yet" [10]; o kit, 0–0,15 | 350 ms |
| `mola.peca` | `{ type: "spring", visualDuration: 0.5, bounce: -0.2 }` | Superamortecida: peça grande sem ultrapassagem [10][14] | 500 ms |

O "assenta em" é estimado [I] pela constante de tempo `1 / (ζ√k)`. **Divergência:** o kit cita para o Material 3 Expressive "amortecimento 0,8 e rigidez 380 para o espaço" (`09`, §3); a documentação dos componentes Android traz 0,9 com 1.400, 700 e 300 [5]. O 0,8/380 não foi conferido.

### 3.5 · As escalas: pressão, entrada, deslocamento, desfoque e escalonamento

| Token | Valor | Regra | Fonte |
|---|---|---|---|
| `--mov-escala-pressao-p` | 0,96 (até 64 px) | O pequeno precisa de mais para se ver | Krehel (mínimo 0,96) [13] |
| `--mov-escala-pressao-m` | 0,97 (65 a 240 px) | O botão | Kowalski [3]; o kit |
| `--mov-escala-pressao-g` | 0,985 (acima de 240 px) | A peça grande não afunda | [I] |
| (a fórmula) | `s = clamp(0.96, 1 − 5 px / maior lado, 0.99)` | Encolher de 2 a 5 px, qualquer que seja o tamanho | [I] |
| `--mov-escala-entrada-dica` | 0,97 | A dica | Kowalski [3] |
| `--mov-escala-entrada-menu` | 0,95 | O balão e o menu | A regra 10; Kowalski (0,9–0,97) [7] |
| `--mov-escala-entrada-dialogo` | 0,96 | O diálogo centrado | [22][25] |
| `--mov-escala-entrada-icone` | 0,25 (com desfoque e opacidade) | A troca de ícone | Krehel [13] |
| `--mov-desloca-p` / `-m` / `-g` | 4 / 8 / 16 px | A subida da entrada; a troca no mesmo lugar | Kowalski e Krehel (8 px) [6][13]; Roboto Studio (16 px) [22] |
| `--mov-desfoque-troca` / `-icone` / teto | 2 / 4 / 10 px | Desfoque animado | Kowalski [3]; Krehel [13]; o kit (~10 px) |
| `--mov-estica` | 1,04 a 1,12 (pela velocidade) | A bolinha que corre | A regra 5 (12%, não conferido); na marca serena, até 1,06 [I] |
| `--mov-passo` | 40 ms | O passo do escalonamento | O kit (40–60 ms); Kowalski (30–80) [6] |
| `--mov-passo-teto-frequente` | 0 ms | A lista de uso diário | Kowalski [6] |
| `--mov-passo-teto-ocasional` | 300 ms no total | O menu ocasional, a lista que entra | Kowalski [6] |
| `--mov-passo-teto-visita` | 500 ms no total | Uma vez por visita | O kit (`09`, §2) |
| `--mov-passo-itens` | 6 | Só os seis primeiros escalonam | Kowalski; Pratama [6][25] |

A conta do escalonamento: `passo = min(--mov-passo, teto / (min(n, 6) − 1))`, com a curva no passo (`stagger(passo, { ease: "easeOut" })`).

### 3.6 · O comportamento com movimento reduzido

O princípio: "fewer and gentler animations, not zero — keep transitions that aid comprehension, remove movement/position changes" [7]; o kit: "nada se desloca, nada some, nada roda sem fim" e "dissolução de até 150 ms" (`09`, §2 e §5, item 3); o Motion com `reducedMotion="user"` desliga o `transform` e o `layout` e mantém a opacidade e a cor [14].

| Tipo | Vira | Some |
|---|---|---|
| Entrada | Dissolução de até 150 ms, sem escala nem deslocamento | — |
| Saída | Dissolução de até 100 ms | — |
| Movimento à vista (aba, reordenação) | Salto ao destino; a cor da aba em dissolução | O percurso |
| `layoutId`, arco | Dissolução entre a origem e o destino | O voo |
| Pressão | A cor do `:active` | A escala |
| Escalonamento | O grupo de uma vez | Todos os atrasos |
| Assentamento dos detalhes | Tudo junto, já no estado final | A cadeia |
| Pulso de confirmação | A cor e o texto | O anel |
| Troca de ícone | Só a opacidade [13] | A escala e o desfoque |
| Máscara (revelação) | Instantânea ou dissolução | O recorte que corre |
| Máscara (cor da aba) | A cor troca no lugar | O recorte que corre |
| Bolinha que estica | A bolinha salta; a cor dissolve [18] | O alongamento e o percurso |
| Arraste 1:1 | **Fica** (é da pessoa) [6] | O arremesso e o quique da soltura |
| Elástico | O limite duro ou a resistência sem volta animada | A volta com mola |
| Passivas, laços | O repouso, parado (`09`, §14) | O laço |

### 3.7 · Em CSS custom properties

```css
/* app/movimento.css — os tokens de movimento (proposta deste estudo; o kit decide) */
:root {
  /* As curvas */
  --mov-curva-entrada: cubic-bezier(0.05, 0.7, 0.1, 1);
  --mov-curva-entrada-viva: cubic-bezier(0.23, 1, 0.32, 1);
  --mov-curva-saida: cubic-bezier(0.3, 0, 0.8, 0.15);
  --mov-curva-recolhe: cubic-bezier(0.2, 0, 0, 1);
  --mov-curva-move: cubic-bezier(0.2, 0, 0, 1);
  --mov-curva-move-longo: cubic-bezier(0.77, 0, 0.175, 1);
  --mov-curva-folha: cubic-bezier(0.32, 0.72, 0, 1);
  --mov-curva-produtivo: cubic-bezier(0.2, 0, 0.38, 0.9);
  --mov-curva-expressivo: cubic-bezier(0.4, 0.14, 0.3, 1);
  --mov-curva-respira: cubic-bezier(0.37, 0, 0.63, 1);
  --mov-curva-assenta: cubic-bezier(0.33, 0, 0.2, 1);

  /* As durações (mesa) */
  --mov-dur-toque: 120ms;
  --mov-dur-entrada-p: 150ms;  --mov-dur-saida-p: 110ms;
  --mov-dur-entrada-m: 200ms;  --mov-dur-saida-m: 150ms;
  --mov-dur-entrada-g: 300ms;  --mov-dur-saida-g: 230ms;
  --mov-dur-pagina: 400ms;     --mov-dur-saida-t: 300ms;
  --mov-dur-icone: 300ms;
  --mov-dur-confirma: 500ms;
  --mov-dur-folha: 300ms;      /* a decidir: 400–500 ms na folha de borda inteira (C25) */

  /* As escalas e os deslocamentos */
  --mov-escala-pressao-p: 0.96; --mov-escala-pressao-m: 0.97; --mov-escala-pressao-g: 0.985;
  --mov-escala-entrada-dica: 0.97; --mov-escala-entrada-menu: 0.95; --mov-escala-entrada-dialogo: 0.96;
  --mov-escala-entrada-icone: 0.25;
  --mov-desloca-p: 4px; --mov-desloca-m: 8px; --mov-desloca-g: 16px;
  --mov-desfoque-troca: 2px; --mov-desfoque-icone: 4px;
  --mov-passo: 40ms;
}
@media (width < 64rem) {
  :root { --mov-dur-entrada-g: 260ms; --mov-dur-pagina: 300ms; --mov-dur-saida-t: 220ms; }
}
@media (prefers-reduced-motion: reduce) {
  :root {
    --mov-escala-pressao-p: 1; --mov-escala-pressao-m: 1; --mov-escala-pressao-g: 1;
    --mov-escala-entrada-dica: 1; --mov-escala-entrada-menu: 1; --mov-escala-entrada-dialogo: 1;
    --mov-escala-entrada-icone: 1;
    --mov-desloca-p: 0px; --mov-desloca-m: 0px; --mov-desloca-g: 0px;
    --mov-desfoque-troca: 0px; --mov-desfoque-icone: 0px;
    --mov-passo: 0ms;
    --mov-dur-entrada-p: 150ms; --mov-dur-entrada-m: 150ms; --mov-dur-entrada-g: 150ms; --mov-dur-pagina: 150ms;
    --mov-dur-saida-p: 100ms; --mov-dur-saida-m: 100ms; --mov-dur-saida-g: 100ms; --mov-dur-saida-t: 100ms;
  }
}
/* No Tailwind 4: as curvas viram utilidades pelo namespace --ease-* do @theme, e as durações
   entram pela variável, sem colchetes: duration-(--mov-dur-entrada-m) ease-(--mov-curva-entrada). */
@theme inline {
  --ease-mov-entrada: var(--mov-curva-entrada);
  --ease-mov-saida: var(--mov-curva-saida);
  --ease-mov-move: var(--mov-curva-move);
}
```

Os componentes leem os tokens (`translate: 0 var(--mov-desloca-m)`, `scale: var(--mov-escala-entrada-menu)`): com movimento reduzido, o mesmo código vira dissolução, sem um segundo bloco por componente. **O cuidado do kit vale:** tokens estáticos na `:root` são lidos uma vez; uma variável escrita a cada quadro num pai recalcula todos os filhos e não pode dirigir um `transform` contínuo [7] (`09`, §5, item 2).

### 3.8 · Em Motion

```ts
// lib/movimento.ts — os mesmos tokens para as ilhas (proposta)
import type { Transition } from "motion/react";

export const curva = {
  entrada: [0.05, 0.7, 0.1, 1],
  entradaViva: [0.23, 1, 0.32, 1],
  saida: [0.3, 0, 0.8, 0.15],
  recolhe: [0.2, 0, 0, 1],
  move: [0.2, 0, 0, 1],
  moveLongo: [0.77, 0, 0.175, 1],
  folha: [0.32, 0.72, 0, 1],
} as const;

export const mola = {
  pressao:      { type: "spring", visualDuration: 0.15, bounce: 0 },
  icone:        { type: "spring", duration: 0.3, bounce: 0 },
  pequena:      { type: "spring", stiffness: 1400, damping: 67, mass: 1 },
  media:        { type: "spring", stiffness: 700,  damping: 48, mass: 1 },
  grande:       { type: "spring", stiffness: 300,  damping: 31, mass: 1 },
  efeitoPequeno:{ type: "spring", stiffness: 3800, damping: 123, mass: 1 },
  efeitoMedio:  { type: "spring", stiffness: 1600, damping: 80, mass: 1 },
  efeitoGrande: { type: "spring", stiffness: 800,  damping: 57, mass: 1 },
  retorno:      { type: "spring", visualDuration: 0.2, bounce: 0 },
  soltura:      { type: "spring", visualDuration: 0.35, bounce: 0.15 }, // só depois de um gesto
  peca:         { type: "spring", visualDuration: 0.5, bounce: -0.2 },
} satisfies Record<string, Transition>;

export const escala = { pressaoP: 0.96, pressaoM: 0.97, pressaoG: 0.985,
  entradaDica: 0.97, entradaMenu: 0.95, entradaDialogo: 0.96, entradaIcone: 0.25 } as const;

export const escalaDePressao = (maiorLado: number) =>
  Math.min(0.99, Math.max(0.96, 1 - 5 / maiorLado));

export const passo = (n: number, teto = 0.3, base = 0.04) =>
  Math.min(base, teto / Math.max(1, Math.min(n, 6) - 1));
```

- **Com o `motion/react-mini`** da pilha (`useAnimate`), as molas entram por `spring` importado de `"motion"`: `animate(el, { transform: "…" }, { type: spring, bounce: 0, duration: 0.3 })` [14]; o `arc()` não existe no mini [14].
- **O movimento reduzido:** `<MotionConfig reducedMotion="user">` na raiz das ilhas (`13`, §10.0) e, onde a troca precisa virar dissolução, `useReducedMotion()` escolhe o par `opacity` em lugar de `x` [14].
- **A curva em CSS a partir da mola:** o Motion gera a transição em CSS (`spring(0.5)` devolve a curva `linear()` com a duração) [14], o que leva a mola a componentes sem ilha.

---

## 4. O que o kit deve mudar (os cinco achados de maior impacto)

1. **Os tokens não existem no código da base.** `09`, §3 manda "um token por curva, num lugar só", e `producao/base/app/globals.css` escreve `cubic-bezier(0.05, 0.7, 0.1, 1)` por extenso em três regras (linhas 177–178, 213 e 228). A seção 3 deste estudo é a proposta: curvas, durações por tamanho e por distância, molas, escalas e o reduzido num lugar só. Sem ela, cada site reinventa os valores e a coerência (o design, 40 da nota) depende de quem escreve.
2. **O gesto 1:1 e o elástico são lacunas** (regras 14 e 19), e são o que separa o celular "premium" do celular "site": a galeria de deslizar, a folha e a régua do painel. Entram em `09`, com o código do Vaul e do Sonner como referência (`transition: none` durante o arraste; a soltura com a velocidade).
3. **O `layoutId` custa mais do que parece** (regra 20): linha principal, +38 kB e conflito com a régua da navegação. A esteira deve dizer onde ele entra (ilha fora da navegação, medida) e qual é a alternativa (CSS, View Transition do mesmo documento).
4. **A coreografia (regras 3, 6 e 16) precisa de teto e de assimetria escritos:** o teto total por frequência, só os seis primeiros, o passo com curva, "uma entrada por recipiente", as saídas simultâneas, o `popLayout` e o assentamento dos detalhes. Hoje o kit tem o passo (40–60 ms) e o total (500 ms), mas não as relações; é aí que a cena ganha hierarquia (design e criatividade, 60 da nota).
5. **Três números a corrigir ou decidir no kit:** o rótulo da curva `0.2, 0, 0, 1` ("emphasized" no kit; "standard" na fonte) [5]; as molas do Material 3 Expressive (0,8/380, não conferido; a fonte Android traz 0,9 com 1.400, 700 e 300) [5]; e a folha do celular (300 ms no kit contra 500 ms no Vaul, C25), que **depende de decisão do condutor**, Matheus Castro Oliveira de Luna Garcia.

**As regras e o peso na nota Atlas.** Usabilidade (30): 1, 2, 4, 8, 11, 12, 14, 15, 19, 20. Design (40): 1, 3, 6, 9, 10, 13, 16, 17, 18. Criatividade (20): 5, 6, 7, 17, 20. Conteúdo (10): 8 (a confirmação dita). Nenhuma regra, sozinha, sobe a nota; elas tiram o desconto do "parece modelo" e dão ao momento de cada página (que o júri premia) um sistema em que se apoiar.

---

## 5. Redundâncias (as fusões)

Os derivados pararam quando o seguinte cabia num item existente. As fusões:

| Fusão | Regras e derivados | Uma regra só |
|---|---|---|
| **A origem nos dois sentidos** | 11 Enter from the trigger + 12 Exit to the trigger + "origin-aware animation" + "Don't fade into the center" (a transcrição) + o menu que abre em círculo do botão (17) | O que nasce de um gatilho nasce dele e volta para ele, mais rápido |
| **A curva pelo papel** | 1 Ease-out for entrances + 9 Ease-in-out for moves + 13 No bounce + a saída por aceleração do kit | A curva sai do ponto de partida (invisível ou à vista) e da força (houve gesto ou não) |
| **A tabela de durações** | 2 Dropdowns at 150-250ms + 15 Exits 20% shorter + a duração pela distância | Uma tabela por tipo e tamanho, com a saída a 0,75–0,8 |
| **A escala de partida e de pressão** | 4 Scale to 0.97 + 10 Start popovers at 0.95 + "never `scale(0)`" | Uma escala pelo papel e pelo tamanho, nunca de 0 |
| **A coreografia por sobreposição** | 3 Stagger list rows + 6 Stagger as details settle + 16 Overlap old & new | O *follow through and overlapping action* da Disney: quem lidera, quem segue, quanto se sobrepõem, com teto |
| **A troca com desfoque** | 18 Crossfade icons + blur + 16 Overlap (o caso do ícone) + o "blur when nothing else works" de Kowalski | A troca no mesmo lugar, com desfoque leve onde dois estados se veriam |
| **O gesto com física** | 14 Don't tween while held + 19 Rubber band + a soltura com velocidade + a dispensa por velocidade | O dedo manda 1:1; o limite resiste; a soltura herda a velocidade |
| **A deformação pela velocidade** | 5 Stretch moving knobs + o indicador do controle segmentado | O *squash and stretch* da Disney, no que corre |
| **O caminho do objeto** | 7 Arcs + 20 layoutId (com `arc()`) | O mesmo objeto vai de um lugar a outro, em curva quando a distância é diagonal |
| **A ação secundária** | 8 Pulse to confirm + o acento no assentamento (6) | O principal é a mensagem; o acento chega no fim, uma vez |

Restam, depois das fusões, **dez ideias** e não vinte: a origem, a curva pelo papel, as durações, as escalas, a coreografia, a troca com desfoque, o gesto com física, a deformação, o caminho do objeto e a ação secundária. A máscara (17) fica à parte, como técnica que serve a várias.

---

## Fontes

Acesso de todas em 10.11.2026, salvo indicação.

1. Page Laubheimer, "Executing UX Animations: Duration and Motion Characteristics", Nielsen Norman Group, 09.02.2020. https://www.nngroup.com/articles/animation-duration/ — **heurística.**
2. Charles Liu, vídeo no Instagram (identificador `DfXKRDQRBS_`), transcrição parcial (~30%) em https://savedthat.app/transcript/instagram/DfXKRDQRBS_ — **opinião.** O vídeo original e a data não foram conferidos.
3. Emil Kowalski, "7 Practical Animation Tips". https://emilkowal.ski/ui/7-practical-animation-tips — **opinião.**
4. Emil Kowalski, "Great Animations". https://emilkowal.ski/ui/great-animations — **opinião.**
5. Material Components for Android, `docs/theming/Motion.md` (as curvas, as 16 durações, as seis molas, `MaterialArcMotion`, a transformação de recipiente) e o código de `FadeThroughProvider.java` (limiar 0,35) e `MaterialFadeThrough.java` (escala 0,92). https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md — **heurística.** A página https://m3.material.io/styles/motion/easing-and-duration/tokens-specs não renderizou em texto: não conferida.
6. `emilkowalski/skill`, commit `715c180` (09.11.2026): `skills/animate/SKILL.md` e `RECIPES.md`, `skills/choreograph/SKILL.md` e `RECIPES.md`, `skills/gestures/SKILL.md`, `skills/remove-animations/SKILL.md`, `skills/apple-design/SKILL.md`. https://github.com/emilkowalski/skill — **opinião.**
7. A cópia local das habilidades de Kowalski no kit (commit `f1090be`, MIT): `producao/claude/skills/review-animations/SKILL.md` e `STANDARDS.md`, `producao/claude/skills/animation-performance/SKILL.md`, `producao/claude/skills/prototype/SKILL.md` — **opinião** (lida no disco).
8. Raphael Salaja, "12 Principles of Animation", 04.08.2025 (a partir de Frank Thomas e Ollie Johnston, *The Illusion of Life*, 1981). https://www.raphaelsalaja.com/library/12-principles-of-animation — **opinião.**
9. Rauno Freiberg, "Invisible Details of Interaction Design", jul. 2023. https://rauno.me/craft/interaction-design — **opinião.**
10. Apple, "Animate with springs", WWDC23, sessão 10158. https://developer.apple.com/videos/play/wwdc2023/10158/ — **heurística.**
11. Vaul, código-fonte: `src/helpers.ts` (`dampenValue`), `src/constants.ts` (0,5 s, `[0.32, 0.72, 0, 1]`, `VELOCITY_THRESHOLD` 0,4, `CLOSE_THRESHOLD` 0,25), `src/index.tsx` (`transition: 'none'` no arraste). https://github.com/emilkowalski/vaul — **especificação** (código).
12. Sonner, código-fonte: `src/styles.css` (`[data-swiping='true'] { transition: none; }`, 400 ms) e `src/index.tsx` (`SWIPE_THRESHOLD` 45, velocidade 0,11, `TIME_BEFORE_UNMOUNT` 200). https://github.com/emilkowalski/sonner — **especificação** (código).
13. Jakub Krehel, "Details that make interfaces feel better", https://jakub.kr/writing/details-that-make-interfaces-feel-better ; "Animating icons", https://jakub.kr/components/animating-icons ; `jakubkrehel/skills`, `skills/better-ui/SKILL.md` e `icon-transitions.md`, https://github.com/jakubkrehel/skills — **opinião.**
14. Motion, documentação: https://motion.dev/docs/react-layout-animations ; https://motion.dev/docs/react-transitions ; https://motion.dev/docs/spring ; https://motion.dev/docs/stagger ; https://motion.dev/docs/arc ; https://motion.dev/docs/react-accessibility ; https://motion.dev/docs/react-drag ; https://motion.dev/docs/react-reduce-bundle-size ; versão no npm: 14.12.0 — **especificação** (da API). A página do `spring()` diz `stiffness` 1 por padrão, `damping` 10, `mass` 1, `bounce` 0,25.
15. W3C, "Understanding SC 2.3.3 Animation from Interactions" e "Understanding SC 2.2.2 Pause, Stop, Hide", WCAG 2.2. https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html ; https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html — **especificação.**
16. Simon Lodge, "Toggle Switch Design, Built Layer by Layer", Studio Nine. https://studionine.agency/insights/the-switch — **opinião.**
17. Motion Written, "Motion Atlas · UI & interaction" (a chave de duas bordas). https://motionwritten.com/atlas/ui/ — **opinião.**
18. movin.design, "Squish" (1,5×), https://movin.design/components/toggles/squish/ ; purrfect ui, "Stretch switch" (1,3×), https://purrfectui.com/components/stretch-switch — **opinião.**
19. Open Designer, "Motion that feels right". https://opendesigner.dev/docs/motion/ — **opinião.**
20. Original Design Studio, "Icon Morph". https://originaldesignstudios.com/learn/icon-morph — **opinião.**
21. wording.design, "Stagger". https://wording.design/stagger — **opinião.**
22. Roboto Studio, "Motion guidelines". https://robotostudio.com/design/motion.md — **opinião.**
23. Apple, Human Interface Guidelines, "Motion". https://developer.apple.com/design/human-interface-guidelines/motion — **não conferido** (a página não renderizou em texto).
24. WWDCNotes, "Animate with springs". https://wwdcnotes.com/documentation/wwdc23-10158-animate-with-springs/ — resumo de [10].
25. Denny Pratama, "11 Motion and Micro-Interaction Patterns Worth Using", 11.09.2026. https://dennypratama.com/blog/motion-micro-interaction-patterns-production-ui-ux — **opinião.**
26. aerostat-motion, `createPulse()` (DeepWiki). https://deepwiki.com/inventhq/aerostat-motion/4.3-createpulse()-success-feedback — **opinião.**
27. mblode, `agent-skills`, `ui-animation/references/choreography.md`. https://github.com/mblode/agent-skills/blob/main/skills/ui-animation/references/choreography.md — **opinião.**
28. Dylan Tarre, `animation-principles`, `skills/11-by-principle-focus/squash-stretch-mastery/SKILL.md`. https://github.com/dylantarre/animation-principles/blob/main/skills/11-by-principle-focus/squash-stretch-mastery/SKILL.md — **opinião.**
29. Sifen Fisaha, "Motion-tuned UI: springs, staggers, and what to never animate", 15.10.2025. https://www.seefun.dev/blog/motion-tuned-ui — **opinião.**

**Do kit,** lidos por busca em 10.11.2026: `producao/esteira/09-movimento.md` (§0, 1, 2, 3, 5, 11, 12, 13, 14, 15); `15-desempenho.md` (§2.4, 5.15); `19-o-padrao-atlas.md` (§6.1); `22-repertorio.md` (§4); `13-tecnologia-e-estrutura.md` (§1, 10.0); `16-acessibilidade.md` (§1, 3.7); `11-anti-ia.md` (M3, M4, M7, M8; §5.11.6); `../qualidade/11-design-e-anti-ia.md` (§11.8); `producao/base/app/globals.css`.

**Números não conferidos:** o 12% da regra 5; o padrão do `dragElastic` do Motion; as molas 0,8/380 do Material 3 Expressive citadas no kit; a frase da Apple sobre o caminho de volta (WWDC18, via [6]); a página de tokens do Material 3 e a HIG de Movimento (não renderizaram); a data do vídeo de Charles Liu.
