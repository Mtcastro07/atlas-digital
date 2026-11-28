// O medidor da complexidade da primeira tela (producao/qualidade/11-design-e-anti-ia.md, seção 12, item 3; a correção
// LD5 de producao/estudos/2026-11-10-limitantes-de-design/; o desempate entre o piso das sete camadas e a complexidade:
// a regra D2). Desde 10.11.2026. Mede; o limite de aviso sai da calibração (o percentil 75 dos premiados do nicho), e
// até ela nada reprova: o relatório só traz os números, e o aviso aparece quando --limite é passado.
//
// O que mede, a 1440 e a 390 px, com o movimento reduzido (o estado final), na primeira tela (ou na tela do caderno):
//   blocos      os elementos folha visíveis (o texto, a imagem, o controle, o ícone, a forma) com 1% da área ou mais;
//   cores       os grupos de cor em OKLab a ΔE de 0,05 ou mais entre si, cada um com 0,5% da área ou mais (a mesma
//               conversão de conferir-cor.mjs);
//   tipos       quais dos tipos de elemento aparecem: título, texto, imagem, controle, ícone, forma, vídeo, canvas;
//   compressão  os bytes do PNG comprimido pela área (bits por pixel), uma medida indireta da complexidade [I]
//               (Reinecke et al., CHI 2013, usam a compressão da imagem como medida de complexidade visual).
//
// Uso, da raiz do site, com o build servido (nunca o next dev), ou sobre o caderno da direção servido:
//   node ferramentas/regua/conferir-complexidade.mjs --base=http://localhost:3100 --pagina=/ [--pagina=/sobre]
//   node ferramentas/regua/conferir-complexidade.mjs --base=http://127.0.0.1:3620/direcao --pagina=/caderno.html --tela=capa
//     [--larguras=1440,390] [--limite=blocos:14,cores:6,tipos:5,bpp:2.5] (o aviso acima de cada limite)
//   node ferramentas/regua/conferir-complexidade.mjs --autoteste
// Saída: o resumo e .regua/complexidade.json, na pasta corrente.

import { mkdir, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { lerPng } from "./png.mjs";

const argumentos = process.argv.slice(2);
const opcao = (nome) => argumentos.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
const BASE = (opcao("base") ?? process.env.BASE ?? "http://localhost:3000").replace(/\/$/, "");
const PAGINAS = argumentos.filter((a) => a.startsWith("--pagina=")).map((a) => a.slice(9));
const LARGURAS = (opcao("larguras") ?? "1440,390").split(",").map(Number);
const TELA = opcao("tela");
const LIMITE = Object.fromEntries((opcao("limite") ?? "").split(",").filter(Boolean).map((p) => p.split(":")).map(([k, v]) => [k, Number(v)]));

// ---------- a cor: sRGB → OKLab (Björn Ottosson; a mesma de conferir-cor.mjs) ----------
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
function oklab(r, g, b) {
  const [R, G, B] = [lin(r), lin(g), lin(b)];
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}

/** Os grupos de cor de uma captura: baldes finos em OKLab, juntados a ΔE < 0,05, e os que têm 0,5% da área ou mais. */
export function gruposDeCor(png, { distancia = 0.05, piso = 0.005, passo = 2 } = {}) {
  const baldes = new Map();
  let n = 0;
  for (let y = 0; y < png.altura; y += passo) {
    for (let x = 0; x < png.largura; x += passo) {
      const i = (y * png.largura + x) * png.canais;
      const [L, a, b] = oklab(png.px[i], png.px[i + 1], png.px[i + 2]);
      const k = `${Math.round(L / 0.02)}|${Math.round(a / 0.02)}|${Math.round(b / 0.02)}`;
      const v = baldes.get(k) ?? { n: 0, L: 0, a: 0, b: 0 };
      v.n++, (v.L += L), (v.a += a), (v.b += b);
      baldes.set(k, v);
      n++;
    }
  }
  const grupos = [];
  for (const v of [...baldes.values()].sort((p, q) => q.n - p.n)) {
    const c = [v.L / v.n, v.a / v.n, v.b / v.n];
    const perto = grupos.find((g) => Math.hypot(g.c[0] - c[0], g.c[1] - c[1], g.c[2] - c[2]) < distancia);
    if (perto) perto.n += v.n;
    else grupos.push({ c, n: v.n });
  }
  return grupos.filter((g) => g.n / n >= piso).map((g) => ({ L: +g.c[0].toFixed(3), a: +g.c[1].toFixed(3), b: +g.c[2].toFixed(3), area: +(g.n / n).toFixed(4) }));
}

// ---------- dentro da página: os blocos e os tipos ----------
function blocosDaTela(seletorDaTela) {
  const tela = seletorDaTela ? document.querySelector(seletorDaTela) : null;
  const caixa = tela ? tela.getBoundingClientRect() : { left: 0, top: 0, right: innerWidth, bottom: innerHeight, width: innerWidth, height: innerHeight };
  const area = caixa.width * caixa.height;
  const corpo = parseFloat(getComputedStyle(document.body).fontSize) || 16;
  const raiz = tela ?? document.body;
  const blocos = [];
  const tipos = new Set();
  for (const el of raiz.querySelectorAll("*")) {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.05) continue;
    const r = el.getBoundingClientRect();
    const l = Math.max(0, Math.min(r.right, caixa.right) - Math.max(r.left, caixa.left));
    const a = Math.max(0, Math.min(r.bottom, caixa.bottom) - Math.max(r.top, caixa.top));
    if (!l || !a) continue;
    const tag = el.tagName.toLowerCase();
    const textoProprio = [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim());
    let tipo = null;
    if (tag === "video") tipo = "video";
    else if (tag === "canvas") tipo = "canvas";
    else if (tag === "img" || tag === "picture" || (cs.backgroundImage.includes("url(") && !textoProprio)) tipo = "imagem";
    else if (tag === "svg") tipo = r.width <= 48 && r.height <= 48 ? "icone" : "forma";
    else if (el.closest("svg")) continue;
    else if (el.matches("a[href], button, input, select, textarea, [role=button]")) tipo = "controle";
    else if (textoProprio) tipo = /^h[1-3]$/.test(tag) || parseFloat(cs.fontSize) >= 2 * corpo ? "titulo" : "texto";
    else if (!el.children.length && (cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.borderTopWidth !== "0px" || cs.backgroundImage !== "none")) tipo = "forma";
    if (!tipo) continue;
    // O controle conta como um bloco só: o texto dentro dele não soma.
    if (tipo !== "controle" && el.parentElement?.closest("a[href], button, [role=button]")) continue;
    const fracao = (l * a) / area;
    if (fracao < 0.01) continue;
    tipos.add(tipo);
    blocos.push({ tipo, fracao: +fracao.toFixed(4), el: `${tag}${el.id ? "#" + el.id : ""}` });
  }
  return { blocos, tipos: [...tipos].sort(), caixa: { x: caixa.left + scrollX, y: caixa.top + scrollY, width: caixa.width, height: caixa.height } };
}

async function medir(navegador, base, caminho, largura, preparar) {
  const contexto = await navegador.newContext({ viewport: { width: largura, height: largura < 1024 ? 844 : 900 }, reducedMotion: "reduce", deviceScaleFactor: 1 });
  if (preparar) await preparar(contexto);
  const pagina = await contexto.newPage();
  try {
    await pagina.goto(base + caminho, { waitUntil: "load" });
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.waitForTimeout(300);
    const seletor = TELA ? `[data-tela="${TELA}"]` : null;
    if (seletor) await pagina.evaluate((s) => document.querySelector(s)?.scrollIntoView({ block: "start", behavior: "instant" }), seletor);
    const b = await pagina.evaluate(blocosDaTela, seletor);
    const bruto = await pagina.screenshot(seletor ? { clip: b.caixa, fullPage: true } : {});
    const png = lerPng(bruto);
    const cores = gruposDeCor(png);
    const bpp = +((bruto.length * 8) / (png.largura * png.altura)).toFixed(3);
    const r = { caminho, largura, blocos: b.blocos.length, cores: cores.length, tipos: b.tipos.length, quaisTipos: b.tipos, bpp, grupos: cores, detalhe: b.blocos.slice(0, 40) };
    r.avisos = Object.entries(LIMITE).filter(([k, v]) => r[k] != null && r[k] > v).map(([k, v]) => `${k} ${r[k]} acima do limite ${v} (o percentil 75 dos premiados do nicho; 11-design-e-anti-ia.md, seção 12)`);
    return r;
  } finally {
    await contexto.close();
  }
}

// ---------- o autoteste ----------
const CASOS = {
  // A tela contida: um título, um lide e uma ação, em duas cores.
  contida: { corpo: `<main style="padding:80px"><h1 style="font-size:96px;margin:0">Livre de dieta.</h1><p>O lide numa linha.</p><a href="#" style="display:inline-block;padding:12px 24px;background:#222;color:#fff">Agendar</a></main>`, espera: (r) => r.blocos <= 4 && r.cores <= 3 && r.tipos <= 3 },
  // A tela cheia: doze cartões em cores diferentes, com ícone, imagem e texto.
  cheia: { corpo: `<main style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:8px">${Array.from({ length: 12 }, (_, i) => `<div style="height:200px;background:hsl(${i * 30} 70% 60%);padding:8px"><svg width="24" height="24"><circle cx="12" cy="12" r="10"/></svg><p style="margin:0">Cartão ${i + 1} com um texto de duas linhas para pesar</p></div>`).join("")}</main>`, espera: (r) => r.blocos >= 12 && r.cores >= 8 },
};
async function autoteste(navegador) {
  const ORIGEM = "http://autoteste.complexidade";
  const preparar = (ctx) =>
    ctx.route(`${ORIGEM}/**`, (rota) => rota.fulfill({ contentType: "text/html", body: `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>body{margin:0;font:16px/1.4 system-ui;background:#fff;color:#111}</style></head><body>${CASOS[new URL(rota.request().url()).pathname.slice(1)].corpo}</body></html>` }));
  let erros = 0;
  const medidas = {};
  for (const largura of [1440, 390]) {
    for (const [nome, caso] of Object.entries(CASOS)) {
      const r = await medir(navegador, ORIGEM, `/${nome}`, largura, preparar);
      medidas[`${nome}-${largura}`] = r;
      const certo = caso.espera(r);
      if (!certo) erros++;
      console.log(`${certo ? "ok" : "ERRO"} · ${largura} px · ${nome}: ${r.blocos} blocos, ${r.cores} cores, ${r.tipos} tipos (${r.quaisTipos.join(", ")}), ${r.bpp} bits por pixel`);
    }
    // A cheia é mais complexa que a contida em cada medida.
    const [c, h] = [medidas[`contida-${largura}`], medidas[`cheia-${largura}`]];
    const ordem = h.blocos > c.blocos && h.cores > c.cores && h.bpp > c.bpp;
    if (!ordem) erros++;
    console.log(`${ordem ? "ok" : "ERRO"} · ${largura} px · a cheia acima da contida nos blocos, nas cores e na compressão`);
  }
  console.log(erros ? `autoteste: ${erros} erro(s)` : "autoteste: os 6 casos conferem");
  process.exitCode = erros ? 1 : 0;
}

// ---------- a rodada ----------
if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const { chromium } = await import("playwright");
  const navegador = await chromium.launch({ channel: "chrome" });
  try {
    if (argumentos.includes("--autoteste")) await autoteste(navegador);
    else {
      if (!PAGINAS.length) throw new Error("Diga as páginas: --pagina=/ (ou --pagina=/caderno.html --tela=capa)");
      const medidas = [];
      for (const caminho of PAGINAS) {
        for (const largura of LARGURAS) {
          const r = await medir(navegador, BASE, caminho, largura);
          medidas.push(r);
          console.log(`${caminho}${TELA ? ` [${TELA}]` : ""} · ${largura} px: ${r.blocos} blocos, ${r.cores} cores, ${r.tipos} tipos (${r.quaisTipos.join(", ")}), ${r.bpp} bits por pixel${r.avisos.length ? ` — aviso: ${r.avisos.join("; ")}` : ""}`);
        }
      }
      await mkdir(".regua", { recursive: true });
      await writeFile(".regua/complexidade.json", JSON.stringify({ quando: new Date().toISOString(), base: BASE, tela: TELA ?? "a primeira", limite: LIMITE, medidas }, null, 2));
      console.log("Relatório em .regua/complexidade.json. Sem --limite, nada se avisa: o limite sai da calibração (11-design-e-anti-ia.md, seção 12).");
    }
  } finally {
    await navegador.close();
  }
}
