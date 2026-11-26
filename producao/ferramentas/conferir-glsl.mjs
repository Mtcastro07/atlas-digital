#!/usr/bin/env node
// producao/ferramentas/conferir-glsl.mjs — os trechos de shader do catálogo compilam e dão a conta certa? (10.11.2026)
// Abre o Chrome sem janela (o mesmo da régua) e, para cada combinação de trechos de `producao/componentes/glsl/` na ordem
// do README da pasta, compila o fragmento em WebGL 1 (GLSL ES 1.00) e em WebGL 2 (GLSL ES 3.00), liga o programa e desenha
// 64 × 64 px. Depois confere a conta onde ela tem valor conhecido: o OKLab do vermelho sRGB (a CSS Color 4 dá
// L 0,62796, a 0,22486, b 0,12585), a ida e a volta do OKLab, as cinco misturas do W3C num par de valores, as pontas da
// dissolução, o grão da casa dentro da amplitude, e cada ruído variando em torno do meio. Sem janela, o WebGL é o
// SwiftShader (o desenho em software): a medida é de correção, nunca de desempenho (a régua dos quadros mede o custo).
//
// Uso: node producao/ferramentas/conferir-glsl.mjs [--pasta=<pasta com os .glsl>]
//   (do repositório do site, que tem o Playwright; a pasta padrão é a do catálogo, ao lado desta ferramenta). Copiados
//   os trechos para `lib/glsl/` do site, rode com --pasta=lib/glsl para conferir a cópia.
// Sai com 1 se um trecho não compila ou se uma conta sai fora da tolerância (1,5/255, o passo do canal de 8 bits).
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const aqui = dirname(fileURLToPath(import.meta.url));
const argPasta = process.argv.find((a) => a.startsWith("--pasta="));
const pasta = argPasta ? resolve(argPasta.slice(8)) : join(aqui, "..", "componentes", "glsl");
const ler = (nome) => readFileSync(join(pasta, `${nome}.glsl`), "utf8");

// Cada caso: os trechos, na ordem, e a cor do pixel (a expressão GLSL, com uv de 0 a 1 e px em pixels).
const NOISE = ["comum", "ruido-simplex"];
const casos = [
  { nome: "ruido-simplex 2D", trechos: NOISE, cor: "vec4(vec3(snoise(uv * 6.0) * 0.5 + 0.5), 1.0)", ruido: true },
  { nome: "ruido-simplex 3D", trechos: NOISE, cor: "vec4(vec3(snoise(vec3(uv * 6.0, 0.3)) * 0.5 + 0.5), 1.0)", ruido: true },
  { nome: "ruido-simplex 4D", trechos: NOISE, cor: "vec4(vec3(snoise(vec4(uv * 6.0, 0.3, 0.7)) * 0.5 + 0.5), 1.0)", ruido: true },
  { nome: "ruido-classico", trechos: ["comum", "ruido-classico"], cor: "vec4(vec3(cnoise(vec3(uv * 6.0, 0.3)) * 0.5 + 0.5, pnoise(uv * 6.0, vec2(6.0)) * 0.5 + 0.5, cnoise(uv * 6.0) * 0.5 + 0.5), 1.0)", ruido: true },
  { nome: "ruido-celular", trechos: ["comum", "ruido-celular"], cor: "vec4(cellular(uv * 6.0).x, cellular(vec3(uv * 6.0, 0.3)).x, 0.5, 1.0)", ruido: true },
  { nome: "ruido-psrd", trechos: ["ruido-psrd"], cor: "vec4(vec3(psrdnoise(uv * 6.0, vec2(0.0), 0.4, g2) * 0.5 + 0.5), 1.0)", ruido: true, antes: "vec2 g2;" },
  { nome: "ruido-psrd 3D", trechos: ["ruido-psrd"], cor: "vec4(vec3(psrdnoise(vec3(uv * 6.0, 0.3), vec3(0.0), 0.4, g3) * 0.5 + 0.5), 1.0)", ruido: true, antes: "vec3 g3;" },
  { nome: "grao-de-filme", trechos: ["comum", "ruido-simplex", "ruido-classico", "grao-de-filme"], cor: "vec4(vec3(grain(uv, vec2(64.0) / 2.0, 1.0)), 1.0)", ruido: true },
  { nome: "grao-da-casa", trechos: ["comum", "ruido-simplex", "grao-da-casa"], cor: "vec4(aplicarGrao(vec3(0.5), px, 0.5), 1.0)", grao: true },
  { nome: "misturas", trechos: ["misturas"], cor: "vec4(misturaMultiplicar(vec3(0.3), vec3(0.7)).x, misturaTela(vec3(0.3), vec3(0.7)).x, misturaSobrepor(vec3(0.3), vec3(0.7)).x, 1.0)", espera: [0.21, 0.79, 0.42] },
  { nome: "misturas (luz)", trechos: ["misturas"], cor: "vec4(misturaLuzDura(vec3(0.3), vec3(0.7)).x, misturaLuzSuave(vec3(0.3), vec3(0.7)).x, misturaLuzSuave(vec3(0.2), vec3(0.3)).x, 1.0)", espera: [0.58, 0.3 + 0.4 * (Math.sqrt(0.3) - 0.3), 0.2 - 0.4 * 0.2 * 0.8] },
  { nome: "dissolucao (pontas)", trechos: ["misturas", "dissolucao"], cor: "vec4(dissolucao(0.0, 0.0) + dissolucao(1.0, 0.0), dissolucao(0.0, 1.0) * dissolucao(1.0, 1.0), dissolucaoDura(0.5, 0.25) + dissolucaoDura(0.5, 0.75) * 0.5, 1.0)", espera: [0, 1, 0.5] },
  { nome: "cor-oklab (vermelho)", trechos: ["cor-oklab"], cor: "vec4(linearParaOklab(srgbParaLinear(vec3(1.0, 0.0, 0.0))) + vec3(0.0, 0.5, 0.5), 1.0)", espera: [0.62796, 0.22486 + 0.5, 0.12585 + 0.5] },
  { nome: "cor-oklab (ida e volta)", trechos: ["cor-oklab"], cor: "vec4(misturaOklab(vec3(0.2, 0.6, 0.9), vec3(0.2, 0.6, 0.9), 0.5), 1.0)", espera: [0.2, 0.6, 0.9] },
  { nome: "todos juntos, comum duas vezes", trechos: ["comum", "comum", "ruido-simplex", "ruido-classico", "ruido-celular", "ruido-psrd", "grao-de-filme", "grao-da-casa", "misturas", "dissolucao", "cor-oklab"], cor: "vec4(misturaOklab(vec3(grain(uv, vec2(32.0))), vec3(cellular(uv * 4.0).x), 0.5), 1.0)", ruido: true },
];

const TOL = 1.5 / 255;
const navegador = await chromium.launch({ channel: "chrome", args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"] });
const pagina = await navegador.newPage();
await pagina.setContent("<canvas width=64 height=64></canvas>");

let falhas = 0;
for (const caso of casos) {
  const corpo = caso.trechos.map(ler).join("\n");
  for (const versao of [1, 2]) {
    const r = await pagina.evaluate(
      ({ corpo, cor, antes, versao }) => {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 64;
        const gl = canvas.getContext(versao === 2 ? "webgl2" : "webgl", { preserveDrawingBuffer: true });
        if (!gl) return { erro: `sem WebGL ${versao}` };
        const v2 = versao === 2;
        const vert = v2
          ? "#version 300 es\nin vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }"
          : "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
        const frag =
          (v2 ? "#version 300 es\nprecision highp float;\nout vec4 saida;\n" : "precision highp float;\n") +
          corpo +
          `\nvoid main() {\n  vec2 px = gl_FragCoord.xy;\n  vec2 uv = px / 64.0;\n  ${antes || ""}\n  ${v2 ? "saida" : "gl_FragColor"} = ${cor};\n}\n`;
        const compilar = (tipo, fonte) => {
          const s = gl.createShader(tipo);
          gl.shaderSource(s, fonte);
          gl.compileShader(s);
          if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "sem registro");
          return s;
        };
        try {
          const prog = gl.createProgram();
          gl.attachShader(prog, compilar(gl.VERTEX_SHADER, vert));
          gl.attachShader(prog, compilar(gl.FRAGMENT_SHADER, frag));
          gl.bindAttribLocation(prog, 0, "p");
          gl.linkProgram(prog);
          if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || "não ligou");
          gl.useProgram(prog);
          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
          gl.enableVertexAttribArray(0);
          gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
          gl.viewport(0, 0, 64, 64);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
          const px = new Uint8Array(64 * 64 * 4);
          gl.readPixels(0, 0, 64, 64, gl.RGBA, gl.UNSIGNED_BYTE, px);
          const canais = [0, 1, 2].map((c) => {
            let soma = 0, soma2 = 0, min = 255, max = 0;
            for (let i = c; i < px.length; i += 4) { soma += px[i]; soma2 += px[i] * px[i]; min = Math.min(min, px[i]); max = Math.max(max, px[i]); }
            const n = px.length / 4, media = soma / n;
            return { media: media / 255, desvio: Math.sqrt(soma2 / n - media * media) / 255, min: min / 255, max: max / 255 };
          });
          return { canais, renderizador: gl.getParameter(gl.RENDERER) };
        } catch (e) {
          return { erro: String(e.message || e).trim() };
        }
      },
      { corpo, cor: caso.cor, antes: caso.antes, versao },
    );
    const rotulo = `${caso.nome} · WebGL ${versao}`;
    const problemas = [];
    if (r.erro) problemas.push(r.erro.split("\n").slice(0, 3).join(" | "));
    else {
      const [c0, c1, c2] = r.canais;
      if (caso.espera) caso.espera.forEach((e, i) => {
        const v = r.canais[i];
        if (Math.abs(v.media - e) > TOL || v.max - v.min > TOL) problemas.push(`canal ${i}: ${v.media.toFixed(4)}, esperado ${e.toFixed(4)}`);
      });
      if (caso.ruido && (c0.desvio < 0.05 || c0.media < 0.25 || c0.media > 0.75)) problemas.push(`o ruído não varia em torno do meio (média ${c0.media.toFixed(3)}, desvio ${c0.desvio.toFixed(3)})`);
      if (caso.grao) {
        const desvioMax = Math.max(Math.abs(c0.max - 0.5), Math.abs(c0.min - 0.5));
        if (desvioMax > 0.06 + TOL || c0.desvio < 0.005) problemas.push(`o grão fora da amplitude (de ${c0.min.toFixed(3)} a ${c0.max.toFixed(3)}, desvio ${c0.desvio.toFixed(3)})`);
      }
      void c1; void c2;
    }
    if (problemas.length) falhas++;
    console.log(`${problemas.length ? "FALHA" : "ok   "}  ${rotulo}${problemas.length ? ": " + problemas.join("; ") : ""}`);
  }
}
await navegador.close();
console.log(falhas ? `\n${falhas} falha(s), em ${casos.length * 2} conferências.` : `\nOs ${casos.length * 2} casos aprovam (${pasta}).`);
process.exit(falhas ? 1 : 0);
