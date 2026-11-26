#!/usr/bin/env node
// ferramentas/contar-efeitos.mjs — node ferramentas/contar-efeitos.mjs <base> <largura> <caminho...> (o texto de producao/esteira/20-repeticao-dentro-do-site.md, seção 3; arquivo desde 14.11.2026)
// Conta, por página, o que se anima na carga e numa rolagem lenta até o fim: cada animação pelo nome
// e cada transição pela propriedade, com quantos elementos a correm. O hover e o toque se contam à parte.
import { chromium } from "playwright";

const [base, largura, ...caminhos] = process.argv.slice(2);
const navegador = await chromium.launch({ channel: "chrome" });
const pagina = await navegador.newPage({ viewport: { width: Number(largura), height: Number(largura) < 1024 ? 844 : 900 } });
await pagina.addInitScript(() => {
  window.__efeitos = new Map();
  const anota = (chave, alvo) => {
    if (!window.__efeitos.has(chave)) window.__efeitos.set(chave, new Set());
    window.__efeitos.get(chave).add(alvo);
  };
  addEventListener("animationstart", (e) => anota(`animação ${e.animationName}`, e.target), true);
  addEventListener("transitionrun", (e) => anota(`transição ${e.propertyName}`, e.target), true);
});
for (const caminho of caminhos) {
  await pagina.goto(base + caminho, { waitUntil: "networkidle" });
  for (let y = 0; y < (await pagina.evaluate(() => document.documentElement.scrollHeight)); y += 300) {
    await pagina.evaluate((y) => scrollTo(0, y), y);
    await pagina.waitForTimeout(250);
  }
  const contagem = await pagina.evaluate(() => [...window.__efeitos].map(([chave, alvos]) => [chave, alvos.size]));
  console.log(`\n${caminho} · ${largura} px`);
  for (const [chave, n] of contagem.sort((a, b) => b[1] - a[1])) console.log(`${String(n).padStart(4)}  ${chave}`);
}
await navegador.close();
