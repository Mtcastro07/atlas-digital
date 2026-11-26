// ferramentas/recortar-contorno.mjs — o recorte de contorno de uma foto do cliente: a pessoa ou o objeto separados do
// fundo por uma máscara alfa, sem mudar um pixel deles (producao/esteira/08-imagem-e-fotografia.md, seção 5.1, "Pode";
// producao/esteira/22-repertorio.md, seção 1.4). Escrita para o kit do Atlas Digital em 10.11.2026.
//
// O que faz, nesta ordem, sobre o original recebido (nunca sobre um WebP ou AVIF já gerado):
// 1. aplica a orientação gravada e passa a sRGB de 8 bits (o mesmo do preparar-fotos); o HEIC, pelo sips, sem perda;
// 2. calcula a máscara NA MÁQUINA, sem rede: pelo Vision do macOS 14 ou mais (o padrão, `mascara-vision.swift`), ou
//    pelo BiRefNet local, com o rembg (`--motor=birefnet`), só se o programa e o modelo já estiverem na máquina: esta
//    ferramenta não instala nada nem baixa modelo; ela diz o que falta e o comando. O RMBG da BRIA fica fora (os pesos
//    pedem licença paga para uso comercial), e nenhum serviço na nuvem entra (o original é dado pessoal, seção 6.1);
// 3. grava a máscara em <mascaras>/<nome>-mascara.png (fora do git). A correção à mão se faz NESSA máscara, nunca na
//    foto, e volta pela opção --mascara=<png corrigida>;
// 4. compõe: o RGB do original, reduzido pelo Lanczos 3 e com a nitidez leve do preparar-fotos, mais o canal alfa da
//    máscara, reduzida à parte pelo mesmo Lanczos (o RGB e o alfa nunca se misturam: nenhuma descontaminação de cor nem
//    refinamento que repinte a borda); grava, nas larguras do preparar-fotos (a moldura × 1 e × 2; o celular × 2 e × 3,
//    até onde o original alcança, sem ampliar), o PNG sem perda em <mascaras>/ e o AVIF (4:4:4) e o WebP com alfa em
//    <saida>/;
// 5. com --conferir, a prova: em cada largura, o RGB de TODO pixel com alfa acima de zero, no PNG gravado, é igual ao do
//    original reduzido pelo mesmo caminho (diferença máxima 0); e grava <mascaras>/<nome>-conferencia.png, o recorte 1:1
//    do rosto (ou, sem rosto, do centro do contorno) na maior largura: o original, o recorte sobre o cinza médio e a
//    máscara, lado a lado, para conferir a borda (o cabelo, a orelha, os dedos). Sai com 1 se a prova falha.
//
// O AVIF e o WebP têm a compressão de toda foto do site (seção 8): a prova pixel a pixel vale para o PNG sem perda.
// O recorte de pessoa só entra no site com a autorização de imagem que o cite por escrito (seção 5.1).
//
// Uso (na raiz do site, com o sandbox desligado só se o Vision pedir):
//   node ferramentas/recortar-contorno.mjs <original> <nome> --moldura=<px CSS> [--celular=390] [--proporcao=original]
//     [--topo=0.5] [--motor=vision|birefnet] [--mascara=<png>] [--mascaras=<pasta>] [--saida=public/fotos] [--conferir]
// Exemplo:
//   node ferramentas/recortar-contorno.mjs material/fotos/sessao/originais/19.heic retrato --moldura=720 --conferir
// Pede o `sharp` (a base o traz; producao/esteira/13-tecnologia-e-estrutura.md, seção 10.0) e, no motor padrão, o
// `swiftc` das ferramentas de linha de comando da Apple (`xcode-select --install`; producao/claude/ferramental.md,
// seção 1.1). O binário da máscara se compila uma vez, em os.tmpdir().
import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { mkdir, mkdtemp, rm, stat } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const argumentos = process.argv.slice(2);
const opcao = (nome) => argumentos.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
const bandeira = (nome) => argumentos.includes(`--${nome}`);
const [origem, nome] = argumentos.filter((a) => !a.startsWith("--"));
const USO =
  "Uso: node ferramentas/recortar-contorno.mjs <original> <nome> --moldura=<px CSS> [--celular=390] [--proporcao=original] [--topo=0.5] [--motor=vision|birefnet] [--mascara=<png>] [--mascaras=<pasta>] [--saida=public/fotos] [--conferir]";
if (!origem || !nome || !opcao("moldura")) {
  console.error(USO);
  process.exit(2);
}
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(nome)) throw new Error("O nome vai em minúsculas, sem acento, com hífens.");
if (!existsSync(origem)) {
  console.error(`recortar-contorno: o original não existe (${origem}).`);
  process.exit(2);
}
const moldura = Number(opcao("moldura"));
const celular = Number(opcao("celular") ?? 390);
if (!(moldura > 0) || !(celular > 0)) throw new Error("--moldura e --celular são larguras em px CSS, positivas.");
const textoProporcao = opcao("proporcao") ?? "original";
const [pw, ph] = textoProporcao.split(":").map(Number);
const razao = textoProporcao === "original" ? null : pw / ph;
if (razao !== null && !(razao > 0)) throw new Error(`Proporção inválida: "${textoProporcao}".`);
const topo = Math.min(1, Math.max(0, Number((opcao("topo") ?? "0.5").replace(",", "."))));
const motor = opcao("motor") ?? "vision";
const MODELOS_VEDADOS = /bria|rmbg/i;
if (MODELOS_VEDADOS.test(motor) || MODELOS_VEDADOS.test(opcao("modelo") ?? "")) {
  console.error("recortar-contorno: o RMBG da BRIA fica fora (os pesos pedem licença paga para uso comercial). Use --motor=vision ou --motor=birefnet.");
  process.exit(2);
}
if (!["vision", "birefnet"].includes(motor)) {
  console.error(`recortar-contorno: motor desconhecido "${motor}" (vision ou birefnet).`);
  process.exit(2);
}
const pastaDasMascaras =
  opcao("mascaras") ?? (path.basename(path.dirname(origem)) === "originais" ? path.join(path.dirname(path.dirname(origem)), "mascaras") : path.join(path.dirname(origem), "mascaras"));
const pastaDeSaida = opcao("saida") ?? path.join("public", "fotos");
const CONFERIR = bandeira("conferir");
const AQUI = path.dirname(fileURLToPath(import.meta.url));

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error("Falta o sharp: npm install --save-dev sharp@0.35.5 (da lista aprovada, producao/esteira/13-tecnologia-e-estrutura.md, seção 10.0).");
  process.exit(2);
}
const temPrograma = (p) => spawnSync("which", [p], { stdio: "ignore" }).status === 0;

/** O que falta para o motor, com o comando; nada se instala nem se baixa daqui. */
function faltaParaOMotor() {
  if (motor === "vision") {
    if (process.platform !== "darwin") return "o motor vision é do macOS. Noutro sistema, --motor=birefnet (com o rembg e o modelo já na máquina).";
    const versao = Number(execFileSync("sw_vers", ["-productVersion"], { encoding: "utf8" }).split(".")[0]);
    if (versao < 14) return `o Vision do recorte pede o macOS 14 ou mais (esta máquina: ${versao}).`;
    if (!temPrograma("swiftc")) return "falta o swiftc, das ferramentas de linha de comando da Apple. O comando, para quem instala: xcode-select --install";
    return null;
  }
  if (!temPrograma("rembg"))
    return 'falta o rembg (MIT; programa de Python, fora do package.json). O comando, para quem instala (producao/claude/ferramental.md, seção 1.1): pipx install "rembg[cpu,cli]"';
  const pastas = [process.env.REMBG_HOME && path.join(process.env.REMBG_HOME, "models"), process.env.REMBG_HOME, process.env.U2NET_HOME, path.join(os.homedir(), ".rembg", "models"), path.join(os.homedir(), ".u2net")].filter(Boolean);
  const temModelo = pastas.some((p) => existsSync(p) && readdirSync(p).some((f) => /birefnet.*portrait|portrait.*birefnet/i.test(f)));
  if (!temModelo)
    return (
      "o modelo birefnet-portrait não está na máquina, e esta ferramenta não o baixa. Antes, releia a licença dos pesos (MIT, na página do modelo) e, com a rede liberada, baixe-o você: " +
      "rembg d birefnet-portrait (confira a sintaxe em `rembg d --help`). Ele fica em ~/.rembg/models/."
    );
  return null;
}

/** O binário do Vision, compilado uma vez por versão do .swift, em os.tmpdir(). */
function binarioDoVision() {
  const fonte = path.join(AQUI, "mascara-vision.swift");
  const resumo = createHash("sha256").update(readFileSync(fonte)).digest("hex").slice(0, 12);
  const binario = path.join(os.tmpdir(), `atlas-mascara-vision-${resumo}`);
  if (!existsSync(binario)) {
    console.log("Compilando o mascara-vision.swift (uma vez, ~15 s)...");
    execFileSync("swiftc", ["-O", fonte, "-o", binario], { stdio: ["ignore", "ignore", "inherit"] });
  }
  return binario;
}

const falta = faltaParaOMotor();
if (falta) {
  console.error(`recortar-contorno: ${falta}`);
  process.exit(2);
}

const temporaria = await mkdtemp(path.join(os.tmpdir(), "recortar-contorno-"));
let falhou = false;
try {
  // 1. O original, girado, em sRGB de 8 bits, sem alfa (o mesmo ponto de partida do preparar-fotos).
  let fonte = origem;
  if (/\.(heic|heif)$/i.test(origem)) {
    fonte = path.join(temporaria, "original.tiff");
    execFileSync("sips", ["-s", "format", "tiff", origem, "--out", fonte], { stdio: "ignore" });
  }
  const girada = await sharp(fonte, { failOn: "error" }).rotate().toColourspace("srgb").removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = girada.info.width;
  const H = girada.info.height;
  if (girada.info.channels !== 3) throw new Error(`o original saiu com ${girada.info.channels} canais, e não 3`);
  const rgbCheio = () => sharp(girada.data, { raw: { width: W, height: H, channels: 3 } });
  const pngDaFoto = path.join(temporaria, "foto.png");
  await rgbCheio().png().toFile(pngDaFoto);

  // 2. A máscara, na máquina: a corrigida à mão, ou a do motor.
  await mkdir(pastaDasMascaras, { recursive: true });
  const arquivoDaMascara = path.join(pastaDasMascaras, `${nome}-mascara.png`);
  let rostos = [];
  if (opcao("mascara")) {
    console.log(`A máscara corrigida à mão: ${opcao("mascara")} (a foto não se toca).`);
    const { channels, hasAlpha } = await sharp(opcao("mascara")).metadata();
    if (channels - (hasAlpha ? 1 : 0) > 1) console.warn("aviso: a máscara tem cor; ela se lê em cinza. A máscara certa é um PNG de cinza (0 = fundo, 255 = a figura).");
  } else if (motor === "vision") {
    const saida = spawnSync(binarioDoVision(), [pngDaFoto, arquivoDaMascara], { encoding: "utf8" });
    if (saida.status !== 0) throw new Error(`o Vision não fez a máscara: ${saida.stderr.trim()}`);
    const resumo = JSON.parse(saida.stdout.trim().split("\n").at(-1));
    rostos = resumo.rostos;
    console.log(`Máscara pelo Vision (macOS ${execFileSync("sw_vers", ["-productVersion"], { encoding: "utf8" }).trim()}): ${resumo.instancias} instância(s), ${rostos.length} rosto(s).`);
  } else {
    // -om: só a máscara; o rembg nunca grava a foto recortada aqui.
    const saida = spawnSync("rembg", ["i", "-m", "birefnet-portrait", "-om", pngDaFoto, arquivoDaMascara], { encoding: "utf8" });
    if (saida.status !== 0) throw new Error(`o rembg não fez a máscara: ${saida.stderr.trim()}`);
    console.log("Máscara pelo BiRefNet (birefnet-portrait, pelo rembg, local).");
  }
  const mascaraLida = await sharp(opcao("mascara") ?? arquivoDaMascara)
    .toColourspace("b-w")
    .extractChannel(0)
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (mascaraLida.info.width !== W || mascaraLida.info.height !== H) {
    throw new Error(`a máscara tem ${mascaraLida.info.width} × ${mascaraLida.info.height}, e a foto girada, ${W} × ${H}`);
  }
  const alfaCheio = () => sharp(mascaraLida.data, { raw: { width: W, height: H, channels: 1 } });

  // A proporção, o recorte e as larguras: os mesmos do preparar-fotos.
  let w = W;
  let h = H;
  if (razao) {
    if (W / H > razao) w = Math.round(H * razao);
    else h = Math.round(W / razao);
  }
  const recorte = { left: Math.round((W - w) / 2), top: Math.round((H - h) * topo), width: w, height: h };
  const pedidas = [moldura, moldura * 2, celular * 2, celular * 3].map(Math.round);
  const larguras = [...new Set(pedidas.map((l) => Math.min(l, w)))].sort((a, b) => a - b);
  const faltam = pedidas.filter((l) => l > w);

  // 4. O RGB e o alfa reduzidos cada um à parte, e juntados só no fim.
  const reduzirRGB = (largura) =>
    rgbCheio().extract(recorte).resize({ width: largura, kernel: "lanczos3", withoutEnlargement: true }).sharpen({ sigma: 0.5 }).raw().toBuffer({ resolveWithObject: true });
  // O b-w mantém um canal só: sem ele, o sharp devolve o cinza em três canais, e o alfa sai listrado (teste de 10.11.2026).
  const reduzirAlfa = (largura) =>
    alfaCheio().toColourspace("b-w").extract(recorte).resize({ width: largura, kernel: "lanczos3", withoutEnlargement: true }).raw().toBuffer({ resolveWithObject: true });
  const compor = (rgb, alfa) =>
    sharp(rgb.data, { raw: { width: rgb.info.width, height: rgb.info.height, channels: 3 } }).joinChannel(alfa.data, {
      raw: { width: alfa.info.width, height: alfa.info.height, channels: 1 },
    });

  await mkdir(pastaDeSaida, { recursive: true });
  const kb = async (f) => ((await stat(f)).size / 1024).toFixed(0);
  const provas = [];
  for (const largura of larguras) {
    const rgb = await reduzirRGB(largura);
    const alfa = await reduzirAlfa(largura);
    if (rgb.info.width !== alfa.info.width || rgb.info.height !== alfa.info.height) throw new Error("o RGB e o alfa saíram de tamanhos diferentes");
    if (rgb.info.channels !== 3 || alfa.info.channels !== 1) throw new Error(`os canais saíram errados (RGB ${rgb.info.channels}, alfa ${alfa.info.channels})`);
    const png = path.join(pastaDasMascaras, `${nome}-${largura}.png`);
    const avif = path.join(pastaDeSaida, `${nome}-${largura}.avif`);
    const webp = path.join(pastaDeSaida, `${nome}-${largura}.webp`);
    await compor(rgb, alfa).png({ compressionLevel: 9 }).toFile(png);
    await compor(rgb, alfa).avif({ quality: 62, effort: 6, chromaSubsampling: "4:4:4" }).toFile(avif);
    await compor(rgb, alfa).webp({ quality: 88, alphaQuality: 100, effort: 6 }).toFile(webp);
    console.log(`${avif}  ${rgb.info.width} × ${rgb.info.height}  ${await kb(avif)} KB   ${webp}  ${await kb(webp)} KB   (sem perda: ${png})`);
    provas.push({ largura, png, rgb, alfa });
  }

  // 5. A prova: o RGB de todo pixel com alfa acima de zero é o do original reduzido (diferença máxima 0).
  if (CONFERIR) {
    for (const { largura, png, rgb } of provas) {
      const lido = await sharp(png).raw().toBuffer({ resolveWithObject: true });
      if (lido.info.channels !== 4) throw new Error(`${png} saiu sem o canal alfa`);
      let maior = 0;
      let comAlfa = 0;
      let opacos = 0;
      for (let i = 0, j = 0; i < lido.data.length; i += 4, j += 3) {
        const a = lido.data[i + 3];
        if (a === 0) continue;
        comAlfa++;
        if (a === 255) opacos++;
        for (let c = 0; c < 3; c++) maior = Math.max(maior, Math.abs(lido.data[i + c] - rgb.data[j + c]));
      }
      const total = lido.info.width * lido.info.height;
      const ok = maior === 0;
      if (!ok) falhou = true;
      console.log(
        `  ${ok ? "OK    " : "FALHA "} ${largura} px: diferença máxima de RGB ${maior} em ${comAlfa} pixels com alfa (${((100 * comAlfa) / total).toFixed(1)}% da imagem; ${((100 * opacos) / total).toFixed(1)}% opacos)`,
      );
      if (opacos === 0) console.log("  aviso: nenhum pixel opaco; a máscara não pegou a pessoa nem o objeto");
    }

    // O recorte 1:1 na maior largura: o rosto (ou o centro do contorno), o original, o recorte sobre o cinza e a máscara.
    const { largura, rgb, alfa } = provas.at(-1);
    const escala = rgb.info.width / w;
    const lw = rgb.info.width;
    const lh = rgb.info.height;
    let caixa;
    const rosto = rostos.sort((a, b) => b.largura * b.altura - a.largura * a.altura)[0];
    if (rosto) {
      const folga = 0.6;
      caixa = {
        left: (rosto.x - recorte.left - rosto.largura * folga) * escala,
        top: (rosto.y - recorte.top - rosto.altura * folga) * escala,
        width: rosto.largura * (1 + 2 * folga) * escala,
        height: rosto.altura * (1 + 2 * folga) * escala,
      };
    } else {
      let x0 = lw;
      let y0 = lh;
      let x1 = 0;
      let y1 = 0;
      for (let y = 0; y < lh; y++)
        for (let x = 0; x < lw; x++)
          if (alfa.data[y * lw + x] > 127) {
            x0 = Math.min(x0, x);
            y0 = Math.min(y0, y);
            x1 = Math.max(x1, x);
            y1 = Math.max(y1, y);
          }
      const lado = 480;
      caixa = { left: (x0 + x1) / 2 - lado / 2, top: y0, width: lado, height: lado };
    }
    const lado = Math.round(Math.min(640, Math.max(200, caixa.width, caixa.height)));
    const left = Math.max(0, Math.min(lw - Math.min(lado, lw), Math.round(caixa.left + caixa.width / 2 - lado / 2)));
    const top = Math.max(0, Math.min(lh - Math.min(lado, lh), Math.round(caixa.top + caixa.height / 2 - lado / 2)));
    const r = { left, top, width: Math.min(lado, lw), height: Math.min(lado, lh) };
    const original = await sharp(rgb.data, { raw: { width: lw, height: lh, channels: 3 } }).extract(r).png().toBuffer();
    // O joinChannel entra no fim da linha do sharp: o achatamento se faz sobre o PNG já composto (teste de 10.11.2026).
    const sobreCinza = await sharp(await compor(rgb, alfa).png().toBuffer())
      .extract(r)
      .flatten({ background: { r: 128, g: 128, b: 128 } })
      .png()
      .toBuffer();
    const daMascara = await sharp(alfa.data, { raw: { width: lw, height: lh, channels: 1 } }).toColourspace("b-w").extract(r).png().toBuffer();
    const vao = 16;
    const conferencia = path.join(pastaDasMascaras, `${nome}-conferencia.png`);
    await sharp({ create: { width: r.width * 3 + vao * 2, height: r.height, channels: 3, background: { r: 255, g: 255, b: 255 } } })
      .composite([
        { input: original, left: 0, top: 0 },
        { input: sobreCinza, left: r.width + vao, top: 0 },
        { input: daMascara, left: 2 * (r.width + vao), top: 0 },
      ])
      .png()
      .toFile(conferencia);
    console.log(
      `\nO recorte 1:1 a ${largura} px (${rosto ? "o rosto" : "o centro do contorno"}), o original, o recorte sobre o cinza e a máscara: ${conferencia}. ` +
        "Confira a borda (o cabelo, a orelha, os dedos): a máscara que come o cabelo ou deixa o halo do fundo volta, e se corrige na máscara (--mascara=).",
    );
  }

  console.log(`\nOriginal ${W} × ${H} (a orientação aplicada); recorte ${w} × ${h} (${textoProporcao}); sRGB; metadados tirados. A máscara: ${opcao("mascara") ?? arquivoDaMascara}.`);
  if (faltam.length) {
    console.warn(`ATENÇÃO: o original só alcança ${w} px de largura: faltam as larguras ${faltam.join(", ")} px. Nunca estique a foto (seção 8).`);
  }
  console.log("Registre no decisoes.md: a foto, a ferramenta, o motor e a versão, e o resultado da conferência (seção 5.1). O recorte de pessoa só com a autorização de imagem que o cite.");
} catch (erro) {
  console.error(`recortar-contorno: ${erro.message}`);
  falhou = true;
} finally {
  await rm(temporaria, { recursive: true, force: true });
}
process.exit(falhou ? 1 : 0);
