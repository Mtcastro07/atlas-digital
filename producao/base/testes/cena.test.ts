// testes/cena.test.ts — a partitura da cena (lib/cena.ts): o validador nos casos que passam e nos que reprovam, a
// tradução para a Web Animations API e para uma linha do tempo, e os tokens de cena de app/movimento.css
// (producao/esteira/09-movimento.md, seção 2). Desde 10.11.2026.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { type Cena, curvaEmCss, fimDaCena, paraLinhaDoTempo, paraWaapi, validarCena } from "../lib/cena.ts";

const capa: Cena = {
  nome: "capa",
  gatilho: "carga",
  lcp: ".titulo",
  batidas: [
    { alvo: ".titulo", inicio: 0, duracao: 700, curva: "marca", propriedades: ["transform"],
      quadros: [{ transform: "translateY(12px)" }, { transform: "none" }], reduzido: "final" },
    { alvo: ".lide", inicio: 100, duracao: 700, curva: "entrada", propriedades: ["transform", "opacity"],
      quadros: [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], reduzido: "dissolve" },
    { alvo: ".foto", inicio: 200, duracao: 1000, curva: "moveLongo", propriedades: ["clip-path"],
      quadros: [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0)" }], reduzido: "final" },
  ],
};
const copia = (): Cena => structuredClone(capa);

test("cena: a capa de exemplo passa no validador e termina em 1.200 ms", () => {
  assert.deepEqual(validarCena(capa), []);
  assert.equal(fimDaCena(capa), 1200);
});

test("cena: o LCP que parte de opacidade 0 reprova", () => {
  const c = copia();
  c.batidas[0].quadros = [{ opacity: 0 }, { opacity: 1 }];
  c.batidas[0].propriedades = ["opacity"];
  assert.ok(validarCena(c).some((p) => p.includes("opacidade 0")));
});

test("cena: o LCP que dissolve com movimento reduzido reprova (fica no estado final)", () => {
  const c = copia();
  c.batidas[0].reduzido = "dissolve";
  assert.ok(validarCena(c).some((p) => p.includes("estado final")));
});

test("cena: acima do teto reprova (o padrão da carga, 1.400 ms, e o teto declarado)", () => {
  const c = copia();
  c.batidas[2].duracao = 1300;
  assert.ok(validarCena(c).some((p) => p.includes("acima do teto")));
  const menu = { ...copia(), nome: "menu", teto: 900 };
  assert.ok(validarCena(menu).some((p) => p.includes("teto de 900 ms")));
});

test("cena: a curva fora dos tokens, o reduzido ausente e a propriedade de leiaute reprovam", () => {
  const c = copia();
  const solta = c.batidas as unknown as Record<string, unknown>[];
  solta[1].curva = "ease-in-out";
  delete solta[2].reduzido;
  c.batidas[0].quadros = [{ top: "12px" }, { top: "0px" }];
  const problemas = validarCena(c);
  assert.ok(problemas.some((p) => p.includes("não é token")));
  assert.ok(problemas.some((p) => p.includes("reduzido não declarado")));
  assert.ok(problemas.some((p) => p.includes("refaz o leiaute")));
});

test("cena: a chave que anima sem estar em propriedades reprova", () => {
  const c = copia();
  c.batidas[1].propriedades = ["transform"];
  assert.ok(validarCena(c).some((p) => p.includes('"opacity" anima sem estar em propriedades')));
});

test("cena: paraWaapi toca cada batida com o atraso, a duração e a curva; com movimento reduzido, sem tempo", () => {
  const chamadas: { seletor: string; quadros: Keyframe[]; opcoes: KeyframeAnimationOptions }[] = [];
  const raiz = {
    querySelectorAll: (seletor: string) => [
      { animate: (quadros: Keyframe[], opcoes: KeyframeAnimationOptions) => (chamadas.push({ seletor, quadros, opcoes }), {} as Animation) },
    ],
  };
  paraWaapi(capa, raiz, { reduzido: false, marca: "cubic-bezier(0.1, 0.2, 0.3, 1)" });
  assert.equal(chamadas.length, 3);
  assert.equal(chamadas[0].opcoes.easing, "cubic-bezier(0.1, 0.2, 0.3, 1)");
  assert.equal(chamadas[1].opcoes.delay, 100);
  assert.equal(chamadas[2].opcoes.easing, curvaEmCss("moveLongo"));
  chamadas.length = 0;
  paraWaapi(capa, raiz, { reduzido: true });
  assert.equal(chamadas[0].opcoes.duration, 0);
  assert.equal(chamadas[1].opcoes.duration, 150);
  assert.deepEqual(chamadas[1].quadros.map((q) => q.opacity), [0, 1]);
});

test("cena: paraLinhaDoTempo preenche a linha recebida em segundos, sem importar o GSAP", () => {
  const passos: unknown[][] = [];
  const tl = {
    fromTo: (...a: unknown[]) => passos.push(["fromTo", ...a]),
    to: (...a: unknown[]) => passos.push(["to", ...a]),
    set: (...a: unknown[]) => passos.push(["set", ...a]),
  };
  paraLinhaDoTempo(capa, tl);
  assert.equal(passos.length, 3);
  assert.deepEqual(passos[1].slice(0, 2), ["fromTo", ".lide"]);
  assert.equal((passos[1][3] as { duration: number }).duration, 0.7);
  assert.equal((passos[1][3] as { ease: string }).ease, "curva-entrada");
  assert.equal(passos[1][4], 0.1);
});

test("cena: os tokens de cena estão em app/movimento.css e vão a 0 com movimento reduzido", () => {
  const css = readFileSync(new URL("../app/movimento.css", import.meta.url), "utf8");
  for (const nome of ["cena-curva-marca", "cena-dur-batida", "cena-dur-abertura", "cena-passo", "cena-sobreposicao", "cena-teto-interface"])
    assert.match(css, new RegExp(`--${nome}:`), nome);
  const reduzido = css.slice(css.indexOf("@media (prefers-reduced-motion: reduce)"));
  for (const nome of ["cena-dur-batida", "cena-dur-abertura", "cena-passo"]) assert.match(reduzido, new RegExp(`--${nome}: 0ms;`));
  assert.match(css.slice(css.indexOf("@media (width < 64rem)")), /--cena-teto-interface: 700ms;/);
});
