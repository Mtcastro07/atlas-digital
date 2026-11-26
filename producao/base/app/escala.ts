// app/escala.ts — a escala tipográfica do site, que a direção de arte preenche (producao/esteira/05-tipografia.md,
// seção 6.0; producao/03-da-identidade-ao-codigo.md, seção 3). Daqui, `npm run escala` (ferramentas/gerar-escala.mjs)
// calcula os oito papéis (rótulo, legenda, corpo, lide, h3, h2, h1 e display) e grava app/escala.css, que o
// app/globals.css importa: o mesmo h1 em todas as páginas, pela folha global, e nenhum tamanho fora dos papéis.
//
// Como a direção preenche (etapa 4, no style tile da rota escolhida; depois de aprovado, só muda reabrindo a direção):
// - `carater`: o caráter da direção, pela tabela da seção 6.0, item 1 — "sereno" (a escuta, a saúde: 1,25 na mesa e 1,2
//   no celular; h1 de 86 e 57 px), "editorial" (1,333 e 1,2; h1 de 101 e 48 px), "expressivo" (1,5 e 1,25; h1 de 91 e
//   49 px) ou "monumental" (1,618 e 1,333; h1 de 123 e 51 px). Só ele é obrigatório.
// - `corpo` e `degrauH1` (desde 10.11.2026): a razão sai do caráter e se fixa; o corpo e o degrau do h1 são da direção,
//   escolhidos no espécime do caderno, numa faixa: o corpo de 17 a 20 px na mesa e de 16 a 18 no celular (padrão: 18 e 16;
//   o celular nunca abaixo de 16), o h1 no degrau da tabela ou num vizinho, a 4 vezes o corpo ou mais na mesa. Fora da
//   faixa, o gerador avisa. É o que deixa dois sites do mesmo caráter com valores próprios (producao/esteira/
//   19-o-padrao-atlas.md, seção 7). Por exemplo: `corpo: { mesa: 19, celular: 17 }, degrauH1: { mesa: 8 }`.
// - O resto tem o padrão da seção 6.0, e se escreve só para afinar, com o motivo no identidade.md: `razao`,
//   `larguras` (390 e 1440 px, as das telas-chave), `degraus`, `display`
//   (o evento de cartaz; padrão: sim), `entrelinha` e `espacamento` (em em; afinados no espécime da fonte, item 7).
// - `apelidos`: os nomes antigos da base (text-nota, text-destaque, text-numero, text-titulo) como apelidos dos papéis,
//   para a peça ou a página anterior a 08.11.2026 que ainda os use (a base e os módulos do kit já usam os papéis);
//   `false` quando o site não os usar mais.
// - `soAEscala`: tira os tamanhos de fábrica do Tailwind (text-sm, text-xl...), para nenhum escapar da escala.
// O gerador recusa a escala que fere a seção 6.0 (a ordem dos papéis, o salto entre os títulos, a faixa acima de 2,5
// vezes, o h1 do celular abaixo de 40 px, que ele corrige subindo o degrau) e avisa o que sai das faixas do item 7.
//
// De fábrica: o caráter Editorial, o exemplo resolvido de producao/03-da-identidade-ao-codigo.md, seção 3. Não é modelo
// para o banho e tosa de exemplo nem para nenhum cliente: cada site tem a escala da sua direção.
import type { ConfigDaEscala } from "@/lib/escala";

export const escala = {
  carater: "editorial",
} satisfies ConfigDaEscala;
