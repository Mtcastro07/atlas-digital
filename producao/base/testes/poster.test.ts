// testes/poster.test.ts — o pôster assado de cada cena está em dia com ela (ferramentas/assar-poster.mjs; producao/esteira/
// 09-movimento.md, seção 7, condição 4). Para cada conteudo/cenas/<nome>.json: os arquivos da cena com o mesmo resumo de
// quando o pôster foi assado, e as imagens em public/. A base não tem cena: o teste passa sem nada a conferir. Desde 10.11.2026.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

const RAIZ = path.join(import.meta.dirname, "..");
const PASTA = path.join(RAIZ, "conteudo", "cenas");
const cenas = existsSync(PASTA) ? readdirSync(PASTA).filter((f) => f.endsWith(".json")) : [];
const resumo = (arquivo: string) => createHash("sha256").update(readFileSync(arquivo)).digest("hex");

test("pôster: cada cena assada tem o pôster em dia com os arquivos dela", () => {
  for (const f of cenas) {
    const r = JSON.parse(readFileSync(path.join(PASTA, f), "utf8")) as {
      nome: string;
      arquivos: Record<string, string>;
      imagens: { avif: string; webp: string }[];
    };
    for (const [arquivo, antes] of Object.entries(r.arquivos)) {
      const caminho = path.join(RAIZ, arquivo);
      assert.ok(existsSync(caminho), `${r.nome}: o arquivo da cena ${arquivo} sumiu; asse o pôster de novo (ferramentas/assar-poster.mjs)`);
      assert.equal(resumo(caminho), antes, `${r.nome}: ${arquivo} mudou depois do pôster; asse de novo (ferramentas/assar-poster.mjs)`);
    }
    for (const i of r.imagens) for (const img of [i.avif, i.webp]) assert.ok(existsSync(path.join(RAIZ, "public", img)), `${r.nome}: falta public${img}`);
  }
});
