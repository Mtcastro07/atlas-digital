// ferramentas/preparar-fotos.mjs — prepara uma foto para o site numa geração só, a partir do original
// (producao/esteira/08-imagem-e-fotografia.md, seção 8; reescrita em 08.11.2026, na reforma da esteira: o preparo
// pelo canvas, em WebP 82 e em larguras de px CSS, amolecia as fotos na tela Retina).
//
// O que faz, nesta ordem, sobre o arquivo recebido (nunca sobre um WebP ou AVIF já gerado):
// aplica a orientação gravada; recorta na proporção pedida; reduz com o Lanczos 3, sem nunca ampliar; aplica uma
// nitidez leve, uma vez; converte para sRGB (ou mantém o Display P3, com --p3) e tira todos os metadados
// (localização, aparelho, data); grava AVIF (croma 4:4:4) e WebP nas larguras dos pixels de tela:
// a moldura × 1 e × 2 na mesa, e a do celular × 2 e × 3, até onde o original alcança.
// A qualidade: a menor que dá SSIMULACRA 2 ≥ --qualidade-minima (85 nas fotos do cliente e da primeira tela; 80 nas
// texturas), quando o binário `ssimulacra2` está instalado; senão, AVIF 62 e WebP 88, com a conferência visual.
//
// Pede o `sharp` (Apache-2.0), da lista aprovada como dependência de desenvolvimento
// (producao/esteira/13-tecnologia-e-estrutura.md, seção 10.0): a base o traz desde 08.11.2026 (npm run fotos -- ...);
// num site anterior, npm install --save-dev sharp@0.35.5. O `ssimulacra2` vem do `brew install jpeg-xl`
// (producao/claude/ferramental.md, seção 1.1).
//
// Uso (na raiz do site):
//   node ferramentas/preparar-fotos.mjs <original> <nome> --moldura=<px CSS na mesa> [--celular=390] [--proporcao=3:2]
//     [--topo=0.5] [--p3] [--qualidade-minima=85] [--saida=public/fotos]
// Exemplos:
//   node ferramentas/preparar-fotos.mjs material/fotos/sessao/originais/IMG_0412.HEIC capa --moldura=1440 --proporcao=16:9
//   node ferramentas/preparar-fotos.mjs material/fotos/sessao/originais/IMG_0420.jpg retrato --moldura=560 --celular=358 --proporcao=4:5 --topo=0.3
// <nome>: minúsculas, sem acento, com hífens (o mesmo que conteudo/ usa).
// --moldura: a maior largura, em px CSS, em que a foto aparece na mesa (a largura desenhada: com object-fit: cover,
//   a da foto, e não a da caixa, quando as proporções diferem).
// --celular: a largura em px CSS no celular (padrão 390, a foto de borda a borda).
// --proporcao: largura:altura do recorte, ou "original" (padrão 3:2). --topo: de 0 a 1, onde o recorte começa na altura.
// O HEIC se converte antes pelo sips do macOS, sem perda, para TIFF (nunca recomprimido em JPEG).
// A foto do cliente nunca se amplia por IA (seção 8.1): esta ferramenta não amplia nada.
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, rm, stat } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const argumentos = process.argv.slice(2);
const opcao = (nome) => argumentos.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
const bandeira = (nome) => argumentos.includes(`--${nome}`);
const [origem, nome] = argumentos.filter((a) => !a.startsWith("--"));
const USO = "Uso: node ferramentas/preparar-fotos.mjs <original> <nome> --moldura=<px CSS> [--celular=390] [--proporcao=3:2] [--topo=0.5] [--p3] [--qualidade-minima=85] [--saida=public/fotos]";
if (!origem || !nome || !opcao("moldura")) {
  console.error(USO);
  process.exit(2);
}
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(nome)) throw new Error("O nome vai em minúsculas, sem acento, com hífens.");
const moldura = Number(opcao("moldura"));
const celular = Number(opcao("celular") ?? 390);
const minima = Number(opcao("qualidade-minima") ?? 85);
const p3 = bandeira("p3");
const pasta = opcao("saida") ?? path.join("public", "fotos");
const textoProporcao = opcao("proporcao") ?? "3:2";
const [pw, ph] = textoProporcao.split(":").map(Number);
const razao = textoProporcao === "original" ? null : pw / ph;
if (!(moldura > 0) || !(celular > 0)) throw new Error("--moldura e --celular são larguras em px CSS, positivas.");
if (razao !== null && !(razao > 0)) throw new Error(`Proporção inválida: "${textoProporcao}" (use 3:2, 4:3, 4:5, 1:1, 16:9 ou original).`);
const topo = Math.min(1, Math.max(0, Number((opcao("topo") ?? "0.5").replace(",", "."))));

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error("Falta o sharp: npm install --save-dev sharp@0.35.5 (da lista aprovada, producao/esteira/13-tecnologia-e-estrutura.md, seção 10.0).");
  process.exit(2);
}
const temPrograma = (p) => {
  try {
    execFileSync("which", [p], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
};

const temporaria = await mkdtemp(path.join(os.tmpdir(), "preparar-fotos-"));
try {
  // O HEIC, pelo sips do macOS, sem perda, para TIFF: o original não se recomprime antes do preparo.
  let fonte = origem;
  if (/\.(heic|heif)$/i.test(origem)) {
    fonte = path.join(temporaria, "original.tiff");
    execFileSync("sips", ["-s", "format", "tiff", origem, "--out", fonte], { stdio: "ignore" });
  }

  // A orientação primeiro: as medidas do recorte são as da foto de pé, como se vê.
  const girada = await sharp(fonte, { failOn: "error" }).rotate().toBuffer({ resolveWithObject: true });
  const W = girada.info.width;
  const H = girada.info.height;
  let w = W;
  let h = H;
  if (razao) {
    if (W / H > razao) w = Math.round(H * razao);
    else h = Math.round(W / razao);
  }
  const recorte = { left: Math.round((W - w) / 2), top: Math.round((H - h) * topo), width: w, height: h };

  // Os pixels de tela: a moldura × 1 e × 2; o celular × 2 e × 3. Sem nunca ampliar.
  const pedidas = [moldura, moldura * 2, celular * 2, celular * 3].map(Math.round);
  const larguras = [...new Set(pedidas.map((l) => Math.min(l, w)))].sort((a, b) => a - b);
  const falta = pedidas.filter((l) => l > w);

  const reduzir = (largura) =>
    sharp(girada.data)
      .extract(recorte)
      .resize({ width: largura, kernel: "lanczos3", withoutEnlargement: true })
      .sharpen({ sigma: 0.5 }); // leve, uma vez, depois da redução
  const cor = (s) => (p3 ? s.withIccProfile("p3") : s); // padrão: sRGB e nenhum metadado (o padrão do sharp)

  // A qualidade pela medida, quando o SSIMULACRA 2 existe: a menor que passa no limiar.
  const SSIM = temPrograma("ssimulacra2");
  async function qualidadeMedida(largura, formato, faixa) {
    const referencia = path.join(temporaria, `ref-${largura}.png`);
    await cor(reduzir(largura)).png().toFile(referencia);
    let [baixo, alto] = faixa;
    let escolhida = alto;
    while (baixo <= alto) {
      const q = Math.floor((baixo + alto) / 2);
      const teste = path.join(temporaria, `t-${largura}.${formato}`);
      const volta = path.join(temporaria, `t-${largura}.png`);
      await (formato === "avif"
        ? cor(reduzir(largura)).avif({ quality: q, effort: 6, chromaSubsampling: "4:4:4" })
        : cor(reduzir(largura)).webp({ quality: q, effort: 6, smartSubsample: true })
      ).toFile(teste);
      await sharp(teste).png().toFile(volta);
      const nota = Number(/(-?\d+(\.\d+)?)/.exec(execFileSync("ssimulacra2", [referencia, volta], { encoding: "utf8" }))?.[1]);
      if (nota >= minima) {
        escolhida = q;
        alto = q - 1;
      } else baixo = q + 1;
    }
    return escolhida;
  }

  await mkdir(pasta, { recursive: true });
  const saidas = [];
  for (const largura of larguras) {
    const qAvif = SSIM ? await qualidadeMedida(largura, "avif", [40, 90]) : 62;
    const qWebp = SSIM ? await qualidadeMedida(largura, "webp", [70, 98]) : 88;
    const altura = Math.round((largura * h) / w);
    const avif = path.join(pasta, `${nome}-${largura}.avif`);
    const webp = path.join(pasta, `${nome}-${largura}.webp`);
    await cor(reduzir(largura)).avif({ quality: qAvif, effort: 6, chromaSubsampling: "4:4:4" }).toFile(avif);
    await cor(reduzir(largura)).webp({ quality: qWebp, effort: 6, smartSubsample: true }).toFile(webp);
    const kb = async (f) => ((await stat(f)).size / 1024).toFixed(0);
    console.log(`${avif}  ${largura} × ${altura}  ${await kb(avif)} KB (AVIF ${qAvif})   ${webp}  ${await kb(webp)} KB (WebP ${qWebp})`);
    saidas.push({ largura, altura });
  }

  console.log(`\nOriginal ${W} × ${H} (a orientação aplicada); recorte ${w} × ${h} (${textoProporcao}). ${p3 ? "Display P3, com o perfil embutido" : "sRGB"}; metadados tirados.`);
  console.log(SSIM ? `Qualidade escolhida pelo SSIMULACRA 2 ≥ ${minima}.` : "Sem o ssimulacra2 instalado: AVIF 62 e WebP 88. Confira o recorte 1:1 a dpr 2, lado a lado com o original (producao/esteira/08-imagem-e-fotografia.md, seção 8).");
  if (falta.length) {
    console.warn(
      `ATENÇÃO: o original só alcança ${w} px de largura no recorte: a moldura máxima é ${Math.floor(w / 2)} px CSS (falha acima de ${Math.floor(w * 0.625)}). ` +
        `Faltam as larguras ${falta.join(", ")} px. Peça o original (seção 6.2) ou reduza a moldura; nunca estique a foto.`,
    );
  }

  // O endereço servido: o que está em public/ sai na raiz do site.
  const prefixo = pasta.split(path.sep).join("/").replace(/^\.?\/?public\/?/, "");
  const url = (arquivo) => `/${path.posix.join(prefixo, arquivo)}`;
  const fonteDe = (ext) => saidas.map((s) => `${url(`${nome}-${s.largura}.${ext}`)} ${s.largura}w`).join(", ");
  const maior = saidas.at(-1);
  const padrao = saidas.find((s) => s.largura >= moldura) ?? maior;
  console.log("\nPara o componente (o alt vem de conteudo/; o sizes diz a largura desenhada em cada faixa):\n");
  console.log(`<picture>
  <source type="image/avif" srcSet="${fonteDe("avif")}" sizes="(min-width: 64rem) ${moldura}px, ${Math.round((celular / 390) * 100)}vw" />
  <source type="image/webp" srcSet="${fonteDe("webp")}" sizes="(min-width: 64rem) ${moldura}px, ${Math.round((celular / 390) * 100)}vw" />
  <img
    src="${url(`${nome}-${padrao.largura}.webp`)}"
    width={${maior.largura}}
    height={${maior.altura}}
    alt={…}
    loading="lazy"   // a foto da primeira tela: sem lazy, com fetchPriority="high"
    decoding="async"
  />
</picture>`);
} finally {
  await rm(temporaria, { recursive: true, force: true });
}
