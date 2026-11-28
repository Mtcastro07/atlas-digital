// A conferência da cor (producao/qualidade/02-regua.md, seção 14; a regra em producao/esteira/19-o-padrao-atlas.md,
// seção 5, e producao/esteira/06-cor-forma-e-superficie.md; o código de partida, testado no estudo
// producao/estudos/2026-11-08-cor-e-harmonia.md, seção 6): a estrutura de cor de cada página, medida no que o navegador
// desenha.
//
// Mede, por página e largura, na captura inteira (densidade 1, movimento reduzido):
//   - as cenas: [data-cena], senão os filhos de <main> e o <footer>, com 120 px de altura ou mais;
//   - o fundo de cada cena, pelos pixels: a cor mais frequente dentro da caixa, em baldes de OKLab (assim valem o
//     pseudoelemento, o grão e o degradê); a cobertura diz quanto da cena a moda ocupa;
//   - os fundos de cena distintos (dois fundos a ΔE OKLab abaixo de 0,03 são o mesmo) e a área de cada um na página
//     inteira (cada pixel amostrado, a cada 6 × 12 px, vai ao fundo mais próximo, abaixo de 0,035; o resto é foto,
//     texto e peça);
//   - o salto entre cenas vizinhas: ΔL, ΔC e Δh (o matiz só conta quando as duas têm croma de 0,02 ou mais);
//   - a emenda de cada passagem: corte seco (um só salto de 2 px leva 60% ou mais da diferença de L medida de 40 px
//     acima a 40 px abaixo), foto ou peça sobre a divisa (o desvio de L de uma linha acima de 0,06), névoa (40% ou mais
//     da passagem, e 60 px ou mais, com L de 0,45 a 0,80 e croma abaixo de 0,035) ou degradê de N px.
// Avisa, e nunca reprova (nasce como aviso, pela seção 10 da régua, até a calibração em dez rodadas):
//   - os fundos acima do orçamento (--fundos=N) e os cortes secos acima do orçamento (--cortes=N), que vêm do mapa de
//     valor do identidade.md;
//   - o salto duplo: o corte seco com ΔL de 0,35 ou mais e Δh de 45° ou mais;
//   - a névoa.
// O contraste, que é lei, continua na régua (bloco 4), como falha. A cor do logotipo do cliente não é marca de IA
// (producao/esteira/11-anti-ia.md, seção 6): esta conferência mede a estrutura, não julga a paleta.
//
// Uso, da raiz do site, com o build servido (nunca o next dev):
//   node producao/qualidade/regua/conferir-cor.mjs --base=http://localhost:3100 --pagina=/ [--pagina=/sobre ...]
//     [--larguras=1440,390] [--fundos=3] [--cortes=2]
//   node producao/qualidade/regua/conferir-cor.mjs --autoteste
// Saída: o resumo no terminal e o relatório em .regua/cor.json, na pasta corrente. Sai com 0 (só avisa), salvo erro.

import { mkdir, writeFile } from "node:fs/promises";
import { lerPng } from "./png.mjs";

const argumentos = process.argv.slice(2);
const opcao = (nome) => argumentos.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
const BASE = (opcao("base") ?? process.env.BASE ?? "http://localhost:3000").replace(/\/$/, "");
const PAGINAS = argumentos.filter((a) => a.startsWith("--pagina=")).map((a) => a.slice(9));
const LARGURAS = (opcao("larguras") ?? "1440,390").split(",").map(Number);
const ORCAMENTO = { fundos: Number(opcao("fundos") ?? 3), cortes: Number(opcao("cortes") ?? 2) };
const LIMIAR = {
  mesmoFundo: 0.03, area: 0.035, cromaDoMatiz: 0.02, liso: 0.06, corte: 0.6,
  duplo: { dL: 0.35, dh: 45 }, nevoa: { parte: 0.4, minimo: 60, Lmin: 0.45, Lmax: 0.8, croma: 0.035 },
};

// ---------- a cor: sRGB de 8 bits → OKLab → OKLCH (Björn Ottosson) ----------

const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
function oklch([r, g, b]) {
  const [R, G, B] = [lin(r), lin(g), lin(b)];
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const Bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { L, a: A, b: Bb, C: Math.hypot(A, Bb), h: ((Math.atan2(Bb, A) * 180) / Math.PI + 360) % 360 };
}
const dE = (x, y) => Math.hypot(x.L - y.L, x.a - y.a, x.b - y.b);
const dh = (x, y) => { const d = Math.abs(x.h - y.h) % 360; return d > 180 ? 360 - d : d; };
const f = (x, d = 2) => x.toFixed(d).replace(".", ",");

// ---------- a análise de uma captura ----------

/** Os fundos, as áreas e as emendas de uma página, a partir das cenas e da captura inteira em PNG. */
function analisar(cenas, png) {
  const px = (x, y) => { const i = (y * png.largura + x) * png.canais; return [png.px[i], png.px[i + 1], png.px[i + 2]]; };
  for (const c of cenas) {
    const baldes = new Map();
    let n = 0;
    for (let y = Math.max(0, Math.round(c.topo)); y < Math.min(png.altura, c.topo + c.altura); y += 6) {
      for (let x = 0; x < png.largura; x += 12) {
        const o = oklch(px(x, y));
        const k = `${Math.round(o.L / 0.04)}|${Math.round(o.a / 0.02)}|${Math.round(o.b / 0.02)}`;
        const v = baldes.get(k) ?? { n: 0, L: 0, a: 0, b: 0 };
        v.n++; v.L += o.L; v.a += o.a; v.b += o.b;
        baldes.set(k, v);
        n++;
      }
    }
    const moda = [...baldes.values()].sort((p, q) => q.n - p.n)[0];
    const L = moda.L / moda.n, a = moda.a / moda.n, b = moda.b / moda.n;
    c.ok = { L, a, b, C: Math.hypot(a, b), h: ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360 };
    c.cobertura = moda.n / n;
  }
  const fundos = [];
  for (const c of cenas) {
    let k = fundos.findIndex((x) => dE(x.ok, c.ok) < LIMIAR.mesmoFundo);
    if (k < 0) { fundos.push({ ok: c.ok, area: 0 }); k = fundos.length - 1; }
    c.grupo = k;
  }
  let amostras = 0, outras = 0;
  for (let y = 0; y < png.altura; y += 6) {
    for (let x = 0; x < png.largura; x += 12) {
      amostras++;
      const o = oklch(px(x, y));
      let melhor = -1, d = LIMIAR.area;
      fundos.forEach((F, k) => { const e = dE(F.ok, o); if (e < d) { d = e; melhor = k; } });
      if (melhor >= 0) fundos[melhor].area++; else outras++;
    }
  }
  // A costura, lida em linhas: a cor média e o desvio de L de cada linha em volta da divisa.
  const linhaEm = (y) => {
    let n = 0, sL = 0, sL2 = 0, sa = 0, sb = 0;
    const yy = Math.min(png.altura - 1, Math.max(0, Math.round(y)));
    for (let x = 0; x < png.largura; x += 6) { const o = oklch(px(x, yy)); n++; sL += o.L; sL2 += o.L * o.L; sa += o.a; sb += o.b; }
    const m = { L: sL / n, a: sa / n, b: sb / n };
    m.dp = Math.sqrt(Math.max(0, sL2 / n - m.L * m.L));
    m.C = Math.hypot(m.a, m.b);
    return m;
  };
  const emendas = [];
  for (let i = 1; i < cenas.length; i++) {
    const A = cenas[i - 1], B = cenas[i];
    const y0 = B.topo;
    const dL = Math.abs(A.ok.L - B.ok.L), dC = Math.abs(A.ok.C - B.ok.C);
    const matiz = A.ok.C >= LIMIAR.cromaDoMatiz && B.ok.C >= LIMIAR.cromaDoMatiz ? dh(A.ok, B.ok) : null;
    const cima = linhaEm(y0 - 6), baixo = linhaEm(y0 + 6);
    const perfil = [];
    for (let y = y0 - 40; y <= y0 + 40; y += 2) perfil.push(linhaEm(y));
    const total = Math.abs(perfil.at(-1).L - perfil[0].L) || 1e-6;
    let maior = 0;
    for (let j = 1; j < perfil.length; j++) maior = Math.max(maior, Math.abs(perfil[j].L - perfil[j - 1].L));
    let passagem = 0, cinza = 0;
    if (maior < LIMIAR.corte * total) {
      const L0 = linhaEm(y0 - 320).L, L1 = linhaEm(y0 + 320).L;
      const a10 = L0 + 0.1 * (L1 - L0), a90 = L0 + 0.9 * (L1 - L0);
      for (let y = y0 - 320; y <= y0 + 320; y += 2) {
        const m = linhaEm(y);
        const t = (m.L - a10) / (a90 - a10);
        if (t > 0 && t < 1 && m.dp < LIMIAR.liso) {
          passagem += 2;
          if (m.C < LIMIAR.nevoa.croma && m.L > LIMIAR.nevoa.Lmin && m.L < LIMIAR.nevoa.Lmax) cinza += 2;
        }
      }
    }
    const tipo = dE(A.ok, B.ok) < LIMIAR.mesmoFundo ? "mesmo fundo"
      : cima.dp >= LIMIAR.liso || baixo.dp >= LIMIAR.liso ? "foto ou peça sobre a divisa"
      : maior >= LIMIAR.corte * total ? "corte seco"
      : cinza >= LIMIAR.nevoa.parte * passagem && cinza >= LIMIAR.nevoa.minimo ? "névoa"
      : "degradê";
    const duplo = tipo === "corte seco" && dL >= LIMIAR.duplo.dL && matiz !== null && matiz >= LIMIAR.duplo.dh;
    emendas.push({
      de: A.tom, para: B.tom, coberturas: [+A.cobertura.toFixed(2), +B.cobertura.toFixed(2)],
      dL: +dL.toFixed(3), dC: +dC.toFixed(3), dh: matiz === null ? null : +matiz.toFixed(0),
      tipo, passagem, cinza, duplo,
    });
  }
  const cortes = emendas.filter((e) => e.tipo === "corte seco").length;
  const avisos = [];
  if (fundos.length > ORCAMENTO.fundos) avisos.push(`${fundos.length} fundos de cena; o orçamento declarado é ${ORCAMENTO.fundos}`);
  if (cortes > ORCAMENTO.cortes) avisos.push(`${cortes} cortes secos; o orçamento declarado é ${ORCAMENTO.cortes}`);
  for (const e of emendas) {
    if (e.duplo) avisos.push(`salto duplo de ${e.de} para ${e.para}: ΔL ${f(e.dL)} e Δh ${e.dh}° num corte seco`);
    if (e.tipo === "névoa") avisos.push(`névoa de ${e.de} para ${e.para}: ${e.cinza} px cinzentos em ${e.passagem} px`);
  }
  const saltoMedio = emendas.length ? emendas.reduce((s, e) => s + e.dL, 0) / emendas.length : 0;
  return {
    cenas: cenas.map((c) => ({ tom: c.tom, topo: Math.round(c.topo), altura: Math.round(c.altura), L: +c.ok.L.toFixed(3), C: +c.ok.C.toFixed(3), h: c.ok.C < LIMIAR.cromaDoMatiz ? null : +c.ok.h.toFixed(0), cobertura: +c.cobertura.toFixed(2), fundo: c.grupo + 1 })),
    fundos: fundos.map((F) => ({ L: +F.ok.L.toFixed(3), C: +F.ok.C.toFixed(3), h: F.ok.C < LIMIAR.cromaDoMatiz ? null : +F.ok.h.toFixed(0), area: +((100 * F.area) / amostras).toFixed(1) })),
    foraDosFundos: +((100 * outras) / amostras).toFixed(1),
    emendas, cortes, nevoas: emendas.filter((e) => e.tipo === "névoa").length, duplos: emendas.filter((e) => e.duplo).length,
    saltoMedioL: +saltoMedio.toFixed(3), avisos,
  };
}

// ---------- a página ----------

async function medir(navegador, url, largura, preparar) {
  const contexto = await navegador.newContext({ viewport: { width: largura, height: largura < 1024 ? 844 : 900 }, reducedMotion: "reduce", deviceScaleFactor: 1 });
  if (preparar) await preparar(contexto);
  const pagina = await contexto.newPage();
  try {
    await pagina.goto(url, { waitUntil: "networkidle" });
    // desce a página para carregar o que é preguiçoso, e volta
    await pagina.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
    const cenas = await pagina.evaluate(() => {
      let lista = [...document.querySelectorAll("[data-cena]")];
      if (!lista.length) lista = [...(document.querySelector("main")?.children ?? []), ...document.querySelectorAll("body > footer, main + footer, footer")];
      lista = [...new Set(lista)].filter((e) => e.getBoundingClientRect().height >= 120);
      return lista.map((e) => {
        const r = e.getBoundingClientRect();
        const tom = e.getAttribute("data-cena") ?? e.closest("[data-tom]")?.getAttribute("data-tom") ?? (e.id ? `${e.tagName.toLowerCase()}#${e.id}` : e.tagName.toLowerCase());
        return { tom, topo: r.top + scrollY, altura: r.height };
      }).sort((a, b) => a.topo - b.topo);
    });
    if (cenas.length < 1) return { cenas: [], fundos: [], emendas: [], avisos: ["nenhuma cena achada: marque as cenas com data-cena"], cortes: 0, nevoas: 0, duplos: 0 };
    const png = lerPng(await pagina.screenshot({ fullPage: true }));
    return analisar(cenas, png);
  } finally {
    await contexto.close();
  }
}

// ---------- o autoteste: páginas sintéticas com cada emenda ----------

const OLIVA = "#2f3a26", CREME = "#f4efe0", AZUL = "#a2b9c2", SALVIA = "oklch(0.70 0.08 140)";
const cena = (nome, estilo, conteudo = "") => `<section data-cena="${nome}" style="height:640px;${estilo}">${conteudo}</section>`;
const CASOS = {
  corte: { corpo: cena("oliva", `background:${OLIVA}`) + cena("creme", `background:${CREME}`), espera: "corte seco" },
  // O degradê de duas paradas entre o oliva e o creme: o meio fica cinza (névoa).
  nevoa: { corpo: cena("oliva", `background:${OLIVA}`) + cena("creme", `background:linear-gradient(${OLIVA} 0, ${CREME} 240px, ${CREME} 100%)`), espera: "névoa" },
  // O mesmo degradê com a parada de croma (a sálvia): a passagem tem cor, e não é névoa.
  salvia: { corpo: cena("oliva", `background:${OLIVA}`) + cena("creme", `background:linear-gradient(in oklch, ${OLIVA} 0, ${SALVIA} 120px, ${CREME} 240px, ${CREME} 100%)`), espera: "degradê" },
  // O corte que muda o valor e o matiz de uma vez: o oliva escuro e o azul claro.
  duplo: { corpo: cena("oliva", `background:${OLIVA}`) + cena("azul", `background:${AZUL}`), espera: "corte seco", duplo: true },
  // A foto (aqui, listras de alto contraste) sobre a divisa.
  foto: { corpo: cena("oliva", `background:${OLIVA};position:relative`, `<div style="position:absolute;left:0;right:0;bottom:-80px;height:160px;z-index:1;background:repeating-linear-gradient(90deg,#111 0 24px,#eee 24px 48px)"></div>`) + cena("creme", `background:${CREME}`), espera: "foto ou peça sobre a divisa" },
  mesmo: { corpo: cena("um", `background:${CREME}`) + cena("dois", `background:${CREME}`), espera: "mesmo fundo" },
};
// O orçamento: quatro fundos e três cortes secos contra o padrão de três e dois.
const ORCAMENTO_CASO = cena("oliva", `background:${OLIVA}`) + cena("creme", `background:${CREME}`) + cena("azul", `background:${AZUL}`) + cena("branco", "background:#ffffff");

async function autoteste(navegador) {
  const ORIGEM = "http://autoteste.cor";
  const paginas = { ...Object.fromEntries(Object.entries(CASOS).map(([n, c]) => [n, c.corpo])), orcamento: ORCAMENTO_CASO };
  const preparar = (ctx) =>
    ctx.route(`${ORIGEM}/**`, (rota) => rota.fulfill({ contentType: "text/html", body: `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>body{margin:0}</style></head><body>${paginas[new URL(rota.request().url()).pathname.slice(1)]}</body></html>` }));
  let erros = 0, casos = 0;
  for (const largura of [1440, 390]) {
    for (const [nome, caso] of Object.entries(CASOS)) {
      const r = await medir(navegador, `${ORIGEM}/${nome}`, largura, preparar);
      const e = r.emendas[0];
      const certo = e && e.tipo === caso.espera && Boolean(e.duplo) === Boolean(caso.duplo);
      casos++;
      if (!certo) erros++;
      console.log(`${certo ? "ok" : "ERRO"} · ${largura} px · ${nome}: esperava "${caso.espera}"${caso.duplo ? " com salto duplo" : ""}, deu "${e?.tipo}"${e?.duplo ? " com salto duplo" : ""} (ΔL ${e ? f(e.dL) : "—"}, Δh ${e?.dh ?? "—"}, ${e?.cinza ?? 0} px cinzentos em ${e?.passagem ?? 0} px)`);
    }
    const r = await medir(navegador, `${ORIGEM}/orcamento`, largura, preparar);
    const certo = r.fundos.length === 4 && r.cortes === 3 && r.avisos.some((a) => a.includes("fundos de cena")) && r.avisos.some((a) => a.includes("cortes secos"));
    casos++;
    if (!certo) erros++;
    console.log(`${certo ? "ok" : "ERRO"} · ${largura} px · orçamento: esperava 4 fundos e 3 cortes com os dois avisos, deu ${r.fundos.length} fundos e ${r.cortes} cortes (${r.avisos.join("; ")})`);
  }
  console.log(erros ? `autoteste: ${erros} de ${casos} caso(s) errado(s)` : `autoteste: os ${casos} casos conferem`);
  process.exitCode = erros ? 1 : 0;
}

// ---------- a conferência ----------

const { chromium } = await import("playwright");
const navegador = await chromium.launch({ channel: "chrome" });
try {
  if (argumentos.includes("--autoteste")) {
    await autoteste(navegador);
  } else {
    if (!PAGINAS.length) throw new Error("Diga as páginas: --pagina=/ --pagina=/sobre");
    const relatorio = { quando: new Date().toISOString(), base: BASE, orcamento: ORCAMENTO, limiar: LIMIAR, paginas: [] };
    let avisos = 0;
    for (const largura of LARGURAS) {
      for (const caminho of PAGINAS) {
        const r = await medir(navegador, BASE + caminho, largura);
        relatorio.paginas.push({ caminho, largura, ...r });
        avisos += r.avisos.length;
        console.log(`\n${caminho} a ${largura} px · ${r.cenas.length} cenas · ${r.fundos.length} fundos de cena distintos · o salto médio de L entre vizinhas, ${f(r.saltoMedioL ?? 0)}`);
        r.fundos.forEach((F, k) => console.log(`  fundo ${k + 1}: L ${f(F.L)} C ${f(F.C, 3)} h ${F.h ?? "—"} · área ${f(F.area, 1)}%`));
        if (r.foraDosFundos !== undefined) console.log(`  fora dos fundos (foto, texto, peças): ${f(r.foraDosFundos, 1)}%`);
        for (const e of r.emendas) console.log(`  ${e.de} (${f(100 * e.coberturas[0], 0)}%) → ${e.para} (${f(100 * e.coberturas[1], 0)}%): ΔL ${f(e.dL)} · Δh ${e.dh === null ? "—" : e.dh + "°"} · ΔC ${f(e.dC, 3)} · ${e.tipo}${e.tipo === "degradê" ? ` de ${e.passagem} px` : ""}${e.duplo ? " · AVISO: salto duplo" : ""}`);
        console.log(`  resumo: ${r.cortes} corte(s) seco(s), ${r.nevoas} névoa(s), ${r.duplos} salto(s) duplo(s)`);
        for (const a of r.avisos) console.log(`  AVISO: ${a}`);
      }
    }
    await mkdir(".regua", { recursive: true });
    await writeFile(".regua/cor.json", JSON.stringify(relatorio, null, 2));
    console.log(`\n${avisos} aviso(s). A conferência da cor só avisa até a calibração (producao/qualidade/02-regua.md, seção 10); o contraste continua na régua, bloco 4.`);
  }
} finally {
  await navegador.close();
}
