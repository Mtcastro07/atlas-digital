// ferramentas/conferir-fotos.mjs — confere os originais recebidos, no dia em que chegam, antes de qualquer leiaute
// (producao/esteira/08-imagem-e-fotografia.md, seções 3, 6.1 e 6.2). Nasceu em 08.11.2026: as 24 fotos do site da
// Andreia Meireles chegaram com 1280 ou 1600 px, sem câmera e com a mesma data, e ninguém pediu os originais.
//
// Uso (na raiz do site):
//   node ferramentas/conferir-fotos.mjs material/fotos/<sessão>/originais [--moldura=1440] [--minimo=4000] [--tabela]
//   node ferramentas/conferir-fotos.mjs <foto> [<foto> …]
// --moldura: a maior largura, em px CSS, em que alguma foto vai aparecer (padrão 1440, a borda a borda na mesa).
// --minimo: o lado maior mínimo do original (padrão 4000 px). Aprova o que tem o lado ≥ máx(mínimo, 2 × moldura).
// --sem-camera-ok: a entrega conhecida sem EXIF (a exportação do fotógrafo que tira os dados): a câmera ausente avisa.
// --tabela: imprime, no fim, a tabela em Markdown para o LEIAME.md da sessão (o lado e a maior moldura de cada foto).
//
// Lê cada arquivo pelo exiftool, quando instalado (brew install exiftool), e senão pelo sips do macOS; o sharp, se
// estiver no projeto, completa a orientação. Nada sai da máquina: nenhum arquivo é enviado nem alterado.
// Sai com 1 se alguma foto reprova, 2 no erro de uso. Os originais ficam só para leitura depois: chmod a-w.
import { execFileSync } from "node:child_process";
import { openSync, readSync, closeSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const argumentos = process.argv.slice(2);
const opcao = (nome) => argumentos.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
const bandeira = (nome) => argumentos.includes(`--${nome}`);
const alvos = argumentos.filter((a) => !a.startsWith("--"));
if (alvos.length === 0) {
  console.error("Uso: node ferramentas/conferir-fotos.mjs <pasta ou fotos> [--moldura=1440] [--minimo=4000] [--sem-camera-ok] [--tabela]");
  process.exit(2);
}
const moldura = Number(opcao("moldura") ?? 1440);
const minimo = Number(opcao("minimo") ?? 4000);
if (!(moldura > 0) || !(minimo > 0)) {
  console.error("--moldura e --minimo são números positivos, em px.");
  process.exit(2);
}
const ladoExigido = Math.max(minimo, 2 * moldura);
const EXTENSOES = /\.(jpe?g|heic|heif|png|tiff?|dng|webp|avif|gif)$/i;

const arquivos = alvos.flatMap((alvo) => {
  const st = statSync(alvo, { throwIfNoEntry: false });
  if (!st) {
    console.error(`Não existe: ${alvo}`);
    process.exit(2);
  }
  if (st.isDirectory()) return readdirSync(alvo).filter((n) => EXTENSOES.test(n) && !n.startsWith(".")).sort().map((n) => path.join(alvo, n));
  return [alvo];
});
if (arquivos.length === 0) {
  console.error("Nenhuma imagem na pasta (JPEG, HEIC, PNG, TIFF, DNG, WebP, AVIF).");
  process.exit(2);
}

const temPrograma = (nome) => {
  try {
    execFileSync("which", [nome], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
};
const EXIFTOOL = temPrograma("exiftool");
const SIPS = temPrograma("sips");
let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch {
  // o sharp é opcional aqui: só completa a orientação
}
if (!EXIFTOOL && !SIPS && !sharp) {
  console.error("Falta um leitor: instale o exiftool (brew install exiftool) ou rode no macOS (sips).");
  process.exit(2);
}

// A integridade: o JPEG termina em FFD9; o PNG, no bloco IEND. Arquivo cortado no download não termina assim.
function inteiro(arquivo) {
  const ext = path.extname(arquivo).toLowerCase();
  const tamanho = statSync(arquivo).size;
  if (tamanho < 16) return false;
  const fd = openSync(arquivo, "r");
  const fim = Buffer.alloc(Math.min(32, tamanho));
  readSync(fd, fim, 0, fim.length, tamanho - fim.length);
  closeSync(fd);
  if (ext === ".jpg" || ext === ".jpeg") return fim.includes(Buffer.from([0xff, 0xd9]));
  if (ext === ".png") return fim.includes(Buffer.from("IEND"));
  return true;
}

function lerExiftool(arquivo) {
  const saida = execFileSync(
    "exiftool",
    ["-json", "-n", "-ImageWidth", "-ImageHeight", "-Orientation", "-Make", "-Model", "-Software", "-DateTimeOriginal", "-CreateDate", "-ProfileDescription", "-FileType", "-GPSLatitude", arquivo],
    { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
  );
  const m = JSON.parse(saida)[0] ?? {};
  return {
    largura: Number(m.ImageWidth) || 0,
    altura: Number(m.ImageHeight) || 0,
    orientacao: Number(m.Orientation) || 1,
    marca: m.Make ? String(m.Make).trim() : "",
    modelo: m.Model ? String(m.Model).trim() : "",
    data: String(m.DateTimeOriginal ?? m.CreateDate ?? "").trim(),
    perfil: m.ProfileDescription ? String(m.ProfileDescription) : "",
    formato: String(m.FileType ?? "").toLowerCase(),
    gps: m.GPSLatitude !== undefined,
  };
}

function lerSips(arquivo) {
  let saida = "";
  try {
    saida = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", "-g", "format", "-g", "profile", "-g", "make", "-g", "model", "-g", "creation", arquivo], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
  } catch {
    return null;
  }
  const valor = (chave) => {
    const v = new RegExp(`^\\s*${chave}: (.+)$`, "m").exec(saida)?.[1]?.trim() ?? "";
    return v === "<nil>" || v === "(null)" ? "" : v;
  };
  return {
    largura: Number(valor("pixelWidth")) || 0,
    altura: Number(valor("pixelHeight")) || 0,
    orientacao: 1,
    marca: valor("make"),
    modelo: valor("model"),
    data: valor("creation"),
    perfil: valor("profile"),
    formato: valor("format").toLowerCase(),
    gps: null, // o sips não lê a localização: com o exiftool, ela aparece
  };
}

const linhas = [];
for (const arquivo of arquivos) {
  const nome = path.basename(arquivo);
  const bytes = statSync(arquivo).size;
  let m = null;
  try {
    m = EXIFTOOL ? lerExiftool(arquivo) : SIPS ? lerSips(arquivo) : null;
  } catch {
    m = null;
  }
  if (sharp) {
    try {
      const s = await sharp(arquivo, { failOn: "none" }).metadata();
      m ??= { largura: s.width, altura: s.height, orientacao: 1, marca: "", modelo: "", data: "", perfil: s.icc ? "embutido" : "", formato: s.format, gps: null, semExif: true };
      if (!m.largura) m.largura = s.width ?? 0;
      if (!m.altura) m.altura = s.height ?? 0;
      if (s.orientation) m.orientacao = s.orientation;
    } catch {
      // o sharp não abriu: a integridade decide abaixo
    }
  }
  const problemas = [];
  const avisos = [];
  if (!m || !m.largura || !m.altura || !inteiro(arquivo)) {
    linhas.push({ nome, reprova: true, problemas: ["o arquivo não abre inteiro (cortado no download?): baixe de novo"], avisos, m: m ?? {}, bytes });
    continue;
  }
  // A orientação 5 a 8 gira a foto: a largura de uso é a altura gravada.
  const [w, h] = m.orientacao >= 5 && m.orientacao <= 8 ? [m.altura, m.largura] : [m.largura, m.altura];
  const lado = Math.max(w, h);
  const mp = (w * h) / 1e6;
  const bpp = (bytes * 8) / (w * h);
  const ehJpeg = /jpe?g/.test(m.formato) || /\.jpe?g$/i.test(nome);
  const camera = [m.marca, m.modelo].filter(Boolean).join(" ");

  if (lado < ladoExigido) problemas.push(`lado maior ${lado} px, menos que ${ladoExigido} (máx. de ${minimo} e 2 × a moldura de ${moldura} px CSS): peça o original pelo canal certo, hoje`);
  if (!camera && !m.semExif) (bandeira("sem-camera-ok") ? avisos : problemas).push("sem a marca e o modelo da câmera: provável cópia de aplicativo (ou exportação sem dados: pergunte)");
  if (m.semExif) avisos.push("os metadados de câmera e de data não foram lidos (sem exiftool nem sips): confira à mão");
  if (ehJpeg && bpp < 1.5 && mp < 4) problemas.push(`${bpp.toFixed(2)} bits por pixel em ${mp.toFixed(1)} MP: cópia recomprimida`);
  if (mp < 12 && lado >= ladoExigido) avisos.push(`${mp.toFixed(1)} MP: abaixo dos 12 MP de um celular atual`);
  if (!m.perfil) avisos.push("sem perfil de cor: tratar como sRGB e conferir a cor");
  if (/webp|gif/.test(m.formato) || /\.(webp|gif)$/i.test(nome)) avisos.push(`formato ${m.formato || path.extname(nome)}: costuma vir de rede social ou de página, e não da câmera`);
  if (ehJpeg && lado === 1080) avisos.push("JPEG de 1080 px: a assinatura de rede social");
  if (m.gps) avisos.push("traz a localização: é dado pessoal (fica fora do git e sai do site no preparo)");
  linhas.push({ nome, w, h, lado, mp, bpp, bytes, camera, data: m.data, perfil: m.perfil, problemas, avisos, m });
}

// A data igual em três ou mais fotos é a hora em que um aplicativo gerou as cópias, e não a da sessão.
const porData = new Map();
for (const l of linhas) if (l.data) porData.set(l.data, (porData.get(l.data) ?? 0) + 1);
for (const l of linhas) {
  if (l.data && (porData.get(l.data) ?? 0) >= 3) l.problemas?.push(`a mesma data (${l.data}) em ${porData.get(l.data)} fotos: cópias geradas por aplicativo, e não a sessão`);
  l.reprova = (l.problemas?.length ?? 0) > 0;
}

const leitor = EXIFTOOL ? "exiftool" : SIPS ? "sips" : "sharp";
console.log(`Conferência do recebimento (${leitor}${sharp ? " + sharp" : ""}): ${arquivos.length} arquivo(s); o lado mínimo é ${ladoExigido} px (moldura de ${moldura} px CSS).\n`);
if (!EXIFTOOL && !sharp) console.log("Sem o exiftool e sem o sharp, a orientação gravada não se lê: o lado maior vale; a largura de uso pode estar trocada nas fotos em pé.\n");
for (const l of linhas) {
  const sinal = l.reprova ? "✗" : l.avisos.length ? "!" : "✓";
  if (!l.w) {
    console.log(`${sinal} ${l.nome}\n    ${l.problemas.join("\n    ")}`);
    continue;
  }
  const kb = (l.bytes / 1024).toFixed(0);
  console.log(
    `${sinal} ${l.nome}  ${l.w} × ${l.h} (${l.mp.toFixed(1)} MP, ${kb} KB, ${l.bpp.toFixed(2)} bits/px)  ${l.camera || "sem câmera"}  ${l.data || "sem data"}  ${l.perfil || "sem perfil"}\n` +
      `    moldura: até ${Math.floor(l.w / 2)} px CSS de largura (falha acima de ${Math.floor(l.w * 0.625)})` +
      (l.problemas.length ? `\n    ✗ ${l.problemas.join("\n    ✗ ")}` : "") +
      (l.avisos.length ? `\n    ! ${l.avisos.join("\n    ! ")}` : ""),
  );
}
const reprovadas = linhas.filter((l) => l.reprova).length;
console.log(`\n${reprovadas ? `REPROVA: ${reprovadas} de ${linhas.length}. Peça os originais no mesmo dia (producao/esteira/08-imagem-e-fotografia.md, seção 6.1) e avise o condutor; até lá, componha no orçamento de moldura, nunca com a foto esticada.` : `APROVA: ${linhas.length} de ${linhas.length}. Agora: chmod a-w nos originais e o LEIAME.md da sessão.`}`);

if (bandeira("tabela")) {
  console.log("\n| Arquivo | Largura × altura | Lado maior | Maior moldura (px CSS) | Câmera | Data | Conferência |");
  console.log("|---|---|---|---|---|---|---|");
  for (const l of linhas) {
    const conferencia = l.reprova ? "reprova" : l.avisos.length ? "aprova, com aviso" : "aprova";
    console.log(`| \`${l.nome}\` | ${l.w ? `${l.w} × ${l.h}` : "—"} | ${l.lado ? `${l.lado} px` : "—"} | ${l.w ? Math.floor(l.w / 2) : "—"} | ${l.camera || "—"} | ${l.data || "—"} | ${conferencia} |`);
  }
}
process.exit(reprovadas ? 1 : 0);
