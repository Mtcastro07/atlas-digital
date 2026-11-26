// ferramentas/gerar-htaccess.mjs — no site estático, grava out/.htaccess a partir do modelo
// (ferramentas/htaccess.modelo), com o domínio de conteudo/contato.ts. Sem out/ (modo servidor),
// não faz nada (producao/esteira/18-publicacao-e-manutencao.md, seção 3.2).
//
// RASCUNHO=1 (o site no endereço temporário, para o cliente aprovar) e o site de exemplo (`exemplo: true` em
// conteudo/negocio.ts): acrescentam o X-Robots-Tag "noindex, nofollow" a toda resposta, imagens inclusive, e o
// site fica fora da busca (producao/esteira/21-busca-e-ias.md, seção 2).
//
// A política de conteúdo vem de ferramentas/politica.mjs, a mesma função do next.config.ts, com os blocos de politica.json
// (producao/esteira/13-tecnologia-e-estrutura.md, seção 5.4): o estático e o servidor saem iguais.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { lerTecnicas, montarPolitica } from "./politica.mjs";

if (existsSync("out")) {
  const contato = readFileSync("conteudo/contato.ts", "utf8");
  const DOMINIO = contato.match(/^\s*dominio:\s*"([^"]+)"/m)?.[1];
  if (!DOMINIO || !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(DOMINIO)) {
    throw new Error(`gerar-htaccess: domínio ausente ou inválido em conteudo/contato.ts ("${DOMINIO ?? ""}"); sem "www" nem "https://".`);
  }
  const rascunho = process.env.RASCUNHO === "1";
  const exemplo = /^\s*exemplo:\s*true\b/m.test(readFileSync("conteudo/negocio.ts", "utf8"));
  const motivo = exemplo ? "Site de exemplo: fora da busca, sempre." : "Rascunho: fora da busca até a aprovação.";
  const tecnicas = lerTecnicas();
  const politica = montarPolitica({ dominio: DOMINIO, tecnicas });
  if (politica.includes('"')) throw new Error("gerar-htaccess: a política não pode ter aspas duplas (o valor do cabeçalho vai entre elas)");
  const modelo = readFileSync("ferramentas/htaccess.modelo", "utf8");
  if (!modelo.includes("__POLITICA__")) throw new Error("gerar-htaccess: o modelo sem a marca __POLITICA__ (a política escrita à mão divergiria do next.config.ts)");
  const htaccess = modelo
    .replace("__POLITICA__", () => politica)
    .replace("__FORA_DA_BUSCA__\n", rascunho || exemplo ? `  # ${motivo}\n  Header always set X-Robots-Tag "noindex, nofollow"\n` : "")
    .replaceAll("__DOMINIO_RE__", DOMINIO.replaceAll(".", "\\.")) // nas expressões regulares, o ponto escapado
    .replaceAll("__DOMINIO__", DOMINIO);
  writeFileSync("out/.htaccess", htaccess);
  console.log(`export: out/.htaccess gravado para ${DOMINIO}${rascunho || exemplo ? ` (${exemplo ? "exemplo" : "rascunho"}: noindex)` : ""}${tecnicas.length ? `; a política com os blocos ${tecnicas.join(", ")}` : ""}`);
}
