---
tipo: estudo
estado: historico
atualizado: 2026-11-08
descricao: "Em 08.11.2026, depois do site de Andreia Meireles (\"liso, enxuto, sem atrativo\"), o condutor, Matheus Castro Oliveira de Luna Garcia, decidiu reformar a esteira."
---

# Os limitadores, o movimento e o 3D, e a condução: estudo para a reforma da esteira

**O pedido.** Em 08.11.2026, depois do site de Andreia Meireles ("liso, enxuto, sem atrativo"), o condutor, Matheus
Castro Oliveira de Luna Garcia, decidiu reformar a esteira. As diretrizes dele, que valem para todo este estudo:

- "Quero que você faça uma análise sobre as decisões da esteira, eu não quero que ela seja limitante, pelo contrário,
  quero que ela seja criativa. Tudo que contrariar essa decisão, quero que você retire ou altere, de modo que você não
  tenha limitação tanto na criação, tanto na direção criativa, quanto em qualquer outra dentro dos clientes."
- "Veja qual seria o melhor tipo de condução na criação dos projetos, buscando os fatores de qualidade, de
  enriquecimento, usabilidade, design e derivados. Quero que você veja tudo que falta para levar qualquer tipo de site
  ao melhor nível possível."
- A direção de arte visual, feita a partir do negócio, do ponto de vista e do objetivo da marca do cliente, é a etapa
  mais crítica e de maior esforço. O site atrai o cliente do cliente e também quem tem a dor de não ter um site
  especializado.
- As referências são fonte da direção (o Awwwards e todo o repertório de inspiração), e não a Apple. O júri do Awwwards
  continua sendo a régua das avaliações.
- Não basta retirar: cada coisa retirada é substituída por algo melhor.
- Ficam as questões legais (as normas do conselho, como o CFN; a LGPD; as licenças e os direitos autorais e de imagem;
  a acessibilidade exigida em lei, Lei 13.146/2015, com o `prefers-reduced-motion` e a pausa do movimento automático) e
  a privacidade.
- Instalar programas e acrescentar dependências à lista aprovada está liberado. De ferramenta que exige conta, só o que
  é público.
- O site se faz com a versão de mesa primeiro, inteira, e só depois a do celular. Antes de programar, a direção é
  apresentada em PDF e imagens para aprovação do condutor.

**A parte deste estudo:** os limitadores do kit inteiro, o movimento e o 3D, o repertório de ferramentas e a condução do
projeto. Os outros estudos paralelos tratam do que lhes cabe; quando um achado daqui toca a área deles (a imagem, a
paleta), ele aparece só como limitador, com a ação, sem o desenho detalhado.

**O método.**
1. A varredura de todo `producao/`, exceto `estudos/`, pelos termos do pedido ("vedada", "vedado", "proibido", "não
   entra", "nunca", "sem 3D", "nada preso", "ata v3.0", "lista aprovada", "dependência", "cota", "no máximo") e pelos
   limites de quantidade, de peso e de etapa. Foram 1.780 linhas em 126 arquivos de Markdown; cada regra que limita a
   criação está na tabela da seção 3, com a linha conferida no arquivo em 08.11.2026. A pasta `referencias/` (17 dos
   arquivos) é cópia de estudo de sites prontos e não foi tratada como norma.
2. A leitura inteira dos documentos do roteiro e da norma de movimento (`00` a `04`, `esteira/00`, `01`, `09`, `13`,
   `15`, `16`, `nichos/nutricao.md`, `claude/novo-site.md`, `componentes/README.md`) e, no repositório do Atlas, da ata
   v3.0 e das atas anteriores, para achar a origem de cada veto.
3. As versões e as licenças dos pacotes, conferidas no registro do npm em 08.11.2026 (`npm view`).
4. Três pesquisas com fontes: o estado do movimento e do 3D nos sites premiados, com a acessibilidade e o desempenho; o
   repertório de ferramentas de animação e de 3D; e a condução de projeto dos estúdios premiados.

**As marcas.** Neste estudo, cada afirmação leva **[F]**, fato verificado na fonte hoje (o arquivo do kit, a página, o
registro do npm), ou **[I]**, inferência minha. O que não se conseguiu verificar está dito como "não verificado". As
marcas do kit ([V], [FU], [NV]) aparecem só dentro das citações dele.

**O que este estudo não faz.** Não altera nenhum arquivo do kit, não instala nada e não faz commit. A integração fica com
o condutor, pela seção "Mudanças no kit", para não haver conflito com os estudos paralelos.

---

## 1. A resposta direta

**O kit limita a criação em dezenas de regras, e quase nenhuma é lei.** Das 104 regras levantadas na varredura (seção
3), 76 mudam ou saem; as 28 que ficam são as da lei, da privacidade, da licença, do desempenho medido e da qualidade sem
cota [F, pela tabela]. Os limitadores se agrupam em cinco famílias:

1. **Os vetos de técnica** [F]: a rolagem com inércia "descartada em definitivo"; "nada ligado à rolagem" no Essencial e
   no Profissional; "nada preso com animação ligada à rolagem" em todo plano; o 3D só no Completo e com motor próprio;
   o "Onde nunca" por nicho; "só `transform` e `opacity`" e "nada de script que escreve estilo a cada quadro", que,
   escritos como veto, proíbem o GSAP, o Lenis e o React Three Fiber [I]. São justamente as técnicas mais usadas pelos
   premiados: o GSAP com ScrollTrigger aparece em 16 e o Lenis em 14 de 18 Sites do Dia lidos entre 20.10 e 08.11.2026,
   e Three.js ou WebGL em 15 de 20 (seção 4.1) [F].
2. **A origem desses vetos** [F]: a inércia vem da ata v2.0 (28.08.2026), quando o site era um HTML de arquivo único sem
   npm, e foi mantida por uma medida de segmento; o "nada ligado à rolagem" é uma regra de Gabriel Ribeiro Ota Yida para
   o site do Atlas (30.09.2026); o "nada preso" é um pedido do condutor para a carta de `/para-quem` do site do Atlas
   (03.11.2026). Os três foram estendidos a todo cliente. A ata v3.0 é o documento da sociedade, e a linha da inércia
   tem o rótulo DECIDIDO (seção 2).
3. **A hierarquia por técnica** [F]: o plano decidia "a profundidade da direção de arte e a camada de movimento"; o
   Essencial partia do "sistema do nicho" e recebia um painel só; "Um gesto de um degrau acima, num degrau abaixo, segue
   vedado".
4. **A ordem e o tempo da direção de arte** [F]: de uma a seis horas de sócio; de duas a três horas no relógio das 24
   horas; o leiaute em esboço ASCII; a aprovação por capturas da base com os tokens; o Figma depois do código; as fotos
   depois das páginas; as referências premiadas que "não são fonte da direção".
5. **Os avisos que empurram para o seguro** [F]: o catálogo anti-IA usado como veto; o crítico "duro" a quem se diz "Não
   elogie"; o "Na dúvida, menos"; as cotas (um gesto de marca por site, "No máximo duas famílias", "no máximo dois
   elementos grandes"); e as preferências do site do Atlas aplicadas aos clientes (os cantos arredondados, o botão que não
   anda, a simetria).

**O que entra no lugar,** porque não basta retirar:
- **Uma regra de movimento e 3D livre, com critério** (seção 4.4): o movimento e o 3D são material da direção de arte,
  em todo plano e em todo nicho, limitados só pela acessibilidade (a pausa do 2.2.2, o limite de flash do 2.3.1 e a versão
  reduzida de cada técnica, o 2.3.3 que a casa adota), pela norma do conselho, pela privacidade e pelo desempenho medido;
  com o roteiro de movimento, o protótipo em vídeo, o protótipo de risco e as receitas de cada técnica (a rolagem ligada,
  a cena presa, a inércia, a transição, o 3D, o Rive e o Lottie) [I, sobre as fontes da seção 4].
- **Uma lista aprovada num lugar só** (seção 4.5; M-13): `motion`, `gsap` e `@gsap/react`, `lenis`, `three`,
  `@react-three/fiber`, `@react-three/drei`, `postprocessing`, os runtimes do Rive e do Lottie e o `@gltf-transform/cli`,
  todos gratuitos para site de cliente; fica fora o runtime do Spline, sem licença escrita [F]. A licença do GSAP em vigor
  permite o uso "on any website" e só proíbe o editor visual de animação sem código que concorra com a Webflow; a frase
  sobre o cliente que paga uma vez, que o kit cita, está hoje num comentário da página, fora do texto em vigor [F].
- **Um roteiro novo** (seção 6.5; M-19): a imersão; a estratégia e a narrativa; duas ou três direções de arte em PDF e
  imagens; as telas da mesa desenhadas; o protótipo de movimento e o de risco; a construção pelo design aprovado; o
  celular desenhado antes de construído; o polimento com tempo reservado; e a avaliação com a nota do júri do Awwwards.
  Cada etapa tem a parada do condutor [I, sobre os estudos de caso da seção 6.1].
- **Uma avaliação que acrescenta** (M-15, M-20): a marca anti-IA vira sinal a justificar pelas cinco perguntas que o kit
  já tem; o crítico dá a nota do júri (design 40%, usabilidade 30%, criatividade 20%, conteúdo 10%) e diz o que manter,
  o que acrescentar e o que tirar; as capturas vão a densidade 2, em PNG, com movimento e vídeo. A meta é 7,5 de média,
  nenhum critério abaixo de 7: na amostra, o Site do Dia acontece entre 7,25 e 8,25, e a menção honrosa começa em 6,5
  [F para as notas; I para a meta].

**O que vai aos sócios** (seção 7): a linha da inércia (ata V), a linha do movimento por plano (IV.2.1), o rascunho de 24
horas (IV.4, com duas opções; a recomendada entrega em 24 horas a primeira proposta visual, em PDF) e o preço, se as
horas da direção de arte crescerem como o estudo estima.

---

## 2. A ata v3.0: o que é e o que veda

**O que é.** A "Ata de decisões · versão 3.0" é o documento da sociedade, no repositório do Atlas
(`juridico/atlas--ata-de-decisoes--2026-09-30.md`). Ela se declara "Registro das decisões tomadas e das que aguardam
deliberação [...] Não é contrato: é a memória a partir da qual o contrato se redige", consolidada em 30.09.2026, com a
"Fonte das alterações em relação à v2.0: comunicação do sócio-diretor, Gabriel Ribeiro Ota Yida, em 30.09.2026" e a
"Ratificação: pendente pelos três sócios" [F]. Recebeu acréscimos em 03.10, 07.10 e 08.10.2026, e a ratificação de
08.10.2026 alcançou só parte dela (a esteira, a pilha, as Diretrizes de Design Premium, o que cada plano entrega) [F]. O
kit a cita em 110 linhas, quase sempre para preço, papéis e prazos [F]. O princípio 13 do kit manda: "Documentos da sociedade
(atas, contratos) só se leem, salvo pedido" (`esteira/00-principios.md`, linha 174) [F].

**O que ela veda ou fixa, e que toca a criação** [F, salvo onde marcado]:

| Onde, na ata | O texto | O rótulo | O efeito no kit |
|---|---|---|---|
| V, "Rolagem com inércia" | "Descartada em definitivo" | DECIDIDO | É o veto do Lenis e afins, repetido em 74 linhas do kit, as do catálogo de componentes incluídas (seção 3, linha A5) |
| V, "Pilha" | "Sites dinâmicos em Next.js, com React, Tailwind CSS e bibliotecas de componentes (shadcn/ui, Motion)", com o acréscimo de 07.10.2026: a pilha "pode mudar ou receber tecnologia nova pela regra de `producao/esteira/13-tecnologia-e-estrutura.md`, seção 9 [...] sem nova ata, salvo quando mudar a pilha de todos os sites" | RATIFICADO EM 08.10.2026 | O Motion já é da pilha da ata; a lista nova de dependências opcionais (seção 4.5) não muda a pilha de todos os sites e entra sem nova ata [I] |
| V.1, Diretrizes de Design Premium (Anti-UI-Slop), de 03.10.2026 | "1. Apenas uma fonte Sans-Serif Limpa [...] 2. Espaçamento Controlado: Utilize estritamente a escala do Tailwind (p-4, p-6, p-8). Evite paddings exagerados ou desalinhados. 3. Contraste Moderno: [...] Evite gradientes 'bregas' ou sombras pesadas dos anos 2010. 4. Estados de UI" | RATIFICADO EM 08.10.2026 | Para os sites de cliente, a própria ata diz: "as regras 2 e 4, integralmente; fonte, paleta, degradês, texturas e sombras seguem a identidade de cada marca". O kit foi mais estrito que a ata: proíbe o degradê decorativo e a sombra pesada também nos clientes (seção 3, linha F5) |
| IV.2.1, "O que cada plano entrega", linha "Movimento" | "Revelação e transições" (Essencial); "Galeria, vidro e navegação viva" (Profissional); "Camada completa" (Completo) | RATIFICADO EM 08.10.2026 | É a origem comercial da hierarquia do movimento por plano (seção 3, grupo D) |
| IV.4, "Vínculo do slogan" | "'Sua empresa online em 24h' significa primeiro rascunho navegável em até 24 horas após o briefing completo [...] Definição vinculante em toda comunicação" | DECIDIDO | É o relógio que dá à direção de arte de duas a três horas (seção 3, linha E5) |

**A origem do veto da rolagem com inércia** [F]:
1. Na ata v2.0, de 28.08.2026, a linha já dizia "Rolagem com inércia | Descartada em definitivo", na mesma tabela em que a
   pilha era "HTML estático em arquivo único. Sem framework, sem compilação" (`juridico/atlas--ata-de-decisoes--2026-08-28.md`).
   O contexto de produto da mesma data diz o mesmo, ao lado de "Sem React, sem npm, sem compilação"
   (`historico/contextos/atlas--contexto-01-produto--2026-08-28.md`). A ata de 05.08.2026 não tem a linha.
2. Em 12.09.2026, o registro de decisões refez o veto "agora por medição": "0 de 5 referências de serviço de bairro; 8 de
   11 de alto padrão" (`documentacao/atlas--decisoes.md`).
3. Em 30.09.2026, a ata v3.0 copiou a linha da v2.0, já com a pilha em Next.js, e o rótulo DECIDIDO.

**A leitura** [I]: o veto nasceu quando o site era um HTML de arquivo único, sem npm, e foi mantido por uma medida de
segmento (quem usa a inércia), não por um defeito medido nos sites do Atlas. O argumento de segmento perdeu a força com a
diretriz de 08.11.2026: o site de cliente mira o nível premiado, e quatro dos seis premiados medidos pelo próprio kit em
07.10.2026 usam o Lenis (`esteira/09-movimento.md`, linha 139) [F]. Como a linha está na ata e tem o rótulo DECIDIDO, o
kit pode mudar a regra dele, mas a ata só muda com os sócios. O kit já tem o precedente: a tipografia do site do Atlas
diverge da ata v3.0, V, e a divergência está registrada (`esteira/05-tipografia.md`, linha 43) [F]. A proposta é a mesma
forma: a regra nova no kit, a divergência registrada e o item levado à próxima reunião (seção "Mudanças no kit", item
M-01).

**A origem das outras duas regras de rolagem** [F]:
- **"Nada ligado à rolagem"** é "regra de Gabriel Ribeiro Ota Yida, mantida" na especificação do site do Atlas de
  30.09.2026 (`documentacao/atlas--redesenho-web--2026-09-30.md`, no repositório do Atlas). Entrou no kit para todo site,
  e o Completo ganhou a exceção da cena em 08.10.2026, à noite, a pedido do usuário (`esteira/09-movimento.md`, linha 124).
- **"Nada preso com animação ligada à rolagem"** é de 03.11.2026, "pedido do usuário no site do Atlas, levado a todo
  site novo" (`esteira/09-movimento.md`, linha 10). O registro de 03.11.2026 diz que a rodada levou ao kit "o que vale
  para novos projetos; nada do gosto do Atlas entrou como regra" (`esteira/99-rastreabilidade.md`, seção 11), mas o
  pedido foi feito para a carta presa de `/para-quem` do site do Atlas.

---

## 3. A varredura: toda regra que limita a criação

**Como ler.** "Onde" é o arquivo, a partir de `producao/`, e a linha. "O texto" é o trecho copiado do arquivo. As classes
são as do pedido: **legal ou de privacidade**; **acessibilidade exigida em lei**; **desempenho**; **limitador criativo**.
Quando o limitador criativo vem de uma decisão comercial (o que o plano vende, o prazo), a classe diz "limitador
criativo, de escopo comercial": a regra do kit muda, e a ata ou o preço vão aos sócios. A ação é **fica**, **sai** ou
**muda para…**; o texto novo de cada mudança está na seção "Mudanças no kit", pelo número M-xx.

**O que a varredura achou, em resumo** [F]:
- **O movimento e a rolagem:** 33 regras; 26 mudam ou saem, 7 ficam.
- **O 3D:** 14 regras; 11 mudam ou saem, 3 ficam (as do conselho e a da acessibilidade).
- **As dependências, as ferramentas e a instalação:** 14 regras; 10 mudam, 4 ficam (a privacidade, a janela de 7 dias,
  a cópia condicional do GSAP e o veto do runtime do Spline).
- **O plano e a hierarquia:** 5 regras; todas mudam, e duas vão aos sócios.
- **O processo, a ordem e o prazo:** 11 regras; todas atrasam ou encolhem a direção de arte, e todas mudam.
- **A direção de arte, as referências e a forma:** 15 regras; 12 mudam, 3 ficam.
- **O desempenho, o legal e a acessibilidade:** 12 regras; 11 ficam e 1 muda (as Core Web Vitals passam a avisar).

### 3.1 · O movimento e a rolagem

| # | Onde | O texto | Origem | Classe | Ação |
|---|---|---|---|---|---|
| A1 | `esteira/09-movimento.md`:6 | "nada ligado à rolagem salvo as exceções decididas, a camada por plano" | Decisões de 30.09 a 03.10.2026; a regra é de Gabriel Ribeiro Ota Yida, na especificação do site do Atlas de 30.09.2026 | Limitador criativo | Muda para a regra nova de movimento (M-02) |
| A2 | `esteira/09-movimento.md`:10 e 130 | "nada preso com animação ligada à rolagem (seção 5, item 7)"; "**Nada preso com animação ligada à rolagem** (desde 03.11.2026, pedido do usuário no site do Atlas; em todo plano, o Completo incluído)" | Pedido do condutor no site do Atlas, 03.11.2026, estendido a todo site | Limitador criativo | Sai; no lugar, a cena presa com as condições de acesso (M-03) |
| A3 | `esteira/09-movimento.md`:124 | "**No Essencial e no Profissional, nada ligado à posição da rolagem**, salvo o indicador de progresso" e "nunca prendendo a rolagem (M8)" | Gabriel Ribeiro Ota Yida (30.09); a exceção do Completo, pedido do usuário de 08.10.2026 | Limitador criativo, de escopo comercial | Muda: a rolagem ligada é técnica de todo plano (M-03) |
| A4 | `esteira/09-movimento.md`:95; `esteira/19-o-padrao-atlas.md`:538 | "**A cena ligada à rolagem** (seção 5, item 7) \| — \| — \| ✓"; "A cena ligada à rolagem \| — \| — \| ✓" | Pedidos do usuário de 08 e 09.10.2026; ata IV.2.1 | Limitador criativo, de escopo comercial | Muda: a tabela sai da técnica e passa à quantidade (M-04) |
| A5 | `esteira/09-movimento.md`:138; `esteira/13-tecnologia-e-estrutura.md`:50, 986 e 996; `00-do-pedido-ao-site.md`:151; `esteira/nichos/README.md`:100; `esteira/11-anti-ia.md`:367; `esteira/19-o-padrao-atlas.md`:199; `esteira/nichos/barbearia.md`:265; `esteira/nichos/imobiliaria.md`:269; `esteira/nichos/medicina.md`:179; `componentes/README.md`:79, 201, 219, 276, 289 e 368 | "**Rolagem com inércia:** vedada (ata v3.0, V, "descartada em definitivo")"; "\| Rolagem com inércia (Lenis e afins) \| Vedada pela ata v3.0 (V) \| — \|"; "M8 \| **Rolagem com inércia; sequestro da rolagem**" | Ata v2.0 (28.08.2026, no HTML de arquivo único); medição de segmento de 12.09.2026; ata v3.0, V (30.09.2026), DECIDIDO | Limitador criativo | Muda: a inércia vira opção da direção, com as condições de acesso; a M8 fica só para o sequestro da rolagem; a ata vai aos sócios (M-01, M-05) |
| A6 | `esteira/09-movimento.md`:109 e 453; `componentes/README.md`:201 | "1. **Só `transform` e `opacity`.**"; "3. **Só `transform` e `opacity`** (e `translate`, `rotate` e `scale`)" | Decisões de 30.09 a 03.10.2026 (web.dev; tabela de Perry) | Desempenho | Muda para: o padrão é o que fica no compositor; o resto entra medido na régua dos quadros (M-06) |
| A7 | `esteira/09-movimento.md`:112 | "2. **Nada de script que escreve estilo a cada quadro.**" | A onda do Spell UI, que movia um degradê por script (+0,26 s no LCP) | Desempenho | Muda para: veda o que repinta ou refaz o leiaute a cada quadro; `transform`, `opacity` e os uniformes do WebGL por script são permitidos e medidos (M-06). Do jeito que está, a regra veda o GSAP, o Lenis e o React Three Fiber [I] |
| A8 | `esteira/09-movimento.md`:40 | "**até 600 ms, uma vez por visita**" (a entrada da capa) e "no celular fica parado" | NN/g; tokens ratificados em 08.10.2026 | Limitador criativo | Muda: os tokens valem para a interface; a coreografia da capa e das cenas é da direção, com o texto legível no primeiro quadro (M-07) |
| A9 | `esteira/09-movimento.md`:42 | "**40 a 60 ms por item, até 500 ms no total**" | O próprio kit marca [NV]: "nenhum sistema de design publica número" | Limitador criativo | Muda: vale para a interface; nas cenas, a direção decide (M-07) |
| A10 | `esteira/09-movimento.md`:76 | "**Nunca quique** ("bounce", "elastic"): lê-se como datado e é marca de IA." | O catálogo anti-IA (M3) | Limitador criativo | Muda para "nunca por omissão" (M-08) |
| A11 | `esteira/09-movimento.md`:140 | "9. **Botão não anda nem muda de tamanho no hover** (pedido do usuário, 01.10.2026)" | Pedido do usuário no site do Atlas, 01.10.2026 | Limitador criativo | Muda: a resposta do botão é da direção; o alvo nunca foge do ponteiro (M-08) |
| A12 | `esteira/09-movimento.md`:167 e 230 | "O gesto de marca é um só por site [...] e aparece no máximo uma ou duas vezes por página"; "3. **O gesto de texto continua um só por marca.**" | Pedido do usuário de 03.10.2026 (o Spell UI) | Limitador criativo | Muda: o limite é a série (`20-repeticao-dentro-do-site.md`), não um número; a cota das passivas já saiu pelo mesmo motivo em 03.11.2026 (M-08) |
| A13 | `esteira/09-movimento.md`:172 a 175 | "3. **A camada do plano manda:**"; "- **[E]:** revelação (o marca-texto);"; "- **[P]:** utilidade e resposta (copiar, espera);"; "- **[C]:** a camada completa (onda, brilho, inclinação)." | 03.10 e 08.10.2026 | Limitador criativo, de escopo comercial | Muda: o gesto vem da direção em todo plano (M-04) |
| A14 | `esteira/09-movimento.md`:180 | "5. **Com freio:** entrada uma vez, ambiente pausável e parado fora da tela, nada com movimento reduzido, nada ligado à rolagem." | 03.10.2026 | Limitador criativo (só a última oração) | Muda: sai "nada ligado à rolagem"; o resto fica (M-08) |
| A15 | `esteira/09-movimento.md`:185 | "**Nunca destacar uma palavra do título** (tarja, onda ou itálico)" | O catálogo anti-IA | Limitador criativo | Muda para "nunca por omissão": entra com o motivo da marca e passa nas cinco perguntas de `11-anti-ia.md`, seção 6 (M-15) |
| A16 | `esteira/09-movimento.md`:202 | "- **Light Rays:** traz o three.js, centenas de KB." | 03.10.2026 | Desempenho (o peso) | Sai: o peso não é motivo desde 08.10.2026 (`15-desempenho.md`, seção 1); vale a barreira (M-10) |
| A17 | `esteira/09-movimento.md`:291 | "- Faixa que rola sem fim." | O catálogo anti-IA (K4) | Limitador criativo | Muda para "por omissão" (M-15) |
| A18 | `esteira/09-movimento.md`:321 e 324 | "Nada segue o dedo nem a rolagem (seção 5, item 7)"; "Nenhuma outra peça ligada à rolagem (seção 5, item 7)" | 08.10.2026 | Limitador criativo | Muda: o celular recebe a cena ligada à rolagem, mais curta (M-09) |
| A19 | `esteira/09-movimento.md`:451 | "Na dúvida, menos: uma passiva que se nota vale mais que três que disputam." | Revisão de 03.11.2026 | Limitador criativo (o aviso que empurra para o seguro) | Muda para: na dúvida, a direção aprovada decide (M-08) |
| A20 | `esteira/09-movimento.md`:457 | "7. **As peças comuns ficam quietas:** o cabeçalho, o menu, a próxima página e o rodapé não têm passiva." | 03.11.2026 | Limitador criativo | Muda: a série continua vedada; a peça comum pode ter o seu momento quando a direção o desenha (M-08) |
| A21 | `esteira/16-acessibilidade.md`:51 | "nada ligado à rolagem além da assinatura decidida \| Enjoo vestibular; a regra da casa: nenhuma animação acompanha a rolagem" | A regra da casa, posta na tabela da acessibilidade | Limitador criativo (apresentado como acessibilidade) | Muda: a lei pede o 2.2.2 e o 2.3.1; a casa adota o `prefers-reduced-motion` em tudo, inclusive na rolagem ligada (M-11) |
| A22 | `esteira/16-acessibilidade.md`:309 | "nenhuma animação acompanha a posição da rolagem, salvo a assinatura de marca decidida" | `CLAUDE.md` do repositório do Atlas | Limitador criativo | Muda (M-11) |
| A23 | `esteira/16-acessibilidade.md`:308 | "nenhum carrossel avança sozinho;" | NN/g (o avanço automático); WCAG 2.2.2 | Acessibilidade exigida em lei (a pausa) e usabilidade | Muda para: por omissão, não avança; se avançar, tem pausa visível e para no foco e sob o ponteiro (M-11) |
| A24 | `esteira/09-movimento.md`:115; `esteira/00-principios.md`:46; `esteira/16-acessibilidade.md`:276 a 281 | "**Movimento reduzido** (`prefers-reduced-motion: reduce`): nada se desloca, nada some, nada roda sem fim." | Decisões de 30.09 a 03.10.2026; WCAG 2.3.3 (AAA), adotado pela casa | Acessibilidade (a lei chama "as melhores práticas"; o 2.3.3 é a prática adotada) | Fica, por ordem do condutor, e cresce: cada técnica nova ganha a sua versão reduzida (M-02) |
| A25 | `esteira/09-movimento.md`:116; `esteira/00-principios.md`:47 | "4. **Pausa para o que se move sozinho** por mais de 5 segundos (WCAG 2.2.2)" | WCAG 2.2.2 (A) | Acessibilidade exigida em lei | Fica, e passa a pausar também o laço do WebGL, o Rive, o Lottie e o vídeo (M-02) |
| A26 | `esteira/16-acessibilidade.md`:307 | "nada pisca mais de 3 vezes por segundo (2.3.1);" | WCAG 2.3.1 (A) | Acessibilidade exigida em lei | Fica |
| A27 | `esteira/09-movimento.md`:459 | "Nada pisca: a opacidade nunca vai a zero em menos de 600 ms." | 03.11.2026 | Acessibilidade (prudência do 2.3.1) | Fica |
| A28 | `esteira/09-movimento.md`:137 | "**`animation-timeline`** (trilho de galeria, progresso) só dentro de `@supports (animation-timeline: scroll())`." | Defeito medido (a piscada sem a guarda) | Técnica | Fica |
| A29 | `esteira/09-movimento.md`:150 | "13. **Nada em série** (DECIDIDO em 14.10.2026)." | Pedido do condutor, 14.10.2026 | Qualidade (não limita a criação: limita a repetição) | Fica |
| A30 | `esteira/09-movimento.md`:35 | "\| Disparada pelo teclado \| **0** (nenhuma animação)" | Kowalski | Usabilidade | Fica |
| A31 | `esteira/15-desempenho.md`:414 | "- **Varia por:** **[E]** e **[P]** não têm ambiente contínuo" | Anterior a 09.10.2026; contradiz `09-movimento.md`, linha 90 | Limitador criativo (e contradição) | Muda (M-04) |
| A32 | `esteira/03-planos.md`:125 e 212 | "**O que o Essencial não tem:** o objeto em 3D (CSS 3D ou WebGL), a cena ligada à rolagem"; "**O que o Profissional não tem:** o WebGL e a cena ligada à rolagem." | Planos ratificados em 08.10.2026 | Limitador criativo, de escopo comercial | Muda (M-04) |
| A33 | `esteira/nichos/nutricao.md`:151 | "- **Movimento do Essencial:** a entrada da capa uma vez, a revelação uma vez, a transição entre páginas (`../09-movimento.md`). Nada contínuo." | Direção de partida do nicho, 08.10.2026 | Limitador criativo | Muda (M-12) |

### 3.2 · O 3D

| # | Onde | O texto | Origem | Classe | Ação |
|---|---|---|---|---|---|
| B1 | `esteira/09-movimento.md`:244; `esteira/13-tecnologia-e-estrutura.md`:956; `esteira/14-funcionalidades/08-peca-assinatura.md`:62; `esteira/15-desempenho.md`:445 | "**Permitido só no Completo, e só se cumprir as cinco condições:**"; "**Regra.** O 3D entra **só no Completo** e **só se** cumprir as cinco" | Vedado até 01.10.2026 ("confirmada por Gabriel, 'no momento'", esteira v2.1); a barbearia de 01.10.2026; ratificado em 08.10.2026 | Limitador criativo, de escopo comercial | Muda: o 3D é técnica de todo plano e de todo nicho, com as condições novas (M-10) |
| B2 | `esteira/09-movimento.md`:246; `esteira/13-tecnologia-e-estrutura.md`:32 e 958; `esteira/15-desempenho.md`:448; `esteira/14-funcionalidades/08-peca-assinatura.md`:66 e 72 | "Motor próprio, ou biblioteca escolhida pela regra de tecnologia"; "\| 3D \| **WebGL próprio**, sem biblioteca \| ~16 KB \| Só no Completo"; "**Por que um motor próprio, e não o three.js.** [...] Uma biblioteca nova continua sujeita à regra de tecnologia: só com pedido explícito." | O showroom de 639 KB (12.09.2026); a barbearia (01.10.2026) | Desempenho | Muda: o three.js e o React Three Fiber entram na lista aprovada; o peso se mede, e a barreira e os 60 quadros decidem (M-10, M-13) |
| B3 | `esteira/13-tecnologia-e-estrutura.md`:51, 997 e 1002 | "\| three.js, Spline, Unicorn Studio \| Peso; o 3D do Completo é próprio (seção 9.2) \|"; "\| three.js \| ~178 KB comprimido \| Fora (seção 1)." | 07 e 13.10.2026 | Desempenho; legal (a licença do Spline e do Unicorn) | Muda: o three.js entra; o Spline e o Unicorn ficam fora pela licença, não pelo peso (M-13, seção 5) |
| B4 | `esteira/09-movimento.md`:250 | "5. **O objeto é do ofício** e passa no teste do desconhecido." | 01.10.2026 | Limitador criativo | Muda: o 3D serve ao conceito da direção (o objeto do ofício, a matéria, a metáfora da marca); o teste do desconhecido fica para o objeto figurativo (M-10) |
| B5 | `esteira/09-movimento.md`:262 a 264 | "**Onde nunca:** [...] **Oficina:** o público usa celular médio. [...] **Psicologia e advocacia:** a sobriedade é a identidade." | Medição de setembro (o showroom); leitura de tom | Limitador criativo | Sai: o celular médio se protege pela barreira e pela reserva; a sobriedade é escolha de direção, e o 3D pode ser sóbrio (M-10) |
| B6 | `esteira/nichos/nutricao.md`:89 | "Sem peça 3D: o assunto não pede" | Direção de partida do nicho, 08.10.2026 | Limitador criativo | Sai (M-12) |
| B7 | `esteira/nichos/oficina.md`:20, 105, 167 e 250 | "público de celular médio — nada de 3D"; "\| Carro em 3D \| Peso, nada sem script, carro genérico (medido em setembro) \|"; "- [ ] Nenhum 3D; nenhuma foto de banco; placas desfocadas." | Medição de setembro de 2026; proposta de Gabriel Ribeiro Ota Yida (o diagrama em SVG) | Limitador criativo e desempenho | Muda: o carro genérico continua fora; o 3D do ofício entra com a reserva e a barreira (M-12) |
| B8 | `esteira/nichos/barbearia.md`:84 | "Sem a janela de retorno, sem a peça-assinatura, sem ambiente contínuo nem 3D" (no Profissional) | Planos de 08.10.2026 | Limitador criativo, de escopo comercial | Muda: fica a peça-assinatura como item do Completo; sai o "sem ambiente contínuo nem 3D" (M-04) |
| B9 | `esteira/nichos/nutricao.md`:203 | "O WebGL, o GSAP e as páginas guiadas pela rolagem (*scroll-driven*) como motor da página" (na coluna "O que não copiar") | Análise de setembro de 2026 | Limitador criativo | Muda: a técnica se aproveita; não se copia a forma (M-12) |
| B10 | `esteira/nichos/nutricao.md`:204 | "O corpo em 3D: imagem corporal é vedada aqui" | CFN 599/2018, art. 58 | Legal | Fica |
| B11 | `esteira/nichos/medicina.md`:168 | "Nunca o corpo nem o órgão em 3D, que dramatiza (CFM 2.336/2023)." | Leitura cautelosa da CFM 2.336/2023 | Legal | Fica |
| B12 | `esteira/16-acessibilidade.md`:471 a 475 | "3. **Regra [C]:** a peça-assinatura (3D, ilustração, som):"; "- nunca é a única portadora de informação;"; "- para com movimento reduzido;"; "- tem reserva sem WebGL e sem script;"; "- o som nunca toca sozinho." | WCAG 1.1.1, 1.4.2, 2.2.2 | Acessibilidade exigida em lei | Fica, e vale para todo 3D (M-10) |
| B13 | `esteira/00-principios.md`:139; `esteira/03-planos.md`:31, 56, 58, 222 e 278 a 281; `00-do-pedido-ao-site.md`:80 | "mais o ambiente, a assinatura e o 3D nas cinco condições"; "a assinatura, a cena e o 3D distinguem (Completo)"; "\| **Completo** (sem limite de páginas; duas funcionalidades, peça-assinatura, 3D nas cinco condições)" | Planos de 07 e 08.10.2026; ata IV.2.1 | Limitador criativo, de escopo comercial | Muda: o Completo vende a peça-assinatura sob medida e mais cenas; não vende a técnica (M-04) |
| B14 | `esteira/09-movimento.md`:325 | "sombra só pintada na textura, nunca calculada a cada quadro" | A barbearia, 03.10.2026 | Desempenho | Muda para: a sombra em tempo real entra se a régua dos quadros aprovar no aparelho médio; a pintada é a reserva (M-09) |

### 3.3 · As dependências, as ferramentas e a instalação

| # | Onde | O texto | Origem | Classe | Ação |
|---|---|---|---|---|---|
| C1 | `CLAUDE.md`:16; `claude/novo-site.md`:74; `04-construcao.md`:175; `esteira/modelos/claude-do-projeto.md`:40 a 45 | "as do kit entram sem novo pedido (a pilha da base, o Playwright da régua, [...] o `nodemailer` 10.0.13 e o `mysql2` 3.24.5, aprovados em 08.10.2026). Qualquer outra segue `esteira/13-tecnologia-e-estrutura.md`, seção 9." | Aprovações do usuário de 08.10.2026 | Limitador criativo | Muda: a lista aprovada cresce com os pacotes de movimento e de 3D, num lugar só (M-13, M-14) |
| C2 | `esteira/00-principios.md`:157 e 174; `claude/prompt-modelo.md`:21 | "nenhuma dependência sem pedido explícito"; "Commit, push, dependência nova e publicação só com pedido explícito."; "nenhuma dependência sem pedido" | Princípios 11 e 13, de 08.10.2026 | Limitador criativo | Muda: a lista aprovada é o pedido; fora dela, vale a regra de tecnologia (M-14) |
| C3 | `esteira/13-tecnologia-e-estrutura.md`:1014 | "1. **Regra:** dependência nova no repositório só com **pedido explícito** do usuário" | 07.10.2026 (o Playwright no Atlas) | Limitador criativo | Muda (M-14) |
| C4 | `esteira/13-tecnologia-e-estrutura.md`:950 | "**Num site de cliente,** a tecnologia nova entra primeiro num site de exemplo, onde se mede sem risco." | 08.10.2026 | Limitador criativo (a ordem que atrasa) | Muda: o que está na lista entra direto; o que está fora entra pelo protótipo de risco do próprio projeto (M-14) |
| C5 | `esteira/13-tecnologia-e-estrutura.md`:983 | "\| GSAP, gratuito desde 2025 (inclusive SplitText e ScrollTrigger) \| [...] \| Um caso concreto; hoje, nenhum." | 07 e 13.10.2026 | Limitador criativo | Muda: o GSAP entra na lista, com a licença lida (M-13) |
| C6 | `esteira/13-tecnologia-e-estrutura.md`:995 | "No catálogo, é CONDICIONAL: entra no repositório do cliente, nunca no kit" | A leitura da licença de 13.10.2026 | Legal | Fica para a cópia de código de terceiros; o pacote do npm instalado no site não é cópia no kit (M-13) |
| C7 | `esteira/13-tecnologia-e-estrutura.md`:1000; `componentes/README.md`:103 e 230 | "Os arquivos da comunidade ficam fora (o crédito)"; "\| **Fora** \| GPL, AGPL, LGPL, uso não comercial (NC), sem derivados (ND), Hippocratic, "uso pessoal", pago, sem licença, crédito obrigatório no site ou origem duvidosa"; "**Arquivos da comunidade do Rive** — CC BY (crédito obrigatório)" | 13.10.2026 | Legal (a licença), aplicado como veto | Muda: a CC BY é licença comercial; o crédito se cumpre na página de créditos (M-16) |
| C8 | `04-construcao.md`:110 | "3. **Sem `cn`, sem biblioteca nova.**" | 08.10.2026 | Limitador criativo (só a segunda parte) | Muda: "sem biblioteca fora da lista aprovada" (M-14) |
| C9 | `componentes/README.md`:52 | "Pacote fora da pilha é **dependência nova**: pede autorização do usuário" | 13.10.2026 | Limitador criativo | Muda (M-14) |
| C10 | `README.md`:30; `claude/novo-site.md`:16 e 71; `esteira/modelos/claude-do-projeto.md`:110 | "Ele nunca instala programa na máquina por conta própria"; "O Claude Code nunca instala programa na máquina." | 08.10.2026 | Limitador criativo | Muda: o condutor liberou a instalação em 08.11.2026; o agente instala o que está na lista de programas, com o comando registrado (M-14) |
| C11 | `componentes/README.md`:352 | "**Spline (`@splinetool/runtime`, `react-spline`, `r3f-spline`)** — runtime sem licença, marca d'água no plano gratuito e cena buscada no servidor do Spline (VETADO)" | 13.10.2026 | Legal e de privacidade | Ver a seção 5: o motivo se confere de novo |
| C12 | `claude/ferramental.md`:151 | "manda entrada animada em toda seção e cenas presas à rolagem com GSAP e Lenis (contra `09`, seção 5)" | 03.11.2026 | Limitador criativo (o motivo) | Muda: a taste-skill continua fora pelos outros motivos (imagem de IA, CDN, processo próprio); sai este motivo (M-14) |
| C13 | `esteira/00-principios.md`:33; `esteira/15-desempenho.md`:459 a 466; `esteira/13-tecnologia-e-estrutura.md`:46 | "**Nenhum pedido externo:** fontes, imagens e scripts saem do próprio domínio"; "5.12 · Nada de terceiros" | Princípio 3 (privacidade por construção) | Legal ou de privacidade | Fica: o runtime, o WASM, o decodificador e a cena se hospedam junto |
| C14 | `esteira/13-tecnologia-e-estrutura.md`, seção 10, regra 3 | "versão nova de pacote espera **7 dias** antes de entrar" | A janela do pacote comprometido | Segurança | Fica |

### 3.4 · O plano e a hierarquia

| # | Onde | O texto | Origem | Classe | Ação |
|---|---|---|---|---|---|
| D1 | `esteira/00-principios.md`:113 | "O plano contratado decide o número de páginas, as funcionalidades, a profundidade da direção de arte e a camada de movimento" | Princípio 9, 08.10.2026 | Limitador criativo, de escopo comercial | Muda: o plano decide a quantidade (páginas, cenas coreografadas, peça sob medida, funcionalidades, fotografia), nunca a técnica nem a profundidade da direção (M-04) |
| D2 | `esteira/00-principios.md`:143; `03-da-identidade-ao-codigo.md`:127; `esteira/modelos/claude-do-projeto.md`:67 | "Um gesto de um degrau acima, num degrau abaixo, segue vedado"; "O gesto de um plano acima nunca desce."; "Gesto ou funcionalidade de um plano acima não entra." | Pedido do usuário de 08.10.2026 ("respeitando a hierarquia") | Limitador criativo, de escopo comercial | Muda: o gesto não tem plano; a funcionalidade continua tendo (M-04) |
| D3 | `esteira/00-principios.md`:138; `esteira/03-planos.md`:33 e 56; `esteira/04-direcao-de-arte.md`:32, 36 e 38; `esteira/01-processo.md`:119; `esteira/05-tipografia.md`:76 | "o sistema do nicho afinado à marca (Essencial)"; "\| Painéis de estilo \| Um: o sistema do nicho ajustado"; "- **[E]:** um, que é o sistema do nicho ajustado à marca." | Planos de 07 e 08.10.2026 | Limitador criativo, de escopo comercial | Muda: todo plano recebe direção de arte própria, a partir da marca; o Essencial, com menos telas a desenhar (M-17) |
| D4 | Ata v3.0, IV.2.1 (fora do kit) | "Movimento \| Revelação e transições \| Galeria, vidro e navegação viva \| Camada completa" | Ratificado em 08.10.2026 | Limitador criativo, de escopo comercial | Vai aos sócios (M-01) |
| D5 | `esteira/03-planos.md`:142, 229 e 312 | "- direção de arte em 1 h;"; "- direção de arte em 2 a 3 h;"; "- direção de arte em 4 a 6 h;" | Estimativa ratificada em 08.10.2026, "a medir no primeiro cliente" | Limitador criativo (o tempo da etapa mais crítica) | Muda: a direção de arte passa a ser a maior parcela das horas; o preço vai aos sócios (M-18) |

### 3.5 · O processo, a ordem das etapas e o prazo

| # | Onde | O texto | Origem | Classe | Ação |
|---|---|---|---|---|---|
| E1 | `esteira/01-processo.md`:116; `esteira/04-direcao-de-arte.md`:103; `claude/commands/direcao-de-arte.md`, passo 2 | "o conceito de leiaute em uma frase com um esboço em ASCII"; "\| **Leiaute** \| O conceito numa frase, com um esboço em ASCII da capa no celular e na mesa" | 08.10.2026 | Limitador criativo | Muda: a direção visual desenhada, em PDF e imagens, antes do código (M-19) |
| E2 | `01-roteiro-da-sessao.md`:91; `esteira/01-processo.md`:123; `03-da-identidade-ao-codigo.md`:25 e 170 | "**As capturas a 1440 px** da página inicial com a identidade nova (`node ferramentas/fotografar.mjs`), para aprovar"; "A base de fábrica serve de bancada para os tokens"; "com movimento reduzido" | 08.10.2026 | Limitador criativo (aprova-se a base repintada) | Muda: aprova-se a direção desenhada, não a base com os tokens (M-19) |
| E3 | `01-roteiro-da-sessao.md`:92 | "leve a ele os painéis de estilo e a página inicial com a identidade nova, a 1440 px, como telas" (o Figma recebe o que já foi codificado) | 03.11.2026 | Limitador criativo (o design depois do código) | Muda: o Figma e o PDF recebem o design antes do código (M-19) |
| E4 | `01-roteiro-da-sessao.md`:123 | "4. **As fotos:** por `preparar-fotos`, com o `alt` em `conteudo/`" (o item 4 do passe da mesa, depois das páginas, das funcionalidades e dos módulos) | 08.10.2026 | Limitador criativo (a ordem) | Muda: o material entra na imersão, antes da direção (M-19) |
| E5 | `01-roteiro-da-sessao.md`:228; `esteira/01-processo.md`:236 | "\| H+3 a H+4 \| 4 (aprovação) \| A identidade aprovada \|"; "\| H+3 a H+4 \| Aprovação da direção de arte (identidade.md) \|" | Ata IV.4; tabela ratificada em 08.10.2026 ("nunca foi cronometrado num cliente real") | Limitador criativo, de escopo comercial | Muda: a direção de arte sai do relógio de 24 horas; a ata vai aos sócios (M-01, M-18) |
| E6 | `esteira/01-processo.md`:6; ata v3.0, IV.4 | "o prazo do rascunho em 24 horas e a publicação em sete a quinze dias úteis" | Ata IV.4, DECIDIDO | Limitador criativo, de escopo comercial | Vai aos sócios, com duas opções (seção 7.4) |
| E7 | `esteira/19-o-padrao-atlas.md`:443 e 447; `01-roteiro-da-sessao.md`:126 | "**no mínimo três rodadas de lapidação**"; "4. **As dez maiores distâncias,** ordenadas pelo peso" | 09.10.2026 | Limitador criativo (a rodada que só corrige) | Muda: as rodadas medem a distância até a direção aprovada e pedem o que acrescentar (M-20) |
| E8 | `esteira/19-o-padrao-atlas.md`:476 e 477 | "Seja específico (a cena, o componente, o valor) e duro: o cliente paga pelo nível" / "da vitrine. Não elogie." | 09.10.2026 | Limitador criativo (o aviso que empurra para tirar) | Muda: o crítico diz o que manter, o que acrescentar e o que tirar, contra a direção e as referências (M-20) |
| E9 | `qualidade/11-design-e-anti-ia.md`:65; `base/ferramentas/fotografar.mjs`:57 | "Mesa: 1440 × 900 a 1× [...] Formato: JPEG, com qualidade 70"; `reducedMotion: MOVIMENTO ? "no-preference" : "reduce"` | 07.10.2026 | Limitador criativo (a avaliação que não vê nitidez nem movimento) | Muda: densidade 2, PNG, movimento normal e o vídeo dos momentos (M-20) |
| E10 | `esteira/01-processo.md`:255; `04-construcao.md`:154; `claude/novo-site.md`:77; `claude/commands/construir.md`:31; `claude/ferramental.md`:26; `esteira/00-principios.md`:15 | "nunca banco de imagens nem IA"; "- foto de banco nem gerada por IA;" | 12.09.2026 (a IA); 30.09.2026 (o banco); a exceção da imagem ilustrativa, do condutor, em 04.11.2026 (`esteira/08-imagem-e-fotografia.md`, linha 49) | Legal (o CDC, art. 37; na nutrição, a CFN 856/2026) e limitador criativo | Muda: a frase curta passa a remeter à regra inteira, com a exceção de 04.11.2026 e com o ativo licenciado que não representa o cliente (textura, modelo 3D, ilustração) (M-21) |
| E11 | `esteira/12-inspiracao-e-referencias.md`; `esteira/nichos/nutricao.md`:208 | "**Lacuna:** nenhum par verdadeiro em setembro [...] Antes do primeiro cliente, achar uma referência" | 08.10.2026 | Limitador criativo (as referências chegam tarde) | Muda: três a cinco referências premiadas desde a imersão (M-19) |

### 3.6 · A direção de arte, as referências e a forma

| # | Onde | O texto | Origem | Classe | Ação |
|---|---|---|---|---|---|
| F1 | `esteira/04-direcao-de-arte.md`:80; `esteira/12-inspiracao-e-referencias.md`:19 e 37; `esteira/19-o-padrao-atlas.md`:185; `esteira/09-movimento.md`:367; `esteira/modelos/claude-do-projeto.md`:68; `claude/prompt-modelo.md`:50 | "mas não são fonte da direção"; "**nunca a direção**"; "Eles calibram o ofício, nunca a direção"; "As referências ensinam o nível, nunca a forma"; "nunca de catálogo" | 08.10.2026 (Murrell; Jansson e Smith) | Limitador criativo | Muda, pela diretriz de 08.11.2026: as referências são fonte da direção; o que se veda é a cópia de um site (M-22) |
| F2 | `esteira/04-direcao-de-arte.md`:269 a 283 | "## 5. O que nunca entra numa identidade de cliente" (com "Degradê roxo-azul, ciano sobre escuro, texto em degradê, halo radial, holofote, brilho colorido de deslocamento zero") | 08.10.2026; o catálogo anti-IA | Limitador criativo | Muda para "O que não entra por omissão"; ficam como vedação a paleta do Atlas e a imagem que engana (M-15) |
| F3 | `esteira/11-anti-ia.md`, seções 3 e 5; `esteira/11-anti-ia.md`:451 | 102 marcas; a porta "**Nenhuma marca de IA de peso alto**"; "O catálogo das seções 5.1 a 5.8 só diz o que não fazer" | 07 a 18.10.2026 | Limitador criativo | Muda: a marca vira sinal a justificar pelas cinco perguntas da seção 6; a porta passa a ser "nenhuma marca por omissão" e "nenhuma camada de acabamento faltando" (M-15) |
| F4 | `esteira/06-cor-forma-e-superficie.md`:157; `03-da-identidade-ao-codigo.md`:105; `esteira/04-direcao-de-arte.md`:258; `esteira/nichos/nutricao.md`:146 | "**Cantos arredondados** por preferência do usuário (03.10.2026: "priorizar arredondamentos na interface") — RATIFICADO" | Preferência do usuário para a interface do Atlas (ata V.1) | Limitador criativo | Muda: a forma vem da direção de cada marca (M-17) |
| F5 | `03-da-identidade-ao-codigo.md`:56 a 61; `esteira/00-principios.md`:185 | "**Proibido:** [...] cor nova para "dar vida"; degradê decorativo; sombra pesada"; "nenhum degradê decorativo novo e nenhuma sombra pesada" | Ata V.1, regra 3, escrita para o site do Atlas; para os clientes, a ata manda seguir a identidade | Limitador criativo | Muda: o degradê e a sombra são da direção; a cor nova entra com aviso ao condutor (M-17) |
| F6 | `esteira/00-principios.md`:184; `03-da-identidade-ao-codigo.md`:112 | "**Espaço na escala do Tailwind,** em múltiplos de 4 px e sem colchetes"; "**Toda seção nova usa `envelope`,**" | Ata V.1, regra 2 (03.10.2026) | Limitador criativo | Muda: os espaços são tokens da direção, inclusive fluidos (`clamp`), e a cena usa a grade editorial, com sangria (M-17) |
| F7 | `04-construcao.md`:53 | `<section className="envelope mx-auto max-w-pagina pt-14 pb-10 md:pt-20">` (a receita de página nova) | 08.10.2026 | Limitador criativo (a caixa centrada que virou o leiaute de toda cena, no diagnóstico) | Muda: a receita parte da grade de 12 colunas com sangria (M-17) |
| F8 | `esteira/05-tipografia.md`:59 e 63; `03-da-identidade-ao-codigo.md`:80; `esteira/00-principios.md`:183 | "1. **No máximo duas famílias, cada uma com um papel fixo:**"; "**Uma terceira família, de dados, não entra:**" | Decisão do usuário de 07.10.2026; ata V.1, regra 1 | Limitador criativo | Muda: duas por padrão; a terceira com papel e motivo (a mono de dado, a caligráfica de assinatura) (M-17) |
| F9 | `esteira/07-composicao.md`:85 e 86 | "- **no máximo dois elementos grandes**;"; "- **no máximo três tamanhos de tipo**." | NN/g, hierarquia visual | Limitador criativo | Muda para aviso, por tela (M-17) |
| F10 | `esteira/07-composicao.md`:95 | "- **Simetria nas peças paralelas** (pedido do usuário de 02.10.2026, "simetria maior"" | Pedido do usuário no site do Atlas | Limitador criativo | Muda: salvo a assimetria decidida na direção (M-17) |
| F11 | `esteira/19-o-padrao-atlas.md`:145 | "6. **De cinco a nove cenas** na página inicial; no celular, no máximo 16 telas (a régua avisa)." | 09.10.2026 | Limitador criativo (cota) | Muda para ponto de partida (M-17) |
| F12 | `esteira/nichos/nutricao.md`:137, 141, 142, 157 e 158 | "- **Evitar:** Fraunces (lista de escolhas por omissão) e serifa itálica de grande corpo no título"; "\| Creme, serifa de alto contraste e terracota \| Agrupamento de IA de 2026 \|" | Avaliação anti-IA de 07.10.2026 | Limitador criativo | Muda para "por omissão" (M-12) |
| F13 | `esteira/09-movimento.md`:229 | "A peça usada como veio, com a cor da marca por cima, é enfeite de catálogo, e não entra." | 13.10.2026 | Qualidade | Fica |
| F14 | `esteira/04-direcao-de-arte.md`:281 | "\| Ilustração improvisada pelo agente \| Ilustração é ofício." | Setembro de 2026 (dez figuras recusadas) | Qualidade | Fica: a ilustração com método (a referência, o traço, a aprovação) entra |
| F15 | `esteira/04-direcao-de-arte.md`:274 | "\| A paleta do Atlas (navy, creme, bronze) \|" | A marca do Atlas | Marca (comercial) | Fica |

### 3.7 · O que fica: desempenho, legal e acessibilidade

| # | Onde | O texto | Origem | Classe | Ação |
|---|---|---|---|---|---|
| G1 | `esteira/00-principios.md`:65; `esteira/15-desempenho.md`, seção 2.1 | "\| CLS (deslocamento de leiaute) \| 0,05 \| Teto: a régua reprova \|" | Régua de 07.10.2026 | Desempenho | Fica |
| G2 | `esteira/15-desempenho.md`, seção 2.1 | "A barreira do travamento" (1 s por tarefa, 3 s de bloqueio, 10% de quadros lentos, 10 s para a primeira tela) | Decisão de Gabriel Ribeiro Ota Yida, 08.10.2026 | Desempenho | Fica |
| G3 | `esteira/00-principios.md`:67; `esteira/15-desempenho.md`, seção 2.4 | "60 quadros por segundo na rolagem, no menu, na navegação e na figura: ≥ 95% dos quadros em dia" | Pedido do usuário de 22 e 27.10.2026 | Desempenho | Fica; no WebGL, cumpre-se pela qualidade adaptativa, nunca tirando a cena (M-10) |
| G4 | `esteira/00-principios.md`:68; `esteira/15-desempenho.md`:63 a 69 | "\| LCP, TBT e INP \| Nos sites de marca, sem meta (só medidos)"; "o tempo não é porta" | Decisão de Gabriel Ribeiro Ota Yida, 08.10.2026 | Desempenho | Muda: os limiares "bons" do Google entram como meta que avisa, porque o júri de desenvolvimento e a busca os leem (M-23) |
| G5 | `esteira/15-desempenho.md`, seção 5.10 | "**Proibido por padrão:** `content-visibility: auto` nas seções." | Defeito medido (as âncoras) | Desempenho | Fica |
| H1 | `esteira/00-principios.md`, seção 2 | "O que a norma veda não entra, mesmo a pedido do cliente." | Princípio 2 | Legal | Fica |
| H2 | `esteira/00-principios.md`:34 | "**Nada gravado no aparelho do visitante:** nenhum cookie, `localStorage` ou `sessionStorage`." | Princípio 3; LGPD | Privacidade | Fica: nenhum pacote da lista nova grava no aparelho, conferido na seção 4.5 |
| H3 | `esteira/nichos/nutricao.md`, seção 3 | As vedações do CFN 599/2018 e da CFN 856/2026 (a imagem corporal, o depoimento, o antes e depois, a imagem de IA) | CFN | Legal | Fica |
| H4 | `esteira/00-principios.md`, seção 1 | "nenhum depoimento, avaliação, número de clientes, selo, prêmio ou "anos de experiência" sem fonte do próprio cliente" | Princípio 1; CDC, art. 37 | Legal | Fica |
| H5 | `esteira/16-acessibilidade.md`, seção 1 | A Lei 13.146/2015, art. 63, o símbolo e a declaração | LBI | Acessibilidade exigida em lei | Fica |
| H6 | `componentes/README.md`, seção 3 | GPL, AGPL, NC, ND, sem licença: "Fora" | 13.10.2026 | Legal (a licença) | Fica, salvo o crédito obrigatório (C7) |
| H7 | `esteira/08-imagem-e-fotografia.md`:49 a 54 | "**A exceção: a imagem ilustrativa marcada**" | Decisão do condutor, 04.11.2026 | Legal | Fica |

**A contradição achada na varredura** [F]: a seção 5.8 de `15-desempenho.md` (linha 414) diz que o Essencial e o
Profissional não têm ambiente contínuo; a seção 4 de `09-movimento.md` (linha 90) e a seção 9 de `19-o-padrao-atlas.md`
dizem que a assinatura da capa em movimento e o ambiente pausável são de todo plano. A mudança M-04 resolve as duas.

**Um registro fora do lugar** [F]: `esteira/04-direcao-de-arte.md`, linha 90, diz que, "no site da Andreia Meireles, o
ramo de folhas do monograma virou o objeto em 3D"; o diagnóstico de 08.11.2026 registra que o 3D saiu por decisão do
condutor em 04.11.2026. O exemplo deixa de ser verdadeiro e sai na mesma mudança (M-12).

---

## 4. O movimento e o 3D

### 4.1 · O que os sites premiados usam hoje

**As tags dos Sites do Dia** (os 20 de 20.10 a 08.11.2026, em https://www.awwwards.com/websites/sites_of_the_day/) [F]:
GSAP em 12; Three.js em 10; WebGL em 8; Three.js ou WebGL em 15; Nuxt em 5; Next.js em 2; Webflow em 2; BARBA.js em 2;
"Scrolling" e "Transitions" em 4 cada; Motion, Lottie, Rive, Spline e React Three Fiber em nenhum. O Awwwards tem página
de tecnologia para GSAP, Three.js, WebGL, Motion ("Best Framer Motion Websites"), Lottie, Locomotive Scroll, BARBA.js e
Next.js; não tem para Lenis, Rive, Spline, OGL, React Three Fiber nem View Transitions [F].

**O código dos mesmos sites** (18 dos 20 puderam ser lidos; a busca de assinaturas no HTML e nos scripts da carga) [F,
pelo método da pesquisa]: GSAP com ScrollTrigger em 16; **Lenis em 14**; Three.js em 9; SplitText em 6; BARBA em 3;
Locomotive Scroll em 1; ScrollSmoother em 1; `view-transition-name` em 2; React Three Fiber, Motion, Rive e Spline em
nenhum. A medida subestima o que se carrega depois da primeira tela.

**No ano e na web toda** [F]:
- Nos 372 Sites do Dia de novembro de 2025 a novembro de 2026, metade leva a tag "Animation" e 36% a "3D" (o diagnóstico
  de 08.11.2026, seção 4).
- O GSAP aparece em 9% das páginas da web, na mesa e no celular (Web Almanac 2024,
  https://almanac.httparchive.org/en/2024/javascript).
- O `prefers-reduced-motion` aparece em cerca de metade das páginas (49,99% na mesa, 50,55% no celular; Web Almanac 2025,
  https://almanac.httparchive.org/en/2025/accessibility).

**A leitura** [I]: o padrão premiado de hoje é a coreografia em GSAP com ScrollTrigger, a rolagem com inércia em Lenis e
o WebGL em three.js. O React Three Fiber e o Motion aparecem pouco nas vitrines, mas são legítimos numa base Next.js com
React 19, e o Motion já é da pilha. O kit vetava justamente as três técnicas que mais aparecem.

### 4.2 · A acessibilidade do movimento: o que a lei pede e o que a casa adota

**A lei** [F]: o art. 63 da Lei 13.146/2015 obriga a acessibilidade "conforme as melhores práticas e diretrizes de
acessibilidade adotadas internacionalmente" e não nomeia norma
(https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm). A ABNT NBR 17225:2025, "Acessibilidade em
conteúdo e aplicações web — Requisitos" (1ª edição, 11.03.2025), declara que "A conformidade com esta norma visa atender
à legislação vigente" e adota o WCAG 2.2; a "conformidade regular" está "alinhada com o Nível de conformidade AA do WCAG
2.2" (texto lido no PDF hospedado pela Câmara dos Deputados,
https://www2.camara.leg.br/a-camara/estruturaadm/gestao-na-camara-dos-deputados/responsabilidade-social-e-ambiental/acessibilidade/pdfs/ABNTNBR17225AcessibilidadeDigitalparaWeb.pdf).
O kit registrava a norma como "não foi lida" (`esteira/16-acessibilidade.md`, seção 1); agora há texto acessível, e a
leitura completa fica como tarefa da integração [I]. Em 10.06.2026, o MPF ajuizou ação civil pública para que a União
regulamente o art. 63 e cite a NBR 17225 como parâmetro
(https://www.mpf.mp.br/o-mpf/unidades/pr-sp/noticias/mpf-exige-que-a-uniao-defina-regras-para-garantir-acessibilidade-em-sites-publicos-e-privados)
[F]; um decreto posterior não foi achado (a busca não foi exaustiva).

**O que o WCAG 2.2 e a NBR 17225 pedem do movimento** (https://www.w3.org/TR/WCAG22/; a NBR, seção 5.15) [F]:

| Critério | Nível | Na NBR 17225 | O texto |
|---|---|---|---|
| 2.2.2 Pausar, parar, ocultar | A | 5.15.1, requisito | O que se move, pisca ou rola sozinho, por mais de 5 s, ao lado de outro conteúdo, tem "a mechanism for the user to pause, stop, or hide it" |
| 2.3.1 Três flashes | A | 5.15.3 (recomendação) e 5.15.4 (requisito: abaixo dos limites de flash) | "do not contain anything that flashes more than three times in any one second period" |
| 2.3.3 Animação por interação | AAA | 5.15.2, recomendação | "Motion animation triggered by interaction can be disabled, unless the animation is essential"; o documento de entendimento: "Another animation that is often non-essential is parallax scrolling" e "Always give users the ability to turn off unnecessary movement" |
| Técnica C39 | — | — | "allow users to prevent animations [...] via the use of the prefers-reduced-motion CSS Media Query" (https://www.w3.org/WAI/WCAG22/Techniques/css/C39) |

**A leitura** [I]: a lei, pela NBR, exige a pausa (2.2.2) e o limite de flash; o `prefers-reduced-motion` em toda
animação é a recomendação 5.15.2 (o 2.3.3), que a casa adota em todo site, por ordem do condutor. A rolagem ligada, a
cena presa e o parallax são "animação acionada por interação": entram, com a versão reduzida.

**O que as bibliotecas oferecem para cumprir** [F]:
- **GSAP:** `gsap.matchMedia()` desfaz as animações e os ScrollTriggers quando a condição deixa de valer, e o exemplo
  oficial usa `reduceMotion: "(prefers-reduced-motion: reduce)"` (https://gsap.com/docs/v3/GSAP/gsap.matchMedia()). O
  SplitText "Adds aria-label to the split element(s) and aria-hidden to the freshly-created line/word/character elements"
  (https://gsap.com/docs/v3/Plugins/SplitText/).
- **Motion:** com `reducedMotion="user"`, os componentes "automatically disable transform and layout animations, while
  preserving the animation of other values like opacity" (https://motion.dev/docs/react-accessibility).
- **Lenis 1.3.27** (o README, https://cdn.jsdelivr.net/npm/lenis@1.3.27/README.md): "Runs on native scroll [...] so
  position: sticky, anchor links, and accessibility keep working"; "By default, Lenis honors the user's
  prefers-reduced-motion setting: when it is set to reduce, smoothing is disabled", desde a 1.3.26; "By default, Lenis
  will prevent anchor links from working while scrolling. To enable them, you must set `anchors: true`"; os limites: sem
  `scroll-snap` do CSS, 60 quadros no Safari (30 em economia de energia), para sobre `iframe`, e a rolagem aninhada pede
  configuração (`data-lenis-prevent`). Os problemas abertos: a issue 107, desde 2023, "Native scrolling (scrollbar and
  keyboard) is blocked/prevented during lenis scroll animation"; a 552, "`lock()` does not stop the keyboard"
  (https://github.com/darkroomengineering/lenis/issues).
- **O canvas:** "Canvas content is not exposed to accessibility tools as semantic HTML is"
  (https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/canvas).

**O que a pesquisa de uso diz** [F]: "The majority of our study participants were at least mildly disoriented by
scrolljacking", e ele foi "best tolerated when they were used to progressively disclose relevant information"
(NN/g, 06.08.2023, https://www.nngroup.com/articles/scrolljacking-101/); "Parallax is just not that impressive to users"
(https://www.nngroup.com/articles/parallax-usability/); "Exaggerated parallax and scrolljacking animations are highly
likely to be triggering", e o controle global, "a button or toggle switch to reduce or turn off animation globally on
your site" (Val Head, https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/).

**A leitura** [I]: a NN/g não condena a cena ligada à rolagem; condena a que muda a rolagem do visitante. A regra nova
separa as duas: a cena presa e a inércia entram, com a rolagem nativa e a versão reduzida; o sequestro (a direção ou a
velocidade trocadas, o salto forçado de seção) continua vedado.

### 4.3 · O desempenho do movimento e do 3D

**As Core Web Vitals** (https://web.dev/articles/vitals) [F]: "LCP should occur within 2.5 seconds", "INP of 200
milliseconds or less" e "CLS of 0.1. or less", no "75th percentile of page loads, segmented across mobile and desktop
devices".

**O que pesa em cada uma** [F]:
- **LCP:** os elementos considerados são as imagens, o pôster do vídeo, a imagem de fundo e os blocos de texto; o
  `<canvas>` não está na lista, e ficam de fora os "Elements that cover the full viewport, that are likely considered as
  background" (https://web.dev/articles/lcp). A leitura [I]: a cena WebGL não é o LCP; o LCP é o texto ou o pôster, e
  baixar o three.js antes dele o atrasa.
- **INP:** "hovering, zooming, or scrolling. These interactions are not observed for the purposes of INP"
  (https://web.dev/articles/inp); "Any task that takes longer than 50 milliseconds is a long task"
  (https://web.dev/articles/optimize-long-tasks). A leitura [I]: a compilação dos shaders, a decodificação do modelo e o
  `ScrollTrigger.refresh()` em cima de um clique pioram o INP; a rolagem com inércia não entra nele.
- **O compositor:** "Stick to transform and opacity changes for your animations [...] Avoid overusing promotion rules"
  (https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count).

**As técnicas que cumprem** [F]:
- **A carga sob demanda no Next:** "ssr: false option is not supported in Server Components [...] Please move it into a
  Client Component" (https://nextjs.org/docs/app/guides/lazy-loading).
- **O React Three Fiber:** "All you need to do is set the canvas frameloop prop to demand"; o `dpr` padrão é `[1, 2]`; o
  `PerformanceMonitor` reduz a resolução quando os quadros caem; as chamadas de desenho, "no more than 1000 as the very
  maximum, and optimally a few hundred or less" (https://r3f.docs.pmnd.rs/advanced/scaling-performance).
- **O drei:** o `useGLTF` busca, por padrão, o decodificador Draco em `https://www.gstatic.com/draco/versioned/decoders/
  1.5.5/` (o código de `@react-three/drei` 10.7.9). É pedido externo: o caminho do decodificador local se passa sempre.
- **O modelo:** `gltf-transform optimize in.glb out.glb --texture-compress webp`, com `draco`, `meshopt` e `uastc` ou
  `etc1s` para o KTX2 (o README do `@gltf-transform/cli` 4.5.1, MIT).
- **O three.js:** o `compileAsync` "makes use of the KHR_parallel_shader_compile WebGL extension" (o código de
  `WebGLRenderer.js`).
- **A animação CSS ligada à rolagem:** "Scroll-driven animations are now enabled by default" no Firefox 159, de
  27.10.2026 (as notas do Firefox no MDN); o recurso é Baseline "newly available" desde essa data (Chrome 115, Safari 26,
  Firefox 159) [F]. É melhoria progressiva, dentro de `@supports (animation-timeline: scroll())`, como o kit já manda.
- **A transição entre documentos:** não é Baseline; o Firefox tem só o nível 1 (caniuse) [F].

### 4.4 · A regra nova de movimento e 3D

A regra entra em `esteira/09-movimento.md` em três partes: uma seção 0 nova (a regra), a seção 7 refeita (o 3D) e uma
seção 15 nova (as receitas de cada técnica). O texto abaixo está pronto para entrar; as mudanças M-02, M-03 e M-10 dizem
onde.

#### 4.4.1 · A seção 0 nova de `09-movimento.md`

```markdown
## 0. A regra: o movimento e o 3D são material da direção de arte

> **DECIDIDO em 08.11.2026,** pelo condutor, Matheus Castro Oliveira de Luna Garcia ("eu não quero que ela seja
> limitante, pelo contrário, quero que ela seja criativa"). Substitui o "nada ligado à rolagem" (30.09.2026), o "nada
> preso com animação ligada à rolagem" (03.11.2026), a rolagem com inércia vedada (ata v3.0, V; a divergência está
> registrada em `13-tecnologia-e-estrutura.md`, seção 9.1) e o 3D só no Completo (01 a 08.10.2026).

**Regra.** O movimento e o 3D entram onde a direção de arte os desenha e o condutor os aprova, em todo plano e em todo
nicho, com qualquer técnica da lista aprovada (`13-tecnologia-e-estrutura.md`, seção 10.0): a animação ligada à
rolagem, a cena presa, a rolagem com inércia, a transição de página, o 3D em WebGL, o Rive, o Lottie, o vídeo e o
shader. Só quatro coisas limitam:
1. **A acessibilidade** (seção 5, itens 3 e 4; `16-acessibilidade.md`, seção 3.7): a pausa do que se move sozinho por
   mais de 5 s (WCAG 2.2.2; NBR 17225, 5.15.1); nada pisca mais de três vezes por segundo (2.3.1); a versão reduzida de
   cada movimento, com o estado final legível (`prefers-reduced-motion`, o 2.3.3 que a casa adota); o conteúdo e a
   navegação inteiros sem o movimento, pelo teclado e pelo leitor de tela.
2. **A norma do conselho,** que limita o conteúdo, e não a técnica (o corpo em 3D na nutrição e na medicina; o
   sensacionalismo).
3. **A privacidade:** o runtime, o WASM, o decodificador, o modelo e a cena servidos do próprio domínio; nada gravado
   no aparelho.
4. **O desempenho medido** (`15-desempenho.md`): a barreira do travamento, os 60 quadros por segundo, o CLS de 0,05 e o
   LCP que não depende da cena.

**O critério, que a direção escreve e o crítico confere:**
- **O propósito:** cada movimento tem um papel: a resposta, a orientação, a continuidade, a narrativa (a cena que conta
  o negócio ao rolar) ou o encanto (o momento-assinatura). Sem papel, sai.
- **A origem:** sai do conceito da marca e das referências da direção; uma linguagem de movimento só no site inteiro
  (os tokens, a curva, a assinatura que atravessa as cenas).
- **A hierarquia:** um momento coreografado por cena, com o ponto focal; o resto responde com o sistema.
- **Sem série** (seção 5, item 13).
- **O controle de quem visita:** nada impede ler, rolar, voltar ou sair; a rolagem nunca muda de direção nem salta
  contra a mão (o sequestro, M8).

**Como fazer.**
1. **O roteiro de movimento,** no `identidade.md`, ao lado do roteiro de cenas: para cada cena, o que se move, o
   gatilho (a carga, a rolagem, o ponteiro, o tempo), a técnica, a duração e a curva, a versão de toque, a versão
   reduzida e o que a pausa para.
2. **O protótipo de movimento** dos momentos principais, em vídeo, vai com o PDF da direção à aprovação do condutor
   (`../01-roteiro-da-sessao.md`, etapa N3).
3. **O protótipo de risco** (`../01-roteiro-da-sessao.md`, etapa N5): a peça mais arriscada (a cena presa, o 3D, a inércia) se
   constrói primeiro, isolada, e se mede antes do resto do site.
4. **As receitas** de cada técnica (seção 15).

**Como conferir.**
- A régua (bloco 2: sem script e com movimento reduzido), a régua dos quadros e o `conferir-pausa`.
- O roteiro de teclado e o do leitor de tela, em cada cena presa e com a inércia ligada (`../qualidade/06-acessibilidade.md`).
- O vídeo a 60 quadros de cada momento, que o crítico de fora assiste (`19-o-padrao-atlas.md`, seção 8.5).
```

#### 4.4.2 · A seção 7 refeita de `09-movimento.md` (o 3D)

```markdown
## 7. O 3D

> **DECIDIDO em 08.11.2026,** pelo condutor: o 3D é técnica da direção de arte em todo plano e em todo nicho.
> Substitui o "só no Completo, nas cinco condições" (01 a 08.10.2026) e o "Onde nunca".

**Regra.** O 3D entra quando a direção de arte o desenha (o objeto do ofício, a matéria da marca, a metáfora do
conceito, o espaço) e o condutor aprova o quadro e o vídeo na etapa da direção. Ele cumpre seis condições:
1. **A ferramenta da lista aprovada:** o three.js, com o React Three Fiber e o drei quando a cena vive em React, ou o
   motor próprio quando ele basta (o da barbearia tem ~16 KB). O peso se mede e se relata; não reprova.
2. **A carga depois do LCP:** o elemento do LCP é o texto ou o pôster, no HTML; o 3D chega por `next/dynamic` com
   `ssr: false`, numa ilha, quando a cena se aproxima da tela, com o navegador ocioso e os shaders compilados em
   paralelo (`compileAsync`, `KHR_parallel_shader_compile`).
3. **Os 60 quadros pela qualidade, nunca pela retirada:** a resolução até 2× (`dpr={[1, 2]}`), o ajuste à taxa real (o
   `PerformanceMonitor` do drei ou o ajuste próprio), o laço parado fora da tela e na pausa (`frameloop` em `"demand"`
   ou `"never"`), o modelo otimizado pelo `gltf-transform` (Meshopt ou Draco; texturas em WebP ou KTX2). No aparelho que
   não sustenta, a reserva.
4. **A página existe sem o 3D:** o pôster ou a reserva desenhada, sem WebGL, sem script, durante a carga e na perda de
   contexto, no mesmo lugar e no mesmo tamanho (CLS 0).
5. **Acessível:** o canvas decorativo leva `aria-hidden="true"`; o que informa leva `role="img"` com `aria-label` e o
   equivalente em HTML; com movimento reduzido, a pose final, parada; com a pausa, o laço para.
6. **Privado e licenciado:** o modelo, a textura, o decodificador e o ambiente servidos do próprio domínio (o `useGLTF`
   do drei busca o Draco no `gstatic.com` por padrão: passe sempre o caminho local); a licença de cada ativo no
   `decisoes.md` e, se CC BY, na página de créditos; o ativo cuja licença proíbe a extração (CGTrader, Substance 3D
   Assets, a "Standard" do Fab, na leitura cautelosa) só em render.

**O que o conselho limita** (`nichos/<nicho>.md`): o corpo em 3D na nutrição (CFN 599/2018, art. 58) e na medicina
(CFM 2.336/2023). A técnica, não.
```

As "Lições da barbearia" de hoje ficam como estão, depois do texto novo.

#### 4.4.3 · A seção 15 nova de `09-movimento.md` (as receitas)

```markdown
## 15. As receitas de cada técnica

### 15.1 · A animação ligada à rolagem
1. **Primeiro o CSS:** `animation-timeline: scroll()` ou `view()`, dentro de `@supports (animation-timeline:
   scroll())` (Chrome 115, Safari 26, Firefox 159). Fora disso, o ScrollTrigger do GSAP.
2. **Com o GSAP,** a cena nasce em `gsap.matchMedia()`: em `(prefers-reduced-motion: no-preference)`, a animação; em
   `reduce`, o estado final. Na ilha, o `useGSAP` do `@gsap/react`, que desfaz tudo na desmontagem.
3. **O conteúdo está no documento,** legível no primeiro quadro e sem a animação. O título e o lide da primeira tela não
   partem de opacidade 0 (seção 5, item 11).
4. **Medir:** a régua dos quadros na rolagem da cena, no celular 4× e na mesa.

### 15.2 · A cena presa
1. **Ela revela o conteúdo aos poucos ou conta a história** (NN/g, "Scrolljacking 101"); nunca prende só para enfeitar.
2. **A rolagem continua nativa:** a cena não muda a velocidade nem a direção, e o visitante sai dela rolando, sem
   esperar a animação terminar.
3. **O curso é curto:** até três alturas de tela por cena, como ponto de partida, a medir com o crítico.
4. **Com movimento reduzido, a cena se solta:** as partes empilhadas, no estado final, sem nada preso.
5. **Em tela baixa e com o zoom de 200%, a cena também se solta** (a condição de altura no `matchMedia`, por exemplo
   `(min-height: 640px)`), para o texto refluir (WCAG 1.4.10).
6. **O foco do teclado** que entra na cena mostra o elemento focado sem encobri-lo (WCAG 2.4.11), e a âncora para dentro
   dela leva ao estado em que o alvo aparece.
7. **Conferir:** o teclado (Tab, espaço, Page Down, Home, End), a busca na página, o leitor de tela e o movimento
   reduzido, na cena inteira.

### 15.3 · A rolagem com inércia
1. **O `lenis`, 1.3.26 ou mais:** ele desliga a suavização com movimento reduzido (`respectReducedMotion: true`, o
   padrão); nunca desligar essa opção.
2. **`anchors: true`** (por padrão, o Lenis impede as âncoras durante a rolagem) e **`data-lenis-prevent`** em toda área
   de rolagem interna (o menu, o diálogo, a lista).
3. **Só na mesa com ponteiro fino;** no toque, a rolagem nativa (conferir a opção de toque da versão instalada).
4. **Sem `scroll-behavior: smooth` do CSS** com o Lenis ligado, e sem `scroll-snap` do CSS, que ele não suporta.
5. **Com o GSAP:** `lenis.on("scroll", ScrollTrigger.update)`, `gsap.ticker.add((t) => lenis.raf(t * 1000))` e
   `gsap.ticker.lagSmoothing(0)`.
6. **O teste que decide:** o teclado e a barra de rolagem durante a inércia (a issue 107 do Lenis, aberta desde 2023,
   relata o bloqueio), a âncora, a busca na página e o foco. Se algum falha, o Lenis sai daquele site, e a decisão vai
   ao `decisoes.md`.
7. **O controle do site:** o botão de pausa do cabeçalho passa a oferecer também "Reduzir movimento", que desliga a
   inércia e solta as cenas presas, para quem não ajustou o sistema (Val Head, "Designing Safer Web Animation For
   Motion Sensitivity").

### 15.4 · A transição de página
A entrada por CSS da base continua (seção 8). A transição entre documentos do navegador não é Baseline (o Firefox tem
só o nível 1), e a do React saiu da base pela régua dos quadros (28.10.2026). Com movimento reduzido, 0 s.

### 15.5 · O 3D em React
1. Uma ilha `"use client"` que importa a cena por `next/dynamic` com `ssr: false`, montada quando a seção se aproxima da
   tela (`IntersectionObserver`), depois da primeira pintura.
2. O `<Canvas>` com `dpr={[1, 2]}`, o `PerformanceMonitor`, o `frameloop` trocado para `"never"` fora da tela e na pausa
   (a classe `ambiente-pausado` da ilha de pausa), e `"demand"` quando a cena só muda com a rolagem.
3. O `useGLTF(caminho, "/draco/")`, com o decodificador copiado para `public/draco/`; o modelo passado pelo
   `gltf-transform optimize`.
4. A reserva no mesmo lugar e tamanho, no HTML do servidor, que o canvas cobre quando fica pronto, e que volta na perda
   de contexto.
5. Com movimento reduzido, uma renderização só, na pose final.

### 15.6 · O Rive, o Lottie e o vídeo
1. O WASM do runtime servido do próprio domínio (o caminho local na API do runtime; conferir o nome da função na versão
   instalada).
2. A animação liga-se à ilha de pausa: pausada fora da tela, na pausa e com movimento reduzido (no quadro final).
3. O vídeo de ambiente mudo, com pausa, com o pôster e sem tocar com movimento reduzido (`16-acessibilidade.md`, seção
   3.7, regra 4).
```

### 4.5 · Os pacotes, as versões e a lista aprovada

**Onde a lista está hoje** [F]: não há uma lista num lugar só. As "dependências do kit" aparecem, cada uma com o seu
recorte, em `CLAUDE.md` (linha 16), `claude/novo-site.md` (linha 74), `04-construcao.md` (linha 175),
`esteira/modelos/claude-do-projeto.md` (linhas 40 a 45) e `modulos/README.md` (seção 3); a pilha da base está em
`esteira/13-tecnologia-e-estrutura.md`, seção 1, e as regras, nas seções 9 e 10 do mesmo documento. Hoje, a lista tem a
pilha da base, o Playwright, o `@playwright/test` 1.64.0, o `@axe-core/playwright` 4.13.0, o `nodemailer` 10.0.13 e o
`mysql2` 3.24.5.

**A proposta** [I]: uma seção 10.0, "A lista aprovada", em `13-tecnologia-e-estrutura.md`, que os outros lugares citam
(M-13, M-14). Os pacotes de movimento e de 3D são **opcionais**: nenhum entra na base; cada um entra no site quando o
roteiro de movimento o pede. Por isso a lista não muda a pilha de todos os sites e não pede ata nova (ata v3.0, V) [I].

**Os pacotes conferidos no npm em 08.11.2026** (a versão nova, a mais nova com mais de 7 dias, que é a que a regra 3 da
seção 10 manda instalar, a licença e o peso pela bundlephobia, minificado e com gzip, sem tree-shaking) [F]:

| Pacote | Versão mais nova (data) | Com mais de 7 dias | Licença | Compatível com React 19 | Peso | Observação |
|---|---|---|---|---|---|---|
| `gsap` (com ScrollTrigger, SplitText, Flip, MorphSVG, ScrollSmoother) | 3.15.1 (04.11.2026) | 3.15.0 | "Standard 'no charge' license" (proprietária, da Webflow) | Sem dependência do React | Núcleo 27,4 KB; ScrollTrigger 18,0 KB; SplitText 3,6 KB | Ver a licença abaixo |
| `@gsap/react` | 2.1.2 (15.01.2025) | 2.1.2 | A do GSAP | `react >=17` | 0,55 KB | O `useGSAP` |
| `lenis` | 1.3.27 (15.10.2026) | 1.3.27 | MIT | Opcional | 5,5 KB | O `@studio-freight/lenis` está renomeado e obsoleto |
| `three` | 0.187.0 (30.10.2026) | 0.187.0 | MIT | Sem dependência do React | 185,7 KB (o módulo inteiro) | Fixar a 0.187.x enquanto o `postprocessing` não aceitar a 0.188 |
| `@react-three/fiber` | 9.8.2 (14.10.2026) | 9.8.2 | MIT | `react >=19 <19.4` (a base tem a 19.2.8) | 57,7 KB, sem o three | Trava na chegada do React 19.4 |
| `@react-three/drei` | 10.7.9 (25.09.2026) | 10.7.9 | MIT | `react ^19` | 521,5 KB inteiro; o uso real é muito menor | O Draco local, sempre |
| `@react-three/postprocessing` | 3.2.2 (21.10.2026) | 3.2.2 | MIT | `react ^19` | 104,9 KB | Só quando a direção pede o efeito |
| `postprocessing` | 6.39.6 (01.11.2026) | 6.39.6, a partir das 11h de 08.11.2026 (horário de Brasília) | Zlib | — | 112,6 KB | `three >=0.168 <0.188` |
| `motion` | 14.10.1 (06.11.2026) | 14.9.0 | MIT | `react ^18 \|\| ^19` | 61,0 KB (a entrada principal); o `useAnimate` mini, 3,3 kb | Já é da pilha (o kit cita a 13.4) |
| `@rive-app/react-webgl2` e `@rive-app/react-canvas` | 4.38.1 (04.11.2026) | 4.38.0 | MIT | `^19` | 91,1 KB de JS, mais o WASM | O WASM servido junto |
| `@lottiefiles/dotlottie-react` | 0.21.1 (02.11.2026) | 0.21.0 | MIT | `^19` | 31,9 KB de JS, mais o WASM | O WASM servido junto |
| `lottie-web` | 5.13.0 (21.05.2025) | 5.13.0 | MIT | — | 76,8 KB | Sem WASM |
| `ogl` | 1.0.11 (27.01.2025) | 1.0.11 | Unlicense | — | 34,2 KB | Pela regra de tecnologia, se o three for demais |
| `@gltf-transform/cli` (desenvolvimento) | 4.5.1 (28.09.2026) | 4.5.1 | MIT | — (ferramenta) | Fora do pacote final | Depende do `sharp`, Apache-2.0 |
| `@splinetool/runtime` | 2.0.151 (06.11.2026) | — | **Não declarada** | — | Cerca de 2,9 MB somando as partes | **Fora:** sem licença escrita, e os termos dizem que o software não concede direito |
| `split-type` | 0.3.4 (22.10.2023) | — | ISC | — | 4,3 KB | **Fora:** parado desde 2023; o SplitText do GSAP faz o mesmo com `aria` |

**A licença do GSAP, lida de novo em 08.11.2026** (https://gsap.com/community/standard-license/, "Effective date: April 30,
2025 / Last modified date: May 30, 2025 / Copyright (©) 2025, Webflow") [F]:
- **Permite:** "'Permitted Uses' means the implementation and/or use of GSAP Products on any website, web application, or
  digital interface by any person or entity". O FAQ: "All of GSAP including the plugins that were formerly
  'members-only' like SplitText and MorphSVG can be used in commercial projects at no charge."
- **Proíbe:** "any implementation and/or use of GSAP Products in tools that allow users to build visual animations
  without code that [...] competes with Webflow's visual animation building capabilities"; e "Remove or alter any
  proprietary notices or branding from GSAP Products".
- **Pode mudar:** a Webflow "reserves the right to update or modify this GSAP License at any time", e quem não aceita
  fica nas versões anteriores, nos termos antigos.
- **Uma correção para o kit:** a frase que `esteira/13-tecnologia-e-estrutura.md` (linha 995) cita como conferida em
  13.10.2026, "If your client pays you a one-time fee to create the site/product, that's perfectly fine", está hoje
  dentro de um comentário HTML da página (`<!-- -->`), fora do texto exibido. Conferi no código da página em 08.11.2026
  [F]. A licença em vigor é mais larga que a antiga: vale para "any website".
- **A leitura** [I]: o site de cliente vendido é uso permitido, com todos os plugins. O risco é entregar ao cliente um
  editor visual de animações sem código; a esteira não faz isso. O aviso de licença do GSAP fica ao lado do código e na
  página de créditos, e o minificador não o apaga.

**A licença do Spline** [F]: o runtime não declara licença nem traz arquivo de licença; o `react-spline` não declara no
npm, e o repositório indica MIT; os termos dizem "No rights or title to any of the Software used in connection with any
Service is provided". O veto do catálogo (`componentes/README.md`, linha 352) fica pela licença do runtime; o motivo do
"pedido externo" se resolve com a exportação própria, que só existe no Enterprise ("Self-Hosted Export") [F]. O Spline
continua no repertório como ferramenta de estudo (seção 5).

**A licença do Rive e do Lottie** [F]: os runtimes são MIT; o que pesa é o editor (o Rive Free exporta com tela de
abertura; o LottieFiles só permite o trabalho para cliente no Team), e não o pacote.


---

## 5. O repertório de movimento, animação e 3D

**Como ler.** Uma ficha por ferramenta: o que oferece; a licença dos arquivos e a da biblioteca que os toca; a conta; o
peso no site; como entra no código; a instalação no macOS, quando é programa; e o uso certo na esteira. As versões do npm
são as de 08.11.2026. A pesquisa leu os termos e as páginas de preço de cada fornecedor nessa data; a página de uso
comercial do LottieFiles foi conferida de novo por mim [F].

**Duas regras que valem para todo o repertório** [I]:
- **A licença do arquivo e a do serviço são coisas diferentes.** Um arquivo gratuito pode ir ao site do cliente, e o
  editor do mesmo fornecedor pode proibir o trabalho para cliente no plano gratuito. O LottieFiles é o caso claro
  (ficha 5.1).
- **O modelo 3D servido ao navegador pode ser baixado** por qualquer visitante, pelas ferramentas do próprio navegador.
  Toda licença que proíbe a extração do ativo (a "Royalty Free" do CGTrader, os Substance 3D Assets e, pela leitura
  cautelosa, a "Standard" do Fab) serve para a imagem ou o vídeo renderizados, nunca para o modelo interativo.

**A diretriz da conta.** "De ferramenta que exige conta, só o que é público." A leitura deste estudo [I]: o agente usa
o que é aberto a qualquer visitante (a biblioteca pública, o arquivo baixável sem entrar, o programa gratuito, o
pacote do npm); criar conta, entrar com credencial ou assinar plano fica com o condutor, e o que dependa disso aparece
marcado "pede conta do condutor". É uma leitura a confirmar com ele.

### 5.1 · As ferramentas de movimento e de animação

**LottieFiles (os formatos Lottie e dotLottie)**
- **O que oferece:** a biblioteca de animações vetoriais, o editor (Lottie Creator) e o formato `.lottie`, que "Package[s]
  multiple animations, assets, themes, and interactive state machines into one open, compressed file"
  (https://dotlottie.io/) [F].
- **A licença dos arquivos:** as animações públicas gratuitas saem pela Lottie Simple License, que permite o uso
  "including for commercial purposes" e diz "Use of Files without attributing the creator(s) of the Files is permitted
  under this license" (https://lottiefiles.com/page/license) [F]. As Premium "come with their own premium license, which
  allows commercial use" [F].
- **A licença do serviço:** a página de uso comercial, de 29.10.2026, põe o uso comercial dos serviços só nos planos Team
  e Enterprise, lista "Animations made for paying clients" como uso comercial e diz: "Using LottieFiles services
  commercially on a Starter or Individual plan breaks our terms" (https://help.lottiefiles.com/commercial-use-guide) [F].
- **A conta:** o espaço gratuito guarda até cinco arquivos e 20 MB; o Individual custa US$ 19,99 e o Team US$ 24,99 por
  usuário/mês, no anual (https://lottiefiles.com/pricing) [F].
- **O runtime:** `@lottiefiles/dotlottie-react` 0.21.1 e `lottie-web` 5.13.0, ambos MIT (`npm view`) [F].
- **O peso:** o `lottie-web` tem 76.789 bytes com gzip (bundlephobia) [F]; o `dotlottie-web` traz um WASM de 1,23 MB sem
  compressão (unpkg) [F], que se hospeda junto.
- **No código:** `import { DotLottieReact } from "@lottiefiles/dotlottie-react"`, numa ilha `"use client"` [F/I]; o
  arquivo em `public/`; o WASM servido do próprio domínio.
- **Programa:** é web e plugin; não há cask no Homebrew [F].
- **O uso na esteira** [I]: o ícone que muda de estado, a ilustração leve vinda do After Effects ou do Figma. A animação
  pública baixada pode ir ao site; o editor da LottieFiles para cliente pede o plano Team, que pede conta do condutor.

**Rive (rive.app)**
- **O que oferece:** o editor de animação interativa com máquinas de estado, que exporta o `.riv` [F].
- **A licença dos arquivos:** a obra é de quem a fez ("As between you and Rive, you own your User Content", termos de
  20.05.2026, https://rive.app/docs/legal/terms-of-service) [F]; os arquivos da comunidade são CC BY ("Marketplace files
  are all shared under a CC BY license", https://rive.app/docs/community/marketplace-overview) [F], com crédito.
- **A conta:** Free, Cadet (US$ 9), Voyager (US$ 32) e Enterprise (US$ 120), por usuário/mês. Hoje, o Free diz "Export
  .riv files with a splash screen" (https://rive.app/pricing) [F]; o blog de 20.10.2025 dizia que "exports now move to
  paid plans" (https://rive.app/blog/rive-s-new-9-mo-plan) [F]. Com a tela de abertura, o Free não serve a site de
  cliente [I]: o Cadet pede conta do condutor.
- **O runtime:** `@rive-app/react-canvas`, `@rive-app/react-webgl2` e `@rive-app/react-canvas-lite`, 4.38.1, MIT [F].
- **O peso:** o `@rive-app/canvas` 2.49.4 traz 678 kB de `rive.js` e 2,24 MB de `rive.wasm`, sem compressão [F]; o
  `canvas-lite` é "the smallest Rive web package" (https://rive.app/docs/runtimes/web/canvas-vs-webgl) [F].
- **No código:** `useRive` de `@rive-app/react-webgl2`, numa ilha `"use client"`, com o `.riv` em `public/` e o WASM do
  próprio domínio [F/I].
- **Programa:** `brew install --cask rive` (https://formulae.brew.sh/cask/rive) [F].
- **O uso na esteira** [I]: a peça que reage ao ponteiro e ao toque com estado (o mascote, o objeto do ofício que
  responde, o botão de assinatura). É a ferramenta certa para a interação desenhada; não para o ícone simples.

**Jitter (jitter.video)**
- **O que oferece:** o editor web de motion design, que exporta vídeo, GIF e Lottie [F].
- **A licença:** os termos não abriram em texto legível; o uso comercial e a propriedade não foram verificados.
- **A conta:** o Free exporta vídeo, GIF e Lottie até 720p a 30 quadros, com marca d'água; o Pro tira a marca e vai a
  1080p a 60 quadros (https://jitter.video/pricing/; https://help.jitter.video/) [F]. Os preços não apareceram (não
  verificado).
- **O runtime:** não tem; o Lottie exportado toca com os runtimes do LottieFiles, e o vídeo, no `<video>` [I].
- **Programa:** só web [F].
- **O uso na esteira** [I]: o protótipo de movimento para a aprovação do condutor, em vídeo, onde a marca d'água não
  pesa. Para entrega, só com o Pro (conta do condutor).

**Spline (spline.design)**
- **O que oferece:** o editor 3D no navegador e no Mac, com interações, que publica cenas e exporta código [F].
- **A licença dos arquivos:** a obra é de quem a fez (termos, 5.2); a comunidade sai pela "Standard Commercial License",
  que "allows users to remix and modify designs for both personal and commercial use"
  (https://spline.design/terms, em vigor desde 29.10.2026) [F].
- **A licença do runtime:** o `@splinetool/runtime` 2.0.151 não declara licença no npm nem traz arquivo de licença; os
  termos dizem "No rights or title to any of the Software used in connection with any Service is provided" [F]. O
  `@splinetool/react-spline` 4.2.0 não declara no npm; o repositório indica MIT [F].
- **A conta:** o Free publica "with a Spline logo" e exporta "with watermark"; o Hobby (US$ 15, ou 12 no anual) tira a
  marca; o Pro (US$ 30, ou 25) tem a exportação de código; o Enterprise, o "Self-Hosted Export"
  (https://spline.design/pricing) [F].
- **O peso:** o `runtime.js` tem 131 kB; os pacotes completos vão de 1,75 a 3,42 MB, e o `physics.wasm`, 1,57 MB, sem
  compressão [F]. É o runtime mais pesado do repertório [I].
- **Programa:** `brew install --cask spline` (https://formulae.brew.sh/cask/spline) [F].
- **O uso na esteira** [I]: o estudo de 3D e os quadros e vídeos da direção de arte, para aprovação. O runtime fica fora
  da produção enquanto não tiver licença escrita (o software não concede direito, pelos termos) e enquanto a cena
  depender do servidor deles (pedido externo). A cena aprovada se refaz em glTF e se toca com o three.js. Se a
  exportação em glTF existe no plano gratuito não foi verificado.

**Principle (principleformac.com)**
- **O que oferece:** o protótipo de interação para Mac; exporta vídeo e GIF [F].
- **A conta:** compra única de US$ 129; continua à venda, na versão 6 [F]. A data da última atualização não foi
  verificada.
- **Programa:** `brew install --cask principle` (https://formulae.brew.sh/cask/principle) [F]; é pago.
- **O uso na esteira** [I]: dispensável. O Figma, o Jitter e o protótipo em código cobrem o mesmo papel sem compra.

**Animista (animista.net)**
- **O que oferece:** o gerador de `@keyframes` em CSS [F].
- **A licença:** "CSS code below is free for personal and commercial usage and is licensed under FreeBSD License"
  (https://animista.net/faq) [F]. A FreeBSD pede manter o aviso de copyright no código [F].
- **A conta, o runtime e o peso:** nenhuma conta; CSS puro, de algumas centenas de bytes [F/I].
- **No código:** em `app/globals.css`, com o aviso de origem, exposto como `--animate-*` no `@theme` do Tailwind 4 [I].
- **O uso na esteira** [I]: o ponto de partida de uma entrada ou de um estado, sempre traduzido para os tokens de duração e
  curva da marca e fora de série.

**Loading.io**
- **O que oferece:** carregadores e ícones animados em SVG, CSS e GIF [F].
- **A licença:** por item: Free (domínio público), BY (crédito com vínculo), Pro (pago, sem crédito); os carregadores de
  https://loading.io/css/ são CC0 [F, pelo trecho que a busca exibiu; o acesso direto à página de licença deu 403].
- **O uso na esteira** [I]: raro. A espera do kit já existe (`gestos/`); o item CC0 serve de base, com a etiqueta
  conferida um a um.

**Keyshape (keyshapeapp.com)**
- **O que oferece:** a animação vetorial 2D para Mac; exporta SVG com CSS, SVG com o KeyshapeJS, GIF, WebP, MP4 e, por
  plugin, Lottie [F].
- **A conta:** US$ 29,99 na Mac App Store, macOS 12 ou mais (https://apps.apple.com/us/app/keyshape/id1223341056) [F].
  Não há cask no Homebrew [F].
- **O runtime:** `keyshapejs` 1.3.0, MIT [F]; o SVG com CSS não precisa de script [I].
- **O uso na esteira** [I]: o logotipo e a ilustração em SVG animados, sem runtime. É compra: pede o condutor.

**Motion, o antigo Framer Motion (motion.dev)**
- **O que oferece:** a biblioteca de animação para React, com gestos, leiaute e rolagem [F].
- **A licença:** "Motion is MIT licensed" (https://github.com/motiondivision/motion) [F]; `motion` 14.10.1, MIT [F]. O
  Motion+ é pago (US$ 399 por desenvolvedor, uma vez), e o código dele, uma vez no site, "it's yours forever"
  (https://motion.dev/plus) [F].
- **O peso:** o componente `motion`, 43 kb; o `m` com o `LazyMotion`, "just over 5kb"; o `useAnimate` mini, 3,3 kb
  (https://motion.dev/docs/react-reduce-bundle-size) [F].
- **No código:** `"use client"` e `import { motion } from "motion/react"` [F]. Já é da pilha da ata (V) e do kit
  (`13-tecnologia-e-estrutura.md`, seção 1) [F].
- **O uso na esteira** [I]: a microinteração, o leiaute que se reorganiza, o gesto, a entrada que responde à rolagem em
  React. É a primeira escolha para o movimento de interface.

**SVGator (svgator.com)**
- **O que oferece:** o animador de SVG na web [F].
- **A conta:** o Free exporta só SVG estático; o animado, o Lottie e o vídeo pedem plano pago (o Starter, US$ 20/mês no
  anual) (https://www.svgator.com/help/payments-and-invoices/whats-not-included-in-the-free-version) [F]. A licença de
  uso comercial não foi verificada.
- **O uso na esteira** [I]: dispensável; o Keyshape, o Rive e o SVG escrito à mão fazem o mesmo.

### 5.2 · As ferramentas de 3D

**O runtime dos modelos no site** (vale para o Blender, o Sketchfab, o Poly Pizza e o Fab): `three` 0.187.0,
`@react-three/fiber` 9.8.2 e `@react-three/drei` 10.7.9, MIT; `@google/model-viewer` 4.4.0, Apache-2.0 [F].

**Blender**
- **O programa e a obra:** "Blender is released under the GNU General Public License"; "What you create with Blender is
  your sole property" (https://www.blender.org/about/license/) [F]. A GPL do programa não alcança a obra [F].
- **A conta:** nenhuma; gratuito [F].
- **Programa:** `brew install --cask blender` (5.2.3; https://formulae.brew.sh/cask/blender) [F].
- **O uso na esteira** [I]: modelar a peça, fazer a cena da direção de arte, gerar os quadros e o vídeo do PDF, exportar o
  `.glb` e otimizá-lo. É a ferramenta principal do 3D da esteira, porque não pede conta nem licença de uso.

**Sketchfab, e o que hoje seria "Sketchfab Assets"**
- **O dono:** a KitBash comprou o Sketchfab em 12.08.2026 (https://en.wikipedia.org/wiki/Sketchfab;
  https://digitalproduction.com/2026/08/12/kitbash-buys-artstation-and-sketchfab/) [F]. A loja fechou em 22.10.2024, e
  as vendas foram para o Fab [F]. "Sketchfab Assets" não é produto separado hoje [I]: são os downloads gratuitos em
  Creative Commons e a antiga loja, que virou o Fab.
- **A licença:** "Most models allow commercial use" (https://sketchfab.com/developers/download-api) [F]; "giving credit is
  a necessity (unless the model is licensed as CC0)", e vale a licença do momento do download
  (https://help.sketchfab.com/en/articles/16152215-crediting-users-for-3d-model-downloads) [F]. As variantes NC e ND e a
  "Editorial" não servem ao site vendido [F/I].
- **A conta:** o download provavelmente pede entrada (não verificado).
- **O uso na esteira** [I]: o modelo CC0 ou CC BY, com o autor e a licença na página de créditos. Pede conta do condutor
  se o download exigir entrada.

**Fab (Epic Games)**
- **A licença:** CC BY (gratuita) e "Standard" (gratuita ou paga), com dois níveis: Personal, até US$ 100.000 de receita
  bruta nos últimos 12 meses, e Professional, acima disso
  (https://dev.epicgames.com/documentation/fab/licenses-and-pricing-in-fab) [F]. A "Standard" permite "Use the assets
  commercially or privately" sem crédito e proíbe "Resell or redistribute the asset for free on a standalone basis"
  (https://www.fab.com/eula) [F].
- **O uso na esteira** [I]: a licença é de quem compra. Para o site que fica com o cliente, compra-se na conta do cliente
  ou confirma-se a transferência na EULA inteira; e, pelo risco da extração, o ativo vai à imagem renderizada, não ao
  modelo servido.

**Vectary (vectary.com)**
- **A licença:** os dados são do usuário; os projetos públicos "cloneable" saem em CC0; o plano gratuito vale "solely for
  your internal purposes" (https://cdn.vectary.com/terms-of-use, de 12.06.2026) [F].
- **A conta:** o Free tem cinco projetos e um assento (https://www.vectary.com/pricing/) [F]; o visualizador sem a marca é
  um acréscimo pago [F/I].
- **O uso na esteira** [I]: fora. O plano gratuito é só de uso interno, e o visualizador hospedado é pedido externo. O
  Blender com o three.js faz o mesmo.

**Poly Pizza (poly.pizza)**
- **O que oferece:** mais de 10.700 modelos low-poly gratuitos, herdeiros do Google Poly (https://poly.pizza/) [F].
- **A licença:** a de Creative Commons que vale no download (https://poly.pizza/docs/tos) [F]; CC0 ou CC BY por modelo
  [F, por fonte de terceiros]. A etiqueta de cada modelo não pôde ser lida na página, que depende de script (não
  verificado).
- **O uso na esteira** [I]: o objeto estilizado; primeiro o CC0; o CC BY com o crédito "Modelo por <autor> (CC BY), via
  Poly Pizza".

**CGTrader (cgtrader.com)**
- **A licença:** a "Royalty Free" permite o uso comercial como "Incorporated Product", proíbe repassar o produto "in the
  form it is downloaded" e, em software, exige "take all commercially reasonable measures to prevent the end user from
  gaining access to the Product"; inclui "rendered still images or moving images"; a "Editorial" é só para fins
  editoriais (https://www.cgtrader.com/pages/terms-and-conditions) [F].
- **O uso na esteira** [I]: só o render (imagem ou vídeo). O modelo interativo no site ficaria extraível.

**Adobe Substance 3D**
- **Os programas:** Painter, Sampler, Stager, Designer e Modeler, na Collection de US$ 28,79/mês, com teste de 30 dias
  (https://www.adobe.com/products/substance3d/plans.html) [F].
- **Os ativos:** os termos adicionais de 22.03.2022 dão licença perpétua dentro de uma obra maior e proíbem o uso que
  permita a terceiro "use, download, extract, or access the Substance 3D Asset(s) on a stand-alone basis" (item 3.1(B))
  [F]. Se há versão mais nova dos termos não foi verificado.
- **Programa:** `brew install --cask adobe-creative-cloud`, e o Substance pela Creative Cloud
  (https://formulae.brew.sh/cask/adobe-creative-cloud) [F]. Pede conta e assinatura do condutor.
- **O uso na esteira** [I]: o material assado na textura de um modelo próprio, ou o render. Nunca o arquivo do material
  servido avulso.

### 5.3 · O resumo e o lugar de cada ferramenta

| Ferramenta | Licença dos arquivos | Licença do runtime | Conta | No site | Instalação no macOS | O uso na esteira |
|---|---|---|---|---|---|---|
| LottieFiles | Simple License: comercial, sem crédito; o serviço para cliente só no Team | MIT | Pública para baixar; o editor para cliente pede o Team | `@lottiefiles/dotlottie-react` 0.21.1 ou `lottie-web` 5.13.0, com o WASM junto | — | Ícone e ilustração leves |
| Rive | A obra é de quem faz; comunidade CC BY | MIT | O Free exporta com tela de abertura: Cadet, do condutor | `@rive-app/react-webgl2` ou `-canvas-lite` 4.38.1, com o WASM junto | `brew install --cask rive` | A peça interativa com estado |
| Jitter | Não verificada | — (Lottie ou vídeo) | O Free com marca d'água | Lottie ou `<video>` | — (web) | O protótipo de movimento para aprovação |
| Spline | Comunidade: "Standard Commercial License" | Sem licença declarada | O Free com marca d'água | Fora da produção | `brew install --cask spline` | O estudo e os quadros de 3D da direção |
| Principle | — | — | US$ 129 | Vídeo | `brew install --cask principle` | Dispensável |
| Animista | FreeBSD, com o aviso | — (CSS) | Nenhuma | CSS | — (web) | A base de uma entrada, traduzida |
| Loading.io | Por item (Free, BY, Pro); o CSS, CC0 | — | Os Pro, pagos | SVG ou CSS | — (web) | Raro |
| Keyshape | — | `keyshapejs` MIT | US$ 29,99 na App Store | SVG com CSS | Mac App Store | O SVG animado sem runtime |
| Motion | — | MIT | Nenhuma | `motion` 14.10.1 | — | O movimento de interface |
| SVGator | Não verificada | Embutido | O Free só estático | SVG | — (web) | Dispensável |
| Blender | A obra é de quem faz | — | Nenhuma | `.glb` no `three` | `brew install --cask blender` | O 3D da esteira: modelo, cena, quadro, vídeo |
| Sketchfab | CC por modelo; sem NC, ND, Editorial | — | Provavelmente entrar | `.glb` no `three` | — (web) | Modelo CC0 ou CC BY, com crédito |
| Fab | CC BY ou Standard | — | Conta Epic | Render | — (web) | Comprado na conta do cliente; em render |
| Vectary | CC0 nos públicos; o Free só interno | Hospedado | Free | Fora | — (web) | Fora |
| Poly Pizza | CC0 ou CC BY | — | Não verificada | `.glb` no `three` | — (web) | Objeto estilizado, com crédito |
| CGTrader | Royalty Free sem extração; Editorial fora | — | Visitante compra | Render | — (web) | Só render |
| Substance 3D | Ativo só dentro de obra maior, sem extração | — | Assinatura | Textura assada ou render | `brew install --cask adobe-creative-cloud` | Material e render |

**Os programas que entram na lista de instalação** [I] (a diretriz libera a instalação; os gratuitos não pedem conta):
`brew install --cask blender` (o 3D) e `npm` para o `@gltf-transform/cli` (a otimização dos modelos; seção 4.5). Os
outros (`rive`, `spline`, `principle`, `adobe-creative-cloud`, o Keyshape) pedem conta ou compra e ficam com o condutor.

---

## 6. A condução: do briefing à entrega, no nível dos premiados

### 6.1 · Como os estúdios premiados conduzem, pelo que eles mesmos publicam

**Uma ressalva primeiro** [F]: as páginas institucionais dos estúdios (Locomotive, Immersive Garden, Lusion, 14islands,
Basement, darkroom.engineering, Instrument, Fantasy, Hello Monday, Dogstudio, Build in Amsterdam, Exo Ape) listam serviços,
não fases. A Lusion, por exemplo, lista "Discovery, Research" e "Art Direction, UX/UI Design, Motion Design"
(https://lusion.co/about). O processo aparece nos estudos de caso publicados pelo Awwwards, que são a fonte desta seção.
Não se verificaram os da Resn, da Active Theory nem os da Codrops (a página recusou o acesso).

**A imersão e a estratégia vêm antes da forma** [F]:
- "Before collaborating on anything, we always start with getting to know each other" (Dogstudio,
  https://dogstudio.co/studio/).
- "We started by shaping the story, and everything else followed from there" (Exo Ape, caso Inversa, 18.02.2026,
  https://www.awwwards.com/inversa-case-study.html).
- "At this stage, we prefer using grey mockups and sketches to communicate our ideas" (abeto, caso Igloo Inc, 31.10.2024,
  https://www.awwwards.com/igloo-inc-case-study.html).

**A direção de arte diverge antes de convergir** [F]:
- "We explore numerous variations before settling on the definite concept for further development" (Exo Ape, caso
  Pixelflakes, 17.01.2024, https://www.awwwards.com/pixelflakes-behind-the-scenes-case-study.html).
- A Wonderland fez "moodboards and sketches and generated the first screens"
  (https://www.awwwards.com/case-study-behind-the-scenes-of-the-new-wonderland-website.html); no Igloo, os moodboards
  vieram antes de qualquer tela.
- Samantha Warren, que criou o "style tile": ele "is more refined than a traditional identity mood board and less
  detailed than a website mockup or comp", e "presenting multiple, fully visualized comps hurts the process more than it
  helps it". No caso dela, três painéis foram apresentados, e "This final tile translated directly to the final design of
  the site" (https://alistapart.com/article/style-tiles-and-how-they-work/).
- Nenhum estúdio premiado publica um número fixo de direções [F, pela ausência]. O padrão que as fontes sustentam [I]:
  muitas variações internas, de duas a três direções apresentadas em forma leve (o painel e um quadro da capa), e uma só
  levada às telas.

**O movimento se desenha antes do código** [F]:
- "During the UX design phase, we validate our concepts through rough motion studies [...] This approach helps us
  identify and address potential bottlenecks early on", com "Figma, Photoshop, After Effects" (Exo Ape, Pixelflakes).
- "For sections that are difficult to communicate with static mocks alone, we create simple 'previs' animations", e só
  depois "start working on both the code and 3D art simultaneously, directly in the browser" (abeto, Igloo).

**O design e o código trabalham juntos, e o desempenho é desafio declarado** [F]:
- "if the design team and the development team work together, they can do something far better than that!" (Lusion,
  https://www.awwwards.com/case-study-for-lusion-by-lusion-winner-of-site-of-the-month-may.html).
- "combining all those requirements can result in poor performance" (Dogstudio,
  https://www.awwwards.com/dogstudio-by-dogstudio-wins-site-of-the-month-april.html).
- A contenção também é escolha de direção: "we opted for a minimalistic stylesheet with only two typefaces and four
  styles" e "avoided excessive animations and gadgets to convey only the essentials" (Locomotive, 10.05.2023,
  https://www.awwwards.com/case-study-reinventing-locomotive-r.html).

**O polimento é etapa, e não sobra** [F]:
- "Every interaction, slider, and transition underwent meticulous attention to detail" (Exo Ape).
- "making adjustments as needed to ensure smooth navigation on low-end devices" (abeto).
- Fora dos estúdios, a Linear: "Many of these quality fixes take 30 minutes or less" e "We needed quality to be a habit"
  (https://linear.app/now/quality-wednesdays).
- Quanto tempo se reserva ao polimento, nenhuma fonte primária diz (não verificado).

**A avaliação antes do lançamento usa gente e aparelho** [F]:
- O teste com usuários: "The best results come from testing no more than 5 users and running as many small tests as you
  can afford" (Nielsen, https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/).
- A avaliação heurística: "Ideally, three to five people should independently evaluate the same interface"
  (https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/).
- O decisor: "Without a Decider, decisions won't stick" (o guia do Design Sprint,
  https://www.character.vc/guide/design-sprint; o método, https://www.gv.com/sprint/).
- A Exo Ape testa em navegadores e aparelhos pelo BrowserStack.

**A direção de arte, pela referência do ofício** [F]: Andy Clarke, *Art Direction for the Web* (Smashing, 2019): "art
direction can help people tell stories by using design" (https://smashingmagazine.com/2019/03/art-direction-release);
"You should let columns inform your design, not dictate it"; "symmetry brings a calmness [...] Asymmetry brings energy to
compositions" (trecho, págs. 139 a 141).

### 6.2 · A régua: o júri do Awwwards

**Os pesos e a votação** (https://www.awwwards.com/about-evaluation/, conferido por mim em 08.11.2026) [F]:
- "Design: 40% points", "Usability: 30% points", "Creativity: 20% points", "Content: 10% points".
- O site vai a "a minimum of 18 jury members", e "the 3 jury scores furthest from the average are automatically
  eliminated".
- "HMs are awarded to sites that are scored 6.5 or more from the jury."
- O Site do Dia vai aos que "scored the highest by the jury"; não há nota fixa.
- O Developer Award: "if the site is scored higher than a 7".

**O que o júri pergunta em cada critério** (a ficha de votação, https://www.awwwards.com/sites/the-content-architecture)
[F]:
- **Design:** "Does it effectively engage the user through strategic use of color, typography, and imagery?"
- **Usabilidade:** "Can users perform tasks safely, effectively, and efficiently while enjoying the experience?"
- **Criatividade:** "Does it solve problems and communicate ideas in an innovative way?"
- **Conteúdo:** "Is the content useful, of a high quality, and allows the website to fully serve its purpose?"
- **A escala:** 5 "It's ok", 6 "Good", 7 "Very Good", 8 "Great", 9 "Excellent", 10 "Perfect".

**As notas reais de Site do Dia conferidas** [F]: Crav Burgers (13.06.2026), 7,25, com o Developer Award de 7,15; Sui
(23.06.2026), 7,38 e 7,18; Obys (04.05.2026), 7,46 e 7,98; Lusion v3 (02.10.2023), 8,25 e 8,41. O Developer Award tem seis
categorias: semântica e SEO, animações e transições, acessibilidade, desempenho, responsividade, e marcação e metadados.
Nos quatro casos, a acessibilidade teve a menor nota ou empatou com a menor (de 6,40 a 7,40) [F]. O kit já sabia disso:
"entre 24 sites do dia do Awwwards amostrados, a acessibilidade foi a nota técnica mais baixa em 18"
(`esteira/00-principios.md`, seção 6) [F].

**A leitura** [I]: o Site do Dia acontece, na amostra, entre 7,25 e 8,25 de média; a menção honrosa, a partir de 6,5. O
site da Andreia ficou "na faixa de 6,5 a 7" pelo crítico interno (diagnóstico, fator 8), ou seja, no limiar da menção. A
meta da esteira passa a ser **7,5 ou mais na média ponderada do crítico, nenhum critério abaixo de 7**, e 7 ou mais em
cada categoria do Developer Award, com a acessibilidade como vantagem (o kit a cumpre por construção).

### 6.3 · Os fatores de qualidade, e o que falta no kit para cada um

| Fator | O que a fonte diz | O que o kit tem | O que falta |
|---|---|---|---|
| **A direção de arte (design, 40%)** | A pergunta do júri: "strategic use of color, typography, and imagery" [F]; a direção diverge e converge (6.1) [F] | O `identidade.md`, o mundo da marca, as sete camadas, o anti-IA (`19`, `04`) [F] | A direção visual desenhada e apresentada (o PDF, as imagens, duas ou três direções), antes do código; as referências como fonte; a lista de acabamentos esperados [I] |
| **A narrativa e o conteúdo (conteúdo, 10%)** | "We started by shaping the story" [F]; a proposta de valor "within 10 seconds" (https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/) [F] | O roteiro de cenas; o conteúdo depois da identidade (etapa 5) [F] | A estratégia e a narrativa antes da direção, com o texto real nas telas desenhadas [I] |
| **A criatividade (20%)** | "solve problems and communicate ideas in an innovative way" [F] | A "uma só ideia ousada" (`00-principios.md`, seção 7) [F], cercada de vetos | A técnica livre (seções 3 e 4 deste estudo) e o conceito escrito como problema resolvido [I] |
| **A usabilidade (30%)** | As dez heurísticas (https://www.nngroup.com/articles/ten-usability-heuristics/); o efeito estética-usabilidade: "A pretty design can make users forgiving of minor usability problems, but not of large ones" (https://www.nngroup.com/articles/aesthetic-usability-effect/) [F] | A régua, o teclado, o leitor de tela, o alvo de 44 px [F] | A avaliação heurística por três avaliadores independentes e o teste com cinco pessoas do público (o agente faz o primeiro; o segundo pede o condutor) [I] |
| **O movimento** | "Microinteractions convey system status, support error prevention, and communicate brand"; a duração da interface de 100 a 500 ms (https://www.nngroup.com/articles/animation-duration/) [F]; o scrolljacking desorienta "the majority" e cabe "to reveal information gradually or tell a story", com trechos de rolagem normal e cautela no celular (https://www.nngroup.com/articles/scrolljacking-101/) [F] | Os tokens, as curvas, o vocabulário de interação, as passivas (`09`) [F]; os vetos da seção 3 | A técnica livre com o roteiro de movimento e o protótipo em vídeo (seção 4) [I] |
| **A imagem** | "users ignore stock photos of generic people" (https://www.nngroup.com/articles/photos-as-web-content/) [F]; o júri de desenvolvimento pede imagem para tela Retina (diagnóstico) [F] | A foto real; o preparo em WebP [F] | O portão de imagem (o estudo paralelo da imagem) e a captura a densidade 2 (M-20) |
| **O desempenho** | "LCP should occur within 2.5 seconds", "INP of 200 milliseconds or less", "CLS of 0.1. or less", no percentil 75 (https://web.dev/articles/vitals) [F]; 0,1 s a menos levou a "a 21.6% improvement in the number of users that progressed to the Form Submission Page" (https://web.dev/case-studies/milliseconds-make-millions) [F] | A barreira, os 60 quadros, o CLS de 0,05 [F]; LCP e INP sem meta | A meta que avisa (M-23) e o protótipo de risco do 3D e da cena presa [I] |
| **A acessibilidade** | A nota mais baixa do Developer Award na amostra [F] | O WCAG 2.2 AA e acima dele (`16`) [F] | Nada de essencial; a versão reduzida de cada técnica nova (seção 4.4) |
| **A busca local** | "Local results are mainly based on relevance, distance, and popularity" (https://support.google.com/business/answer/7091) [F] | `21-busca-e-ias.md` inteiro [F] | Nada de essencial |
| **A conversão do negócio local** | O que a organização faz, rápido, e "clearly communicate available actions" (https://www.nngroup.com/articles/homepage-design-principles/); a confiança: "design quality, up-front disclosure, comprehensive and current content, and connection to the rest of the web" (https://www.nngroup.com/articles/trustworthy-design/) [F] | A ação de WhatsApp até 60% da primeira tela; o preço declarado; o registro do conselho [F] | A conversão como critério do crítico (a tarefa em 10 segundos), sem prova social que o conselho vede: na nutrição, a CFN 856/2026, art. 69, § 2º, veda "a apresentação dos resultados de si ou de terceiros" mesmo com autorização (https://www.legisweb.com.br/legislacao/?id=494878) [F] |
| **A dupla audiência** | A diretriz: o site atrai o cliente e "quem tem a dor de não ter um site especializado" [F, pela diretriz] | O estudo de caso da Condição de Fundação (`01-processo.md`, etapa 12) [F] | O site como peça de vitrine do Atlas: o nível de portfólio, o crédito discreto "Site: Atlas Digital" no rodapé (com o aceite do cliente e conferido contra a norma do conselho) e o caso publicado [I] |

### 6.4 · O roteiro atual e o roteiro novo, lado a lado

| O roteiro atual (`01-roteiro-da-sessao.md`) | O problema | O roteiro novo |
|---|---|---|
| Etapa 2: abertura do repositório | O código nasce antes da direção | Fica, mas o site de fábrica não é mostrado a ninguém: é bancada |
| Etapa 3: normas | Certa e no lugar certo | Fica antes da direção (a norma limita o conteúdo da imagem e do texto) |
| — | Não há imersão: o material e as referências chegam tarde (as fotos na rodada 16) | **Etapa N1 · A imersão** |
| — | Não há estratégia nem narrativa antes da forma | **Etapa N2 · A estratégia e a narrativa** |
| Etapa 4: direção de arte em `identidade.md`, com o esboço em ASCII, aprovada por capturas da base com os tokens, em duas a três horas | A direção não é visual nem desenhada; aprova-se a base repintada | **Etapa N3 · A direção de arte** (duas ou três direções em PDF e imagens) e **N4 · O design das telas da mesa** |
| — | O movimento só aparece no código | **Etapa N5 · O protótipo de movimento e o protótipo de risco** |
| Etapa 5: conteúdo | Vem depois da identidade | Entra na N2 (o rascunho) e na N4 (o texto real nas telas) |
| Etapa 6, passe 1: a mesa, com as fotos no item 4 e as rodadas que corrigem | Constrói sem design aprovado; as rodadas tiram | **Etapa N6 · A construção da mesa**, pelo design aprovado, cena a cena, com a comparação lado a lado |
| Etapa 6, passe 2: o celular, a partir de uma tabela | O celular nasce no código | **Etapa N7 · O design e a construção do celular** |
| As rodadas de lapidação dentro dos passes | Não há tempo reservado para enriquecer | **Etapa N8 · O polimento**, com a lista de acabamentos esperados |
| Etapa 7: a régua, o anti-IA e a lista de 22 itens | Não mede o que o júri premia | **Etapa N9 · A avaliação**, com a nota do júri, a heurística e o teste com pessoas, mais a régua de sempre |
| Etapas 8 a 13: o rascunho, as rodadas, a conformidade, a publicação, a entrega e a manutenção | O rascunho de 24 horas força a direção em horas | Ficam, com o rascunho redefinido pelos sócios (seção 7.4) |

### 6.5 · O roteiro novo, etapa por etapa

**O papel de cada um** [I, sobre as fontes da seção 6.1]: o condutor (Matheus Castro Oliveira de Luna Garcia, ou outro
sócio de desenvolvimento) é o decisor da direção e o portão de qualidade; o cliente aprova o conteúdo, os fatos e o
plano; o Claude Code propõe, desenha, constrói e mede; o crítico de fora avalia sem o histórico. Cada parada abaixo é uma
mensagem do Claude Code ao condutor, com os arquivos, e só a resposta dele abre a etapa seguinte.

**Etapa N1 · A imersão** (no lugar do começo da etapa 4; dura de 2 a 6 horas de trabalho do agente, a medir)
- **Entra:** o briefing; o material do cliente, pelos originais por link (o portão de imagem do estudo paralelo); o
  logotipo e a direção de marca que ele já usa; os três concorrentes locais; a norma do conselho (etapa 3).
- **Faz:**
  1. o inventário do material, com o alerta ao condutor do que não serve (a resolução, a luz, o que falta fotografar);
  2. de três a cinco referências premiadas do nicho e de fora dele, com as notas do júri, lidas pelo que fazem;
  3. o objetivo da marca e o ponto de vista dela, em duas linhas;
  4. as duas audiências: quem compra do cliente e quem, vendo o site, quer um igual para o próprio negócio.
- **Sai:** `registros/imersao.md`, com o inventário, as referências (capturas e vínculos) e o objetivo.
- **Parada do condutor:** o material basta? Se não, a sessão de fotos se pede agora, antes de qualquer direção.

**Etapa N2 · A estratégia e a narrativa**
- **Entra:** a imersão aprovada.
- **Faz:** a proposta de valor que se entende em 10 segundos; o mapa das páginas do plano; a história da página
  inicial, cena a cena, como roteiro (o que o visitante entende e sente em cada uma); o rascunho dos textos-chave, com a
  origem no briefing; a conversão (a ação principal e onde ela aparece).
- **Sai:** a seção "A estratégia" do `identidade.md` e o `conteudo/ROTEIRO.md` em rascunho.
- **Parada do condutor:** a história e a estrutura. O texto que depende do cliente vai a ele pelo sócio de vendas.

**Etapa N3 · A direção de arte** (a etapa de maior esforço)
- **Entra:** a imersão e a estratégia aprovadas.
- **Faz:**
  1. muitas variações internas (o quadro de humor, a colagem de elementos);
  2. **duas ou três direções**, cada uma com o conceito numa frase, o painel (a tipografia com a escala, a paleta em
     OKLCH com a proporção, a forma, a textura, o botão, o tratamento da foto), o quadro da capa na mesa, a 1440 px e a
     densidade 2, com a foto real, e a direção do movimento e do 3D (dois ou três quadros, ou um vídeo curto);
  3. o PDF da apresentação, com as imagens em PNG, em `material/direcao/` (fora do git, porque leva as fotos do cliente).
- **Como se faz** [I]: as telas em HTML e CSS estáticos, fotografadas pelo Playwright a densidade 2 e montadas em PDF
  (`page.pdf`); ou no Figma, pelo MCP; o 3D em quadros do Blender; o movimento em vídeo do protótipo.
- **Sai:** a direção escolhida, com os ajustes, no `identidade.md`.
- **Parada do condutor:** a escolha da direção, pelo PDF e pelas imagens. Toda cor nova, troca de tom ou filtro sobre a
  foto que apareça depois volta a ele (o diagnóstico, fator 10).

**Etapa N4 · O design das telas da mesa**
- **Entra:** a direção aprovada.
- **Faz:** a página inicial inteira e uma interna, a 1440 px, com o texto real, a grade, a escala, os estados (o hover, o
  foco, o erro, a espera) e o roteiro de movimento de cada cena; depois, as outras páginas do plano.
- **Sai:** o PDF e as imagens das telas; o arquivo do Figma do cliente, quando houver.
- **Parada do condutor:** as telas da mesa, antes de qualquer componente.

**Etapa N5 · O protótipo de movimento e o protótipo de risco**
- **Faz:** o vídeo dos momentos principais (a capa, a cena ligada à rolagem, a transição); e, se a direção tem 3D, cena
  presa ou inércia, a peça construída isolada e medida (os quadros, o LCP, o teclado, a versão reduzida) antes do resto.
- **Sai:** o vídeo e o relatório da medida.
- **Parada do condutor:** o movimento visto em vídeo; e, se a medida reprovou, a escolha entre a versão mais leve e a
  troca da técnica.

**Etapa N6 · A construção da mesa** (a etapa 6, passe 1, de hoje)
- **Faz:** cena a cena, pelo design aprovado; a funcionalidade, os módulos; a régua da mesa. A cada cena, a captura ao lado
  da tela aprovada.
- **Parada do condutor:** a mesa construída, lado a lado com o design.

**Etapa N7 · O design e a construção do celular**
- **Faz:** primeiro as telas do celular desenhadas (a 390 px, cada cena recomposta, não encolhida) e a tabela "O premium no
  celular"; depois, a construção.
- **Paradas do condutor:** as telas do celular, antes do código; depois, o celular construído, no aparelho real.

**Etapa N8 · O polimento** (com tempo reservado; a proposta é de 20 a 25% do tempo da construção, um número sem fonte, a
medir) [I]
- **Faz:** as rodadas contra o design aprovado e as referências, com o crítico que diz o que manter, acrescentar e tirar
  (M-20); a lista de acabamentos esperados (os estados, a seleção, o cursor, o foco desenhado, a 404, o cartão de
  compartilhamento, a transição de página, o detalhe tipográfico, o rodapé que fecha a história); as capturas a
  densidade 2 e os vídeos.
- **Parada do condutor:** a revisão numa tela Retina e no celular real.

**Etapa N9 · A avaliação** (a etapa 7 de hoje, ampliada)
- **Faz:** a régua, a régua dos quadros, as passivas, a pausa, o anti-IA, a lista de 22 itens e as normas, como hoje; mais
  a nota do júri dada por um crítico de fora (os quatro critérios e as seis categorias do Developer Award); a avaliação
  heurística por três agentes independentes; e, quando o condutor quiser, o teste com cinco pessoas do público.
- **A meta:** 7,5 ou mais na média ponderada, nenhum critério abaixo de 7 [I].
- **Parada do condutor:** a nota e o relatório de QA.

**Depois:** as etapas 8 a 13 de hoje (o rascunho, as rodadas com o cliente, a conformidade, a publicação, a entrega e a
manutenção), com o rascunho de 24 horas pela opção que os sócios escolherem (seção 7.4).

**O que sai do roteiro** [I]: a aprovação por capturas da base com os tokens; o esboço em ASCII como leiaute; o Figma
depois do código; as fotos depois das páginas; o celular sem design; a rodada que só corrige; a hora única da direção de
arte.


---

## 7. O que vai aos sócios e o que o condutor decide

O kit muda pela decisão do condutor; a ata, o preço e o slogan mudam com os sócios (`esteira/00-principios.md`, princípio
13; ata v3.0, VI) [F]. Esta seção separa as duas coisas.

### 7.1 · A ata v3.0, V: a rolagem com inércia

**A proposta para a próxima reunião** [I]: a linha passa a "**Rolagem com inércia** | ~~Descartada em definitivo.~~
*Revisto em <data>:* opção da direção de arte, nas condições de `producao/esteira/09-movimento.md`, seção 15.3 | DECIDIDO
· A RATIFICAR", com um item novo em VI: "Ratificar a esteira criativa de 08.11.2026 (o movimento, o 3D, a lista aprovada
e o roteiro novo)". Até a reunião, o kit registra a divergência, como fez com a tipografia (M-01).

### 7.2 · A ata v3.0, IV.2.1: a linha "Movimento" de cada plano

**Hoje:** "Revelação e transições" | "Galeria, vidro e navegação viva" | "Camada completa" [F]. **A proposta** [I]: "Até duas
cenas com movimento sob medida" | "Até quatro cenas, a galeria e o estado ao vivo" | "Sem limite de cenas, e a
peça-assinatura sob medida". Os números são um ponto de partida comercial, sem medida: os sócios os fixam.

### 7.3 · A ata v3.0, V.1: as Diretrizes de Design Premium nos sites de cliente

**Hoje** [F]: "Sites de cliente e de demonstração: as regras 2 e 4, integralmente; fonte, paleta, degradês, texturas e
sombras seguem a identidade de cada marca". **A proposta** [I]: um esclarecimento, sem mudar a regra: a regra 2 ("Evite
paddings exagerados") se lê como espaço em tokens, inclusive os fluidos, e não como limite ao respiro que a direção de
arte desenha. O kit era mais estrito que a ata na regra 3; a M-17 o alinha.

### 7.4 · O rascunho de 24 horas (ata v3.0, IV.4)

**O conflito** [I]: a ata fixa "primeiro rascunho navegável em até 24 horas após o briefing completo" como "Definição
vinculante em toda comunicação" [F], e o relógio do kit dá à direção de arte de duas a três horas [F]. A diretriz pede a
direção como a etapa de maior esforço, aprovada em PDF antes do código. As duas coisas não cabem juntas.

**As opções:**
- **A (a recomendada)** [I]: em 24 horas, o cliente recebe a primeira proposta visual do site, as direções de arte em PDF
  e imagens (a capa e as cenas principais, na mesa), já aprovadas pelo condutor; o site navegável sai no prazo da
  publicação, de 7 a 15 dias úteis, depois da direção aprovada. Pede trocar, na ata, "rascunho navegável" por "primeira
  proposta visual" e rever a frase do slogan.
- **B:** o rascunho navegável continua em 24 horas, só da página inicial na mesa, na direção aprovada, e as outras
  páginas e o celular vêm depois. O risco é a direção voltar a ser feita às pressas, que é a causa do site liso.

### 7.5 · O preço e as horas

As horas de sócio crescem com a direção de arte (M-18) [I]. No Essencial, a estimativa passa de quatro a seis horas para
algo como dez a dezesseis. Os sócios decidem se o preço muda ou se os primeiros sites se tratam como investimento de
vitrine (o site atrai também "quem tem a dor de não ter um site especializado"). Nenhum número desta seção foi medido.

### 7.6 · As contas e as compras das ferramentas

Nada da lista aprovada pede conta nem compra: o three.js, o GSAP, o Lenis, o Motion, o Blender e o `gltf-transform` são
gratuitos para o site de cliente [F, seções 4.5 e 5]. Pedem conta ou compra, se o condutor as quiser [F, seção 5]: o Rive
Cadet (US$ 9 por usuário/mês, para exportar sem a tela de abertura); o LottieFiles Team (US$ 24,99 por usuário/mês, para
usar o editor em trabalho de cliente); o Spline Hobby (US$ 12 a 15 por mês, só para estudo); o Keyshape (US$ 29,99, uma
vez); o Substance 3D (US$ 28,79 por mês). A recomendação [I]: começar sem nenhuma, e o Rive Cadet primeiro, se a direção
pedir peças interativas.

### 7.7 · A leitura de "só o que é público"

A leitura deste estudo (seção 5) é que o agente usa o público (a biblioteca aberta, o arquivo baixável sem entrar, o
programa gratuito, o pacote do npm), e que criar conta, entrar ou assinar fica com o condutor [I]. Se o condutor quis dizer
outra coisa (por exemplo, que o agente pode usar o plano gratuito de uma ferramenta com conta já aberta por ele), a seção
1.1 de `claude/ferramental.md` (M-14) muda junto.

---

## Fontes

**O kit e a sociedade** (lidos em 08.11.2026): os arquivos de `producao/` citados por linha na seção 3; no repositório do
Atlas, `juridico/atlas--ata-de-decisoes--2026-09-30.md` (a ata v3.0), `juridico/atlas--ata-de-decisoes--2026-08-28.md` (a
v2.0), `juridico/atlas--ata-de-decisoes--2026-08-05.html` (a v1.0), `documentacao/atlas--decisoes.md`,
`documentacao/atlas--redesenho-web--2026-09-30.md`, `documentacao/atlas--esteira-norma-producao.md` (a esteira v2.1) e
`historico/contextos/atlas--contexto-01-produto--2026-08-28.md`; o diagnóstico
`producao/estudos/2026-11-08-por-que-o-site-saiu-simples.md`.

**O registro do npm** (`npm view <pacote> version license time peerDependencies`, em 08.11.2026): `gsap`, `@gsap/react`,
`lenis`, `@studio-freight/lenis`, `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`,
`postprocessing`, `motion`, `framer-motion`, `@rive-app/react-canvas`, `@rive-app/react-webgl2`,
`@rive-app/react-canvas-lite`, `@rive-app/canvas`, `@lottiefiles/dotlottie-react`, `@lottiefiles/dotlottie-web`,
`lottie-web`, `@splinetool/react-spline`, `@splinetool/runtime`, `ogl`, `split-type`, `@gltf-transform/cli`, `gltfjsx`,
`maath`, `r3f-perf`, `keyshapejs`, `@google/model-viewer`. Os pesos: https://bundlephobia.com; os arquivos:
https://app.unpkg.com e https://cdn.jsdelivr.net.

**O movimento, o 3D, a acessibilidade e o desempenho:**
- Awwwards: https://www.awwwards.com/about-evaluation/; https://www.awwwards.com/websites/sites_of_the_day/;
  https://www.awwwards.com/sites/the-content-architecture; as páginas de tecnologia `/websites/gsap/`, `/three-js/`,
  `/webgl/`, `/motion/`, `/lottie/`.
- GSAP: https://gsap.com/community/standard-license/; https://gsap.com/docs/v3/GSAP/gsap.matchMedia();
  https://gsap.com/docs/v3/Plugins/SplitText/.
- Lenis: https://cdn.jsdelivr.net/npm/lenis@1.3.27/README.md; https://github.com/darkroomengineering/lenis/issues/534,
  /107, /552, /518.
- Motion: https://motion.dev/docs/react-accessibility; https://motion.dev/docs/react-reduce-bundle-size;
  https://motion.dev/docs/react-installation; https://motion.dev/plus; https://github.com/motiondivision/motion.
- React Three Fiber: https://r3f.docs.pmnd.rs/advanced/scaling-performance; https://r3f.docs.pmnd.rs/api/canvas.
- Next.js: https://nextjs.org/docs/app/guides/lazy-loading; o guia de View Transitions do Next 16.4.5
  (`dist/docs/01-app/02-guides/view-transitions.md`).
- web.dev: https://web.dev/articles/vitals; https://web.dev/articles/lcp; https://web.dev/articles/inp;
  https://web.dev/articles/optimize-long-tasks;
  https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count;
  https://web.dev/articles/defining-core-web-vitals-thresholds; https://web.dev/case-studies/milliseconds-make-millions.
- W3C: https://www.w3.org/TR/WCAG22/; https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html;
  https://www.w3.org/WAI/WCAG22/Techniques/css/C39.
- MDN: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/canvas; as notas do Firefox 159.
- A lei e a norma: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm; a NBR 17225:2025 (o PDF
  hospedado pela Câmara, citado na seção 4.2); https://www.mpf.mp.br/o-mpf/unidades/pr-sp/noticias/mpf-exige-que-a-uniao-defina-regras-para-garantir-acessibilidade-em-sites-publicos-e-privados.
- HTTP Archive: https://almanac.httparchive.org/en/2024/javascript; https://almanac.httparchive.org/en/2025/accessibility.
- Manuais de movimento: https://developer.apple.com/design/human-interface-guidelines/motion;
  https://carbondesignsystem.com/elements/motion/overview/; https://design.google/library/making-motion-meaningful;
  https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/.

**O repertório** (seção 5): https://dotlottie.io/; https://lottiefiles.com/page/license;
https://help.lottiefiles.com/commercial-use-guide; https://lottiefiles.com/pricing;
https://docs.lottiefiles.com/en/integrations/figma/03_workspace/plans-and-limits; https://rive.app/pricing;
https://rive.app/docs/legal/terms-of-service; https://rive.app/docs/community/marketplace-overview;
https://rive.app/blog/rive-s-new-9-mo-plan; https://rive.app/docs/runtimes/web/canvas-vs-webgl;
https://rive.app/docs/runtimes/react/react; https://jitter.video/pricing/; https://help.jitter.video/;
https://spline.design/pricing; https://spline.design/terms; https://github.com/splinetool/react-spline;
https://principleformac.com/; https://animista.net/faq; https://loading.io/license/; https://www.keyshapeapp.com/;
https://apps.apple.com/us/app/keyshape/id1223341056; https://www.svgator.com/pricing;
https://www.svgator.com/help/payments-and-invoices/whats-not-included-in-the-free-version;
https://www.blender.org/about/license/; https://en.wikipedia.org/wiki/Sketchfab;
https://digitalproduction.com/2026/08/12/kitbash-buys-artstation-and-sketchfab/;
https://sketchfab.com/developers/download-api;
https://help.sketchfab.com/en/articles/16152215-crediting-users-for-3d-model-downloads; https://sketchfab.com/licenses;
https://dev.epicgames.com/documentation/fab/licenses-and-pricing-in-fab; https://www.fab.com/eula;
https://cdn.vectary.com/terms-of-use; https://www.vectary.com/pricing/; https://poly.pizza/; https://poly.pizza/docs/tos;
https://www.cgtrader.com/pages/terms-and-conditions; https://www.adobe.com/products/substance3d/plans.html; os termos
adicionais do Substance 3D Assets de 22.03.2022; https://formulae.brew.sh/cask/blender, /rive, /spline, /principle,
/adobe-creative-cloud.

**A condução** (seção 6): https://dogstudio.co/studio/; https://www.exoape.com/studio; https://lusion.co/about;
https://www.awwwards.com/inversa-case-study.html; https://www.awwwards.com/igloo-inc-case-study.html;
https://www.awwwards.com/pixelflakes-behind-the-scenes-case-study.html;
https://www.awwwards.com/case-study-behind-the-scenes-of-the-new-wonderland-website.html;
https://www.awwwards.com/case-study-reinventing-locomotive-r.html;
https://www.awwwards.com/case-study-for-lusion-by-lusion-winner-of-site-of-the-month-may.html;
https://www.awwwards.com/dogstudio-by-dogstudio-wins-site-of-the-month-april.html;
https://www.awwwards.com/locomotive-by-locomotive-wins-site-of-the-month-june-a-case-study.html;
https://alistapart.com/article/style-tiles-and-how-they-work/; https://smashingmagazine.com/2019/03/art-direction-release;
https://linear.app/now/quality-wednesdays; https://www.gv.com/sprint/; https://www.character.vc/guide/design-sprint;
https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/;
https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/;
https://www.nngroup.com/articles/ten-usability-heuristics/; https://www.nngroup.com/articles/aesthetic-usability-effect/;
https://www.nngroup.com/articles/scrolljacking-101/; https://www.nngroup.com/articles/parallax-usability/;
https://www.nngroup.com/articles/animation-duration/; https://www.nngroup.com/articles/photos-as-web-content/;
https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/;
https://www.nngroup.com/articles/homepage-design-principles/; https://www.nngroup.com/articles/trustworthy-design/;
https://support.google.com/business/answer/7091; https://www.legisweb.com.br/legislacao/?id=494878 (a CFN 856/2026).

**O que não se verificou:** os termos do Jitter; a licença do SVGator no plano gratuito; a biblioteca interna do Spline e
a exportação em glTF no plano gratuito; os preços do Vectary; a etiqueta de cada modelo do Poly Pizza; a página de
licença do Loading.io (lida só pelo trecho da busca); a data da versão do Principle; uma versão dos termos do Substance 3D
Assets mais nova que a de 2022; o processo publicado da Resn e da Active Theory; os estudos de caso da Codrops (acesso
recusado); o tempo que os estúdios reservam ao polimento; os critérios atuais do Mobile Excellence e o documento
"Developer Guidelines" do Awwwards; a manutenção do Locomotive Scroll; o nome exato das funções que apontam o WASM local
no Rive e no dotLottie; se o Next 16.4.5 ainda pede a opção experimental das View Transitions; um decreto que regulamente
o art. 63 da LBI depois da ação do MPF.

---

## Mudanças no kit

**Como ler.** Cada mudança tem o número citado na seção 3, o arquivo e a linha (de 08.11.2026), o texto atual entre aspas,
copiado do arquivo, a ação, o texto novo pronto para entrar e o motivo. Quando a mesma frase aparece em vários lugares, a
mudança traz uma tabela com cada lugar. As mudanças se aplicam em conjunto: a varredura recursiva da esteira (`esteira/
README.md`, seção 5) pede que o mesmo fato mude em todos os documentos no mesmo ato. Depois de aplicadas, o registro vai
a `esteira/99-rastreabilidade.md`, numa seção nova ("Registro de 08.11.2026: a esteira criativa"), e ao registro de
decisões do Atlas.

### M-01 · A divergência com a ata, registrada no kit, e os itens para os sócios

**Onde:** `esteira/13-tecnologia-e-estrutura.md`, seção 9.1, depois da linha 948.

**Texto atual:** "6. **Fica registrado** em `decisoes.md` e no registro de decisões do Atlas, com a razão. Mudança na
pilha de todos os sites passa pelos sócios (ata v3.0, V)."

**Ação:** acrescentar, depois dele.

**Texto novo:**

> **Divergência registrada com a ata v3.0 (08.11.2026).** A ata, V, diz "Rolagem com inércia | Descartada em
> definitivo" (DECIDIDO, desde a v2.0 de 28.08.2026, quando o site era um HTML de arquivo único), e IV.2.1 descreve o
> movimento por plano ("Revelação e transições", "Galeria, vidro e navegação viva", "Camada completa"). Desde 08.11.2026,
> por decisão do condutor, Matheus Castro Oliveira de Luna Garcia, a esteira trata a rolagem com inércia como opção da
> direção de arte (`09-movimento.md`, seção 15.3) e o plano como quantidade de cenas, não como técnica
> (`09-movimento.md`, seção 4). A lista aprovada (seção 10.0) é opcional por site e não muda a pilha de todos os sites.
> Vão à próxima reunião dos sócios: a linha da inércia (V), a linha do movimento (IV.2.1), o esclarecimento da regra 2
> das Diretrizes (V.1) e o rascunho de 24 horas (IV.4), com as opções do estudo
> `producao/estudos/2026-11-08-limitadores-e-conducao.md`, seção 7. Até lá, vale a esteira, e a divergência fica aqui,
> como a da tipografia do site do Atlas (`05-tipografia.md`, seção 2).

**Motivo.** O kit não altera a ata (princípio 13), mas não pode seguir dizendo "vedada pela ata" depois da decisão do
condutor sem registrar o conflito. A forma é a que o kit já usou para a tipografia [F].

### M-02 · A regra de movimento e 3D, na abertura de `09-movimento.md`

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/09-movimento.md`:6 | "> - **DECIDIDO** (decisões de 30.09 a 03.10.2026): só `transform` e `opacity`, movimento reduzido respeitado, nada ligado à rolagem salvo as exceções decididas, a camada por plano." | Alterar | "> - **DECIDIDO** (decisões de 30.09 a 03.10.2026): o compositor por padrão, movimento reduzido respeitado. **Revisto em 08.11.2026,** pelo condutor: a rolagem ligada, a cena presa, a inércia e o 3D passam a técnica da direção de arte, em todo plano (seção 0)." |
| `esteira/09-movimento.md`:10 | "> - **DECIDIDO** em 03.11.2026, pedido do usuário no site do Atlas, levado a todo site novo: nada preso com animação ligada à rolagem (seção 5, item 7). Na mesma rodada, o acabamento das passivas e o começo só à vista (seção 14)." | Alterar | "> - **DECIDIDO** em 03.11.2026, no site do Atlas: o acabamento das passivas e o começo só à vista (seção 14). O "nada preso com animação ligada à rolagem", da mesma rodada, saiu em 08.11.2026 (seção 0)." |
| `esteira/09-movimento.md`, depois da linha 12 (o primeiro `---`) | — | Acrescentar | A seção 0 do estudo, seção 4.4.1, copiada como está |
| `esteira/09-movimento.md`, no fim do arquivo | — | Acrescentar | A seção 15 do estudo, seção 4.4.3, copiada como está |
| `esteira/09-movimento.md`:3 (o "Para que serve") | "o 3D; as transições entre páginas; e as lições que custaram caro." | Alterar | "o 3D; as transições entre páginas; as receitas de cada técnica; e as lições que custaram caro." |

**Motivo.** A diretriz do condutor (o estudo, cabeçalho) e a seção 4 deste estudo: as três técnicas mais usadas pelos
premiados estavam vetadas, e a acessibilidade exigida em lei se cumpre com a pausa e a versão reduzida, não com o veto.

### M-03 · A rolagem ligada e a cena presa, no freio de `09-movimento.md`

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/09-movimento.md`:124 | "7. **No Essencial e no Profissional, nada ligado à posição da rolagem**, salvo o indicador de progresso. **No Completo, a cena da assinatura acompanha a rolagem** (desde 08.10.2026, à noite, pedido do usuário), como o palco da barbearia: decidida no `identidade.md`, com a mesma assinatura atravessando as cenas da página (a ficha da barbearia troca de metal, de forma e de lado de uma cena para outra), só `transform` e `opacity`, pelo `animation-timeline` dentro de `@supports` ou por um ouvinte ligado só com a cena na tela, nunca prendendo a rolagem (M8), e parada na pose final com movimento reduzido." | Alterar | "7. **A rolagem ligada e a cena presa** (desde 08.11.2026, em todo plano): entram onde o roteiro de movimento as põe, pelas receitas da seção 15 (a animação ligada, 15.1; a cena presa, 15.2), com a rolagem nativa, a versão reduzida no estado final e o conteúdo legível sem elas. A assinatura que atravessa as cenas, como a ficha da barbearia, que troca de metal, de forma e de lado, é o modelo. O que continua vedado é o sequestro da rolagem (M8): mudar a direção ou a velocidade, saltar de seção à força ou prender sem saída." |
| `esteira/09-movimento.md`:130 | "   - **Nada preso com animação ligada à rolagem** (desde 03.11.2026, pedido do usuário no site do Atlas; em todo plano, o Completo incluído). A peça presa (`position: sticky`) cujo estado anda com a rolagem sai: o movimento vira passiva, com ciclo próprio, que só corre à vista (seção 14). É parente da seção que prende a rolagem (M8). A cena da assinatura do Completo continua a acompanhar a rolagem, mas sem peça presa." | Alterar | "   - **A peça presa com animação ligada à rolagem** (vedada de 03.11 a 08.11.2026, a partir de um pedido para a carta de `/para-quem` do site do Atlas) entra pela seção 15.2. No site do Atlas, a decisão de 03.11.2026 continua." |
| `esteira/09-movimento.md`:133 | "     - As demos feitas antes da regra não mudaram (o percurso preso da odontologia)." | Retirar | — (o percurso preso da odontologia volta a ser referência de estudo) |
| `esteira/09-movimento.md`:134 | "   - **Objetivo:** o WCAG 2.3.3 trata o parallax como não essencial e gatilho de enjoo [V]; o "scrolljacking" desorienta, mais ainda no celular (NN/g) [V]." | Alterar | "   - **Objetivo:** a rolagem ligada é a alavanca dos premiados (o GSAP com o ScrollTrigger em 16 de 18 Sites do Dia lidos entre 20.10 e 08.11.2026), e o WCAG 2.3.3 pede que ela se possa desligar, o que a versão reduzida cumpre [V]. O que desorienta é o sequestro da rolagem, sobretudo no celular (NN/g, "Scrolljacking 101") [V]: por isso a M8." |
| `esteira/09-movimento.md`:136 | "Até 08.10.2026 a regra abria mão dessa alavanca em todo plano; desde então, ela é do Completo, e a hierarquia a guarda." | Alterar | "Até 08.10.2026 a regra abria mão dessa alavanca em todo plano; de 08.10 a 08.11.2026, ela foi só do Completo; desde então, é de todo plano." |

**Motivo.** As linhas A1 a A3 da seção 3: as duas regras de rolagem vieram do site do Atlas (Gabriel Ribeiro Ota Yida,
30.09.2026; o condutor, 03.11.2026) e foram estendidas a todo cliente.

### M-04 · O plano decide a quantidade, nunca a técnica

**Motivo.** O condutor pediu que a esteira não limite "a direção criativa [...] dentro dos clientes". A hierarquia por
técnica (o 3D só no Completo, a rolagem ligada só no Completo, o gesto de cima que não desce) tirava do Essencial e do
Profissional as ferramentas do premiado. O que o cliente compra ao subir continua visível: mais páginas, mais cenas
coreografadas, a peça-assinatura sob medida, as funcionalidades e a fotografia [I]. A linha "Movimento" da ata IV.2.1 vai
aos sócios (M-01).

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/00-principios.md`:113 | "O plano contratado decide o número de páginas, as funcionalidades, a profundidade da direção de arte e a camada de movimento (`03-planos.md`)." | Alterar | "O plano contratado decide a quantidade de trabalho sob medida: o número de páginas, o número de cenas coreografadas, a peça-assinatura, as funcionalidades e a fotografia (`03-planos.md`). Ele nunca decide a técnica nem a profundidade da direção de arte, que é a mesma em todo plano (DECIDIDO em 08.11.2026, pelo condutor)." |
| `esteira/00-principios.md`:138 | "  - **a profundidade da identidade:** o sistema do nicho afinado à marca (Essencial), a identidade própria com painéis de estilo (Profissional), a identidade própria com a peça-assinatura do ofício (Completo);" | Alterar | "  - **a quantidade de identidade desenhada:** a direção de arte própria em todo plano, com a capa e as cenas da página inicial (Essencial), mais as páginas internas desenhadas (Profissional), mais a peça-assinatura sob medida (Completo);" |
| `esteira/00-principios.md`:139 | "  - **a camada de movimento:** a revelação e as transições; mais a resposta à ação, o estado ao vivo, a galeria e o vidro; mais o ambiente, a assinatura e o 3D nas cinco condições (`09-movimento.md`);" | Alterar | "  - **as cenas coreografadas:** até duas cenas com movimento sob medida na página inicial (Essencial), até quatro (Profissional), sem limite (Completo), com qualquer técnica da lista aprovada (`09-movimento.md`, seção 0); o número é ponto de partida comercial, a confirmar pelos sócios;" |
| `esteira/00-principios.md`:143 | "Um gesto de um degrau acima, num degrau abaixo, segue vedado: apaga a diferença que o cliente compra ao subir." | Alterar | "O gesto e a técnica não têm plano: a diferença que o cliente compra ao subir está na quantidade de páginas, de cenas e de funcionalidades, e na peça sob medida." |
| `esteira/09-movimento.md`:92 a 99 (a tabela "O que o plano restringe") | "\| **A cena ligada à rolagem** (seção 5, item 7) \| — \| — \| ✓ (os capítulos, como o palco da barbearia) \|" e as linhas da assinatura da capa, da galeria e das interações de conteúdo | Alterar a tabela inteira | "\| O que o plano muda \| [E] \| [P] \| [C] \|<br>\|---\|---\|---\|---\|<br>\| As cenas com movimento sob medida na página inicial (rolagem ligada, cena presa, 3D, Rive, Lottie, vídeo) \| Até duas \| Até quatro \| Sem limite \|<br>\| A peça-assinatura sob medida (`14-funcionalidades/08-peca-assinatura.md`) \| — \| — \| ✓ \|<br>\| O estado ao vivo e a resposta à ação útil (copiar, espera) \| — \| ✓ \| ✓ \|<br>\| As funcionalidades do ofício \| — \| Uma \| Duas \|<br>\| As páginas \| Até três \| Até seis \| Sem limite \|" |
| `esteira/09-movimento.md`:172 a 175 | "3. **A camada do plano manda:**" e as três linhas de [E], [P] e [C] | Alterar | "3. **O gesto vem da direção,** em todo plano: a onda, o brilho, a tarja, o marca-texto ou a inclinação, o que a marca pedir. Os de utilidade (copiar, espera) acompanham a funcionalidade que os pede." |
| `esteira/19-o-padrao-atlas.md`:535 a 545 (a tabela da seção 9) | "\| A cena ligada à rolagem \| — \| — \| ✓ \|" e as linhas da assinatura da capa e das interações de conteúdo | Alterar | A mesma tabela nova de `09-movimento.md`, seção 4, mais as linhas da fotografia ("\| A fotografia \| A do cliente, pelo portão de imagem \| A sessão guiada \| A sessão ampliada e o vídeo \|") |
| `esteira/03-planos.md`:31 | "   - **Por degrau:** a revelação e a matéria apresentam (Essencial), a resposta à ação e a matéria que responde à mão confirmam (Profissional), a assinatura, a cena e o 3D distinguem (Completo) (`09-movimento.md`, seção 4)." | Alterar | "   - **Por degrau:** mais cenas coreografadas e mais páginas desenhadas, e a peça-assinatura sob medida no Completo; a técnica é a da direção, em todo plano (`09-movimento.md`, seções 0 e 4)." |
| `esteira/03-planos.md`:58 | "\| **Movimento** (ata, revista em 09.10.2026) \| **O toque Atlas inteiro** [...] \| + o objeto em CSS 3D, a galeria, o estado ao vivo e a resposta à ação \| + o objeto em WebGL e a cena ligada à rolagem (`09-movimento.md`, seções 4 e 12) \|" | Alterar | "\| **Movimento** (revisto em 08.11.2026) \| O toque Atlas inteiro e até duas cenas com movimento sob medida, em qualquer técnica da lista aprovada \| Até quatro cenas, a galeria e o estado ao vivo \| Sem limite de cenas, e a peça-assinatura \|" |
| `esteira/03-planos.md`:60 | "\| **Gesto do Spell UI** \| Revelação: o marca-texto (ou a tarja, nunca no título: `09-movimento.md`, seção 6.2) \| Utilidade: copiar, espera \| Camada completa: onda, brilho, inclinação \|" | Alterar | "\| **Gesto** \| O que a direção escolher (`09-movimento.md`, seção 6.1) \| Idem, mais os de utilidade: copiar, espera \| Idem \|" |
| `esteira/03-planos.md`:125 | "**O que o Essencial não tem:** o objeto em 3D (CSS 3D ou WebGL), a cena ligada à rolagem, a galeria, o estado ao vivo e a funcionalidade do ofício." | Alterar | "**O que o Essencial não tem:** a galeria, o estado ao vivo, a funcionalidade do ofício e a peça-assinatura sob medida. O 3D e a cena ligada à rolagem entram quando a direção os desenha, dentro das duas cenas coreografadas." |
| `esteira/03-planos.md`:212 | "**O que o Profissional não tem:** o WebGL e a cena ligada à rolagem." | Alterar | "**O que o Profissional não tem:** a segunda funcionalidade e a peça-assinatura sob medida. As técnicas são as da direção, dentro das quatro cenas coreografadas." |
| `esteira/03-planos.md`:222 | "A segunda funcionalidade sob medida, a peça-assinatura, o 3D, a revisão trimestral" | Alterar | "A segunda funcionalidade sob medida, a peça-assinatura, a revisão trimestral" |
| `03-da-identidade-ao-codigo.md`:127 | "A camada é a do plano (`producao/esteira/09-movimento.md`, seção 4). O gesto de um plano acima nunca desce." | Alterar | "O movimento é o do roteiro de movimento do `identidade.md`, com as técnicas da lista aprovada (`producao/esteira/09-movimento.md`, seção 0). O plano muda quantas cenas são coreografadas, não a técnica." |
| `esteira/modelos/claude-do-projeto.md`:67 | "Gesto ou funcionalidade de um plano acima não entra." | Alterar | "Funcionalidade de um plano acima não entra; o gesto e a técnica de movimento são da direção, em todo plano." |
| `esteira/15-desempenho.md`:414 | "- **Varia por:** **[E]** e **[P]** não têm ambiente contínuo; **[C]** tem a camada completa, com as mesmas regras (`03-planos.md`)." | Alterar | "- **Varia por:** nada; o ambiente é de todo plano, com as mesmas regras (`09-movimento.md`, seção 4)." |
| `esteira/nichos/barbearia.md`:84 | "Sem a janela de retorno, sem a peça-assinatura, sem ambiente contínuo nem 3D; o gesto é o "Copiar pedido"" | Alterar | "Sem a janela de retorno e sem a peça-assinatura sob medida; o gesto de utilidade é o "Copiar pedido"" |
| `00-do-pedido-ao-site.md`:80 | "(sem limite de páginas; duas funcionalidades, peça-assinatura, 3D nas cinco condições)" | Alterar | "(sem limite de páginas nem de cenas; duas funcionalidades; peça-assinatura sob medida)" |

### M-05 · A rolagem com inércia, de vedada a opção da direção

**Motivo.** O veto nasceu no site de HTML de arquivo único (28.08.2026) e se manteve por uma medida de segmento (seção 2).
A diretriz de 08.11.2026 põe o site de cliente no nível premiado, e quatro dos seis premiados medidos pelo kit usam o
Lenis [F]. O que continua vedado é o sequestro da rolagem: mudar a direção, saltar de seção à força ou impedir a rolagem
nativa (M8 nova). As condições de acesso da rolagem com inércia estão em `09-movimento.md`, seção 15.3 (M-03). A ata vai
aos sócios (M-01).

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/09-movimento.md`:138 | "8. **Rolagem com inércia:** vedada (ata v3.0, V, "descartada em definitivo"). Na pesquisa de setembro, 0 de 5 barbearias e 0 de 6 advocacias a usavam, contra 8 de 11 imobiliárias de luxo: é assinatura de alto padrão e hospitalidade, não de comércio de bairro." | Alterar | "8. **Rolagem com inércia:** opção da direção de arte, desde 08.11.2026, nas condições da seção 15.3 (o movimento reduzido sem suavização, as âncoras, a busca na página, o teclado, o foco e as áreas de rolagem interna). A ata v3.0, V, ainda a diz "descartada em definitivo": a divergência está registrada em `13-tecnologia-e-estrutura.md`, seção 9.1, e vai aos sócios. Entra quando a marca pede o peso da rolagem (o luxo, a hospitalidade, a cena longa), e não por omissão." |
| `esteira/13-tecnologia-e-estrutura.md`:50 | "\| Rolagem com inércia (Lenis e afins) \| **Vedada** pela ata v3.0 (V: "descartada em definitivo"). [...] \|" | Retirar a linha da tabela "O que fica de fora" | — (o Lenis passa à lista aprovada, M-13) |
| `esteira/13-tecnologia-e-estrutura.md`:986 | "\| Rolagem com inércia (Lenis) \| — \| **Vedada** pela ata v3.0 (V) \|" | Retirar | — |
| `esteira/13-tecnologia-e-estrutura.md`:996 | "\| Lenis \| Alguns KB \| Vedada (ata v3.0, V) \|" | Alterar | "\| Lenis \| MIT; o peso se mede no site \| Na lista aprovada (seção 10.0), nas condições de `09-movimento.md`, seção 15.3 \|" |
| `00-do-pedido-ao-site.md`:151 | "\| Rolagem com inércia (Lenis e afins) \| Vedada pela ata v3.0 (V) \| — \|" | Retirar a linha | — |
| `esteira/nichos/README.md`:98 a 101 | "### 3.5 · Rolagem com inércia segue o segmento, e o Atlas não a usa" e "- **Regra:** **sem rolagem com inércia** (Lenis e afins) em nenhum dos doze — DECIDIDO (ata v3.0, V: "descartada em definitivo")." | Alterar | "### 3.5 · Rolagem com inércia: o que o segmento usa" e "- **Regra:** a rolagem com inércia é opção da direção em qualquer nicho, nas condições de `../09-movimento.md`, seção 15.3 (desde 08.11.2026). A medida de setembro (abaixo) diz onde ela é esperada; não a veda." |
| `esteira/11-anti-ia.md`:367 | "\| M8 \| **Rolagem com inércia; sequestro da rolagem** \| Lenis, rolagem amortecida, seção que prende a rolagem \| Vedada pela ata v3.0, V ("descartada em definitivo"); NN/g sobre *scrolljacking* \| [V] \|" | Alterar | "\| M8 \| **Sequestro da rolagem** \| A rolagem que muda de direção, salta de seção à força, prende sem saída ou some quando o visitante usa o teclado, a busca na página ou a âncora. A rolagem com inércia nas condições de `09-movimento.md`, seção 15.3, e a cena presa da seção 15.2 não são M8 \| NN/g sobre *scrolljacking* \| [V] \|" |
| `esteira/19-o-padrao-atlas.md`:199 | "a rolagem com inércia e a seção que prende a rolagem continuam vedadas (`09-movimento.md`, seção 5)." | Alterar | "o sequestro da rolagem continua vedado (M8); a rolagem com inércia e a cena presa entram nas condições de `09-movimento.md`, seção 15." |
| `esteira/nichos/barbearia.md`:265 | "- [ ] Nenhuma rolagem com inércia." | Alterar | "- [ ] Se há rolagem com inércia, as condições de `../09-movimento.md`, seção 15.3, conferidas." |
| `esteira/nichos/imobiliaria.md`:269 | "- [ ] Nenhuma rolagem com inércia; nenhum azul-marinho." | Alterar | "- [ ] Se há rolagem com inércia, as condições de `../09-movimento.md`, seção 15.3; nenhum azul-marinho." |
| `esteira/nichos/medicina.md`:179 | "\| Rolagem com inércia; brilho em promessa; movimento que dramatiza sintoma ou cura \| Vedada pela ata (inércia); sensacionalismo (CFM 2.336/2023) \|" | Alterar | "\| Brilho em promessa; movimento que dramatiza sintoma ou cura \| Sensacionalismo (CFM 2.336/2023) \|" |
| `componentes/README.md`:79 | "     - o Lenis;" | Retirar (da lista "O que sai") | — |
| `componentes/README.md`:201 | "nada ligado à rolagem fora do Completo; sem Lenis; o botão não anda" | Alterar | "a rolagem ligada, a cena presa e a inércia nas condições de `../esteira/09-movimento.md`, seção 15; o alvo não foge do ponteiro" |
| `componentes/README.md`:219 | "- **`@14islands/r3f-scroll-rig`, Lenis, Locomotive Scroll** — rolagem com inércia, vedada pela ata v3.0 (regra do kit)" | Alterar | "- **Locomotive Scroll** — sem manutenção ativa conferida; no lugar, o Lenis da lista aprovada. O `@14islands/r3f-scroll-rig` passa pela regra de tecnologia (traz o Lenis, que está liberado)" |
| `componentes/README.md`:276 | "- **GSAP ScrollSmoother** — rolagem com inércia (VETADO)" | Alterar | "- **GSAP ScrollSmoother** — permitido pela licença do GSAP; a esteira prefere o Lenis para a inércia (um mecanismo só por site)" |
| `componentes/README.md`:289 | "- **Lenis e Locomotive Scroll** — rolagem com inércia, vetada pelo kit (slop)" | Alterar | "- **Lenis** — na lista aprovada (`../esteira/13-tecnologia-e-estrutura.md`, seção 10.0)" |
| `componentes/README.md`:368 | "- **uiable** — traz o Lenis (rolagem com inércia, vetada) e three" | Alterar | "- **uiable** — traz o Lenis e o three, ambos da lista aprovada; a licença da coleção se confere no ato" |

**A ressalva sobre o Locomotive Scroll** [I]: a manutenção dele não foi conferida neste estudo; a linha nova diz só o que
se sabe. Se a conferência no ato achar o pacote ativo e com licença comercial, ele passa pela regra de tecnologia como
qualquer outro.

### M-06 · O compositor como padrão, não como veto

**Motivo.** "Só `transform` e `opacity`" e "nada de script que escreve estilo a cada quadro" nasceram de defeitos reais
(a onda que repintava um degradê), mas, escritos como veto, proíbem o GSAP, o Lenis e o React Three Fiber, que escrevem a
cada quadro o `transform`, a posição da rolagem ou os uniformes do WebGL [I]. A regra nova veda o que de fato custou (a
repintura e o leiaute por quadro) e manda medir o resto.

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/09-movimento.md`:109 | "1. **Só `transform` e `opacity`.**" | Alterar | "1. **O compositor por padrão:** `transform`, `opacity`, `translate`, `rotate` e `scale`. `filter`, `clip-path`, `mask` e a variável registrada com `@property` entram quando a régua dos quadros aprova no aparelho médio, e a medida fica no `decisoes.md`." |
| `esteira/09-movimento.md`:112 | "2. **Nada de script que escreve estilo a cada quadro.**" | Alterar | "2. **Nenhum script repinta nem refaz o leiaute a cada quadro.** O script que escreve `transform` ou `opacity` (o GSAP, o Motion), a posição da rolagem (o Lenis) ou os uniformes do WebGL (o three.js) é permitido, com a régua dos quadros aprovando." |
| `esteira/09-movimento.md`:177 | "   - só `transform` e `opacity`, nada de script por quadro;" | Alterar | "   - o compositor por padrão e nada que repinte a cada quadro (seção 5, itens 1 e 2);" |
| `esteira/09-movimento.md`:453 | "3. **Só `transform` e `opacity`** (e `translate`, `rotate` e `scale`)." | Alterar | "3. **O compositor por padrão** (seção 5, item 1)." |
| `esteira/13-tecnologia-e-estrutura.md`, seção 3.9, regra 1 | "1. **Regra:** só `transform` e `opacity` em movimento contínuo ou de entrada." | Alterar | "1. **Regra:** o compositor por padrão em movimento contínuo ou de entrada (`09-movimento.md`, seção 5, itens 1 e 2); o resto, medido." |

### M-07 · Os tokens de duração valem para a interface; a cena é da direção

**Motivo.** Os 600 ms da capa e os 500 ms do escalonamento são bons para a interface, mas, aplicados à cena, cortam a
coreografia que os premiados usam [I]. O texto segue legível no primeiro quadro, como a NN/g pede.

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/09-movimento.md`:40 | "\| Entrada da capa e das aberturas \| **até 600 ms, uma vez por visita** \|" | Alterar | "\| Entrada da capa e das aberturas \| **A coreografia da direção, uma vez por visita;** o título e a ação legíveis e clicáveis desde o primeiro quadro, e o resto que pode ser pulado pela rolagem \|" |
| `esteira/09-movimento.md`:42 | "\| Escalonamento entre itens \| **40 a 60 ms por item, até 500 ms no total** \|" | Alterar | "\| Escalonamento entre itens \| **Na interface, 40 a 60 ms por item, até 500 ms no total;** na cena, o da coreografia \|" |
| `esteira/09-movimento.md`, depois da tabela da seção 2 | — | Acrescentar | "**A interface e a cena.** Os tokens desta tabela são da interface: o toque, o menu, o diálogo, a troca de página. A cena coreografada (a capa, a cena presa, a passagem ligada à rolagem) tem a duração e a curva do roteiro de movimento do `identidade.md`, com três freios: o conteúdo legível desde o primeiro quadro, nada que faça esperar para ler ou agir, e a versão reduzida." |

### M-08 · O freio sem as cotas e sem os avisos que empurram para o seguro

**Motivo.** A cota das passivas saiu em 03.11.2026 porque "movimento exigido por cota" vira série [F]. O mesmo vale ao
contrário: um teto de gesto por site e o "na dúvida, menos" empurram para o tirar, que é a causa do site liso [I]. A série
continua vedada (`20-repeticao-dentro-do-site.md`); o número sai.

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/09-movimento.md`:76 | "- **Nunca quique** ("bounce", "elastic"): lê-se como datado e é marca de IA. Objetos reais desaceleram." | Alterar | "- **Nunca quique por omissão** ("bounce", "elastic"): entra quando a matéria da marca o pede (a borracha, o líquido, o personagem), escrito no roteiro de movimento. Por padrão, os objetos desaceleram." |
| `esteira/09-movimento.md`:140 | "9. **Botão não anda nem muda de tamanho no hover** (pedido do usuário, 01.10.2026): hover em cor, sombra e brilho." | Alterar | "9. **A resposta do botão é da direção** (cor, luz, reflexo, deslocamento, escala), com duas condições: o alvo nunca sai de baixo do ponteiro, e a resposta não muda o leiaute em volta. Por padrão, a resposta é cor, sombra e brilho (o pedido de 01.10.2026, do site do Atlas)." |
| `esteira/09-movimento.md`:167 | "O gesto de marca é um só por site (a onda, o brilho, a inclinação ou o marca-texto, conforme o plano) e aparece no máximo uma ou duas vezes por página, no ponto de decisão." | Alterar | "O gesto de marca aparece onde é o momento, no ponto de decisão, e nunca em série (seção 5, item 13; `20-repeticao-dentro-do-site.md`)." |
| `esteira/09-movimento.md`:230 | "3. **O gesto de texto continua um só por marca.** A onda, o brilho, a tarja, o marca-texto e o texto que se revela contam no limite da seção 6.1, regra 1, venham da biblioteca que vierem." | Alterar | "3. **O gesto de texto segue a regra da série.** A onda, o brilho, a tarja, o marca-texto e o texto que se revela entram onde são o momento, venham da biblioteca que vierem, e nunca em todo título ou toda seção." |
| `esteira/09-movimento.md`:180 | "5. **Com freio:** entrada uma vez, ambiente pausável e parado fora da tela, nada com movimento reduzido, nada ligado à rolagem." | Alterar | "5. **Com freio:** entrada uma vez, ambiente pausável e parado fora da tela, a versão reduzida de cada gesto." |
| `esteira/09-movimento.md`:451 | "Na dúvida, menos: uma passiva que se nota vale mais que três que disputam." | Alterar | "Na dúvida, vale o roteiro de movimento aprovado: a passiva que a cena pede entra; a que disputa com o ponto focal sai." |
| `esteira/09-movimento.md`:457 | "7. **As peças comuns ficam quietas:** o cabeçalho, o menu, a próxima página e o rodapé não têm passiva. Uma faixa de luz neles se repete em toda página: é efeito em série (`20-repeticao-dentro-do-site.md`)." | Alterar | "7. **As peças comuns não repetem a passiva em toda página:** o que o cabeçalho, o menu ou o rodapé fazem em todas as páginas é efeito em série (`20-repeticao-dentro-do-site.md`). Um momento próprio delas (o rodapé que fecha a história, o menu que abre como cena) entra quando a direção o desenha, uma vez." |

### M-09 · O celular recebe a cena, mais leve, nunca sem ela

**Motivo.** O passe do celular já diz "mais leve no gesto, nunca mais pobre" (`09-movimento.md`, seção 11) [F]; as linhas
abaixo o contradiziam ao tirar a rolagem ligada e a sombra em tempo real do celular.

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/09-movimento.md`:321 | "\| Nada segue o dedo nem a rolagem (seção 5, item 7) \|" | Alterar | "\| Nada segue o dedo; a luz pode acompanhar a rolagem, se a cena o pede \|" |
| `esteira/09-movimento.md`:324 | "\| A cena que se desenha ao rolar, a assinatura decidida [C] \| A mesma cena, em menos camadas e com o curso mais curto \| Nenhuma outra peça ligada à rolagem (seção 5, item 7) \|" | Alterar | "\| A cena ligada à rolagem ou presa \| A mesma cena, em menos camadas e com o curso mais curto; a cena presa solta-se em tela baixa e com o zoom (seção 15.2) \| Menos camadas e o curso mais curto \|" |
| `esteira/09-movimento.md`:325 | "\| O 3D em WebGL [C] \|" e "sombra só pintada na textura, nunca calculada a cada quadro \|" | Alterar | "\| O 3D \|" e "a sombra em tempo real só se a régua dos quadros aprovar no aparelho médio; senão, pintada na textura \|" |

### M-10 · O 3D em todo plano, com a biblioteca da lista

**Motivo.** O 3D estava preso ao Completo e ao motor próprio por causa de um showroom de 639 KB medido em 12.09.2026 e da
página que não existia sem script [F]. As duas razões se tratam pela carga depois do LCP e pela reserva, que a regra nova
exige; o peso deixou de ser porta em 08.10.2026 [F]. Quinze dos vinte Sites do Dia recentes levam Three.js ou WebGL [F].

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/09-movimento.md`:242 a 250 | "## 7. O 3D" e "**Permitido só no Completo, e só se cumprir as cinco condições:**", com as condições 1 a 5 | Alterar | A seção 7 do estudo, seção 4.4.2, copiada como está; as "Lições da barbearia" (linhas 252 a 260) e a última linha ("O detalhe está em `14-funcionalidades/08-peca-assinatura.md`.") ficam |
| `esteira/09-movimento.md`:202 | "- **Light Rays:** traz o three.js, centenas de KB." | Alterar | "- **Light Rays:** o efeito de catálogo, igual em todo site que o usa (o three.js que ele traz está na lista aprovada)." |
| `esteira/13-tecnologia-e-estrutura.md`:32 | "\| 3D \| **WebGL próprio**, sem biblioteca \| ~16 KB \| Só no Completo, nas condições da seção 9.2 \| O three.js pesa ~178 KB comprimido [FU]; o motor da barbearia de exemplo faz o necessário com ~16 KB \|" | Alterar | "\| 3D \| **three.js**, com o React Three Fiber e o drei quando a cena vive em React; ou o WebGL próprio, quando basta \| 0.187 · 9.8 · 10.7 (seção 10.0) \| Em todo plano, quando a direção o desenha (`09-movimento.md`, seção 7) \| Opcional: entra no site pela lista aprovada. O three.js pesa 185,7 KB com gzip, o módulo inteiro (bundlephobia, 08.11.2026); o peso se mede e não reprova \|" |
| `esteira/13-tecnologia-e-estrutura.md`:51 | "\| three.js, Spline, Unicorn Studio \| Peso; o 3D do Completo é próprio (seção 9.2) \|" | Alterar | "\| O runtime do Spline, o Unicorn Studio \| A licença: o runtime do Spline não tem licença escrita, e o Unicorn só é comercial no plano pago (seção 9.4) \|" |
| `esteira/13-tecnologia-e-estrutura.md`:956 | "**A barbearia de exemplo tratou as duas razões.** Desde então, o 3D entra **só no Completo** e **só se** cumprir as cinco condições:" | Alterar | "**A barbearia de exemplo tratou as duas razões.** De 01.10 a 08.11.2026, o 3D entrou só no Completo, nas cinco condições abaixo, que ficam como registro. Desde 08.11.2026, ele entra em todo plano, nas seis condições de `09-movimento.md`, seção 7:" |
| `esteira/13-tecnologia-e-estrutura.md`:997 | "\| three.js \| ~178 KB comprimido \| Fora (seção 1). As peças do catálogo sobre three (R3F, drei, model-viewer) são dependência nova e seguem esta seção 9 e as cinco condições do 3D (`09-movimento.md`, seção 7) \|" | Alterar | "\| three.js \| MIT; 185,7 KB com gzip, o módulo inteiro \| Na lista aprovada (seção 10.0), com o React Three Fiber e o drei; as peças do catálogo sobre three entram sem novo pedido, nas condições de `09-movimento.md`, seção 7 \|" |
| `esteira/13-tecnologia-e-estrutura.md`:1002 | "\| Fora (seção 1) \|" (a última célula da linha do Spline) | Alterar | "\| Fora da produção, pela licença do runtime; no repertório, para o estudo e os quadros da direção de arte \|" |
| `esteira/15-desempenho.md`:443 | "### 5.11 · 3D: motor próprio, carga por partes, resolução ajustada" | Alterar | "### 5.11 · 3D: depois do LCP, por partes, com a resolução ajustada" |
| `esteira/15-desempenho.md`:445 | "**Varia por:** só **[C]**, e só nas condições de `13-tecnologia-e-estrutura.md`, seção 9.2." | Alterar | "**Varia por:** nada; em todo plano, nas condições de `09-movimento.md`, seção 7." |
| `esteira/15-desempenho.md`:448 | "  1. Motor próprio ou leve, medido (o da barbearia de exemplo tem ~16 KB), carregado depois da página." | Alterar | "  1. A biblioteca da lista aprovada (o three.js) ou o motor próprio, medidos, carregados depois do LCP, quando a cena se aproxima da tela." |
| `esteira/14-funcionalidades/08-peca-assinatura.md`:62 | "**Regra.** O 3D entra **só no Completo** e **só se** cumprir as cinco (`../09-movimento.md`, seção 7):" | Alterar | "**Regra.** A peça-assinatura sob medida é do Completo; o 3D dela, como todo 3D, segue as seis condições de `../09-movimento.md`, seção 7. A tabela abaixo é como a barbearia cumpriu as condições de 01.10.2026:" |
| `esteira/14-funcionalidades/08-peca-assinatura.md`:72 | "Uma biblioteca nova continua sujeita à regra de tecnologia: só com pedido explícito." | Alterar | "Desde 08.11.2026, o three.js, o React Three Fiber e o drei estão na lista aprovada (`../13-tecnologia-e-estrutura.md`, seção 10.0); o motor próprio continua uma opção quando basta." |
| `esteira/16-acessibilidade.md`:471 (seção 3.12, regra 3) | "3. **Regra [C]:** a peça-assinatura (3D, ilustração, som):" | Alterar | "3. **Regra:** todo 3D, ilustração animada e som, de qualquer plano:" |

### M-11 · A acessibilidade do movimento: a lei e a regra da casa, separadas

**Motivo.** A tabela de `16-acessibilidade.md` punha "nada ligado à rolagem" como acessibilidade, e não é: a lei chama o
WCAG, e o WCAG pede a pausa (2.2.2, nível A) e o limite de piscadas (2.3.1, nível A) [F]. O `prefers-reduced-motion` em
todo movimento é a prática do 2.3.3 (nível AAA) que a casa adota, e fica, por ordem do condutor [F]. A rolagem ligada
entra com a versão reduzida.

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/16-acessibilidade.md`:51 | "\| **Movimento reduzido respeitado em todo movimento** (o 2.3.3, nível AAA); nada ligado à rolagem além da assinatura decidida \| Enjoo vestibular; a regra da casa: nenhuma animação acompanha a rolagem \|" | Alterar | "\| **Movimento reduzido respeitado em todo movimento** (o 2.3.3, nível AAA), inclusive na rolagem ligada, na cena presa, na inércia e no 3D, cada um com a sua versão reduzida (`09-movimento.md`, seção 15) \| Enjoo vestibular; a cena e a rolagem continuam inteiras para quem não pediu a redução \|" |
| `esteira/16-acessibilidade.md`:308 | "   - nenhum carrossel avança sozinho;" | Alterar | "   - por omissão, nenhum carrossel avança sozinho; o que avança tem pausa visível e para no foco e sob o ponteiro (2.2.2);" |
| `esteira/16-acessibilidade.md`:309 | "   - nenhuma animação acompanha a posição da rolagem, salvo a assinatura de marca decidida (`CLAUDE.md` do repositório do Atlas; `09-movimento.md`)." | Alterar | "   - a animação que acompanha a rolagem tem a versão reduzida (o estado final, sem deslocamento), e o conteúdo dela está no documento, legível sem ela (`09-movimento.md`, seção 15)." |

### M-12 · Os nichos: o conselho limita o conteúdo, não a técnica

**Motivo.** Os vetos de nicho ao 3D e ao movimento contínuo eram leitura de tom ou de peso, não de norma [F, pelas
origens]. Ficam as vedações do conselho (o corpo em 3D na nutrição e na medicina).

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/nichos/nutricao.md`:89 | "Sem peça 3D: o assunto não pede" | Retirar | — (a frase sai; a linha termina em "a revisão trimestral.") |
| `esteira/nichos/nutricao.md`:151 | "- **Movimento do Essencial:** a entrada da capa uma vez, a revelação uma vez, a transição entre páginas (`../09-movimento.md`). Nada contínuo." | Alterar | "- **Movimento:** o do roteiro de movimento, em qualquer técnica da lista aprovada: a folha, o alimento, a luz da cozinha podem conduzir a cena ao rolar ou ganhar volume em 3D. Nunca o corpo, o prato de "resultado" nem a balança (seção 3)." |
| `esteira/nichos/nutricao.md`:137 | "- **Evitar:** Fraunces (lista de escolhas por omissão) e serifa itálica de grande corpo no título (`../05-tipografia.md`, seção 2.3) — as duas marcas do exemplo." | Alterar | "- **Por omissão, não:** a Fraunces e a serifa itálica de grande corpo no título (`../05-tipografia.md`, seção 2.3). Com o motivo da marca escrito, entram." |
| `esteira/nichos/nutricao.md`:157 | "\| Creme, serifa de alto contraste e terracota \| Agrupamento de IA de 2026 \|" | Alterar | "\| Creme, serifa de alto contraste e terracota, por omissão \| Agrupamento de IA de 2026; com o motivo da marca, entra \|" |
| `esteira/nichos/nutricao.md`:203 | "\| O WebGL, o GSAP e as páginas guiadas pela rolagem (*scroll-driven*) como motor da página \|" | Alterar | "\| A forma da página dela (a técnica se aproveita: o WebGL, o GSAP e a página guiada pela rolagem estão na lista aprovada) \|" |
| `esteira/nichos/oficina.md`:20 | "público de celular médio — nada de 3D" | Alterar | "público de celular médio: o 3D, se entrar, com a reserva e a barreira do travamento" |
| `esteira/nichos/oficina.md`:167 | "\| Carro em 3D \| Peso, nada sem script, carro genérico (medido em setembro) \|" | Alterar | "\| Carro genérico em 3D \| O modelo de carro qualquer não é do ofício; o 3D da oficina mostra as zonas de serviço, com a reserva em SVG \|" |
| `esteira/nichos/oficina.md`:250 | "- [ ] Nenhum 3D; nenhuma foto de banco; placas desfocadas." | Alterar | "- [ ] O 3D, se houver, com a reserva em SVG e a barreira; nenhuma foto de banco; placas desfocadas." |
| `esteira/09-movimento.md`:262 a 264 | "**Onde nunca:**" e as linhas da oficina e da psicologia e advocacia | Retirar | — (a sobriedade e o celular médio são critérios da direção e da barreira, não vetos) |
| `esteira/04-direcao-de-arte.md`:90 | "(no site da Andreia Meireles, o ramo de folhas do monograma virou o objeto em 3D)" | Retirar | — (o 3D saiu daquele site em 04.11.2026, pelo diagnóstico) |

### M-13 · A lista aprovada, num lugar só

**Onde:** `esteira/13-tecnologia-e-estrutura.md`, seção 10, antes da regra 1 (linha 1014); e as linhas 983 e 995.

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/13-tecnologia-e-estrutura.md`, seção 10, antes da linha 1014 | — | Acrescentar | O bloco abaixo |
| `esteira/13-tecnologia-e-estrutura.md`:983 | "\| GSAP, gratuito desde 2025 (inclusive SplitText e ScrollTrigger) \| Coreografias que o CSS e o Motion não fazem bem \| Um caso concreto; hoje, nenhum. A licença é proprietária e gratuita, e veda o uso em ferramentas que concorram com o construtor visual do Webflow, dono do GSAP [FU]: ler antes de adotar \|" | Retirar (passa à seção 10.0) | — |
| `esteira/13-tecnologia-e-estrutura.md`:995 | "\| GSAP \| "100% free", inclusive SplitText, MorphSVG e ScrollSmoother. A licença é "Proprietary Free": veda construtores visuais concorrentes e permite o site pago uma vez pelo cliente ("If your client pays you a one-time fee to create the site/product, that's perfectly fine", conferido em 13.10.2026) [V]. O SplitText foi refeito 50% menor e legível por leitor de tela \| Em observação (seção 9.3). No catálogo, é CONDICIONAL: entra no repositório do cliente, nunca no kit (`../componentes/README.md`, seção 3.3) \|" | Alterar | "\| GSAP \| Gratuito, com todos os plugins: "All of GSAP including the plugins that were formerly 'members-only' like SplitText and MorphSVG can be used in commercial projects at no charge". A licença em vigor (de 30.05.2025, lida em 08.11.2026) permite o uso "on any website, web application, or digital interface" e proíbe o uso em ferramentas de animação visual sem código que concorram com a Webflow e a retirada dos avisos de licença [V]. A frase "If your client pays you a one-time fee [...]", citada em 13.10.2026, está hoje num comentário da página, fora do texto em vigor \| Na lista aprovada (seção 10.0). A cópia de código de terceiros feito com GSAP continua CONDICIONAL no catálogo (`../componentes/README.md`, seção 3.3) \|" |

**O bloco novo:**

> ### 10.0 · A lista aprovada (DECIDIDO em 08.11.2026, pelo condutor)
>
> **Regra.** Os pacotes abaixo entram no site sem novo pedido, quando o roteiro de movimento ou a funcionalidade os
> pede, na versão mais nova publicada há mais de 7 dias (regra 3), fixada no `package-lock.json`, com a razão no
> `decisoes.md`. Nenhum entra na base: cada site leva só o que usa. A licença se relê no ato da instalação; se mudou, o
> pacote volta à regra da seção 9.
>
> | Para quê | Pacote | Licença (08.11.2026) | O cuidado |
> |---|---|---|---|
> | A base, os testes e os módulos | A pilha da seção 1; `playwright`, `@playwright/test` 1.64.0 e `@axe-core/playwright` 4.13.0; com o formulário ou a Agenda, `nodemailer` 10.0.13 e `mysql2` 3.24.5 | — | Aprovados em 08.10.2026 |
> | O movimento de interface | `motion` | MIT | `MotionConfig reducedMotion="user"` |
> | A coreografia e a rolagem ligada | `gsap` e `@gsap/react` | "Standard 'no charge' license", da Webflow | Nunca num editor visual de animação entregue ao cliente; o aviso de licença fica no código e na página de créditos |
> | A rolagem com inércia | `lenis`, 1.3.26 ou mais | MIT | `09-movimento.md`, seção 15.3 |
> | O 3D | `three`, `@react-three/fiber`, `@react-three/drei` | MIT | `09-movimento.md`, seção 7; o Draco do próprio domínio; o React Three Fiber pede `react >=19 <19.4` |
> | O pós-processamento do 3D | `postprocessing`, `@react-three/postprocessing` | Zlib; MIT | O `postprocessing` aceita `three` até a 0.187 |
> | A animação interativa | `@rive-app/react-webgl2` ou `@rive-app/react-canvas-lite` | MIT | O WASM do próprio domínio; o arquivo sem a tela de abertura pede o Rive Cadet |
> | A animação vetorial | `@lottiefiles/dotlottie-react` ou `lottie-web` | MIT | O WASM do próprio domínio; o arquivo pela Lottie Simple License |
> | A otimização dos modelos | `@gltf-transform/cli`, só em `devDependencies` | MIT | Fora do pacote final |
>
> **Fora da lista, pela licença ou pela manutenção** (08.11.2026): o runtime do Spline (sem licença escrita), o Unicorn
> Studio (comercial só no plano pago), o Motion+ (pago) e o `split-type` (parado desde 2023; o SplitText do GSAP o
> substitui).

**Motivo.** O condutor liberou "acrescentar dependências à lista aprovada" (08.11.2026). A lista não existia num lugar
só (seção 4.5), e cada lugar repetia um recorte. As versões e as licenças são as do npm em 08.11.2026 (seção 4.5) [F].

### M-14 · As dependências e a instalação: a lista aprovada é o pedido

**Motivo.** O condutor liberou, em 08.11.2026, "instalar programas e acrescentar dependências à lista aprovada". As regras
de "pedido explícito" continuam para o que está fora da lista; o que está nela entra sem novo pedido, registrado.

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `CLAUDE.md`:16 | "Qualquer outra segue `esteira/13-tecnologia-e-estrutura.md`, seção 9." | Alterar | "Os pacotes de movimento e de 3D da lista aprovada (`esteira/13-tecnologia-e-estrutura.md`, seção 10.0, aprovados pelo condutor em 08.11.2026) entram sem novo pedido, quando o roteiro de movimento os pede. Qualquer outra segue a seção 9 do mesmo documento." |
| `claude/novo-site.md`:16 | "- **O que é da máquina, o usuário instala.** O Claude Code nunca instala programa na máquina." | Alterar | "- **O que é da máquina:** os programas da lista de instalação (`producao/claude/ferramental.md`, seção 1.1) o Claude Code instala, com o comando mostrado antes e registrado no "Estado" (liberado pelo condutor em 08.11.2026). O que pede conta, compra ou senha, o usuário instala." |
| `claude/novo-site.md`:71 | "- instalar programa na máquina: o usuário instala, pelo comando que você dá;" | Alterar | "- instalar programa fora da lista de instalação, ou que peça conta, compra ou senha;" |
| `claude/novo-site.md`:74 | "- dependência fora das do kit." | Alterar | "- dependência fora da lista aprovada (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 10.0)." |
| `README.md`:30 | "Ele nunca instala programa na máquina por conta própria, e commit, push e publicação, só com o seu pedido." | Alterar | "Ele instala só os programas da lista de instalação, com o comando mostrado; commit, push e publicação, só com o seu pedido." |
| `esteira/modelos/claude-do-projeto.md`:110 | "o Claude Code nunca instala programa na máquina por conta própria." | Alterar | "o Claude Code instala só os programas da lista de instalação (`producao/claude/ferramental.md`, seção 1.1), com o comando registrado." |
| `esteira/modelos/claude-do-projeto.md`:45 | "  Qualquer outra dependência pede autorização, pela regra de `producao/esteira/13-tecnologia-e-estrutura.md`, seção 9." | Alterar | "  - os pacotes de movimento e de 3D da lista aprovada (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 10.0), quando o roteiro de movimento os pede.<br><br>  Qualquer outra dependência pede autorização, pela regra da seção 9 do mesmo documento." |
| `esteira/00-principios.md`:157 | "nenhuma dependência sem pedido explícito." | Alterar | "nenhuma dependência fora da lista aprovada sem pedido explícito (`13-tecnologia-e-estrutura.md`, seção 10.0)." |
| `esteira/00-principios.md`:174 | "- **Regra.** Commit, push, dependência nova e publicação só com pedido explícito." | Alterar | "- **Regra.** Commit, push, dependência fora da lista aprovada e publicação só com pedido explícito." |
| `esteira/13-tecnologia-e-estrutura.md`:950 | "**Num site de cliente,** a tecnologia nova entra primeiro num site de exemplo, onde se mede sem risco." | Alterar | "**Num site de cliente,** a tecnologia fora da lista entra pelo protótipo de risco do próprio projeto (`../01-roteiro-da-sessao.md`, etapa N5), onde se mede antes do resto do site." |
| `esteira/13-tecnologia-e-estrutura.md`:1014 | "1. **Regra:** dependência nova no repositório só com **pedido explícito** do usuário, e com a razão em `decisoes.md`." | Alterar | "1. **Regra:** dependência fora da lista aprovada (seção 10.0) só com **pedido explícito** do usuário; toda dependência, da lista ou não, com a razão em `decisoes.md`." |
| `04-construcao.md`:110 | "3. **Sem `cn`, sem biblioteca nova.**" | Alterar | "3. **Sem `cn`, e sem biblioteca fora da lista aprovada** (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 10.0)." |
| `04-construcao.md`:175 | "**Qualquer outra** pede autorização antes de instalar" | Alterar | "Os pacotes de movimento e de 3D da lista aprovada (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 10.0) entram quando o roteiro de movimento os pede. **Qualquer outra** pede autorização antes de instalar" |
| `claude/prompt-modelo.md`:21 | "nenhuma abstração antes de três usos e nenhuma dependência sem pedido" | Alterar | "nenhuma abstração antes de três usos e nenhuma dependência fora da lista aprovada sem pedido" |
| `componentes/README.md`:52 | "Pacote fora da pilha é **dependência nova**: pede autorização do usuário" | Alterar | "Pacote fora da pilha e fora da lista aprovada (`../esteira/13-tecnologia-e-estrutura.md`, seção 10.0) é **dependência nova**: pede autorização do usuário" |
| `esteira/01-processo.md`:257 | "\| Dependência nova necessária \| Pedir autorização (`13-tecnologia-e-estrutura.md`, seção 9) \|" | Alterar | "\| Dependência fora da lista aprovada \| Pedir autorização (`13-tecnologia-e-estrutura.md`, seção 9) \|" |
| `claude/ferramental.md`:151 | "manda entrada animada em toda seção e cenas presas à rolagem com GSAP e Lenis (contra `09`, seção 5);" | Alterar | "manda entrada animada em toda seção (contra `09`, seção 5, item 13);" |
| `claude/ferramental.md`, depois da seção 1 | — | Acrescentar | "### 1.1 · A lista de instalação (DECIDIDO em 08.11.2026, pelo condutor)<br><br>O Claude Code instala, com o comando mostrado antes e registrado no "Estado": `brew install --cask blender` (o 3D: modelar, renderizar, exportar o `.glb`). Pede o usuário, por exigir conta ou compra: o Rive (`brew install --cask rive`), o Spline (`brew install --cask spline`), o Principle (`brew install --cask principle`), a Creative Cloud com o Substance 3D (`brew install --cask adobe-creative-cloud`) e o Keyshape (Mac App Store). A lista cresce pela regra da seção 1." |

### M-15 · O catálogo anti-IA: de veto a sinal que se justifica

**Motivo.** O próprio kit reconhece que o catálogo "só diz o que não fazer" (`11-anti-ia.md`, linha 451) [F], e o
diagnóstico mostrou o efeito: as rodadas tiraram em vez de criar. A seção 6 do mesmo documento já tem o critério certo (as
cinco perguntas: sai da matéria da marca, tem função, está executado no nível, é um sistema, é deste site) [F]. A mudança
estende esse critério a toda marca e põe ao lado a ausência de acabamento como reprovação.

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/11-anti-ia.md`:115 | "\| **Porta** \| **Nenhuma escolha por omissão sem motivo escrito** (passo 3) \| **Nenhuma marca de IA de peso alto** (passo 6) \|" | Alterar | "\| **Porta** \| **Nenhuma escolha por omissão sem motivo escrito** (passo 3) \| **Nenhuma marca por omissão:** a marca que passa nas cinco perguntas da seção 6 é acabamento; a que falha, reprova. **E nenhuma camada do acabamento faltando** (seção 5.10) \|" |
| `esteira/11-anti-ia.md`, no alto da seção 5 | — | Acrescentar | "**Como se usa este catálogo** (desde 08.11.2026). Cada marca é um sinal a justificar, não um veto: o recurso da lista entra quando a direção de arte o escolhe pela marca e ele passa nas cinco perguntas da seção 6. O crítico que acha uma marca pergunta se ela é por omissão; se não é, pergunta se está no nível. Tirar não é a correção padrão: a correção é elevar (a escala, o acabamento, a matéria) ou trocar pelo que a marca pede." |
| `esteira/04-direcao-de-arte.md`:269 | "## 5. O que nunca entra numa identidade de cliente" | Alterar | "## 5. O que não entra por omissão numa identidade de cliente" |
| `esteira/04-direcao-de-arte.md`, logo abaixo do título da seção 5 | — | Acrescentar | "**Vedados de fato:** a paleta do Atlas e a imagem que engana sobre o cliente (`00-principios.md`, princípio 1). **O resto da tabela** entra quando a direção o escolhe pela marca, com o motivo escrito e as cinco perguntas de `11-anti-ia.md`, seção 6." |
| `esteira/09-movimento.md`:185 | "**Nunca destacar uma palavra do título** (tarja, onda ou itálico): está entre as marcas mais comuns de página gerada (`11-anti-ia.md`)." | Alterar | "**Destacar uma palavra do título, nunca por omissão** (tarja, onda ou itálico): está entre as marcas mais comuns de página gerada (`11-anti-ia.md`). Entra quando a palavra é o conceito da marca e o gesto sai da matéria dela." |
| `esteira/09-movimento.md`:291 | "- Faixa que rola sem fim." | Alterar | "- Faixa que rola sem fim, por omissão (com o motivo da marca, a pausa e a parada sob o ponteiro, entra)." |

### M-16 · O crédito obrigatório não tira um ativo do site

**Motivo.** A CC BY permite o uso comercial com o crédito [F, licença Creative Commons, via os termos citados na seção 5].
Pôr o crédito numa página de créditos do site cumpre a licença sem pesar a página [I]. O "Fora" fica para o que a licença
proíbe de fato (o não comercial, o sem derivados, o GPL no código).

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `componentes/README.md`:103 | "pago, sem licença, crédito obrigatório no site ou origem duvidosa" | Alterar | "pago, sem licença ou origem duvidosa. O crédito obrigatório (CC BY) não tira o ativo: ele vai à página de créditos do site, com o autor, a obra, a licença e o vínculo" |
| `componentes/README.md`:230 | "- **Arquivos da comunidade do Rive** — CC BY (crédito obrigatório); o plano gratuito exporta com tela de abertura" | Alterar | "- **Arquivos da comunidade do Rive** — CC BY: entram com o crédito na página de créditos; o plano gratuito do editor exporta com tela de abertura (o Cadet é do condutor)" |
| `esteira/13-tecnologia-e-estrutura.md`:1000 | "\| Sem caso. Os arquivos da comunidade ficam fora (o crédito) \|" | Alterar | "\| Na lista aprovada (seção 10.0). Os arquivos da comunidade entram com o crédito na página de créditos \|" |
| `esteira/14-funcionalidades/01-base-de-todo-site.md` (a seção das páginas legais) | — | Acrescentar | "**A página de créditos,** quando o site usa ativo com crédito obrigatório (CC BY) ou fonte que o pede: o autor, a obra, a licença e o vínculo de cada um, em `conteudo/legal.ts`, ligada no rodapé ao lado da declaração de acessibilidade. Não conta no limite de páginas, como as legais." |

### M-17 · A forma, a tipografia, o espaço e a grade: da direção, não da preferência do Atlas

**Motivo.** Os cantos arredondados, o espaço "sem colchetes" e o "nenhum degradê decorativo, nenhuma sombra pesada" vieram
das Diretrizes de Design Premium (ata V.1) e das preferências do usuário para o site do Atlas [F]. A própria ata diz que,
nos sites de cliente, "fonte, paleta, degradês, texturas e sombras seguem a identidade de cada marca" [F]. A caixa
centrada da receita virou o leiaute de toda cena, no diagnóstico de 08.11.2026 [F]. O texto do outro estudo paralelo
(a paleta e a composição) prevalece no detalhe; aqui fica só a retirada dos limitadores.

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/06-cor-forma-e-superficie.md`:157 | "**Regra.** **Cantos arredondados** por preferência do usuário (03.10.2026: "priorizar arredondamentos na interface") — RATIFICADO:" | Alterar | "**Regra.** **A forma vem da direção de arte de cada marca** (desde 08.11.2026): o canto vivo, o arredondado, o chanfro ou a mistura com hierarquia. A preferência do usuário de 03.10.2026 ("priorizar arredondamentos na interface") vale para o site do Atlas. Em qualquer forma:" |
| `03-da-identidade-ao-codigo.md`:105 | "- **Cantos arredondados** por preferência do usuário (03.10.2026):" | Alterar | "- **Os cantos da direção de arte** (o exemplo abaixo é o arredondado):" |
| `esteira/04-direcao-de-arte.md`:258 | "- **Preferência do usuário** (03.10.2026): cantos arredondados — pílula nos botões, raio nos cartões, nas faixas e nas marcações." | Alterar | "- **A forma da marca:** a da direção de arte; o arredondado do site do Atlas (03.10.2026) não é o padrão dos clientes." |
| `esteira/nichos/nutricao.md`:146 | "Cantos arredondados (preferência do usuário, RATIFICADO): pílula no botão, raio no cartão." | Alterar | "A forma da direção de arte (o arredondado é o ponto de partida do nicho, não a regra)." |
| `03-da-identidade-ao-codigo.md`:59 a 61 | "- cor nova para "dar vida";", "- degradê decorativo;", "- sombra pesada (`producao/esteira/06-cor-forma-e-superficie.md`, seções 7 a 9)." | Alterar | "- cor nova sem aviso ao condutor;" e, abaixo da lista: "O degradê, a sombra e a textura são da direção de arte: entram com a direção da luz e o token com nome de função." |
| `esteira/00-principios.md`:185 | "  3. **Fundos limpos, bordas sutis, nenhum degradê decorativo novo e nenhuma sombra pesada.**" | Alterar | "  3. **No site do Atlas, fundos limpos e bordas sutis, sem degradê decorativo novo nem sombra pesada; nos sites de marca, a superfície da direção de arte** (a ata v3.0, V.1: "fonte, paleta, degradês, texturas e sombras seguem a identidade de cada marca")." |
| `esteira/00-principios.md`:184 | "  2. **Espaço na escala do Tailwind,** em múltiplos de 4 px e sem colchetes (`07-composicao.md`, seção 3)." | Alterar | "  2. **Espaço em tokens,** em múltiplos de 4 px, com os espaços fluidos (`clamp`) da direção declarados como tokens no `@theme`, nunca escritos à mão em cada componente (`07-composicao.md`, seção 3)." |
| `03-da-identidade-ao-codigo.md`:112 | "**Toda seção nova usa `envelope`,** e não `px-6`." | Alterar | "**O recuo lateral é o `envelope`,** e não `px-6`; a cena se compõe na grade editorial de 12 colunas, e a imagem e o objeto podem sangrar, atravessar a grade e sobrepor o texto." |
| `04-construcao.md`:53 (a receita de página nova) | `<section className="envelope mx-auto max-w-pagina pt-14 pb-10 md:pt-20">` | Alterar | A receita parte da grade da direção (o componente da grade editorial, quando a base o tiver; até lá, `grid grid-cols-1 lg:grid-cols-12` no `envelope`, com a sangria fora dele), e o comentário diz: "a composição é a do design aprovado da página; esta é só a casca das funções". |
| `esteira/05-tipografia.md`:59 | "1. **No máximo duas famílias, cada uma com um papel fixo:**" | Alterar | "1. **Duas famílias por padrão, cada uma com um papel fixo:**" |
| `esteira/05-tipografia.md`:63 | "   - **Uma terceira família, de dados, não entra:**" | Alterar | "   - **Uma terceira família entra com papel e motivo** (a mono de dado e de medida, a caligráfica de assinatura), escrita no `identidade.md`; a decisão de 07.10.2026 ("no máximo duas famílias") vale para o site do Atlas:" |
| `03-da-identidade-ao-codigo.md`:80 | "   - no máximo duas famílias;" | Alterar | "   - duas famílias por padrão; a terceira, com papel e motivo;" |
| `esteira/05-tipografia.md`:76 | "- **[E]** pode partir da tipografia do sistema do nicho, ajustada à marca;" | Alterar | "- **[E] [P] [C]** têm a tipografia escolhida para a marca, na direção de arte;" |
| `esteira/07-composicao.md`:85 e 86 | "- **no máximo dois elementos grandes**;" e "- **no máximo três tamanhos de tipo**." | Alterar | "- **dois elementos grandes, por tela, como ponto de partida**;" e "- **três tamanhos de tipo por tela, como ponto de partida** (a régua não reprova; o crítico confere a hierarquia)." |
| `esteira/07-composicao.md`:95 | "- **Simetria nas peças paralelas** (pedido do usuário de 02.10.2026, "simetria maior";" | Alterar | "- **Simetria nas peças paralelas, salvo a assimetria decidida na direção** (pedido do usuário de 02.10.2026, "simetria maior";" |
| `esteira/19-o-padrao-atlas.md`:145 | "6. **De cinco a nove cenas** na página inicial; no celular, no máximo 16 telas (a régua avisa)." | Alterar | "6. **De cinco a nove cenas** na página inicial, como ponto de partida; no celular, a régua avisa acima de 16 telas." |
| `esteira/04-direcao-de-arte.md`:32 | "\| Ponto de partida \| O **sistema do nicho** (`nichos/<nicho>.md`, direção de arte) \| O sistema do nicho como referência, nunca como resultado \| Idem \|" | Alterar | "\| Ponto de partida \| A marca do cliente, as referências premiadas e o sistema do nicho como referência \| Idem \| Idem \|" |
| `esteira/04-direcao-de-arte.md`:36 | "\| Painéis de estilo \| Um: o sistema do nicho ajustado \| Dois ou três \| Dois ou três \|" | Alterar | "\| Direções apresentadas \| Duas \| Duas ou três \| Três \|" |
| `esteira/04-direcao-de-arte.md`:38 | "\| Tipografia \| Do sistema do nicho, ou uma escolha do briefing \| Escolhida para a marca, com licença conferida \| Idem \|" | Alterar | "\| Tipografia \| Escolhida para a marca, com licença conferida \| Idem \| Idem \|" |
| `esteira/04-direcao-de-arte.md`:131 | "- **[E]:** um, o sistema do nicho ajustado." | Alterar | "- **[E]:** dois." |
| `esteira/01-processo.md`:119 | "     - **[E]:** um, que é o sistema do nicho ajustado à marca." | Alterar | "     - **[E]:** dois, cada um com a capa desenhada." |
| `esteira/03-planos.md`:56 | "\| **Direção de arte** \| O **sistema do nicho** (paleta, tipografia e forma estudadas para o ramo), ajustado à marca do cliente \|" | Alterar | "\| **Direção de arte** \| **Própria,** a partir da marca e das referências, com duas direções apresentadas e a página inicial desenhada \|" |

### M-18 · O tempo da direção de arte

**Motivo.** A direção de arte tinha de uma a seis horas de sócio, e de duas a três horas no relógio das 24 horas [F]. A
diretriz a põe como a etapa de maior esforço. As horas e o prazo são estimativas do kit (marcadas "a medir"); o preço e a
definição do rascunho são dos sócios (seção 7) [I].

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/03-planos.md`:142 | "- direção de arte em 1 h;" | Alterar | "- imersão e direção de arte em 6 a 10 h (a maior parcela; a medir no próximo cliente);" |
| `esteira/03-planos.md`:229 | "- direção de arte em 2 a 3 h;" | Alterar | "- imersão e direção de arte em 10 a 16 h (a medir);" |
| `esteira/03-planos.md`:312 | "- direção de arte em 4 a 6 h;" | Alterar | "- imersão e direção de arte em 16 a 30 h (a medir);" |
| `esteira/01-processo.md`:236 | "\| H+3 a H+4 \| Aprovação da direção de arte (identidade.md) \| Matheus Castro Oliveira de Luna Garcia \|" | Alterar | Pela opção que os sócios escolherem (seção 7.4 deste estudo). Na opção A: "\| H+3 a H+20 \| Imersão, estratégia e as direções de arte, em PDF e imagens \| Claude Code e o condutor \|" e "\| H+20 a H+24 \| A apresentação das direções ao condutor e o envio ao cliente \| Matheus Castro Oliveira de Luna Garcia; Gabriel Ribeiro Ota Yida \|" |
| `01-roteiro-da-sessao.md`:228 | "\| H+3 a H+4 \| 4 (aprovação) \| A identidade aprovada \|" | Alterar | Idem, pela opção dos sócios |

### M-19 · O roteiro novo: a direção desenhada e aprovada antes do código

**Motivo.** A seção 6: os estudos de caso dos premiados põem a imersão, a história e a direção visual antes das telas, e
as telas e o movimento antes do código [F]; o kit aprovava a base repintada por capturas e desenhava o leiaute em ASCII
[F]. A diretriz do condutor pede a direção em PDF e imagens antes de programar, e a mesa inteira antes do celular [F].

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `01-roteiro-da-sessao.md`, etapa 4 (linhas 76 a 94) | "### Etapa 4 · Direção de arte — `/direcao-de-arte`" e o bloco inteiro | Alterar | As etapas N1 a N5 da seção 6.5 deste estudo, como estão, com os comandos `/imersao`, `/direcao-de-arte` (N2 e N3), `/telas` (N4) e `/prototipo` (N5) e, em cada uma, a linha "**Pare e pergunte:** sempre, para a aprovação do condutor. Nenhum componente novo antes da aprovação da N4." |
| `01-roteiro-da-sessao.md`:84 | "cada cena com a composição em esboço, o valor do fundo, o evento tipográfico, a imagem e o efeito" | Alterar | "cada cena com a composição desenhada (o quadro a 1440 px e a densidade 2), o valor do fundo, o evento tipográfico, a imagem, o efeito e o roteiro de movimento" |
| `01-roteiro-da-sessao.md`:91 | "  5. **As capturas a 1440 px** da página inicial com a identidade nova (`node ferramentas/fotografar.mjs`), para aprovar." | Retirar | — (aprova-se o design, etapa N4) |
| `01-roteiro-da-sessao.md`:92 | "Abra o arquivo do Figma do cliente, ou crie um (`create_new_file`, com o nome da pasta do site), e leve a ele os painéis de estilo e a página inicial com a identidade nova, a 1440 px, como telas." | Alterar | "Abra o arquivo do Figma do cliente, ou crie um (`create_new_file`, com o nome da pasta do site), e leve a ele as direções da etapa N3 e as telas da N4, antes do código; o PDF e as imagens em `material/direcao/` são a apresentação ao condutor." |
| `01-roteiro-da-sessao.md`:123 | "  4. **As fotos:** por `preparar-fotos`, com o `alt` em `conteudo/`; sem foto, os substitutos (`producao/esteira/08-imagem-e-fotografia.md`)." | Alterar | "  4. **As fotos,** já inventariadas na imersão (N1) e usadas no design: o preparo por `preparar-fotos`, com o `alt` em `conteudo/`." |
| `01-roteiro-da-sessao.md`, etapa 6, passe 1, item 1 (linha 117) | "1. **As páginas** do roteiro, no nível de site premiado" | Alterar | "1. **As páginas, pelo design aprovado na N4,** cena a cena, com a captura de cada cena ao lado da tela aprovada, no nível de site premiado" |
| `01-roteiro-da-sessao.md`, etapa 6, passe 2, item 1 (linha 130) | "  1. **A tabela "O premium no celular"** do `identidade.md`" | Alterar | "  1. **As telas do celular desenhadas** (a 390 px, cada cena recomposta) e a tabela "O premium no celular" do `identidade.md`, aprovadas pelo condutor antes do código" |
| `01-roteiro-da-sessao.md`, etapa 7, a tabela da porta do rascunho | — | Acrescentar a linha | "\| 10 \| A nota do júri dada pelo crítico de fora (design, usabilidade, criatividade, conteúdo; as seis categorias do Developer Award), com a meta de 7,5 na média ponderada e nenhum critério abaixo de 7 \| `producao/esteira/19-o-padrao-atlas.md`, seção 8.5 \|" |
| `esteira/01-processo.md`:116 | "  4. **O plano de design:** 4 a 6 cores nomeadas pela função, os tipos e os papéis deles, o conceito de leiaute em uma frase com um esboço em ASCII, os princípios." | Alterar | "  4. **As direções de arte,** duas ou três, em PDF e imagens: o conceito numa frase, o painel (os tipos com a escala, a paleta com a proporção, a forma, a textura, o botão, o tratamento da foto), o quadro da capa na mesa e a direção do movimento e do 3D (a etapa N3 de `../01-roteiro-da-sessao.md`)." |
| `esteira/01-processo.md`:123 | "- **Sai:** `identidade.md` preenchido e aprovado, com as capturas da mesa (1440 px); a do celular vem no passe dele, na etapa 6 (`00-principios.md`, seção 5)." | Alterar | "- **Sai:** a direção escolhida pelo condutor, o `identidade.md` preenchido e as telas da mesa desenhadas e aprovadas, antes do código; as do celular vêm no passe dele, também desenhadas antes do código (`00-principios.md`, seção 5)." |
| `esteira/01-processo.md`:68 | "  2. **Rascunho em 24 horas:** com textos e fotografias reais, entregue por link (etapa 8)." | Alterar | Pela opção dos sócios (seção 7.4 deste estudo). Na opção A: "  2. **A primeira proposta visual em 24 horas:** as direções de arte do site, com a capa e as cenas principais, em PDF e imagens, entregues por link; o site navegável vem no prazo da publicação." |
| `03-da-identidade-ao-codigo.md`:25 | "A base de fábrica serve de bancada para os tokens: a identidade nova se vê nas páginas de exemplo antes de o conteúdo mudar." | Alterar | "A base de fábrica serve de bancada para conferir os tokens, nunca para aprovar a direção: a aprovação é a das telas desenhadas (`producao/01-roteiro-da-sessao.md`, etapa N4)." |
| `03-da-identidade-ao-codigo.md`:170 | "O comando grava as páginas inteiras a 390 e a 1440 px, com movimento reduzido, em `material/capturas/`" | Alterar | "O comando grava as páginas inteiras a 390 e a 1440 px, com movimento normal e a densidade 2 na mesa (com `--reduzido`, a versão reduzida), em `material/capturas/`" |
| `esteira/04-direcao-de-arte.md`:103 | "\| **Leiaute** \| O conceito numa frase, com um esboço em ASCII da capa no celular e na mesa, e a regra de alinhamento (esquerda por padrão; centralizado só em bloco de até três linhas) \|" | Alterar | "\| **Leiaute** \| O conceito numa frase e a composição desenhada: o quadro da capa e de cada cena, na mesa (1440 px, densidade 2) e depois no celular, com a grade, a escala e a regra de alinhamento \|" |
| `claude/commands/direcao-de-arte.md`:22 | "   - o plano de design (4 a 6 cores por função, os tipos e os papéis deles, o leiaute em uma frase com esboço ASCII, os princípios);" | Alterar | "   - as duas ou três direções, em PDF e imagens (o conceito, o painel, o quadro da capa a 1440 px e densidade 2, a direção do movimento e do 3D), em `material/direcao/`;" |
| `claude/commands/direcao-de-arte.md`:35 | "mostre as capturas de 1440 px da página inicial com a identidade nova." | Alterar | "confira os tokens na base; a aprovação é a do PDF das direções e, depois, a das telas." |
| `esteira/modelos/identidade.md`:146 | "[o esboço ASCII de cada cena, na mesa e no celular]" | Alterar | "[a imagem de cada cena, na mesa e no celular, do design aprovado, com o caminho em `material/direcao/`]" |
| `esteira/modelos/identidade.md`, depois da tabela do roteiro de cenas | — | Acrescentar | "### O roteiro de movimento<br><br>\| Cena \| O que se move \| O gatilho \| A técnica \| A duração e a curva \| No toque \| Com movimento reduzido \| O que a pausa para \|<br>\|---\|---\|---\|---\|---\|---\|---\|---\|<br>\| 1 · Capa \| \| \| \| \| \| \| \|" |
| `esteira/nichos/nutricao.md`:208 | "Antes do primeiro cliente, achar uma referência de nutricionista brasileira de consultório e registrá-la aqui" | Alterar | "Em cada cliente, de três a cinco referências premiadas do nicho e de fora dele, com as notas do júri, entram na imersão (`../../01-roteiro-da-sessao.md`, etapa N1); as do site da Andreia Meireles (Heva Health, Q Psychology, Twofold, Renate Rechner, Maxima Therapy) são o ponto de partida" |

**A numeração** [I]: as etapas N1 a N5 entram no lugar da etapa 4 de hoje; as N6 a N9 ficam dentro das etapas 6 e 7, pelas linhas acima; os números de 2 a 13 não mudam, para não quebrar os comandos nem o "Estado" dos sites em curso. **Os comandos novos** [I]: `/imersao`, `/telas` e `/prototipo` entram em `claude/commands/`, no formato dos dez de hoje, e o
`/proxima-etapa` passa a conhecer as etapas N1 a N9. O texto deles é o das etapas da seção 6.5.

### M-20 · A avaliação: o crítico que acrescenta, as capturas que veem

**Motivo.** O crítico instruído a ser "duro" e a não elogiar, com capturas a 1× e em JPEG 70, só podia mandar tirar e não
via nitidez nem movimento [F, pelo diagnóstico]. O júri do Awwwards é a régua (seção 6.2).

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/19-o-padrao-atlas.md`:443 | "**Regra.** Cada passe (a mesa, depois o celular) tem **no mínimo três rodadas de lapidação** depois de construído." | Alterar | "**Regra.** Cada passe (a mesa, depois o celular) tem **as rodadas de polimento que a distância até o design aprovado pedir** (no mínimo duas), cada uma com uma lista do que acrescentar e do que elevar, e não só do que corrigir." |
| `esteira/19-o-padrao-atlas.md`:447 | "4. **As dez maiores distâncias,** ordenadas pelo peso, cada uma com a camada do piso e a seção deste documento." | Alterar | "4. **As dez maiores distâncias até o design aprovado e até as referências da direção,** ordenadas pelo peso, cada uma com o que acrescentar ou elevar; tirar só quando o elemento contradiz a direção." |
| `esteira/19-o-padrao-atlas.md`:469 a 477 (o pedido para copiar, inteiro; o texto do arquivo quebra as linhas) | Da linha 469, "Você é diretor de arte de um estúdio premiado e não participou desta construção. Compare as capturas do site em", até a 477, "da vitrine. Não elogie."; na 476, "Seja específico (a cena, o componente, o valor) e duro: o cliente paga pelo nível" | Alterar o pedido inteiro | "Você é diretor de arte de um estúdio premiado e não participou desta construção. Compare as capturas do site em <pasta> (a 1440 px com densidade 2, em PNG, e os vídeos dos momentos) com o design aprovado em <pasta da direção> e com as referências premiadas da direção em <pasta das referências>. Leia producao/esteira/19-o-padrao-atlas.md, producao/esteira/11-anti-ia.md (seções 5 e 6), producao/esteira/20-repeticao-dentro-do-site.md (seções 2 e 3) e o identidade.md. Dê a nota de 1 a 10 em design, usabilidade, criatividade e conteúdo, como o júri do Awwwards (pesos de 40, 30, 20 e 10%), e nas seis categorias do Developer Award. Depois, em ordem de peso: o que manter, porque sustenta o site; o que acrescentar ou elevar, em cada uma das sete camadas do acabamento, com a referência que o mostra; o que se repete em série dentro do site, com a contagem por página; e o que tirar, só quando contradiz o design aprovado ou a norma. Seja específico (a cena, o componente, o valor) e exigente: o cliente paga pelo nível dos premiados." |
| `qualidade/11-design-e-anti-ia.md`:65 | "Mesa: 1440 × 900 a 1×" e "Formato: JPEG, com qualidade 70 na página inteira e 82 na primeira tela." | Alterar | "Mesa: 1440 × 900 a 2× (a tela Retina)" e "Formato: PNG. Os momentos de movimento, em vídeo a 60 quadros (a gravação do Playwright), com a primeira tela, a rolagem de cada cena e o hover da ação." |
| `base/ferramentas/fotografar.mjs`:57 (código) | `reducedMotion: MOVIMENTO ? "no-preference" : "reduce"` e o contexto sem `deviceScaleFactor` | Alterar | O padrão passa a ser o movimento normal e a densidade 2 na mesa (`deviceScaleFactor: 2`); a captura com movimento reduzido vira a opção `--reduzido`, para a conferência da versão reduzida |
| `01-roteiro-da-sessao.md`:126 | "7. **As rodadas de lapidação** (`producao/esteira/19-o-padrao-atlas.md`, seção 8.4): no mínimo três." | Alterar | "7. **As rodadas de polimento** (`producao/esteira/19-o-padrao-atlas.md`, seção 8.4), contra o design aprovado e as referências da direção, com o crítico que diz o que manter, acrescentar e tirar." |

### M-21 · A imagem: as frases curtas remetem à regra inteira

**Motivo.** A regra de `08-imagem-e-fotografia.md` já tem a exceção da imagem ilustrativa marcada, do condutor (04.11.2026)
[F], mas as frases curtas espalhadas pelo kit ("nunca banco de imagens nem IA") a apagam. O ativo licenciado que não
representa o cliente (a textura, o material, o modelo 3D, a ilustração licenciada) não é foto de banco e não engana [I]; a
imagem que representa o cliente, o lugar, a pessoa ou o resultado continua só real. O estudo paralelo da imagem prevalece
no detalhe.

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/00-principios.md`:15 | "  - nenhuma foto de banco de imagens nem imagem gerada por IA (a imagem de IA, vedada desde 12.09.2026; o banco de imagens, pelo contexto de nichos de 30.09.2026);" | Alterar | "  - nenhuma imagem que represente o cliente (a pessoa, o lugar, o serviço, o resultado) sem ser real: nem foto de banco nem imagem de IA (a IA, vedada desde 12.09.2026; o banco, desde 30.09.2026). A imagem ilustrativa marcada (04.11.2026) e o ativo licenciado que não representa o cliente (textura, material, modelo 3D, ilustração) seguem `08-imagem-e-fotografia.md`, seção 2;" |
| `esteira/01-processo.md`:255 | "nunca banco de imagens nem IA" | Alterar | "nunca foto de banco nem imagem de IA que represente o cliente (`08-imagem-e-fotografia.md`, seção 2)" |
| `04-construcao.md`:154 | "   - nunca banco de imagens nem IA;" | Alterar | "   - nunca foto de banco nem imagem de IA que represente o cliente (`producao/esteira/08-imagem-e-fotografia.md`, seção 2);" |
| `claude/novo-site.md`:77 | "- foto de banco nem gerada por IA;" | Alterar | "- foto de banco nem imagem de IA que represente o cliente (`producao/esteira/08-imagem-e-fotografia.md`, seção 2);" |
| `claude/commands/construir.md`:31 | "nunca banco de imagens nem IA." | Alterar | "nunca foto de banco nem imagem de IA que represente o cliente (`producao/esteira/08-imagem-e-fotografia.md`, seção 2)." |
| `claude/ferramental.md`:26 | "  - imagem gerada por IA ou foto de banco;" | Alterar | "  - ferramenta que gere imagem de IA ou sirva foto de banco para representar o cliente;" |

### M-22 · As referências como fonte da direção

**Motivo.** A diretriz de 08.11.2026: "as referências são fonte da direção (Awwwards e todo o repertório de inspiração)".
O risco que o kit citava (a fixação, o efeito moodboard) se trata com o método, não com o veto: várias referências, de
fora e de dentro do nicho, lidas pelo que fazem, e nunca uma copiada [I]. O estudo paralelo da direção de arte
prevalece no detalhe.

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/04-direcao-de-arte.md`:80 | "**Objetivo.** As referências de sites premiados calibram o **ofício** (`12-inspiracao-e-referencias.md`), mas não são fonte da direção." | Alterar | "**Objetivo.** As referências de sites premiados são fonte da direção, junto com o mundo físico do cliente (decisão do condutor de 08.11.2026): de três a cinco do nicho e de fora dele, com as notas do júri, lidas pelo que fazem (a composição, a escala, a luz, o movimento). O que se veda é a cópia de um site." |
| `esteira/12-inspiracao-e-referencias.md`:19 | "**Regra.** As referências premiadas **calibram o ofício** — o nível de acabamento, de escala, de fotografia, de movimento —, **nunca a direção**." | Alterar | "**Regra.** As referências premiadas **são fonte da direção e calibram o ofício** — a composição, o nível de acabamento, de escala, de fotografia, de movimento —, **nunca o molde de um site só**." |
| `esteira/12-inspiracao-e-referencias.md`:37 | "Só para calibrar o ofício, nunca como fonte da direção: o "efeito moodboard" (seção 1) [FU]" | Alterar | "Fonte da direção, com várias referências lidas juntas, contra o "efeito moodboard" (seção 1) [FU]" |
| `esteira/19-o-padrao-atlas.md`:185 | "Eles calibram o ofício, nunca a direção (`12-inspiracao-e-referencias.md`): a identidade continua saindo do assunto do cliente." | Alterar | "Eles são fonte da direção e calibram o ofício (`12-inspiracao-e-referencias.md`); a identidade sai do assunto do cliente lido com eles." |
| `esteira/09-movimento.md`:367 | "**As referências ensinam o nível, nunca a forma**" | Alterar | "**As referências ensinam o nível e a direção; a forma de um site do Atlas não se copia em outro**" |
| `esteira/modelos/claude-do-projeto.md`:68 | "as referências ensinam a técnica e nunca a forma" | Alterar | "as referências são fonte da direção, e nenhum site se copia" |
| `claude/prompt-modelo.md`:50 | "nunca de catálogo." | Alterar | "e das referências premiadas da direção; nunca de catálogo." |

### M-23 · As Core Web Vitals como meta que avisa

**Motivo.** O júri de desenvolvimento do Awwwards lê o desempenho, e o Google usa os limiares "bons" das Core Web Vitals
(seção 4.3) [F]. A regra nova não reprova pela meta (a porta continua sendo a barreira e os quadros); ela avisa, como no
site do Atlas.

| Onde | Texto atual | Ação | Texto novo |
|---|---|---|---|
| `esteira/00-principios.md`:68 | "\| LCP, TBT e INP \| Nos sites de marca, sem meta (só medidos); no Atlas, 2,5 s, 300 ms e 200 ms" | Alterar | "\| LCP, TBT e INP \| Em todo site, a meta que avisa: LCP de 2,5 s, INP de 200 ms e TBT de 300 ms; no Atlas, idem" |
| `esteira/15-desempenho.md`:69 | "**Nos sites de marca, desde 08.10.2026, à noite, o tempo não é porta**" | Alterar | "**Nos sites de marca, desde 08.10.2026, à noite, o tempo não é porta; desde 08.11.2026, é meta que avisa** (os limiares "bons" do Google, seção 2.2), e o aviso vai ao relatório de QA com a causa" |
