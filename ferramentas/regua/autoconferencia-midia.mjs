// Autoconferência do contraste sobre mídia em movimento (contraste.mjs, medirContrasteSobreMidia; desde 10.11.2026;
// producao/qualidade/02-regua.md, bloco 4, passagem 3b), contra autoconferencia-midia.html. Uso, da raiz do projeto:
// node ferramentas/regua/autoconferencia-midia.mjs (ou node producao/qualidade/regua/autoconferencia-midia.mjs). Não vai
// para o cliente.
import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { medirContrasteSobreMidia } from "./contraste.mjs";

const navegador = await chromium.launch({ channel: "chrome" });
const pagina = await navegador.newPage({ viewport: { width: 800, height: 900 }, reducedMotion: "no-preference" });
await pagina.goto(pathToFileURL(path.join(import.meta.dirname, "autoconferencia-midia.html")).href);
await pagina.waitForFunction(() => [...document.querySelectorAll("video")].every((v) => v.readyState >= 2 && Number.isFinite(v.duration)));
const inicio = performance.now();
const k = await medirContrasteSobreMidia(pagina);
const ms = Math.round(performance.now() - inicio);
await navegador.close();
console.log(JSON.stringify({ ...k, ms }, null, 2));
const achar = (id) => k.textos.find((t) => t.nome.includes(`#${id}`));
assert.ok(achar("alterna"), "alterna: o texto sobre o vídeo se mede");
assert.ok(achar("alterna").quadros >= 20, "alterna: em 24 instantes do laço");
assert.ok(k.falhas.some((f) => f.includes("#alterna")), "alterna: o branco sobre o quadro branco reprova");
assert.ok(achar("alterna").abaixo > 0.3 && achar("alterna").abaixo < 0.7, "alterna: cerca de metade dos quadros abaixo");
assert.ok(achar("escuro") && !k.falhas.some((f) => f.includes("#escuro")), "escuro: o vídeo escuro constante aprova");
assert.ok(achar("escuro").pior > 15, "escuro: ~17:1 em todo quadro");
assert.ok(!achar("degrade"), "degradê: a letra pintada pelo fundo não se mede (vai à mão)");
assert.ok(achar("misturado") && !k.falhas.some((f) => f.includes("#misturado")), "misturado: a cor desenhada (difference) aprova no preto e no branco");
console.log(`\nautoconferência do contraste sobre mídia: 8 verificações passaram (${ms} ms)`);
