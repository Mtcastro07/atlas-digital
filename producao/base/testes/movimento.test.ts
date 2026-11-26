// testes/movimento.test.ts — os tokens de movimento (app/movimento.css e lib/movimento.ts) contra a norma
// (producao/esteira/09-movimento.md, seções 2, 3 e 16) e contra a curva escrita à mão fora deles (a checagem da
// percepção premium, item 15: producao/qualidade/11-design-e-anti-ia.md, seção 12). Desde 10.11.2026.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import {
  amortecimentoDoBounce,
  atrasoDoItem,
  curva,
  mola,
  duracaoPorDistancia,
  escalaDePressao,
  passo,
  tetoDoEscalonamento,
} from "../lib/movimento.ts";

const css = readFileSync(new URL("../app/movimento.css", import.meta.url), "utf8");
const raiz = css.slice(css.indexOf(":root {"), css.indexOf("}", css.indexOf(":root {")));
const token = (nome: string) => {
  const m = raiz.match(new RegExp(`--${nome}:\\s*([^;]+);`));
  assert.ok(m, `o token --${nome} não está na :root de app/movimento.css`);
  return m[1].trim();
};
const ms = (nome: string) => Number(token(nome).replace("ms", ""));

test("movimento: as curvas do CSS e as do TypeScript são as mesmas", () => {
  const pares: [string, readonly number[]][] = [
    ["mov-curva-entrada", curva.entrada],
    ["mov-curva-entrada-viva", curva.entradaViva],
    ["mov-curva-saida", curva.saida],
    ["mov-curva-move", curva.move],
    ["mov-curva-recolhe", curva.recolhe],
    ["mov-curva-move-longo", curva.moveLongo],
    ["mov-curva-folha", curva.folha],
    ["mov-curva-produtivo", curva.produtivo],
    ["mov-curva-expressivo", curva.expressivo],
  ];
  for (const [nome, valores] of pares) assert.equal(token(nome), `cubic-bezier(${valores.join(", ")})`, nome);
});

test("movimento: a saída fica entre 0,7 e 0,8 da entrada, em cada tamanho (09, seção 2)", () => {
  for (const [entrada, saida] of [
    ["mov-dur-entrada-p", "mov-dur-saida-p"],
    ["mov-dur-entrada-m", "mov-dur-saida-m"],
    ["mov-dur-entrada-g", "mov-dur-saida-g"],
    ["mov-dur-pagina", "mov-dur-saida-t"],
  ]) {
    const r = ms(saida) / ms(entrada);
    assert.ok(r >= 0.7 && r <= 0.8, `${saida} / ${entrada} = ${r.toFixed(2)}`);
  }
});

test("movimento: a folha de borda inteira de 400 a 500 ms; a pequena, ~200 ms (decisão de 10.11.2026)", () => {
  assert.ok(ms("mov-dur-folha") >= 400 && ms("mov-dur-folha") <= 500);
  assert.equal(ms("mov-dur-folha-pequena"), 200);
});

test("movimento: com movimento reduzido, nada se desloca nem escala, e a entrada fica em até 150 ms", () => {
  const reduzido = css.slice(css.indexOf("@media (prefers-reduced-motion: reduce)"));
  for (const nome of ["mov-desloca-p", "mov-desloca-m", "mov-desloca-g"]) assert.match(reduzido, new RegExp(`--${nome}: 0px;`));
  for (const nome of ["mov-escala-pressao-m", "mov-escala-entrada-menu", "mov-escala-entrada-dialogo"])
    assert.match(reduzido, new RegExp(`--${nome}: 1;`));
  for (const m of reduzido.matchAll(/--mov-dur-entrada-[pmg]: (\d+)ms;/g)) assert.ok(Number(m[1]) <= 150);
  assert.match(reduzido, /--mov-passo: 0ms;/);
});

test("movimento: o escalonamento respeita o teto e só escalona os seis primeiros", () => {
  assert.equal(passo(4), 40);
  assert.equal(passo(20), 40);
  assert.equal(passo(10, 100), 20);
  assert.equal(passo(20, tetoDoEscalonamento.frequente), 0);
  assert.ok(atrasoDoItem(19, 20) <= tetoDoEscalonamento.ocasional);
  assert.equal(atrasoDoItem(19, 20), atrasoDoItem(5, 20));
});

test("movimento: a duração pela distância e a escala da pressão ficam nas faixas (09, seção 16)", () => {
  assert.equal(duracaoPorDistancia(8), 120);
  assert.equal(duracaoPorDistancia(400), 220);
  assert.equal(duracaoPorDistancia(1440), 328);
  assert.equal(duracaoPorDistancia(1440, true), 300);
  assert.equal(duracaoPorDistancia(5000), 400);
  assert.equal(escalaDePressao(40), 0.96);
  assert.equal(escalaDePressao(200), 0.975);
  assert.equal(escalaDePressao(2000), 0.99);
});

test("movimento: a mola da peça é superamortecida pelo mapeamento do Motion (ζ > 1)", () => {
  // O mapeamento do Motion 14.7 ou mais, reescrito aqui sem importar o pacote (lib/movimento.ts, amortecimentoDoBounce).
  const zeta = (b: number) => (b < 0 ? 1 / Math.max(1 + b, 0.05) : Math.max(1 - b, 0.05));
  assert.ok(zeta(mola.peca.bounce) > 1.2 && zeta(mola.peca.bounce) < 1.3);
  assert.equal(zeta(mola.retorno.bounce), 1); // o retorno, crítico, sem quique
  assert.equal(amortecimentoDoBounce(mola.peca.bounce), zeta(mola.peca.bounce));
  assert.ok(amortecimentoDoBounce(mola.soltura.bounce) < 1); // a soltura quica, só depois de um gesto
});

test("movimento: nenhuma curva escrita à mão nos CSS de app/, fora de app/movimento.css", () => {
  const pasta = new URL("../app/", import.meta.url);
  for (const arquivo of readdirSync(pasta).filter((a) => a.endsWith(".css") && a !== "movimento.css")) {
    const texto = readFileSync(new URL(arquivo, pasta), "utf8");
    assert.doesNotMatch(texto, /cubic-bezier\(|linear\(/, `app/${arquivo} escreve uma curva fora dos tokens`);
  }
});
