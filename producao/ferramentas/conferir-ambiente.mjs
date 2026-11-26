#!/usr/bin/env node
// producao/ferramentas/conferir-ambiente.mjs — confere a máquina antes do primeiro site: o que bloqueia a produção, o
// que falta e é instalável, o que a melhora e o que o Claude Code do projeto ainda não tem. Não instala nada: imprime o
// comando de cada item. Desde 08.11.2026 (a reforma da esteira; producao/claude/ferramental.md, seção 1.1), o que está na
// lista de instalação aparece como "falta, instalável": o Claude Code o instala, com o comando mostrado antes e registrado
// no "Estado"; o que pede conta, compra ou senha, o usuário instala (claude/novo-site.md, "Antes de tudo"). O Figma deixou
// de bloquear: é espelho opcional das telas aprovadas (REVISTO pelo condutor em 08.11.2026). Só o Node, sem dependência:
// roda num projeto virgem, antes do npm ci. Se nem o `node` existir, este arquivo não roda: peça o Node 22 ao usuário.
//
// Uso (na raiz do projeto, onde está a pasta producao/): node producao/ferramentas/conferir-ambiente.mjs
// Sai com código 1 se algo bloqueia (o Node 22, o npm e o Chrome); o que falta e é instalável não bloqueia.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const MAC = process.platform === "darwin";
const naPath = (cmd) => {
  try {
    execFileSync(MAC || process.platform === "linux" ? "which" : "where", [cmd], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
};
const ler = (arquivo) => (existsSync(arquivo) ? readFileSync(arquivo, "utf8") : "");

// O Chrome instalado: a régua, as capturas e as fotos usam `channel: "chrome"` (o Playwright não baixa navegador).
const CHROME = {
  darwin: ["/Applications/Google Chrome.app", path.join(os.homedir(), "Applications/Google Chrome.app")],
  win32: [process.env.PROGRAMFILES, process.env["PROGRAMFILES(X86)"], process.env.LOCALAPPDATA].filter(Boolean).map((p) => path.join(p, "Google/Chrome/Application/chrome.exe")),
};
const temChrome = (CHROME[process.platform] ?? []).some(existsSync) || naPath("google-chrome") || naPath("google-chrome-stable");

const [maior, menor] = process.versions.node.split(".").map(Number);
const node = maior > 22 || (maior === 22 && menor >= 6);
const nodeParaLighthouse = maior > 22 || (maior === 22 && menor >= 19);

// O Penpot local (a prancha livre e o comentário do condutor; a testar: producao/claude/ferramental.md, seção 4). Só
// pergunta a 127.0.0.1, nesta máquina.
let penpot = false;
try {
  penpot = (await fetch("http://127.0.0.1:9001/", { signal: AbortSignal.timeout(1500) })).ok;
} catch {}

let rede = false;
try {
  rede = (await fetch("https://registry.npmjs.org/-/ping", { signal: AbortSignal.timeout(5000) })).ok;
} catch {}

// O sharp (da lista aprovada: producao/esteira/13-tecnologia-e-estrutura.md, seção 10.0) vem com o npm ci do site, pela
// base desde 08.11.2026; antes do npm ci, ou num site anterior, ele falta.
const temSharp = existsSync("node_modules/sharp/package.json");
const baseTemSharp = /"sharp":/.test(ler("package.json")) || /"sharp":/.test(ler("producao/base/package.json"));
// Os programas da lista de instalação (producao/claude/ferramental.md, seção 1.1).
const app = (nome) => MAC && [path.join("/Applications", nome), path.join(os.homedir(), "Applications", nome)].some(existsSync);
const REAL_ESRGAN = path.join(os.homedir(), "Ferramentas/realesrgan/realesrgan-ncnn-vulkan");
const CACHE_DO_PLAYWRIGHT = MAC ? path.join(os.homedir(), "Library/Caches/ms-playwright") : path.join(os.homedir(), ".cache/ms-playwright");
const temFfmpegDoPlaywright = existsSync(CACHE_DO_PLAYWRIGHT) && readdirSync(CACHE_DO_PLAYWRIGHT).some((d) => d.startsWith("ffmpeg"));
const temBrew = naPath("brew");

const mcp = ler(".mcp.json");
const config = ler(".claude/settings.json");
const PLUGINS = ["context7", "frontend-design", "security-guidance", "typescript-lsp"];
const pluginsFaltando = PLUGINS.filter((p) => !config.includes(`"${p}@claude-plugins-official": true`));

// [o quê, está pronto, o tipo, o que fazer]. O tipo: "bloqueia" (sem ele, nada se faz); "instalavel" (na lista de
// instalação: o Claude Code instala, com o comando mostrado e registrado); "usuario" (pede conta, compra, senha ou um
// comando do próprio Claude Code: o usuário roda, com `!` na frente); "recomendado" (a rede); "opcional" (só quando a
// etapa o pede).
const brew = (pacote) => (MAC ? `\`brew install ${pacote}\`` : "pelo gerenciador de pacotes (os nomes do Linux não foram conferidos)");
const itens = [
  ["Node 22.6 ou mais novo", node, "bloqueia", `Node ${process.versions.node} aqui. Instale o 22: \`brew install node@22\` (macOS) ou https://nodejs.org/`],
  ["npm", naPath("npm"), "bloqueia", "vem com o Node: reinstale o Node 22"],
  ["Google Chrome", temChrome, "bloqueia", "instale o Chrome (https://www.google.com/chrome/): a régua, as capturas, o caderno da direção e as fotos usam o Chrome da máquina"],
  ["Rede até o registro do npm", rede, "recomendado", "sem rede daqui. Com o sandbox do Claude Code ligado, é o esperado: o `npm ci`, as fontes e o mapa rodam com o sandbox desligado, e o Claude Code pede essa permissão a cada vez"],
  ["Node 22.19 ou mais novo, para o Lighthouse 13", nodeParaLighthouse, "opcional", "só a medição do Lighthouse pede (producao/qualidade/08-desempenho.md); o resto do kit roda no 22.6"],
  ["git", naPath("git"), "usuario", `para versionar o site: \`${MAC ? "xcode-select --install" : "sudo apt-get install git"}\` (commit e push, só com pedido do usuário)`],
  ...(MAC ? [["Homebrew (a lista de instalação usa o brew)", temBrew, "usuario", 'o instalador pede a senha da máquina: `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"` (https://brew.sh/)']] : []),
  // A lista de instalação (producao/claude/ferramental.md, seção 1.1), na ordem dela.
  ["typescript-language-server (o plugin typescript-lsp)", naPath("typescript-language-server"), "instalavel", "`npm install -g typescript-language-server@6.0.1 typescript@5.9.3`"],
  ["poppler (o Read abre PDF de mais de dez páginas: as normas)", naPath("pdftoppm"), "instalavel", MAC ? "`brew install poppler`" : "`sudo apt-get install poppler-utils`"],
  ["exiftool, vips, avifenc e cwebp (a conferência das fotos recebidas e os formatos à mão)", ["exiftool", "vips", "avifenc", "cwebp"].every(naPath), "instalavel", `${brew("exiftool vips libavif webp")}; falta: ${["exiftool", "vips", "avifenc", "cwebp"].filter((c) => !naPath(c)).join(", ") || "nada"}`],
  ["SSIMULACRA 2 (a qualidade medida do preparo das fotos, no preparar-fotos)", naPath("ssimulacra2"), "instalavel", `${brew("jpeg-xl")} (o binário ssimulacra2 vem nas ferramentas do libjxl)`],
  ["Real-ESRGAN (a ampliação do repertório; nunca da foto do cliente)", naPath("realesrgan-ncnn-vulkan") || existsSync(REAL_ESRGAN), "instalavel", "o zip oficial em ~/Ferramentas/realesrgan (producao/claude/ferramental.md, seção 1.1)"],
  ["O ffmpeg do Playwright (os vídeos do fotografar --video)", temFfmpegDoPlaywright, "instalavel", "`npx playwright install ffmpeg`, na raiz do site, depois do npm ci"],
  ["Blender (o 3D: modelar, renderizar, exportar o .glb), quando a direção o pede", naPath("blender") || app("Blender.app"), "opcional", MAC ? "`brew install --cask blender`" : "https://www.blender.org/download/"],
  ["Upscayl (a ampliação do repertório, com janela), opcional", app("Upscayl.app"), "opcional", MAC ? "`brew install --cask upscayl`" : "https://upscayl.org/"],
  [
    "sharp 0.35.5 (o preparo e a conferência das fotos; da lista aprovada)",
    temSharp,
    "instalavel",
    baseTemSharp ? "vem com o `npm ci` do site (a base o traz em devDependencies desde 08.11.2026)" : "num site anterior a 08.11.2026: `npm install --save-dev sharp@0.35.5`, com a razão no decisoes.md",
  ],
  // O ferramental do Claude Code no projeto (claude/ferramental.md, seção 2): comandos `claude`, que o usuário roda.
  ["Playwright MCP no projeto (.mcp.json)", mcp.includes("@playwright/mcp@"), "usuario", "`claude mcp add --scope project playwright -- npx -y @playwright/mcp@0.0.83 --headless --isolated --output-dir .playwright-mcp`"],
  ["Plugins do projeto (.claude/settings.json)", pluginsFaltando.length === 0, "usuario", pluginsFaltando.map((p) => `\`claude plugin install ${p}@claude-plugins-official --scope project\``).join("; ")],
  ["MCP do Figma no projeto (.mcp.json): opcional desde 08.11.2026, espelho das telas aprovadas", mcp.includes("mcp.figma.com/mcp"), "opcional", "se o condutor quiser o espelho: `claude mcp add --scope project --transport http figma https://mcp.figma.com/mcp`; depois, na sessão seguinte, `/mcp` → figma → Authenticate"],
  ["Docker (só para testar o formulário e a Agenda contra um banco, e para o Penpot local)", naPath("docker"), "opcional", "https://www.docker.com/products/docker-desktop/ (producao/modulos/README.md, seção 8)"],
  ["Penpot local em 127.0.0.1:9001 (a prancha livre da N3 e o comentário do condutor; a testar desde 10.11.2026)", penpot, "opcional", "pelo protocolo de teste de producao/claude/ferramental.md, seção 4 (o docker compose da documentação oficial, na versão fixa); até o veredito, a prancha se faz em SVG livre e o comentário, no PDF anotado"],
];

const ROTULO = { bloqueia: "BLOQUEIA", instalavel: "falta, instalável", usuario: "falta, o usuário instala", recomendado: "recomendado", opcional: "opcional" };
const MARCA = { bloqueia: "✗", instalavel: "+", usuario: "·", recomendado: "·", opcional: "·" };
console.log("O ambiente da produção (producao/claude/ferramental.md):\n");
for (const [oque, pronto, tipo, fazer] of itens) {
  console.log(`${pronto ? "✓" : MARCA[tipo]} ${oque}${pronto ? "" : `\n    ${ROTULO[tipo]}: ${fazer}`}`);
}
const contar = (t) => itens.filter(([, pronto, tipo]) => tipo === t && !pronto).length;
const bloqueios = contar("bloqueia");
const instalaveis = contar("instalavel");
console.log(
  `\n${bloqueios ? `${bloqueios} item(ns) bloqueiam a produção.` : "Nada bloqueia a produção."} ` +
    (instalaveis ? `${instalaveis} item(ns) faltam e são instaláveis: o Claude Code os instala quando a etapa os pede, com o comando mostrado antes e registrado no "Estado" (producao/claude/ferramental.md, seção 1.1). ` : "") +
    "O que pede conta, compra ou senha, o usuário instala: no Claude Code, com `!` na frente do comando, a saída fica na conversa. " +
    "Os comandos `claude` (plugins e MCP) também se rodam assim e valem a partir da próxima sessão.",
);
process.exitCode = bloqueios ? 1 : 0;
