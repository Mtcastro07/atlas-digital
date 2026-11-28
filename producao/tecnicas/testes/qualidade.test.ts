// tecnicas/testes/qualidade.test.ts — a qualidade adaptativa (tecnicas/lib/qualidade.ts; producao/esteira/09-movimento.md,
// seção 15.15). No kit: node --experimental-strip-types --no-warnings=ExperimentalWarning --test
// producao/tecnicas/testes/*.test.ts. No site, vai para testes/ junto do lib/qualidade.ts. Desde 26.11.2026.
// O módulo guarda o nível da visita: cada caso o importa de novo (`?caso=`), com o navegador simulado.
import assert from "node:assert/strict";
import { test } from "node:test";

type Aparelho = { memoria?: number; nucleos?: number; saveData?: boolean; dpr?: number };

let relogio = 0;
let fila: ((t: number) => void)[] = [];
let eventos: string[] = [];
let caso = 0;

async function abrir({ memoria, nucleos = 8, saveData = false, dpr = 2 }: Aparelho = {}) {
  relogio = 1000;
  fila = [];
  eventos = [];
  const dataset: Record<string, string> = {};
  Object.defineProperty(globalThis, "navigator", {
    configurable: true,
    value: { deviceMemory: memoria, hardwareConcurrency: nucleos, connection: { saveData } },
  });
  Object.defineProperty(globalThis, "performance", { configurable: true, value: { now: () => relogio } });
  Object.assign(globalThis, {
    window: { devicePixelRatio: dpr, dispatchEvent: (e: Event) => eventos.push(e.type) },
    document: { documentElement: { dataset } },
    requestAnimationFrame: (f: (t: number) => void) => fila.push(f),
  });
  const q = await import(`../lib/qualidade.ts?caso=${++caso}`);
  return { q, dataset };
}

/** Um quadro de dt ms: o laço do site marca, e a corrente do monitor roda. */
function quadros(q: { marcarQuadro: () => void }, n: number, dt: number) {
  for (let i = 0; i < n; i++) {
    relogio += dt;
    q.marcarQuadro();
    const agora = fila;
    fila = [];
    for (const f of agora) f(relogio);
  }
}

test("o começo vem do aparelho", async () => {
  let a = await abrir({ saveData: true });
  assert.equal(a.q.nivel(), 0);
  assert.equal(a.dataset.qualidade, "0");
  a = await abrir({ memoria: 4 });
  assert.equal(a.q.nivel(), 1);
  a = await abrir({ nucleos: 2 });
  assert.equal(a.q.nivel(), 0);
  a = await abrir({ memoria: 8, nucleos: 8 });
  assert.equal(a.q.nivel(), 2);
  assert.equal(a.dataset.qualidade, undefined, "no cheio, sem o atributo");
  a = await abrir(); // sem deviceMemory (o Safari e o Firefox): conta como 8
  assert.equal(a.q.nivel(), 2);
});

test("o orçamento de pixels: igual até 1440 × 900 a DPR 2, menos acima, nunca abaixo de DPR 1", async () => {
  let { q } = await abrir({ dpr: 2 });
  assert.equal(q.dprPara(1440, 900), 2);
  assert.ok(Math.abs(q.dprPara(1920, 1080) - Math.sqrt(2.5)) < 1e-9); // cerca de 1,6 a 1920 × 1080
  assert.equal(q.dprPara(390, 844), 2);
  ({ q } = await abrir({ dpr: 1 }));
  assert.equal(q.dprPara(1440, 900), 1);
  ({ q } = await abrir({ dpr: 3, memoria: 4 })); // o médio: metade dos pixels
  assert.ok(Math.abs(q.dprPara(1440, 900) - Math.SQRT2) < 1e-9);
  ({ q } = await abrir({ dpr: 2, nucleos: 2 })); // o baixo: DPR 1 numa janela comum
  assert.equal(q.dprPara(1440, 900), 1);
  assert.equal(q.dprPara(5000, 3000), 1);
});

test("com quadros em dia, fica no cheio", async () => {
  const { q } = await abrir();
  quadros(q, 600, 16.7);
  assert.equal(q.nivel(), 2);
  assert.deepEqual(eventos, []);
});

test("com atraso sustentado, desce um nível por vez, com a carência, e não sobe", async () => {
  const { q, dataset } = await abrir();
  quadros(q, 91, 40); // o primeiro quadro abre a corrente; 90 intervalos atrasados
  assert.equal(q.nivel(), 1);
  assert.equal(dataset.qualidade, "1");
  assert.deepEqual(eventos, ["site-qualidade"]);
  quadros(q, 60, 40); // 2,4 s: dentro da carência de 3 s
  assert.equal(q.nivel(), 1);
  quadros(q, 200, 40);
  assert.equal(q.nivel(), 0);
  quadros(q, 2000, 16.7); // a folga não devolve o nível
  assert.equal(q.nivel(), 0);
  assert.equal(eventos.length, 2);
});

test("abaixo de 30% de quadros atrasados, não desce; a aba escondida não conta", async () => {
  const { q } = await abrir();
  for (let i = 0; i < 20; i++) {
    quadros(q, 7, 16.7);
    quadros(q, 2, 40); // 2 de 9: 22%
  }
  assert.equal(q.nivel(), 2);
  quadros(q, 1, 5000); // a volta da aba escondida
  quadros(q, 89, 16.7);
  assert.equal(q.nivel(), 2);
});
