// tecnicas/testes/sequencia.test.ts — a parte pura da sequência de quadros (tecnicas/lib/sequencia.ts; producao/esteira/
// 09-movimento.md, seção 15.10). No kit: node --experimental-strip-types --no-warnings=ExperimentalWarning --test
// producao/tecnicas/testes/*.test.ts. No site, vai para testes/ junto do lib/sequencia.ts. Desde 18.11.2026.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  caminhoDoQuadro,
  ordemDeCarga,
  progressoDaRolagem,
  quadroDoArraste,
  quadroDoPonteiro,
  quadroDoProgresso,
  quadroMaisProximo,
  recorteCobrir,
} from "../lib/sequencia.ts";

test("sequência: o arquivo de cada quadro, como o preparar-video grava", () => {
  assert.equal(caminhoDoQuadro("/videos/cena-rolagem", 0, "avif"), "/videos/cena-rolagem/001.avif");
  assert.equal(caminhoDoQuadro("/videos/cena-rolagem/", 89, "webp"), "/videos/cena-rolagem/090.webp");
});

test("sequência: o progresso dá o primeiro e o último quadro nas pontas, e nunca sai delas", () => {
  assert.equal(quadroDoProgresso(0, 90), 0);
  assert.equal(quadroDoProgresso(1, 90), 89);
  assert.equal(quadroDoProgresso(0.5, 91), 45);
  assert.equal(quadroDoProgresso(-3, 90), 0);
  assert.equal(quadroDoProgresso(7, 90), 89);
  assert.equal(quadroDoProgresso(Number.NaN, 90), 0);
  assert.equal(quadroDoProgresso(0.5, 0), 0);
});

test("sequência: o progresso da rolagem, pelo alvo que atravessa a tela e pela cena presa", () => {
  // o padrão: do topo do alvo no pé da tela até o pé do alvo no alto da tela
  assert.equal(progressoDaRolagem({ topo: 900, altura: 600, alturaDaTela: 900 }), 0);
  assert.equal(progressoDaRolagem({ topo: -600, altura: 600, alturaDaTela: 900 }), 1);
  assert.equal(progressoDaRolagem({ topo: 150, altura: 600, alturaDaTela: 900 }), 0.5);
  // a cena presa: um alvo de 3 telas, com o canvas sticky; de topo 0 (preso) até o pé no pé da tela (solto)
  const presa = { altura: 2700, alturaDaTela: 900, inicio: 0, fim: 1 };
  assert.equal(progressoDaRolagem({ ...presa, topo: 0 }), 0);
  assert.equal(progressoDaRolagem({ ...presa, topo: -900 }), 0.5);
  assert.equal(progressoDaRolagem({ ...presa, topo: -1800 }), 1);
  assert.equal(progressoDaRolagem({ ...presa, topo: 300 }), 0, "antes de prender, o primeiro quadro");
  assert.equal(progressoDaRolagem({ ...presa, topo: -2500 }), 1, "depois de soltar, o último");
});

test("sequência: o ponteiro e o arraste (com e sem a volta de 360°)", () => {
  assert.equal(quadroDoPonteiro(0, 1440, 60), 0);
  assert.equal(quadroDoPonteiro(1440, 1440, 60), 59);
  assert.equal(quadroDoPonteiro(720, 0, 60), 0);
  assert.equal(quadroDoArraste(10, 50, 10, 36, true), 15);
  assert.equal(quadroDoArraste(2, -50, 10, 36, true), 33, "volta pelo fim");
  assert.equal(quadroDoArraste(34, 50, 10, 36, true), 3, "volta pelo começo");
  assert.equal(quadroDoArraste(2, -50, 10, 36, false), 0, "sem laço, para no primeiro");
  assert.equal(quadroDoArraste(34, 50, 10, 36, false), 35, "sem laço, para no último");
});

test("sequência: a ordem de carga começa pelas pontas e pelos meios, e cobre todos uma vez", () => {
  const ordem = ordemDeCarga(9);
  assert.deepEqual(ordem.slice(0, 5), [0, 8, 4, 2, 6]);
  assert.equal(ordem.length, 9);
  assert.deepEqual([...ordem].sort((a, b) => a - b), [0, 1, 2, 3, 4, 5, 6, 7, 8]);
  for (const n of [1, 2, 3, 60, 90, 120]) {
    const o = ordemDeCarga(n);
    assert.equal(new Set(o).size, n, `${n} quadros, sem repetição`);
  }
  assert.deepEqual(ordemDeCarga(0), []);
  // nos primeiros 10% da carga, nenhum ponto da sequência fica a mais de 1/8 dela de um quadro carregado
  const o90 = ordemDeCarga(90).slice(0, 9);
  for (let d = 0; d < 90; d++) assert.ok(Math.min(...o90.map((i) => Math.abs(i - d))) <= 90 / 8, `quadro ${d}`);
});

test("sequência: o quadro carregado mais perto do desejado", () => {
  const carregados = [true, false, false, false, true, false, false, false, true];
  assert.equal(quadroMaisProximo(4, carregados), 4);
  assert.equal(quadroMaisProximo(1, carregados), 0);
  assert.equal(quadroMaisProximo(3, carregados), 4);
  assert.equal(quadroMaisProximo(7, carregados), 8);
  assert.equal(quadroMaisProximo(20, carregados), 8);
  assert.equal(quadroMaisProximo(2, [false, false, false]), -1);
  assert.equal(quadroMaisProximo(0, []), -1);
});

test("sequência: o recorte que cobre a tela, com o foco", () => {
  // imagem 1920×1080 numa tela quadrada de 900: corta as laterais
  assert.deepEqual(recorteCobrir(1920, 1080, 900, 900), { sx: 420, sy: 0, sw: 1080, sh: 1080 });
  // foco à esquerda
  assert.equal(recorteCobrir(1920, 1080, 900, 900, 0).sx, 0);
  // imagem 1920×1080 numa tela de celular 390×844: corta as laterais, sem cortar a altura
  const c = recorteCobrir(1920, 1080, 390, 844);
  assert.equal(c.sh, 1080);
  assert.ok(Math.abs(c.sw - 390 * (1080 / 844)) < 1e-9);
  // a mesma proporção: a imagem inteira
  assert.deepEqual(recorteCobrir(1600, 900, 800, 450), { sx: 0, sy: 0, sw: 1600, sh: 900 });
});
