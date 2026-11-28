// A régua da imagem (producao/qualidade/02-regua.md, seção 13; o estudo
// producao/estudos/2026-11-08-imagem-e-qualidade.md, seção 5, que a chama "o portão de imagem"): a ampliação efetiva de
// cada foto desenhada, isto é, quantos pixels de tela cada pixel do arquivo servido ocupa, em cinco perfis de tela.
//
// A conta. s é a escala do arquivo para a caixa, em px CSS por pixel do arquivo, pelo object-fit:
//   cover e fill: o maior entre caixa ÷ arquivo na largura e na altura; contain: o menor; scale-down: min(1, contain);
//   none: img.naturalWidth ÷ arquivo.
// A = s × dpr (os pixels de tela por pixel do arquivo); o alvo é s × min(dpr, 2). Os pixels do arquivo se leem abrindo o
// currentSrc numa imagem nova (new Image(), decode()): o naturalWidth da própria <img> com srcset vem dividido pela
// densidade do candidato escolhido, e mentiria.
//
// Sai com 1 quando alguma foto passa de 1,25× no alvo, em qualquer perfil (a dpr 2, a foto aparece com menos de 80% dos
// pixels, em cada eixo, que a tela pede). Avisos, que não reprovam: o alvo entre 1,0 e 1,25×; a dpr 3, A acima de 1,5×;
// a <img> que não carregou depois da rolagem; e a imagem de fundo (background-image com cover ou contain, sem repetição),
// medida pela mesma conta, como aviso até a calibração (seção 10 da régua). Fica fora da conta o vetor (SVG), a caixa
// de até 2 px e o elemento dentro de [data-ampliacao-livre] (o fundo desfocado de propósito; o motivo vai ao
// decisoes.md; nunca a foto do cliente).
//
// Cada reprovação traz a causa provável: "o sizes mente" (havia candidato maior no srcset, e o navegador não o escolheu:
// corrigir o sizes) ou "falta arquivo ou original" (gerar a largura que falta, se o original tem; senão, reduzir a
// moldura ou pedir o original: producao/esteira/08-imagem-e-fotografia.md).
//
// Os recortes 1:1 (para os críticos: producao/qualidade/11-design-e-anti-ia.md, seção 11.3). Com --recortes=<pasta>, nos
// perfis mesa-2x e celular-3x, cada foto com a caixa maior que 400 px CSS num dos lados é recortada na densidade do
// perfil, sem redução: o pixel da captura é o pixel da tela. O recorte fica dentro do que o modelo vê sem reduzir (até
// 1.920 × 1.920 px, isto é, até 2.576 px no lado maior e até 4.784 blocos de 28 × 28 px), centrado na foto; a foto maior
// que isso sai pelo miolo. Os recortes e o recortes.json (a ampliação de cada um) ficam na pasta; capturas de site de
// cliente ficam fora do git (material/).
//
// Uso, da raiz do site, com o build servido (nunca o next dev):
//   node producao/qualidade/regua/conferir-imagem.mjs --base=http://localhost:3100 --pagina=/ [--pagina=/sobre ...]
//     [--perfil=mesa-2x ...] [--recortes=material/capturas/recortes]
//   node producao/qualidade/regua/conferir-imagem.mjs --autoteste
// Saída: o resumo no terminal e o relatório em .regua/imagem.json, na pasta corrente.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { crc32, deflateSync } from "node:zlib";

const argumentos = process.argv.slice(2);
const opcao = (nome) => argumentos.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
const BASE = (opcao("base") ?? process.env.BASE ?? "http://localhost:3000").replace(/\/$/, "");
const PAGINAS = argumentos.filter((a) => a.startsWith("--pagina=")).map((a) => a.slice(9));
const SO_PERFIS = argumentos.filter((a) => a.startsWith("--perfil=")).map((a) => a.slice(9));
const RECORTES = opcao("recortes");
const PERFIS = [
  { nome: "mesa-1x", viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  { nome: "mesa-2x", viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 },
  { nome: "mesa-larga-1x", viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 },
  { nome: "celular-2x", viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  { nome: "celular-3x", viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
];
const LIMITE = { falha: 1.25, aviso: 1.0, aviso3x: 1.5 };
const RECORTE = { perfis: ["mesa-2x", "celular-3x"], ladoMinimoCss: 400, ladoMaximoPx: 1920, blocos: 4784, bloco: 28 };

// ---------- dentro da página ----------

/** Rola a página inteira, em passos de 80% da tela, para as preguiçosas chegarem, e volta ao topo. */
async function rolarTudo() {
  const passo = innerHeight * 0.8;
  for (let y = 0; y < document.documentElement.scrollHeight; y += passo) {
    scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 150));
  }
  await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 4000); }))));
  scrollTo(0, 0);
}

/** A medida de cada <img> e de cada fundo com cover ou contain. */
async function medirNaPagina() {
  const dpr = devicePixelRatio;
  const saida = [];
  const larguras = (srcset) => (srcset || "").split(",").map((c) => Number(/\s(\d+)w\s*$/.exec(c.trim())?.[1] ?? 0)).filter(Boolean);
  const escala = (fit, cx, W, H, natural) => {
    const sx = cx.width / W, sy = cx.height / H;
    if (fit === "contain") return Math.min(sx, sy);
    if (fit === "scale-down") return Math.min(1, Math.min(sx, sy));
    if (fit === "none") return natural / W;
    return Math.max(sx, sy); // cover e fill
  };
  const abrir = async (src) => {
    const arquivo = new Image();
    arquivo.src = src;
    try { await arquivo.decode(); } catch { return null; }
    return [arquivo.naturalWidth, arquivo.naturalHeight];
  };
  let indice = 0;
  for (const img of document.images) {
    const cx = img.getBoundingClientRect();
    const estilo = getComputedStyle(img);
    if (cx.width < 2 || cx.height < 2 || estilo.visibility === "hidden") continue;
    if (!img.currentSrc) {
      if (img.getAttribute("src") || img.getAttribute("srcset")) saida.push({ tipo: "img", naoCarregou: true, src: img.getAttribute("src") ?? img.getAttribute("srcset"), alt: img.alt.slice(0, 60) });
      continue;
    }
    if (/\.svg(\?|#|$)/i.test(img.currentSrc) || img.currentSrc.startsWith("data:image/svg")) continue;
    const dims = await abrir(img.currentSrc);
    if (!dims) continue;
    const [W, H] = dims;
    const fit = estilo.objectFit;
    const s = escala(fit, cx, W, H, img.naturalWidth);
    const fontes = [img, ...(img.parentElement?.tagName === "PICTURE" ? img.parentElement.querySelectorAll("source") : [])];
    const maior = Math.max(0, ...fontes.flatMap((f) => larguras(f.srcset)));
    img.dataset.reguaImagem = String(indice);
    saida.push({
      tipo: "img", indice: indice++, alt: img.alt.slice(0, 60), src: new URL(img.currentSrc).pathname, arquivo: [W, H],
      caixa: [Math.round(cx.width), Math.round(cx.height)], fit, dpr,
      A: +(s * dpr).toFixed(3), alvo: +(s * Math.min(dpr, 2)).toFixed(3),
      livre: Boolean(img.closest("[data-ampliacao-livre]")), maiorCandidato: maior,
    });
  }
  for (const el of document.querySelectorAll("body *")) {
    const estilo = getComputedStyle(el);
    const fundo = estilo.backgroundImage;
    if (!fundo || fundo === "none" || !/^url\(/.test(fundo) || fundo.includes(",")) continue;
    const tamanho = estilo.backgroundSize;
    if (!/^(cover|contain)$/.test(tamanho) || !/no-repeat/.test(estilo.backgroundRepeat)) continue;
    const src = /^url\("?(.*?)"?\)$/.exec(fundo)?.[1];
    if (!src || /\.svg(\?|#|$)/i.test(src) || src.startsWith("data:image/svg")) continue;
    const cx = el.getBoundingClientRect();
    if (cx.width < 2 || cx.height < 2) continue;
    const dims = await abrir(src);
    if (!dims) continue;
    const s = escala(tamanho, cx, dims[0], dims[1], dims[0]);
    saida.push({
      tipo: "fundo", src: new URL(src, location.href).pathname, arquivo: dims, caixa: [Math.round(cx.width), Math.round(cx.height)],
      fit: tamanho, dpr, A: +(s * dpr).toFixed(3), alvo: +(s * Math.min(dpr, 2)).toFixed(3),
      livre: Boolean(el.closest("[data-ampliacao-livre]")), maiorCandidato: 0,
    });
  }
  return saida;
}

// ---------- a conferência ----------

function classificar(m) {
  if (m.naoCarregou) return { classe: "aviso", causa: "a imagem não carregou depois da rolagem" };
  const causa = m.maiorCandidato > m.arquivo[0] * 1.05 ? "o sizes mente (há candidato maior no srcset)" : "falta arquivo ou original";
  const passa = m.alvo > LIMITE.falha;
  const quase = m.alvo > LIMITE.aviso || (m.dpr === 3 && m.A > LIMITE.aviso3x);
  if (m.tipo === "fundo") return { classe: passa || quase ? "aviso" : "ok", causa: passa ? `fundo acima de ${LIMITE.falha}×: ${causa}` : causa };
  return { classe: passa ? "falha" : quase ? "aviso" : "ok", causa };
}

/** O recorte 1:1 de uma foto, centrado, dentro do limite de leitura do modelo. */
async function recortar(pagina, m, perfil, destino, caminho) {
  const alvo = pagina.locator(`img[data-regua-imagem="${m.indice}"]`);
  await alvo.scrollIntoViewIfNeeded();
  await pagina.waitForTimeout(250);
  const r = await alvo.evaluate((el) => { const c = el.getBoundingClientRect(); return { x: c.left, y: c.top, w: c.width, h: c.height }; });
  const dpr = perfil.deviceScaleFactor;
  const janela = perfil.viewport;
  let wPx = Math.min(r.w * dpr, RECORTE.ladoMaximoPx, janela.width * dpr);
  let hPx = Math.min(r.h * dpr, RECORTE.ladoMaximoPx, janela.height * dpr);
  while (Math.ceil(wPx / RECORTE.bloco) * Math.ceil(hPx / RECORTE.bloco) > RECORTE.blocos) { if (wPx >= hPx) wPx -= RECORTE.bloco; else hPx -= RECORTE.bloco; }
  const w = Math.floor(wPx / dpr), h = Math.floor(hPx / dpr);
  const cxCentro = Math.min(Math.max(r.x + r.w / 2, w / 2), janela.width - w / 2);
  const cyCentro = Math.min(Math.max(r.y + r.h / 2, h / 2), janela.height - h / 2);
  const clip = { x: Math.max(0, cxCentro - w / 2), y: Math.max(0, cyCentro - h / 2), width: w, height: h };
  const nome = `${(caminho.replace(/\W+/g, "-").replace(/^-|-$/g, "") || "inicio")}--${perfil.nome}--${String(m.indice).padStart(2, "0")}-${path.basename(m.src).replace(/\.\w+$/, "")}.png`;
  await pagina.screenshot({ path: path.join(destino, nome), clip, animations: "disabled" });
  return { arquivo: nome, pixels: [w * dpr, h * dpr], inteira: w >= Math.floor(r.w) && h >= Math.floor(r.h) };
}

async function conferir(navegador, base, caminho, perfil, { preparar, recortes } = {}) {
  const { nome, ...opcoes } = perfil;
  const contexto = await navegador.newContext({ ...opcoes, reducedMotion: "reduce" });
  if (preparar) await preparar(contexto);
  const pagina = await contexto.newPage();
  try {
    await pagina.goto(base + caminho, { waitUntil: "networkidle" });
    await pagina.evaluate(rolarTudo);
    const medidas = (await pagina.evaluate(medirNaPagina)).filter((m) => !m.livre).map((m) => ({ ...m, ...classificar(m) }));
    const cortes = [];
    if (recortes && RECORTE.perfis.includes(nome)) {
      await mkdir(recortes, { recursive: true });
      for (const m of medidas.filter((x) => x.tipo === "img" && Math.max(...x.caixa) > RECORTE.ladoMinimoCss)) {
        cortes.push({ src: m.src, A: m.A, alvo: m.alvo, ...(await recortar(pagina, m, perfil, recortes, caminho)) });
      }
    }
    return { medidas, cortes };
  } finally {
    await contexto.close();
  }
}

// ---------- o autoteste: imagens sintéticas de tamanho conhecido ----------

/** Um PNG de largura × altura, num degradê (para decodificar como foto), sem dependência. */
function png(largura, altura) {
  const linha = Buffer.alloc(1 + largura * 3);
  const linhas = [];
  for (let y = 0; y < altura; y++) {
    linha[0] = 0;
    for (let x = 0; x < largura; x++) { linha[1 + x * 3] = (x * 255) / largura; linha[2 + x * 3] = (y * 255) / altura; linha[3 + x * 3] = 128; }
    linhas.push(Buffer.from(linha));
  }
  const pedaco = (tipo, dados) => {
    const t = Buffer.from(tipo, "ascii");
    const tamanho = Buffer.alloc(4); tamanho.writeUInt32BE(dados.length);
    const soma = Buffer.alloc(4); soma.writeUInt32BE(crc32(Buffer.concat([t, dados])) >>> 0);
    return Buffer.concat([tamanho, t, dados, soma]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(largura, 0); ihdr.writeUInt32BE(altura, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), pedaco("IHDR", ihdr), pedaco("IDAT", deflateSync(Buffer.concat(linhas))), pedaco("IEND", Buffer.alloc(0))]);
}

const IMAGENS = { "600x400": [600, 400], "1200x800": [1200, 800], "800x533": [800, 533], "2400x1600": [2400, 1600], "540x360": [540, 360], "600x200": [600, 200], "3000x2000": [3000, 2000] };
// Em cada caso: a classe esperada em cada perfil (na ordem de PERFIS: mesa-1x, mesa-2x, mesa-larga-1x, celular-2x, celular-3x).
const CASOS = {
  certa: { corpo: `<img alt="certa" src="/i/600x400.png" srcset="/i/600x400.png 600w, /i/1200x800.png 1200w" sizes="300px" style="width:300px;height:200px">`, espera: ["ok", "ok", "ok", "ok", "ok"] },
  esticada: { corpo: `<img alt="esticada" src="/i/600x400.png" style="display:block;width:100%;height:400px;object-fit:cover">`, espera: ["falha", "falha", "falha", "falha", "falha"] },
  "sizes-mente": { corpo: `<img alt="sizes" src="/i/800x533.png" srcset="/i/800x533.png 800w, /i/2400x1600.png 2400w" sizes="10vw" style="display:block;width:100%;height:auto">`, espera: ["falha", "falha", "falha", "ok", "ok"], causa: "sizes" },
  // Com contain, vale o menor eixo (s = 1); com cover, valeria o maior (s = 3) e reprovaria até a dpr 1.
  contain: { corpo: `<img alt="contain" src="/i/600x200.png" style="width:600px;height:600px;object-fit:contain">`, espera: ["ok", "falha", "ok", "falha", "falha"] },
  quase: { corpo: `<img alt="quase" src="/i/540x360.png" style="width:300px;height:200px">`, espera: ["ok", "aviso", "ok", "aviso", "aviso"] },
  livre: { corpo: `<div data-ampliacao-livre><img alt="livre" src="/i/600x400.png" style="display:block;width:100%;height:400px;object-fit:cover"></div>`, espera: [] },
  vetor: { corpo: `<img alt="vetor" src="/i/logo.svg" style="width:800px;height:400px">`, espera: [] },
  fundo: { corpo: `<div style="height:600px;background:url(/i/600x400.png) center/cover no-repeat"></div>`, espera: ["aviso", "aviso", "aviso", "aviso", "aviso"] },
  sangria: { corpo: `<img alt="sangria" src="/i/3000x2000.png" style="display:block;width:100%;height:auto">`, espera: ["ok", "ok", "ok", "ok", "ok"] },
};

async function autoteste(navegador) {
  const ORIGEM = "http://autoteste.imagem";
  const arquivos = Object.fromEntries(Object.entries(IMAGENS).map(([n, [w, h]]) => [n, png(w, h)]));
  const preparar = (ctx) =>
    ctx.route(`${ORIGEM}/**`, (rota) => {
      const caminho = new URL(rota.request().url()).pathname;
      if (caminho === "/i/logo.svg") return rota.fulfill({ contentType: "image/svg+xml", body: `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="40"><rect width="80" height="40" fill="#39442b"/></svg>` });
      if (caminho.startsWith("/i/")) return rota.fulfill({ contentType: "image/png", body: arquivos[caminho.slice(3).replace(".png", "")] });
      const caso = CASOS[caminho.slice(1)];
      return rota.fulfill({ contentType: "text/html", body: `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{margin:0}</style></head><body>${caso.corpo}</body></html>` });
    });
  let erros = 0;
  let casos = 0;
  const pasta = path.join(".regua", "autoteste-recortes");
  for (const [nome, caso] of Object.entries(CASOS)) {
    const classes = [];
    let causa = "";
    let corte = null;
    for (const perfil of PERFIS) {
      const { medidas, cortes } = await conferir(navegador, ORIGEM, `/${nome}`, perfil, { preparar, recortes: nome === "sangria" ? pasta : undefined });
      if (medidas[0]) { classes.push(medidas[0].classe); causa ||= medidas[0].classe === "falha" ? medidas[0].causa : ""; }
      if (cortes[0] && perfil.nome === "mesa-2x") corte = cortes[0];
    }
    casos++;
    const certo = JSON.stringify(classes) === JSON.stringify(caso.espera) && (!caso.causa || causa.includes(caso.causa));
    if (!certo) erros++;
    console.log(`${certo ? "ok" : "ERRO"} · ${nome}: esperava [${caso.espera.join(", ")}], deu [${classes.join(", ")}]${caso.causa ? ` (causa: ${causa})` : ""}`);
    if (nome === "sangria") {
      casos++;
      // A 1440 px CSS e dpr 2, a foto de 2880 px de tela sai pelo miolo: 1.920 × 1.920 px, no máximo.
      const certoCorte = corte && corte.pixels[0] <= 1920 && corte.pixels[1] <= 1920 && Math.ceil(corte.pixels[0] / 28) * Math.ceil(corte.pixels[1] / 28) <= 4784 && !corte.inteira;
      if (!certoCorte) erros++;
      console.log(`${certoCorte ? "ok" : "ERRO"} · o recorte 1:1 da sangria a dpr 2: ${corte ? `${corte.pixels.join(" × ")} px, ${corte.inteira ? "inteira" : "pelo miolo"}` : "nenhum"} (${pasta})`);
    }
  }
  console.log(erros ? `autoteste: ${erros} de ${casos} caso(s) errado(s)` : `autoteste: os ${casos} casos conferem`);
  process.exitCode = erros ? 1 : 0;
}

// ---------- a régua ----------

const { chromium } = await import("playwright");
const navegador = await chromium.launch({ channel: "chrome" });
try {
  if (argumentos.includes("--autoteste")) {
    await autoteste(navegador);
  } else {
    if (!PAGINAS.length) throw new Error("Diga as páginas: --pagina=/ --pagina=/sobre");
    const perfis = SO_PERFIS.length ? PERFIS.filter((p) => SO_PERFIS.includes(p.nome)) : PERFIS;
    const relatorio = { quando: new Date().toISOString(), base: BASE, limite: LIMITE, medidas: [], recortes: [] };
    let falhas = 0;
    for (const caminho of PAGINAS) {
      for (const perfil of perfis) {
        const { medidas, cortes } = await conferir(navegador, BASE, caminho, perfil, { recortes: RECORTES });
        const ruins = medidas.filter((m) => m.classe !== "ok");
        falhas += medidas.filter((m) => m.classe === "falha").length;
        const pior = medidas.filter((m) => !m.naoCarregou).reduce((a, m) => Math.max(a, m.alvo), 0);
        console.log(`${caminho} · ${perfil.nome}: ${medidas.length} imagem(ns), o pior alvo ${String(pior).replace(".", ",")}× — ${ruins.some((m) => m.classe === "falha") ? "REPROVA" : "aprova"}`);
        for (const m of ruins) {
          if (m.naoCarregou) { console.log(`  ! ${m.src}: ${m.causa}`); continue; }
          console.log(`  ${m.classe === "falha" ? "✗" : "!"} ${m.tipo === "fundo" ? "fundo " : ""}${m.src} ${m.arquivo.join("×")} → ${m.caixa.join("×")} (${m.fit}): ${m.A}× a dpr ${m.dpr}, ${m.alvo}× no alvo; ${m.causa}`);
        }
        relatorio.medidas.push(...medidas.map((m) => ({ caminho, perfil: perfil.nome, ...m })));
        relatorio.recortes.push(...cortes.map((c) => ({ caminho, perfil: perfil.nome, ...c })));
      }
    }
    if (RECORTES) {
      // Rodado página por página (11.3, item 3), o recortes.json soma as páginas: os da mesma página e perfil se trocam,
      // os das outras ficam (14.11.2026; antes, cada execução regravava o arquivo com a última página).
      const arquivo = path.join(RECORTES, "recortes.json");
      let anteriores = [];
      try {
        anteriores = JSON.parse(await readFile(arquivo, "utf8"));
      } catch {}
      const feitosAgora = new Set(PAGINAS.flatMap((c) => perfis.map((p) => `${c} ${p.nome}`)));
      const juntos = [...anteriores.filter((c) => !feitosAgora.has(`${c.caminho} ${c.perfil}`)), ...relatorio.recortes];
      await writeFile(arquivo, JSON.stringify(juntos, null, 2));
      console.log(`${relatorio.recortes.length} recorte(s) 1:1 em ${RECORTES} (${juntos.length} no recortes.json)`);
    }
    await mkdir(".regua", { recursive: true });
    await writeFile(".regua/imagem.json", JSON.stringify(relatorio, null, 2));
    console.log(falhas ? `REPROVA: ${falhas} foto(s) acima de ${String(LIMITE.falha).replace(".", ",")}× no alvo` : "APROVA");
    process.exitCode = falhas ? 1 : 0;
  }
} finally {
  await navegador.close();
}
