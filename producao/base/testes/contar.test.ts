// testes/contar.test.ts — o número que conta (lib/contar.ts): a formatação em pt-BR, o valor final na limpeza e
// nenhuma escrita com movimento reduzido (producao/esteira/13-tecnologia-e-estrutura.md, seção 3.9, item 5). Desde 10.11.2026.
import assert from "node:assert/strict";
import { test } from "node:test";
import { contar, desacelera, formatoDoNumero } from "../lib/contar.ts";

// O navegador simulado: o relógio, os quadros e a preferência de movimento.
let agora = 0;
let reduzido = false;
let fila = new Map<number, (t: number) => void>();
let proximo = 1;
const g = globalThis as Record<string, unknown>;
g.matchMedia = (q: string) => ({ matches: q.includes("reduce") && reduzido });
g.requestAnimationFrame = (f: (t: number) => void) => (fila.set(proximo, f), proximo++);
g.cancelAnimationFrame = (id: number) => fila.delete(id);
Object.defineProperty(globalThis, "performance", { value: { now: () => agora }, configurable: true });
const avancar = (ms: number) => {
  agora += ms;
  const pendentes = [...fila.values()];
  fila = new Map();
  for (const f of pendentes) f(agora);
};
const elemento = (texto = "1.250") => ({ textContent: texto }) as unknown as HTMLElement;

test("contar: o formato é o de pt-BR, com as casas fixas", () => {
  assert.equal(formatoDoNumero().format(1250), "1.250");
  assert.equal(formatoDoNumero(1).format(4.5), "4,5");
  assert.equal(formatoDoNumero(2).format(60), "60,00");
  assert.equal(desacelera(0), 0);
  assert.equal(desacelera(1), 1);
  assert.ok(desacelera(0.5) > 0.5, "desacelera: a metade do tempo já passou da metade do valor");
});

test("contar: conta de 0 até o valor, escreve em pt-BR e termina no valor final", () => {
  reduzido = false;
  agora = 0;
  const el = elemento();
  contar(el, 1250, { duracao: 900 });
  avancar(16);
  assert.notEqual(el.textContent, "1.250");
  avancar(450);
  const meio = Number(el.textContent!.replace(/\./g, ""));
  assert.ok(meio > 625 && meio < 1250, `no meio: ${el.textContent}`);
  avancar(1000);
  assert.equal(el.textContent, "1.250");
  assert.equal(fila.size, 0, "nenhum quadro pedido depois do fim");
});

test("contar: a limpeza para a contagem e deixa o valor final", () => {
  reduzido = false;
  agora = 0;
  const el = elemento();
  const limpar = contar(el, 4.5, { casas: 1, duracao: 900 });
  avancar(100);
  limpar();
  assert.equal(el.textContent, "4,5");
  assert.equal(fila.size, 0, "o quadro pendente foi cancelado");
});

test("contar: com movimento reduzido, nada se escreve e o valor do HTML fica", () => {
  reduzido = true;
  agora = 0;
  const el = elemento("60");
  const limpar = contar(el, 60);
  assert.equal(fila.size, 0, "nenhum quadro pedido");
  avancar(1000);
  limpar();
  assert.equal(el.textContent, "60");
  reduzido = false;
});
