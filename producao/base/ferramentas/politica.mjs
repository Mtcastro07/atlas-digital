// ferramentas/politica.mjs — a política de conteúdo num lugar só (producao/esteira/13-tecnologia-e-estrutura.md, seções 5
// e 5.4). O next.config.ts (o modo servidor) e o gerar-htaccess.mjs (o estático) a montam daqui: as duas saem iguais por
// construção, e o "mude as duas juntas" deixou de existir (desde 10.11.2026).
//
// A política de referência não muda. O site que usa uma técnica que o navegador recusa com ela (o WASM do Rive e do
// dotLottie, o worker de blob: do Draco e do KTX2, a textura embutida no .glb, o vídeo em fluxo adaptativo) liga só o
// bloco dela em politica.json, na raiz do site, com a razão também no decisoes.md:
//   { "tecnicas": ["wasm", "worker-blob"], "razao": "o Rive da capa; decisoes.md, 12.11.2026" }
// Nenhum bloco acrescenta domínio: tudo continua 'self' ou criado pela própria página (blob:). Nunca 'unsafe-eval' no site
// publicado (ele abre o eval do JavaScript e anula o 'wasm-unsafe-eval'), nem data: em script-src ou worker-src.
// Sem dependência; o teste está em testes/politica.test.ts.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

/** Os blocos por técnica (13-tecnologia-e-estrutura.md, seção 5.4): a diretiva e o que cada um acrescenta. */
export const BLOCOS = Object.freeze({
  // O Rive, o dotLottie, o decodificador Draco em WASM, o transcodificador Basis (KTX2), o Meshopt.
  wasm: { "script-src": ["'wasm-unsafe-eval'"] },
  // O worker criado de um Blob (o DRACOLoader e o KTX2Loader do three.js, o DotLottieWorker). Diretiva própria: sem ela,
  // o worker cai no script-src, e o blob: lá abriria script.
  "worker-blob": { "worker-src": ["'self'", "blob:"] },
  // A textura embutida no .glb, aberta por URL.createObjectURL e lida por fetch (connect-src) ou por <img> (img-src).
  "imagem-blob": { "img-src": ["blob:"], "connect-src": ["blob:"] },
  // O vídeo por MediaSource (o HLS fora do Safari), que toca de um endereço blob:.
  "video-fluxo": { "media-src": ["'self'", "blob:"] },
});

/** O que cada bloco destrava, para a pista da régua e para as mensagens. */
export const PARA_QUE = Object.freeze({
  wasm: "o WASM (Rive, dotLottie, Draco, KTX2, Meshopt)",
  "worker-blob": "o worker de blob: (Draco, KTX2, DotLottieWorker)",
  "imagem-blob": "a imagem de blob: (a textura embutida no .glb)",
  "video-fluxo": "o vídeo por MediaSource (o HLS fora do Safari)",
});

/**
 * A política de conteúdo, como texto do cabeçalho.
 * @param {{ dominio: string, desenvolvimento?: boolean, tecnicas?: string[] }} opcoes
 * @returns {string}
 */
export function montarPolitica({ dominio, desenvolvimento = false, tecnicas = [] }) {
  if (!dominio || !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(dominio)) {
    throw new Error(`politica: domínio ausente ou inválido ("${dominio ?? ""}"); sem "www" nem "https://".`);
  }
  /** @type {Record<string, string[]>} */
  const d = {
    "default-src": ["'self'"],
    // 'unsafe-inline' é inevitável sem páginas dinâmicas (os dados da página em <script>); no next dev, o eval do
    // recarregamento. Nunca no build.
    "script-src": ["'self'", "'unsafe-inline'", ...(desenvolvimento ? ["'unsafe-eval'"] : [])],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:"],
    "font-src": ["'self'"],
    "connect-src": ["'self'", ...(desenvolvimento ? ["ws:"] : [])],
    "frame-src": ["'self'"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'self'", `https://${dominio}`, `https://*.${dominio}`],
  };
  for (const t of tecnicas) {
    const bloco = BLOCOS[/** @type {keyof typeof BLOCOS} */ (t)];
    if (!bloco) throw new Error(`politica.json: técnica desconhecida "${t}" (os blocos: ${Object.keys(BLOCOS).join(", ")})`);
    for (const [diretiva, valores] of Object.entries(bloco)) d[diretiva] = [...new Set([...(d[diretiva] ?? []), ...valores])];
  }
  // A frame-ancestors fica por último, como sempre esteve; as diretivas novas (worker-src, media-src) entram antes dela.
  const { "frame-ancestors": ancestrais, ...resto } = d;
  return [...Object.entries(resto), ["frame-ancestors", ancestrais]].map(([k, v]) => `${k} ${v.join(" ")}`).join("; ");
}

/**
 * As técnicas declaradas em politica.json, na raiz do site (sem o arquivo, nenhuma).
 * @param {string} [raiz] a pasta do site (padrão: a corrente, de onde o next build e o postbuild rodam)
 * @returns {string[]}
 */
export function lerTecnicas(raiz = process.cwd()) {
  const arquivo = path.join(raiz, "politica.json");
  if (!existsSync(arquivo)) return [];
  const json = JSON.parse(readFileSync(arquivo, "utf8"));
  const tecnicas = json.tecnicas ?? [];
  if (!Array.isArray(tecnicas) || tecnicas.some((t) => typeof t !== "string")) {
    throw new Error('politica.json: "tecnicas" é uma lista de nomes de bloco (por exemplo, ["wasm", "worker-blob"])');
  }
  if (tecnicas.length && !String(json.razao ?? "").trim()) {
    throw new Error('politica.json: cada bloco ligado pede a razão ("razao": "o Rive da capa; decisoes.md, <data>")');
  }
  for (const t of tecnicas) if (!(t in BLOCOS)) throw new Error(`politica.json: técnica desconhecida "${t}" (os blocos: ${Object.keys(BLOCOS).join(", ")})`);
  return tecnicas;
}
