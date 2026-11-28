// A conferência das camadas e da quebra decidida da grade (producao/qualidade/02-regua.md, seção 17; a regra em
// producao/esteira/07-composicao.md, seção 2.1; a correção LD3 de producao/estudos/2026-11-10-limitantes-de-design/).
// Desde 10.11.2026. Só AVISO, até a calibração, como as outras sondas novas (02-regua.md, seção 10).
//
// O que confere, a 1440 e a 390 px, com o movimento reduzido (o estado final):
//   (a) o elemento que cruza uma das linhas de conteúdo de uma .grade (conteudo-inicio ou conteudo-fim) sem
//       data-quebra nele nem num ancestral; a sangria inteira (de borda a borda) não conta: é a regra da seção 2;
//   (b) a fração coberta de cada palavra pelo objeto que passa à frente da letra (o [data-quebra] desenhado por cima),
//       pela técnica do bloco 4: os pixels da letra (com e sem o texto, sem o objeto) e, deles, os que o objeto muda.
//       Aviso acima de 20% de uma palavra [I: a calibrar no primeiro site], e o objeto à frente de texto menor que três
//       vezes o corpo (o objeto só cruza o display ou o h1);
//   (c) a ordem visual (de cima para baixo) contra a ordem do documento, nos textos e nos controles do <main>
//       (WCAG 1.3.2 e 2.4.3): o par em que o segundo, no HTML, está inteiro acima do primeiro.
// O contraste no pior ponto continua no bloco 4 da régua.
//
// Uso, da raiz do site, com o build servido (nunca o next dev):
//   node ferramentas/regua/conferir-camadas.mjs --base=http://localhost:3100 --pagina=/ [--pagina=/sobre] [--larguras=1440,390]
//   node ferramentas/regua/conferir-camadas.mjs --autoteste
// Saída: o resumo e .regua/camadas.json, na pasta corrente.

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { lerPng } from "./png.mjs";

const argumentos = process.argv.slice(2);
const opcao = (nome) => argumentos.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
const BASE = (opcao("base") ?? process.env.BASE ?? "http://localhost:3000").replace(/\/$/, "");
const PAGINAS = argumentos.filter((a) => a.startsWith("--pagina=")).map((a) => a.slice(9));
const LARGURAS = (opcao("larguras") ?? "1440,390").split(",").map(Number);
const TETO_DA_COBERTURA = 0.2;

// ---------- dentro da página ----------

function sondar() {
  const descrever = (el) => {
    const id = el.id ? `#${el.id}` : "";
    const classe = !id && typeof el.className === "string" && el.className.trim() ? `.${el.className.trim().split(/\s+/)[0]}` : "";
    return `${el.tagName.toLowerCase()}${id}${classe}${el.dataset?.quebra ? ` [quebra: ${el.dataset.quebra}]` : ""}`;
  };
  const visivel = (el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return r.width > 1 && r.height > 1 && cs.visibility !== "hidden" && cs.display !== "none" && parseFloat(cs.opacity) > 0.05;
  };
  // (a) As linhas de conteúdo de cada .grade, pelas trilhas resolvidas.
  const cruzam = [];
  for (const grade of document.querySelectorAll(".grade")) {
    const cs = getComputedStyle(grade);
    const trilhas = cs.gridTemplateColumns.split(" ").map(parseFloat).filter((n) => !Number.isNaN(n));
    if (trilhas.length < 3) continue;
    const vao = parseFloat(cs.columnGap) || 0;
    const g = grade.getBoundingClientRect();
    const inicio = g.left + parseFloat(cs.paddingLeft) + trilhas[0] + vao;
    const fim = g.right - parseFloat(cs.paddingRight) - trilhas.at(-1) - vao;
    const marcados = new Set();
    for (const el of grade.querySelectorAll("*")) {
      if (!visivel(el) || el.closest("[data-quebra]") || [...marcados].some((m) => m.contains(el))) continue;
      const r = el.getBoundingClientRect();
      const deBordaABorda = r.left <= g.left + 1 && r.right >= g.right - 1;
      if (deBordaABorda) continue;
      const passaDoInicio = r.left < inicio - 2 && r.right > inicio + 2;
      const passaDoFim = r.left < fim - 2 && r.right > fim + 2;
      if (passaDoInicio || passaDoFim) {
        marcados.add(el);
        cruzam.push(`${descrever(el)} cruza a linha ${passaDoInicio ? "conteudo-inicio" : "conteudo-fim"} sem data-quebra`);
      }
    }
  }
  // (b) Os objetos à frente do texto: o [data-quebra] que, nos pontos de cruzamento, está por cima de um texto.
  const corpo = parseFloat(getComputedStyle(document.body).fontSize) || 16;
  const pares = [];
  let proximo = 0;
  for (const objeto of document.querySelectorAll("[data-quebra]")) {
    if (!visivel(objeto)) continue;
    const o = objeto.getBoundingClientRect();
    const textos = new Set();
    for (let y = o.top + 2; y < o.bottom; y += 6) {
      for (let x = o.left + 2; x < o.right; x += 6) {
        if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
        const pilha = document.elementsFromPoint(x, y);
        const iObjeto = pilha.findIndex((n) => n === objeto || objeto.contains(n));
        if (iObjeto < 0) continue;
        for (const n of pilha.slice(iObjeto + 1)) {
          if (objeto.contains(n) || n.contains(objeto)) continue;
          const temTexto = [...n.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim());
          if (temTexto) textos.add(n);
        }
      }
    }
    for (const texto of textos) {
      // As palavras do texto que o retângulo do objeto toca.
      const palavras = [];
      for (const no of texto.childNodes) {
        if (no.nodeType !== 3) continue;
        for (const m of no.textContent.matchAll(/\S+/g)) {
          const faixa = document.createRange();
          faixa.setStart(no, m.index);
          faixa.setEnd(no, m.index + m[0].length);
          const r = [...faixa.getClientRects()].find((q) => q.width > 1);
          if (r && r.right > o.left && r.left < o.right && r.bottom > o.top && r.top < o.bottom) palavras.push({ palavra: m[0], x: r.left, y: r.top, l: r.width, a: r.height });
        }
      }
      if (!palavras.length) continue;
      objeto.dataset.reguaObjeto ??= String(++proximo);
      texto.dataset.reguaTexto ??= String(++proximo);
      const tamanho = parseFloat(getComputedStyle(texto).fontSize);
      pares.push({ objeto: descrever(objeto), idObjeto: objeto.dataset.reguaObjeto, texto: descrever(texto), idTexto: texto.dataset.reguaTexto, grande: tamanho >= 3 * corpo, tamanho, palavras });
    }
  }
  // (c) A ordem: os textos e os controles do <main>, na ordem do documento, contra a de cima para baixo.
  const raiz = document.querySelector("main") ?? document.body;
  const itens = [...raiz.querySelectorAll("h1, h2, h3, h4, p, li, a[href], button, input, select, textarea, blockquote, figcaption")]
    .filter((el) => visivel(el) && !el.closest("[aria-hidden=true]") && (el.textContent.trim() || el.matches("input, select, textarea")))
    .filter((el, i, todos) => !todos.some((outro) => outro !== el && outro.contains(el) && !outro.matches("li")))
    .map((el) => ({ el, r: el.getBoundingClientRect() }));
  const ordem = [];
  for (let i = 0; i < itens.length && ordem.length < 8; i++) {
    const a = itens[i];
    for (let j = i + 1; j < itens.length; j++) {
      const b = itens[j];
      if (b.r.bottom <= a.r.top + 1 && b.r.right > a.r.left && b.r.left < a.r.right) {
        ordem.push(`${descrever(b.el)} vem depois de ${descrever(a.el)} no HTML, mas está acima dele na tela`);
        break;
      }
    }
  }
  return { cruzam: cruzam.slice(0, 12), pares, ordem };
}

// ---------- a cobertura de cada palavra, nos pixels ----------

async function cobertura(pagina, par) {
  const estilo = async (css) => {
    await pagina.evaluate((t) => {
      let e = document.getElementById("regua-camadas");
      if (!e) (e = document.createElement("style")), (e.id = "regua-camadas"), document.head.append(e);
      e.textContent = t;
    }, css);
    await pagina.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  };
  const semObjeto = `[data-regua-objeto="${par.idObjeto}"] { visibility: hidden !important; }`;
  const semTexto = `[data-regua-texto="${par.idTexto}"] { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important; }`;
  const foto = async (clip) => lerPng(await pagina.screenshot({ clip, scale: "css" }));
  const resultado = [];
  for (const w of par.palavras) {
    const clip = { x: Math.max(0, w.x), y: Math.max(0, w.y), width: Math.max(1, w.l), height: Math.max(1, w.a) };
    await estilo("");
    const tudo = await foto(clip);
    await estilo(semObjeto);
    const soTexto = await foto(clip);
    await estilo(semObjeto + semTexto);
    const nada = await foto(clip);
    await estilo("");
    const dif = (p, q, i) => Math.abs(p.px[i] - q.px[i]) + Math.abs(p.px[i + 1] - q.px[i + 1]) + Math.abs(p.px[i + 2] - q.px[i + 2]);
    let letra = 0;
    let coberta = 0;
    for (let i = 0; i < soTexto.px.length; i += soTexto.canais) {
      if (dif(soTexto, nada, i) <= 60) continue;
      letra++;
      if (dif(tudo, soTexto, i) > 60) coberta++;
    }
    if (letra >= 12) resultado.push({ palavra: w.palavra, fracao: coberta / letra });
  }
  await pagina.evaluate(() => document.getElementById("regua-camadas")?.remove());
  return resultado;
}

async function conferir(navegador, base, paginas, largura, preparar) {
  const contexto = await navegador.newContext({ viewport: { width: largura, height: largura < 1024 ? 844 : 900 }, reducedMotion: "reduce" });
  if (preparar) await preparar(contexto);
  const pagina = await contexto.newPage();
  const saida = [];
  try {
    for (const caminho of paginas) {
      await pagina.goto(base + caminho, { waitUntil: "load" });
      await pagina.evaluate(() => document.fonts.ready);
      const avisos = [];
      // Tela por tela: o objeto e o texto se medem onde estão à vista.
      const altura = await pagina.evaluate(() => document.documentElement.scrollHeight);
      const tela = await pagina.evaluate(() => innerHeight);
      const vistos = new Set();
      for (let y = 0; y < Math.max(1, altura - tela + 1); y += Math.round(tela * 0.8)) {
        await pagina.evaluate((t) => window.scrollTo({ top: t, behavior: "instant" }), y);
        await pagina.waitForTimeout(120);
        const s = await pagina.evaluate(sondar);
        for (const c of s.cruzam) if (!vistos.has(c)) vistos.add(c), avisos.push({ caso: "a", motivo: c });
        for (const o of s.ordem) if (!vistos.has(o)) vistos.add(o), avisos.push({ caso: "c", motivo: o });
        for (const par of s.pares) {
          const chave = `${par.idObjeto}/${par.idTexto}`;
          if (vistos.has(chave)) continue;
          vistos.add(chave);
          if (!par.grande) avisos.push({ caso: "b", motivo: `${par.objeto} passa à frente de ${par.texto} (${par.tamanho} px, abaixo de três vezes o corpo): o objeto só cruza o display ou o h1` });
          for (const p of await cobertura(pagina, par)) {
            if (p.fracao > TETO_DA_COBERTURA) avisos.push({ caso: "b", motivo: `${par.objeto} cobre ${Math.round(p.fracao * 100)}% de "${p.palavra}" em ${par.texto} (teto de ${TETO_DA_COBERTURA * 100}%)` });
          }
        }
        if (y + tela >= altura) break;
      }
      saida.push({ caminho, largura, avisos });
    }
  } finally {
    await contexto.close();
  }
  return saida;
}

// ---------- o autoteste ----------

const FOLHA = `body { margin: 0; font: 16px/1.4 system-ui, sans-serif; }
  .grade { display: grid; column-gap: 16px; grid-template-columns: [sangria-inicio] 24px [conteudo-inicio] repeat(4, minmax(0, 1fr)) [conteudo-fim] 24px [sangria-fim]; }
  .conteudo { grid-column: conteudo-inicio / conteudo-fim; } .sangria { grid-column: sangria-inicio / sangria-fim; }
  .quebra-dir { grid-column: conteudo-inicio / sangria-fim; }
  .camadas { display: grid; isolation: isolate; } .camadas > * { grid-area: 1 / 1; }
  h1 { font-size: 96px; line-height: 1; margin: 0; color: #111; position: relative; z-index: 1; }
  .objeto { background: #c33; position: relative; z-index: 2; height: 96px; } p { margin: 0; }`;
const CASOS = {
  certo: { corpo: `<main><div class="grade"><h1 class="conteudo">Livre</h1><div class="sangria" style="height:40px;background:#ddd"></div></div></main>`, espera: [] },
  "cruza-sem-motivo": { corpo: `<main><div class="grade"><div class="quebra-dir" style="height:40px;background:#9ab"></div></div></main>`, espera: ["a"] },
  "cruza-com-motivo": { corpo: `<main><div class="grade"><div class="quebra-dir" data-quebra="a foto do consultório sai pela direita" style="height:40px;background:#9ab"></div></div></main>`, espera: [] },
  "objeto-pouco": { corpo: `<main><div class="camadas"><h1>Livre</h1><div class="objeto" data-quebra="a folha corta a letra" style="width:16px;margin-left:8px"></div></div></main>`, espera: [] },
  "objeto-demais": { corpo: `<main><div class="camadas"><h1>Livre</h1><div class="objeto" data-quebra="a folha corta a letra" style="width:160px"></div></div></main>`, espera: ["b"] },
  "objeto-no-corpo": { corpo: `<main><div class="camadas"><p style="position:relative;z-index:1">O corpo do texto, que nada deve cobrir.</p><div class="objeto" data-quebra="a folha" style="width:12px;height:20px;margin-left:40px"></div></div></main>`, espera: ["b"] },
  "ordem-invertida": { corpo: `<main><div style="display:flex;flex-direction:column-reverse"><p>O lide, que vem primeiro no HTML.</p><h2 style="margin:0">O título, que aparece em cima</h2></div></main>`, espera: ["c"] },
};

async function autoteste(navegador) {
  const ORIGEM = "http://autoteste.camadas";
  const preparar = (ctx) =>
    ctx.route(`${ORIGEM}/**`, (rota) => {
      const caso = CASOS[new URL(rota.request().url()).pathname.slice(1)];
      return rota.fulfill({ contentType: "text/html", body: `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>${FOLHA}</style></head><body>${caso.corpo}</body></html>` });
    });
  let erros = 0;
  for (const largura of [1440, 390]) {
    for (const [nome, caso] of Object.entries(CASOS)) {
      const [r] = await conferir(navegador, ORIGEM, [`/${nome}`], largura, preparar);
      const achados = [...new Set(r.avisos.map((a) => a.caso))].sort();
      const certo = JSON.stringify(achados) === JSON.stringify(caso.espera);
      if (!certo) erros++;
      console.log(`${certo ? "ok" : "ERRO"} · ${largura} px · ${nome}: esperava [${caso.espera.join(", ")}], deu [${achados.join(", ")}]${certo ? "" : " — " + r.avisos.map((a) => a.motivo).join("; ")}`);
    }
  }
  const total = 2 * Object.keys(CASOS).length;
  console.log(erros ? `autoteste: ${erros} de ${total} caso(s) errado(s)` : `autoteste: os ${total} casos conferem`);
  process.exitCode = erros ? 1 : 0;
}

// ---------- a rodada ----------

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const { chromium } = await import("playwright");
  const navegador = await chromium.launch({ channel: "chrome" });
  try {
    if (argumentos.includes("--autoteste")) await autoteste(navegador);
    else {
      if (!PAGINAS.length) throw new Error("Diga as páginas: --pagina=/ --pagina=/sobre");
      const relatorio = { quando: new Date().toISOString(), base: BASE, larguras: [] };
      for (const largura of LARGURAS) {
        const r = await conferir(navegador, BASE, PAGINAS, largura);
        relatorio.larguras.push({ largura, paginas: r });
        for (const p of r) {
          console.log(`${p.caminho} · ${largura} px: ${p.avisos.length ? `${p.avisos.length} aviso(s)` : "nada a avisar"}`);
          for (const a of p.avisos) console.log(`  aviso (${a.caso}) ${a.motivo}`);
        }
      }
      await mkdir(".regua", { recursive: true });
      await writeFile(path.join(".regua", "camadas.json"), JSON.stringify(relatorio, null, 2));
      console.log("Só aviso, até a calibração (02-regua.md, seção 10). Relatório em .regua/camadas.json.");
    }
  } finally {
    await navegador.close();
  }
}
