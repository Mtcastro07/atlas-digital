// pista-da-politica.mjs — a causa e o conserto de cada violação da política de conteúdo que a régua acusa (bloco 5;
// producao/qualidade/02-regua.md, bloco 5; producao/esteira/13-tecnologia-e-estrutura.md, seção 5.4). Desde 10.11.2026.
// A violação continua falha; a pista diz qual bloco de politica.json falta, ou que o recurso é de outro domínio. Lê a
// diretiva efetiva (effectiveDirective) e o endereço recusado (blockedURI) do evento securitypolicyviolation. O texto
// exato do blockedURI de cada navegador se confere na autoconferência (autoconferencia-politica.mjs): no Chrome,
// "wasm-eval" para o WebAssembly, "eval" para o eval, "blob" para o endereço blob:, "data" para o data:.

const SECAO = "13-tecnologia-e-estrutura.md, seção 5.4";

/**
 * @param {string} diretiva a diretiva efetiva (por exemplo, "script-src" ou "worker-src")
 * @param {string} bloqueado o blockedURI do evento ("wasm-eval", "blob", "https://…", "inline")
 * @returns {string} a pista, ou "" quando não há conserto conhecido
 */
export function pistaDaPolitica(diretiva, bloqueado) {
  const d = String(diretiva ?? "").replace(/-(elem|attr)$/, "");
  const b = String(bloqueado ?? "");
  if (b === "wasm-eval" || (d === "script-src" && /^wasm/.test(b))) {
    return `o ${d} recusou a compilação do WebAssembly (Rive, dotLottie, Draco, KTX2, Meshopt): ligue o bloco "wasm" em politica.json (${SECAO})`;
  }
  if (b === "eval") {
    return `o ${d} recusou o eval do JavaScript: nunca 'unsafe-eval' no site publicado; troque a peça (o lottie-web com expressões: a versão sem expressões) (${SECAO})`;
  }
  if (/^blob/.test(b)) {
    if (d === "worker-src" || d === "script-src" || d === "child-src") return `o ${d} recusou o worker de blob: (Draco, KTX2, DotLottieWorker): ligue o bloco "worker-blob" em politica.json (${SECAO})`;
    if (d === "img-src" || d === "connect-src") return `o ${d} recusou a imagem de blob: (a textura embutida no .glb): ligue o bloco "imagem-blob" em politica.json (${SECAO})`;
    if (d === "media-src") return `o ${d} recusou o vídeo de blob: (o HLS por MediaSource): ligue o bloco "video-fluxo" em politica.json (${SECAO})`;
    return `o ${d} recusou um endereço blob:, que nenhum bloco libera: confira a técnica (${SECAO})`;
  }
  if (/^data/.test(b) && (d === "script-src" || d === "worker-src")) {
    return `o ${d} recusou um data:, que nunca entra em script nem em worker: sirva o arquivo do próprio site (${SECAO})`;
  }
  if (/^https?:/.test(b)) {
    return "pedido a outro domínio: sirva o arquivo do próprio site (15-desempenho.md, seção 5.12; 13-tecnologia-e-estrutura.md, seção 3.8, regra 2)";
  }
  return "";
}
