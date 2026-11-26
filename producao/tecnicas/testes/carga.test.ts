// tecnicas/testes/carga.test.ts — os quatro casos da carga da cena (tecnicas/lib/carga.ts; producao/esteira/09-movimento.md,
// seção 7, condição 2). No kit: node --experimental-strip-types --no-warnings=ExperimentalWarning --test producao/tecnicas/testes/*.test.ts
// No site, vai para testes/ junto do lib/carga.ts (o import relativo fica o mesmo). Desde 10.11.2026.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MARGEM_DE_APROXIMACAO, posicaoDaCena, quandoCarregar } from "../lib/carga.ts";

test("carga: a posição pela dobra (a primeira tela, a seguinte, as demais)", () => {
  assert.equal(posicaoDaCena(0, 844), "primeira");
  assert.equal(posicaoDaCena(843, 844), "primeira");
  assert.equal(posicaoDaCena(844, 844), "seguinte");
  assert.equal(posicaoDaCena(1687, 844), "seguinte");
  assert.equal(posicaoDaCena(1688, 844), "abaixo");
  assert.equal(posicaoDaCena(100, 0), "abaixo", "sem altura de tela, nunca no ocioso");
});

test("carga: os quatro casos, e a economia de dados vence todos", () => {
  assert.equal(quandoCarregar({ posicao: "primeira" }), "ocioso");
  assert.equal(quandoCarregar({ posicao: "seguinte" }), "ocioso");
  assert.equal(quandoCarregar({ posicao: "abaixo" }), "perto");
  assert.equal(quandoCarregar({ posicao: "primeira", gesto: true }), "intencao");
  for (const posicao of ["primeira", "seguinte", "abaixo"] as const) {
    assert.equal(quandoCarregar({ posicao, saveData: true }), "nunca");
    assert.equal(quandoCarregar({ posicao, gesto: true, saveData: true }), "nunca");
  }
  assert.equal(MARGEM_DE_APROXIMACAO, "100% 0px");
});
