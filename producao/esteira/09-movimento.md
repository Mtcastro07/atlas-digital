---
tipo: regra
estado: vigente
atualizado: 2026-11-26
descricao: "Quando algo se move num site do Atlas, por quanto tempo, com que curva, com que critério e com que freio; os gestos e como adaptá-los; o 3D; as transições entre páginas; as receitas de cada técnica; e as lições que custaram caro."
---

# 09 · Movimento

> **Para que serve.** Quando algo se move num site do Atlas, por quanto tempo, com que curva, com que critério e com que freio; os gestos e como adaptá-los; o 3D; as transições entre páginas; as receitas de cada técnica; e as lições que custaram caro. Cada regra traz o objetivo.
>
> **Estado.**
> - **DECIDIDO** (decisões de 30.09 a 03.10.2026): o compositor por padrão, movimento reduzido respeitado. **REVISTO em 08.11.2026, pelo condutor:** a rolagem ligada, a cena presa, a rolagem com inércia e o 3D passam a técnica da direção de arte, em todo plano e em todo nicho (seção 0); o plano decide a quantidade, e não a técnica (seção 4).
> - **RATIFICADO** em 08.10.2026: os tokens de duração e curva, a partir da pesquisa. **Desde 08.11.2026,** eles valem para a interface; a cena coreografada é da direção (seção 2).
> - **DECIDIDO** em 14.10.2026: nenhum efeito em série dentro do site (seção 5, item 13; `20-repeticao-dentro-do-site.md`).
> - **DECIDIDO** em 02.11.2026: as passivas em todo site novo (seção 14). **Revisto em 03.11.2026:** sem cota; a cobertura se mede como aviso.
> - **DECIDIDO** em 03.11.2026, no site do Atlas: o acabamento das passivas e o começo só à vista (seção 14). O "nada preso com animação ligada à rolagem", da mesma rodada, e o "nada ligado à rolagem", de 30.09.2026, nasceram no site do Atlas e **continuam valendo para o site do Atlas**; para os sites de cliente, saíram em 08.11.2026 (seção 0).
>
> - **DECIDIDO** em 10.11.2026, pelo condutor (Matheus Castro Oliveira de Luna Garcia), depois do estudo da percepção premium: os tokens de movimento num lugar só, na base (`app/movimento.css` e `lib/movimento.ts`), com as faixas por tipo, tamanho, distância e aparelho (seção 16); a folha de borda inteira do celular de 400 a 500 ms (seção 2); e os três números corrigidos na fonte (seção 3).
>
> **Atualizado em:** 10.11.2026 (as seções 2, 3 e 16; o estudo: `../estudos/2026-11-10-percepcao-premium/02-animacoes.md`). Antes, 08.11.2026 (a reforma da esteira: as seções 0, 4, 5, 7 e 15 e os freios que empurravam para o seguro). O estudo: `../estudos/2026-11-08-limitadores-e-conducao.md`, seção 4.

---

## 0. A regra: o movimento e o 3D são material da direção de arte

> **DECIDIDO em 08.11.2026,** pelo condutor, Matheus Castro Oliveira de Luna Garcia ("eu não quero que ela seja limitante, pelo contrário, quero que ela seja criativa"; "movimento, rolagem e 3D livres, com critério e ligados à direção de arte"). Substitui, nos sites de cliente, o "nada ligado à rolagem" (30.09.2026), o "nada preso com animação ligada à rolagem" (03.11.2026), a rolagem com inércia vedada (ata v3.0, V: o quadro "DEPENDE DOS SÓCIOS" da seção 5, item 8) e o 3D só no Completo (01 a 08.10.2026). **REVISTO em 08.11.2026, pelo condutor.**

**Regra.** O movimento e o 3D entram onde a direção de arte os desenha e o condutor os aprova, em todo plano e em todo nicho, com qualquer técnica da lista aprovada (`13-tecnologia-e-estrutura.md`, seção 10.0): a animação ligada à rolagem, a cena presa, a rolagem com inércia, a transição de página, o 3D em WebGL, o Rive, o Lottie, o vídeo e o shader. Só quatro coisas limitam:
1. **A acessibilidade** (seção 5, itens 3 e 4; `16-acessibilidade.md`, seção 3.7): a pausa do que se move sozinho por mais de 5 s (WCAG 2.2.2; NBR 17225, 5.15.1); nada pisca mais de três vezes por segundo (WCAG 2.3.1; NBR 17225, 5.15.4); a versão reduzida de cada movimento, com o estado final legível (`prefers-reduced-motion`, o 2.3.3 que a casa adota); o conteúdo e a navegação inteiros sem o movimento, pelo teclado e pelo leitor de tela.
2. **A norma do conselho,** que limita o conteúdo, e não a técnica (o corpo em 3D na nutrição e na medicina; o sensacionalismo).
3. **A privacidade:** o runtime, o WASM, o decodificador, o modelo e a cena servidos do próprio domínio; nada gravado no aparelho.
4. **O desempenho medido** (`15-desempenho.md`): a barreira do travamento, os 60 quadros por segundo, o CLS de 0,05 e o LCP que não depende da cena.

**O critério, que a direção escreve e o crítico confere:**
- **O propósito:** cada movimento tem um papel (seção 1): a resposta, a orientação, a continuidade, a narrativa (a cena que conta o negócio ao rolar) ou o encanto (o momento-assinatura). Sem papel, sai.
- **A origem:** sai do conceito da marca e das referências da direção; uma linguagem de movimento só no site inteiro (os tokens, a curva, a assinatura que atravessa as cenas).
- **A hierarquia:** um momento coreografado por cena, com o ponto focal; o resto responde com o sistema. "Motion should *mean* something": quando "everything floats, parallaxes, and reveals", "nothing matters" (Hon Tran, jurado do Awwwards) [FU].
- **Sem série** (seção 5, item 13).
- **O controle de quem visita:** nada impede ler, rolar, voltar ou sair; a rolagem nunca muda de direção nem salta contra a mão (o sequestro da rolagem, a marca M8).

**Objetivo.** As três técnicas que mais aparecem nos premiados de hoje estavam vetadas no kit: nos 18 Sites do Dia de 20.10 a 08.11.2026 que puderam ser lidos, o GSAP com o ScrollTrigger aparece em 16, o Lenis em 14 e o three.js em 9; nos 372 Sites do Dia de 11.2025 a 11.2026, metade leva a marcação "Animation" e 36% a "3D" [V, pela leitura do código e das marcações; `../estudos/2026-11-08-limitadores-e-conducao.md`, seção 4.1]. A lei pede a pausa, o limite de piscadas e, pela recomendação que a casa adota, a versão reduzida: cumpre-se com elas, e não com o veto (seção 4.2 do estudo). O site da Andreia Meireles saiu "parado" com a esteira de antes (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`, fator 7).

**Como fazer.**
1. **O roteiro de movimento,** no `identidade.md`, ao lado do roteiro de cenas: para cada cena, o que se move, o gatilho (a carga, a rolagem, o ponteiro, o tempo), a técnica, a duração e a curva, a versão de toque, a versão reduzida e o que a pausa para.
2. **O protótipo de movimento** dos momentos principais, em vídeo, vai com a direção de arte à aprovação do condutor, no caderno (`04-direcao-de-arte.md`; `../01-roteiro-da-sessao.md`, etapa 4, N5).
3. **O protótipo de risco** (`../01-roteiro-da-sessao.md`, etapa 4, N5): a peça mais arriscada (a cena presa, o 3D, a inércia) se constrói primeiro, isolada, e se mede antes do resto do site.
4. **As receitas** de cada técnica (seção 15).

**Como conferir.**
- A régua (bloco 2: sem script e com movimento reduzido), a régua dos quadros e o `conferir-pausa`.
- O roteiro de teclado e o do leitor de tela, em cada cena presa e com a inércia ligada (`../qualidade/06-acessibilidade.md`).
- O vídeo a 60 quadros de cada momento, que o crítico de fora assiste (`19-o-padrao-atlas.md`).

**No site do Atlas,** continuam as regras nascidas nele: nada ligado à rolagem salvo as assinaturas decididas (30.09.2026, regra de Gabriel Ribeiro Ota Yida) e nada preso com animação ligada à rolagem (03.11.2026, pedido do condutor para a carta de `/para-quem`).

---

## 1. Para que o movimento serve

| Propósito | O que faz | Exemplo |
|---|---|---|
| **Resposta** | Confirma que a ação aconteceu | O ícone de copiar que vira "confirmado" só se copiou; o botão que cede ao toque |
| **Orientação** | Mostra de onde a coisa veio e para onde foi | O painel que surge do botão que o abriu (Freiberg) |
| **Continuidade** | Liga o antes ao depois | A troca de página com o cabeçalho parado |
| **Encanto** | Raro: o momento-assinatura | A ficha de latão que vira entre as seções da barbearia |

**Regras gerais:**
- **O movimento tem de significar algo.** "Motion should *mean* something"; o movimento sem hierarquia, em que "everything floats, parallaxes, and reveals", faz com que "nothing matters" (Hon Tran, jurado do Awwwards, https://www.hontran.dev/blog/how-to-win-an-awwwards-site-of-the-day) [FU]. Deixe o usuário interromper e nunca o faça esperar pela animação.
- **Um momento orquestrado vale mais que efeitos espalhados.** Esmaecer e subir em toda seção, e transição de hover em todo cartão, são o padrão genérico, que se lê como gerado (skill de design da Anthropic) [V].
- **Um movimento que se repete e o usuário passa a notar** deve diminuir ou sumir (IBM Carbon) [V].
- **Nenhum efeito em série dentro do site** (DECIDIDO em 14.10.2026, pedido do usuário: "o que vejo seria que você está usando eles de forma repetitiva dentro dos sites, parecendo que você está spamando os mesmos componentes"). Cada efeito vale onde é o momento certo; entre sites, repetir um efeito é permitido. A regra, a contagem que a prova e o estudo estão em `20-repeticao-dentro-do-site.md` (seção 5, item 13).

---

## 2. Os tokens de duração (RATIFICADO)

| Ação | Duração | Fonte |
|---|---|---|
| Disparada pelo teclado | **0** (nenhuma animação) | Kowalski: "nunca animar ações iniciadas pelo teclado" [V] |
| Toque e pressão | **120 ms** | Carbon: microinterações de 90 a 120 ms [V] |
| Balão, dica, menu suspenso | **200 ms** | NN/g: 100 a 500 ms; ~100 ms para resposta simples [V] |
| Painel, menu de tela cheia, diálogo | **300 ms** | NN/g: 200 a 300 ms para modal [V]; Kowalski: interface abaixo de 300 ms |
| A folha que sobe da borda, no celular | **De 400 a 500 ms** na folha de borda inteira (o token: 450 ms), com a curva da folha (`0.32, 0.72, 0, 1`), íngreme, que parece rápida; **~200 ms** na folha pequena, flutuante. A exceção ao teto de 300 ms do celular (seção 11). DECIDIDO em 10.11.2026, pelo condutor | Vaul: 500 ms com essa curva [V]; Kowalski (a folha pequena) [V]. O estudo: `../estudos/2026-11-10-percepcao-premium/02-animacoes.md`, conflito C25 |
| Troca de página | **400 ms** | Next.js: deslocamento de 400 ms na receita de transição [V] |
| Entrada da capa e das aberturas | **A coreografia da direção, uma vez por visita;** o título e a ação legíveis e clicáveis desde o primeiro quadro, e o resto que pode ser pulado pela rolagem (até 08.11.2026: "até 600 ms") | NN/g, diretriz 61: "Never animate critical elements of the page, such as the logo, tag line, or main headline" [V]. Se o título se compõe, é legível no primeiro quadro, uma vez só, em até 600 ms e com o texto intacto no documento; no Atlas, só a partir de 1024 px (no celular fica parado, porque o título é o elemento do LCP) |
| Saída | **~25% mais curta que a entrada** | NN/g: saída mais curta (300 de entrada, 200–250 de saída) [V] |
| Escalonamento entre itens | **Na interface, 40 ms por item, com o teto total pela frequência:** 0 na lista de uso diário (o painel, a agenda), 300 ms na ocasional (o menu, a lista que entra) e 500 ms uma vez por visita; **só os seis primeiros itens escalonam** (o sétimo em diante entra com o sexto), e o passo encolhe para caber no teto (`lib/movimento.ts`, `passo()`); na cena, o da coreografia. Até 10.11.2026: "40 a 60 ms por item, até 500 ms no total" | [NV]: nenhum sistema de design publica número. Objetivo: a lista entra como sequência, não como bloco, sem que o último item espere mais que os 500 ms em que o movimento vira "arrasto" (NN/g, abaixo) |
| Com movimento reduzido | **Dissolução de até 150 ms**, nada se desloca | WCAG 2.3.3 [V] |

**A interface e a cena** (desde 08.11.2026). Os tokens desta tabela são da interface: o toque, o menu, o diálogo, a troca de página. A cena coreografada (a capa, a cena presa, a passagem ligada à rolagem) tem a duração e a curva do roteiro de movimento do `identidade.md`, com três freios: o conteúdo legível desde o primeiro quadro, nada que faça esperar para ler ou agir, e a versão reduzida. Os 600 ms da capa e os 500 ms do escalonamento são bons para a interface e cortavam a coreografia que os premiados usam (`../estudos/2026-11-08-limitadores-e-conducao.md`, M-07). **REVISTO em 08.11.2026, pelo condutor.**

**Os tokens e a partitura da cena** (desde 10.11.2026). A cena tem tokens próprios em `app/movimento.css`, valores de partida que a direção sobrescreve no roteiro de movimento: `--cena-curva-marca` (a curva da marca, com nome; de partida, a expressiva), `--cena-dur-batida` (700 ms, de 600 a 900), `--cena-dur-abertura` (1.200 ms, de 900 a 1.400), `--cena-passo` (100 ms, de 80 a 120), `--cena-sobreposicao` (0,3) e `--cena-teto-interface` (900 ms na mesa e 700 no celular: a peça de interface declarada como cena). Com movimento reduzido, a batida, a abertura e o passo vão a 0 e a cena fica no estado final [I: ponto de partida, a ajustar pelo olho do condutor e pela régua]. A coreografia é dado, e não código solto: a partitura (as batidas, com o início, o alvo, a curva, a duração, as propriedades e o reduzido de cada uma) se escreve no `identidade.md` e em `lib/cenas/<cena>.ts`, no tipo `Cena` de `lib/cena.ts`; `validarCena` confere o LCP que não parte de opacidade 0, o teto, as curvas dos tokens e o reduzido de cada batida, e `paraWaapi` (a Web Animations API) ou `paraLinhaDoTempo` (a linha do tempo do GSAP, quando o site o tem) a tocam. O que se aprovou no protótipo da N5 é o arquivo que a N6 importa.

**Objetivo.** Duração é a diferença entre parecer responsivo e parecer lento: um menu de 180 ms parece mais rápido que um de 400 ms (Kowalski). A 500 ms, o movimento de interface já é "um arrasto" (NN/g).

**As faixas das referências** [V]: IBM Carbon, de 70 a 700 ms (microinterações de 90 a 120 ms; movimento "produtivo" para tarefas e "expressivo" para os grandes momentos; a duração cresce com a distância percorrida); Material 3, de 50 a 1.000 ms; NN/g, de 100 a 500 ms (~100 ms para resposta; saída mais curta que a entrada); Kowalski, movimento de interface abaixo de 300 ms. A Apple não publica números.

**No site do Atlas, as entradas e a troca de página passam disso:**
- o título que se compõe linha a linha mais a tarja chega a ~1,1 s;
- a capa da barbearia termina em ~2,2 s;
- a troca de página leva 300 ms de saída (a página que sai se apaga subindo 14 px) e 700 ms de entrada (a que entra chega de 22 px, depois de 160 ms de atraso), e a abertura dela se compõe linha a linha (`web/app/movimento.css`, no repositório do Atlas). A transição entre documentos do navegador (`@view-transition`) funciona no Chrome 126+ e no Safari 18.2+, não no Firefox [V] (`13-tecnologia-e-estrutura.md`, seção 9.3).

São divergências registradas para decisão, não modelo a seguir. Entre 14 e 16.10.2026, as aberturas internas do Atlas deixaram de se compor linha a linha, a tarja saiu e o brilho do selo "Recomendado" também: cada página ganhou o seu momento (`20-repeticao-dentro-do-site.md`, seção 4.2).

**Outras durações do Atlas**, para confrontar com os tokens (especificação do site, seção 5, no repositório do Atlas):
- o cursor do seletor (a escolha do demonstrativo) desliza em 450 ms;
- o total do montador conta do valor anterior ao novo em 420 ms;
- na troca de aparelho do simulador, o conteúdo some em 140 ms e uma casca vai da forma antiga à nova em até 72% de 580 ms, desacelerando (~0,7 s no total); com movimento reduzido, a troca é seca;
- no ambiente contínuo: os meridianos da esfera dão uma volta em 16 s; a faixa de nichos corre em 60 s; o globo de O Atlas dá uma volta em 36 s; o halo da esfera pulsa em 8 s; o reflexo da chamada final passa a cada 8 s; o brilho do selo "Recomendado" passa a cada 3 s.

---

## 3. As curvas

| Uso | Curva | Fonte |
|---|---|---|
| Movimento no lugar (mudar de estado; o que começa e termina à vista) | `cubic-bezier(0.2, 0, 0, 1)` | Material 3, "standard" [V] (corrigido em 10.11.2026: o kit a chamava de "emphasized") |
| Entrada (algo aparece) | `cubic-bezier(0.05, 0.7, 0.1, 1)` | Material 3, "emphasized decelerate" [V] |
| Saída (algo some) | `cubic-bezier(0.3, 0, 0.8, 0.15)` | Material 3, "emphasized accelerate" [V] |
| Tarefa, produtivo | `cubic-bezier(0.2, 0, 0.38, 0.9)` | IBM Carbon, "standard productive" [V] |
| Momento expressivo | `cubic-bezier(0.4, 0.14, 0.3, 1)` | IBM Carbon, "standard expressive" [V] |

**Regras:**
- **Nunca `ease-in` sozinho numa entrada,** porque começa devagar e parece atrasado.
- **Nunca quique por omissão** ("bounce", "elastic"): lê-se como datado e é marca de IA quando vem sem motivo. Entra quando a matéria da marca o pede (a borracha, o líquido, o personagem), escrito no roteiro de movimento. Por padrão, os objetos desaceleram.
- **Escala:** a entrada parte de 0,9 ou mais, nunca de 0 — o objeto "cresce do nada". Ao pressionar, 0,97 (Kowalski) [V].
- **A origem da transformação** fica no gatilho: o menu cresce do botão que o abriu.

**A curva sai do ponto de partida** (desde 10.11.2026). O que **começa invisível** (fora da tela, opacidade 0) entra pela curva de entrada; o que **começa e termina à vista** (o mesmo objeto indo de um lugar a outro, a aba, o `layoutId`) se move pela curva padrão ou por mola sem quique; o que **sai da tela** acelera e é curto (até 200 ms); o que **volta ao gatilho, à vista,** usa a curva padrão, que começa rápida. É a solução dos conflitos entre "ease-out nas entradas" e "ease-in-out nos movimentos" (`../estudos/2026-11-10-percepcao-premium/02-animacoes.md`, seção 2, C3 e C4).

**Molas.** Para arrastar e para painéis, porque carregam a velocidade do gesto (Motion) [V]. O Material 3 usa a razão de amortecimento 0,9 para o espaço, com a rigidez de 1.400 (pequena), 700 (padrão) e 300 (lenta), e 1,0 (sem ultrapassar) para a opacidade e a cor [V] (a documentação dos componentes Android; com massa 1, o `damping` do Motion é ζ × 2 × √rigidez: 67, 48 e 31). Corrigido em 10.11.2026: o kit citava "amortecimento 0,8 e rigidez 380", sem conferência na fonte. As molas da casa, em `lib/movimento.ts`: a de retorno, sem quique; a de soltura, com `bounce` de até 0,15, só depois de um gesto, nunca num clique; a da peça grande, superamortecida.

**No código:** um token por curva, num lugar só, nunca a curva escrita à mão em cada componente. **Desde 10.11.2026, a base traz o lugar:** `app/movimento.css` (as curvas, as durações, as escalas, os deslocamentos e o reduzido, com as utilidades `ease-mov-*` do Tailwind) e `lib/movimento.ts` (os mesmos valores para as ilhas, com as molas); o `testes/movimento.test.ts` falha se um CSS de `app/` escrever `cubic-bezier(` fora dele (seção 16). Curva nova da marca entra no `movimento.css`, com o nome dela. No Atlas, `ease-atlas` — `cubic-bezier(0.22, 1, 0.36, 1)` — é a curva da casa.

**Exceção registrada no Atlas:** a curva `--ease-mola`, `cubic-bezier(0.34, 1.4, 0.5, 1)`, ultrapassa o destino (1,4) e volta. É um quique leve, usado até 16.10.2026 no botão magnético e nos marcadores numerados sobre as telas da vitrine (`web/app/vidro.css`); desde então, o Atlas não a usa, e o token fica no CSS global pelo botão magnético da barbearia. Num site novo, ultrapassagem só em mola de arrasto, que carrega a velocidade do gesto.

---

## 4. O que o plano muda: a quantidade, nunca a técnica

**O toque Atlas é de todo plano** (DECIDIDO em 09.10.2026, pedido do usuário em 09.10.2026: "nossos clientes querem sites tão trabalhados como o Atlas, independente do plano, apenas restringindo algumas coisas para manter a hierarquia, mas ainda assim, ter nosso toque de qualidade"). Em todo site de marca, de qualquer plano: a página em cenas, o campo de cor da marca, a tipografia de exibição, a matéria, a luz e a profundidade, a imagem construída, os efeitos da identidade (seção 12), a assinatura da capa em movimento (o ambiente pausável, como a esfera e o globo do Atlas), a inclinação e o relevo sob o ponteiro, o vidro onde ele serve à leitura, a entrada orquestrada, as transições entre páginas e o detalhe (`19-o-padrao-atlas.md`). A lista diz o que o site tem, não onde se aplica: cada item entra onde é o momento certo, e nenhum em toda seção, todo cartão ou toda ação (seção 5, item 13).

**O plano decide a quantidade de trabalho sob medida, e nunca a técnica** (DECIDIDO em 08.11.2026, pelo condutor; `../estudos/2026-11-08-limitadores-e-conducao.md`, M-04). A rolagem ligada, a cena presa, a inércia, o 3D, o Rive, o Lottie e o vídeo são técnicas da direção em todo plano (seção 0). **O plano muda só o que está nesta tabela:**

| O que o plano muda | [E] | [P] | [C] |
|---|---|---|---|
| As cenas com movimento sob medida na página inicial (rolagem ligada, cena presa, 3D, Rive, Lottie, vídeo) | Até duas | Até quatro | Sem limite |
| A peça-assinatura sob medida (`14-funcionalidades/08-peca-assinatura.md`) | — | — | ✓ |
| O estado ao vivo e a resposta à ação útil (copiar, espera) | — | ✓ | ✓ |
| A galeria de deslizar | — | ✓ | ✓ |
| As funcionalidades do ofício (`03-planos.md`) | — | Uma | Duas |
| As páginas | Até três | Até seis | Sem limite |

Os números de cenas são ponto de partida comercial, a confirmar pelos sócios (o quadro abaixo); as páginas seguem `03-planos.md`.

> **DEPENDE DOS SÓCIOS.** A ata v3.0, IV.2.1, "O que cada plano entrega", linha "Movimento", diz: "Revelação e transições" (Essencial); "Galeria, vidro e navegação viva" (Profissional); "Camada completa" (Completo) (RATIFICADO em 08.10.2026). A tabela acima é a regra da esteira desde 08.11.2026, por decisão do condutor, e a proposta para a ata está no estudo (`../estudos/2026-11-08-limitadores-e-conducao.md`, seção 7.2). **Até a revisão da ata pelos sócios, vale o texto da ata nos contratos em curso.**

**Cada plano vem inteiro** (DECIDIDO em 08.10.2026, à noite, pedido do usuário: "senti falta de efeitos e derivados... respeitando a hierarquia"). O toque Atlas e a coluna do plano são o que ele **entrega**, não um teto a evitar: um Completo sem cena coreografada nem peça-assinatura, ou um Essencial sem a assinatura em movimento e a luz da marca, não cumpre o plano. Nos nichos de saúde e de escuta, a camada é a mesma, no tom sereno (`03-planos.md`, seção 5.6).

**Objetivo.** A diferença que o cliente compra ao subir continua visível: mais páginas, mais cenas coreografadas, a peça-assinatura sob medida, as funcionalidades e a fotografia. Até 08.11.2026, a hierarquia era por técnica (o 3D e a cena ligada à rolagem só no Completo; o gesto de cima que não descia), e tirava do Essencial e do Profissional as ferramentas dos premiados. **REVISTO em 08.11.2026, pelo condutor.**

---

## 5. O freio: o que todo movimento respeita

1. **O compositor por padrão:** `transform`, `opacity`, `translate`, `rotate` e `scale`. O resto (`filter`, `clip-path`, `mask`, a variável registrada, `stroke-dashoffset`, o `d` do SVG, `font-variation-settings`, `background-position` e o canvas 2D) entra quando a régua dos quadros aprova, com a medida no `decisoes.md` (`15-desempenho.md`, seção 5.7; desde 10.11.2026).
   - **Objetivo:** são as propriedades que o navegador anima sem refazer o leiaute nem repintar, no compositor ("Stick to transform and opacity changes for your animations", web.dev; tabela de Perry) [V]. `filter` e `clip-path` também ficam no compositor quando suaves; desfoque grande (mais de ~10 px) é caro. Até 08.11.2026, a regra era "só `transform` e `opacity`", escrita como veto; o veto proibia o que a medida aprovaria. **REVISTO em 08.11.2026, pelo condutor.**
   - **Exceção registrada:** o desfoque de 2 px do ícone de copiar, num elemento de 16 px.
2. **Nenhum script repinta nem refaz o leiaute a cada quadro.** O script que escreve `transform` ou `opacity` (o GSAP, o Motion), a posição da rolagem (o Lenis) ou os uniformes do WebGL (o three.js) é permitido, com a régua dos quadros aprovando.
   - **Objetivo:** a regra veda o que de fato custou, e não as bibliotecas que escrevem a cada quadro o que fica no compositor. A primeira versão da onda do Spell UI movia o degradê por script a cada quadro. Com CPU 20×, custou 716 ms de linha principal e atrasou o LCP da capa em 0,26 s (de 2,07 para 2,33 s de mediana, em 7 execuções); refeita só com `transform`, a diferença sumiu.
   - **Se uma variável CSS precisa animar,** registra-se com `@property` e `inherits: false` (variável animada sem registro força repintura) [V].
3. **Movimento reduzido** (`prefers-reduced-motion: reduce`): nada se desloca, nada some, nada roda sem fim. A régua acusa animação infinita rodando com movimento reduzido. **Cada técnica tem a sua versão reduzida** (seção 15): a rolagem ligada mostra o estado final; a cena presa se solta, com as partes empilhadas; a inércia se desliga; o 3D fica na pose final, parado; o Rive e o Lottie, no quadro final; o vídeo, no pôster. É a recomendação 5.15.2 da NBR 17225 (o 2.3.3 do WCAG), que a casa adota em todo site por ordem do condutor [V].
4. **Pausa para o que se move sozinho** por mais de 5 segundos (WCAG 2.2.2; NBR 17225, 5.15.1, requisito) [V]. A pausa para também o laço do WebGL, o Rive, o Lottie e o vídeo.
   - **Como o Atlas faz:** um botão no cabeçalho (`ControleDoMovimento`) põe a classe `ambiente-pausado` na `<html>`, e os elementos de ambiente marcados com `data-ambiente` param.
   - **Disponibilidade:** o botão só aparece com script e sem movimento reduzido; sem eles, não há o que pausar.
5. **Parado fora da tela.** Um `IntersectionObserver` marca `data-visivel` e `data-fora` em cada `[data-ambiente]`. O ambiente só roda visível, e o que nasce abaixo da dobra só começa ao entrar na tela.
6. **A entrada uma vez por visita.** Um script mínimo no `<head>` marca `.js` (há script) e `.ja-aberto` quando a navegação é recarga ou volta pelo histórico (`performance.getEntriesByType("navigation")[0].type`). Com `.ja-aberto`, a entrada não se repete.
   - **Objetivo:** recarregar e ver a coreografia de novo é irritante.
   - **Sem gravar nada:** a classe resolve sem cookie nem armazenamento.
   - **A classe vale só para a página da carga.** Posta uma vez no `<html>`, ela dura o documento inteiro: depois de uma recarga, as páginas seguintes da navegação interna também perdem a entrada (achado de 03.10.2026, corrigido no Atlas entre 14 e 16.10.2026). A ilha que acompanha o caminho (`usePathname`) a retira na primeira troca de página.
7. **A rolagem ligada e a cena presa** (desde 08.11.2026, em todo plano): entram onde o roteiro de movimento as põe, pelas receitas da seção 15 (a animação ligada, 15.1; a cena presa, 15.2), com a rolagem nativa, a versão reduzida no estado final e o conteúdo legível sem elas. A assinatura que atravessa as cenas, como a ficha da barbearia, que troca de metal, de forma e de lado, é o modelo. O que continua vedado é o sequestro da rolagem (M8): mudar a direção ou a velocidade, saltar de seção à força ou prender sem saída.
   - **A peça presa com animação ligada à rolagem** (vedada de 03.11 a 08.11.2026, a partir de um pedido para a carta de `/para-quem` do site do Atlas) entra pela seção 15.2. **No site do Atlas, a decisão de 03.11.2026 continua:** na mesa, a carta de `/para-quem` fica parada ao lado do título, e os bairros acendem um de cada vez, num ciclo de 12 s (`app/paginas/para-quem.css`, "a leitura"). O percurso preso da odontologia de exemplo volta a ser referência de estudo.
   - **O que fica preso sem animação, quando ajuda a ler, fica:** o resumo da conta ao lado do formulário (`app/paginas/orcamento.css`, `.orc-conta`) e o cabeçalho de uma tabela longa (`app/paginas/planos.css`, `.vd-tabela-chave`).
   - **Respondem à direção ou ao tom, e não à posição:** o cabeçalho, que recolhe ao rolar para baixo (abaixo de 1024 px, depois de 280 px) e troca de vidro conforme o que passa por trás; o atalho do WhatsApp do Atlas e o botão flutuante da nutrição, que acompanham a direção. A esfera da capa e o giro do globo seguem as regras do ambiente (itens 4 e 5).
   - **Objetivo:** a rolagem ligada é a alavanca dos premiados (o GSAP com o ScrollTrigger em 16 de 18 Sites do Dia lidos entre 20.10 e 08.11.2026), e o WCAG 2.3.3 pede que ela se possa desligar, o que a versão reduzida cumpre [V]. O que desorienta é o sequestro da rolagem, sobretudo no celular ("The majority of our study participants were at least mildly disoriented by scrolljacking", e ele foi "best tolerated when they were used to progressively disclose relevant information": NN/g, "Scrolljacking 101", https://www.nngroup.com/articles/scrolljacking-101/) [V]: por isso a M8. Até 08.10.2026 a regra abria mão dessa alavanca em todo plano; de 08.10 a 08.11.2026, ela foi só do Completo; desde então, é de todo plano. **REVISTO em 08.11.2026, pelo condutor.**
   - **O desempenho:** a animação ligada à rolagem por CSS (`animation-timeline`) roda fora da linha principal e é Baseline desde o Firefox 159, de 27.10.2026 (Chrome 115, Safari 26) [V].
   - **`animation-timeline`** só dentro de `@supports (animation-timeline: scroll())`. Sem a guarda, o navegador sem suporte descarta a linha do tempo e dispara a animação inteira na carga, numa piscada de conteúdo.
8. **Rolagem com inércia:** opção da direção de arte, desde 08.11.2026, nas condições da seção 15.3, que é a regra única (só na mesa com ponteiro fino, o movimento reduzido sem suavização, as âncoras, a busca na página, o teclado, o foco e as áreas de rolagem interna; a lista inteira e o teste que decide estão lá). Entra quando a marca pede o peso da rolagem (o luxo, a hospitalidade, a cena longa), e não por omissão.
   - **Objetivo:** o veto nasceu na ata v2.0, de 28.08.2026, quando o site era um HTML de arquivo único, sem npm, e foi mantido por uma medida de segmento (na pesquisa de setembro, 0 de 5 barbearias e 0 de 6 advocacias a usavam, contra 8 de 11 imobiliárias de luxo), e não por um defeito medido nos sites do Atlas. Entre os seis premiados medidos pelo kit em 07.10.2026, quatro usam o Lenis (`12-inspiracao-e-referencias.md`, seção 4); nos Sites do Dia lidos de 20.10 a 08.11.2026, 14 de 18 [V]. A medida de segmento diz onde ela é esperada; não a veda. **REVISTO em 08.11.2026, pelo condutor.**
   - **Os limites técnicos do Lenis:** respeita o movimento reduzido (a suavização se desliga, por padrão, desde a 1.3.26), mas não tem suporte ao `scroll-snap` do CSS (pede o pacote `lenis/snap`), fica limitado a 60 quadros por segundo no Safari (30 no modo de baixo consumo) e, por padrão, impede as âncoras durante a rolagem (`anchors: true` as libera); a issue 107, aberta desde 2023, relata a rolagem nativa (a barra e o teclado) bloqueada durante a inércia (https://github.com/darkroomengineering/lenis) [V]. Por isso o teste da seção 15.3 decide, site a site.

   > **DEPENDE DOS SÓCIOS.** A ata v3.0, V, diz: "Rolagem com inércia | Descartada em definitivo" (DECIDIDO; a linha vem da ata v2.0, de 28.08.2026, e foi copiada na v3.0, de 30.09.2026). A regra acima é a da esteira desde 08.11.2026, por decisão do condutor; a divergência está registrada em `13-tecnologia-e-estrutura.md`, seção 9.1, e a proposta para a ata no estudo (`../estudos/2026-11-08-limitadores-e-conducao.md`, seção 7.1). **Até a revisão da ata pelos sócios, vale o texto da ata nos contratos em curso.**
9. **A resposta do botão é da direção** (cor, luz, reflexo, deslocamento, escala), com duas condições: o alvo nunca sai de baixo do ponteiro, e a resposta não muda o leiaute em volta. Por padrão, a resposta é cor, sombra e brilho (o pedido de 01.10.2026, do site do Atlas, que continua valendo nele). A compressão ao toque (0,97) é resposta, não hover. **REVISTO em 08.11.2026, pelo condutor.**
   - **Detalhe do Tailwind 4:** `translate-*`, `scale-*` e `rotate-*` escrevem as propriedades `translate`, `scale` e `rotate`, não `transform`. Numa transição de lista própria (`transition-[...]`), elas precisam estar na lista, senão a mudança estala sem passagem (`transition-transform` já as inclui).
   - **Exceção registrada:** o botão magnético anda até 7 px (o da capa da barbearia; o do Atlas saiu em 16.10.2026).
10. **Hover só com ponteiro fino:** `@media (hover: hover)` (o `hover:` do Tailwind 4 já faz isso). No toque, a resposta é em cor (`:active`), sem o realce azul do sistema.
11. **A entrada não esconde o elemento do LCP:** o título e o lide da primeira tela não partem de opacidade 0 com atraso (`15-desempenho.md`, seção 5.1).
12. **Interromper e repetir.**
    - **Transição de CSS no hover e no toque,** porque ela muda de rumo no meio do movimento. Nunca `transition: all` (`../qualidade/11-design-e-anti-ia.md`, seção 5, item 13).
    - **Ação leve pode disparar no meio do gesto; ação destrutiva, só ao soltar** (Freiberg, https://rauno.me/craft/interaction-design) [FU].
    - **Nada animado em ação de teclado** (token de 0 ms, seção 2).
    - **Movimento que se repete e que o usuário passa a notar diminui** (IBM Carbon) [V].
13. **Nada em série** (DECIDIDO em 14.10.2026). Dentro do site, nenhum efeito se aplica a toda seção, todo cartão, todo título ou toda ação: cada um fica onde é o momento, e o gesto de marca, no ponto de decisão (seção 6.1). Entre sites, repetir um efeito é permitido. O limite é a série, e não um número: desde 08.11.2026, o teto de "uma ou duas vezes por página" saiu, como a cota das passivas saiu em 03.11.2026.
    - **Objetivo:** o mesmo efeito em tudo lê como componente repetido, a marca M1 (`11-anti-ia.md`, seção 5.5).
    - **Como conferir:** a contagem de cada efeito por página, a 1440 e a 390 px, no relatório de QA (`20-repeticao-dentro-do-site.md`, seção 3).

---

## 6. Os gestos do Spell UI

O **Spell UI** (https://spell.sh, registro `@spell` do shadcn) é uma coleção de componentes de movimento. No Atlas, ele entra **como o gesto da marca, nunca como enfeite de catálogo** (pedido do usuário, 03.10.2026: "para deixar sites mais únicos, sem IA slop").

### 6.1 · As regras

1. **Um gesto por marca, com motivo.** Ele se escolhe pelo que a marca é e passa no teste do desconhecido:
   - o latão da barbearia pede um brilho de metal;
   - a folha impressa da nutrição, um marca-texto;
   - no Atlas, uma onda de bronze no "24h" — hoje no título, marca de IA da linha de base, a decidir (abaixo); num site novo, a palavra vai no corpo ou na ação.

   O gesto de marca aparece onde é o momento, no ponto de decisão, e nunca em série (seção 5, item 13; `20-repeticao-dentro-do-site.md`). Até 08.11.2026, era "um só por site, no máximo uma ou duas vezes por página"; o limite real é a série. Os de utilidade — copiar e espera — não contam: são resposta à ação, não assinatura. **Os efeitos da identidade (seção 12) também não contam:** são feitos para a marca, a partir da matéria dela; quando partem de uma peça de catálogo, chegam traduzidos para essa matéria (seção 6.4). O limite de um é do gesto de texto do Spell UI e dos seus equivalentes de outras bibliotecas.
2. **Adaptar, nunca colar:**
   - cores pelos tokens da marca (a onda original era um arco-íris);
   - textos em português, a fonte da identidade e a forma da identidade (`06-cor-forma-e-superficie.md`, seção 6);
   - nada que repita uma peça que o site já tem.
3. **O gesto vem da direção,** em todo plano: a onda, o brilho, a tarja, o marca-texto ou a inclinação, o que a marca pedir (desde 08.11.2026; até então, a camada do plano decidia o gesto). Os de utilidade (copiar, espera) acompanham a funcionalidade que os pede.
4. **Desempenho antes do acabamento:**
   - o compositor por padrão e nada que repinte a cada quadro (seção 5, itens 1 e 2);
   - componente de servidor quando não precisa de script;
   - o script inicial se mede.
5. **Com freio:** entrada uma vez, ambiente pausável e parado fora da tela, a versão reduzida de cada gesto.
6. **O estado diz a verdade:** o "copiar" só confirma se copiou e diz "Cópia indisponível" quando o navegador recusa (até 03.10, o montador dizia "Copiado" mesmo assim). A espera aparece onde se espera.
7. **As cópias de texto que só desenham** ficam fora da árvore de acessibilidade, dos trechos da busca e da seleção (`aria-hidden="true"`, `data-nosnippet`, `user-select: none`). O contraste de texto com cópia por cima se confere à mão (a régua avisa). **A verificação é a da régua:** sem rolagem lateral em nenhum instante, nem no meio da passagem do gesto, e contraste conferido onde o gesto pinta texto.
8. **A verificação de cada gesto** (método de 03.10.2026, aplicado ao Spell UI). Cada gesto se confere: uma vez; ao recarregar; com movimento reduzido; no toque; com a cópia recusada (onde houver cópia); com a rede lenta; fora da tela; pausado; e sem rolagem lateral em nenhum instante da passagem. No Atlas, a conferência cobriu as sete páginas a 320, 390 e 1440 px e os 16 endereços dos exemplos a 390 e 1440 px.

**Destacar uma palavra do título, nunca por omissão** (tarja, onda ou itálico): está entre as marcas mais comuns de página gerada (`11-anti-ia.md`). Entra quando a palavra é o conceito da marca e o gesto sai da matéria dela, com o motivo escrito e as cinco perguntas de `11-anti-ia.md`, seção 6. No site do Atlas, a onda no "24h" está na linha de base para decisão (a tarja saiu das aberturas entre 14 e 16.10.2026: `20-repeticao-dentro-do-site.md`, seção 4.2); nos sites de cliente, por padrão, o gesto vai numa palavra-chave do corpo ou na ação.

### 6.2 · O catálogo adaptado

Implementações de referência em `web/components/ui/spell/`, no repositório do Atlas; o README da pasta diz a origem e cada adaptação.

| Gesto | Componente | O que faz | Como foi adaptado | Plano (desde 08.11.2026, o gesto vem da direção) |
|---|---|---|---|---|
| **Marca-texto** | `highlighted-text.tsx` (variante `marcador`) | Uma faixa passa por trás do texto, na metade de baixo, da esquerda para a direita, na cor de `--marcador`; o texto fica na cor dele | Servidor, só CSS (`.mov-tarja`); na entrada, ou quando a palavra entra na tela; raio de 0,12 em; nada com movimento reduzido | todos |
| **Tarja** | `highlighted-text.tsx` | A tarja sobe por trás da palavra e a pinta (no Atlas, bronze sob navy) | A faixa sobe e uma cópia do texto desce o mesmo tanto, numa janela parada, só por `transform`; sem `motion` nem `mix-blend-mode`; raio de 0,16 em; uma palavra só (duas quebrariam dentro da tarja numa tela estreita) | todos (no título, só com o motivo: seção 6.1) |
| **Copiar** | `copy-button.tsx` | O ícone de copiar vira o de confirmado, com escala, opacidade e um desfoque leve; rótulo ao lado | Cliente; só confirma se copiou; "Cópia indisponível" quando recusa; desabilitado sem o que copiar; alvo de 44 px; troca seca com movimento reduzido | com a funcionalidade que copia |
| **Espera** | `bars-spinner.tsx` | Doze barras que se apagam em sequência | Servidor, CSS (`.mov-barras`); parada, em leque, com movimento reduzido; decorativa (`aria-hidden`): o gatilho diz o que espera | com a espera que existe |
| **Onda** | `gradient-wave-text.tsx` | Uma faixa de cor da marca atravessa a palavra uma vez, ao fim da entrada | Servidor, só CSS e só `transform`: uma cópia da palavra pintada com o degradê numa janela que corre; `contain: paint`; nada ao recarregar nem com movimento reduzido | todos |
| **Brilho** | `shimmer-text.tsx` | Um brilho atravessa o texto a cada 3 s | Servidor; uma cópia mais clara numa janela que corre; ambiente (`data-ambiente`): só com script, depois de entrar na tela, pausável | todos |
| **Inclinação** | `tilt-card.tsx` | O objeto inclina em 3D sob o ponteiro (o lado do ponteiro cede: até 8° no padrão do componente, `limite = 8`; no Atlas, 6° na escada e 7° no celular), com um brilho que o acompanha | Cliente; só com ponteiro fino e sem movimento reduzido; mede o invólucro, que não gira; uma escrita por quadro (`requestAnimationFrame`); sem crescer no hover | todos |

**Ficaram de fora, de propósito:**
- **Light Rays:** o efeito de catálogo, igual em todo site que o usa (o three.js que ele traz está na lista aprovada; o peso não é o motivo).
- **Signature:** opentype.js e uma fonte.
- **Tweet e Spotify Card:** dados de terceiros, pedido externo.
- **QR Code e Chart:** sem uso.
- **Os que repetem peças que o site já tem:** Marquee e Text Marquee (faixa em rolagem contínua, também marca de IA); Words Stagger, Blur Reveal e Slide Up Text (o título que se compõe).

### 6.3 · Como trazer um componente novo

1. `npx shadcn add @spell/<nome> --dry-run` (ou `--diff`) para ver o que viria.
2. `npx shadcn add @spell/<nome>`: o CLI grava em `components/`.
3. Mover para `components/ui/spell/`.
4. Adaptar:
   - **`cn`:** sem `cn` no código que vai ao navegador. Desde setembro de 2026, os itens do shadcn importam o `cn` do pacote `cn`; trocar.
   - **Texto e cor:** textos em português, cores pelos tokens.
   - **Movimento:** o compositor por padrão (seção 5, item 1), `.ja-aberto` e `data-ambiente`, a versão reduzida.
   - **Forma e tipo:** componente de servidor se não precisar de script, cantos da identidade.
5. Registrar no README da pasta: origem, onde está, o que mudou.
6. Medir o script inicial com a régua.

**Nunca reinstalar por cima de um componente adaptado,** nem rodar `shadcn apply` ou `shadcn init --preset`: os dois reinstalam todos os componentes e reescrevem as variáveis de cor.

### 6.4 · Além do Spell UI: o catálogo de componentes

> **DECIDIDO em 13.10.2026,** pedido do usuário: "enriqueça a pasta produção adicionando o resultado da sua pesquisa, para que meus sites sejam mais ricos e diversos, pela quantidade de componentes que você poderá utilizar dentro do desenvolvimento".

**Regra.** As peças de outras bibliotecas vêm do catálogo do kit (`../componentes/`): os registros do shadcn, as coleções, os pacotes, as técnicas nativas e os demos. Ele traz, de cada peça, a licença conferida para o site vendido ao cliente, o plano, o comando e os cuidados. Elas entram assim:
1. **Depois do mundo da marca.** O `identidade.md` decide o que a página faz; o catálogo só dá a mecânica (`../componentes/README.md`, seção 2).
2. **Traduzidas para a matéria da marca.** A peça traduzida conta como efeito da identidade (seção 12) ou como resposta do vocabulário de interação (seção 13). A peça usada como veio, com a cor da marca por cima, é enfeite de catálogo, e não entra.
3. **O gesto de texto segue a regra da série.** A onda, o brilho, a tarja, o marca-texto e o texto que se revela entram onde são o momento, venham da biblioteca que vierem, e nunca em todo título ou toda seção.
4. **Pelos passos da seção 6.3** e pelas regras de licença, de origem e de encaixe do catálogo (`../componentes/README.md`, seções 3 a 5), com o aviso da licença ao lado do código.

**Objetivo.** Até 13.10.2026, os seis gestos do Spell UI eram a única matéria-prima pronta do kit. Cada site refazia do zero a galeria, a gaveta, o odômetro e a transição, ou escolhia de memória, sem a licença conferida. Com dezenas de peças por função, dois sites do mesmo nicho deixam de precisar da mesma solução (`19-o-padrao-atlas.md`, seção 7).

**Como conferir.**
- O `decisoes.md` registra cada peça de terceiros, com a origem, o commit e a licença.
- O `LICENCA-<origem>.txt` está ao lado do código.
- A avaliação anti-IA não acha a peça como veio do catálogo (M1, M2, M7).

---

## 7. O 3D

> **DECIDIDO em 08.11.2026,** pelo condutor: o 3D é técnica da direção de arte em todo plano e em todo nicho. Substitui o "só no Completo, nas cinco condições" (01 a 08.10.2026) e o "Onde nunca" (a oficina, a psicologia e a advocacia). **REVISTO em 08.11.2026, pelo condutor.**

**Regra.** O 3D entra quando a direção de arte o desenha (o objeto do ofício, a matéria da marca, a metáfora do conceito, o espaço) e o condutor aprova o quadro e o vídeo na etapa da direção. Ele cumpre seis condições:
1. **A ferramenta da lista aprovada:** o three.js, com o React Three Fiber e o drei quando a cena vive em React, ou o motor próprio quando ele basta (o da barbearia tem ~16 KB; `13-tecnologia-e-estrutura.md`, seção 10.0). O peso se mede e se relata; não reprova (desde 08.10.2026, à noite, não há teto de peso nos sites de marca).
2. **A carga, pela posição e pelo gesto** (revista em 10.11.2026, pelo condutor: até então, "quando a cena se aproxima da tela, com o navegador ocioso", que contrariava a carga no primeiro sinal de intenção de `13-tecnologia-e-estrutura.md`, seção 3.1, regra 2). O pôster é o LCP, no HTML (o `<canvas>` não está na lista de elementos do LCP, https://web.dev/articles/lcp) [V]; a cena chega por `next/dynamic` com `ssr: false`, numa ilha, e começa a baixar:
   - **a cena da primeira tela:** depois do `load`, no ocioso (`quandoOcioso`, `lib/ocioso.ts`), porque toda visita a vê: é "certa", no sentido de `13-tecnologia-e-estrutura.md`, seção 3.1, regra 3;
   - **a cena seguinte** (a que começa a menos de uma altura de tela da primeira dobra): no ocioso, depois da primeira;
   - **as demais:** pela aproximação, com um `IntersectionObserver` de `rootMargin: "100% 0px"` (uma tela antes de entrar);
   - **a peça que só abre por gesto** (a cena dentro de um diálogo, o configurador): no primeiro sinal de intenção (`pointerenter`, `touchstart`, `focus`), como a regra 2 de `13-tecnologia-e-estrutura.md`, seção 3.1.

   Em todos: com a economia de dados (`navigator.connection?.saveData`), o pôster fica e a cena não baixa; os shaders compilam em paralelo (`compileAsync`, `KHR_parallel_shader_compile`); a barreira do travamento (`15-desempenho.md`, seção 2.1) mede o custo do ocioso, que é real. **Como conferir:** a barreira do travamento e o LCP no celular 4×, com a cena na capa.
3. **Os 60 quadros pela qualidade, nunca pela retirada:** a resolução até 2× (`dpr={[1, 2]}`), o ajuste à taxa real (o `PerformanceMonitor` do drei ou o ajuste próprio), o laço parado fora da tela e na pausa (`frameloop` em `"demand"` ou `"never"`), o modelo otimizado pelo `gltf-transform` (Meshopt ou Draco; texturas em WebP ou KTX2). No aparelho que não sustenta, a reserva. As chamadas de desenho: "no more than 1000 as the very maximum, and optimally a few hundred or less" (https://r3f.docs.pmnd.rs/advanced/scaling-performance) [V].
4. **A página existe sem o 3D, e o conteúdo nunca mora só na cena** (revista em 10.11.2026, pelo condutor; até então: "o pôster ou a reserva desenhada, sem WebGL, sem script, durante a carga e na perda de contexto, no mesmo lugar e no mesmo tamanho (CLS 0)").
   - **A reserva** é, por padrão, o **pôster assado da própria cena** (a pose da primeira tela, ou a final, capturada pela ferramenta do pôster, `ferramentas/assar-poster.mjs` da base, desde 10.11.2026: com movimento reduzido, a pose final, que é também a versão reduzida, depois do sinal `data-cena-pronta` da ilha da cena; o `testes/poster.test.ts` acusa a cena mudada sem o pôster assado de novo), em AVIF e WebP, no HTML do servidor, no mesmo lugar e no mesmo tamanho (CLS 0); a reserva desenhada à parte (o selo em traço `.bb-reserva` da barbearia) só quando a direção a quer diferente da cena. Ela aparece durante a carga, sem script, sem WebGL, na perda de contexto (`webglcontextlost`) e com a economia de dados (`navigator.connection.saveData`).
   - **O documento é a camada de baixo; a cena, a de cima.** Todo texto que a cena desenha (o rótulo, a legenda, o número) existe em HTML na mesma página, lido do mesmo arquivo de `conteudo/`: uma fonte, duas apresentações. O canvas leva `aria-hidden="true"`.
   - **A navegação pelo espaço é a apresentação de uma lista que existe:** cada ponto navegável da cena é um vínculo ou um botão real, na ordem do teclado, que move a câmera ao receber o foco ou o clique; sem script, o mesmo vínculo leva à âncora ou à página do ponto. O foco visível desenha-se sobre a cena, junto do ponto.
   - **O que se confere:** a régua, bloco 2 (sem script: o h1, nenhum texto invisível, os vínculos); o CLS 0 na troca do pôster pelo canvas; o teclado percorre todos os pontos da cena e chega ao mesmo conteúdo que o ponteiro.
5. **Acessível:** o canvas decorativo leva `aria-hidden="true"`; o que informa leva `role="img"` com `aria-label` e o equivalente em HTML ("Canvas content is not exposed to accessibility tools as semantic HTML is", MDN) [V]; com movimento reduzido, a pose final, parada; com a pausa, o laço para (`16-acessibilidade.md`, seção 3.12).
6. **Privado e licenciado:** o modelo, a textura, o decodificador e o ambiente servidos do próprio domínio (o `useGLTF` do drei busca o Draco em `https://www.gstatic.com/draco/` por padrão: passe sempre o caminho local); a licença de cada ativo no `decisoes.md` e, se CC BY, na página de créditos (`14-funcionalidades/01-base-de-todo-site.md`); o ativo cuja licença proíbe a extração (CGTrader, Substance 3D Assets, a "Standard" do Fab, na leitura cautelosa) só em render; com o bloco da política de `13-tecnologia-e-estrutura.md`, seção 5.4 (o `wasm` do Draco e do KTX2, o `worker-blob` dos *workers* deles, o `imagem-blob` da textura embutida no `.glb`).

**O que o conselho limita** (`nichos/<nicho>.md`): o corpo em 3D na nutrição (CFN 599/2018, art. 58) e o corpo e o órgão em 3D na medicina (CFM 2.336/2023). A técnica, não.

**O celular médio e a sobriedade** não são vetos: o celular médio se protege pela barreira do travamento e pela reserva (condições 3 e 4); a sobriedade da psicologia e da advocacia é escolha da direção, e o 3D pode ser sóbrio (o objeto do ofício, parado, na luz da marca). Na oficina, o diagrama vetorial com regiões navegáveis (de 10 a 15 KB, sem script) continua sendo a reserva natural do 3D das zonas de serviço.

**Objetivo.** O 3D estava preso ao Completo e ao motor próprio por causa de um showroom de 639 KB medido em 12.09.2026 e da página que não existia sem script. As duas razões se tratam pela carga depois do LCP e pela reserva, que as condições exigem; quinze dos vinte Sites do Dia de 20.10 a 08.11.2026 levam Three.js ou WebGL [V] (`../estudos/2026-11-08-limitadores-e-conducao.md`, M-10).

**Lições da barbearia** (03.10.2026; implementação em `web/components/ilhas/demos/palco-3d/`, no repositório do Atlas):
- **Giros inesperados ao rolar.**
  - **Causa:** a virada era guardada por par de seções, e a face trocava por um limiar da mistura.
  - **Correção:** uma sequência contínua de faces, com a face saindo do giro total e só trocando de perfil.
  - **Resultado:** 8 meias-voltas viraram 4 e as trocas visíveis, 0.
- **Borrado.**
  - **Causa:** o desenho partia de 64% da resolução nativa na mesa e de 31% no celular, e o ajuste nunca subia.
  - **Correção:** resolução até 2× a do CSS, com o ajuste medido contra 60 quadros por segundo, e células de 1.024 px num canal só.
  - **Resultado:** 101% e 69% do nativo.

O detalhe está em `14-funcionalidades/08-peca-assinatura.md`.

---

## 8. As transições entre páginas

- **O mecanismo** (desde 28.10.2026): a entrada por CSS, no `template.tsx` de cada site. A página nova sobe e acende a partir do commit, a que sai some de uma vez, e o cabeçalho fica parado no layout (`13-tecnologia-e-estrutura.md`, seção 3.7, regra 4). Até então, era o `<ViewTransition>` do React, com o cabeçalho ancorado: a captura dele reprova os 60 quadros no celular (`15-desempenho.md`, seções 2.4 e 5.15). A base traz a entrada por CSS desde 02.11.2026. **A troca com a assinatura** (a cortina, a ficha que vira), declarada como cena no roteiro de movimento, é o caminho (b) da mesma regra, desde 10.11.2026 (seção 15.4).
  - **A entrada da receita do guia do Next.js 16.4** [V]: esmaecida, com deslocamento de 400 ms em 60 px, mas sem o atraso de 210 ms, que esperava a saída; 0 s com movimento reduzido. A saída de 150 ms da receita sai junto com a View Transition.
  - **Todo navegador** recebe a entrada, que é CSS; antes, sem suporte a View Transitions, a troca era imediata.
  - **O Atlas não segue a receita** (seção 2): ele usa 700 ms de entrada, na curva da casa. Até 27.10.2026, com 150 ms de saída e a entrada a partir dos 160 ms; a troca autorizada pelo usuário nessa data ("Trocar a transição") tirou a saída e a espera, e entrou no site com o redesenho de 02.11.2026 (`99-rastreabilidade.md`, seção 10). Num site novo, vale a receita.
- **Nunca um `view-transition-name` fixo num ancestral do vidro:** ele vira raiz de fundo e apaga o desfoque.
- **Animação dentro de diálogo modal** (o simulador do Atlas): Web Animations API no próprio diálogo, nunca a View Transitions API, que fotografa a página sem a camada de topo, e o diálogo some durante a transição.
- **A rolagem suave das âncoras** (`scroll-behavior: smooth`) exige `data-scroll-behavior="smooth"` no `<html>` (Next 16): sem o atributo, a página nova rolava animada até o topo.
- **A transição de página do navegador não se interrompe** (nota C na tabela de Perry) [V]: mantê-la curta.
- **A transição com saída** (a cortina na cor da marca, a ficha que vira), quando a direção a desenha: a receita da seção 15.4 e a peça `../tecnicas/components/ilhas/transicao-de-pagina.tsx` (desde 10.11.2026). Sem ela, vale a entrada por CSS acima.

---

## 9. Os sinais de movimento genérico (para a avaliação anti-IA)

- Esmaecer e subir em toda seção; hover em todo cartão.
- Carrossel que avança sozinho: o visitante o pula como anúncio (NN/g) [V].
- Texto partido em letras animadas: corrompe o nome acessível se feito errado, e a régua compara o `h1` lido com o desenhado.
- Brilho em todo botão, ponto pulsando, cursor piscando sem campo de texto.
- Quique, por omissão.
- Movimento de interface acima de 500 ms (a cena coreografada segue o roteiro de movimento, seção 2).
- Faixa que rola sem fim, por omissão (com o motivo da marca, a pausa e a parada sob o ponteiro, entra).
- Rolagem sequestrada: a que muda de direção ou de velocidade, salta de seção à força ou some quando o visitante usa o teclado, a busca na página ou a âncora (M8).
- Gesto que caberia em qualquer site.
- O mesmo efeito em série: em toda seção, todo cartão, todo título ou toda ação (`20-repeticao-dentro-do-site.md`).
- **O molde da biblioteca de prompts** (desde 18.11.2026; `../estudos/2026-11-18-motionsites/00-relatorio.md`, seção 4): o contador de carga até 100 que segura a página; a barra em pílula de vidro; todo título entrando desfocado palavra por palavra; as anotações de linha fina com rótulo em caixa sobre o objeto; a palavra gigante atrás do produto recortado. Vendidos no mesmo prompt a todos os assinantes, juntos dizem "site de biblioteca". Cada um entra só se a direção o desenhar para a marca, e nunca os cinco juntos.

---

## 10. As lições que custaram caro

| O que aconteceu | A regra que ficou |
|---|---|
| A onda movia o degradê por script a cada quadro: +0,26 s de LCP (2,07 → 2,33 s), 716 ms de linha principal no módulo da onda, com CPU 20× | Nenhum script refaz o leiaute a cada quadro; o que repinta se mede (`15-desempenho.md`, seção 5.7); o compositor por padrão (seção 5, itens 1 e 2) |
| O minificador (Lightning CSS) transformou um atalho `animation` sem nome em `animation: none`, e o brilho ficou com 0 s | Em cada regra, escrever o atalho `animation` completo, **com o nome** |
| O título que se compõe e a tarja põem cópias decorativas dentro do `h1` | Cópias com `aria-hidden`; a régua confere se o `h1` lido é o desenhado |
| As capturas de página inteira reiniciavam a animação de entrada (redimensionam a janela), e o título "sumia" na foto | Antes de acusar defeito, conferir no navegador; não é defeito do site |
| O mouse físico interferia nos testes de hover no navegador com janela (a inclinação parecia invertida) | Testes de ponteiro em contexto próprio, sem janela, ou com o hover fixado pelo DevTools |
| A transição de página pela View Transitions API dentro do diálogo sumia com ele | Animação de diálogo pela Web Animations API |
| O botão principal desabilitado recebia a faixa de luz do hover | `disabled:after:hidden`; o desabilitado recebe o ponteiro, para o cursor de "não permitido" |
| O botão magnético do Atlas tremia: a posição do ponteiro era medida na caixa já deslocada pelo ímã, e o alvo mudava enquanto o botão andava | Elemento que se move com o ponteiro mede a posição sem o próprio deslocamento (descontar `getComputedStyle(el).translate`) ou num invólucro que não se move, como a inclinação (seção 6.2) |

---

## 11. O premium no toque (o passe do celular)

> **DECIDIDO em 08.10.2026,** pedido do usuário: "em todo projeto, a experiência premium do computador seja transmitida tão bem quanto nos celulares, mesmo de forma mais leve". Vale em todo plano, no passe do celular (`00-principios.md`, seção 5). **O celular recebe a cena, mais leve, nunca sem ela** (08.11.2026).

**Regra.** Todo momento premium da mesa chega ao celular **mais leve no gesto, nunca mais pobre**: a mesma ideia, com um gatilho que o dedo alcança. Menos camadas e menos custo só quando o aparelho médio travaria (`15-desempenho.md`, seção 2.1): o tamanho, sozinho, não é motivo (decisão de Gabriel Ribeiro Ota Yida, 08.10.2026). O que só existe com o ponteiro (o cursor, o hover) ganha um equivalente; nada some sem substituto.

| Na mesa | No celular | O que fica mais leve |
|---|---|---|
| A entrada orquestrada da capa | A mesma entrada, com os mesmos elementos-chave, mais curta, com o título legível no primeiro quadro (seção 2) | Menos elementos animados; o escalonamento mais curto |
| Luz, halo ou brilho sob o cursor | A luz responde ao toque, no ponto tocado, por até 400 ms; ou fica parada na posição de repouso, desenhada no lugar certo | Nada segue o dedo; a luz pode acompanhar a rolagem, se a cena o pede |
| A inclinação sob o ponteiro | A peça entra com a inclinação de repouso; no toque, a compressão (0,97) e a volta, em 120 ms | Sem giroscópio: pede permissão no iPhone e mexe sozinho com o passo de quem anda |
| O detalhe revelado no hover | Visível de saída, ou atrás de um toque explícito (um botão, um `<details>`) | Nunca escondido sem caminho: a régua avisa a paridade (bloco 7) |
| A cena ligada à rolagem ou presa | A mesma cena, em menos camadas e com o curso mais curto; a cena presa se solta em tela baixa e com o zoom (seção 15.2) | Menos camadas e o curso mais curto |
| O 3D | O mesmo objeto, carregado depois da primeira tela, com a resolução ajustada para manter 60 quadros por segundo, parado fora da tela. Em aparelho que não sustenta, a reserva desenhada (seção 7) | Menos polígonos e luzes; a sombra em tempo real só se a régua dos quadros aprovar no aparelho médio; senão, pintada na textura |
| O ambiente contínuo | O mesmo ambiente, pausado fora da tela, com a pausa ao alcance do polegar | Menos partículas e camadas |
| A tipografia de cartaz | A escala do celular mantém o contraste entre o título e o corpo do `identidade.md`, sem partir palavra | O título cabe em até quatro linhas a 360 px |
| A grade de peças paralelas | A galeria de deslizar, com o trilho do avanço (`07-composicao.md`, seção 8) | — |
| A transição entre páginas | A mesma, em até 300 ms | — |
| O vídeo de capa | O mesmo vídeo, na versão do celular, ou o pôster na economia de dados (`08-imagem-e-fotografia.md`, seção 9) | O enquadramento do celular |

**Como fazer.**
1. **No começo do passe do celular,** preencha a tabela "O premium no celular" do `identidade.md`: cada momento da mesa e a versão de toque dele. Ela é aprovada junto com as capturas a 390 px.
2. **O toque responde em 120 ms** (a cor do `:active`, seção 5, item 10). A resposta maior, o painel ou a peça, vem em até 300 ms (seção 2).
3. **O alcance do polegar:** a ação principal fica até 60% da primeira tela (`07-composicao.md`, seção 6), e a pausa do ambiente, na metade de baixo da tela ou no cabeçalho.
4. **Medir no aparelho real,** antes de publicar (`../qualidade/08-desempenho.md`, seção 8): o momento roda liso num Android intermediário e no Safari do iPhone?

**Objetivo.** O hover e o cursor são da mesa. Quem traduz só o leiaute deixa o celular sem os momentos que fazem o site ser premium, e é no celular que o comércio local é visto. A versão de toque mantém a marca; a leveza mantém o aparelho modesto.

**Como conferir.**
- **A avaliação anti-IA no celular:** as capturas a 390 px com o movimento normal (`node ferramentas/fotografar.mjs --movimento`).
- **A régua:** a paridade (bloco 7) e a barreira do travamento no aparelho médio (passagem 2b).
- **O aparelho real.**

---

## 12. Os efeitos da identidade (o acabamento que responde)

> **DECIDIDO em 08.10.2026, à noite,** pedido do usuário, depois de comparar o site de exemplo de odontologia com o Atlas e a barbearia: "senti falta de efeitos e derivados". Vale em todo site de marca, em todo plano, na medida da camada (seção 4).

**Regra.** Todo site tem os seus efeitos da identidade: os efeitos que **saem da matéria da marca** e respondem à mão. Eles não se tiram de um catálogo como vieram: derivam-se em cinco passos, e só a mecânica pode vir do catálogo do kit, traduzida (seção 6.4). Tudo se escreve no `identidade.md` ("O acabamento"):
1. **A matéria:** do que a marca é feita (`nichos/<nicho>.md`, seção 6.1): o latão e o couro da barbearia, a cerâmica e o esmalte da odontologia, o papel cor de palha da nutrição, o papel de projeto e o laranja de sinalização do depósito, o bronze e o titânio do Atlas.
2. **A luz nessa matéria:** como ela reflete. O metal tem o reflexo que corre e a faixa de luz; a cerâmica e o esmalte, o brilho úmido e o halo do refletor; o papel, o grão e a tinta; o vidro, a refração; o concreto, a sombra dura.
3. **A resposta à mão:** o que a luz e a matéria fazem sob o cursor, na mesa, e no ponto tocado, no celular (seção 11): a luz que acompanha, o relevo que inclina, o reflexo que corre, a tinta que marca.
4. **A entrada:** como a matéria aparece na capa, como um momento composto: o objeto que gira até a pose, a luz que acende, a tinta que assenta.
5. **Onde mora:** na capa, nas ações, nas transições, no rodapé. Um sistema, não efeitos espalhados (M2): todos saem da mesma matéria e da mesma luz. Cada efeito mora num lugar, onde é o momento, e nunca em série (seção 5, item 13).

**As referências, para estudar** (o código do exemplo em `../referencias/sites-de-exemplo/`):

| Site | A matéria | Os efeitos da identidade |
|---|---|---|
| **O Atlas** | O bronze e o navy, o titânio do aparelho | O orbe de bronze sob o cursor; a esfera e o globo que giram; o halo da esfera; o grão e o reflexo da chamada final; o titânio do celular; o brilho e a faixa de luz das ações; as sombras longas; o vidro líquido do cabeçalho |
| **A barbearia** [C] | O latão, o couro, a navalha, a faixa do poste | As fichas de latão em relevo, em 3D, que giram com a rolagem (o palco); o selo; a faixa do poste; o título de cartaz em serifa com itálico; o rodapé com o nome em escala de cartaz e o selo |
| **O depósito** [P] | O papel de projeto, a tinta grafite, o laranja de sinalização | A textura dos materiais (ruído gerado), as malhas de projeto, o cupom de borda serrilhada, os cantos retos e o botão chanfrado, o estado ao vivo do corte da entrega |
| **A nutrição** [E] | O papel cor de palha, a tinta | O grão do papel (ruído gerado, quase invisível); o título de cartaz da folha impressa; o marca-texto; o halo da cor do papel |

**Entre os sites do Atlas, nada se repete na forma** (`19-o-padrao-atlas.md`, seção 7); as referências premiadas são fonte da direção, lidas pelo que fazem (`12-inspiracao-e-referencias.md`): o rodapé com o nome em escala de cartaz, que a barbearia e o depósito já têm, repetido nos sites de 09.10.2026, virou cromo de modelo. O código das técnicas está em `../referencias/atlas/` e `../referencias/sites-de-exemplo/` (`19-o-padrao-atlas.md`, seção 8.3), e a ferramenta de unicidade mede a cópia (`npm run unicidade`).

**A medida por plano** (seção 4): em todo plano, a matéria, a luz em repouso e na resposta ao ponteiro e ao toque, o brilho do material nas ações, a matéria que inclina e o reflexo que corre, e o objeto em 3D quando a direção o desenha; o plano muda quantas cenas são coreografadas e se há a peça-assinatura sob medida.

**O freio continua** (seção 5): o compositor por padrão; parado fora da tela; com movimento reduzido, a matéria e a luz ficam, paradas, na pose final; a página inteira funciona sem script. A luz sob o cursor só com o ponteiro fino (`@media (hover: hover) and (pointer: fine)`); no toque, a resposta no ponto tocado (seção 11).

**Objetivo.** O que faz o Atlas e a barbearia parecerem premiados não é a ausência de marca de IA: é a matéria, a luz e a resposta à mão. Um site correto, acessível e leve, sem nada disso, sai com cara de modelo pronto. Foi o que aconteceu com o site de exemplo de odontologia de 08.10.2026: o kit freava o efeito de catálogo e não pedia o efeito da marca.

**Como conferir.**
- **O `identidade.md`, "O acabamento":** os cinco passos preenchidos e as sete camadas do acabamento (`00-principios.md`, seção 9).
- **O teste da vitrine,** na porta de cada passe (`00-principios.md`, seção 9).
- **As capturas com o movimento normal** (`node ferramentas/fotografar.mjs --movimento`) e o ponteiro passado sobre a capa e as ações.

---

## 13. O vocabulário de interação: a página que responde à mão

> **DECIDIDO em 09.10.2026,** pedido do usuário: "sinto que você pode adicionar mais animações ou coisas parecidas dentro dos sites completos, mais partes que possuem hovers animados, como o que acontece dentro do site da barbearia e outros dentro do Awwwards". O hover animado não vai contra os acordos anti-IA: a marca é a resposta genérica e igual em tudo, não a resposta da marca (seção 13.3).

### 13.1 · Cada papel tem a sua resposta

**Regra.** Todo elemento interativo responde à mão, com uma resposta que sai da matéria da marca (seção 12) e que muda conforme o **papel** dele. Dois papéis diferentes nunca têm a mesma resposta. A tabela fica no `identidade.md` ("O vocabulário de interação"):

| Papel | O que a barbearia e o Atlas fazem | Respostas possíveis, na matéria da marca |
|---|---|---|
| **A ação principal** | O latão com as letras que rolam e o reflexo que cruza em `skewX(−18°)`; o bronze que clareia, com a faixa de luz que cruza em 900 ms só na entrada | As letras que rolam; o reflexo ou a faixa de luz que cruza uma vez; a luz que acende por dentro; a tinta que enche da borda; o deslocamento ou a escala, quando a direção os pede, sem o alvo sair de baixo do ponteiro (seção 5, item 9) |
| **O vínculo de texto** | O sublinhado que acende; a seta que avança 3 px | O sublinhado que se desenha da esquerda para a direita (`scaleX`, origem à esquerda) e se recolhe para a direita; a seta que avança; o marca-texto que passa |
| **O item de lista ou de índice** (capítulos, cardápio, tratamentos, serviços) | A linha do capítulo que acende por `scaleX` e a seta que anda 10 px; o ponto de latão sob o capítulo atual | A linha que acende; o número do item que muda de cor; a imagem do item que aparece junto do ponteiro; o preço que se revela por máscara |
| **A peça ou o cartão** | A inclinação com o brilho que acompanha (o titânio do celular); o orbe sob o cursor e a aresta de luz de 1 px que acende | A inclinação e o relevo; a luz da marca que segue o ponteiro dentro da peça; a aresta que acende; a imagem que aproxima 3% dentro da moldura |
| **A imagem** | — | A aproximação lenta (de 2 a 4%, de 600 a 900 ms) dentro da moldura; o rótulo que acompanha o ponteiro ("Ver o prato"), sem esconder o cursor do sistema |
| **A navegação** | O traço de bronze sob o item; o globo do logotipo que gira no hover | O filete que corre até o item; o item atual marcado pela matéria (o ponto de latão, o filete de giz) |
| **A assinatura** | A ficha de latão que segue o ponteiro; a esfera cujo eixo inclina com o ponteiro | O objeto que segue o ponteiro com atraso e amortecimento, sem quique |

**Como fazer.**
- **Os tempos** são os tokens da seção 2: o toque em 120 ms; o hover de 150 a 300 ms; a saída mais curta que a entrada. A curva é o ease-out da seção 3, e a mola, quando houver, não tem quique (M3).
- **O compositor por padrão** (seção 5, item 1), e o hover só com o ponteiro fino (seção 5, item 10).
- **No toque,** a resposta acontece no `:active` e no ponto tocado (seção 11): a cor, a luz e a compressão de 0,97. O que só existe com o ponteiro (a imagem junto do ponteiro, o rótulo, a luz que segue) tem o equivalente: a imagem já visível no item, a luz em repouso.
- **Com movimento reduzido,** fica a troca de cor e de luz, instantânea; nada se desloca.
- **O foco do teclado** recebe a mesma resposta do hover, sem a animação de deslocamento (o teclado não se anima: seção 2), e mais o anel de foco.
- **A resposta segue o papel, e o efeito expressivo, o momento** (14.10.2026). A mesma ação responde do mesmo jeito onde aparece. O efeito expressivo (a faixa de luz, as letras que rolam, a inclinação, a luz que segue) fica na instância que é o momento, como a ação de decisão ou a peça da cena, e as outras respondem com o sistema. A grade em que todo cartão inclina igual é série (M1); três botões iguais com três respostas diferentes são sorteio (M2) (`20-repeticao-dentro-do-site.md`, seção 2.1).

**O cursor** (DECIDIDO em 10.11.2026, pelo condutor; `../estudos/2026-11-10-limitantes-de-design/correcoes/02-T1-T12-movimento-e-tecnica.md`, T8). Dois casos, com regras diferentes:
- **O cursor acompanhante** (a peça segue o ponteiro com a mola, e o cursor do sistema continua à vista): entra pela direção, como resposta da marca.
  - Só em `@media (hover: hover) and (pointer: fine)` e sem movimento reduzido.
  - `aria-hidden="true"` e `pointer-events: none`.
  - Só `transform`, com a mola do sistema (`lib/movimento.ts`, `mola.media`), e a posição medida sem o próprio deslocamento (seção 10).
  - Some quando o ponteiro sai da janela ou para sobre um campo de texto.
  - Muda de forma pelo papel do que está embaixo (a tabela acima), nunca em toda a página do mesmo jeito.
- **O cursor substituto** (o do sistema some, `cursor: none`): só dentro do palco de uma figura (a galeria de arraste, a cena 3D, o mapa), onde ele diz o gesto ("Arraste", "Gire").
  - O cursor do sistema volta fora do palco e sobre todo controle dentro dele.
  - O substituto tem pelo menos 24 × 24 px e contraste de 3:1 com o fundo (WCAG 1.4.11).
  - Com `forced-colors: active`, o substituto some e o do sistema volta.
- **Por quê:** o cursor do sistema respeita o tamanho e a cor que a pessoa ajustou no sistema operacional [I]; por isso ele nunca some fora de um palco. Com movimento reduzido, nada segue o ponteiro; no toque, vale o equivalente da seção 11.
- **Como conferir:** a régua dos quadros com o ponteiro solto (gesto `figura`) e o roteiro do teclado e das cores forçadas.

### 13.2 · A densidade, por plano

**Regra.** O vocabulário de interação é do toque Atlas, de todo plano (seção 4): a ação, o vínculo, o item de lista, a peça e a navegação respondem em todos os sites. Desde 08.11.2026, as interações de conteúdo também são de todo plano, onde a direção as põe; o que muda por plano é a resposta à ação útil, que acompanha a funcionalidade, e a densidade do Completo (abaixo):

| | [E] | [P] | [C] |
|---|---|---|---|
| As respostas da ação, do vínculo, do item, da peça e da navegação | ✓ | ✓ | ✓ |
| A resposta à ação útil (o copiar que confirma, a espera visível) | — | ✓ | ✓ |
| **As interações de conteúdo:** a imagem do item junto do ponteiro; o rótulo do ponteiro sobre a imagem; a assinatura que segue o ponteiro; os números que contam uma vez ao entrar; a transição de página com a assinatura (a ficha que vira, a cortina na cor da marca); o menu de tela cheia que abre como cena | ✓ | ✓ | ✓ |

**No Completo, toda cena tem pelo menos uma coisa que responde à mão além das ações:** a lista que acende, a imagem que aproxima, a peça que inclina, a assinatura que segue. Uma cena em que só o botão responde está abaixo da barbearia, em que a ficha, o capítulo, o preço e a barra respondem. O que responde muda de uma cena para outra: a mesma resposta em toda cena é série (`20-repeticao-dentro-do-site.md`, seção 2.1).

### 13.3 · Por que isso não é marca de IA

As marcas de movimento (`11-anti-ia.md`, seção 5.5) acusam a resposta **genérica e igual**:
- **M1, "hover em todo cartão":** a mesma subida com sombra em todo cartão de uma grade de cartões iguais;
- **M7, "brilho que passa em todo botão":** o mesmo brilho em todas as ações, de todos os tamanhos;
- **M2, os efeitos espalhados:** cada efeito de uma origem;
- **M4:** o movimento que não responde a nada;
- **M3:** o quique.

O vocabulário desta seção é o contrário disso:
- cada resposta sai da matéria da marca;
- cada papel tem a sua resposta, com hierarquia;
- tudo responde à mão;
- nada se move sozinho sem motivo.

Passa nas cinco perguntas de `11-anti-ia.md`, seção 6. O que continua marca: a mesma resposta copiada, na forma, de outro site do Atlas (a pergunta 5; o mesmo efeito, traduzido para a matéria de outro site, é permitido desde 14.10.2026), e o mesmo efeito em série dentro do site, como a mesma subida de cartão em toda parte (`20-repeticao-dentro-do-site.md`).

**Objetivo.** Nos premiados e na barbearia, quase tudo o que se toca responde, e cada coisa responde de um jeito, o que faz o visitante explorar a página. Nos sites de exemplo de 09.10.2026, só os botões respondiam. O kit permitia mais, mas não pedia: agora o vocabulário e a densidade estão escritos.

**Como conferir.**
- **A tabela do `identidade.md`,** "O vocabulário de interação", com cada papel e a sua resposta na mesa, no toque e com movimento reduzido.
- **As capturas do hover** de cada papel, no teste da vitrine (`19-o-padrao-atlas.md`, seção 8.6).
- **No Completo:** o crítico de fora conta, cena por cena, o que responde à mão (`19-o-padrao-atlas.md`, seção 8.5).

---

## 14. As passivas: o movimento sem ação de quem visita

> **DECIDIDO** para o site do Atlas em 27.10.2026, pelo aprovador, Matheus Castro Oliveira de Luna Garcia ("quer movimento passivo"; depois da primeira construção, "ainda não vi animações passivas suficientes" e "elas precisam ser visíveis"), e levado a todo site novo em 02.11.2026. Vale em todo plano: o plano não as restringe (`19-o-padrao-atlas.md`, seção 9), e cada um as faz com o que tem. **Revisto em 03.11.2026, a pedido do usuário** ("analise se isso é bom no geral ou é IA Slop, caso seja, retire"): a passiva que nasce do sentido do objeto fica; **a cota sai** (as duas por página, os 60% das telas, as duas telas paradas no máximo). Movimento exigido por cota, sem objeto que o peça, é a marca M4 em série (`11-anti-ia.md`); a cota vinha do gosto do site do Atlas [I], sem fonte, e o próprio site não a cumpria (26% a 36%). Os números são a proposta do contrato de 28.10.2026, com a cobertura corrigida pela crítica de 01.11.2026 [I].

**A regra.**
1. **Só onde o objeto pede, sem cota e sem série.** Cada passiva nasce do sentido de um objeto do ofício (a agulha que assenta, a água que respira, o ponteiro que anda): é o que a separa da marca M4, o movimento que não responde a nada. Sem objeto que se mova por natureza, a página fica sem passiva, e isso não reprova. Um mecanismo é a propriedade, a trajetória e o ritmo; ele aparece uma vez no site (`20-repeticao-dentro-do-site.md`). Na dúvida, vale o roteiro de movimento aprovado: a passiva que a cena pede entra; a que disputa com o ponto focal sai.
2. **A cobertura se lê, não se cumpre.** O `conferir-passivas` relata, como aviso, quantas telas têm movimento visível e a maior sequência parada; serve para achar a passiva que ninguém vê (a peça de 28 px não conta como visível), nunca como meta a fechar com peça a mais.
3. **O compositor por padrão** (seção 5, item 1). O alvo é HTML ou um `<svg>` inteiro, nunca um elemento de dentro do `<svg>`: no Chrome, o `transform` de um filho de SVG repinta o desenho a cada quadro na linha principal. A exceção é declarada na peça (`data-passiva-svg`) e medida.
4. **Paradas** fora da tela, na pausa e com movimento reduzido. Cada uma tem um repouso que se lê sozinho: é o que o movimento reduzido mostra.
5. **Visíveis:** no pico do ciclo, um canto do objeto se desloca **6 px ou mais**, ou a opacidade muda **0,3 ou mais**. Entre dois movimentos do mesmo objeto, **no máximo 10 s**. Luz muito lenta conta na régua e quase não se vê: compare também dois quadros seguidos, e não só o acumulado.
6. **Cada uma na régua dos quadros,** com as outras correndo (`../qualidade/02-regua.md`, seção 12). **A que reprova sem conserto roda uma vez naquele perfil** (`animation-iteration-count: 1`), e a medida fica no registro.
7. **As peças comuns não repetem a passiva em toda página:** o que o cabeçalho, o menu ou o rodapé fazem em todas as páginas é efeito em série (`20-repeticao-dentro-do-site.md`). Um momento próprio delas (o rodapé que fecha a história, o menu que abre como cena) entra quando a direção o desenha, uma vez.

**O acabamento.** O vaivém em curva senoidal (`cubic-bezier(0.37, 0, 0.63, 1)`), nunca linear; o linear só na volta contínua e no fluxo. Perspectiva de 800 a 1.200 px no que gira em 3D. Nada pisca: a opacidade nunca vai a zero em menos de 600 ms.

**O objeto com trajetória não volta pelo mesmo caminho** (03.11.2026, no site do Atlas). O vaivém (`animation-direction: alternate`) com a mesma velocidade nos dois sentidos parece mecânico. A agulha, a varredura e o traço assentam e se apagam; o vaivém senoidal fica com o que respira (a luz, o halo). O código: `app/paginas/duvidas.css` (`du-busca`, `.vd-momento-1`).
- **Assenta amortecido,** como a agulha de uma bússola: cada balanço menor que o anterior (no Atlas, −38°, +16°, −7°, +3° e 0°), com a curva por trecho, e não uma curva só no ciclo. O primeiro trecho desacelera (`cubic-bezier(0.33, 0, 0.2, 1)`); os outros vão na senoidal.
- **Some por opacidade antes de recomeçar,** parado no repouso: o ciclo seguinte nasce do apagado, e a volta ao começo não salta. No Atlas, a agulha acende até 8% do ciclo de 7 s, assenta em 76% e se apaga até o fim.
- **A deriva que vai e volta** (a folha que flutua) soma dois vaivéns de durações primas entre si, e o gesto demora a se repetir (no Atlas, 13 s e 9 s: o par só volta ao começo depois de 234 s; `app/paginas/o-trabalho.css`, P23). Não serve a objeto com texto: girada ou deslocada a cada quadro, a camada é reamostrada e o texto embaça. A folha do Atlas, que é um formulário, ficou parada em 03.11.2026 a pedido.
- **A borda do `conic-gradient` leva rampa dos dois lados.** A parada dura (`#cor 0 24deg, transparent 24deg`) não é suavizada e serrilha. A rampa de ~1,5° vai no começo e no fim da cunha, até a mesma cor com opacidade 0: `rgb(<cor> / 0) 0deg, <cor> 1.5deg 24.5deg, rgb(<cor> / 0) 26deg`, com o `from` recuado 1,5° para a cunha não sair do lugar. Com rampa só no fim, o lado do 0° segue serrilhado.

**O mecanismo** (a ilha de pausa de `../base/components/ilhas/controle-do-movimento.tsx`, na base desde 10.11.2026, e o fim de `../gestos/app/gestos.css`):
- a passiva é o elemento com `data-passiva="<pagina>-<objeto>"`, dentro de um `[data-ambiente]`; o que anima leva `.mov-passiva`; o laço sob o ponteiro e o brilho do `ShimmerText` levam `.mov-constante`: não contam como passiva e param pelas mesmas regras;
- o `[data-ambiente]` vem no HTML do servidor: o que nasce depois da troca de caminho não é observado e nunca recebe `data-visivel`;
- **só começa o que está à vista de fato** (03.11.2026, no site do Atlas: `components/ilhas/controle-do-movimento.tsx`, `aVista`): metade do `[data-ambiente]` na tela, ou um quarto da altura da tela se ele for maior. O observador usa `threshold: [0, 0.5]`. O que entrou e ainda não está à vista fica pendente e se confere de novo na próxima parada da rolagem (a mesma espera de "O que custou", abaixo). A passiva que nascia numa fresta do pé da tela, no fim de um arremesso, corria onde ninguém olha, e na faixa que a régua dos quadros não vê no celular (`../qualidade/08-desempenho.md`, seção 11, item 8). A ilha de `../gestos/` faz a mesma conta desde 03.11.2026:

  ```ts
  const aVista = (elemento: Element) => {
    const r = elemento.getBoundingClientRect();
    return Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) >= Math.min(r.height / 2, innerHeight / 4) - 1;
  };
  ```
- a animação só se declara sob `.js [data-visivel] .<classe>`, com as listas de seletores por extenso (`::before` não entra em `:is()`):

```css
.ambiente-pausado :is(.mov-passiva, .mov-constante),
.ambiente-pausado .mov-passiva::before,
.ambiente-pausado .mov-passiva::after,
[data-fora] :is(.mov-passiva, .mov-constante),
[data-fora] .mov-passiva::before,
[data-fora] .mov-passiva::after {
  animation-play-state: paused !important;
}
@media (prefers-reduced-motion: reduce) {
  :is(.mov-passiva, .mov-constante),
  .mov-passiva::before,
  .mov-passiva::after {
    animation: none !important;
  }
}
```

**O que custou, medido no primeiro site com elas** (01.11.2026, o detalhe em `15-desempenho.md`, seção 5.18):
- **A troca de `data-visivel` em pleno arremesso** derrubou a rolagem: o que entra na tela passou a esperar a página parar 200 ms para começar, e o que sai para na hora. O preço é que, em rolagem contínua, ela só começa quando a página para.
- **A animação no compositor pode travar a parada entre dois arremessos,** com a linha principal parada e a tela em dia. Nem toda trava teve causa isolada: mede-se cada peça com a peça desligada, em A/B.
- **A amplitude não salva a peça pequena:** um ponteiro de 2 × 12 px num mostrador de 28 px passou no piso e mudou 0,01% da tela.
- **Duas passivas que somam na mesma página** merecem um gatilho próprio: a luz que passa uma vez por três retratos, a partir de um gatilho só, rodou com o terceiro fora da tela.

**Objetivo.** O objeto do ofício se mostra vivo sem pedir nada de quem visita, e sem que a pausa minta (Q15). O movimento que só existe para cumprir número vira enfeite: é o que a avaliação anti-IA acusa (M4, M1).

**Como conferir.**
- `node ferramentas/regua/conferir-passivas.mjs --base=<endereço> --pagina=<cada página>`: os oito casos, a 1440 e a 390 px (as propriedades, as três paradas, a contagem, a amplitude, o SVG, o que roda sem dono e a cobertura). Grava `.regua/passivas.json`.
- `node producao/ferramentas/conferir-pausa.mjs <base> <páginas>`: com a pausa e com movimento reduzido, 0 pixel muda.
- A régua dos quadros.
- **O que nenhuma das três vê:** se cada passiva tem mecanismo próprio (regra 1), se o objeto se move ao menos a cada 10 s (regra 5) e se o movimento diz alguma coisa. Isso é do crítico de fora, e das tiras de quadros em tempo real.

---

## 15. As receitas de cada técnica (desde 08.11.2026)

> **Para que serve.** O "como fazer" de cada técnica que a seção 0 libera, com a versão reduzida e o que se confere. Os pacotes e as versões estão na lista aprovada (`13-tecnologia-e-estrutura.md`, seção 10.0); a acessibilidade de cada uma, na seção 15.7 e em `16-acessibilidade.md`, seção 3.7. Fonte: `../estudos/2026-11-08-limitadores-e-conducao.md`, seção 4.4.3.

### 15.1 · A animação ligada à rolagem

1. **Primeiro o CSS:** `animation-timeline: scroll()` ou `view()`, dentro de `@supports (animation-timeline: scroll())` (Chrome 115, Safari 26, Firefox 159; Baseline desde 27.10.2026) [V]. Fora disso, o ScrollTrigger do GSAP.
2. **Com o GSAP,** a cena nasce em `gsap.matchMedia()`: em `(prefers-reduced-motion: no-preference)`, a animação; em `reduce`, o estado final. O `matchMedia` desfaz as animações e os ScrollTriggers quando a condição deixa de valer (https://gsap.com/docs/v3/GSAP/gsap.matchMedia()) [V]. Na ilha, o `useGSAP` do `@gsap/react`, que desfaz tudo na desmontagem.
3. **O conteúdo está no documento,** legível no primeiro quadro e sem a animação. O título e o lide da primeira tela não partem de opacidade 0 (seção 5, item 11).
4. **O texto partido** (letras, palavras, linhas) pelo SplitText do GSAP, que "Adds aria-label to the split element(s) and aria-hidden to the freshly-created line/word/character elements" [V]; a régua compara o `h1` lido com o desenhado.
5. **Medir:** a régua dos quadros na rolagem da cena, no celular 4× e na mesa. O `ScrollTrigger.refresh()` em cima de um clique piora o INP: chama-se depois da carga e do redimensionamento, nunca na ação.

**A peça:** `../tecnicas/lib/cena-presa.ts` (o `gsap.matchMedia()` com as condições, o "Reduzir movimento" e o `useGSAP`; desde 10.11.2026).

### 15.2 · A cena presa

1. **Ela revela o conteúdo aos poucos ou conta a história** (NN/g, "Scrolljacking 101"); nunca prende só para enfeitar.
2. **A rolagem continua nativa:** a cena não muda a velocidade nem a direção, e o visitante sai dela rolando, sem esperar a animação terminar.
3. **O curso é curto:** até três alturas de tela por cena, como ponto de partida, a medir com o crítico.
4. **Com movimento reduzido, a cena se solta:** as partes empilhadas, no estado final, sem nada preso.
5. **Em tela baixa e com o zoom de 200%, a cena também se solta** (a condição de altura no `matchMedia`, por exemplo `(min-height: 640px)`), para o texto refluir (WCAG 1.4.10).
6. **O foco do teclado** que entra na cena mostra o elemento focado sem encobri-lo (WCAG 2.4.11), e a âncora para dentro dela leva ao estado em que o alvo aparece.
7. **Conferir:** o teclado (Tab, espaço, Page Down, Home, End), a busca na página, o leitor de tela e o movimento reduzido, na cena inteira.

**A peça:** `../tecnicas/lib/cena-presa.ts` (`useCenaPresa`: a cena só com a tela de 640 px de altura ou mais e sem movimento reduzido; solta no resto).

### 15.3 · A rolagem com inércia

> O quadro "DEPENDE DOS SÓCIOS" da seção 5, item 8, vale aqui: até a revisão da ata pelos sócios, vale o texto da ata ("descartada em definitivo") nos contratos em curso.

1. **O `lenis`, 1.3.26 ou mais:** ele desliga a suavização com movimento reduzido (`respectReducedMotion: true`, o padrão); nunca desligar essa opção. O `@studio-freight/lenis` está renomeado e obsoleto.
2. **`anchors: true`** (por padrão, o Lenis impede as âncoras durante a rolagem) e **`data-lenis-prevent`** em toda área de rolagem interna (o menu, o diálogo, a lista).
3. **Só na mesa com ponteiro fino;** no toque, a rolagem nativa (conferir a opção de toque da versão instalada).
4. **Sem `scroll-behavior: smooth` do CSS** com o Lenis ligado, e sem `scroll-snap` do CSS, que ele não suporta.
5. **Com o GSAP:** `lenis.on("scroll", ScrollTrigger.update)`, `gsap.ticker.add((t) => lenis.raf(t * 1000))` e `gsap.ticker.lagSmoothing(0)`.
6. **O teste que decide:** o teclado e a barra de rolagem durante a inércia (a issue 107 do Lenis, aberta desde 2023, relata o bloqueio), a âncora, a busca na página e o foco. Se algum falha, o Lenis sai daquele site, e a decisão vai ao `decisoes.md`. **O corte da inércia** (desde 26.11.2026; a parte AJ do site do Atlas, levada ao kit pela decisão 38): no `keydown` e no `pointerdown` sobre a barra de rolagem (`clientX >= document.documentElement.clientWidth`), na fase de captura, `lenis.scrollTo(lenis.actualScroll, { immediate: true, force: true })`; daí em diante, a tecla e a barra seguem nativas. Medido no Atlas (26.11.2026): o PageDown e o Espaço param a inércia na hora, no Chrome e no WebKit. A peça `../tecnicas/components/ilhas/inercia.tsx` já o traz.
7. **O controle do site:** o botão de pausa do cabeçalho passa a oferecer também "Reduzir movimento", que desliga a inércia e solta as cenas presas, para quem não ajustou o sistema ("a button or toggle switch to reduce or turn off animation globally on your site", Val Head, https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/) [V]. A escolha vale só para a visita: nada se grava no aparelho (princípio 3).
8. **Um mecanismo só por site:** o Lenis ou o ScrollSmoother do GSAP, nunca os dois; a esteira prefere o Lenis (MIT).

**Só no site do Atlas e nos exemplos que ele hospeda: a configuração do Lenis e a página que abre no topo.** Para os sites de cliente, valem a lista acima e a trava da ata.

> **DECIDIDO em 14.11.2026,** a pedido do usuário, no site do Atlas ("a rolagem estilo Lenis, a 60 fps"; "sempre que for aberta uma nova aba, que o site comece no topo"). Entrou no kit do Atlas no commit `397e0e2`, como seção 15 deste documento; reintegrado aqui em 14.11.2026, na troca do kit pela versão de 10.11.2026 (`99-rastreabilidade.md`, seção 22). Vale para o site do Atlas; nos sites de cliente valem os itens 1 a 8 acima.

- **A rolagem suave é o Lenis** (`lenis`, MIT, versão exata pela regra dos 7 dias), numa ilha do layout do site. **Também nos sites de exemplo de nicho** (as demos que o site do Atlas hospeda; REVISTO em 26.11.2026, pelo condutor, decisões 32 e 38 do Atlas; antes, "nunca nas demos de outro site"): a mesma ilha, com a opção das demos, só na mesa com ponteiro fino (no toque, nem a instância), com `anchors: true` (as demos não têm a ilha das âncoras), destruída pela pausa e pelo movimento reduzido, e com `data-lenis-prevent` nas rolagens internas. A configuração: `autoRaf: true`, `lerp: 0.1`, `allowNestedScroll: true` (o menu e o simulador rolam por dentro) e o toque nativo (sem `syncTouch`).
- **O Lenis sai com o movimento reduzido e com o botão de pausa** (`html.ambiente-pausado`): destrói-se a instância, e a rolagem volta à nativa; ao retomar, volta a suave. Nunca `lenis.stop()`, que trava a página.
- **O CSS do Lenis entra junto:** `html.lenis { height: auto }` e `.lenis.lenis-smooth { scroll-behavior: auto !important }`. Com o `scroll-behavior: smooth` do `html` por baixo, os dois amortecimentos dão tranco.
- **A página abre no topo:** no script do `<head>`, antes da primeira pintura, `history.scrollRestoration = "manual"` e `scrollTo(0, 0)` quando não há âncora. Vale na aba nova, na recarga, na aba reaberta e na volta pelo histórico (o site do Atlas mantém o topo em tudo: `13-tecnologia-e-estrutura.md`, seção 3.7, regra 9). A âncora (`#`) continua com a ilha das âncoras.

**Como conferir, no site do Atlas.** Rolar com a roda em três páginas e contar os quadros (no Atlas, 59 a 60 por segundo, nenhum acima de 25 ms fora da primeira pintura de uma seção); com a pausa e com o movimento reduzido, sem a classe `lenis` no `html`; e, depois de rolar, a recarga, a volta e a aba nova em `scrollY` 0.

**A peça:** `../tecnicas/components/ilhas/inercia.tsx` e `../tecnicas/app/inercia.css` (desde 10.11.2026; com o quadro "DEPENDE DOS SÓCIOS" acima).

### 15.4 · A transição de página

A entrada por CSS da base continua (seção 8). A transição entre documentos do navegador não é Baseline (o Firefox tem só o nível 1), e a do React saiu da base pela régua dos quadros (28.10.2026). A transição com a assinatura (a cortina na cor da marca, a ficha que vira) entra em todo plano, onde a direção a desenha, com a régua dos quadros aprovando a navegação. Com movimento reduzido, 0 s. **O mecanismo e as condições** (desde 10.11.2026): o caminho (b) de `13-tecnologia-e-estrutura.md`, seção 3.7, regra 4, pelo `next-transition-router` da lista aprovada (seção 10.0), com a cortina na camada do layout, parada sobre o commit, sem fazer esperar e imediata com movimento reduzido e pelo teclado; a receita medida e a peça são a lacuna L3 do estudo de 10.11.2026.

**A transição com saída (a cortina, a ficha que vira)** (desde 10.11.2026, pelo condutor). A peça `../tecnicas/components/ilhas/transicao-de-pagina.tsx`, no `app/layout.tsx`, por fora do `template.tsx` e da caixa da entrada:
1. **A cortina mora no layout:** um `<div aria-hidden="true">` fixo, de tela cheia, na cor da marca (ou com a matéria do mundo da marca), em `transform` (fora da tela) e com `pointer-events: none`; nada fixo dentro da caixa da página (`13-tecnologia-e-estrutura.md`, seção 3.7, regra 4). O cabeçalho fica acima dela, parado.
2. **A saída cobre a tela:** no `leave`, a cortina entra pela Web Animations API, em `transform` (e `opacity`, se a direção pedir), em até 300 ms na mesa e 250 ms no celular (`13-tecnologia-e-estrutura.md`, seção 3.7, regra 4 (b), condição 3), com a curva `entrada` de `lib/movimento.ts`; no fim, `next()`. A limpeza devolvida cancela a animação, para que o segundo clique durante a saída valha (a conferir no protocolo de risco: se o pacote o ignora, a alternativa do item 9).
3. **O roteador troca a página por baixo da cortina:** o commit acontece com a tela coberta; a pré-busca do `<Link>` continua.
4. **A entrada descobre a tela:** no `enter`, depois de dois quadros (`requestAnimationFrame` duas vezes), a cortina sai pela curva `saida`, em 300 ms; no fim, `next()`. A entrada da página nova pela caixa do `template.tsx` não soma: com a cortina, a caixa entra sem deslocamento.
5. **Nada faz esperar:** o tempo da cortina antes do commit fica em até 300 ms na mesa e 250 ms no celular; pelo teclado (o Enter num vínculo: `event.detail === 0` no clique), a troca é imediata, sem cortina; com movimento reduzido (a `prefereMenosMovimento` do `ControleDoMovimento`), o `leave` chama `next()` na hora.
6. **O anúncio e o foco** ficam com o Next (o anunciador de rota); a cortina nunca recebe foco.
7. **A medida:** a régua dos quadros, gesto `navegacao`, no celular 4× e na mesa, em duas sessões (`15-desempenho.md`, seção 2.4), contra a entrada por CSS, em A/B intercalado (`../qualidade/08-desempenho.md`, seção 11, item 4). A gravação da tela a 60 quadros, à mão, confirma que nenhum quadro mostra a página velha e a nova ao mesmo tempo sem a cortina. **A porta da navegação com a cortina cobrindo o commit é pendente de decisão dos sócios** (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`); até lá, vale a porta de hoje: a régua dos quadros aprova a navegação, como na entrada por CSS.
8. **O pacote:** o `next-transition-router` 0.2.11 (MIT; beta, parado desde 06.2025), candidato na lista aprovada (`13-tecnologia-e-estrutura.md`, seção 10.0). Conferido em 10.11.2026 numa cópia da base com o Next 16.4.5 e o React 19.2.8, no Chrome a 1440 px: a cortina cobriu a tela num quadro, a página trocou por baixo e a cortina saiu; com movimento reduzido, a troca sem cortina; nenhum erro (`../tecnicas/README.md`). O segundo clique durante a saída, o teclado e o celular 4× ficam para o protocolo de risco do primeiro site.
9. **Alternativa sem pacote** (~70 linhas): a ilha intercepta o clique em `a[href^="/"]` (sem âncora, sem `target`, sem tecla modificadora), anima a cortina, chama `router.push` e descobre a tela quando o `usePathname` muda; vale se o pacote falhar numa versão nova do Next ou não deixar o segundo clique valer.

**A morfose de um par só** (a lista que vira o detalhe) fica fora desta receita: é a transição na mesma página, com `document.startViewTransition` e a medida própria.

### 15.5 · O 3D em React

1. Uma ilha `"use client"` que importa a cena por `next/dynamic` com `ssr: false`, montada quando a seção se aproxima da tela (`IntersectionObserver`), depois da primeira pintura ("ssr: false option is not supported in Server Components", https://nextjs.org/docs/app/guides/lazy-loading) [V].
2. O `<Canvas>` com `dpr={[1, 2]}`, o `PerformanceMonitor`, o `frameloop` trocado para `"never"` fora da tela e na pausa (a classe `ambiente-pausado` da ilha de pausa), e `"demand"` quando a cena só muda com a rolagem.
3. O `useGLTF(caminho, "/draco/")`, com o decodificador copiado para `public/draco/`; o modelo passado pelo `gltf-transform optimize in.glb out.glb --texture-compress webp` (Draco ou Meshopt; KTX2 com `uastc` ou `etc1s`). **A cena feita fora** vem do Blender, em glTF; o Spline serve só aos quadros da direção (`../componentes/README.md`, seção 4, item 1.1).
4. A reserva no mesmo lugar e tamanho, no HTML do servidor, que o canvas cobre quando fica pronto, e que volta na perda de contexto: por padrão, o pôster assado da própria cena (`node ferramentas/assar-poster.mjs --seletor='[data-cena="<nome>"]' --nome=<nome> --arquivos=<os arquivos da cena>`), com o conteúdo dela em HTML na mesma página (seção 7, condição 4). A captura sem janela desenha o WebGL pelo ANGLE ou pelo SwiftShader e pode diferir da GPU [I]: o pôster se confere ao lado da captura da cena viva, a densidade 2.
5. Com movimento reduzido, uma renderização só, na pose final.

**A peça:** `../tecnicas/components/ilhas/cena-3d.tsx` e `cena-3d-tela.tsx` (a reserva, os quatro casos de carga de `../tecnicas/lib/carga.ts`, o `dpr` com o `PerformanceMonitor`, o `frameloop` pela tela, pela pausa e pelo reduzido, a perda de contexto e o sinal `data-cena-pronta`; desde 10.11.2026).
6. **O pós-processamento medido** (`postprocessing`, `@react-three/postprocessing`, ou o fragmento próprio), só quando a direção pede o efeito (a profundidade de campo, o grão, a luz; revisto em 10.11.2026, pelo condutor):
   1. **Um passe só de tela cheia,** que junta o grão, a vinheta e a correção de cor (o `EffectComposer` do `postprocessing` com os efeitos fundidos num `EffectPass`, ou um fragmento único no motor próprio e no `ogl`), nunca um passe por efeito.
   2. **A conta antes:** a tela cheia a 390 × 844 na densidade 3 são ~2,96 MP por quadro, ~178 milhões de pixels por segundo a 60 quadros (a conta do estudo, `../estudos/2026-11-10-percepcao-premium/03-fundos.md`, seção 2); o passe roda a densidade 1,5 no celular e 2 na mesa, salvo prova na régua.
   3. **A medida:** a régua dos quadros no celular 4× e na mesa, com e sem o passe, e o tempo de GPU do rastro como aviso (o aparelho real, `../qualidade/08-desempenho.md`, seção 8).
   4. **Com movimento reduzido,** o grão parado (o tempo fixo); com a pausa, o laço para.
   5. **Os trechos** (o ruído, o grão, as misturas, a dissolução, o OKLab) vêm de `../componentes/glsl/`, com a licença conferida, e vão a `lib/glsl/` do site com o `LICENCA-<origem>.txt` ao lado (`../componentes/README.md`, seção 4, item 1.1).

### 15.6 · O Rive, o Lottie e o vídeo

1. **O WASM do runtime servido do próprio domínio** (o caminho local na API do runtime; conferir o nome da função na versão instalada). Nenhum pedido ao servidor do Rive nem do LottieFiles; com o bloco da política de `13-tecnologia-e-estrutura.md`, seção 5.4 (o `wasm`; o `worker-blob` com o `DotLottieWorker`).
2. **A animação liga-se à ilha de pausa:** pausada fora da tela, na pausa e com movimento reduzido (no quadro final).
3. **Os arquivos:** o do Rive pede o editor pago para sair sem a tela de abertura (o plano Free exporta com ela); os da comunidade do Rive são CC BY e entram com o crédito na página de créditos. Os do LottieFiles saem pela Lottie Simple License (uso comercial sem crédito, conferido arquivo a arquivo); o trabalho para cliente no editor do LottieFiles pede o plano de equipe (`13-tecnologia-e-estrutura.md`, seção 9.4).
4. **O vídeo de ambiente** mudo, com pausa, com o pôster e sem tocar com movimento reduzido; **o de conteúdo** com os controles, sem tocar sozinho, com a legenda, a audiodescrição ou o equivalente e a transcrição, e o fluxo adaptativo do próprio domínio quando é longo; **o ligado à rolagem** na versão própria, com o pôster com movimento reduzido (`08-imagem-e-fotografia.md`, seções 9.1 a 9.3, desde 10.11.2026; `16-acessibilidade.md`, seção 3.7).

**As peças:** `../tecnicas/components/ilhas/animacao-rive.tsx` (o Rive com o WASM local) e `../tecnicas/components/ilhas/video-de-ambiente.tsx` (o vídeo de ambiente), desde 10.11.2026.

### 15.7 · A acessibilidade de toda técnica

| Técnica | A pausa (2.2.2) | A versão reduzida (2.3.3, adotada) | O que se confere |
|---|---|---|---|
| Rolagem ligada | Não se move sozinha: dispensa | O estado final | O conteúdo no documento, legível sem a animação |
| Cena presa | Dispensa | A cena solta, empilhada | O teclado, a busca na página, o zoom de 200%, o foco não encoberto |
| Inércia | Dispensa | A rolagem nativa | O teclado e a barra durante a inércia, a âncora, a área interna |
| 3D, Rive, Lottie, shader em laço | **Obrigatória** quando passa de 5 s | A pose ou o quadro final | O canvas com `aria-hidden` ou com nome e equivalente em HTML |
| Vídeo de ambiente | **Obrigatória** | O pôster | Sem som; parado fora da tela |
| Vídeo de conteúdo | Não toca sozinho: os controles bastam | O pôster até a pessoa tocar | O som só pela pessoa (1.4.2); a legenda (1.2.2); a audiodescrição ou o equivalente (1.2.5); a transcrição em HTML |
| Vídeo ligado à rolagem | Não se move sozinho: dispensa | O pôster | O conteúdo no documento; a régua dos quadros na rolagem |
| Qualquer uma | — | — | Nada pisca mais de três vezes por segundo (2.3.1; a opacidade nunca vai a zero em menos de 600 ms, seção 14) |

**Objetivo.** A lei, pela NBR 17225:2025, exige a pausa (5.15.1) e o limite de flash (5.15.4); o `prefers-reduced-motion` em toda animação é a recomendação 5.15.2, que a casa adota em todo site (`16-acessibilidade.md`, seção 1). A técnica livre só é livre com isso.

### 15.8 · O efeito sobre a foto de pessoa (desde 10.11.2026)

> **DECIDIDO em 10.11.2026,** pelo condutor (`../estudos/2026-11-10-limitantes-de-design/correcoes/03-T13-T24-L1-L4-movimento-e-tecnica.md`, T17). A regra da foto do cliente não muda (`17-conformidade-e-normas.md`, seção 3.6; `08-imagem-e-fotografia.md`, seção 5.1); entra o que a técnica pode fazer em volta da pessoa.

A pessoa real (o rosto e o corpo) nunca se deforma, se refrata, se desfoca nem recebe grão, véu ou troca de cor, em repouso ou em movimento. O movimento acontece **na passagem**, e não na pessoa:
1. **A revelação por máscara:** o recorte que avança (`clip-path`, a máscara em SVG ou em shader), a dissolução em grão **da máscara** (cada pixel mostra a foto original ou o fundo, nunca uma mistura alterada), a cortina. Em repouso, a foto é o original.
2. **A troca entre dois retratos** pela mesma máscara: cada pixel é de A ou de B, sem deslocamento nem separação de canais; a dissolução simples (`opacity`) entre as duas fotos inteiras, de até 400 ms, vale como passagem.
3. **O movimento da foto inteira:** o deslocamento (`translate`, o parallax) e a escala uniforme dentro do limite da régua da imagem (nenhuma foto acima de 1,25× a densidade-alvo: `../qualidade/02-regua.md`, seção 13). Nunca a perspectiva que distorce.
4. **O efeito livre fica no que não é pessoa:** o objeto, o lugar, a textura e o fundo recebem o deslocamento, a lente, a refração, o vidro e a separação de canais. Na foto que tem pessoa e lugar, o efeito só na área fora da **máscara da pessoa**, desenhada à mão sobre a silhueta (no mesmo registro do recorte de cada foto no componente de foto do site, como o `components/foto.tsx` do site de Andreia Meireles), com 16 px de folga; o crítico confere quadro a quadro no protocolo de movimento.
5. **O termo de autorização de imagem:** pendente de decisão de quem os sócios definirem para a parte legal (era de Matheus Azevedo Abreu, que saiu da sociedade em 28.11.2026; decisão 55) (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`), o texto que cita o uso em movimento. Até lá, vale o termo de hoje (`08-imagem-e-fotografia.md`, seção 5: quais imagens, em quais canais, por quanto tempo e como revogar), e o uso em movimento se limita aos itens 1 a 3, que mostram a foto original.
6. **Com movimento reduzido:** a foto aparece no estado final, sem a passagem.

**Como conferir:** a conferência quadro a quadro do crítico (nenhum pixel da máscara da pessoa alterado em repouso) e a régua dos quadros na passagem.

### 15.9 · O som (desde 10.11.2026)

> **DECIDIDO em 10.11.2026,** pelo condutor (a lacuna L10 do estudo dos limitantes de design, que a numerava 15.8). A regra de `14-funcionalidades/08-peca-assinatura.md`, seção 6, fica (raro, com o consentimento, nunca sozinho); esta é a receita técnica. A peça: `../base/lib/som.ts` e `../base/components/ilhas/chave-do-som.tsx`, sem dependência.

1. **Nada antes do clique.** O `AudioContext` nasce no clique em "Ligar o som" (`chave-do-som.tsx`, um `<button aria-pressed>` com os estados de repouso, hover, foco visível, pressionado, carregando e desabilitado); só então os arquivos se baixam de `public/som/`, em Opus (`.webm`) e AAC (`.m4a`), escolhidos pelo `canPlayType`.
2. **O volume:** um ganho mestre (`GainNode`) a 0,5 por padrão e um controle à vista; toda entrada e saída em rampa de 150 ms (`linearRampToValueAtTime`), para nunca estalar.
3. **A pausa:** a ilha de pausa (`ambiente-pausado`) silencia; a aba oculta (`visibilitychange`) e a peça fora da tela (o `IntersectionObserver` da peça) suspendem o contexto (`ctx.suspend()`).
4. **Dois tipos:** o ambiente (o laço baixo, sob a fala de quem visita) e a resposta (um som curto, de até 300 ms, no toque de uma peça, pela `tocarResposta`; nunca na ação principal, nunca no teclado de uso frequente).
5. **O som não leva informação:** cada som tem o equivalente visual; o site diz tudo sem ele.
6. **O movimento reduzido** não desliga o som, que não é movimento; o som que acompanha uma peça que não se move não toca.
7. **A origem:** a gravação do próprio ofício, com o cliente (a navalha, a água, a porta), ou o acervo com a licença conferida no dia e registrada como as imagens (`08-imagem-e-fotografia.md`, seção 2.2).
8. **A medida:** nenhum pedido de áudio na carga (a régua, passagem 1, conta os pedidos); o peso relatado.
9. **A biblioteca:** nenhuma; a Web Audio basta. Um pacote como o Howler só pela seção 9 de `13-tecnologia-e-estrutura.md`, se a receita nativa não bastar.
10. **A escolha lembrada** entre as visitas: pendente de decisão dos sócios (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`, a regra T9). Até lá, a escolha vale só para a visita: nada se grava no aparelho (`13-tecnologia-e-estrutura.md`, seção 3.8, regra 1).

**No roteiro:** a rota da N3 declara se há som e por quê; o protótipo da N5 grava o vídeo com o áudio; a N6, item 5, constrói (`../01-roteiro-da-sessao.md`, etapa 4 e etapa 6). Em que plano o som entra segue a seção 4: a técnica não tem plano.

**Como conferir:** `npm test` (`testes/som.test.ts`: nenhum contexto nem arquivo antes do clique, a rampa, a resposta só com o som ligado, a suspensão); a régua, sem pedido de áudio na carga; o teclado na chave (Tab, Enter, espaço; o volume pelas setas).

### 15.10 · A sequência de quadros: a rolagem, o cursor ou o arraste percorrem um vídeo (desde 18.11.2026)

> **De onde vem:** o estudo do motionsites.ai (`../estudos/2026-11-18-motionsites/00-relatorio.md`, família 2): é a técnica do objeto que gira com a rolagem, do voo pela paisagem, do produto que gira no arraste e do retrato que segue o cursor, a mais usada na amostra. A regra do vídeo ligado à rolagem continua a de `08-imagem-e-fotografia.md`, seção 9.3; esta é a receita da peça.

1. **O vídeo:** o real primeiro (o voo pela sala, a volta em torno do produto num prato giratório, o ofício), filmado a 4K com tripé ou estabilizador, sem corte, com a luz constante; o gerado só dentro de `08-imagem-e-fotografia.md`, seção 2.1. De 3 a 6 s bastam: a rolagem estica o tempo.
2. **Os quadros:** `node ferramentas/preparar-video.mjs <original> <nome> --tipo=rolagem --quadros=90` (60 a 120, em AVIF); a do celular no enquadramento dele, com outro nome (`<nome>-celular`, `--larguras=1080`, menos quadros). O `quadros.json` da pasta dá `quadros`, `largura`, `altura` e `formato`. O pôster: o quadro escolhido, pelo `preparar-fotos` (é a reserva, a versão reduzida e o LCP).
3. **A peça:** `../tecnicas/components/ilhas/sequencia-de-quadros.tsx`, com `../tecnicas/lib/sequencia.ts` e o teste. Os modos:
   - `rolagem`: o progresso do alvo (o pai, por padrão) na tela; na cena presa, a seção alta com a peça `sticky` dentro, e `inicio={0} fim={1}`;
   - `ponteiro`: o quadro pela posição do cursor na largura da tela, suavizado, só com ponteiro fino; no toque, o pôster;
   - `arrastar`: o produto que gira, com `role="slider"`, o nome (`rotulo`), o valor lido (`modeloDoValor`, "Vista {n} de {total}"), as setas, Home, End, PageUp e PageDown; é conteúdo manipulado pela visita e fica também com movimento reduzido.
4. **A carga:** pelos quatro casos de `../tecnicas/lib/carga.ts` (o `arrastar`, na primeira intenção), as pontas e os meios primeiro, quatro de cada vez, decodificados antes de desenhar; com a economia de dados, só o pôster.
5. **O que se garante sem configurar:** o desenho só quando o quadro muda; a resolução até 2× e nunca acima do quadro; o quadro que falta trocado pelo carregado mais perto; parada fora da tela; nos modos decorativos, com movimento reduzido, o pôster e nenhum quadro baixado.
6. **O texto não mora no vídeo:** o título, as anotações e os números ficam em HTML por cima ou ao lado, lidos de `conteudo/` (a seção 7, condição 4, vale aqui).
7. **Como conferir:** `npm test`; a régua dos quadros na rolagem da cena, no celular 4× e na mesa (a peça, na página de prova de 18.11.2026: 95,5% e 99,5% em dia); o teclado no `arrastar`; o reduzido sem canvas; nenhum pedido a outro domínio.

### 15.11 · A profundidade em camadas: o título entre os planos (desde 18.11.2026)

> **De onde vem:** a família 3 do mesmo estudo (o céu, o título e o prédio por cima; a palavra atrás do produto; a fruta desfocada na frente). É a forma mais barata de profundidade, sem WebGL.

1. **Os planos:** o fundo (a foto, o campo de cor da marca ou o vídeo de ambiente), o tipo e o recorte por cima (o objeto, o produto, a arquitetura). O tipo fica no HTML, inteiro e legível; o recorte só cobre parte dele, e o que ele cobre não pode ser a única ocorrência de uma informação (o nome lido é o do HTML; a régua compara o `h1` lido com o desenhado).
2. **O recorte:** `node ferramentas/recortar-contorno.mjs` (local; nenhuma foto do cliente vai a serviço de terceiro). Na foto do cliente, só com a autorização escrita que cite o recorte (a pessoa recortada é imagem de pessoa: Código Civil, art. 20; a lição do site da Andreia Meireles, 13.11.2026); na cena gerada pela direção, marcada, pelas condições de `08-imagem-e-fotografia.md`, seção 2.1 (desde 19.11.2026).
3. **O movimento:** a paralaxe pequena (de 4 a 10% da altura do plano), a mesma nos dois planos de imagem e nenhuma no tipo, ou o tipo correndo na horizontal com a rolagem (15.1); só `transform`. O plano da frente desfocado, se houver, é imagem já desfocada, e não `filter: blur` animado (`../qualidade/08-desempenho.md`).
4. **A cor que troca com o produto:** o fundo em `background-color` com transição curta, na troca do item pela ação de quem visita, e nunca sozinho.
5. **O reduzido:** os planos parados, na pose de leitura.
6. **O contraste:** o tipo sobre a foto mede o contraste no pior ponto (`npm run paleta` não alcança a foto: `node ferramentas/regua/conferir-cor.mjs` na captura).
7. **Como conferir:** a régua (o `h1` lido e o desenhado; o contraste); a régua dos quadros na rolagem da cena; a captura a 390 px, com o recorte que não esmaga o tipo.

### 15.12 · As partículas, a nuvem de pontos e a galeria no espaço (desde 18.11.2026)

> **De onde vem:** as famílias 4 e 5 do mesmo estudo. Cabem na ilha da cena 3D (`../tecnicas/components/ilhas/cena-3d.tsx`) e nas seis condições da seção 7; esta é a receita até a peça própria (pendente: `../estudos/2026-11-18-motionsites/00-relatorio.md`, seção 8, item 5).

1. **A nuvem de pontos:** um `Points` do three.js com os pontos tirados de uma imagem (os pixels acima de um limiar de luminância, amostrados), da superfície de um modelo (o `MeshSurfaceSampler` dos exemplos do three) ou de um texto desenhado num canvas; o tamanho do ponto e o brilho no shader, com os ruídos do catálogo (`../componentes/glsl/`). A rolagem mistura duas posições (a forma e a dispersão) por um uniforme, e o cursor afasta os pontos perto dele.
2. **O limite:** de 20 a 80 mil pontos no celular, medidos pela régua dos quadros [I: a calibrar na peça]; a resolução até 2×; o laço parado fora da tela e na pausa.
3. **De quê:** o monograma, o objeto do ofício, a paisagem. **Nunca a pessoa ou o corpo nos nichos de saúde** (a seção 7, "O que o conselho limita"); o retrato em pontos de quem quer que seja é imagem de pessoa, com a autorização escrita.
4. **A galeria no espaço** (a esfera de fotos, a parede infinita que se arrasta): planos com as fotos do cliente, numa esfera ou numa grade que se arrasta com inércia; **a lista das mesmas fotos existe em HTML** (a navegação pelo espaço é a apresentação de uma lista que existe, seção 7, condição 4), com o foco e o teclado. O desfoque do arraste é efeito de shader, nunca `filter` no DOM.
5. **O reduzido:** a pose final parada (a forma, e não a dispersão); a galeria vira a grade em HTML.
6. **Como conferir:** a régua dos quadros (o laço de partículas pesa na GPU: a medida no aparelho real antes da porta); a barreira do travamento com a cena na capa; o teclado na galeria.

### 15.13 · O filtro estilizado e o cursor que pinta (desde 18.11.2026)

> **De onde vem:** a família 6 do mesmo estudo (a cidade 3D em caracteres; a tinta que o cursor espalha e revela a cor nas letras).

1. **O filtro sobre a cena:** o pós-processamento (`postprocessing` e `@react-three/postprocessing`, da lista aprovada) com um efeito próprio: os caracteres (uma textura de glifos, escolhidos pela luminância da célula), o pontilhado, o meio-tom, o grão da casa (`../componentes/glsl/grao-da-casa.glsl`). O filtro é a linguagem da marca, e não um efeito solto: entra pela rota da direção.
2. **O cursor que pinta:** uma textura pequena (de 128 a 256 px) que o ponteiro alimenta e que se apaga sozinha a cada quadro, usada como máscara entre duas camadas (a forma e a cor, a foto e a ilustração). Só com ponteiro fino; no toque, a camada final; nunca sobre o texto que se lê.
3. **O reduzido:** o filtro fica, parado (é a imagem); a tinta não corre: a camada final aparece inteira.
4. **Como conferir:** a régua dos quadros com o ponteiro em movimento (o gesto "figura"); o contraste do texto por cima, no pior ponto.

### 15.14 · A viagem de câmera ligada à rolagem: a fórmula e as tecnologias dos premiados (desde 26.11.2026)

> **De onde vem:** o estudo da parte AP do site do Atlas (a viagem do globo ao balcão; `direcao/prototipos/adicoes-r7/estudo.md` no repositório do Atlas), com sete premiados do Awwwards: Prometheus Fuels (Active Theory, Site do Ano 2021), Pioneer – Corn Revolutionized (Resn, Site do Ano 2020), Igloo Inc (abeto, Site do Ano 2024), Edolus (Vertex3D), Explore Primland (Outpost), Why Zero (BUNQ LABS) e USAvionix (basement studio), os quatro últimos Site do Dia. As tecnologias foram conferidas em 26.11.2026 nas páginas do Awwwards ("Technologies & Tools") e nos estudos de caso dos estúdios (o registro em `99-rastreabilidade.md`, seção 31). Pedido do condutor: "caso sim, registre isso dentro da esteira de produção".

**A fórmula** (os ingredientes do estudo; a técnica se adota, a tela e o código dos premiados não se copiam, `12-inspiracao-e-referencias.md`, seção 7):

1. **Uma câmera, uma rota, sem corte:** uma trajetória contínua do começo ao fim (Pioneer, Edolus, USAvionix) [V].
2. **Um número manda em tudo:** o progresso da rolagem, suavizado, dirige a câmera, a lente e as passagens.
3. **A passagem de escala acontece no assunto,** e não por fusão de cor ou corte seco (USAvionix: "Every transition happens on the subject") [V].
4. **A descida em escalas encadeadas** (Edolus: satélite, cidade, centro de dados, rack, chip) [V].
5. **O compasso:** o trânsito é rápido e os capítulos são lentos (Edolus: o mergulho final rola 2,5 vezes mais devagar) [V], com curvas próprias.
6. **A profundidade real,** com a luz da cena.
7. **O detalhe cresce com a chegada:** o mais fino fica no fim.
8. **Tudo pronto antes do uso.**
9. **A tela da cena fica no lugar** e a câmera anda dentro dela. Prender a seção, ou parar a imagem nos capítulos (Pioneer e Edolus assentam no capítulo mais próximo) [V], é escolha da direção de arte e do condutor, nas condições da seção 15.2; no site do Atlas vale a regra de 03.11 (nada preso), e a variante presa da viagem espera a decisão do condutor.

**As tecnologias recorrentes** (confirmadas em dois ou mais dos sete; entre parênteses, onde) [V]:

| Tecnologia | Em quantos | Ingrediente | Quando usar | O que a esteira já diz |
|---|---|---|---|---|
| **WebGL** numa tela única (`canvas`) | 7 de 7 | 1, 6 | A viagem com profundidade real; o CSS 3D (seção 15.11) basta quando a cena é de poucos planos chapados | As seis condições do 3D (seção 7) |
| **three.js** (Pioneer, Igloo, Primland r179, Why Zero r160); o PlayCanvas no Edolus | 4 de 7 | 1, 6 | O motor padrão da viagem | Na lista aprovada (`13-tecnologia-e-estrutura.md`, seção 10.0); a receita, seção 15.5 |
| **GSAP**, com o CustomEase para as curvas próprias (CustomEase no Primland e no Why Zero) | 5 de 7 (Pioneer, Igloo, Edolus, Primland, Why Zero) | 2, 5 | O compasso por trechos e as curvas da marca | Seção 15.1; os tokens, seção 16 |
| **Texturas comprimidas para a GPU** (KTX2 e afins: Pioneer, Primland, Why Zero) e **modelos comprimidos com Draco** (Igloo, Primland) | 3 e 2 de 7 | 8 | Toda cena com modelo ou textura grande | Seção 15.5, item 3; o CSP, `13-tecnologia-e-estrutura.md` (os decodificadores servidos do próprio site) |
| **A luz e as sombras assadas** em textura no programa 3D, em vez de luz em tempo real (Pioneer, Primland) | 2 de 7 | 6, 8 | A cena com luz bonita no celular intermediário | — (novo) |
| **O pós-processamento** (Pioneer: brilho e ruído; Igloo: antisserrilhado e profundidade de campo; Primland) | 3 de 7 | 6 | Só quando a direção pede o efeito | Seção 15.5, item 6 (um passe só, medido) |
| **A instância na GPU** (Igloo: `BatchedMesh`; Primland) | 2 de 7 | 7, 8 | Muitos objetos iguais: prédios, árvores, produtos na prateleira | — (novo) |
| **A passagem por shader** (Igloo: as seções desenhadas fora da tela e compostas por um shader de passagem; Primland: a troca de estação por máscara com uma frente) | 2 de 7 | 3 | A passagem entre cenas no assunto, quando a borda ou o recorte não bastam | — (novo); as fusões de cor ficam fora do Atlas por decisão do condutor (26.11.2026) |
| **A carga sob demanda** (Pioneer, Igloo, Primland) | 3 de 7 | 8 | Sempre | Seção 15.5, item 1; `15-desempenho.md` |
| **A rota da câmera editada no navegador** (Prometheus: o artista ajusta a câmera num painel lateral; Igloo: a prévia e as ferramentas próprias; Primland: o Theatre.js para o designer) | 3 de 7 | 1, 5 | Na criação da rota, só como ferramenta do estúdio | O Theatre.js: o núcleo Apache-2.0, o estúdio AGPL nunca no pacote final (`13-tecnologia-e-estrutura.md`, seção 10) |
| **O Blender** para a cena (Pioneer, Igloo, Primland, Why Zero) | 4 de 7 | 6, 7 | A cena feita fora, exportada em glTF | Seção 15.5, item 3; `22-repertorio.md` |

**O que é recorrente e não se adota:**

- **O texto e a interface desenhados no WebGL** (Pioneer, Igloo e Why Zero, com letras em MSDF ou num atlas de imagem): o texto deixa de existir para o leitor de tela, para a busca e para as IAs. Na esteira, o conteúdo nunca mora só na cena (seção 7, condição 4; `21-busca-e-ias.md`).
- **A rolagem própria, com a página que não rola de verdade** (Pioneer e Why Zero: a roda e o dedo viram velocidade num valor próprio): quebra o teclado, a busca na página e a barra de rolagem. Na esteira, a rolagem continua nativa, com o Lenis como opção (seção 15.3), e o sequestro da rolagem segue vedado (`11-anti-ia.md`, M8).

**Uma vez só (não recorrente, fica como referência):** o Lenis (Primland), o ScrollTrigger (Primland), o Theatre.js como biblioteca (Primland), o glTF citado como formato (Why Zero), o Howler para o som (Why Zero).

**Não confirmado:** o motor da Prometheus Fuels (o Awwwards só lista "WebGL") e o do USAvionix (lista "WebGL" e "Next.js"); os níveis de qualidade por aparelho e a subida das texturas à GPU antes do uso, que o estudo da parte AP descreve, mas que as fontes lidas não confirmam em dois sites.

**Os limites que continuam valendo,** sem exceção pela fórmula:

- a licença, a versão com sete dias de idade e o registro no catálogo, sob demanda (`13-tecnologia-e-estrutura.md`, seção 10; `../componentes/README.md`);
- tudo servido do próprio site, sem terceiros, sem cookie;
- 60 quadros por segundo, medidos pela régua dos quadros na mesa e no celular 4× (`../qualidade/02-regua.md`, seção 12);
- só transform e opacidade no DOM, ou o canvas e o WebGL, sem Layout nem Paint na rolagem (seção 5);
- a pausa e o movimento reduzido param tudo e mostram a pose final (seção 15.7);
- a reserva sem WebGL, no mesmo lugar, por padrão o pôster assado (seção 15.5, item 4);
- nada de névoa nem de fusão de cor entre as cenas quando a direção de arte do site as recusou (no Atlas, decisões 35 e 36 de 26.11.2026).

**Como conferir:** a régua dos quadros com o gesto "rolagem"; o rastro com Layout e Paint zerados na rolagem; a pausa e o movimento reduzido; a reserva com o WebGL desligado; o teclado (Page Down, Espaço, Home, End) atravessando a viagem inteira.

### 15.15 · A qualidade adaptativa: três níveis, do aparelho e dos quadros (desde 26.11.2026)

> **De onde vem:** a parte BA do site do Atlas (`registros/atlas/construcao-2026-11-19/parte-BA.md` e as medidas em `fluidez-ba/`, no repositório do Atlas), feita pelas decisões 42 e 44. O kit a recebeu pela decisão 45, item G. **Os três níveis, como a BA os construiu, são a regra aprovada pelo condutor na decisão 46** ("aprovo todas as opções no pdf"). Esta técnica cumpre o princípio 15 (`00-principios.md`): a fluidez em primeiro. A peça é `../tecnicas/lib/qualidade.ts`, e o teste dela, `../tecnicas/testes/qualidade.test.ts`.

**Os três níveis.** O nível fica no `<html data-qualidade>`, que não existe no nível cheio:

| Nível | O que muda |
|---|---|
| **2, o cheio** | O desenho aprovado. Os canvas e o WebGL usam a densidade da tela, até DPR 2, dentro de um orçamento de pixels por canvas: o de uma janela de 1440 × 900 a DPR 2. Até essa janela, nada muda. Acima dela, a densidade cai, para cerca de 1,6 a 1920 × 1080. O WebGL tem antisserrilhado, e o vidro tem a refração. |
| **1, o médio** | Sai a refração do vidro, e fica o desfoque do CSS. Os canvas desenham com metade dos pixels do orçamento. |
| **0, o baixo** | Tudo o que muda no médio. Além disso, os desfoques grandes do vidro (16, 18 e 20 px) caem para 8 px; os de 6 e 3 px não mudam. O WebGL perde o antisserrilhado (que se escolhe na criação do renderizador), e os canvas desenham a DPR 1 numa janela comum, com um quarto do orçamento e nunca abaixo de DPR 1. |

**O começo, pelo aparelho:**
- com a economia de dados (`navigator.connection.saveData`), o nível começa no baixo;
- com `deviceMemory` ou `hardwareConcurrency` até 2, no baixo;
- com qualquer um dos dois até 4, no médio;
- nos outros casos, no cheio.

Sem a informação, cada medida conta como 8: o Safari e o Firefox não expõem a memória. O tamanho da tela vezes o DPR não muda o nível. Ele entra pelo orçamento de pixels de cada canvas, em `dprPara(largura, altura)`.

**O monitor, ao vivo:**
- Os laços que já animam marcam o quadro com `marcarQuadro()`. No Atlas, são o globo da capa, a viagem e o Lenis.
- Enquanto houver marca no último meio segundo, o monitor conta os quadros numa corrente própria de `requestAnimationFrame`. Essa corrente não descansa, então um intervalo longo é atraso, e não laço parado.
- Se, de 90 intervalos, 30% passam de 25 ms (um quadro perdido a 60 Hz), o nível desce um degrau. Depois vêm 3 s de carência.
- Um intervalo acima de 1 s é a aba escondida, e não conta.
- **O nível só desce, nunca sobe na mesma visita,** para não oscilar.
- O evento `EVENTO_DA_QUALIDADE` avisa quem precisa refazer: o canvas mede de novo, e o vidro tira a refração na hora.

**Nada se grava no aparelho.** O nível vive no módulo e no atributo durante a visita inteira, porque a troca de página do App Router não recarrega. Não há cookie nem armazenamento: a régua exige 0, e com o `sessionStorage` ela reprovou.

**O que acompanha os níveis,** e vale em qualquer nível (as causas que a BA mediu):
1. **A montagem pesada em pedaços.** O download, a descompressão, as malhas, a compilação e os desenhos de aquecimento não correm numa tarefa só. A montagem cede a vez à linha principal entre cada passo e entre cada desenho de aquecimento, e o que não precisa estar pronto na hora vai para o ocioso (`15-desempenho.md`, seção 5.11). Abortada no meio, ela solta o renderizador.
   - O caso: a viagem do Atlas montava numa tarefa de 416 ms na mesa larga (CPU 2×) e de 829 ms no celular (CPU 4×). A tarefa se repetia a cada volta a `/`, porque o App Router remonta a ilha: 758 ms a 4×.
   - Dentro dela, o `computeVertexNormals` do three.js levava 329 ms sozinho. Ele foi trocado pelo mesmo cálculo num laço sobre o `Float32Array`, igual bit a bit.
2. **O efeito parado fora da tela** e com a aba escondida (seção 5, item 5).
3. **O mapa da refração do vidro guardado** pela chave (os 8 últimos). A troca de página refaz só o nó SVG, e não o laço por pixel nem o PNG do mapa. Antes, eram de 35 a 40 ms por elemento a 4×.

**O que não cai** (a BA mediu e deixou de fora): o detalhe da malha 3D, porque a malha aprovada não era o custo (o custo estava na montagem); a liberação da memória da GPU fora da seção, porque a volta subiria tudo de novo; e o pulo de quadros do giro no nível baixo, porque mudaria o movimento. Se um site precisar disso, mede-se antes e a mudança vai ao condutor em PDF.

**O perfil obrigatório de medida** (além dos perfis da régua dos quadros, `../qualidade/02-regua.md`, seção 12):
- a mesa de 1440 × 900;
- **a tela grande: 1920 × 1080 a DPR 2, com a CPU a 2× e a 4×;**
- o celular a 4×.

Em cada perfil, mede-se a abertura (a maior tarefa, o TBT e a memória) e o ritmo da rolagem e da navegação. A régua dos quadros ainda não tem o perfil da tela grande. Até tê-lo, ele se mede com os scripts da parte BA (`fluidez-ba/larga.mjs` e `abertura.mjs`, no repositório do Atlas).

**A prova forçada,** a 1920 × 1080 a DPR 2, com 40 s de rolagem:
- a 6×, o nível desce e não volta a subir, nem na troca de página;
- a 1×, fica no cheio do começo ao fim;
- nada se grava.

**O caso real: o Mac mini M2 de 8 GB do condutor,** numa janela de Chromium de cerca de 1.900 px. O site do Atlas travava ali e aprovava a régua na mesa de 1440 × 900 a DPR 1. Os números são da parte BA: mediana de 3 voltas, 60 Hz. Foram medidos no Chrome sem janela, com a CPU estrangulada, e não no próprio aparelho do condutor.

| Medida | Mesa larga (1920 × 1080, DPR 2) | Celular 4× |
|---|---|---|
| A maior tarefa na abertura de `/` | 416 → 70 ms (2×) | 829 → 171 ms |
| O TBT na abertura de `/` | 443 → 56 ms (2×) | 1.075 → 369 ms |
| A memória do JS | 19,3 → 11,8 MB (2×) | 12,8 → 9,9 MB |
| A navegação a partir de `/`, quadros em dia / pior intervalo em batidas | 75,7% / 22 → 86,6% / 16 (2×); 60,0% / 41 → 67,1% / 32 (4×) | 64,4% / 40 → 73,9% / 9 |

A navegação melhorou nas oito páginas, nos três perfis. Ainda reprova a porta (95%, p95 em 1 batida, pior em 3). O que sobra é a renderização da página nova pelo React, de cerca de 100 ms a 4×, e o primeiro quadro da capa. Depois, o globo da capa num worker, o pôster até o primeiro quadro dele e a viagem montada perto dela (as partes BF a BH, decisão 47) tiraram da chegada tudo menos o React; e a navegação a 4× passou a aviso (`15-desempenho.md`, seção 2.4). A rolagem aprovou antes e depois em todas as páginas.

**Como conferir:**
- o teste da peça;
- a prova forçada;
- a régua (0 armazenamento);
- as capturas do nível cheio iguais às do desenho aprovado até 1440 × 900 (na BA, a viagem saiu com 0 pixel diferente acima de 8 níveis);
- o perfil da tela grande, antes e depois, no relatório de QA.

---

## 16. Os tokens por contexto, o gesto e o que pesa (desde 10.11.2026)

> **DECIDIDO em 10.11.2026,** pelo condutor (Matheus Castro Oliveira de Luna Garcia), sobre o estudo `../estudos/2026-11-10-percepcao-premium/02-animacoes.md` (as 20 regras, os 25 conflitos e os tokens, seção 3). Os valores marcados [I] são inferência do estudo, e não especificação: valem como ponto de partida e se ajustam pela régua dos quadros e pelo olho do condutor.

**Regra.** A interface tira o tempo, a curva e a escala dos tokens da base (`app/movimento.css`; `lib/movimento.ts` nas ilhas), por faixa de contexto, e não de um valor único. A cena coreografada continua com o roteiro do `identidade.md` (seção 2).

**A duração, por tipo e por tamanho, na mesa, em ms** (P: até 64 px, o ícone e a dica; M: até 480 px, o botão, o menu e o cartão; G: o painel, a folha e o diálogo; T: a tela cheia e a página):

| Tipo \ tamanho | P | M | G | T |
|---|---|---|---|---|
| Pressão (`:active`) | 100 | 120 | 120 (a peça grande responde em luz) | — |
| Entrada | 150 | 200 | 300 | 400 |
| Saída (0,75 a 0,8 × a entrada) | 110 | 150 | 230 | 300 |
| Movimento, à vista | pela distância (abaixo) | pela distância | pela distância | — |
| Confirmação, uma vez | 300 (o ícone) | 400 a 600 (o pulso) | 400 a 600 | — |
| Troca de estado | 300 (ícone) | 150 a 200 (cor, `ease`) | 200 | — |

- **No celular:** o teto de 300 ms para o G e o T (seção 11); a folha de borda inteira é a exceção (seção 2).
- **Pelo teclado:** 0.
- **A duração pela distância** [I]: `t(d) = clamp(120 ms, 100 ms + 6 ms × √d, t_max)`, com o `t_max` de 400 ms na mesa e de 300 ms no celular, e mais 40 ms se a peça cobre mais da metade da tela (`duracaoPorDistancia()`). A raiz, porque o olho percebe a velocidade; o Material diz que a duração cresce com a distância e a área [H].

**As escalas e os deslocamentos.** A pressão encolhe de 2 a 5 px, pelo tamanho (0,96 no pequeno, 0,97 no botão, 0,985 na peça grande; `escalaDePressao()`); a entrada parte de 0,97 na dica, 0,95 no menu e 0,96 no diálogo, nunca de 0; o deslocamento é de 4, 8 ou 16 px; o desfoque animado, de 2 ou 4 px, com o teto de 10 px (seção 5, item 1).

**A coreografia, com teto.** Uma entrada por recipiente (o menu entra, os itens vêm com ele); o passo de 40 ms com o teto pela frequência e só os seis primeiros (seção 2); as saídas, juntas; o elemento do LCP não espera (seção 5, item 11); o passo uniforme em tudo é metrônomo (a marca M1 de `11-anti-ia.md`): a ordem segue a importância.

**O movimento reduzido: "menos e mais suave, não zero".** Os tokens mudam sozinhos na `@media (prefers-reduced-motion: reduce)`, e o mesmo código vira dissolução: a entrada, de até 150 ms; a saída, de até 100 ms; some o percurso, a escala, o desfoque e o atraso; a troca de aba salta, com a cor em dissolução; o `layoutId` e o arco viram dissolução entre a origem e o destino. **Fica o arraste 1:1**, porque é da pessoa. A tabela completa, por tipo: o estudo, seção 3.6.

**O gesto 1:1 e o elástico** (a folha, a galeria de deslizar, a régua de um painel; a biblioteca, o `m` com `LazyMotion` e `domMax` sob demanda, na ilha do gesto: `15-desempenho.md`, seção 5.5):
1. **Enquanto o dedo segura, nada se interpola:** o valor segue o dedo, com `transition: none` durante o arraste (o Vaul e o Sonner fazem assim). A pressão é exceção, porque é a troca para um estado fixo, e não um valor que segue o dedo.
2. **No limite, resistência, e não quique:** o elástico cede menos que o dedo, e a volta é a mola de retorno, sem ultrapassar; com força no fim do gesto, a soltura pode ter `bounce` de até 0,15. O quique continua vedado no que se abre por clique.
3. **A soltura herda a velocidade:** a folha se fecha pela velocidade do arremesso, e não só pela distância.
4. **Só no gesto próprio:** a rolagem da página é nativa, sempre (a marca M8 de `11-anti-ia.md`).
5. **Com movimento reduzido,** o arraste fica; o arremesso e o quique da soltura somem.
6. **A peça da base, sem dependência** (desde 10.11.2026): `lib/arraste.ts` faz os cinco itens acima, com `arrastar(elemento, { eixo, limites, destinos, fracao, aoMover, aoSoltar })`: o gesto 1:1 por `setPointerCapture`, o `touch-action` que deixa o outro eixo à rolagem nativa, a velocidade dos últimos 100 ms, o elástico (`resistencia`), a soltura pelos limiares do Vaul (0,4 px/ms; a folha fecha com 25% do curso) e a volta pela curva da folha em 450 ms, ou pela dissolução de até 150 ms com movimento reduzido (testado em `testes/arraste.test.ts`). Nunca o único caminho: a peça tem também o botão, as setas e o teclado (WCAG 2.5.7 e 2.1.1). O gesto se mede como `figura` na régua dos quadros, no celular 4× (`producao/qualidade/02-regua.md`, seção 12).

**O elemento compartilhado (`layoutId`), com freio.** Roda na linha principal e soma cerca de 38 kB ao pacote (o estudo, pela documentação do Motion; não medido neste kit). Entra numa ilha fora da navegação, medida pela régua dos quadros; dentro da navegação, a troca de página fica no CSS ou na View Transition do mesmo documento (seção 8). Com `layoutId`, a origem é o próprio objeto: nada de `transform-origin` nem de escala de entrada somados.

**A atualização otimista, só no que se desfaz.** A interface pode mostrar o resultado antes da resposta do servidor quando a ação se desfaz sem dano (marcar, filtrar, guardar um rascunho); **nunca** na reserva, no pagamento, no envio de um formulário nem no cancelamento, em que o "feito" antes da hora engana quem marcou e piora a confiança (o estudo, `01-conceitos.md`, conceito 16).

**Objetivo.** Os valores num lugar só tiram o "parece modelo" da interface (cada site reinventava as curvas, e a base as escrevia à mão em três regras) e dão ao momento de cada página um sistema em que se apoiar. As faixas, e não um número, deixam a peça pequena rápida e a grande assentada, a mesa e o celular cada um no seu tempo.

**Como conferir.**
- `npm test`: o `testes/movimento.test.ts` confere as curvas do CSS contra as do TypeScript, a saída entre 0,7 e 0,8 da entrada, a folha, o reduzido, o teto do escalonamento e nenhuma `cubic-bezier(` nos CSS de `app/` fora do `movimento.css`.
- A régua dos quadros nas peças com desfoque, máscara, elástico ou `layoutId` (seção 5, item 1).
- A checagem da percepção premium (`../qualidade/11-design-e-anti-ia.md`, seção 12, itens 15 a 19).
