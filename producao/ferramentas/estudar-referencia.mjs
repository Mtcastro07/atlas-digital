#!/usr/bin/env node
// producao/ferramentas/estudar-referencia.mjs — o estudo de uma referência premiada com o mesmo instrumento, parada e em
// movimento (producao/esteira/12-inspiracao-e-referencias.md, seções 6 e 6.1; desde 10.11.2026, as correções F4 e G5 de
// producao/estudos/2026-11-10-limitantes-de-design/correcoes/06-F-G-ferramentas-e-lacunas.md). Substitui os scripts da
// medição de setembro, perdidos em 11.09.2026.
//
// O que faz, a 1440 × 900 (densidade 2) e a 390 × 844 (densidade 3, com toque):
//   - confere o robots.txt e para, com aviso, se o caminho está vedado ao robô; para também diante de um desafio de robô
//     (a página de verificação, o 403, o 429): não usa disfarce, proxy nem "stealth", e não tenta de novo;
//   - grava a primeira tela, as cenas (uma por altura de tela, até 12), a tira de 24 quadros da rolagem (a roda em passos
//     de 90 px a cada ~150 ms), o vídeo da rolagem (com o ffmpeg do Playwright), o ponteiro sobre a primeira ação (na
//     mesa), o menu aberto (no celular) e a 404 (um caminho inexistente);
//   - mede os campos da seção 6, item 2: os pedidos, o peso transferido, o tempo de carga, a altura em telas, as imagens e
//     os vídeos, a posição da primeira ação, o h1 e o corpo dele, as bibliotecas (GSAP, Lenis, Swiper, jQuery, Spline,
//     three.js e WebGL, Lottie e Rive, pelos nomes dos scripts e pelas globais) e as famílias carregadas; e o invisível do
//     item 3: o lang, o h1 lido, a contagem de prefers-reduced-motion e de :focus-visible nas folhas de estilo;
//   - grava tudo em material/referencias/<slug>/, fora do git (são obra de terceiros, para avaliação interna):
//     ficha.json e ficha.md, com os campos medidos preenchidos e os de juízo em branco (o que se toma, a tradução, o que
//     não se toma, a norma, o momento). A página do prêmio só se anota (--premio): as notas e os "Elements" se leem à mão.
//
// Uso, na raiz do site (o Playwright da régua; o sandbox desligado: o Chrome e a rede):
//   node producao/ferramentas/estudar-referencia.mjs <endereço> [--slug=<nome>] [--premio=<endereço da página do prêmio>]
//     [--pasta=material/referencias] [--larguras=1440,390] [--sem-video]
// Sai com 0 quando estudou, com 3 quando parou no robots.txt ou num desafio de robô, com 2 no erro de uso.
// Nenhum pedido leva o nome, o lugar ou a foto do cliente: a ferramenta só abre o endereço da referência.
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const argumentos = process.argv.slice(2);
const op = (n) => argumentos.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const tem = (n) => argumentos.includes(`--${n}`);
const alvo = argumentos.find((a) => !a.startsWith("--"));
if (!alvo || !/^https?:\/\//.test(alvo)) {
  console.error("Uso: node producao/ferramentas/estudar-referencia.mjs <https://endereço> [--slug=<nome>] [--premio=<endereço>]");
  process.exit(2);
}
const URL_ALVO = new URL(alvo);
const SLUG = (op("slug") ?? URL_ALVO.hostname.replace(/^www\./, "").replace(/[^a-z0-9]+/gi, "-")).toLowerCase().replace(/^-|-$/g, "");
const PASTA = path.resolve(op("pasta") ?? "material/referencias", SLUG);
const LARGURAS = (op("larguras") ?? "1440,390").split(",").map(Number);
const PREMIO = op("premio") ?? null;
const SEM_VIDEO = tem("sem-video");
const dois = (n) => String(n).padStart(2, "0");
const kb = (b) => Math.round(b / 1024);
mkdirSync(PASTA, { recursive: true });

// ---------- 1. O robots.txt: o caminho vedado ao robô não se abre ----------

/** As regras do grupo que vale para este robô (o "*", ou um que nomeie o Chrome sem cabeça). */
export function lerRobots(texto) {
  const grupos = [];
  let atual = null;
  let ultimaFoiAgente = false;
  for (const bruta of texto.split(/\r?\n/)) {
    const linha = bruta.replace(/#.*/, "").trim();
    const m = linha.match(/^([a-z-]+)\s*:\s*(.*)$/i);
    if (!m) continue;
    const [, campo, valor] = [m[0], m[1].toLowerCase(), m[2].trim()];
    if (campo === "user-agent") {
      if (!ultimaFoiAgente) { atual = { agentes: [], regras: [] }; grupos.push(atual); }
      atual.agentes.push(valor.toLowerCase());
      ultimaFoiAgente = true;
    } else {
      ultimaFoiAgente = false;
      if (atual && (campo === "allow" || campo === "disallow")) atual.regras.push({ permite: campo === "allow", caminho: valor });
    }
  }
  const proprio = grupos.find((g) => g.agentes.some((a) => a !== "*" && /headlesschrome|playwright/.test(a)));
  return (proprio ?? grupos.find((g) => g.agentes.includes("*")))?.regras ?? [];
}

/** O caminho está permitido? A regra mais longa vence; no empate, a que permite (RFC 9309). */
export function permitido(regras, caminho) {
  let melhor = null;
  for (const r of regras) {
    if (r.caminho === "") continue;
    const re = new RegExp("^" + r.caminho.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$/, "$"));
    if (!re.test(caminho)) continue;
    if (!melhor || r.caminho.length > melhor.caminho.length || (r.caminho.length === melhor.caminho.length && r.permite)) melhor = r;
  }
  return !melhor || melhor.permite;
}

const parar = (motivo) => {
  writeFileSync(path.join(PASTA, "parou.txt"), `${new Date().toISOString()}\n${URL_ALVO.href}\n${motivo}\n`);
  console.error(`estudar-referencia: PAROU. ${motivo}\nNada se contorna (nem disfarce, nem proxy, nem nova tentativa): estude esta referência à mão, pelo navegador, ou troque-a no quadro.`);
  process.exit(3);
};

let robots = { lido: false, regras: [] };
try {
  const r = await fetch(new URL("/robots.txt", URL_ALVO), { signal: AbortSignal.timeout(10000), redirect: "follow" });
  if (r.ok) robots = { lido: true, regras: lerRobots(await r.text()) };
  else robots = { lido: false, status: r.status, regras: [] };
} catch (e) {
  robots = { lido: false, erro: e.message, regras: [] };
}
if (robots.lido && !permitido(robots.regras, URL_ALVO.pathname + URL_ALVO.search)) parar(`o robots.txt de ${URL_ALVO.origin} veda ${URL_ALVO.pathname} ao robô`);

// ---------- 2. O navegador ----------

const DESAFIO = /just a moment|verify (that )?you are (a )?human|are you a robot|checking your browser|attention required|captcha|access denied|unusual traffic|cf-chl|ddos-guard|perimeterx|datadome/i;

/** Mede a página aberta: o que a seção 6, itens 2 e 3, pede, e o que se tira das globais. */
function medirPagina() {
  const visivel = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none"; };
  const h1 = document.querySelector("h1");
  const csH1 = h1 ? getComputedStyle(h1) : null;
  // A primeira ação: o vínculo ou o botão de maior área na primeira tela, fora do cabeçalho de navegação.
  const candidatas = [...document.querySelectorAll("a[href], button")].filter((e) => {
    if (!visivel(e)) return false;
    const r = e.getBoundingClientRect();
    return r.top < innerHeight && r.bottom > 0 && (e.textContent || e.getAttribute("aria-label") || "").trim() && !e.closest("nav");
  });
  const area = (e) => { const r = e.getBoundingClientRect(); return r.width * r.height; };
  const acao = candidatas.sort((a, b) => area(b) - area(a))[0] ?? null;
  const ra = acao?.getBoundingClientRect();
  const scripts = [...document.scripts].map((s) => s.src).filter(Boolean).join(" ").toLowerCase();
  const w = window;
  const bibliotecas = {
    gsap: Boolean(w.gsap || w.TweenMax) || /gsap|greensock|scrolltrigger/.test(scripts),
    lenis: Boolean(w.Lenis || w.lenis || document.documentElement.classList.contains("lenis")) || /lenis/.test(scripts),
    swiper: Boolean(w.Swiper || document.querySelector(".swiper, .swiper-container")) || /swiper/.test(scripts),
    jquery: Boolean(w.jQuery) || /jquery/.test(scripts),
    spline: Boolean(document.querySelector("spline-viewer")) || /splinetool|spline\.design/.test(scripts),
    three: Boolean(w.THREE || w.__THREE__) || /three(\.module)?(\.min)?\.js|three@/.test(scripts),
    webgl: [...document.querySelectorAll("canvas")].length > 0 && Boolean(w.__THREE__ || w.THREE || /webgl|three|pixi|ogl|regl/.test(scripts)),
    lottie: Boolean(w.lottie || w.bodymovin || document.querySelector("lottie-player, dotlottie-player")) || /lottie|bodymovin/.test(scripts),
    rive: Boolean(w.rive) || /@rive-app|rive\.wasm|rive\.js/.test(scripts),
  };
  const nav = performance.getEntriesByType("navigation")[0];
  return {
    titulo: document.title,
    lang: document.documentElement.lang || null,
    h1: h1 ? { texto: h1.textContent.trim().replace(/\s+/g, " ").slice(0, 200), corpoPx: parseFloat(csH1.fontSize), familia: csH1.fontFamily.split(",")[0].replace(/["']/g, "").trim(), peso: csH1.fontWeight, quantos: document.querySelectorAll("h1").length } : null,
    alturaPx: document.documentElement.scrollHeight,
    imagens: document.querySelectorAll("img, picture > source[type^='image'], svg image").length,
    imagensVisiveis: [...document.querySelectorAll("img")].filter(visivel).length,
    videos: document.querySelectorAll("video").length,
    canvas: document.querySelectorAll("canvas").length,
    primeiraAcao: acao ? { texto: (acao.textContent || acao.getAttribute("aria-label")).trim().replace(/\s+/g, " ").slice(0, 80), elemento: acao.tagName.toLowerCase(), x: Math.round(ra.left), y: Math.round(ra.top), largura: Math.round(ra.width), altura: Math.round(ra.height) } : null,
    bibliotecas,
    familias: [...new Set([...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/["']/g, "")))],
    nomesAcessiveis: { imagensSemAlt: [...document.querySelectorAll("img:not([alt])")].length, botoesSemNome: [...document.querySelectorAll("button")].filter((b) => !(b.textContent.trim() || b.getAttribute("aria-label") || b.getAttribute("aria-labelledby"))).length },
    carga: nav ? { domPronto: Math.round(nav.domContentLoadedEventEnd), carregada: Math.round(nav.loadEventEnd) } : null,
  };
}

const navegador = await chromium.launch({ channel: "chrome" });
const ficha = {
  site: URL_ALVO.href, slug: SLUG, estudadoEm: new Date().toISOString(), premio: PREMIO,
  robots: { lido: robots.lido, ...(robots.status ? { status: robots.status } : {}), ...(robots.erro ? { erro: robots.erro } : {}) },
  ferramenta: "producao/ferramentas/estudar-referencia.mjs", larguras: {}, avisos: [],
};
let gravarVideo = !SEM_VIDEO;
const pastaDoVideo = path.join(PASTA, "video");
if (gravarVideo) {
  mkdirSync(pastaDoVideo, { recursive: true });
  const prova = await navegador.newContext({ recordVideo: { dir: pastaDoVideo } });
  let videoDaProva = null;
  try { const a = await prova.newPage(); videoDaProva = a.video(); await a.close(); } catch (e) {
    if (!/ffmpeg/i.test(String(e?.message))) throw e;
    gravarVideo = false;
    ficha.avisos.push("sem o ffmpeg do Playwright, o vídeo não saiu (`npx playwright install ffmpeg`); a tira de quadros saiu");
  }
  await prova.close().catch(() => {});
  await videoDaProva?.delete().catch(() => {});
}

try {
  for (const largura of LARGURAS) {
    const celular = largura < 1024;
    const altura = celular ? 844 : 900;
    const densidade = celular ? 3 : 2;
    const nome = String(largura);
    const contexto = await navegador.newContext({
      viewport: { width: largura, height: altura }, deviceScaleFactor: densidade, isMobile: celular, hasTouch: celular,
      reducedMotion: "no-preference", locale: "pt-BR",
      ...(gravarVideo ? { recordVideo: { dir: pastaDoVideo, size: { width: largura, height: altura } } } : {}),
    });
    const pagina = await contexto.newPage();
    // Os pedidos e o peso, e o texto das folhas de estilo (para contar o movimento reduzido e o foco).
    const rede = { pedidos: 0, bytes: 0, porTipo: {} };
    const folhas = [];
    pagina.on("requestfinished", async (req) => {
      rede.pedidos++;
      const tipo = req.resourceType();
      rede.porTipo[tipo] = (rede.porTipo[tipo] ?? 0) + 1;
      try { const s = await req.sizes(); rede.bytes += s.responseBodySize + s.responseHeadersSize; } catch {}
    });
    pagina.on("response", async (r) => {
      if (r.request().resourceType() === "stylesheet") { try { folhas.push(await r.text()); } catch {} }
    });
    const inicio = Date.now();
    const resposta = await pagina.goto(URL_ALVO.href, { waitUntil: "load", timeout: 60000 }).catch((e) => ({ erro: e.message }));
    if (resposta?.erro) parar(`a página não abriu a ${largura} px: ${resposta.erro}`);
    const tempoAteCarga = Date.now() - inicio; // do pedido ao evento load
    const status = resposta?.status?.() ?? 0;
    await pagina.waitForTimeout(1500);
    const textoDaPagina = await pagina.evaluate(() => `${document.title} ${document.body?.innerText?.slice(0, 2000) ?? ""}`);
    if ([401, 403, 429, 503].includes(status) || DESAFIO.test(textoDaPagina)) {
      await pagina.screenshot({ path: path.join(PASTA, `desafio-${nome}.png`) }).catch(() => {});
      await contexto.close();
      parar(`desafio de robô ou recusa a ${largura} px (código ${status}${DESAFIO.test(textoDaPagina) ? `; o texto da página: "${textoDaPagina.match(DESAFIO)[0]}"` : ""})`);
    }
    await pagina.evaluate(() => document.fonts.ready);
    const lcp = await pagina.evaluate(() => new Promise((r) => {
      let ultimo = null;
      new PerformanceObserver((l) => { for (const e of l.getEntries()) ultimo = e; }).observe({ type: "largest-contentful-paint", buffered: true });
      setTimeout(() => r(ultimo ? { ms: Math.round(ultimo.startTime), elemento: ultimo.element?.tagName?.toLowerCase() ?? null } : null), 300);
    }));
    await pagina.addStyleTag({ content: "html { scrollbar-width: none; } ::-webkit-scrollbar { display: none; }" }).catch(() => {});
    const medida = await pagina.evaluate(medirPagina);
    await pagina.screenshot({ path: path.join(PASTA, `primeira-tela-${nome}.png`) });
    // A rolagem no ritmo de uma pessoa: a tira de 24 quadros, do topo; depois, as cenas (as revelações já entraram).
    mkdirSync(path.join(PASTA, "quadros"), { recursive: true });
    await pagina.mouse.move(largura / 2, altura / 2);
    for (let i = 0; i < 24; i++) {
      if (celular) await pagina.evaluate(() => scrollBy({ top: 90, behavior: "instant" }));
      else await pagina.mouse.wheel(0, 90);
      await pagina.waitForTimeout(150);
      await pagina.screenshot({ path: path.join(PASTA, "quadros", `${nome}-${dois(i)}.png`) });
    }
    const alturaDepois = await pagina.evaluate(() => document.documentElement.scrollHeight);
    let cenas = 0;
    for (let y = 0; y < alturaDepois && cenas < 12; y += altura, cenas++) {
      await pagina.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y);
      await pagina.waitForTimeout(700);
      await pagina.screenshot({ path: path.join(PASTA, `cena-${dois(cenas)}-${nome}.png`) });
    }
    if (alturaDepois > altura * 12) ficha.avisos.push(`a ${largura} px, a página passa de 12 telas: as cenas param na 12.ª (a tira e o vídeo vão até onde rolaram)`);
    // O vídeo: a rolagem inteira, de novo do topo, devagar.
    await pagina.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await pagina.waitForTimeout(500);
    if (gravarVideo) {
      for (let y = 0; y < alturaDepois; y += altura * 0.25) {
        await pagina.evaluate((y) => scrollTo({ top: y, behavior: "smooth" }), y);
        await pagina.waitForTimeout(400);
      }
      await pagina.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await pagina.waitForTimeout(400);
    }
    // O ponteiro sobre a primeira ação (na mesa) e o menu aberto (no celular).
    if (!celular && medida.primeiraAcao) {
      const { x, y, largura: l, altura: a } = medida.primeiraAcao;
      await pagina.mouse.move(x + l / 2, y + a / 2, { steps: 10 });
      await pagina.waitForTimeout(1000);
      await pagina.screenshot({ path: path.join(PASTA, `ponteiro-na-acao-${nome}.png`) });
    }
    let menu = null;
    if (celular) {
      const botao = pagina.locator('button[aria-expanded], button[aria-controls], [role="button"][aria-expanded], button:has-text("Menu"), button[aria-label*="menu" i]').first();
      if (await botao.isVisible().catch(() => false)) {
        menu = { rotulo: ((await botao.getAttribute("aria-label")) || (await botao.textContent()) || "").trim().slice(0, 60) };
        await botao.click().catch(() => {});
        await pagina.waitForTimeout(900);
        await pagina.screenshot({ path: path.join(PASTA, `menu-aberto-${nome}.png`) });
      } else ficha.avisos.push(`a ${largura} px, nenhum botão de menu achado (aria-expanded, aria-controls ou "Menu"): fotografe o menu à mão`);
    }
    const video = gravarVideo ? pagina.video() : null;
    await pagina.close();
    if (video) renameSync(await video.path(), path.join(pastaDoVideo, `rolagem-${nome}.webm`));
    // A 404: um caminho que não existe, a primeira tela.
    const p404 = await contexto.newPage();
    const caminho404 = `/pagina-que-nao-existe-${Date.now().toString(36)}`;
    const r404 = await p404.goto(new URL(caminho404, URL_ALVO).href, { waitUntil: "load", timeout: 30000 }).catch(() => null);
    await p404.waitForTimeout(1200);
    await p404.screenshot({ path: path.join(PASTA, `404-${nome}.png`) }).catch(() => {});
    const titulo404 = await p404.title().catch(() => "");
    const video404 = gravarVideo ? p404.video() : null;
    await p404.close();
    await contexto.close();
    await video404?.delete().catch(() => {}); // o vídeo da 404 não serve
    const css = folhas.join("\n");
    ficha.larguras[nome] = {
      janela: `${largura} × ${altura}`, densidade, status, tempoAteCargaMs: tempoAteCarga, lcp,
      pedidos: rede.pedidos, transferidoKB: kb(rede.bytes), pedidosPorTipo: rede.porTipo,
      alturaEmTelas: +(alturaDepois / altura).toFixed(1),
      ...medida,
      primeiraAcao: medida.primeiraAcao ? { ...medida.primeiraAcao, naTela: +((medida.primeiraAcao.y + medida.primeiraAcao.altura / 2) / altura).toFixed(2) } : null,
      invisivel: { lang: medida.lang, reducedMotionNasFolhas: (css.match(/prefers-reduced-motion/g) ?? []).length, focusVisibleNasFolhas: (css.match(/:focus-visible/g) ?? []).length, folhasLidas: folhas.length },
      menu, pagina404: { caminho: caminho404, status: r404?.status() ?? null, titulo: titulo404 },
      arquivos: { primeiraTela: `primeira-tela-${nome}.png`, cenas, quadros: `quadros/${nome}-00..23.png`, video: gravarVideo ? `video/rolagem-${nome}.webm` : null, ponteiro: !celular && medida.primeiraAcao ? `ponteiro-na-acao-${nome}.png` : null, menu: menu ? `menu-aberto-${nome}.png` : null, p404: `404-${nome}.png` },
    };
    console.log(`${largura} px: ${rede.pedidos} pedidos, ${kb(rede.bytes)} KB, ${(alturaDepois / altura).toFixed(1)} telas, ${medida.imagens} imagens, ${medida.videos} vídeos; o h1 a ${medida.h1?.corpoPx ?? "—"} px; ${cenas} cena(s), 24 quadros${gravarVideo ? ", o vídeo" : ""}`);
  }
} finally {
  await navegador.close();
}

// ---------- 3. A ficha (esteira/12, seção 6.1): o medido preenchido, o juízo em branco ----------

writeFileSync(path.join(PASTA, "ficha.json"), JSON.stringify(ficha, null, 2) + "\n");
const m = ficha.larguras["1440"] ?? Object.values(ficha.larguras)[0];
const c = ficha.larguras["390"];
const libs = (x) => Object.entries(x?.bibliotecas ?? {}).filter(([, v]) => v).map(([k]) => k).join(", ") || "nenhuma achada";
const linha = (rotulo, f) => `| ${rotulo} | ${m ? f(m) : "—"} | ${c ? f(c) : "—"} |`;
const md = [
  `# A ficha de ${URL_ALVO.hostname}`,
  "",
  `- **O site:** ${URL_ALVO.href}`,
  `- **A página do prêmio:** ${PREMIO ?? "[a anotar]"} · **o prêmio, a data e as notas** (geral, design, usabilidade, criatividade, conteúdo e desenvolvimento), **com a data da leitura:** [a ler à mão na página do prêmio]`,
  `- **Os "Elements" da página do prêmio**, se houver (o nome e o endereço de cada um): [a ler à mão]`,
  `- **Estudado em** ${new Date(ficha.estudadoEm).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}, por \`producao/ferramentas/estudar-referencia.mjs\`; o robots.txt ${ficha.robots.lido ? "lido, e o caminho permitido" : `não lido (${ficha.robots.status ?? ficha.robots.erro ?? "sem resposta"})`}`,
  `- **As capturas** (obra de terceiros, fora do git, só para a avaliação interna): \`${path.relative(process.cwd(), PASTA)}/\``,
  "",
  "## O medido (seção 6, itens 2 e 3)",
  "",
  "| Campo | 1440 × 900 | 390 × 844 |",
  "|---|---|---|",
  linha("Pedidos e peso transferido (até o fim da rolagem)", (x) => `${x.pedidos} · ${x.transferidoKB} KB`),
  linha("Tempo até a carga; o LCP", (x) => `${x.tempoAteCargaMs} ms; ${x.lcp ? `${x.lcp.ms} ms (${x.lcp.elemento ?? "?"})` : "—"}`),
  linha("Altura em telas", (x) => String(x.alturaEmTelas).replace(".", ",")),
  linha("Imagens e vídeos", (x) => `${x.imagens} imagens (${x.imagensVisiveis} visíveis), ${x.videos} vídeos, ${x.canvas} canvas`),
  linha("A primeira ação, e onde", (x) => (x.primeiraAcao ? `"${x.primeiraAcao.texto}" (${x.primeiraAcao.elemento}), a ${Math.round(x.primeiraAcao.naTela * 100)}% da primeira tela` : "nenhuma na primeira tela")),
  linha("O h1 (lido) e o corpo", (x) => (x.h1 ? `"${x.h1.texto.slice(0, 80)}" · ${x.h1.corpoPx} px, ${x.h1.familia} ${x.h1.peso}${x.h1.quantos > 1 ? ` (${x.h1.quantos} h1)` : ""}` : "sem h1")),
  linha("As bibliotecas", libs),
  linha("As famílias carregadas", (x) => x.familias.join(", ") || "—"),
  linha("O lang", (x) => x.invisivel.lang ?? "sem lang"),
  linha("prefers-reduced-motion e :focus-visible nas folhas", (x) => `${x.invisivel.reducedMotionNasFolhas} e ${x.invisivel.focusVisibleNasFolhas} (${x.invisivel.folhasLidas} folhas)`),
  linha("Imagens sem alt; botões sem nome", (x) => `${x.nomesAcessiveis.imagensSemAlt}; ${x.nomesAcessiveis.botoesSemNome}`),
  linha("A 404", (x) => `código ${x.pagina404.status ?? "?"}, "${x.pagina404.titulo}"`),
  "",
  "As famílias e a licença de cada uma, e o que a animação faz ao texto, se conferem à mão (seção 6, itens 2 e 3).",
  ...(ficha.avisos.length ? ["", "**Avisos da ferramenta:**", ...ficha.avisos.map((a) => `- ${a}`)] : []),
  "",
  "## O juízo (seção 6.1, a preencher por quem estuda)",
  "",
  "- **O que se toma**, como princípio e sem o objeto: ",
  "- **A tradução** para o mundo da marca: ",
  "- **O que não se toma** (o texto, a imagem, a ilustração, o código, o logotipo, a assinatura): ",
  "- **A norma** sob a qual a referência opera (seção 5.3), e o que nela seria infração aqui: ",
  `- **O momento:** o que a referência faz em movimento e só se vê nele (a transição, a cena ligada à rolagem, a resposta ao ponteiro, a 404), com o vídeo (\`video/\`) e a tira (\`quadros/\`); o princípio do momento e a tradução dele: `,
  "- **Numa frase**, o que ela faz bem e por que funcionaria, ou não, no ramo e no bairro do cliente (seção 6, item 6): ",
  "",
].join("\n");
writeFileSync(path.join(PASTA, "ficha.md"), md);
console.log(`A ficha em ${path.relative(process.cwd(), path.join(PASTA, "ficha.md"))} (e ficha.json); os campos de juízo, em branco, a preencher.`);
