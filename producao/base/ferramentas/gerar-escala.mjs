// ferramentas/gerar-escala.mjs — a escala tipográfica da direção, de app/escala.ts para app/escala.css
// (producao/esteira/05-tipografia.md, seção 6.0; producao/03-da-identidade-ao-codigo.md, seção 3). A conta é a de
// lib/escala.ts (testada em testes/escala.test.ts): os oito papéis num clamp() entre as larguras das telas-chave,
// pelo método do Utopia, com os ajustes da seção 6.0 (o h1 do celular nunca abaixo de 40 px; nenhuma faixa acima de
// 2,5 vezes) e as conferências (a ordem dos papéis, o salto entre os títulos, o corpo do celular).
//
// Uso (na raiz do site; o script do package.json liga a remoção de tipos do Node, para ler os .ts):
//   npm run escala                    grava app/escala.css e mostra a tabela, os ajustes e os avisos
//   npm run escala -- --conferir      não grava: sai com 1 se app/escala.css não é o que app/escala.ts gera (o prebuild)
// Sai com 1 se a escala fere uma regra da seção 6.0 (nada se grava). Desde 08.11.2026.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { calcularEscala, cssDaEscala } from "../lib/escala.ts";

const RAIZ = path.resolve(import.meta.dirname, "..");
const CONFIG = path.join(RAIZ, "app/escala.ts");
const SAIDA = path.join(RAIZ, "app/escala.css");
const CONFERIR = process.argv.includes("--conferir");

if (!existsSync(CONFIG)) {
  console.error("gerar-escala: app/escala.ts não existe (o modelo é producao/base/app/escala.ts)");
  process.exit(2);
}
const { escala: config } = await import(pathToFileURL(CONFIG).href);
const escala = calcularEscala(config);
const css = cssDaEscala(escala);

if (CONFERIR) {
  const atual = existsSync(SAIDA) ? readFileSync(SAIDA, "utf8") : "";
  if (escala.erros.length || atual !== css) {
    console.error(
      escala.erros.length
        ? `gerar-escala: a escala de app/escala.ts fere a seção 6.0:\n${escala.erros.map((e) => `  - ${e}`).join("\n")}`
        : "gerar-escala: app/escala.css não confere com app/escala.ts. Rode `npm run escala` e confira a página de tipografia do caderno da direção.",
    );
    process.exit(1);
  }
  console.log(`escala conferida: ${escala.nome}, ${escala.papeis.length} papéis (app/escala.css confere com app/escala.ts)`);
  process.exit(0);
}

const virgula = (n, casas = 2) => String(+n.toFixed(casas)).replace(".", ",");
console.log(`A escala da direção: ${escala.nome} (razão ${virgula(escala.razao.mesa, 3)} na mesa e ${virgula(escala.razao.celular, 3)} no celular; corpo de ${virgula(escala.corpo.mesa)} e ${virgula(escala.corpo.celular)} px; de ${escala.larguras.celular} a ${escala.larguras.mesa} px)\n`);
console.log("  Papel      Celular   Mesa      Faixa");
for (const p of escala.papeis) {
  const faixa = Math.max(p.px.mesa, p.px.celular) / Math.min(p.px.mesa, p.px.celular);
  console.log(`  ${p.papel.padEnd(10)} ${`${virgula(p.px.celular)} px`.padEnd(9)} ${`${virgula(p.px.mesa)} px`.padEnd(9)} ${virgula(faixa)}×${p.ajustes.length ? `   ${p.ajustes.join("; ")}` : ""}`);
}
const de = (papel) => escala.papeis.find((p) => p.papel === papel);
const saltos = [["h2", "h1"], ["h3", "h2"]].map(([b, a]) => `${b}→${a} ${virgula(de(a).px.mesa / de(b).px.mesa)} na mesa e ${virgula(de(a).px.celular / de(b).px.celular)} no celular`);
console.log(`\n  Os saltos: ${saltos.join("; ")}. O h1 tem ${virgula(de("h1").px.mesa / escala.corpo.mesa)} vezes o corpo na mesa.`);
for (const a of escala.avisos) console.log(`  aviso  ${a}`);
if (escala.erros.length) {
  for (const e of escala.erros) console.log(`  FALHA  ${e}`);
  console.log("\nNada gravado: a escala fere a seção 6.0 (producao/esteira/05-tipografia.md).");
  process.exit(1);
}
const antes = existsSync(SAIDA) ? readFileSync(SAIDA, "utf8") : "";
writeFileSync(SAIDA, css);
console.log(`\n${antes === css ? "app/escala.css já estava assim" : "app/escala.css gravado"}. Confira a página de tipografia do caderno e, com o site servido, \`node ferramentas/regua/conferir-escala.mjs\`.`);
