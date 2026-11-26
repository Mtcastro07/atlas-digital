---
tipo: estudo
estado: historico
atualizado: 2026-11-11
descricao: "Estudo pedido pelo condutor, Matheus Castro Oliveira de Luna Garcia, em 10.11.2026, depois das 86 correções do dia (`2026-11-10-limitantes-de-design/`)."
---

# O minimalismo e o kit: a situação em 10.11.2026

> Estudo pedido pelo condutor, Matheus Castro Oliveira de Luna Garcia, em 10.11.2026, depois das 86 correções do dia (`2026-11-10-limitantes-de-design/`). Só leitura: nada no kit mudou por este estudo. O site de Andreia Meireles foi usado só como referência, como pedido.

## 1. O que é o "menos é mais" premiado (fontes)

- **Dieter Rams, princípio 10:** "Good design is as little design as possible". O princípio 8 pede "thorough down to the last detail". Fonte: https://www.vitsoe.com/us/about/good-design
- **John Maeda:**
  - lei 1, "thoughtful reduction";
  - lei 5, "Simplicity and complexity need each other";
  - lei 6, "What lies in the periphery of simplicity is definitely not peripheral".

  Fonte: http://lawsofsimplicity.com/
- **NN/g, o minimalismo como heurística e como moda:** a heurística é a utilidade máxima com os elementos suficientes. Os riscos são o alvo que não se reconhece, o contraste baixo, a navegação escondida e a página que não diz de quem é. Fontes: https://www.nngroup.com/articles/aesthetic-minimalist-design/ e https://www.nngroup.com/articles/characteristics-minimalism/
- **Caso de saúde:** Heva Health, Site do Dia em 26.07.2024, com nota 7,11 (criatividade 7,04), duas cores, a foto e as transições. Fonte: https://www.awwwards.com/sites/heva-health. É um caso só. Não se achou evidência sistemática de que o site contido ganhe ou perca em criatividade [NV].
- **Regra de estúdio:** não se achou fonte para "um gesto por página" nem para um orçamento de recursos [NV].

**Síntese:** reduzir não é esvaziar. O que fica é pouco, mas está no máximo de escala e de acabamento. No nicho de saúde, a prova não se corta: o CRN, o endereço e o caminho para agendar.

## 2. O design que o kit produz: ele sabe subtrair?

O kit declara a contenção, mas não a mede. As regras que empurram para "mais" são exigências; as de contenção são, quase todas, só declaradas.

**As regras de contenção e como se conferem**

| Regra | Onde | Como se confere |
|---|---|---|
| Um ponto focal por tela | `esteira/07-composicao.md`, §4; `qualidade/11`, §5, item 1 | só pelo crítico |
| Um momento coreografado por cena | `esteira/09-movimento.md`, §0 | declarada |
| A série vedada | `esteira/20-repeticao-dentro-do-site.md`, §§2–3 | contada, sem limite numérico |
| O vazio sem função (L10) | `esteira/11-anti-ia.md`, §5.3 | pune o vazio, não o excesso |
| A complexidade da primeira tela | `qualidade/11`, §12; `conferir-complexidade.mjs` | medida, mas só como aviso até a calibração |
| A redução com elevação | `esteira/12-inspiracao-e-referencias.md`, §§3.6 e 3.7 | seis princípios medidos em 25 premiados, com números que orientam (uma ou duas famílias em 22 de 24; a imagem na primeira tela em 21 de 24); o painel diz, por página, se o site é mínimo ou vazio (corrigido na seção 5) |

**As regras que empurram para "mais"**
- No Completo: a peça-assinatura obrigatória e "em toda cena, algo responde à mão" (`esteira/03-planos.md`, §5).
- A assinatura em três cenas ou mais (`esteira/19-o-padrao-atlas.md`, §4.2).
- O pedido aos críticos: "pelo menos três recursos" e "as cinco adições de maior ganho" (`qualidade/11`, linhas 459 e 550).
- A pergunta de teto e a rodada de elevação.
- Nenhum pedido aos críticos pergunta o que tirar.

**As decisões do condutor nesse sentido**
- A proibição de retirar sem substituir (`esteira/11-anti-ia.md`, linha 250), de 08.11.2026. Veio depois de o site anterior sair "liso, enxuto, sem atrativo". A exceção dela é a retirada que eleva a escala, o acabamento ou a clareza.
- A cota de "uma ou duas vezes por página" do gesto de marca, que saiu porque "empurra para o tirar" (`esteira/03-planos.md`, linha 38).

**A prova empírica (`registros/lapidacao.md`, o site anterior)**
- Nas rodadas 0 a 12, houve uns 40 acréscimos contra uns 15 cortes; nas rodadas 13 a 19, uns 30 cortes contra uns 10 acréscimos. A classificação foi feita à mão, pelo subagente.
- Os casos:
  - o vidro passou de sete cenas (rodada 6) a uma (rodada 14);
  - o ramo ficou uma vez por página (rodada 17);
  - o rosto passou de 5 lugares para 2, e ficou um dispositivo por página (rodada 19).
- O ciclo foi acumular e depois podar. A poda custou rodadas.

**Diagnóstico do design: insuficiente (revisto na seção 5).** As lacunas, com o lugar do kit onde a regra faltaria:
1. Não há orçamento de dispositivos por página e por site com número (`esteira/19`, §9; `esteira/07`, §4).
2. A contagem da série não tem limite que reprove (`esteira/20`, §3).
3. A complexidade da primeira tela é só aviso, mesmo no Completo e na saúde (`qualidade/11`, §12).
4. Os críticos não têm a pergunta "o que tirar" com a mesma cota de "o que acrescentar" (`qualidade/11`, §11.6.3, item 6).
5. Não há rodada de subtração antes da entrega, simétrica à de elevação (`esteira/04`, passo 6.3; `esteira/19`, §8.4).
6. O excesso não pesa na rubrica de design (`qualidade/11`, §11.2).

## 3. O próprio kit: o peso do documento de trabalho

**Tamanho em `.md`, sem `node_modules` e sem `estudos/`**

| Momento | Arquivos | Palavras |
|---|---|---|
| Antes da reforma (`aa82b25`) | 153 | 588.791 |
| Na reforma (`bec353a`) | 155 | 694.057 |
| Hoje, 10.11.2026 (sem commit) | 161 | 743.763 |

- O total cresceu 26% desde antes da reforma, e a esteira, 40%.
- Hoje: os `.md` ganharam 49.706 palavras; o `git diff` soma +2.658 linhas e −637.

**A leitura de uma etapa** (documentos inteiros; tokens ≈ palavras × 1,6)
- `/construir` manda ler cerca de 204 mil palavras, uns 326 mil tokens.
- `/verificar` manda ler cerca de 143 mil palavras, uns 229 mil tokens.
- Os comandos citam seções, então a leitura real é menor. Essa leitura real não foi medida.

**A repetição**
- A meta do júri tem um lugar só, a seção 11.8, mas o tema aparece em 46 arquivos. A contagem mistura os apontadores, que são intencionais, com as repetições.
- O histórico vive dentro das regras: 156 "DECIDIDO", 154 "REVISTO", 225 "RATIFICADO" e 288 "desde" com data.
- Há frases de 116 a 151 palavras (`esteira/11-anti-ia.md`, "Atualizado em"; `esteira/07`, "As medidas do Atlas"; `qualidade/02`, "o autoteste").

**A porta do rascunho**
- São 10 itens e mais 6 em "E também", com cerca de 15 ferramentas.
- Mudaram decisões no site anterior: a régua dos quadros e os críticos de fora.
- As conferências de escala, cor, imagem, pausa, passivas e complexidade e o `--sem-pele` nasceram entre 08 e 10.11.2026. Nunca rodaram num site, porque o site novo ainda não chegou ao código. Então ainda não foram provadas, o que não quer dizer que sejam inúteis.

**O código**
- As linhas de TS e TSX da base passaram de 1.499 para 2.492.
- As peças novas (cena, arraste, contagem, som e os dois controles) não são importadas por nenhuma página. O site de fábrica não ficou mais pesado.
- As dependências de produção continuam três: `next`, `react` e `react-dom`.
- As ferramentas da base passaram de 23 para 31, e os scripts da régua, de 11 para 19.

**Diagnóstico do kit: não segue o "menos é mais" como documento.** O código, sim. Onde o corte renderia mais:
- o histórico fora das regras, porque a origem de cada decisão já vai para `99-rastreabilidade.md`;
- cada regra num lugar só;
- a leitura de cada etapa limitada por trechos;
- uma lista única da porta.

A garantia legal (CFN, LGPD, acessibilidade) não entra em corte nenhum.

## 4. Fora do diagnóstico

- Duas divergências não são do kit. "Nenhuma foto de banco" contra o repertório de banco de `claude/commands/construir.md`, item 3, e "nunca instala" contra "você instala" opõem o `CLAUDE.md` da raiz ao kit. Esse arquivo é o do site anterior, que será trocado pelo modelo novo quando o site novo nascer.
- A meta "de 7,5" em `esteira/99-rastreabilidade.md`, linha 552, é registro de 08.11.2026; a regra em vigor é a da seção 11.8.

## 5. Revisão, depois da pergunta do condutor (10.11.2026)

O condutor perguntou se as correções da seção 2 prejudicariam a direção de design e se o minimalismo dos premiados propõe esse tipo de decisão. A revisão, depois de reler `esteira/12-inspiracao-e-referencias.md`, §§3.6 e 3.7:

- **O diagnóstico da seção 2 subestimou o kit.** O "menos é mais" premiado já está nele, estudado em 25 premiados. Lá, ele é uma escolha de direção: o site contido é bem-vindo quando é redução com elevação. Não é uma regra para todo site.
- **Os premiados não confirmam o limite por número.** Não se achou fonte de estúdio para orçamento de recursos nem para "um gesto por página" (seção 1). Os 37 Sites do Dia marcados "Minimal" entre 09.11.2025 e 08.11.2026 ganharam pelo design e pelo conteúdo, e nenhum passou de 8 em criatividade (§3.7). O minimalismo é um caminho entre outros, e não uma exigência do júri.

**As lacunas 1 a 6 da seção 2, revistas**

| Lacuna | Efeito na direção | Parecer |
|---|---|---|
| 1. Número máximo de dispositivos | Barraria as rotas ricas que também ganham, e não tem fonte | não aplicar |
| 2. Limite que reprova na série | A série já é vedada por regra; o número seria inventado | não aplicar |
| 3. A complexidade como porta | A ferramenta não está calibrada; barraria por uma medida sem prova | manter como aviso |
| 4. A pergunta "o que tirar" aos críticos | Só informa; o crítico pode responder "nada"; é a "redução pensada" de Maeda | aplicável, dentro da §3.6 |
| 5. A rodada de corte | Só serve se for de concentração: tirar o espalhado para elevar o que fica, com a prova A/B que já existe; sem isso, viraria a retirada sem substituição que o condutor vetou | aplicável só nessa forma |
| 6. O excesso na avaliação | Afastaria o júri simulado do júri real, que não tem esse critério | não aplicar |

- **Os cortes do texto do kit (seção 3) não tocam a direção de design.** São editoriais: o histórico fora das regras, uma regra num lugar só e a leitura por trechos.
- **No site anterior, o problema foi a dispersão, não a falta de minimalismo:** o vidro chegou a sete cenas. A M2 ("efeitos espalhados", `esteira/11-anti-ia.md`) já trata disso.

## Custo

Três subagentes: 92.148, 193.664 e 125.451 tokens, num total de 411.263.
