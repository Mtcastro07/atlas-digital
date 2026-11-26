// ferramentas/preparar-video.mjs — o preparo do vídeo, a irmã do preparar-fotos (producao/esteira/08-imagem-e-fotografia.md,
// seção 9; a correção L7 de producao/estudos/2026-11-10-limitantes-de-design/). Desde 10.11.2026.
// Usa o ffmpeg e o ffprobe completos, da lista de instalação (`brew install ffmpeg`; producao/claude/ferramental.md,
// seção 1.1): o ffmpeg do Playwright é uma compilação mínima para gravar a captura e não codifica AV1 nem H.264. O
// programa fica na máquina; os arquivos gerados não levam o código dele. Os originais ficam em
// material/videos/<sessão>/originais/, fora do git; nada sai da máquina.
//
// Uso (na raiz do site):
//   node ferramentas/preparar-video.mjs <original> --conferir
//   node ferramentas/preparar-video.mjs <original> <nome> --tipo=ambiente [--de=2.0 --ate=8.5] [--moldura=1440]
//     [--larguras=1920,1280,720] [--celular=9:16 --moldura-celular=390] [--poster=3.2] [--zona-texto=0.05,0.55,0.5,0.35] [--crf-av1=38 --crf-h264=23]
//   node ferramentas/preparar-video.mjs <original> <nome> --tipo=rolagem [--quadros=90] [--formato=avif|webp|h264]
//   node ferramentas/preparar-video.mjs <original> <nome> --tipo=conteudo (--legenda=<arquivo.vtt> | --sem-fala)
//   [--saida=public/videos] [--ensaio] (--ensaio só imprime os comandos do ffmpeg, sem rodar)
//
// --conferir: pelo ffprobe, a resolução, os quadros por segundo, o codec, a duração, a taxa, o áudio e a rotação; sai
//   com 1 abaixo de 1920 px no lado maior, como a foto (08, seção 6.2).
// --tipo=ambiente: sem áudio; o laço cortado em quadro (--de, --ate); as larguras pela moldura × a densidade, com o teto
//   de 1920 px na mesa e 1080 px no celular; o recorte do celular (--celular=9:16); AV1 (libsvtav1) em MP4 e H.264
//   (libx264, yuv420p, +faststart); o pôster do quadro escolhido (--poster=<s>), passado pelo preparar-fotos; e o <video>
//   impresso, com as <source> em ordem (o AV1, depois o H.264, e o media do celular antes da mesa). A qualidade se
//   escolhe pela menor taxa sem defeito visível no recorte 1:1, como nas fotos: comece no crf de partida e suba.
// --tipo=rolagem: a sequência de quadros em AVIF ou WebP (--quadros=60 a 120) para o canvas que a rolagem percorre (o
//   padrão: a busca de quadro em vídeo comprimido trava no Safari e no celular [I, a medir no protótipo]), ou o H.264 só
//   de quadros-chave (-g 1) para o currentTime ligado à rolagem (--formato=h264).
// --tipo=conteudo: o vídeo com fala; o áudio em AAC; a legenda .vtt obrigatória (recusa sem --legenda ou --sem-fala);
//   acima de 30 s ou de 15 MB, o HLS do próprio domínio (fmp4, segmentos de 4 s, os degraus 360, 540, 720 e 1080), que
//   toca nativo no Safari, no Chrome 142 ou mais da mesa e no Chrome do Android; o Firefox da mesa recebe o MP4
//   progressivo pela detecção (video.canPlayType("application/vnd.apple.mpegurl")), sem o hls.js. A política de
//   conteúdo pede media-src 'self'.
// --zona-texto=x,y,l,a: o escurecimento da zona do texto no próprio vídeo, em frações do quadro, só no vídeo de
//   repertório sem pessoa (L5); nunca no vídeo do cliente com pessoa (08, seção 5.1): a ferramenta pede --sem-pessoa.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const argumentos = process.argv.slice(2);
const opcao = (nome) => argumentos.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
const bandeira = (nome) => argumentos.includes(`--${nome}`);
const [origem, nome] = argumentos.filter((a) => !a.startsWith("--"));
const ENSAIO = bandeira("ensaio");
const USO = "Uso: node ferramentas/preparar-video.mjs <original> [<nome>] (--conferir | --tipo=ambiente|rolagem|conteudo) [...]; veja o cabeçalho";
const parar = (texto, codigo = 1) => {
  console.error(texto);
  process.exit(codigo);
};
if (!origem) parar(USO);
if (!existsSync(origem)) parar(`Não achei ${origem}.`);

const programa = (qual) => {
  const r = spawnSync(qual, ["-version"], { stdio: "pipe" });
  if (r.error) parar(`Falta o ${qual} completo: \`brew install ffmpeg\` (producao/claude/ferramental.md, seção 1.1). O do Playwright não codifica AV1 nem H.264.`);
  return qual;
};
const rodar = (qual, args) => {
  if (ENSAIO) {
    console.log(`$ ${qual} ${args.map((a) => (/[\s;,:=()]/.test(a) ? JSON.stringify(a) : a)).join(" ")}`);
    return { status: 0, stdout: "" };
  }
  const r = spawnSync(qual, args, { stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 * 1024 * 1024 });
  if (r.status !== 0) parar(`${qual} falhou:\n${String(r.stderr).split("\n").slice(-8).join("\n")}`);
  return { status: 0, stdout: String(r.stdout) };
};

// ——— A conferência do original ———
function sondar() {
  const r = spawnSync(programa("ffprobe"), ["-v", "error", "-show_streams", "-show_format", "-of", "json", origem], { stdio: "pipe" });
  if (r.status !== 0) parar(`ffprobe não leu ${origem}: ${String(r.stderr).trim()}`);
  const dados = JSON.parse(String(r.stdout));
  const video = dados.streams.find((s) => s.codec_type === "video");
  const audio = dados.streams.find((s) => s.codec_type === "audio");
  if (!video) parar(`${origem} não tem trilha de vídeo.`);
  const rotacao = Number(video.side_data_list?.find((d) => d.rotation != null)?.rotation ?? video.tags?.rotate ?? 0);
  const deitado = Math.abs(rotacao) % 180 === 90;
  const [n, d] = String(video.avg_frame_rate ?? video.r_frame_rate ?? "0/1").split("/").map(Number);
  return {
    largura: deitado ? video.height : video.width,
    altura: deitado ? video.width : video.height,
    quadrosPorSegundo: d ? +(n / d).toFixed(3) : null,
    codec: video.codec_name,
    duracao: +Number(dados.format.duration ?? video.duration ?? 0).toFixed(3),
    taxaKbps: dados.format.bit_rate ? Math.round(Number(dados.format.bit_rate) / 1000) : null,
    bytes: Number(dados.format.size ?? statSync(origem).size),
    audio: audio ? `${audio.codec_name}, ${audio.channels ?? "?"} canais` : null,
    rotacao,
  };
}

const info = sondar();
const ladoMaior = Math.max(info.largura, info.altura);
console.log(`${origem}: ${info.largura} × ${info.altura}, ${info.quadrosPorSegundo} q/s, ${info.codec}, ${info.duracao} s, ${info.taxaKbps ?? "?"} kbit/s, ${(info.bytes / 1e6).toFixed(1)} MB; áudio: ${info.audio ?? "nenhum"}; rotação ${info.rotacao}°`);
if (bandeira("conferir")) {
  if (ladoMaior < 1920) parar(`REPROVA: o lado maior tem ${ladoMaior} px, abaixo de 1920 (08-imagem-e-fotografia.md, seção 6.2). Peça o original.`);
  console.log("APROVA: o original alcança 1920 px no lado maior.");
  process.exit(0);
}

const tipo = opcao("tipo");
if (!nome || !["ambiente", "rolagem", "conteudo"].includes(tipo ?? "")) parar(USO);
const SAIDA = opcao("saida") ?? "public/videos";
mkdirSync(SAIDA, { recursive: true });
const ffmpeg = programa("ffmpeg");
const corte = [...(opcao("de") ? ["-ss", opcao("de")] : []), ...(opcao("ate") ? ["-to", opcao("ate")] : [])];
const par = (w) => Math.floor(w / 2) * 2;
const publico = (arquivo) => "/" + path.relative("public", arquivo).split(path.sep).join("/");

// O escurecimento da zona do texto, em frações do quadro: só no vídeo sem pessoa.
const zona = opcao("zona-texto");
if (zona && !bandeira("sem-pessoa")) parar("--zona-texto só no vídeo de repertório sem pessoa: passe também --sem-pessoa (08, seção 5.1). Nunca no vídeo do cliente com pessoa.");
const filtroDaZona = (() => {
  if (!zona) return null;
  const [x, y, l, a] = zona.split(",").map(Number);
  if ([x, y, l, a].some((v) => !(v >= 0 && v <= 1))) parar("--zona-texto=x,y,l,a, em frações do quadro (de 0 a 1).");
  return `drawbox=x=iw*${x}:y=ih*${y}:w=iw*${l}:h=ih*${a}:color=black@0.35:t=fill`;
})();

// ——— As versões de cada tipo ———
function versoes() {
  const moldura = Number(opcao("moldura") ?? 1440);
  // --larguras=1920,1280,720: as versões da mesa (08, seção 9.3, "O preparo"); sem ela, a moldura × 2, até 1920 px.
  const larguras = opcao("larguras") ? opcao("larguras").split(",").map(Number) : [moldura * 2];
  // A maior serve sem media; as menores, à janela até a largura delas (a menor primeiro, no <video>).
  const unicas = [...new Set(larguras.map((l) => par(Math.min(1920, l, info.largura))))].sort((x, y) => y - x);
  const lista = unicas.map((mesa, i) => ({ rotulo: "mesa", largura: mesa, filtro: `scale=${mesa}:-2`, media: i ? `(width <= ${mesa}px)` : undefined }));
  const celular = opcao("celular");
  if (celular) {
    const [cw, ch] = celular.split(":").map(Number);
    const molduraCelular = Number(opcao("moldura-celular") ?? 390);
    const largura = par(Math.min(1080, molduraCelular * 3));
    // O recorte do meio, na proporção pedida, depois a largura.
    lista.push({ rotulo: "celular", largura, filtro: `crop='min(iw,ih*${cw}/${ch})':'min(ih,iw*${ch}/${cw})',scale=${largura}:-2`, media: "(width < 64rem)" });
  }
  return lista;
}
const comZona = (f) => (filtroDaZona ? `${f},${filtroDaZona}` : f);

if (tipo === "ambiente") {
  const fontes = [];
  for (const v of versoes()) {
    const base = path.join(SAIDA, `${nome}-${v.rotulo}-${v.largura}`);
    const av1 = `${base}.av1.mp4`;
    const h264 = `${base}.h264.mp4`;
    rodar(ffmpeg, ["-y", ...corte, "-i", origem, "-an", "-vf", comZona(v.filtro), "-c:v", "libsvtav1", "-crf", opcao("crf-av1") ?? "38", "-preset", "6", "-pix_fmt", "yuv420p", "-movflags", "+faststart", av1]);
    rodar(ffmpeg, ["-y", ...corte, "-i", origem, "-an", "-vf", comZona(v.filtro), "-c:v", "libx264", "-crf", opcao("crf-h264") ?? "23", "-preset", "slow", "-profile:v", "high", "-pix_fmt", "yuv420p", "-movflags", "+faststart", h264]);
    fontes.push({ ...v, av1, h264 });
  }
  let poster = null;
  if (opcao("poster")) {
    const quadro = path.join("material", "videos", `${nome}-poster.png`);
    mkdirSync(path.dirname(quadro), { recursive: true });
    rodar(ffmpeg, ["-y", "-ss", String(Number(opcao("de") ?? 0) + Number(opcao("poster"))), "-i", origem, "-frames:v", "1", ...(filtroDaZona ? ["-vf", filtroDaZona] : []), quadro]);
    poster = `${nome}-poster`;
    const moldura = opcao("moldura") ?? "1440";
    if (!ENSAIO) {
      const r = spawnSync(process.execPath, ["ferramentas/preparar-fotos.mjs", quadro, poster, `--moldura=${moldura}`, "--proporcao=original"], { stdio: "inherit" });
      if (r.status !== 0) console.warn("AVISO: o preparar-fotos não preparou o pôster; rode-o à mão sobre", quadro);
    } else console.log(`$ node ferramentas/preparar-fotos.mjs ${quadro} ${poster} --moldura=${moldura} --proporcao=original`);
  }
  // A ordem das <source>: o celular antes da mesa (o media), e em cada uma o AV1 antes do H.264.
  const ordem = [...fontes].sort((a, b) => (a.rotulo === "celular" ? -1 : b.rotulo === "celular" ? 1 : (b.media ? 1 : 0) - (a.media ? 1 : 0) || a.largura - b.largura));
  const linhas = ordem.flatMap((v) => [
    `  <source src="${publico(v.av1)}" type='video/mp4; codecs="av01.0.08M.08"'${v.media ? ` media="${v.media}"` : ""} />`,
    `  <source src="${publico(v.h264)}" type='video/mp4; codecs="avc1.640028"'${v.media ? ` media="${v.media}"` : ""} />`,
  ]);
  console.log(`\n<video muted loop playsInline autoPlay preload="metadata"${poster ? ` poster="[o WebP maior que o preparar-fotos imprimiu para ${poster}]"` : ""} aria-hidden="true" data-ambiente>\n${linhas.join("\n")}\n</video>`);
  console.log("A pausa (WCAG 2.2.2) pela ilha de pausa; com movimento reduzido, o pôster (09-movimento.md, seção 15). O som, nunca.");
}

if (tipo === "rolagem") {
  const formato = opcao("formato") ?? "avif";
  const [v] = versoes();
  if (formato === "h264") {
    const saida = path.join(SAIDA, `${nome}-rolagem-${v.largura}.h264.mp4`);
    rodar(ffmpeg, ["-y", ...corte, "-i", origem, "-an", "-vf", v.filtro, "-c:v", "libx264", "-g", "1", "-crf", "23", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", saida]);
    console.log(`\nO vídeo só de quadros-chave: ${publico(saida)} (o currentTime ligado à rolagem; meça no Safari e no celular antes).`);
  } else {
    const quadros = Math.min(120, Math.max(60, Number(opcao("quadros") ?? 90)));
    const pasta = path.join(SAIDA, `${nome}-rolagem`);
    const temporaria = path.join("material", "videos", `.${nome}-quadros`);
    rmSync(temporaria, { recursive: true, force: true });
    mkdirSync(temporaria, { recursive: true });
    mkdirSync(pasta, { recursive: true });
    const duracao = Number(opcao("ate") ?? info.duracao) - Number(opcao("de") ?? 0);
    rodar(ffmpeg, ["-y", ...corte, "-i", origem, "-an", "-vf", `fps=${quadros}/${duracao.toFixed(3)},${v.filtro}`, "-frames:v", String(quadros), path.join(temporaria, "%03d.png")]);
    if (!ENSAIO) {
      const { default: sharp } = await import("sharp");
      const arquivos = readdirSync(temporaria).filter((a) => a.endsWith(".png")).sort();
      let bytes = 0;
      for (const [i, arquivo] of arquivos.entries()) {
        const destino = path.join(pasta, `${String(i + 1).padStart(3, "0")}.${formato}`);
        const imagem = sharp(path.join(temporaria, arquivo));
        await (formato === "webp" ? imagem.webp({ quality: 80 }) : imagem.avif({ quality: 55 })).toFile(destino);
        bytes += statSync(destino).size;
      }
      rmSync(temporaria, { recursive: true, force: true });
      // a altura do quadro, para a ilha da sequência (producao/tecnicas/components/ilhas/sequencia-de-quadros.tsx, desde 18.11.2026)
      const { height: altura } = await sharp(path.join(pasta, `001.${formato}`)).metadata();
      writeFileSync(path.join(pasta, "quadros.json"), JSON.stringify({ quadros: arquivos.length, largura: v.largura, altura, formato }, null, 2));
      console.log(`\n${arquivos.length} quadros em ${publico(pasta)}/001.${formato} …, ${(bytes / 1e6).toFixed(2)} MB ao todo; o canvas os percorre pela rolagem (carregue os da primeira tela antes e o resto no ocioso).`);
    }
  }
}

if (tipo === "conteudo") {
  const legenda = opcao("legenda");
  if (!legenda && !bandeira("sem-fala")) parar("O vídeo com fala pede a legenda (WCAG 1.2.2): --legenda=<arquivo.vtt>, ou --sem-fala se não houver fala.");
  if (legenda && !existsSync(legenda)) parar(`Não achei a legenda ${legenda}.`);
  const [v] = versoes();
  const mp4 = path.join(SAIDA, `${nome}-${v.largura}.h264.mp4`);
  rodar(ffmpeg, ["-y", ...corte, "-i", origem, "-vf", v.filtro, "-c:v", "libx264", "-crf", "23", "-preset", "slow", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", mp4]);
  const duracao = Number(opcao("ate") ?? info.duracao) - Number(opcao("de") ?? 0);
  const pesado = duracao > 30 || (!ENSAIO && statSync(mp4).size > 15e6);
  let hls = null;
  if (pesado) {
    const pasta = path.join(SAIDA, `${nome}-hls`);
    mkdirSync(pasta, { recursive: true });
    const degraus = [360, 540, 720, 1080].filter((a) => a <= Math.min(info.altura, info.largura));
    const variantes = [];
    for (const altura of degraus) {
      const taxa = { 360: 800, 540: 1600, 720: 2800, 1080: 5000 }[altura];
      rodar(ffmpeg, ["-y", ...corte, "-i", origem, "-vf", `scale=-2:${altura}`, "-c:v", "libx264", "-b:v", `${taxa}k`, "-maxrate", `${Math.round(taxa * 1.07)}k`, "-bufsize", `${taxa * 2}k`, "-g", "48", "-keyint_min", "48", "-sc_threshold", "0", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k",
        "-f", "hls", "-hls_time", "4", "-hls_playlist_type", "vod", "-hls_segment_type", "fmp4", "-hls_fmp4_init_filename", `${altura}p-init.mp4`, "-hls_segment_filename", path.join(pasta, `${altura}p-%03d.m4s`), path.join(pasta, `${altura}p.m3u8`)]);
      variantes.push(`#EXT-X-STREAM-INF:BANDWIDTH=${(taxa + 128) * 1000},RESOLUTION=${Math.round((altura * info.largura) / info.altura / 2) * 2}x${altura},CODECS="avc1.640028,mp4a.40.2"\n${altura}p.m3u8`);
    }
    if (!ENSAIO) writeFileSync(path.join(pasta, "mestre.m3u8"), `#EXTM3U\n#EXT-X-VERSION:7\n${variantes.join("\n")}\n`);
    hls = publico(path.join(pasta, "mestre.m3u8"));
  }
  const trilha = legenda ? `\n  <track kind="captions" srcLang="pt-BR" label="Português" src="/videos/${path.basename(legenda)}" default />` : "";
  console.log(`\n<video controls playsInline preload="metadata"${hls ? ` data-hls="${hls}"` : ""} src="${publico(mp4)}">${trilha}\n</video>`);
  if (hls) console.log(`O HLS (${hls}) entra pela detecção, numa ilha: if (video.canPlayType("application/vnd.apple.mpegurl")) video.src = video.dataset.hls; o Firefox da mesa fica com o MP4 progressivo. A política de conteúdo: media-src 'self'.`);
  if (legenda) console.log(`Copie a legenda para public/videos/${path.basename(legenda)}.`);
  console.log("Nada de som automático (WCAG 1.4.2): o vídeo com fala só toca pelo controle.");
}
