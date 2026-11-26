// testes/arraste.test.ts — as funções puras do arraste (lib/arraste.ts): a velocidade, o elástico, os limites e o
// destino da soltura (producao/esteira/09-movimento.md, seção 16). Desde 10.11.2026.
import assert from "node:assert/strict";
import { test } from "node:test";
import { aplicarLimites, destinoDaSoltura, resistencia, resistenciaLogaritmica, velocidade } from "../lib/arraste.ts";

const perto = (a: number, b: number, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);

test("arraste: a velocidade constante é a mesma, e as amostras antigas (> 100 ms) não contam", () => {
  const constante = Array.from({ length: 8 }, (_, i) => ({ t: i * 16, valor: i * 16 * 0.5 }));
  perto(velocidade(constante), 0.5);
  const parouDepois = [{ t: 0, valor: 0 }, { t: 16, valor: 160 }, { t: 200, valor: 160 }, { t: 216, valor: 160 }];
  perto(velocidade(parouDepois), 0, 0.2); // o arremesso de 200 ms atrás não vale
  assert.equal(velocidade([{ t: 0, valor: 0 }]), 0);
});

test("arraste: a média resiste ao último evento torto", () => {
  const amostras = Array.from({ length: 7 }, (_, i) => ({ t: i * 16, valor: i * 16 }));
  amostras.push({ t: 7 * 16 + 1, valor: 7 * 16 - 10 }); // um evento torto, para trás, 1 ms depois
  assert.ok(velocidade(amostras) > 0.5, `a velocidade ${velocidade(amostras)} seguiu o evento torto`);
});

test("arraste: o elástico cede cada vez menos e nunca passa da dimensão", () => {
  const dim = 400;
  assert.equal(resistencia(0, dim), 0);
  const a = resistencia(100, dim);
  const b = resistencia(200, dim);
  assert.ok(a > 0 && a < 100);
  assert.ok(b - a < a, "o segundo trecho cede menos que o primeiro");
  assert.ok(resistencia(1e6, dim) < dim);
  assert.equal(resistencia(-100, dim), -a);
  assert.ok(resistenciaLogaritmica(100) > 0 && resistenciaLogaritmica(1) === 0);
});

test("arraste: dentro dos limites, 1:1; além deles, o elástico", () => {
  assert.equal(aplicarLimites(120, [0, 300], 400), 120);
  const alem = aplicarLimites(400, [0, 300], 400);
  assert.ok(alem > 300 && alem < 400);
  const aquem = aplicarLimites(-100, [0, 300], 400);
  assert.ok(aquem < 0 && aquem > -100);
});

test("arraste: a soltura lenta vai ao destino vizinho pela fração; a folha fecha com 25% do curso", () => {
  const folha = { origem: 0, destinos: [0, 600], limites: [0, 600] as const, velocidade: 0 };
  assert.equal(destinoDaSoltura({ ...folha, valor: 140, fracao: 0.25 }), 0);
  assert.equal(destinoDaSoltura({ ...folha, valor: 160, fracao: 0.25 }), 600);
  // Voltando da folha fechada para a aberta, também 25%.
  assert.equal(destinoDaSoltura({ ...folha, origem: 600, valor: 440, fracao: 0.25 }), 0);
  assert.equal(destinoDaSoltura({ ...folha, origem: 600, valor: 460, fracao: 0.25 }), 600);
  // A galeria: a metade, que é o mais perto.
  const galeria = { origem: 0, destinos: [0, -300, -600, -900], limites: [-900, 0] as const, velocidade: 0 };
  assert.equal(destinoDaSoltura({ ...galeria, valor: -140 }), 0);
  assert.equal(destinoDaSoltura({ ...galeria, valor: -160 }), -300);
  assert.equal(destinoDaSoltura({ ...galeria, valor: -1000 }), -900);
});

test("arraste: o arremesso acima de 0,4 px/ms vai ao destino seguinte na direção dele", () => {
  const galeria = { origem: 0, destinos: [0, -300, -600], limites: [-600, 0] as const };
  assert.equal(destinoDaSoltura({ ...galeria, valor: -40, velocidade: -0.6 }), -300);
  assert.equal(destinoDaSoltura({ ...galeria, valor: -40, velocidade: -0.3 }), 0);
  assert.equal(destinoDaSoltura({ ...galeria, valor: -340, velocidade: 0.8 }), -300);
  assert.equal(destinoDaSoltura({ ...galeria, valor: -620, velocidade: -2 }), -600);
});

test("arraste: sem destinos, o valor fica preso aos limites", () => {
  assert.equal(destinoDaSoltura({ valor: 340, velocidade: 0, origem: 0, limites: [0, 300] }), 300);
  assert.equal(destinoDaSoltura({ valor: 120, velocidade: 2, origem: 0, limites: [0, 300] }), 120);
});
