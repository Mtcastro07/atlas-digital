// testes/politica.test.ts — a política de conteúdo num lugar só (ferramentas/politica.mjs; producao/esteira/
// 13-tecnologia-e-estrutura.md, seção 5.4): a de referência, os blocos por técnica e as travas. Desde 10.11.2026.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { BLOCOS, lerTecnicas, montarPolitica } from "../ferramentas/politica.mjs";

const dominio = "exemplo.com.br";

test("política: a de referência é a de sempre (a que o next.config.ts e o .htaccess traziam escrita à mão)", () => {
  assert.equal(
    montarPolitica({ dominio }),
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self' https://exemplo.com.br https://*.exemplo.com.br",
  );
  // No next dev, o eval e o websocket do recarregamento; nunca no build.
  const dev = montarPolitica({ dominio, desenvolvimento: true });
  assert.match(dev, /script-src 'self' 'unsafe-inline' 'unsafe-eval';/);
  assert.match(dev, /connect-src 'self' ws:;/);
});

test("política: cada bloco acrescenta só a sua diretiva, sem domínio, e a frame-ancestors fica por último", () => {
  assert.match(montarPolitica({ dominio, tecnicas: ["wasm"] }), /script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval';/);
  assert.match(montarPolitica({ dominio, tecnicas: ["worker-blob"] }), /; worker-src 'self' blob:; frame-ancestors /);
  const imagem = montarPolitica({ dominio, tecnicas: ["imagem-blob"] });
  assert.match(imagem, /img-src 'self' data: blob:;/);
  assert.match(imagem, /connect-src 'self' blob:;/);
  assert.match(montarPolitica({ dominio, tecnicas: ["video-fluxo"] }), /; media-src 'self' blob:; frame-ancestors /);
  // O mesmo bloco duas vezes não repete o valor.
  assert.equal(montarPolitica({ dominio, tecnicas: ["wasm", "wasm"] }), montarPolitica({ dominio, tecnicas: ["wasm"] }));
});

test("política: nenhuma montagem tem http fora da frame-ancestors, 'unsafe-eval' no build, nem data: em script ou worker", () => {
  const todos = Object.keys(BLOCOS);
  const combinacoes = [[], ...todos.map((t) => [t]), todos];
  for (const tecnicas of combinacoes) {
    const p = montarPolitica({ dominio, tecnicas });
    const semAncestrais = p.split("; ").filter((d) => !d.startsWith("frame-ancestors")).join("; ");
    assert.doesNotMatch(semAncestrais, /https?:/, `domínio de fora com ${tecnicas.join(", ") || "a referência"}`);
    assert.doesNotMatch(p, /'unsafe-eval'/);
    for (const d of p.split("; ").filter((d) => /^(script|worker)-src /.test(d))) assert.doesNotMatch(d, /\bdata:/);
  }
});

test("política: o bloco desconhecido e o domínio inválido param a montagem", () => {
  assert.throws(() => montarPolitica({ dominio, tecnicas: ["webgpu"] }), /técnica desconhecida "webgpu"/);
  assert.throws(() => montarPolitica({ dominio: "https://exemplo.com.br" }), /domínio/);
});

test("política: politica.json — vazio ou ausente, nenhum bloco; ligado, pede a razão", () => {
  const pasta = mkdtempSync(path.join(tmpdir(), "politica-"));
  assert.deepEqual(lerTecnicas(pasta), []);
  writeFileSync(path.join(pasta, "politica.json"), JSON.stringify({ tecnicas: ["wasm"] }));
  assert.throws(() => lerTecnicas(pasta), /razão/);
  writeFileSync(path.join(pasta, "politica.json"), JSON.stringify({ tecnicas: ["wasm", "worker-blob"], razao: "o Rive da capa" }));
  assert.deepEqual(lerTecnicas(pasta), ["wasm", "worker-blob"]);
  writeFileSync(path.join(pasta, "politica.json"), JSON.stringify({ tecnicas: ["eval"], razao: "x" }));
  assert.throws(() => lerTecnicas(pasta), /desconhecida/);
  // O da base: nenhum bloco.
  assert.deepEqual(lerTecnicas(path.join(import.meta.dirname, "..")), []);
});

test("política: o modelo do .htaccess recebe a política pela marca, sem nenhuma escrita à mão", () => {
  const modelo = readFileSync(path.join(import.meta.dirname, "../ferramentas/htaccess.modelo"), "utf8");
  assert.match(modelo, /Header always set Content-Security-Policy "__POLITICA__"/);
  assert.doesNotMatch(modelo, /default-src/);
  const config = readFileSync(path.join(import.meta.dirname, "../next.config.ts"), "utf8");
  assert.match(config, /montarPolitica\(/);
  assert.doesNotMatch(config, /"default-src/);
});
