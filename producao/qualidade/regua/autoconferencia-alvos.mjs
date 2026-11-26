// Autoconferência do alvo de toque da régua (sondas.mjs, geometria), contra autoconferencia-alvos.html: a área de
// acerto de 44 × 44 px, o pseudoelemento que a amplia, a área que invade a do vizinho e os dois lados (desde 10.11.2026;
// producao/qualidade/02-regua.md, bloco 1). Uso, da raiz do projeto: node ferramentas/regua/autoconferencia-alvos.mjs
// (ou node producao/qualidade/regua/autoconferencia-alvos.mjs, nesta cópia). Não vai para o cliente.
import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { avaliar, geometria } from "./sondas.mjs";

const navegador = await chromium.launch({ channel: "chrome" });
const pagina = await navegador.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 3 });
await pagina.goto(pathToFileURL(path.join(import.meta.dirname, "autoconferencia-alvos.html")).href);
const inicio = performance.now();
const g = await avaliar(pagina, geometria, true);
const ms = Math.round(performance.now() - inicio);
const rolagem = await pagina.evaluate(() => scrollY);
await navegador.close();
console.log(JSON.stringify({ pequenos: g.pequenos, invasoes: g.invasoes, ms }, null, 2));

const pequeno = (id) => g.pequenos.some((t) => t.includes(`#${id}`));
const invade = (a, b) => g.invasoes.some((t) => t.includes(`#${a}`) && t.indexOf(`#${b}`) > t.indexOf(`#${a}`));
assert.ok(!pequeno("ampliado"), "ampliado: o ícone de 20 px com ::after de inset -12px aprova");
assert.ok(!invade("ampliado", "vizinho"), "ampliado: não invade ninguém");
assert.ok(invade("invasor", "vizinho"), "invasor: a área ampliada invade a do vizinho a 8 px");
assert.ok(pequeno("baixo"), "baixo: 44 × 20 reprova pela altura");
assert.ok(!pequeno("cheio"), "cheio: 44 × 44 aprova");
assert.ok(pequeno("estreito"), "estreito: 30 × 48 reprova pela largura");
assert.equal(rolagem, 0, "a sonda devolve a rolagem ao lugar");
console.log(`\nautoconferência dos alvos: 7 verificações passaram (a sonda em ${ms} ms)`);
