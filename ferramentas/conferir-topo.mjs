// ferramentas/conferir-topo.mjs — toda página abre no topo (as constantes de producao/esteira/19-o-padrao-atlas.md,
// seção 12; registros/atlas/construcao-2026-11-19/contrato.md, seção 7). O script do <head> (app/layout.tsx) põe a
// restauração da rolagem em manual e leva ao topo; o pageshow cobre a página que o Safari devolve inteira (o bfcache,
// 303de05). Esta ferramenta prova isso no navegador, página a página, nos casos:
//   (1) a chegada por vínculo do cabeçalho (o do rodapé, se o cabeçalho não tem a página), com a anterior rolada até o
//       fim ou 3000 px, o que for menor;
//   (2) a recarga com a página rolada;
//   (3) o voltar, num histórico limpo: da página rolada a outra (pelo endereço, um documento novo) e de volta;
//   (4) o avançar, num histórico limpo: a outra, a página rolada, de volta à outra e para a frente de novo;
//   (5) a chegada com âncora: /para-quem#vitrine põe [data-ancora="demonstrativo-deposito"] a y = 73,5 ± 18 px.
// Passa se scrollY ≤ 1 logo depois da chegada (o load, ou a troca de endereço na navegação do app) e 500 ms depois
// (o Lenis assenta). No (5), a posição se lê 1,5 s depois do load.
// Uso, da raiz, com o build servido: node ferramentas/conferir-topo.mjs --base=http://localhost:3100
//   [--navegador=chromium|webkit] [--pagina=/x]... [--autoteste]
// Saída: o resumo e .regua/topo-<navegador>.json; sai com 1 se algum caso falhar.
import { mkdirSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { pathToFileURL } from "node:url";
import { chromium, webkit } from "playwright";

const argumentos = process.argv.slice(2);
const op = (n) => argumentos.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const NAVEGADOR = op("navegador") ?? "chromium";
const PAGINAS = ["/", "/para-quem", "/planos", "/orcamento", "/o-trabalho", "/o-atlas", "/duvidas", "/acessibilidade"];
const ALVO = { caminho: "/para-quem#vitrine", ancora: "demonstrativo-deposito", y: 73.5, tolerancia: 18 };
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

// A leitura que cai numa navegação em curso (o WebKit resolve o goBack antes de trocar o documento) espera o load e repete.
const rolagem = async (p) => {
  for (let vez = 0; ; vez++) {
    try {
      return await p.evaluate(() => Math.round(scrollY * 10) / 10);
    } catch (e) {
      if (vez >= 2 || !/context was destroyed|navigat/i.test(e.message)) throw e;
      await p.waitForLoadState("load");
    }
  }
};
const rolarFundo = (p) =>
  p.evaluate(async () => {
    const y = Math.min(document.documentElement.scrollHeight - innerHeight, 3000);
    scrollTo({ top: y, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 300));
    return Math.round(scrollY);
  });

/** As duas leituras de um caso: logo na chegada e 500 ms depois. */
async function leituras(p) {
  const logo = await rolagem(p);
  await esperar(500);
  return { logo, depois: await rolagem(p) };
}

/** O vínculo para `caminho` no cabeçalho (ou, se não houver, no rodapé). */
async function vinculo(p, caminho) {
  for (const onde of ["header", "footer"]) {
    const l = p.locator(`${onde} a[href="${caminho}"]:visible`).first();
    if (await l.count()) return { l, onde };
  }
  return null;
}

export async function conferir(navegador, base, paginas, alvo = ALVO) {
  const resultado = { navegador: NAVEGADOR, base, casos: [], falhas: [] };
  const anotar = (pagina, caso, r, extra = "") => {
    const passou = r.logo <= 1 && r.depois <= 1;
    resultado.casos.push({ pagina, caso, ...r, passou });
    if (!passou) resultado.falhas.push({ pagina, caso, motivo: `scrollY ${r.logo} na chegada e ${r.depois} 500 ms depois${extra}` });
    console.log(`${passou ? "ok" : "FALHA"} · ${pagina} · ${caso}: scrollY ${r.logo} → ${r.depois}${extra}`);
  };
  const ctx = await navegador.newContext({ viewport: { width: 1440, height: 900 } });
  try {
    for (const pagina of paginas) {
      const outra = pagina === paginas[0] ? paginas[1] : paginas[0];
      const p = await ctx.newPage();
      // (1) a chegada por vínculo, com a anterior rolada
      await p.goto(base + outra, { waitUntil: "load" });
      const rolada = await rolarFundo(p);
      const v = await vinculo(p, pagina);
      if (!v) {
        resultado.falhas.push({ pagina, caso: "vinculo", motivo: `nenhum vínculo para ${pagina} no cabeçalho nem no rodapé de ${outra}` });
        console.log(`FALHA · ${pagina} · vinculo: sem vínculo em ${outra}`);
      } else {
        if (v.onde === "footer") await v.l.scrollIntoViewIfNeeded();
        await v.l.click();
        await p.waitForURL((u) => u.pathname === new URL(base + pagina).pathname);
        await p.waitForLoadState("load");
        await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        anotar(pagina, "vinculo", await leituras(p), ` (de ${outra}, rolada a ${rolada} px; o vínculo do ${v.onde === "header" ? "cabeçalho" : "rodapé"})`);
      }
      // (2) a recarga com a página rolada
      await p.goto(base + pagina, { waitUntil: "load" });
      await rolarFundo(p);
      await p.reload({ waitUntil: "load" });
      anotar(pagina, "recarga", await leituras(p));
      await p.close();
      // (3) o voltar, num histórico limpo: a página rolada, outro documento, e de volta
      const v3 = await ctx.newPage();
      await v3.goto(base + pagina, { waitUntil: "load" });
      await rolarFundo(v3);
      await v3.goto(base + outra, { waitUntil: "load" });
      await v3.goBack({ waitUntil: "load" });
      anotar(pagina, "voltar", await leituras(v3));
      await v3.close();
      // (4) o avançar, num histórico limpo: a outra, a página rolada, de volta à outra, e para a frente
      const v4 = await ctx.newPage();
      await v4.goto(base + outra, { waitUntil: "load" });
      await v4.goto(base + pagina, { waitUntil: "load" });
      await rolarFundo(v4);
      await v4.goBack({ waitUntil: "load" });
      await v4.goForward({ waitUntil: "load" });
      anotar(pagina, "avancar", await leituras(v4));
      await v4.close();
    }
    // (5) a chegada com âncora
    if (alvo) {
      const p = await ctx.newPage();
      await p.goto(base + alvo.caminho, { waitUntil: "load" });
      await esperar(1500);
      const medida = await p.evaluate(({ ancora, id }) => {
        const el = document.querySelector(`[data-ancora="${ancora}"]`);
        const destino = document.getElementById(id);
        return { y: el ? Math.round(el.getBoundingClientRect().top * 10) / 10 : null, destino: destino ? Math.round(destino.getBoundingClientRect().top * 10) / 10 : null, scrollY: Math.round(scrollY) };
      }, { ancora: alvo.ancora, id: alvo.caminho.split("#")[1] });
      const passou = medida.y != null && Math.abs(medida.y - alvo.y) <= alvo.tolerancia;
      resultado.casos.push({ pagina: alvo.caminho, caso: "ancora", ...medida, passou });
      const motivo = medida.y == null ? `a âncora "${alvo.ancora}" não existe (o #${alvo.caminho.split("#")[1]} ficou a y = ${medida.destino}, com scrollY ${medida.scrollY})` : `"${alvo.ancora}" a y = ${medida.y} (esperado ${alvo.y} ± ${alvo.tolerancia})`;
      if (!passou) resultado.falhas.push({ pagina: alvo.caminho, caso: "ancora", motivo });
      console.log(`${passou ? "ok" : "FALHA"} · ${alvo.caminho} · ancora: ${motivo}`);
      await p.close();
    }
  } finally {
    await ctx.close();
  }
  return resultado;
}

// ---------- o autoteste: um site sintético que abre no topo, e outro que não ----------

async function autoteste(navegador) {
  const pagina = (nome, bom) => `<!doctype html><html><head><meta charset="utf-8"><script>${bom ? 'history.scrollRestoration="manual";if(!location.hash)scrollTo(0,0);addEventListener("pageshow",function(e){if(e.persisted&&!location.hash)scrollTo(0,0)});if(location.hash)addEventListener("load",function(){setTimeout(function(){var a=document.getElementById(location.hash.slice(1));scrollTo(0,a.offsetTop-70)},100)})' : 'addEventListener("load",function(){if(!location.hash)scrollTo(0,400);else scrollTo(0,1900)})'}</script></head><body style="margin:0"><header style="position:fixed;top:0;height:60px"><a href="/a">a</a> <a href="/b">b</a></header><div style="height:2000px">${nome}</div><div id="vitrine"><div data-ancora="demonstrativo-deposito" style="height:300px">x</div></div><div style="height:4000px"></div><footer></footer></body></html>`;
  let erros = 0;
  for (const bom of [true, false]) {
    const servidor = createServer((q, r) => {
      const caminho = new URL(q.url, "http://x").pathname;
      if (caminho !== "/a" && caminho !== "/b") return r.writeHead(404).end();
      r.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(pagina(caminho, bom));
    });
    await new Promise((p) => servidor.listen(0, "127.0.0.1", p));
    const base = `http://127.0.0.1:${servidor.address().port}`;
    try {
      const r = await conferir(navegador, base, ["/a", "/b"], { ...ALVO, caminho: "/a#vitrine" });
      const certo = bom ? r.falhas.length === 0 : r.falhas.length === r.casos.length && r.casos.length === 9;
      if (!certo) erros++;
      console.log(`${certo ? "ok" : "ERRO"} · autoteste · o site que ${bom ? "abre" : "não abre"} no topo: ${r.falhas.length} de ${r.casos.length} caso(s) falham (esperado ${bom ? "0" : "todos"})`);
    } finally {
      servidor.close();
    }
  }
  return erros;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const tipo = NAVEGADOR === "webkit" ? webkit : chromium;
  const navegador = await tipo.launch(NAVEGADOR === "webkit" ? {} : { channel: "chrome" });
  let codigo = 0;
  try {
    if (argumentos.includes("--autoteste")) codigo = (await autoteste(navegador)) ? 1 : 0;
    else {
      const base = (op("base") ?? "http://localhost:3100").replace(/\/$/, "");
      const paginas = argumentos.filter((a) => a.startsWith("--pagina=")).map((a) => a.slice(9));
      const r = await conferir(navegador, base, paginas.length ? paginas : PAGINAS);
      mkdirSync(".regua", { recursive: true });
      writeFileSync(`.regua/topo-${NAVEGADOR}.json`, JSON.stringify({ quando: new Date().toISOString(), ...r }, null, 2));
      console.log(r.falhas.length ? `REPROVA (${NAVEGADOR}): ${r.falhas.length} de ${r.casos.length} caso(s)` : `APROVA (${NAVEGADOR}): os ${r.casos.length} casos`);
      codigo = r.falhas.length ? 1 : 0;
    }
  } catch (e) {
    console.error(`conferir-topo: ${e.stack ?? e.message}`);
    codigo = 2;
  } finally {
    await navegador.close();
  }
  process.exit(codigo);
}
