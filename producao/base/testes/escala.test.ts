// testes/escala.test.ts — a conta da escala fixa da direção (lib/escala.ts) contra os valores escritos em
// producao/esteira/05-tipografia.md, seção 6.0, e no exemplo resolvido de producao/03-da-identidade-ao-codigo.md,
// seção 3 (o caráter Editorial, com o clamp do h1 medido no Chrome em 08.11.2026). Desde 08.11.2026.
import assert from "node:assert/strict";
import { test } from "node:test";
import { escala as configDoSite } from "../app/escala.ts";
import { calcularEscala, clampFluido, cssDaEscala, type Carater } from "../lib/escala.ts";

const papel = (carater: Carater, nome: string) => calcularEscala({ carater }).papeis.find((p) => p.papel === nome);

test("escala: o Editorial dá os clamp() do exemplo resolvido (03-da-identidade-ao-codigo.md, seção 3)", () => {
  const esperado: Record<string, string> = {
    rotulo: "clamp(0.8333rem, 0.8294rem + 0.0162vw, 0.844rem)",
    legenda: "clamp(0.8333rem, 0.8294rem + 0.0162vw, 0.844rem)",
    corpo: "clamp(1rem, 0.9536rem + 0.1905vw, 1.125rem)",
    lide: "clamp(1.2rem, 1.0887rem + 0.4566vw, 1.4996rem)",
    h3: "clamp(1.44rem, 1.2324rem + 0.8518vw, 1.999rem)",
    h2: "clamp(2.0736rem, 1.5245rem + 2.2528vw, 3.552rem)",
    h1: "clamp(2.986rem, 1.7508rem + 5.0675vw, 6.3115rem)",
    display: "clamp(3.5832rem, 1.7892rem + 7.3601vw, 8.4132rem)",
  };
  const escala = calcularEscala({ carater: "editorial" });
  assert.deepEqual(escala.erros, []);
  for (const p of escala.papeis) assert.equal(p.valor, esperado[p.papel], p.papel);
});

test("escala: o h1 de cada caráter, na mesa e no celular (05-tipografia.md, seção 6.0, item 1)", () => {
  const tabela: [Carater, number, number][] = [
    ["sereno", 86, 57],
    ["editorial", 101, 48],
    ["expressivo", 91, 49],
    ["monumental", 123, 51],
  ];
  for (const [carater, mesa, celular] of tabela) {
    const h1 = papel(carater, "h1");
    assert.equal(Math.round(h1?.px.mesa ?? 0), mesa, `${carater}, mesa`);
    assert.equal(Math.round(h1?.px.celular ?? 0), celular, `${carater}, celular`);
    assert.deepEqual(calcularEscala({ carater }).erros, [], carater);
  }
});

test("escala: nenhuma faixa passa de 2,5 vezes; o display do Monumental sobe um degrau no celular (seção 6.0, item 2)", () => {
  for (const carater of ["sereno", "editorial", "expressivo", "monumental"] as Carater[]) {
    for (const p of calcularEscala({ carater }).papeis) {
      assert.ok(Math.max(p.px.mesa, p.px.celular) / Math.min(p.px.mesa, p.px.celular) <= 2.5 + 1e-9, `${carater}, ${p.papel}`);
    }
  }
  const display = papel("monumental", "display");
  assert.deepEqual(display?.degrau, { mesa: 5, celular: 6 });
  assert.equal(display?.ajustes.length, 1);
});

test("escala: o h1 do celular abaixo de 40 px sobe um degrau; o piso da legenda e do rótulo", () => {
  const h1 = calcularEscala({ carater: "editorial", degraus: { h1: { celular: 4 } } }).papeis.find((p) => p.papel === "h1");
  assert.ok((h1?.px.celular ?? 0) >= 40); // 4: 33,2 px; 5: 39,8 px; 6: 47,8 px
  assert.equal(h1?.degrau.celular, 6);
  assert.equal(h1?.ajustes.length, 2);
  const rotulo = papel("monumental", "rotulo");
  assert.equal(rotulo?.px.mesa, 13); // 18 ÷ 1,618 = 11,1 px: o piso de 13 na mesa
  assert.ok(Math.abs((rotulo?.px.celular ?? 0) - 12.003) < 0.001); // 16 ÷ 1,333: acima do piso de 12 no celular
  const comPiso = calcularEscala({ carater: "monumental", razao: { celular: 1.5 } }).papeis.find((p) => p.papel === "legenda");
  assert.equal(comPiso?.px.celular, 12); // 16 ÷ 1,5 = 10,7 px: o piso de 12 no celular
});

test("escala: recusa o salto curto entre títulos, o corpo do celular abaixo de 16 px e a ordem trocada", () => {
  assert.match(calcularEscala({ carater: "editorial", degraus: { h2: { mesa: 6, celular: 6 } } }).erros.join(" "), /salto do h2 ao h1/);
  assert.match(calcularEscala({ carater: "sereno", corpo: { celular: 15 } }).erros.join(" "), /corpo do celular/);
  assert.match(calcularEscala({ carater: "editorial", degraus: { h3: { mesa: 5, celular: 5 } } }).erros.join(" "), /não é maior que o h3/);
  assert.match(calcularEscala({ carater: "editorial", razao: { mesa: 1.2 } }).avisos.join(" "), /motivo no identidade\.md/);
});

test("escala: o corpo e o degrau do h1 da direção, numa faixa (desde 10.11.2026; seção 6.0, item 1)", () => {
  // O Sereno com o corpo de 19 px e o h1 um degrau acima: dois consultórios do mesmo caráter com valores próprios.
  const a = calcularEscala({ carater: "sereno" });
  const b = calcularEscala({ carater: "sereno", corpo: { mesa: 19, celular: 17 }, degrauH1: { mesa: 8 } });
  const h1 = (e: typeof a) => e.papeis.find((p) => p.papel === "h1");
  assert.deepEqual(h1(b)?.degrau.mesa, 8);
  assert.notEqual(h1(a)?.px.mesa, h1(b)?.px.mesa);
  assert.deepEqual(b.erros, []);
  assert.doesNotMatch(b.avisos.join(" "), /fora da faixa|longe do/);
  // O degrau escrito em `degraus.h1` vence o atalho.
  assert.equal(h1(calcularEscala({ carater: "sereno", degrauH1: { mesa: 8 }, degraus: { h1: { mesa: 6 } } }))?.degrau.mesa, 6);
  // Fora da faixa: aviso, nunca falha.
  const fora = calcularEscala({ carater: "sereno", corpo: { mesa: 22 }, degrauH1: { mesa: 9 } });
  assert.match(fora.avisos.join(" "), /corpo na mesa a 22 px, fora da faixa de 17 a 20/);
  assert.match(fora.avisos.join(" "), /degrau do h1 na mesa, 9, longe do 7/);
  // O Sereno um degrau abaixo (o 6) fica abaixo de 4 vezes o corpo (1,25⁶ ≈ 3,81): a postura avisa.
  assert.match(calcularEscala({ carater: "sereno", degrauH1: { mesa: 6 } }).avisos.join(" "), /abaixo de 4/);
});

test("escala: o clamp() do Utopia, com a inclinação negativa e o tamanho fixo", () => {
  assert.equal(clampFluido(16, 18, 390, 1440), "clamp(1rem, 0.9536rem + 0.1905vw, 1.125rem)");
  assert.equal(clampFluido(14, 13, 390, 1440), "clamp(0.8125rem, 0.8982rem - 0.0952vw, 0.875rem)");
  assert.equal(clampFluido(16, 16, 390, 1440), "1rem");
});

test("escala: o CSS gerado traz os oito papéis, os apelidos e a saída dos tamanhos de fábrica; o app/escala.css confere", () => {
  const css = cssDaEscala(calcularEscala({ carater: "editorial" }));
  for (const p of ["rotulo", "legenda", "corpo", "lide", "h3", "h2", "h1", "display"]) assert.match(css, new RegExp(`--text-${p}: `));
  assert.match(css, /--text-titulo: var\(--text-h2\);/);
  assert.match(css, /--text-sm: initial;/);
  assert.doesNotMatch(cssDaEscala(calcularEscala({ carater: "editorial", apelidos: false, soAEscala: false })), /--text-titulo|initial/);
  // A folha que o site importa é a que a configuração dele gera (o prebuild confere o mesmo).
  const folha = new URL("../app/escala.css", import.meta.url);
  return import("node:fs").then(({ readFileSync }) => assert.equal(readFileSync(folha, "utf8"), cssDaEscala(calcularEscala(configDoSite))));
});

test("escala: os degraus da razão para a composição (05, seção 6.0, item 3; desde 10.11.2026), fora do @theme", () => {
  const css = cssDaEscala(calcularEscala({ carater: "editorial" }));
  const raiz = css.slice(css.lastIndexOf(":root {"));
  assert.ok(css.lastIndexOf(":root {") > css.lastIndexOf("@theme {"), "os degraus ficam fora do @theme (não viram utilidade)");
  // O degrau 0 é o corpo; o 5, que nenhum papel do Editorial usa, é 16 × 1,2⁵ no celular e 18 × 1,333⁵ na mesa.
  assert.match(raiz, /--degrau-0: clamp\(1rem, 0\.9536rem \+ 0\.1905vw, 1\.125rem\);/);
  assert.match(raiz, new RegExp(`--degrau-5: ${clampFluido(16 * 1.2 ** 5, 18 * 1.333 ** 5, 390, 1440).replace(/[()+.]/g, "\\$&")};`));
  assert.match(raiz, /--degrau-menos-1: /);
  assert.match(raiz, /--degrau-7: /); // até o display
  assert.doesNotMatch(raiz, /--degrau-8: /);
});
