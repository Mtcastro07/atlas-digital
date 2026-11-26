// ferramentas/conferir-fidelidade.mjs — a fidelidade da página construída às telas-chave aprovadas no caderno da
// direção (producao/03-da-identidade-ao-codigo.md, seção 1, item 8; producao/esteira/04-direcao-de-arte.md, passo 6.1;
// producao/01-roteiro-da-sessao.md, etapa 6). O contrato da construção é a tela aprovada: cada bloco dela leva um
// data-ancora, que o site repete, e esta ferramenta mede, âncora a âncora, se o site pôs o bloco no mesmo lugar e com a
// mesma letra. Desde 08.11.2026 (antes, um esboço não testado no 03).
//
// O que confere, em cada tela do caderno marcada com data-pagina="<caminho>" (ou ligada por --par):
//   (falta)    a âncora da tela não existe na página do site;
//   (caixa)    a caixa da âncora (x, y, largura e altura) se afasta da da tela mais que a tolerância: max(8 px, 2% da
//              tela), por eixo — na horizontal (x e largura), 2% da largura; na vertical (y e altura), 2% da altura;
//   (familia)  a família da letra desenhada difere: a fonte que o Chrome usou de fato no primeiro texto da âncora, pelo
//              CDP (CSS.getPlatformFontsForNode), e não o nome declarado no CSS (no caderno, o @font-face "Titulo do
//              site"; no site, o nome que o next/font gera): o mesmo arquivo dá a mesma família, e a fonte que não
//              carregou aparece como a de reserva do sistema;
//   (tamanho)  o font-size computado do primeiro texto da âncora difere mais de 0,5 px;
//   (texto)    a âncora tem texto num lado e não no outro;
//   (repetida) duas âncoras com o mesmo nome na tela, ou na página do site: a conferência não sabe qual comparar;
//   (origem)   o data-origem da tela não nomeia uma âncora dela;
//   (pagina)   a página do site não abriu (sem resposta, ou o código 400 ou acima);
//   (tela)     a tela não tem o tamanho da janela (a .tela e o @page do caderno.css);
//   (nada)     nenhuma tela com data-pagina, ou nenhuma âncora nelas: não há o que conferir, e a ferramenta não aprova
//              o que não conferiu.
// Aviso, que não reprova: a âncora do site, dentro da janela da tela, que a tela não tem.
//
// A melhoria emergente (--emergentes[=direcao/emergentes.json]; desde 10.11.2026, a lacuna G11 de
// producao/estudos/2026-11-10-limitantes-de-design/correcoes/; producao/01-roteiro-da-sessao.md, etapa 6, N6, item 6).
// O que a construção descobriu na composição, no movimento, na interação ou na escala acima de 1440 px, e que o painel
// preferiu à tela aprovada na comparação às cegas, nas duas ordens (producao/qualidade/11-design-e-anti-ia.md, seção
// 11.6.4), fica registrado no arquivo, uma entrada por âncora:
//   { "emergentes": [ { "tela": "inicio-capa", "ancora": "capa-foto", "eixo": "composicao", "mudou": "a foto sangra até a
//     borda direita", "votos": { "ab": 2, "ba": 3, "de": 3 }, "data": "2026-11-12", "antes": "material/...png",
//     "depois": "material/...png" } ] }
// ("eixo": composicao, movimento, interacao ou escala; "ab" e "ba", os críticos que preferiram a emergente em cada ordem;
// "de", quantos votaram; "tela" é opcional: sem ela, a entrada vale para a âncora em toda tela). Com a opção, a falha de
// caixa de uma âncora registrada com a preferência (pelo menos dois críticos e mais da metade, nas duas ordens) vira
// aviso ("emergente, aprovada às cegas em <data>"); a âncora sem registro, ou sem a preferência nas duas ordens, continua
// a reprovar. A família e o tamanho da letra nunca viram emergente (a escala é do sistema), nem a falta, o texto e o
// resto; a cor, o tom, a foto e o texto vão ao condutor antes de ficar, e a entrada com esse eixo é recusada.
//
// A janela. Cada tela-chave é uma janela do site (1440 × 900; com --celular, 390 × 844). Sem data-origem, é a primeira
// tela da página (o alto do documento). Com data-origem="<âncora>", a tela é uma cena mais abaixo: o site rola até que
// essa âncora fique na mesma altura em que está na tela, e as outras se medem a partir dali (a âncora de origem confere
// o x, a largura e a altura; o y é o alinhamento). O cabeçalho fixo ou preso se mede onde aparece naquela janela.
// As duas páginas se abrem com o movimento reduzido, para a revelação não deslocar as caixas.
//
// Os dois lados por http, e nunca pelo file://: o caderno, por um servidor local só em 127.0.0.1, com a raiz do site
// (como o exportar-direcao.mjs); o site, pelo build servido (npm run estatico, ou o servidor na 3100), nunca o next dev.
// Se o direcao/caderno.css existe, ele se compila antes pelo mesmo @tailwindcss/postcss do site (o caderno.compilado.css),
// como no exportar-direcao. Sem dependência nova: o playwright, o postcss e o @tailwindcss/postcss já estão no site.
//
// Uso, da raiz do site, com o sandbox desligado (o Chrome):
//   node ferramentas/conferir-fidelidade.mjs --base=http://localhost:3100
//     [--pasta=direcao] [--caderno=caderno.html] [--tela=<nome>]... [--par=<tela>=<caminho>]...
//     [--largura=1440] [--altura=900] [--tolerancia=8] [--relativa=0.02] [--tolerancia-fonte=0.5] [--espera=300]
//     [--emergentes[=direcao/emergentes.json]]
//   node ferramentas/conferir-fidelidade.mjs --celular --base=...   o caderno-celular.html, a 390 × 844
//   node ferramentas/conferir-fidelidade.mjs --autoteste            as páginas sintéticas, cada caso pelo seu motivo
// Saída: o resumo no terminal e o relatório em .regua/fidelidade.json, na pasta corrente; sai com 1 se houver falha.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { chromium } from "playwright";

const argumentos = process.argv.slice(2);
const op = (n) => argumentos.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const todas = (n) => argumentos.filter((a) => a.startsWith(`--${n}=`)).map((a) => a.slice(n.length + 3));
const CELULAR = argumentos.includes("--celular");
const AUTOTESTE = argumentos.includes("--autoteste");
const LARGURA = Number(op("largura") ?? (CELULAR ? 390 : 1440));
const ALTURA = Number(op("altura") ?? (CELULAR ? 844 : 900));
const TOLERANCIA = Number(op("tolerancia") ?? 8);
const RELATIVA = Number(op("relativa") ?? 0.02);
const TOLERANCIA_FONTE = Number(op("tolerancia-fonte") ?? 0.5);
const ESPERA = Number(op("espera") ?? 300);
const MARCA = "data-fidelidade-texto";
const EIXOS_EMERGENTES = ["composicao", "movimento", "interacao", "escala"];
const br = (v) => String(v).replace(".", ","); // o número no texto, com a vírgula decimal

// ---------- dentro da página ----------

/** As âncoras de um escopo (a tela do caderno, ou a página inteira), com a caixa e o primeiro texto de cada uma. */
function medirAncoras({ escopo, deslocamento, marca }) {
  const raiz = escopo ? document.querySelector(escopo) : document.body;
  const ref = escopo ? raiz.getBoundingClientRect() : { left: -scrollX, top: -scrollY + deslocamento };
  const primeiroTexto = (el) => {
    const andar = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let no = andar.nextNode(); no; no = andar.nextNode()) {
      const pai = no.parentElement;
      if (!no.textContent.trim() || !pai || pai.closest("script, style, noscript, template, svg")) continue;
      const cs = getComputedStyle(pai);
      if (cs.display === "none" || cs.visibility === "hidden" || !pai.getClientRects().length) continue;
      return pai;
    }
    return null;
  };
  for (const e of document.querySelectorAll(`[${marca}]`)) e.removeAttribute(marca);
  const ancoras = [...raiz.querySelectorAll("[data-ancora]")];
  return ancoras.map((el, i) => {
    const r = el.getBoundingClientRect();
    const texto = primeiroTexto(el);
    if (texto) texto.setAttribute(marca, `${texto.getAttribute(marca) ?? ""} ${i}`.trim());
    const cs = texto ? getComputedStyle(texto) : null;
    return {
      nome: el.dataset.ancora,
      x: +(r.left - ref.left).toFixed(1),
      y: +(r.top - ref.top).toFixed(1),
      largura: +r.width.toFixed(1),
      altura: +r.height.toFixed(1),
      temTexto: !!texto,
      tamanho: cs ? +parseFloat(cs.fontSize).toFixed(2) : null,
      declarada: cs ? cs.fontFamily.split(",")[0].trim().replace(/^["']|["']$/g, "") : null,
      exemplo: texto ? texto.textContent.trim().slice(0, 40) : null,
    };
  });
}

/** A fonte desenhada de fato no primeiro texto de cada âncora, pelo CDP (a de mais glifos, se houver mais de uma). */
async function fontesDesenhadas(pagina, ancoras) {
  const cdp = await pagina.context().newCDPSession(pagina);
  try {
    await cdp.send("DOM.enable");
    await cdp.send("CSS.enable");
    const { root } = await cdp.send("DOM.getDocument", { depth: 0 });
    const { nodeIds } = await cdp.send("DOM.querySelectorAll", { nodeId: root.nodeId, selector: `[${MARCA}]` });
    for (const nodeId of nodeIds) {
      const { attributes } = await cdp.send("DOM.getAttributes", { nodeId });
      const indices = (attributes[attributes.indexOf(MARCA) + 1] ?? "").split(" ").filter(Boolean).map(Number);
      const { fonts } = await cdp.send("CSS.getPlatformFontsForNode", { nodeId });
      const principal = [...fonts].sort((a, b) => b.glyphCount - a.glyphCount)[0];
      for (const i of indices) if (ancoras[i]) ancoras[i].desenhada = principal?.familyName ?? null;
    }
  } finally {
    await cdp.detach().catch(() => {});
  }
  return ancoras;
}

const esperarQuadros = (pagina) => pagina.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

// ---------- a melhoria emergente ----------

/** Lê e confere o registro das emergentes. Devolve as entradas válidas e os motivos das recusadas. */
export function lerEmergentes(dados) {
  const lista = Array.isArray(dados?.emergentes) ? dados.emergentes : Array.isArray(dados) ? dados : null;
  if (!lista) throw new Error('o registro das emergentes não tem a lista "emergentes"');
  const validas = [];
  const recusadas = [];
  for (const [i, e] of lista.entries()) {
    const rotulo = `entrada ${i + 1}${e?.ancora ? ` ("${e.ancora}")` : ""}`;
    if (!e?.ancora) { recusadas.push(`${rotulo}: sem a âncora`); continue; }
    if (!EIXOS_EMERGENTES.includes(e.eixo)) { recusadas.push(`${rotulo}: o eixo "${e.eixo ?? ""}" não é emergente (só ${EIXOS_EMERGENTES.join(", ")}; a cor, o tom, a foto e o texto vão ao condutor antes de ficar)`); continue; }
    if (!e.data) { recusadas.push(`${rotulo}: sem a data da comparação às cegas`); continue; }
    const de = Number(e.votos?.de ?? 3);
    const ab = Number(e.votos?.ab);
    const ba = Number(e.votos?.ba);
    const preferida = [ab, ba].every((v) => Number.isFinite(v) && v >= 2 && v * 2 > de);
    validas.push({ ...e, de, ab, ba, preferida });
  }
  return { validas, recusadas };
}

/** Troca a falha de caixa da âncora emergente, com a preferência nas duas ordens, por aviso. Muda o resultado no lugar. */
function aplicarEmergentes(resultado, emergentes) {
  for (const linha of resultado.telas) {
    const ficam = [];
    for (const f of linha.falhas) {
      const e = f.codigo === "caixa" ? emergentes.find((x) => x.ancora === f.ancora && (!x.tela || x.tela === f.tela)) : null;
      if (e?.preferida) linha.avisos.push({ codigo: "emergente", tela: f.tela, ancora: f.ancora, motivo: `emergente, aprovada às cegas em ${e.data} (${e.ab} e ${e.ba} de ${e.de}, nas duas ordens; ${e.eixo}${e.mudou ? `: ${e.mudou}` : ""}): ${f.motivo}` });
      else ficam.push(e ? { ...f, motivo: `${f.motivo} (registrada como emergente, sem a preferência nas duas ordens: ${e.ab} e ${e.ba} de ${e.de})` } : f);
    }
    linha.falhas = ficam;
  }
  resultado.falhas = resultado.telas.flatMap((t) => t.falhas).concat(resultado.falhas.filter((f) => !resultado.telas.some((t) => t.tela === f.tela)));
  resultado.avisos = resultado.telas.flatMap((t) => t.avisos);
  return resultado;
}

// ---------- os servidores locais ----------

const TIPOS = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".gif": "image/gif", ".woff2": "font/woff2", ".woff": "font/woff", ".mp4": "video/mp4", ".webm": "video/webm" };

/** Um servidor só em 127.0.0.1: de uma pasta (só leitura, nada fora dela) ou, no autoteste, de um mapa em memória. */
async function servir(fonte) {
  const servidor = createServer((pedido, resposta) => {
    const caminho = decodeURIComponent(new URL(pedido.url, "http://x").pathname);
    if (typeof fonte !== "string") {
      const corpo = fonte.get(caminho);
      if (corpo === undefined) return resposta.writeHead(404).end();
      resposta.writeHead(200, { "content-type": TIPOS[path.extname(caminho)] ?? TIPOS[".html"], "cache-control": "no-store" });
      return resposta.end(corpo);
    }
    const arquivo = path.join(fonte, caminho);
    if (!arquivo.startsWith(fonte + path.sep) || !existsSync(arquivo) || !statSync(arquivo).isFile()) return resposta.writeHead(404).end();
    resposta.writeHead(200, { "content-type": TIPOS[path.extname(arquivo).toLowerCase()] ?? "application/octet-stream", "cache-control": "no-store" });
    resposta.end(readFileSync(arquivo));
  });
  await new Promise((pronto) => servidor.listen(0, "127.0.0.1", pronto));
  return { servidor, origem: `http://127.0.0.1:${servidor.address().port}` };
}

// ---------- a conferência ----------

/** Confere um caderno (endereço http) contra um site (a origem http). Devolve as telas, as falhas e os avisos. */
async function conferir(navegador, { caderno, base, filtro = [], pares = {}, largura = LARGURA, altura = ALTURA, emergentes = null }) {
  const contexto = await navegador.newContext({ viewport: { width: largura, height: altura }, reducedMotion: "reduce", hasTouch: largura < 1024 });
  const tolH = Math.max(TOLERANCIA, RELATIVA * largura);
  const tolV = Math.max(TOLERANCIA, RELATIVA * altura);
  const resultado = { caderno, base, largura, altura, tolerancia: { horizontal: +tolH.toFixed(1), vertical: +tolV.toFixed(1), fonte: TOLERANCIA_FONTE }, telas: [], falhas: [], avisos: [] };
  try {
    // 1. O caderno: as telas e as âncoras de cada uma.
    const pc = await contexto.newPage();
    const rc = await pc.goto(caderno, { waitUntil: "load" });
    if (!rc || rc.status() >= 400) {
      resultado.falhas.push({ codigo: "pagina", tela: null, ancora: null, motivo: `o caderno não abriu (${rc ? rc.status() : "sem resposta"}): ${caderno}` });
      return resultado;
    }
    await pc.evaluate(() => document.fonts.ready);
    const telas = await pc.evaluate(() => [...document.querySelectorAll("section.tela[data-tela]")].map((t) => {
      const r = t.getBoundingClientRect();
      return { nome: t.dataset.tela, pagina: t.dataset.pagina ?? null, origem: t.dataset.origem ?? null, largura: Math.round(r.width), altura: Math.round(r.height) };
    }));
    for (const t of telas) if (pares[t.nome]) t.pagina = pares[t.nome];
    const alvo = telas.filter((t) => t.pagina && (!filtro.length || filtro.includes(t.nome)));
    for (const nome of Object.keys(pares)) if (!telas.some((t) => t.nome === nome)) resultado.falhas.push({ codigo: "nada", tela: nome, ancora: null, motivo: `--par cita a tela "${nome}", que o caderno não tem` });
    if (!alvo.length) {
      resultado.falhas.push({ codigo: "nada", tela: null, ancora: null, motivo: `nenhuma tela com data-pagina${filtro.length ? ` entre ${filtro.join(", ")}` : ""} em ${caderno} (${telas.length} tela(s) no caderno): marque cada tela-chave com data-pagina="<caminho>", ou use --par=<tela>=<caminho>` });
      return resultado;
    }
    const ps = await contexto.newPage();
    for (const tela of alvo) {
      const linha = { tela: tela.nome, pagina: tela.pagina, origem: tela.origem, ancoras: 0, conferidas: [], falhas: [], avisos: [] };
      resultado.telas.push(linha);
      const falha = (codigo, ancora, motivo) => linha.falhas.push({ codigo, tela: tela.nome, ancora, motivo });
      if (tela.largura !== largura || tela.altura !== altura) falha("tela", null, `a tela mede ${tela.largura} × ${tela.altura}, e a janela, ${largura} × ${altura} (a .tela e o @page do caderno.css)`);
      const escopo = `section.tela[data-tela="${escaparAspas(tela.nome)}"]`;
      const naTela = await fontesDesenhadas(pc, await pc.evaluate(medirAncoras, { escopo, deslocamento: 0, marca: MARCA }));
      linha.ancoras = naTela.length;
      if (!naTela.length) { falha("nada", null, "a tela não tem nenhum data-ancora"); continue; }
      const repetidas = (lista) => [...new Set(lista.map((a) => a.nome).filter((n, i, l) => l.indexOf(n) !== i))];
      for (const n of repetidas(naTela)) falha("repetida", n, `a âncora "${n}" aparece mais de uma vez na tela`);

      // 2. A página do site, na janela da tela.
      const rs = await ps.goto(new URL(tela.pagina, base).href, { waitUntil: "load" }).catch((e) => ({ erro: e.message }));
      if (!rs || rs.erro || rs.status() >= 400) { falha("pagina", null, `a página ${tela.pagina} não abriu (${rs?.erro ?? (rs ? rs.status() : "sem resposta")})`); continue; }
      await ps.evaluate(() => document.fonts.ready);
      if (ESPERA) await ps.waitForTimeout(ESPERA);
      let deslocamento = 0;
      if (tela.origem) {
        const naOrigem = naTela.find((a) => a.nome === tela.origem);
        if (!naOrigem) falha("origem", tela.origem, `o data-origem "${tela.origem}" não é uma âncora da tela`);
        else {
          const alto = await ps.evaluate((n) => { const e = document.querySelector(`[data-ancora="${n}"]`); return e ? e.getBoundingClientRect().top + scrollY : null; }, tela.origem);
          if (alto === null) falha("falta", tela.origem, `a âncora de origem "${tela.origem}" não existe na página: a janela fica no alto da página`);
          else deslocamento = alto - naOrigem.y;
        }
      }
      await ps.evaluate((y) => scrollTo(0, Math.max(0, y)), deslocamento);
      await esperarQuadros(ps);
      const noSite = await fontesDesenhadas(ps, await ps.evaluate(medirAncoras, { escopo: null, deslocamento, marca: MARCA }));
      for (const n of repetidas(noSite)) if (naTela.some((a) => a.nome === n)) falha("repetida", n, `a âncora "${n}" aparece mais de uma vez na página ${tela.pagina}`);

      // 3. Âncora a âncora.
      for (const a of naTela) {
        const s = noSite.find((b) => b.nome === a.nome);
        if (!s) { falha("falta", a.nome, `a âncora "${a.nome}" não existe na página ${tela.pagina}`); continue; }
        const desvios = { x: s.x - a.x, y: s.y - a.y, largura: s.largura - a.largura, altura: s.altura - a.altura };
        if (a.nome === tela.origem) desvios.y = 0;
        const fora = Object.entries(desvios).filter(([eixo, d]) => Math.abs(d) > (eixo === "x" || eixo === "largura" ? tolH : tolV));
        if (fora.length) falha("caixa", a.nome, `a caixa se afasta da tela: ${fora.map(([e, d]) => `${e} ${d > 0 ? "+" : ""}${br(d.toFixed(1))} px`).join(", ")} (a tolerância: ${br(tolH.toFixed(1))} px na horizontal, ${br(tolV.toFixed(1))} px na vertical); na tela, x ${br(a.x)} e y ${br(a.y)}, ${br(a.largura)} × ${br(a.altura)}; no site, x ${br(s.x)} e y ${br(s.y)}, ${br(s.largura)} × ${br(s.altura)}`);
        if (a.temTexto !== s.temTexto) falha("texto", a.nome, `a âncora tem texto ${a.temTexto ? "na tela, e não no site" : "no site, e não na tela"}`);
        else if (a.temTexto) {
          const fa = (a.desenhada ?? a.declarada ?? "").toLowerCase();
          const fs = (s.desenhada ?? s.declarada ?? "").toLowerCase();
          if (fa !== fs) falha("familia", a.nome, `a letra desenhada é "${s.desenhada ?? s.declarada}" no site e "${a.desenhada ?? a.declarada}" na tela (declaradas: "${s.declarada}" e "${a.declarada}"), em "${a.exemplo}"`);
          if (Math.abs(s.tamanho - a.tamanho) > TOLERANCIA_FONTE) falha("tamanho", a.nome, `o tamanho é ${br(s.tamanho)} px no site e ${br(a.tamanho)} px na tela, em "${a.exemplo}"`);
        }
        linha.conferidas.push({ ancora: a.nome, tela: a, site: s, desvios });
      }
      for (const s of noSite) {
        if (!naTela.some((a) => a.nome === s.nome) && s.y < altura && s.y + s.altura > 0) linha.avisos.push({ codigo: "a-mais", tela: tela.nome, ancora: s.nome, motivo: `a âncora "${s.nome}" está na janela da página, e a tela não a tem` });
      }
    }
  } finally {
    await contexto.close();
  }
  for (const t of resultado.telas) { resultado.falhas.push(...t.falhas); resultado.avisos.push(...t.avisos); }
  if (emergentes) aplicarEmergentes(resultado, emergentes);
  return resultado;
}

/** O nome da tela dentro de um seletor de atributo. */
function escaparAspas(texto) {
  return String(texto).replace(/["\\]/g, "\\$&");
}

// ---------- o autoteste: páginas sintéticas com cada caso ----------

/** Um bloco posicionado: a mesma caixa na tela e no site, salvo o que o caso muda. */
const bloco = ({ ancora, x, y, l, a, fonte = "serif", tamanho = 16, texto = "", extra = "" }) =>
  `<div data-ancora="${ancora}" style="position:absolute;left:${x}px;top:${y}px;width:${l}px;height:${a}px;overflow:hidden;white-space:nowrap;margin:0;font-family:${fonte};font-size:${tamanho}px;line-height:1;${extra}">${texto}</div>`;

/** A tela-chave sintética: o cabeçalho, o título, o lide e a foto (sem texto); a cena 2, mais abaixo, com a origem. */
function desenho(largura, altura) {
  const m = Math.round(largura * 0.05);
  return {
    capa: [
      { ancora: "cabecalho", x: 0, y: 0, l: largura, a: 64, fonte: "sans-serif", tamanho: 16, texto: "Marca · Início · Agendar" },
      { ancora: "capa-titulo", x: m, y: Math.round(altura * 0.3), l: Math.round(largura * 0.6), a: 80, fonte: "serif", tamanho: 64, texto: "Um título de capa" },
      { ancora: "capa-lide", x: m, y: Math.round(altura * 0.3) + 110, l: Math.round(largura * 0.5), a: 48, fonte: "sans-serif", tamanho: 20, texto: "O lide, na letra do texto." },
      { ancora: "capa-foto", x: Math.round(largura * 0.7), y: 96, l: Math.round(largura * 0.25), a: Math.round(altura * 0.6), extra: "background:#9a8" },
    ],
    cena: [
      { ancora: "cena-2", x: 0, y: 0, l: largura, a: altura, extra: "background:#eee" },
      { ancora: "cena-2-titulo", x: m, y: 120, l: Math.round(largura * 0.6), a: 60, fonte: "serif", tamanho: 48, texto: "Uma cena mais abaixo" },
    ],
  };
}

function casos(largura, altura) {
  const tolH = Math.max(TOLERANCIA, RELATIVA * largura);
  const tolV = Math.max(TOLERANCIA, RELATIVA * altura);
  const d = desenho(largura, altura);
  const muda = (lista, ancora, mudanca) => lista.map((b) => (b.ancora === ancora ? { ...b, ...mudanca(b) } : b));
  const tira = (lista, ancora) => lista.filter((b) => b.ancora !== ancora);
  const ALTO_DA_CENA = 1800; // no site, a cena 2 começa a 1.800 px do alto
  const naPagina = (lista, dy = 0) => lista.map((b) => bloco({ ...b, y: b.y + dy })).join("");
  return {
    // A mesma caixa; a família declarada com outro nome ('__Titulo_9f3a', como o next/font), que cai na mesma letra.
    // (Em aspas simples: as duplas fechariam o atributo style do bloco, e o título perderia o tamanho.)
    bate: { site: naPagina(muda(d.capa, "capa-titulo", () => ({ fonte: "'__Titulo_9f3a', serif" }))), espera: [] },
    // Dentro da tolerância: o título mais abaixo e a foto mais larga, cada um em 60% da tolerância do eixo.
    "na-tolerancia": { site: naPagina(muda(muda(d.capa, "capa-titulo", (b) => ({ y: b.y + Math.floor(tolV * 0.6) })), "capa-foto", (b) => ({ l: b.l + Math.floor(tolH * 0.6) }))), espera: [] },
    // O título deslocado o dobro da tolerância vertical: só a caixa do título reprova.
    deslocada: { site: naPagina(muda(d.capa, "capa-titulo", (b) => ({ y: b.y + Math.ceil(tolV * 2) }))), espera: ["caixa:capa-titulo"] },
    // A mesma caixa, a letra trocada (a monoespaçada no lugar da serifada): só a família reprova.
    "fonte-trocada": { site: naPagina(muda(d.capa, "capa-titulo", () => ({ fonte: "monospace" }))), espera: ["familia:capa-titulo"] },
    // A mesma caixa e a mesma letra, 4 px menor: só o tamanho reprova.
    "tamanho-trocado": { site: naPagina(muda(d.capa, "capa-titulo", (b) => ({ tamanho: b.tamanho - 4 }))), espera: ["tamanho:capa-titulo"] },
    // O lide não tem a âncora no site: só a falta reprova; o mesmo bloco, com outro nome, dá o aviso da âncora a mais.
    faltando: { site: naPagina(tira(d.capa, "capa-lide")) + bloco({ ...d.capa[2], ancora: "outro-nome" }), espera: ["falta:capa-lide"], avisa: ["a-mais:outro-nome"] },
    // Duas âncoras com o mesmo nome no site: a conferência não escolhe uma.
    repetida: { site: naPagina(d.capa) + bloco({ ...d.capa[1], ancora: "capa-titulo", y: 2000 }), espera: ["repetida:capa-titulo"] },
    // A cena 2 está a 1.800 px no site; a tela dela tem data-origem="cena-2": as caixas batem na janela rolada.
    "cena-abaixo": { site: `<div style="height:${ALTO_DA_CENA + altura + 400}px"></div>` + naPagina(d.cena, ALTO_DA_CENA), tela: d.cena, origem: "cena-2", espera: [] },
    // A cena 2 sem a origem: a janela fica no alto da página, e as duas caixas reprovam.
    "cena-sem-origem": { site: `<div style="height:${ALTO_DA_CENA + altura + 400}px"></div>` + naPagina(d.cena, ALTO_DA_CENA), tela: d.cena, espera: ["caixa:cena-2", "caixa:cena-2-titulo"] },
    // A tela aponta para uma página que o site não tem.
    "pagina-inexistente": { site: null, espera: ["pagina:-"] },
  };
}

async function autoteste(navegador) {
  let erros = 0;
  let total = 0;
  const esperado = (achados, espera) => JSON.stringify([...new Set(achados)].sort()) === JSON.stringify([...espera].sort());
  for (const [largura, altura] of [[1440, 900], [390, 844]]) {
    const lista = casos(largura, altura);
    const d = desenho(largura, altura);
    const folha = `<style>html,body{margin:0}body{position:relative}.tela{position:relative;width:${largura}px;height:${altura}px;overflow:hidden;background:#fff}</style>`;
    const telas = Object.entries(lista).map(([nome, c]) => `<section class="tela" data-tela="${nome}" data-pagina="/${nome}"${c.origem ? ` data-origem="${c.origem}"` : ""}>${(c.tela ?? d.capa).map((b) => bloco(b)).join("")}</section>`).join("");
    const doc = (corpo) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">${folha}</head><body>${corpo}</body></html>`;
    const arquivosDoCaderno = new Map([
      ["/direcao/caderno.html", doc(telas)],
      // Um caderno sem data-pagina (a capa do caderno e o sistema): nada a conferir, e a ferramenta não aprova.
      ["/direcao/sem-paginas.html", doc(`<section class="tela" data-tela="capa">${d.capa.map((b) => bloco(b)).join("")}</section>`)],
    ]);
    const arquivosDoSite = new Map(Object.entries(lista).filter(([, c]) => c.site !== null).map(([nome, c]) => [`/${nome}`, doc(c.site)]));
    const caderno = await servir(arquivosDoCaderno);
    const site = await servir(arquivosDoSite);
    try {
      const r = await conferir(navegador, { caderno: `${caderno.origem}/direcao/caderno.html`, base: site.origem, largura, altura });
      for (const [nome, c] of Object.entries(lista)) {
        total++;
        const linha = r.telas.find((t) => t.tela === nome);
        const achados = (linha?.falhas ?? []).map((f) => `${f.codigo}:${f.ancora ?? "-"}`);
        const avisos = (linha?.avisos ?? []).map((f) => `${f.codigo}:${f.ancora ?? "-"}`);
        const certo = esperado(achados, c.espera) && esperado(avisos, c.avisa ?? []);
        if (!certo) erros++;
        const comAviso = avisos.length || c.avisa ? `; avisos: esperava [${(c.avisa ?? []).join(", ")}], deu [${[...new Set(avisos)].join(", ")}]` : "";
        console.log(`${certo ? "ok" : "ERRO"} · ${largura} × ${altura} · ${nome}: esperava [${c.espera.join(", ")}], deu [${[...new Set(achados)].join(", ")}]${comAviso}${certo ? "" : " — " + [...(linha?.falhas ?? []), ...(linha?.avisos ?? [])].map((f) => f.motivo).join("; ")}`);
      }
      // O caderno sem tela ligada a página: a falha "nada".
      total++;
      const vazio = await conferir(navegador, { caderno: `${caderno.origem}/direcao/sem-paginas.html`, base: site.origem, largura, altura });
      const achados = vazio.falhas.map((f) => `${f.codigo}:${f.ancora ?? "-"}`);
      const certo = esperado(achados, ["nada:-"]);
      if (!certo) erros++;
      console.log(`${certo ? "ok" : "ERRO"} · ${largura} × ${altura} · caderno sem data-pagina: esperava [nada:-], deu [${achados.join(", ")}]`);
      // O mesmo caderno, com --par: a tela "capa" ligada à página que bate.
      total++;
      const par = await conferir(navegador, { caderno: `${caderno.origem}/direcao/sem-paginas.html`, base: site.origem, largura, altura, pares: { capa: "/bate" } });
      const certoPar = par.falhas.length === 0 && par.telas.length === 1;
      if (!certoPar) erros++;
      console.log(`${certoPar ? "ok" : "ERRO"} · ${largura} × ${altura} · --par=capa=/bate: esperava [], deu [${par.falhas.map((f) => `${f.codigo}:${f.ancora ?? "-"}`).join(", ")}]`);
      // A melhoria emergente: a mesma deslocada, registrada com a preferência nas duas ordens, vira aviso; com um voto a
      // menos numa ordem, continua a reprovar; o tamanho trocado nunca vira emergente; o eixo "cor" é recusado.
      const { validas, recusadas } = lerEmergentes({ emergentes: [
        { tela: "deslocada", ancora: "capa-titulo", eixo: "composicao", votos: { ab: 2, ba: 3, de: 3 }, data: "2026-11-10" },
        { tela: "fonte-trocada", ancora: "capa-titulo", eixo: "escala", votos: { ab: 3, ba: 3, de: 3 }, data: "2026-11-10" },
        { tela: "tamanho-trocado", ancora: "capa-titulo", eixo: "escala", votos: { ab: 3, ba: 3, de: 3 }, data: "2026-11-10" },
        { tela: "faltando", ancora: "capa-lide", eixo: "cor", votos: { ab: 3, ba: 3, de: 3 }, data: "2026-11-10" },
      ] });
      const emergentes = (ab, ba) => validas.map((e) => (e.tela === "deslocada" ? { ...e, ab, ba, preferida: [ab, ba].every((v) => v >= 2 && v * 2 > 3) } : e));
      const casosEmergentes = [
        { rotulo: "emergente aprovada nas duas ordens", lista: emergentes(2, 3), tela: "deslocada", falhas: [], avisos: ["emergente:capa-titulo"] },
        { rotulo: "emergente sem a preferência numa ordem", lista: emergentes(2, 1), tela: "deslocada", falhas: ["caixa:capa-titulo"], avisos: [] },
        { rotulo: "a família nunca vira emergente", lista: emergentes(2, 3), tela: "fonte-trocada", falhas: ["familia:capa-titulo"], avisos: [] },
        { rotulo: "o tamanho nunca vira emergente", lista: emergentes(2, 3), tela: "tamanho-trocado", falhas: ["tamanho:capa-titulo"], avisos: [] },
      ];
      for (const c of casosEmergentes) {
        total++;
        const re = await conferir(navegador, { caderno: `${caderno.origem}/direcao/caderno.html`, base: site.origem, largura, altura, filtro: [c.tela], emergentes: c.lista });
        const linha = re.telas.find((t) => t.tela === c.tela);
        const f = [...new Set((linha?.falhas ?? []).map((x) => `${x.codigo}:${x.ancora ?? "-"}`))];
        const a = [...new Set((linha?.avisos ?? []).map((x) => `${x.codigo}:${x.ancora ?? "-"}`))];
        const certo = esperado(f, c.falhas) && esperado(a, c.avisos) && re.falhas.length === c.falhas.length;
        if (!certo) erros++;
        console.log(`${certo ? "ok" : "ERRO"} · ${largura} × ${altura} · ${c.rotulo}: esperava falhas [${c.falhas.join(", ")}] e avisos [${c.avisos.join(", ")}], deu [${f.join(", ")}] e [${a.join(", ")}]`);
      }
      total++;
      const certoRecusa = recusadas.length === 1 && /eixo "cor"/.test(recusadas[0]);
      if (!certoRecusa) erros++;
      console.log(`${certoRecusa ? "ok" : "ERRO"} · ${largura} × ${altura} · a entrada de cor recusada: ${recusadas.join("; ") || "nenhuma recusada"}`);
      if (largura === 1440) {
        const amostra = r.telas.find((t) => t.tela === "bate")?.conferidas.find((c) => c.ancora === "capa-titulo");
        console.log(`  (a letra do título, em "bate": declarada "${amostra?.tela.declarada}" na tela e "${amostra?.site.declarada}" no site; desenhada "${amostra?.tela.desenhada}" e "${amostra?.site.desenhada}")`);
      }
    } finally {
      caderno.servidor.close();
      site.servidor.close();
    }
  }
  console.log(erros ? `autoteste: ${erros} de ${total} caso(s) errado(s)` : `autoteste: os ${total} casos conferem`);
  return erros ? 1 : 0;
}

// ---------- a ferramenta ----------

const navegador = await chromium.launch({ channel: "chrome" });
let codigo = 0;
try {
  if (AUTOTESTE) {
    codigo = await autoteste(navegador);
  } else {
    const BASE = (op("base") ?? process.env.BASE ?? "http://localhost:3100").replace(/\/$/, "");
    if (!/^https?:\/\//.test(BASE)) throw new Error(`--base=${BASE}: o site se confere pelo build servido, por http (npm run estatico, ou o servidor na 3100), e nunca pelo file://`);
    const RAIZ = process.cwd();
    const PASTA = path.resolve(op("pasta") ?? "direcao");
    const CADERNO = op("caderno") ?? (CELULAR ? "caderno-celular.html" : "caderno.html");
    const html = path.join(PASTA, CADERNO);
    if (!existsSync(html)) throw new Error(`o caderno não existe (${path.relative(RAIZ, html)}). A receita: producao/03-da-identidade-ao-codigo.md, seção 0`);
    if (!html.startsWith(RAIZ + path.sep)) throw new Error("o caderno fica dentro da raiz do site (o servidor local só serve a raiz)");
    // O CSS do caderno passa pelo Tailwind, como no exportar-direcao, para as telas usarem a escala e as cores de agora.
    const folha = path.join(PASTA, "caderno.css");
    if (existsSync(folha)) {
      const [{ default: postcss }, { default: tailwind }] = await Promise.all([import("postcss"), import("@tailwindcss/postcss")]);
      const css = await postcss([tailwind({ base: PASTA })]).process(readFileSync(folha, "utf8"), { from: folha });
      writeFileSync(path.join(PASTA, "caderno.compilado.css"), css.css);
    }
    const pares = Object.fromEntries(todas("par").map((p) => { const i = p.indexOf("="); return [p.slice(0, i), p.slice(i + 1)]; }));
    const { servidor, origem } = await servir(RAIZ);
    try {
      const endereco = `${origem}/${path.relative(RAIZ, html).split(path.sep).join("/")}`;
      // A melhoria emergente (--emergentes): o registro de direcao/emergentes.json, ou o arquivo dado.
      let emergentes = null;
      if (argumentos.some((a) => a === "--emergentes" || a.startsWith("--emergentes="))) {
        const arquivo = path.resolve(op("emergentes") ?? path.join(PASTA, "emergentes.json"));
        if (!existsSync(arquivo)) throw new Error(`--emergentes: o registro não existe (${path.relative(RAIZ, arquivo)}); o formato está no alto desta ferramenta`);
        const lidas = lerEmergentes(JSON.parse(readFileSync(arquivo, "utf8")));
        for (const m of lidas.recusadas) console.log(`emergente recusada: ${m}`);
        emergentes = lidas.validas;
        console.log(`${emergentes.length} emergente(s) registrada(s) em ${path.relative(RAIZ, arquivo)}, ${emergentes.filter((e) => e.preferida).length} com a preferência nas duas ordens`);
      }
      const r = await conferir(navegador, { caderno: endereco, base: BASE, filtro: todas("tela"), pares, emergentes });
      for (const t of r.telas) {
        console.log(`${t.tela} → ${t.pagina}${t.origem ? ` (a janela pela âncora ${t.origem})` : ""} · ${LARGURA} × ${ALTURA}: ${t.ancoras} âncora(s) — ${t.falhas.length ? `REPROVA (${t.falhas.length})` : "aprova"}`);
        for (const f of t.falhas) console.log(`  (${f.codigo}) ${f.motivo}`);
        for (const a of t.avisos) console.log(`  aviso (${a.codigo}) ${a.motivo}`);
      }
      for (const f of r.falhas.filter((f) => !r.telas.some((t) => t.falhas.includes(f)))) console.log(`(${f.codigo}) ${f.motivo}`);
      mkdirSync(".regua", { recursive: true });
      writeFileSync(".regua/fidelidade.json", JSON.stringify({ quando: new Date().toISOString(), ...r }, null, 2));
      console.log(r.falhas.length
        ? `REPROVA: ${r.falhas.length} falha(s) de fidelidade às telas aprovadas (o relatório em .regua/fidelidade.json). O desvio que fica é decisão do condutor, registrada no decisoes.md`
        : `APROVA: ${r.telas.length} tela(s), cada âncora na caixa da tela (±${br(r.tolerancia.horizontal)} px na horizontal, ±${br(r.tolerancia.vertical)} px na vertical), com a mesma família e o mesmo tamanho${r.avisos.some((a) => a.codigo === "emergente") ? `, salvo ${r.avisos.filter((a) => a.codigo === "emergente").length} emergente(s) aprovada(s) às cegas, que o condutor vê na porta da mesa` : ""}`);
      codigo = r.falhas.length ? 1 : 0;
    } finally {
      servidor.close();
    }
  }
} catch (e) {
  console.error(`conferir-fidelidade: ${e.message}`);
  codigo = 2;
} finally {
  await navegador.close();
}
process.exit(codigo);
