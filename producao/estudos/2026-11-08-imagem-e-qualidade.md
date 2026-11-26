---
tipo: estudo
estado: historico
atualizado: 2026-11-08
descricao: "O pedido: o condutor, Matheus Castro Oliveira de Luna Garcia, em 08.11.2026, dentro da reforma da esteira (as diretrizes estão no pedido e valem para todo este estudo)."
---

# A imagem e a qualidade: como receber, tratar, medir e completar as fotos

**O pedido:** o condutor, Matheus Castro Oliveira de Luna Garcia, em 08.11.2026, dentro da reforma da esteira (as
diretrizes estão no pedido e valem para todo este estudo). Esta é a frente da qualidade das imagens e do repertório de
fotos de banco e de mockups. O diagnóstico de partida é `estudos/2026-11-08-por-que-o-site-saiu-simples.md`, fator 1.

**O que este estudo responde:**
1. como receber as fotos do cliente na melhor qualidade possível;
2. o que acontece com a imagem anexada no chat do Claude, e o protocolo quando o condutor só puder anexar;
3. como tratar a imagem (redução, nitidez, cor, formatos, densidade, decodificação, ampliação por IA);
4. um portão de imagem medível para a régua;
5. o repertório de fotos de banco e de mockups;
6. o que no kit limita ou contraria tudo isso, com as mudanças prontas (seção 9).

**O método:**
- a leitura das fontes primárias em 08.11.2026 (a documentação da Anthropic, as páginas de ajuda da Apple, do Google, do
  WhatsApp e do WeTransfer, as licenças de cada banco e de cada ferramenta, o MDN e o WebKit), em parte por três agentes
  de pesquisa, com as citações conferidas;
- a medição local, nesta máquina (Apple M2, macOS 27.2, Chrome 156.0.8078.81, Playwright 1.64.0), sem enviar nenhuma foto
  nem dado da cliente a serviço externo: as 24 fotos da sessão (`material/fotos/sessao-2026-11/`) e testes com imagens
  sintéticas;
- a leitura do kit, linha por linha, nos arquivos citados.

**As marcas:**

| Marca | Significado |
|---|---|
| **[F]** | Fato verificado hoje, 08.11.2026, na fonte citada (a página oficial, o arquivo de licença, o arquivo do kit ou a medição feita nesta máquina) |
| **[I]** | Inferência minha, a partir dos fatos |
| **[NV]** | Não verificado: a fonte não diz, não carregou ou só um terceiro afirma. Fica dito, sem número inventado |

As citações em inglês ficam no original. As páginas de ajuda mudam: quem for usar um número num contrato ou numa
proposta relê a página no dia.

---

## 1. A resposta direta

**As fotos da Andreia chegaram reduzidas antes de qualquer tratamento, e o kit não tinha como perceber.** [F, medido] As
24 fotos têm de 1,09 a 1,71 megapixels (21 com 1280 px no lado maior, três com 1600 px), de 116 a 246 KB, sem marca nem
modelo de câmera, todas com a mesma data de criação gravada (07.11.2026, 12h49min55s), em JPEG progressivo, com o mesmo
codificador nas 24. O problema não foi a compressão: a tabela de quantização equivale a uma qualidade alta (por volta de
93 na escala do libjpeg) [I]. O problema foi a resolução: de 5% a 7% dos pixels de uma foto de 24 MP.

**O chat do Claude não explica o número 1280** [I]. Pela documentação da Anthropic, o modelo vê a imagem reduzida a
2.576 px no lado maior (modelos Claude 4.7 e posteriores) ou a 1.568 px (os outros) [F]. Nenhum dos dois é 1280. O lado maior fixo,
igual em fotos de proporções diferentes, é a assinatura de um limite de aplicativo de envio ou de compartilhamento [I].
Terceiros dão 1600 px no lado maior para o WhatsApp em qualidade padrão [NV: só fonte de terceiro]. Duas fotos em pé de
mesma proporção (2:3) saíram com tamanhos diferentes (854 × 1280 e 1066 × 1600): a perda aconteceu provavelmente em mais
de uma etapa [I]. A cadeia exata não pôde ser verificada.

**O que muda, em cinco frentes:**
1. **O recebimento:** os originais por um canal que não reduz (AirDrop com "All Photos Data", link do Google Drive, do
   iCloud ou do WeTransfer, o WhatsApp como Documento, ou o arquivo posto direto numa pasta do projeto), e uma conferência
   de dez segundos na chegada, que mede o lado maior, o peso, a marca da câmera e o perfil de cor.
2. **O chat:** a imagem anexada serve para conversar sobre a foto, nunca como matéria-prima. A matéria-prima é o arquivo
   no disco, que o Claude Code lê e as ferramentas tratam na resolução cheia.
3. **O tratamento:** uma geração só a partir do original, com o `sharp` (libvips), nos pixels de tela (CSS × densidade),
   com a qualidade escolhida por medida perceptiva, e não por um número fixo.
4. **O portão:** a ampliação efetiva de cada foto, medida no Chrome a dpr 1, 2 e 3; falha acima de 1,25× a densidade-alvo.
5. **O repertório:** o banco de imagens e os mockups entram como repertório da direção de arte (textura, ambiente, objeto,
   vídeo de fundo, apresentação), nunca como prova do cliente, com a licença registrada e o arquivo hospedado no próprio
   domínio. A ampliação por IA fica liberada nesse material e vedada na foto do cliente.

**Uma consequência criativa, e não só técnica:** com o portão, a direção de arte passa a conhecer o **orçamento de moldura**
de cada foto, isto é, a maior largura em que ela pode aparecer sem amolecer. Com os arquivos atuais, de 1280 px, ela é de
640 px CSS na mesa Retina (800 px no limite de falha). A capa de borda a borda pede 2.880 px. Onde a foto do cliente não
alcança a escala que a composição pede, entra o repertório de banco tratado (a textura, a luz, o objeto em sangria), e a
foto dela vai na moldura que os pixels permitem. Nada se estica.

---

## 2. Receber as fotos do cliente na melhor qualidade

### 2.1 O que cada canal faz com a imagem

| Canal | O que faz com a imagem | Metadados | Veredito |
|---|---|---|---|
| **WhatsApp, como foto (qualidade padrão)** | Recomprime e reduz. O WhatsApp não publica as dimensões [F: a central de ajuda não as traz]; terceiros dão 1600 px no lado maior [NV: só fonte de terceiro] | Não documentado [NV] | **Nunca** para o original |
| **WhatsApp, como foto em HD** | Melhor que o padrão, mas ainda recomprimido [NV: só fonte de terceiro, 4096 px no lado maior]. A ajuda avisa: "The internet connection will impact the quality of media being sent and received, even if the media is sent in HD quality" (https://faq.whatsapp.com/759301289012856/?locale=en_US&cms_platform=iphone) [F] | Não documentado [NV] | Só para conversar sobre a foto |
| **WhatsApp, como Documento** | Envia o arquivo; "For documents, the maximum file size allowed is 2 GB" (https://faq.whatsapp.com/453914586839706/?locale=en_US&cms_platform=iphone) [F]. A página não diz se o documento é recomprimido [NV] | Não documentado [NV] | **Aceito**, com a conferência da seção 2.5 |
| **AirDrop (iPhone para o Mac)** | "Sharing a photo or video includes sharing its associated metadata, such as date and time, location, device, and captions." Em Opções: "tap Current to prevent a file format conversion"; "Turn on All Photos Data to share the original file with edit history and metadata […] (available with AirDrop only)" (https://support.apple.com/guide/iphone/share-photos-and-videos-iphf28f17237/ios) [F] | Mantém, inclusive a localização [F] | **O melhor canal** quando a foto está num iPhone e quem produz tem um Mac por perto |
| **Link do iCloud** ("Copiar link do iCloud") | "iCloud links are available for 30 days" (guia do iOS 26, https://support.apple.com/guide/iphone/share-photos-and-videos-iphf28f17237/26/ios/26) [F]. A página não diz a resolução do link [NV] | Há a opção de desligar a localização (iOS 26) [F] | Aceito, com a conferência |
| **Álbum compartilhado do iCloud** | Criado no sistema 26 ou anterior: "When shared, photos are reduced to 2048 pixels on the long edge"; criado no 27 ou posterior: "stored in iCloud in their original formats at full resolution" (https://support.apple.com/en-us/148868) [F]. RAW não sobe pelo iCloud.com (https://support.apple.com/en-us/148676) [F] | — | Só o álbum criado no sistema 27; na dúvida, não usar |
| **Fotos do iCloud (a fototeca)** | "iCloud Photos always uploads and stores your original, full-resolution photos" (https://support.apple.com/en-us/120267) [F] | — | A fonte do original; o envio sai por um dos canais aceitos |
| **Fotos do Mac, Exportar** | O Exportar comum tem os menus "Color Profile" e "Size"; o original sai por "File > Export > Export Unmodified Original" (https://support.apple.com/guide/photos/export-photos-videos-slideshows-and-memories-pht6e157c5f/mac) [F] | O original sem modificação mantém [I] | **Sempre** "Exportar Original sem Modificação" |
| **Google Drive** | Arquivo de até 5 TB (https://support.google.com/drive/answer/37603) [F]. A página não diz que o arquivo fica intacto [NV]; o Drive guarda arquivos, não reprocessa fotos [I] | Mantém [I] | **Aceito**: o melhor canal para Android e para a fotógrafa |
| **Google Fotos** | "Storage saver": "If a photo is larger than 16 MP, it'll be resized to 16 MP"; "Original quality": "stored in the same resolution that you took them" (https://support.google.com/photos/answer/6220791) [F] | — | Só em "Original quality"; o link do Drive é mais seguro |
| **E-mail (Gmail)** | "For personal Gmail accounts, the limit is 25 MB"; acima disso, "Gmail automatically removes the attachment and adds it as a Google Drive link" (https://support.google.com/mail/answer/6584) [F] | Mantém [I] | Aceito para poucas fotos |
| **E-mail (Mail, no Mac e no iPhone)** | "By default, Mail inserts images at their actual size. If different sizes are available, you can choose one from the pop-up menu" (https://support.apple.com/guide/mail/send-attachments-mlhlp1050/mac) [F]. O Mail Drop leva até 5 GB, por 30 dias (https://support.apple.com/en-us/108329) [F] | — | Aceito **só em "Tamanho Real"** |
| **iMessage** | "your iPhone can compress photo and video attachments when necessary"; há o "Low Quality Image Mode" (https://support.apple.com/en-us/118433) [F] | — | **Nunca** para o original |
| **WeTransfer (gratuito)** | "Free accounts let you send up to 3 GB per transfer"; "WeTransfer sends your files exactly as they were uploaded" (https://wetransfer.com/resources/free-file-transfer/wetransfer-file-size-limit) [F]. Até 10 transferências ou 3 GB em 30 dias corridos (https://wetransfer.com/help-center/subscriptions/plan-limits, atualizada em 23.10.2026) [F]; o link vence em no máximo 3 dias (https://wetransfer.com/resources/free-file-transfer/wetransfer-free-plan) [F] | Mantém [I] | **Aceito**: baixar no mesmo dia |
| **Telegram** | "You can send large files of any type and uncompressed images in full resolution" (https://telegram.org/tour/channels?setln=en) [F]; até 2 GB por arquivo (https://telegram.org/faq) [F] | Não documentado [NV] | Aceito, como arquivo |
| **Android, Quick Share** | A página oficial lida não fala de compressão [NV] | — | Na dúvida, o Drive |
| **Captura de tela, foto do Instagram, foto de outra rede** | A rede reduz (o próprio projeto registrou "os originais no maior tamanho público, 1080 px", `decisoes.md`, 04.11.2026) [F] | Perde [I] | **Nunca** como original |
| **Anexada no chat do Claude** | Ver a seção 3 | — | **Nunca** como original |
| **O arquivo posto direto numa pasta do projeto** | Nada: é o arquivo | Mantém | **O destino de todo canal aceito** |

**A regra que sai da tabela [I]:** todo canal aceito termina numa pasta do projeto (`material/fotos/<sessão>/originais/`),
de onde as ferramentas leem. O aplicativo de mensagem só serve para combinar o envio.

**A privacidade [I]:** o original traz a localização, o aparelho e a data. Ele é dado pessoal da cliente, e por isso:
- fica fora do git, em `material/` (o kit já manda, `esteira/08`, seção 8);
- nunca vai a serviço externo (nem a ferramenta de ampliação na nuvem, nem o crítico de fora com o arquivo cru);
- sai do site sem metadados (a regra que já existe e a conferência que o `conferir-pronto` já faz);
- vale a retenção do contrato do cliente.

### 2.2 Os formatos do celular

**iPhone:**
- **HEIF/HEVC ou JPEG.** "HEIF and HEVC offer better compression than JPEG and H.264"; em "Most Compatible", "All new
  photos and videos will now use JPEG or H.264 format" (https://support.apple.com/en-us/116944) [F]. Para o site, o HEIC
  é bom original: o problema dele é só o Chrome não abri-lo, e o `sips` do macOS o converte sem perda para TIFF [F,
  medido numa imagem sintética: `sips -s format tiff foto.heic --out foto.tiff`].
- **A resolução.** "you can change the default resolution of the Main or Fusion cameras from 24 MP to 12 MP"; "To capture
  resolution at 48 MP, go to Settings > Camera > Formats, then turn on Resolution Control or ProRAW & Resolution Control"
  (https://support.apple.com/guide/iphone/change-advanced-camera-settings-iphb362b394e/ios) [F]. "Only photos that you take
  with the main camera at 1x can be saved 48 MP" (https://support.apple.com/en-us/119916) [F]. O protocolo do kit já
  manda o zoom de 1× (`esteira/08`, seção 6, item 4).
- **ProRAW.** "On iPhone 12 Pro and later Pro models […] you can take photos in Apple ProRAW"; "ProRAW uses the industry
  standard digital negative (DNG) file format"; cerca de 25 MB a 12 MP e 75 MB a 48 MP (https://support.apple.com/en-us/119916)
  [F]. Para o site, o ProRAW só vale se alguém o revelar com cuidado; sem revelação, o HEIC ou o JPEG de 24 MP rendem mais [I].
- **A cópia por cabo.** "the media might be converted to JPEG or H.264. If you don't want it to be converted, open
  Settings, tap Apps, tap Photos, then scroll down and tap Keep Originals" (https://support.apple.com/en-us/116944) [F].
- **A cor.** As fichas técnicas dizem "Wide color capture for photos and Live Photos" e "Image formats captured: HEIF and
  JPEG" (por exemplo, https://support.apple.com/en-us/126470) [F]. Nenhuma página lida diz com todas as letras que o
  espaço é o Display P3 [NV]; na prática, o iPhone grava o perfil Display P3 no arquivo [I].

**Android:**
- **Pixel:** RAW e JPEG juntos ("Turn on RAW + JPEG", https://support.google.com/pixelcamera/answer/2838995) [F]; 50 MP só
  nos modelos Pro (https://support.google.com/pixelcamera/answer/14106982) [F].
- **Ultra HDR:** "Legacy readers that don't support the new format read and display the conventional low dynamic range
  image"; o formato recomenda "Use a Display-P3 color profile" (https://developer.android.com/media/platform/hdr-image-format)
  [F]. O preparo do site trata a imagem base, sem o mapa de ganho [I].
- **Samsung:** o Expert RAW grava "both JPEG files and RAW (Linear DNG 16-bit) files" (https://www.samsung.com/latin_en/support/mobile-devices/professional-photography-with-galaxy-expert-raw-app/)
  [F]. O modo de 200 MP não foi verificado em página oficial [NV].

### 2.3 Como pedir à fotógrafa

**O que pedir [I, sobre os fatos acima]:**
1. **O JPEG na qualidade máxima do programa** (12 no Photoshop e no Lightroom, 100 na escala de 0 a 100), **sem
   redimensionar na exportação**, sem marca d'água e sem moldura.
2. **O lado maior:** no mínimo **4.000 px**, e em qualquer caso **pelo menos 2× a maior largura em que a foto vai
   aparecer, antes do recorte**. A conta: a capa de borda a borda numa mesa de 1440 px CSS a dpr 2 pede 2.880 px de
   largura, e a margem de recorte (do 3:2 da câmera para um 16:9 ou um 21:9) come de 16% a 40% da altura [I]. O mínimo
   atual do kit, 3.000 px, não sobra para recortar.
3. **O perfil de cor embutido:** sRGB, ou Display P3 se ela trabalha nele, **desde que o perfil vá embutido**. O WebKit
   "color-matches all images on both iOS and macOS" e, "If an image doesn't have a tagged profile, WebKit assumes that it
   is sRGB" (https://webkit.org/blog/6682/improving-color-on-the-web/) [F]. O arquivo P3 sem perfil sai lavado; o arquivo
   com perfil sai certo. O preparo converte para o que o site serve (seção 4.3).
4. **O RAW** (o da câmera ou DNG), quando ela o fornecer: guarda-se como reserva, não como matéria-prima do dia [I].
5. **O tratamento dela** (cor, luz, pele) fica como ela entrega: a foto do cliente quase não se altera (a diretriz).
   Pede-se só que a pele não seja "suavizada" a ponto de mudar a pessoa [I].
6. **O canal:** um link do Google Drive, do WeTransfer ou do serviço de entrega dela (Pixieset, Pic-Time e afins entregam
   o arquivo; os termos de cada um não foram verificados [NV]), com os arquivos soltos ou num ZIP. Nunca pela galeria do
   WhatsApp.
7. **Os nomes** pela lista de fotos (`esteira/08`, seção 3) e **a licença** de uso pelo cliente, sem limite de mídia, com
   a autoria registrada (Lei 9.610/1998; a regra já está em `esteira/08`, seção 7, item 6).

**A mensagem pronta, para o condutor mandar:**

> Olá, [nome]! Para o site, precisamos dos arquivos originais das fotos, no maior tamanho que você tiver. Pode ser:
> - o JPEG na qualidade máxima (12, ou 100), sem reduzir o tamanho na exportação e sem marca d'água;
> - com pelo menos 4.000 px no lado maior;
> - com o perfil de cor embutido (sRGB ou Display P3);
> - e, se tiver, o RAW também.
>
> Pode mandar por link do Google Drive ou do WeTransfer. Pelo WhatsApp, só como "Documento", nunca como foto, porque o
> WhatsApp reduz a imagem. Obrigado!

**Para o cliente que fotografa no celular (o Essencial):** a mesma regra, com o canal da tabela 2.1. No iPhone, a forma
mais simples é o AirDrop para o Mac de quem produz, com Opções → "All Photos Data" ligado. Se não houver Mac por perto,
"Copiar link do iCloud" ou o WhatsApp como Documento [I].

### 2.4 O orçamento de moldura

**A regra [I]:** a maior largura em que uma foto pode aparecer, em px CSS, é o lado do arquivo (depois do recorte)
dividido pela densidade-alvo, que é 2 (seção 5.2). O limite de falha aceita 1,25× disso.

| Lado do arquivo, depois do recorte | Moldura ideal (px CSS) | Limite de falha (px CSS) | O que cabe |
|---|---|---|---|
| 1280 px (as fotos atuais) | 640 | 800 | Uma coluna larga; nunca a borda a borda |
| 1600 px | 800 | 1000 | Meia tela larga |
| 2880 px | 1440 | 1800 | A borda a borda numa mesa de 1440 px |
| 4000 px | 2000 | 2500 | A borda a borda com folga de recorte |
| 6000 px (24 MP) | 3000 | 3750 | Qualquer composição |

**Onde entra:** na lista de fotos (`esteira/08`, seção 3), numa coluna nova, preenchida no recebimento; e na direção de
arte, antes do leiaute. É um dado de composição: diz onde a foto do cliente pode dominar e onde o repertório tem de entrar.

### 2.5 A lista de conferência no recebimento

**Os comandos (macOS, sem instalar nada) [F, conferidos nesta máquina]:**

```bash
# O lado, o formato e o perfil de cor.
sips -g pixelWidth -g pixelHeight -g format -g profile material/fotos/<sessão>/originais/*
# A câmera e a data: num original, a marca do aparelho aparece; numa cópia de aplicativo, sai "(null)".
mdls -name kMDItemAcquisitionMake -name kMDItemAcquisitionModel -name kMDItemContentCreationDate <arquivo>
# Com o exiftool instalado (brew install exiftool), tudo de uma vez:
exiftool -s -ImageSize -Make -Model -Software -DateTimeOriginal -ProfileDescription -GPSPosition <arquivo>
```

**O que conferir, e o que reprova:**

| # | O quê | Aprova | Reprova, e o que fazer |
|---|---|---|---|
| 1 | O lado maior | ≥ 4.000 px, ou ≥ 2× a maior moldura prevista | Menos: pedir de novo, pelo canal certo, **no mesmo dia** |
| 2 | Os megapixels | ≥ 12 MP numa foto de celular atual [I] | De 1 a 2 MP é a assinatura de cópia de aplicativo (o caso desta cliente) |
| 3 | Os bits por pixel (peso × 8 ÷ pixels) | Num JPEG de câmera, tipicamente de 2 a 6 [I, não medido em original] | Abaixo de 1,5 com poucos megapixels: cópia recomprimida (as fotos desta cliente: de 0,65 a 1,31 [F, medido]) |
| 4 | A marca e o modelo da câmera | Presentes | Ausentes: não é o original (pode ser uma exportação; perguntar) |
| 5 | A data de criação | Variada, a da sessão | Todas iguais, na hora do envio: cópia gerada por aplicativo (o caso desta cliente [F, medido]) |
| 6 | O perfil de cor | sRGB ou Display P3 embutido | Sem perfil: tratar como sRGB e conferir a cor |
| 7 | O formato | HEIC, JPEG, PNG, TIFF, DNG | WebP ou JPEG de 1080 px: veio de rede social |
| 8 | A localização | Presente ou não: tanto faz para a qualidade | Presente: lembrar que é dado pessoal (seção 2.1) |
| 9 | A integridade | O arquivo abre inteiro | Truncado: baixar de novo |
| 10 | O registro | O `LEIAME.md` da sessão com o canal, a data, o lado de cada arquivo e o orçamento de moldura | — |

**Os originais ficam intocados [I]:** depois da conferência, `chmod a-w` nos arquivos da pasta `originais/`. Toda saída
sai deles, numa geração só (seção 4.1), e nenhum arquivo intermediário vira fonte de outro.

**O esboço da ferramenta** (`base/ferramentas/conferir-fotos.mjs`, nova; usa só o `sips` e o `mdls` do macOS e, se houver,
o `exiftool`):

```js
// ferramentas/conferir-fotos.mjs — confere os originais recebidos (producao/esteira/08-imagem-e-fotografia.md, seção 6.2).
// Uso: node ferramentas/conferir-fotos.mjs material/fotos/<sessão>/originais [--moldura=1440]
// Para cada arquivo: o lado maior, os megapixels, os bits por pixel, a câmera, a data, o perfil e o orçamento de moldura.
import { execFileSync } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import path from "node:path";

const [pasta] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const moldura = Number(process.argv.find((a) => a.startsWith("--moldura="))?.slice(10) ?? 1440); // a maior largura CSS prevista
const ler = (arq, chaves) => execFileSync("sips", [...chaves.flatMap((c) => ["-g", c]), arq], { encoding: "utf8" });
const meta = (arq, nome) => execFileSync("mdls", ["-raw", "-name", nome, arq], { encoding: "utf8" }).trim();
let reprovadas = 0;
for (const nome of readdirSync(pasta).filter((n) => /\.(jpe?g|heic|heif|png|tiff?|dng)$/i.test(n))) {
  const arq = path.join(pasta, nome);
  const s = ler(arq, ["pixelWidth", "pixelHeight", "profile", "format"]);
  const w = Number(/pixelWidth: (\d+)/.exec(s)?.[1]), h = Number(/pixelHeight: (\d+)/.exec(s)?.[1]);
  const lado = Math.max(w, h), mp = (w * h) / 1e6, bpp = (statSync(arq).size * 8) / (w * h);
  const camera = meta(arq, "kMDItemAcquisitionMake");
  const perfil = /profile: (.+)/.exec(s)?.[1] ?? "sem perfil";
  const problemas = [];
  if (lado < Math.max(4000, 2 * moldura)) problemas.push(`lado maior ${lado} px, menos que ${Math.max(4000, 2 * moldura)}`);
  if (camera === "(null)") problemas.push("sem a marca da câmera: provável cópia de aplicativo");
  if (/jpe?g/i.test(nome) && bpp < 1.5 && mp < 4) problemas.push(`${bpp.toFixed(2)} bits por pixel em ${mp.toFixed(1)} MP: recomprimida`);
  if (problemas.length) reprovadas++;
  console.log(`${problemas.length ? "✗" : "✓"} ${nome}  ${w} × ${h} (${mp.toFixed(1)} MP)  ${perfil}  moldura até ${Math.floor(lado / 2)} px CSS` +
    (problemas.length ? `\n    ${problemas.join("\n    ")}` : ""));
}
process.exit(reprovadas ? 1 : 0);
```

### 2.6 O caso desta cliente, medido

| Medida [F, medido nesta máquina] | Valor |
|---|---|
| Lado maior | 1280 px em 21 fotos; 1600 px em 3 (16, 17 e 24) |
| Megapixels | de 1,09 a 1,71 |
| Peso | de 116 a 246 KB |
| Bits por pixel | de 0,65 a 1,31 |
| Câmera | ausente em todas (`kMDItemAcquisitionMake` = `(null)`) |
| Data gravada | 07.11.2026, 12h49min55s, igual nas 24 (EXIF e IPTC) |
| Perfil de cor | sRGB IEC61966-2.1 em todas |
| Codificação | JPEG progressivo, croma 4:2:0, a mesma tabela de quantização nas 24 |
| Qualidade estimada | por volta de 93 na escala do libjpeg; a tabela não é a padrão do libjpeg, e a estimativa é aproximada [I] |

**A leitura [I]:** um único programa gerou as 24 cópias no mesmo segundo, a partir de fontes já reduzidas. A compressão
não é o vilão; a resolução é. Para estas fotos, a única saída honesta é a da seção 3.4: pedir os originais e, até lá,
compor dentro do orçamento de moldura (640 a 800 px CSS na mesa).

---

## 3. A imagem anexada no chat do Claude

### 3.1 O que a documentação da Anthropic diz

**No modelo (o que o Claude vê)** (https://platform.claude.com/docs/en/build-with-claude/vision) [F]:
- "Each model has a maximum native image resolution, expressed as a long-edge limit and a visual-token limit. Images
  larger than either limit are downscaled before processing."
- A tabela da página: o nível de alta resolução, "Claude 4.7 and later models", com 2.576 px no lado maior e 4.784
  tokens visuais; o padrão, "All other models", com 1.568 px e 1.568 tokens.
- "When an image is downsized, Claude scales it to the largest size that fits the tier's limits while preserving its
  aspect ratio."
- "The maximum dimensions for each image are 8000x8000 px."
- O tamanho por imagem: "10 MB (base64-encoded) on the Claude API" e "10 MB on claude.ai"; até "20 for each message on
  claude.ai".
- Os formatos: "Claude supports JPEG, PNG, GIF, and WebP images". O HEIC não está na lista.
- Sobre a compressão: "this can introduce artifacts that are detrimental to model performance, especially when multiple
  compression passes are applied."

**No claude.ai** (https://support.claude.com/en/articles/8241126-upload-files-to-claude) [F]: "File size: 500MB per file",
"Up to 20 files per chat", "Image dimensions: Up to 8000x8000 pixels", e "Use images that are 1000x1000 pixels or larger".
**As duas páginas divergem** no tamanho por arquivo (10 MB na de visão, 500 MB na de ajuda) [F]. Nenhuma das duas diz se o
arquivo anexado é guardado reduzido [NV].

**No Claude Code** (https://code.claude.com/docs/en/tools-reference) [F]:
- "PNG, JPEG, GIF, and WebP files are returned as visual content that Claude can see, not as raw bytes. Claude Code
  resizes and recompresses large images to fit the model's image size limits before sending them, so Claude may see a
  downscaled version of a large screenshot."
- "If Claude misses fine pixel-level detail in a large image, ask it to crop the region you care about […] and then read
  the crop."
- "Read refuses an image file larger than 128 MB."
- A imagem entra na conversa por arrastar, por `Ctrl+V` ou pelo caminho do arquivo ("Provide an image path to Claude",
  https://code.claude.com/docs/en/common-workflows) [F]. Onde a imagem colada fica guardada, e em que tamanho, a
  documentação não diz [NV]; um relato no GitHub (anthropics/claude-code, issue 45477) afirma que a colada recebe o mesmo
  orçamento da lida, sem confirmação oficial [NV].

### 3.2 O que isso significa

1. **Redução do modelo não é redução do arquivo [I].** O limite de 2.576 px vale para o que o modelo vê, e não para o
   arquivo no disco. O `sharp`, o Chrome e a régua leem o arquivo inteiro.
2. **A imagem anexada não é um arquivo do projeto [I].** Ela é conteúdo da conversa. Para virar matéria-prima, alguém
   teria de salvá-la, e nada garante que a cópia salva seja o original.
3. **Para julgar a nitidez, o modelo precisa de recortes [I].** Uma captura de página inteira, de 2.880 × 20.000 px, chega
   ao modelo reduzida a 2.576 px no lado maior: a página inteira vira uma faixa de ~370 px de largura. Por isso o crítico
   de fora nunca viu a falta de nitidez, a 1× ou a 2×. Ele precisa da primeira tela a dpr 2 (2.880 × 1.800, que o limite
   de 4.784 tokens visuais reduz a cerca de 2.450 × 1.530, perda pequena) e de **recortes 1:1 de cada foto**, cada um
   dentro do limite do modelo: até 2.576 px no lado maior e até 4.784 tokens visuais, contados como ⌈largura ÷ 28⌉ ×
   ⌈altura ÷ 28⌉ (por exemplo, 1.920 × 1.920 ou 2.560 × 1.440) [I, a conta sobre a regra da documentação].
4. **O número 1280 não vem do Claude [I]** (seção 1).

### 3.3 A alternativa: a pasta do projeto

**O caminho certo [I]:**
1. Os originais chegam por um canal aceito (seção 2.1) e vão para `material/fotos/<sessão>/originais/`.
   - No Mac do condutor, o AirDrop cai em Transferências: basta mover para a pasta.
   - Com o Google Drive para computador ou o iCloud Drive, a pasta do projeto pode ser a pasta sincronizada.
   - O conector do Google Drive, que o kit já lista para isso (`claude/ferramental.md`, linha 130), baixa o arquivo para
     `material/`; se ele entrega os bytes sem alteração não foi verificado [NV]: a conferência da chegada decide.
2. O condutor diz o caminho ao Claude Code ("os originais estão em material/fotos/sessao-2026-11/originais").
3. O Claude Code roda a conferência (seção 2.5) antes de qualquer outra coisa, e responde com a tabela e o orçamento de
   moldura.
4. Para ver a foto, o Claude lê o arquivo (reduzido para o modelo) ou um recorte; para tratá-la, as ferramentas usam o
   arquivo inteiro.

### 3.4 O protocolo quando o condutor só puder anexar

**O que pedir, nesta ordem [I]:**
1. **O link** (Drive, iCloud, WeTransfer) em vez do anexo: o condutor baixa para a pasta em um clique, ou passa o link
   ao Claude Code quando o download é direto, sem conta.
2. **Se for mesmo só anexo:** arrastar o **arquivo** do Finder (nunca a foto da galeria do aplicativo de mensagem nem uma
   captura de tela) e dizer o caminho de origem, para o Claude Code copiar o arquivo do disco para a pasta. O anexo que
   não tem caminho no disco (o do chat do claude.ai, por exemplo) não serve de original: serve para combinar o recorte e
   a cena, enquanto o arquivo chega pelo link.
3. **Conferir na chegada:** se o arquivo salvo tiver menos de 4.000 px ou não tiver a câmera, o Claude Code avisa o
   condutor **na mesma resposta**, com a mensagem pronta da seção 2.3, antes de construir com ele. Foi o que faltou em
   07.11 (`estudos/2026-11-08-por-que-o-site-saiu-simples.md`, fator 10).

**Como melhorar a imagem recebida sem alterar a pessoa [I]:**
- **Pode:** recortar; reduzir para a moldura certa com um núcleo bom (Lanczos 3); aplicar uma nitidez leve, uma vez,
  depois da redução final; corrigir a orientação; converter o perfil de cor com conversão de verdade.
- **Não pode:**
  - ampliar a foto da pessoa por IA, nem por nenhum método que invente detalhe (pele, cílio, cabelo, dente);
  - restaurar rosto (GFPGAN, CodeFormer e afins), que redesenha os traços;
  - aplicar filtro, véu, grão ou correção de luz sobre o rosto (a regra que já existe, `esteira/19-o-padrao-atlas.md`,
    linha 203);
  - recomprimir em cascata: cada arquivo servido sai do arquivo recebido, numa geração só; nunca de um WebP já gerado.
- **E compor dentro do orçamento** (seção 2.4): a foto de 1280 px vai em molduras de até 640 a 800 px CSS na mesa; a
  escala da cena vem do repertório (seção 6) e da tipografia.

**Quando a ampliação por IA é aceitável [I]:**

| Material | Ampliação por IA |
|---|---|
| A foto do cliente, da pessoa dele, da equipe | **Nunca.** A ampliação inventa detalhe, e a diretriz manda a foto do cliente quase não se alterar |
| O lugar do cliente (o consultório, a fachada) | **Nunca** como prova: "a foto é conferida na porta" (`esteira/08`, seção 2.1). Um detalhe de fundo desfocado, sem pessoa e sem informação, pode, com registro |
| O logotipo | Nunca: o logotipo se vetoriza (o projeto já fez, `decisoes.md`, 05.11.2026) |
| Textura, papel, tecido, madeira, folha, luz, céu, água | **Pode**, livremente, com registro em `decisoes.md` |
| Foto de banco de objeto, alimento inteiro, ambiente sem pessoa | **Pode**, com registro |
| Foto de banco com pessoa | Não no rosto: a ampliação redesenha os traços de uma pessoa real. Pode a cena em que ninguém é identificável (de costas, fora de foco, ao longe) |
| Captura de tela, gráfico, texto | Não: a IA inventa letras; refaça em vetor |

---

## 4. O tratamento

### 4.1 Uma geração só, e a redução certa

**A regra [I]:** cada arquivo servido sai do original recebido, numa operação: recorte, redução, nitidez e codificação.
Nunca de um intermediário com perda. O preparo atual do kit redesenha a foto num canvas do Chrome, num passo só, e grava
WebP a 0,82 (`base/ferramentas/preparar-fotos.mjs`, linhas 69 a 71) [F]. O projeto já descobriu, na rodada 19b, que
precisava reduzir em etapas e subir a qualidade para 0,92 (`components/foto.tsx`, linhas 19 e 20) [F].

**A ferramenta proposta: o `sharp`** (libvips), que a diretriz agora permite acrescentar à lista aprovada. A redução do
libvips filtra antes de amostrar, e a redução num passo só sai certa; a redução em etapas (até 2× por etapa) só é preciso
no canvas [I]. As opções exatas do `sharp` e as licenças estão na seção 4.7.

### 4.2 A nitidez

**A regra [I]:**
- uma vez, depois da redução final, nunca antes;
- leve (um raio pequeno, abaixo de 1 px, e intensidade baixa), porque a redução de 6.000 para 1.440 px já concentra o
  detalhe;
- nunca sobre uma foto ampliada (acentua o defeito) nem sobre o véu ou o grão;
- conferida no recorte 1:1 a dpr 2: o sinal de excesso é o halo claro na borda do cabelo, do brinco e dos óculos.

**A medida:** a variância do laplaciano, que o diagnóstico usou (de 2,5 a 11 nas fotos ampliadas; de 129 a 181 nas que
aparecem a menos de 1×) [F, no diagnóstico], compara versões do mesmo recorte. Não há limiar universal: ela serve para
mostrar a perda e o excesso, lado a lado [I].

### 4.3 O perfil de cor

**Os fatos:** o WebKit corrige a cor de toda imagem e assume sRGB na imagem sem perfil (https://webkit.org/blog/6682/improving-color-on-the-web/)
[F]; o Firefox "applies color management to tagged media and defaults to sRGB for untagged media"
(https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/browserSettings/colorManagement) [F]; o
comportamento do Chrome com imagens P3 em telas de gama larga não foi encontrado em página oficial [NV].

**A regra [I]:**
- **O padrão:** converter para sRGB, com conversão de verdade (o perfil de origem lido), e embutir o perfil sRGB ou
  deixar sem perfil (o navegador assume sRGB).
- **A opção:** manter o Display P3, com o perfil embutido, nas fotos em que a gama larga se vê (a luz, a cor da comida,
  o verde das folhas). Nunca tirar o perfil sem converter: o P3 lido como sRGB perde saturação.
- **O preparo atual converte sem dizer [I]:** o canvas do Chrome desenha no espaço sRGB e exporta sem perfil; o resultado
  é aceitável, mas sem controle.

### 4.4 AVIF e WebP de qualidade alta

**A regra [I]:**
- **Os dois formatos,** AVIF primeiro e WebP de reserva, no `<picture>`; o JPEG só no cartão de compartilhamento (a regra
  que já existe, `esteira/15-desempenho.md`, linha 423). O AVIF tem suporte completo desde o Safari 16.4, o Chrome 85 e o
  Firefox 93, com 96,69% dos navegadores em uso (os dados do caniuse, atualizados em 05.11.2026,
  https://github.com/Fyrd/caniuse/blob/main/features-json/avif.json) [F].
- **O croma inteiro no AVIF:** o padrão do `sharp` já é '4:4:4' [F, seção 4.7.1]; ele guarda a cor do detalhe fino (o
  lima sobre o oliva, o fio de cabelo) [I]. No WebP, o `smartSubsample` [F] faz papel parecido.
- **A qualidade não é um número fixo.** É a menor que passa numa medida perceptiva contra a referência (o original
  reduzido ao mesmo tamanho, sem perda). A medida proposta é o SSIMULACRA 2, cuja escala, pelo próprio autor, diz: "80 =
  very high quality. Distortion not noticeable by an average observer in a side-by-side comparison"; "85 = excellent
  quality. Distortion not noticeable by an average observer in the condition of in-place comparison"; "90 = visually
  lossless" (https://github.com/cloudinary/ssimulacra2, licença BSD-3-Clause) [F].
- **Os limiares propostos [I]:** 85 ou mais nas fotos do cliente e em toda foto de primeira tela; 80 ou mais nas
  texturas e nos fundos.
- **A instalação do SSIMULACRA 2:** o README só dá a compilação a partir do código (cmake e ninja) e um script que a faz a
  partir do libjxl [F]; nenhum pacote do Homebrew foi verificado [NV]. Até instalado, a conferência é visual, no recorte
  1:1 a dpr 2, lado a lado com a referência.

### 4.5 O `srcset` por densidade

**A regra [I]:**
- **Fotos de largura fluida** (a sangria, a coluna): descritores `w` e um `sizes` honesto, com as larguras geradas pela
  moldura em px CSS × 1, × 2 e × 3 (a de × 3, só quando o original alcança). Exemplo, moldura de 720 px CSS na mesa e
  100vw no celular: 720, 1080, 1170 (390 × 3), 1440 e, se houver, 2160.
- **Fotos de tamanho fixo** (o miniretrato, o ícone fotográfico): descritores `x` (`1x`, `2x`, `3x`).
- **O `sizes` diz a largura desenhada, em cada faixa,** e se confere pelo portão (seção 5): o portão separa o `sizes`
  mentiroso do arquivo insuficiente.
- **A densidade 3 não é obrigatória** (seção 5.2): a 3×, o arquivo de 2× passa com aviso.
- **Como o navegador escolhe [F]:** a especificação manda tomar "the first image source in candidates whose associated
  pixel density is greater than or equal to devicePixelRatio, if there is one; otherwise the last image source in
  candidates", e permite usar uma imagem de densidade maior já em cache (https://html.spec.whatwg.org/multipage/images.html);
  com descritores `w`, "The width descriptor is divided by the source size given in the `sizes` attribute to calculate the
  effective pixel density" (https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img).
- **A armadilha do `object-fit: cover` [I]:** quando a proporção da caixa difere da proporção da foto, a foto desenhada é
  mais larga (ou mais alta) que a caixa. O `sizes` igual à largura da caixa pede pixels de menos. O certo é declarar a
  largura desenhada: na foto em pé dentro de uma faixa baixa e larga, ela é a altura da faixa × a proporção da foto quando
  essa conta passa da largura da faixa. O portão acusa o caso como "o `sizes` mente".

**Um fato medido, que o portão precisa conhecer [F, medido no Chrome 156 nesta máquina]:** com `srcset` de descritores
`w`, o `naturalWidth` da `<img>` **vem dividido pela densidade escolhida**. Numa caixa de 600 px CSS com
`sizes="600px"` e arquivos de 600, 1200 e 1800 px, o Chrome escolheu o de 600 a dpr 1, o de 1200 a dpr 2 e o de 1800 a
dpr 3, e o `naturalWidth` deu 600 nos três. O MDN confirma o princípio: "returns the intrinsic (natural),
density-corrected width of the image in CSS pixels" (https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/naturalWidth)
[F]. Os pixels do arquivo só se leem abrindo o `currentSrc` numa imagem nova, sem `srcset`.

### 4.6 A decodificação sem travar a rolagem

**O histórico do projeto [F, `components/foto.tsx`, linhas 17 a 19]:** em 04.11.2026, "decodificar a maior no meio da
rolagem do celular parava a tela", e o celular passou a receber só a menor; em 08.11.2026, a regra foi "medida de novo
pela régua dos quadros no celular 4×, com `decoding="async"` e `loading="lazy"` fora da primeira tela". O resultado dessa
medição não foi encontrado no `registros/lapidacao.md` [NV].

**Os fatos [F]:**
- `decoding="async"`: "In practice, `async` means that the next paint does not wait for the image to decode"; o
  `decode()` "returns a Promise that resolves once the image is decoded and is safe to be appended to the DOM" (MDN,
  https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decode).
- No Chromium, "Each decode receives its own dependent task in the task graph", e "image decoding can proceed in parallel
  on other threads" (https://chromium.googlesource.com/chromium/src/+/HEAD/docs/how_cc_works.md).
- O `content-visibility` "enables the user agent to skip an element's rendering work (including layout and painting)
  until it is needed" (MDN).

**A regra [I]:**
1. Fora da primeira tela: `loading="lazy"` e `decoding="async"` (a regra que já existe).
2. **A revelação espera a decodificação:** a ilha que revela a foto chama `img.decode()` e só então anima. A animação
   nunca começa sobre a foto ainda por decodificar.
3. **Nada que repinte a foto a cada quadro:** filtro, `backdrop-filter`, máscara animada ou `mix-blend-mode` sobre uma
   foto grande durante a rolagem (as causas medidas no kit, `esteira/15-desempenho.md`, seções 5.15 a 5.19).
4. **A prova é a régua dos quadros** (celular 4×, dpr 3), com os arquivos grandes servidos. O desempenho não ganha da
   imagem por regra; ganha só quando a medida mostra o travamento, e então se corrige a causa (a revelação, o filtro), e
   não a resolução.

### 4.7 A ampliação por IA e as ferramentas de tratamento

#### 4.7.1 O preparo: o `sharp` e as ferramentas de linha de comando

**O `sharp`** (v0.35.5, de 27.09.2026, licença Apache-2.0, binário pronto para "macOS ARM64") [F]. O que importa, citado
da documentação (https://sharp.pixelplumbing.com/api-output, /api-resize e /api-operation, na versão 0.35.5) [F]:
- **Os metadados e a cor, por padrão:** "The default behaviour, when `keepMetadata` is not used, is to convert to the
  device-independent sRGB colour space and strip all metadata, including the removal of any ICC profile." É o padrão certo
  para o site: tira a localização e converte a cor de verdade.
- **O P3, quando a direção pedir:** `withIccProfile(icc)`, "Transform using an ICC profile and attach to the output
  image", com os perfis embutidos `srgb`, `p3` e `cmyk`.
- **A redução:** "`lanczos3`: Use a Lanczos kernel with `a=3` (the default)". Ao ampliar, "these kernels map to `nearest`,
  `linear` and `cubic` interpolators": o `sharp` não amplia bem, e não deve ampliar.
- **A nitidez:** "When used without parameters, performs a fast, mild sharpen… When a `sigma` is provided, performs a
  slower, more accurate sharpen of the L channel in the LAB colour space."
- **O AVIF:** `quality` padrão 50; `effort` de 0 a 9, padrão 4; `chromaSubsampling` padrão '4:4:4' ("set to '4:2:0' to
  use chroma subsampling"); `bitdepth` 8, 10 ou 12; `tune` 'auto', 'iq', 'psnr' ou 'ssim'.
- **O WebP:** `quality` padrão 80; `smartSubsample`, "use high quality chroma subsampling", padrão desligado; `effort` de
  0 a 6, padrão 4.
- **O HEIC:** não foi verificado se o binário pronto do `sharp` abre o HEIC (HEVC) [NV]. O caminho seguro é o `sips`,
  sem perda, para TIFF (seção 2.2).

**O preparo proposto, em código [I]** (a base do `preparar-fotos` novo; os números de qualidade são o ponto de partida, e
a medida da seção 4.4 decide):

```js
// Uma geração só: do original ao arquivo servido. Nunca de um WebP ou AVIF já gerado.
import sharp from "sharp";

export async function preparar(original, saida, { largura, recorte, qualidade = { avif: 62, webp: 88 }, p3 = false }) {
  const base = sharp(original, { failOn: "error" })
    .rotate() // aplica a orientação gravada antes de recortar; os metadados saem no fim
    .extract(recorte) // { left, top, width, height }, nos pixels do original
    .resize({ width: largura, kernel: "lanczos3", withoutEnlargement: true }) // nunca amplia a foto do cliente
    .sharpen({ sigma: 0.5 }); // leve, uma vez, depois da redução
  const cor = p3 ? (s) => s.withIccProfile("p3") : (s) => s; // padrão: sRGB, sem metadados
  await cor(base.clone()).avif({ quality: qualidade.avif, effort: 6, chromaSubsampling: "4:4:4" }).toFile(`${saida}.avif`);
  await cor(base.clone()).webp({ quality: qualidade.webp, effort: 6, smartSubsample: true }).toFile(`${saida}.webp`);
}
```

**As ferramentas de linha de comando** (para conferir, comparar e tratar fora do Node) [F]:

| Ferramenta | Instalação | Licença | Para quê |
|---|---|---|---|
| libvips | `brew install vips` ("That will install vips with most optional add-ons included", https://www.libvips.org/install.html) | LGPL-2.1-or-later | O motor do `sharp`, pela linha de comando |
| avifenc (libavif) | `brew install libavif` | BSD-2-Clause | AVIF à mão: `-q` de 0 a 100, padrão 60; `-s` de 0 a 10, padrão 6; `-y` "auto defaults to 444" |
| cwebp (libwebp) | `brew install webp` (já instalado nesta máquina: 1.6.0 [F, medido]) | [NV: não conferida] | WebP à mão: `-q` padrão 75; `-sharp_yuv`; `-metadata` padrão "none" |
| exiftool | `brew install exiftool` | Perl (Artistic/GPL) [NV: a licença não foi conferida] | A conferência do recebimento (seção 2.5) |
| ImageMagick | `brew install imagemagick` (https://imagemagick.org/download/) | Licença própria do ImageMagick [NV: não conferida] | Recortes e comparações rápidas |
| SSIMULACRA 2 | Compilação a partir do código (https://github.com/cloudinary/ssimulacra2) | BSD-3-Clause | A medida da qualidade (seção 4.4) |

#### 4.7.2 A ampliação por IA

**Os fatos, ferramenta por ferramenta** (lidos nos repositórios e nas páginas oficiais em 08.11.2026) [F]:

| Ferramenta | O que faz bem | Licença do código | Licença dos modelos | Apple Silicon | Instalação | Última versão |
|---|---|---|---|---|---|---|
| **Real-ESRGAN** (xinntao/Real-ESRGAN) | "Practical Algorithms for General Image/Video Restoration"; o modelo `RealESRGAN_x4plus` (geral) e o `x4plus_anime_6B`, "optimized for anime" | BSD-3-Clause | Sem licença separada; os pesos estão nas versões do próprio repositório | O binário de macOS do `realesrgan-ncnn-vulkan` é universal (x86_64 e arm64) | Sem fórmula no Homebrew; o zip portátil: https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesrgan-ncnn-vulkan-20220424-macos.zip | v0.3.0, 20.09.2022 |
| **realesrgan-ncnn-vulkan** (a linha de comando) | O mesmo motor, rápido, pela GPU | MIT | Os do Real-ESRGAN | Universal | O mesmo zip | — |
| **Upscayl** (upscayl/upscayl) | O aplicativo de janela sobre o Real-ESRGAN: "uses AI models to enhance your images by guessing what the details could be" | AGPL-3.0 | Mistas: o próprio aplicativo marca "Remacri (Non-Commercial)", "Ultramix (Non-Commercial)" e "Ultrasharp (Non-Commercial)"; o "High Fidelity" é o HFA2k (CC-BY-4.0, "4x anime image upscaler"); o Standard, o Lite e o Digital Art sem licença declarada [NV] | Sim ("MacOS 12 and later") | `brew install --cask upscayl` | 2.15.0, 25.12.2024 (o repositório recebeu commit em 05.10.2026) |
| **waifu2x** (nagadomi) e **waifu2x-ncnn-vulkan** (nihui) | "Image Super-Resolution for Anime-style art… And it supports photo"; o desenvolvimento passou ao nunif | MIT | — | "Runs fast on Intel / AMD / NVIDIA / Apple-Silicon with Vulkan API" | O zip da versão (sem Homebrew) | 20250915 (o ncnn-vulkan) |
| **chaiNNer** | Um editor de cadeias de tratamento que roda qualquer modelo (PyTorch, ONNX, NCNN) | GPL-3.0 | Os do modelo escolhido | "Apple Silicon Macs are supported with PyTorch MPS acceleration" | `chaiNNer-0.26.1-macos-universal.dmg`, na página de versões (o cask do Homebrew está atrasado, 0.25.1) | 0.26.1, 27.10.2026 |
| **SwinIR / HAT** | Código de pesquisa; o HAT: "Real_HAT_GAN_SRx4 would have better fidelity" | Apache-2.0 | Sem licença separada encontrada | Não declarado [NV] | PyTorch, à mão | 2021 / 2024 |
| **4xNomos8kSCHAT-L** (modelo da comunidade, arquitetura HAT) | "4x photo upscaler" | — | CC-BY-4.0 (pelo OpenModelDB) | Pelo chaiNNer | Pelo chaiNNer | — |
| **4x-UltraSharp, UltraSharpV2, Remacri** | Populares | — | **CC-BY-NC-SA-4.0: não comercial** | — | — | — |
| **SUPIR** | Restauração generativa | **"Any commercial use… is strictly prohibited"**, inclusive "image… enhancement… for clients" | Idem | — | — | — |
| **Topaz Gigapixel** | Comercial; "Wonder models are generative" | Proprietária, por assinatura ("If the subscription is cancelled, access to the app is revoked") | — | "supports local GPU rendering on Apple Silicon" | Pela Topaz, **com conta** ("Sign in with the email address used at checkout") | — |
| **Pixelmator Pro** | "a machine learning-powered scaling algorithm" | Proprietária: US$ 49,99 ou na assinatura Apple Creator Studio | — | Sim (macOS 26) | App Store | — |
| **Adobe Camera Raw, Super Resolution** | [NV]: a página da Adobe recusou o acesso | Proprietária, com conta | — | — | — | — |
| **GFPGAN, CodeFormer** (restauração de rosto) | O GFPGAN lista como fraqueza "✗ have a slight change on identity"; o CodeFormer: "larger w yields a higher-fidelity result" | GFPGAN: Apache-2.0 com partes não comerciais (StyleGAN2, DFDNet); CodeFormer: "S-Lab License 1.0… for non-commercial purpose" | — | — | — | **Nunca** nesta esteira |

**As comparações:** os desafios acadêmicos de 2025 e 2026 (NTIRE 2025, https://arxiv.org/abs/2504.14582; NTIRE 2026,
https://arxiv.org/abs/2604.17306) medem modelos de pesquisa, não as ferramentas de uso; nenhuma comparação confiável das
ferramentas de uso foi encontrada [F: a busca; o resto eram páginas de venda].

**A escolha [I]:**
1. **Para material de repertório (textura, objeto, ambiente), o padrão é o `realesrgan-ncnn-vulkan` com o modelo
   `realesrgan-x4plus`:** código MIT, pesos do repositório BSD-3-Clause, binário universal, sem conta e sem rede. Cuidado
   medido pelo agente: o modelo padrão da linha de comando é o de anime (`realesr-animevideov3`); passe `-n
   realesrgan-x4plus`. Depois, o `sharp` reduz ao tamanho de uso: amplia-se 4× e reduz-se ao que a moldura pede.
2. **Para quem prefere janela, o Upscayl**, só com o modelo cuja licença permite o uso comercial. Os três marcados
   "Non-Commercial" ficam de fora; os sem licença declarada, também, até a licença aparecer.
3. **Para a melhor qualidade em foto, o chaiNNer com o 4xNomos8kSCHAT-L** (CC-BY-4.0: o crédito ao autor do modelo vai
   no `registros/licencas-de-imagem.md`) [I: não comparado nesta máquina].
4. **Fora da esteira:** SUPIR, os modelos CC-BY-NC, o CodeFormer e o GFPGAN (licença); o Topaz e a Adobe (exigem conta e
   assinatura; a diretriz só admite ferramenta de conta pública, e elas não são).

**A instalação, no macOS com Apple Silicon [F, pelos caminhos oficiais; I, a pasta]:**

```bash
# Upscayl (janela):
brew install --cask upscayl

# Real-ESRGAN pela linha de comando: o zip numa pasta própria, fora do projeto, e o caminho passado por argumento.
mkdir -p ~/Ferramentas/realesrgan && cd ~/Ferramentas/realesrgan
curl -LO https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesrgan-ncnn-vulkan-20220424-macos.zip
unzip realesrgan-ncnn-vulkan-20220424-macos.zip
# O uso (de qualquer pasta):
~/Ferramentas/realesrgan/realesrgan-ncnn-vulkan -i textura.png -o textura-4x.png -n realesrgan-x4plus
```

O macOS pode bloquear o binário baixado na primeira execução; a liberação se faz em Ajustes do Sistema → Privacidade e
Segurança [I: não testado aqui, porque o binário não foi rodado].

**Quando não usar [I]:**
- na foto do cliente, da pessoa dele, da equipe, e no lugar dele como prova (seção 3.4);
- em texto, número, logotipo, gráfico, mapa (a IA inventa letras e traços);
- quando a foto vai aparecer abaixo de 1× de qualquer jeito (não há o que ganhar);
- para "consertar" compressão pesada de uma foto de pessoa: o resultado é cera, o que o diagnóstico já viu.

**O registro:** cada imagem ampliada leva uma linha em `decisoes.md` (a ferramenta, a versão, o modelo, o fator) e a marca
"ampliada por IA" no `registros/licencas-de-imagem.md`.

---

## 5. O portão de imagem

### 5.1 A medida

**A ampliação efetiva** de uma foto é quantos pixels de tela cada pixel do arquivo servido ocupa [I]:

- `s` = a escala do arquivo para a caixa, em px CSS por pixel do arquivo, pelo `object-fit`:
  - `cover` (e o `fill`, pelo eixo maior): `max(caixa.largura ÷ arquivo.largura, caixa.altura ÷ arquivo.altura)`;
  - `contain`: o `min` das duas razões; `scale-down`: `min(1, contain)`;
  - `none`: `img.naturalWidth ÷ arquivo.largura` (a imagem é desenhada no tamanho natural corrigido pela densidade);
- `A(dpr) = s × dpr`: os pixels de tela por pixel do arquivo. `A ≤ 1` não amplia; `A = 2` estica cada pixel do arquivo
  em dois de tela.

Os números do diagnóstico (2,25× na capa da mesa Retina; 1,98× no celular a dpr 3) [F, no diagnóstico] são esta medida.

### 5.2 O limite

**A densidade-alvo [I]:** `D = min(dpr, 2)`. A régua mede `A_alvo = s × D`.
- **Falha:** `A_alvo > 1,25`, em qualquer perfil. A foto aparece com menos de 80% dos pixels, em cada eixo, que a tela
  de densidade 2 pede. A 1440 px CSS, é o arquivo de menos de 2.304 px numa sangria.
- **Aviso:** `1,0 < A_alvo ≤ 1,25`: a foto passa, mas não está no ponto.
- **A dpr 3, aviso** quando `A(3) > 1,5`, isto é, quando o arquivo tem menos de 2× a caixa.
- **Exceção declarada:** o elemento com `data-ampliacao-livre`, e o motivo escrito no `decisoes.md` (o fundo desfocado de
  propósito, a textura macia). A foto do cliente nunca leva a exceção.

**Por que 2 e não 3:** o arquivo de 3× tem 2,25 vezes os pixels do de 2× [I, a conta]. O Twitter limitou as imagens a 2×
em 2019 e relatou que elas passaram a carregar "roughly 33% faster while using 1/3rd less data" nos aparelhos de densidade
alta; o texto original recusou o acesso, e a frase vem de uma citação de terceiro
(https://www.andreaverlicchi.eu/blog/capping-image-fidelity-2x-minimize-loading-time/) [NV: só fonte secundária]. Que o
olho quase não veja a diferença a 3× é inferência, não medida [I]. Por isso, a 3× o portão avisa e não reprova; o kit pode
subir o alvo para 3 quando quiser, sem mudar a medida.

**Por que 1,25 [I]:** é o critério que o próprio projeto usou ("~1,25× o tamanho nativo", `components/foto.tsx`, linha 9),
agora sobre a densidade certa. O erro do projeto não foi o número, foi medir a dpr 1.

### 5.3 Como medir no Playwright

1. **Os perfis:** mesa 1440 × 900 a dpr 1 e a dpr 2; mesa larga 1920 × 1080 a dpr 1; celular 390 × 844 a dpr 2 e a dpr 3,
   com toque. Cada um num contexto novo (o navegador escolhe o candidato do `srcset` uma vez e reaproveita o cache).
2. **Com movimento reduzido:** a foto em repouso, sem a escala da revelação.
3. **Rolar a página inteira**, em passos de 80% da altura, esperando cada `img.complete`, para as preguiçosas chegarem;
   voltar ao topo.
4. **Para cada `<img>` desenhada** (caixa maior que 2 px e visível; o vetor, SVG, fica de fora):
   - a caixa: `getBoundingClientRect()` (já inclui a transformação);
   - o `object-fit`: `getComputedStyle(img).objectFit`;
   - os pixels do arquivo: `new Image()` com `src = img.currentSrc`, `await decode()`, e o `naturalWidth` e o
     `naturalHeight` dela (seção 4.5: o da própria `<img>` vem corrigido pela densidade);
   - os candidatos: o `srcset` da `<img>` e das `<source>` do `<picture>`.
5. **O diagnóstico de cada reprovação:**
   - **o `sizes` mente:** havia candidato maior no `srcset`, e o navegador não o escolheu → corrigir o `sizes`;
   - **falta arquivo:** o maior candidato já foi servido → gerar a largura que falta, se o original tem;
   - **falta original:** o original não tem os pixels → reduzir a moldura (seção 2.4) ou pedir o original.
6. **As imagens de fundo** (`background-image` com `cover`): a mesma conta, com a caixa do elemento; o `image-set()` e o
   `canvas`, conferência à mão.

### 5.4 O esboço da ferramenta

`qualidade/regua/ampliacao.mjs` (nova; o `portar-regua` a copia com o resto):

```js
// ferramentas/regua/ampliacao.mjs — o portão de imagem (producao/qualidade/02-regua.md, seção 13): a ampliação efetiva
// de cada foto, em cinco perfis de tela. A conta: A = s × min(dpr, 2), com s pela caixa e pelo object-fit.
// Uso: node ferramentas/regua/ampliacao.mjs --base=http://localhost:3000 --pagina=/ --pagina=/a-consulta
import { chromium } from "playwright";
import { writeFile, mkdir } from "node:fs/promises";

const args = process.argv.slice(2);
const base = args.find((a) => a.startsWith("--base="))?.slice(7) ?? "http://localhost:3000";
const paginas = args.filter((a) => a.startsWith("--pagina=")).map((a) => a.slice(9));
const PERFIS = [
  { nome: "mesa-1x", viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  { nome: "mesa-2x", viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 },
  { nome: "mesa-larga-1x", viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 },
  { nome: "celular-2x", viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  { nome: "celular-3x", viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
];
const FALHA = 1.25, AVISO = 1.0, AVISO_3X = 1.5;

async function medirPagina(pagina) {
  await pagina.evaluate(async () => {
    const passo = innerHeight * 0.8;
    for (let y = 0; y < document.documentElement.scrollHeight; y += passo) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 150));
    }
    await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
    scrollTo(0, 0);
  });
  return pagina.evaluate(async () => {
    const dpr = devicePixelRatio, saida = [];
    const larguras = (srcset) => (srcset || "").split(",").map((c) => Number(/\s(\d+)w\s*$/.exec(c.trim())?.[1] ?? 0)).filter(Boolean);
    for (const img of document.images) {
      const cx = img.getBoundingClientRect(), estilo = getComputedStyle(img);
      if (cx.width < 2 || cx.height < 2 || !img.currentSrc || estilo.visibility === "hidden") continue;
      if (/\.svg(\?|$)/i.test(img.currentSrc) || img.currentSrc.startsWith("data:image/svg")) continue;
      const arquivo = new Image();
      arquivo.src = img.currentSrc;
      try { await arquivo.decode(); } catch { continue; }
      const W = arquivo.naturalWidth, H = arquivo.naturalHeight, fit = estilo.objectFit;
      const sx = cx.width / W, sy = cx.height / H;
      const s = fit === "contain" ? Math.min(sx, sy)
        : fit === "scale-down" ? Math.min(1, Math.min(sx, sy))
        : fit === "none" ? img.naturalWidth / W
        : Math.max(sx, sy); // cover e fill
      const fontes = [img, ...(img.parentElement?.tagName === "PICTURE" ? img.parentElement.querySelectorAll("source") : [])];
      const maior = Math.max(0, ...fontes.flatMap((f) => larguras(f.srcset)));
      saida.push({
        alt: img.alt.slice(0, 60), src: new URL(img.currentSrc).pathname, arquivo: [W, H],
        caixa: [Math.round(cx.width), Math.round(cx.height)], fit, dpr,
        A: +(s * dpr).toFixed(3), alvo: +(s * Math.min(dpr, 2)).toFixed(3),
        livre: Boolean(img.closest("[data-ampliacao-livre]")), maiorCandidato: maior,
      });
    }
    return saida;
  });
}

const navegador = await chromium.launch({ channel: "chrome" });
const relatorio = [];
let falhas = 0;
try {
  for (const caminho of paginas) {
    for (const perfil of PERFIS) {
      const { nome, ...opcoes } = perfil;
      const contexto = await navegador.newContext({ ...opcoes, reducedMotion: "reduce" });
      const pagina = await contexto.newPage();
      await pagina.goto(base + caminho, { waitUntil: "networkidle" });
      for (const m of await medirPagina(pagina)) {
        if (m.livre) continue;
        const causa = m.maiorCandidato > m.arquivo[0] * 1.05 ? "o sizes mente (há candidato maior)" : "falta arquivo ou original";
        const classe = m.alvo > FALHA ? "falha" : m.alvo > AVISO || (m.dpr === 3 && m.A > AVISO_3X) ? "aviso" : "ok";
        if (classe === "falha") falhas++;
        if (classe !== "ok") console.log(`${classe === "falha" ? "✗" : "!"} ${caminho} ${nome} ${m.src} ${m.arquivo.join("×")} → ${m.caixa.join("×")} (${m.fit}): ${m.A}× a dpr ${m.dpr}, ${m.alvo}× no alvo; ${causa}`);
        relatorio.push({ caminho, perfil: nome, classe, ...m });
      }
      await contexto.close();
    }
  }
} finally {
  await navegador.close();
}
await mkdir(".regua", { recursive: true });
await writeFile(".regua/ampliacao.json", JSON.stringify(relatorio, null, 2));
console.log(falhas ? `REPROVA: ${falhas} foto(s) acima de ${FALHA}× no alvo` : "APROVA");
process.exit(falhas ? 1 : 0);
```

**O que o esboço já provou e o que falta:**
- **Rodou [F, medido nesta máquina]:** numa página sintética servida em `localhost`, com uma foto certa (caixa de 300 ×
  200 px CSS, `srcset` de 600w e 1200w, `sizes="300px"`) e uma esticada (arquivo de 600 × 400 numa faixa de 100% × 400
  px, `cover`), a certa passou nos cinco perfis, e a esticada reprovou nos cinco: 2,4× na mesa a dpr 1, 4,8× a dpr 2,
  3,2× na mesa larga, 2× no celular a dpr 2 e 3× a dpr 3 (2× no alvo). A saída foi 1 ("REPROVA").
- **Falta [I]:** rodar num site inteiro e calibrar nos sites de exemplo e neste site (seção 10 da régua); o caso "o
  `sizes` mente" não foi exercitado; as imagens de fundo; o seletor legível em vez do `alt`.

### 5.5 Onde o portão entra

- **Na régua:** a seção 13, "A régua da imagem", rodada à parte, como a régua dos quadros (o texto está na seção 9, M28).
- **Na porta do rascunho e na de publicação:** a falha reprova.
- **No crítico de fora:** a primeira tela a dpr 2 e os recortes 1:1 das fotos, em PNG (seção 3.2, item 3; M29).
- **Na direção de arte:** o orçamento de moldura (seção 2.4) antes do leiaute, para que a régua nunca seja a primeira a
  saber.

---

## 6. O repertório: fotos de banco e mockups

### 6.1 Como o banco entra na esteira

**O princípio [I]:** o banco é **repertório da direção de arte**, nunca **prova do cliente**. A foto de banco pode dar a
luz, a textura, o objeto, a atmosfera, o movimento de fundo; nunca pode dizer "este é o consultório", "esta é a equipe",
"este é o paciente", "este é o prato servido", "este é o resultado".

**Pode [I]:**
- textura e superfície: papel, linho, madeira, pedra, folha, água, luz de janela, sombra de planta;
- objeto e natureza-morta: alimento inteiro, louça, caderno, planta, a mesa posta sem gente;
- ambiente sem pessoa identificável e sem se passar pelo lugar do cliente: o céu, a cidade ao longe, a feira, a horta;
- vídeo de fundo curto, sem som, com pausa e pôster (a regra de acessibilidade que já existe, `esteira/08`, seção 9);
- tratamento livre: recorte, cor na paleta, grão, duotônico, desfoque, ampliação por IA (seção 3.4).

**Não pode (as regras legais e de honestidade, que ficam):**
- **no lugar do que o conselho veda:** na nutrição, nenhum corpo, nenhum antes e depois, nenhum prato de "resultado"
  (CFN 599/2018, art. 58; CFN 856/2026, art. 69, citados em `esteira/08`, seções 2.1 e 4); na advocacia, nenhum escritório;
  na saúde, nenhum paciente;
- **apresentado como do cliente:** o lugar, a equipe, o trabalho, o prato do restaurante (o kit já cita o CDC, art. 37,
  em `esteira/nichos/restaurante.md`);
- **pessoa que se passe por cliente, equipe ou paciente**, nem pessoa em contexto que a ofenda (as licenças vedam; seção
  6.3);
- **marca de terceiro visível** (a regra do `identidade.md` do projeto, que já recorta o rótulo do uísque);
- **por pedido externo:** o arquivo é baixado e hospedado no próprio domínio, nunca apontado por URL do banco (a regra de
  privacidade que já existe, `componentes/inventario/blocos-e-primitivos.md`, linha 72);
- **sem licença registrada:** cada arquivo de terceiro tem uma linha em `registros/licencas-de-imagem.md` (o arquivo, o
  banco, o autor, a URL da página do item, a licença com a URL dela, a data do download e uma cópia em PDF da página da
  licença naquele dia).

### 6.2 O cuidado para não parecer genérico

**A marca de IA I1 continua valendo para o banco cru** (`esteira/11-anti-ia.md`, linha 387): a foto que serviria a
qualquer negócio. O que a evita [I]:
1. **Nunca a primeira página da busca, nem o clichê do ramo.** Na nutrição: a mulher sorrindo com a salada, a fita
   métrica, a balança, o prato dividido, o copo de suco verde.
2. **Buscar pelo mundo da marca, não pelo ramo:** as palavras da direção de arte ("folha contra a luz", "linho cru",
   "mesa de madeira de cima", "luz de janela de manhã"), e não "nutrição saudável".
3. **Preferir o detalhe ao plano geral:** o macro (a textura do papel, a nervura da folha) não tem assunto genérico e
   aceita qualquer escala de sangria.
4. **Tratar sempre:** a cor na paleta (o oliva, o creme, o lima da Andreia), a mesma temperatura de luz das fotos dela, o
   recorte que serve à composição. O tratamento vai no repertório, nunca sobre as fotos dela para "igualar" (o rosto sem
   filtro, `esteira/19-o-padrao-atlas.md`, linha 203). A foto de banco sem tratamento é a que denuncia.
5. **Conferir quanto a foto já circula:** uma busca reversa (Google Lens, TinEye) da foto de banco, que não é dado da
   cliente; se ela aparece em dezenas de sites do ramo, sai.
6. **Uma família por site:** as fotos de banco de um site vêm de uma sessão só, ou de um autor só, quando possível: a
   mesma luz, a mesma lente.
7. **O crítico de fora pergunta:** "alguma imagem serviria a outro negócio do mesmo ramo?".

### 6.3 Os bancos de imagem e de vídeo

**Três mudanças de 2026 que a lista do pedido não previa [F]:**
- **O Videvo** não existe mais como site: videvo.net redireciona para freepik.com/videos.
- **O Freepik** passou a Magnific: as páginas legais e a documentação redirecionam para magnific.com. A data da mudança
  (28.04.2026) só aparece na imprensa [NV].
- **O Reshot** foi encerrado: "Reshot will be retired in January 2026. After that date, assets will no longer be available
  for download"; o que foi baixado antes continua "covered under Reshot's original free commercial license"
  (https://elements.envato.com/learn/reshot-retiring).

| Banco | O que oferece | Licença para o site de um cliente | API | Sem conta | Resolução típica | Uso na esteira |
|---|---|---|---|---|---|---|
| **Pexels** | Fotos e vídeos | "Attribution is not required." Vedado: "Identifiable people may not appear in a bad light or in a way that is offensive"; "Don't sell unaltered copies"; "Don't imply endorsement of your product by people or brands on the imagery" (https://www.pexels.com/license/). Sem garantia de autorização: "We do not warrant that any consents or licenses have been obtained in relation to any Content" (https://www.pexels.com/terms-of-service/, de 20.10.2026). **Na saúde:** vedado retratar alguém "as suffering from, or medicating for, a physical or mental ailment" | Com chave, grátis, 200 pedidos por hora e 20.000 por mês; pede um vínculo ao Pexels e o crédito ao fotógrafo "when possible"; não trata de hospedar a cópia (https://www.pexels.com/api/documentation/) | Sim: o botão "Free download" baixa o arquivo direto [F, observado] | Exemplo: 4752 × 3168; vídeos em 4K e Full HD | **Textura, ambiente, objeto, vídeo de fundo.** Baixar à mão; a API não é preciso |
| **Unsplash** | Fotos e ilustrações; o Unsplash+ pago | Sem crédito: "without permission from or attributing the photographer or Unsplash"; "Images cannot be sold without significant modification"; vedado compilar "a similar or competing service" (https://unsplash.com/license). **A licença exclui** "Trademarks, logos, or brands" e "People's images if they are recognizable" (https://unsplash.com/terms). Vedado o uso em conjuntos de IA. O Unsplash+: "single-user license only"; "Only the owner of the account has the right to download and use the image" (https://help.unsplash.com/en/articles/6536967) | Com chave; 50 pedidos por hora no teste, 1.000 em produção; **a API obriga o vínculo direto**: "All API uses must use the hotlinked image URLs returned by the API" (https://unsplash.com/documentation). Contraria o "nenhum pedido externo" | Cadastro "suggested" | O original em resolução cheia [NV: não medido] | **Textura, ambiente, objeto, sem pessoa reconhecível.** Baixar à mão (a licença permite); nunca a API no site. O Unsplash+ só com a titularidade da conta resolvida [I] |
| **Pixabay** | "Over 6.4 million+ high quality stock images, videos and music": fotos, ilustrações, vetores, vídeo, música, efeitos, 3D | Sem crédito; marca visível veda o uso comercial: "If Content contains any recognisable trademarks, logos or brands, you cannot use that Content for commercial purposes"; vedada a venda "on a Standalone basis" (https://pixabay.com/service/license-summary/). Sem garantia de autorização (https://pixabay.com/service/terms/, de 20.10.2026); com pessoa reconhecível, "contact the artist and inquire about a model release". **Na saúde:** a mesma vedação do Pexels | Com chave, grátis, 100 pedidos por 60 s; cache de 24 h; "permanent hotlinking of images […] is not allowed": baixa-se para o próprio servidor; a resolução original pede "full API access" (https://pixabay.com/api/docs/) | O "Free download" aparece sem login; a resolução cheia sem conta [NV] | Exemplo: 4050 × 2676; vídeos da API "usually 3840x2160" | **Textura, objeto, vídeo de fundo.** A API é compatível com a hospedagem própria |
| **Mixkit** (Envato) | Vídeo, música, efeitos, modelos de vídeo, arte | **Uma licença por item:** o vídeo pode ser "Free" ou "Restricted" (https://mixkit.co/license/). Free: "Allows use in commercial projects" e "No attribution required"; Restricted: "Only allows use in personal, non-commercial projects". Vedado vender sem alterar e montar serviço concorrente (termos de 02.10.2025). O texto inteiro de cada licença não carregou [NV] | Nenhuma encontrada [NV] | "without requiring payment, attribution, or sign-up" | Exemplo: Full HD e 4K (4096 × 2160) | **Vídeo de fundo, só com a etiqueta "Free"** conferida no item |
| **Coverr** | Vídeo, música, imagens e ferramentas de IA; **"Part of the library is AI-generated"** | "Websites, templates, apps, ads and client work are all fine"; vedado revender o arquivo cru; "Logos and trademarks in the footage aren't licensed to you"; "We hold model releases for the people in our stock content but don't share them"; nas peças de IA, "People, voices and vocals are synthetic, so there are no model releases"; o premium pede o plano Plus (https://coverr.co/license, de 04.11.2026) | Chave grátis; os limites divergem entre as páginas; a demonstração pede o crédito; o registro de download é "a condition of API access" | "No sign-up needed to download." | "Most of our videos are available in 4K, and every video comes in HD." | **Vídeo de fundo sem pessoa**, e nunca a peça gerada por IA (a regra do kit para imagem de IA vale para o vídeo) [I] |
| **Freepik, hoje Magnific** | Vetores, fotos, ícones, modelos | O grátis pede crédito: "conditioned upon any use by the User being duly attributed"; sem crédito, só com assinatura; "Subscriptions are personal and cannot be transferred"; o uso para terceiro tem cinco condições, entre elas "The authorization granted by the User to the third party is in writing" e "None of the contents… are used as the main element" (https://magnific.com/legal/terms-of-use, junho de 2026). Vedado pôr pessoa "in a negative light" | Com chave, só de servidor a servidor; 100 downloads por dia no Premium (docs.magnific.com) | As páginas recusaram o acesso [NV] | [NV] | **Evitar.** A condição "não ser o elemento principal" e a licença pessoal complicam o site do cliente |
| **Videvo** | Hoje dentro do Freepik/Magnific | As licenças antigas não puderam ser lidas [NV]; o conteúdo editorial não pode ter "any connection with any business activity" | Idem Magnific | [NV] | [NV] | **Evitar**, pelo mesmo motivo |
| **Burst** (Shopify) | "20,000+ Free Stock Photos and Royalty-Free Images" | "free for commercial and noncommercial purposes"; "You do not need to provide attribution"; vedado vender as fotos como arquivo; a FAQ inclui o trabalho para cliente; sem garantia (https://www.shopify.com/stock-photos/licenses/shopify-some-rights-reserved) | Nenhuma encontrada [NV] | A alta resolução pede o e-mail: "Enter your email to access high resolution downloads for free" | Não declarada ("High Res", "Low Res") | **Objeto e ambiente**; acervo pequeno e voltado a loja |
| **StockSnap.io** | — | Todas as páginas oficiais recusaram o acesso; os resumos da busca falam em CC0 [NV] | [NV] | [NV] | [NV] | **Não usar até a licença ser lida** |
| **Reshot** | Ícones e ilustrações | Encerrado em janeiro de 2026 [F] | — | — | — | **Fora** |

**O que vale para todos [I, sobre os fatos da tabela]:**
- **Nenhum banco garante a autorização de quem aparece** (Pexels, Pixabay e Burst dizem isso; o Unsplash tira da licença a
  imagem da pessoa reconhecível; o Coverr tem as autorizações e não as entrega). Por isso, na esteira, a foto de banco
  com pessoa reconhecível só entra com o termo do modelo conferido, e nunca na saúde.
- **Nenhum banco licencia a marca** que aparece na foto: ela se recorta ou se apaga.
- **O arquivo se baixa e se hospeda no site.** A API do Unsplash obriga o vínculo direto e fica de fora; a do Pixabay
  manda baixar e serve; a do Pexels não diz.
- **A página da licença se guarda no dia do download** (em PDF), porque as licenças mudam: três das dez mudaram em 2026.

**O uso certo na esteira [I]:**

| Papel na direção de arte | De onde | O cuidado |
|---|---|---|
| **Textura e superfície** (papel, linho, madeira, folha contra a luz) | Unsplash, Pexels, Pixabay | Macro, sem assunto; tratada na paleta; ampliação por IA liberada |
| **Ambiente** (a luz de janela, a horta, a feira, a cidade) | Unsplash, Pexels, Burst | Nunca no lugar do consultório; nunca com pessoa que se passe por paciente |
| **Objeto e natureza-morta** (alimento inteiro, louça, livro) | Unsplash, Pexels, Pixabay, Burst | Na nutrição, nada que vire "prato de resultado" ou "prato ideal" (o clichê do nicho, `esteira/nichos/nutricao.md`, linha 159) |
| **Vídeo de fundo** (a folha ao vento, a água, a luz que passa) | Pexels, Pixabay, Coverr (sem IA), Mixkit (só "Free") | Curto, sem som, com pausa e pôster; parado com movimento reduzido (`esteira/08`, seção 9) |
| **Apresentação ao cliente** | Os mockups (seção 6.4) | A captura do próprio site, a dpr 2 |
| **Ícone e ilustração** | Nenhum banco | O conjunto de ícones da identidade (`componentes/catalogo.md`, linha 4034); a ilustração genérica de banco segue marca de IA |

### 6.4 Os mockups

**Para que servem na esteira [I]:** a apresentação do site ao cliente (a tela no aparelho, na mesa, na mão), a vitrine
do Atlas e o material que o cliente posta. Nunca dentro do site do cliente como se fosse fotografia dele. O que se põe
dentro do mockup é a captura do próprio site, a dpr 2, em PNG.

| Ferramenta | O que oferece | Licença para uso comercial | Grátis e conta | Saída | Estado em 08.11.2026 | Uso na esteira |
|---|---|---|---|---|---|---|
| **Mockup World** (mockupworld.co) | Diretório de PSD de terceiros: "works as a link directory" (https://www.mockupworld.co/about-mockup-world/) [F] | **Varia por arquivo:** "Before using one in client work […] check the license supplied by its creator"; "Credit is required when the mockup's license says so" (https://www.mockupworld.co/faq/) [F] | "All mockups featured on Mockup World are free to download" [F]; conta, não dito [NV] | JPG ou PNG, pelo editor [F] | Ativo [F] | Só com a licença de cada arquivo lida e registrada; abre no Photopea [F] |
| **LS Graphics** (ls.graphics) | PSD, Figma e Sketch; editores na web (estático, animado, 3D) e plugin do Figma [F] | "You may use Products in your personal and commercial projects, including projects for clients"; vedado revender ou redistribuir (https://ls.graphics/terms-of-service) [F] | Pede login para baixar o grátis [F]; Start a US$ 99/ano, Pro a US$ 144/ano (https://ls.graphics/unlimited-access) [F] | Vídeo "MP4 or WebM up to 4K, 60 fps"; imagem até 8K [F] | Ativo, atualizado em 04.11.2026 [F] | **A melhor opção paga** para apresentação animada |
| **Angle** (angle.sh) | Molduras de aparelho em vetor para Sketch, Figma e XD [F] | Grátis: "Personal use only"; pago: "Commercial use allowed", "1 License per user" (https://angle.sh/pricing) [F]. Os termos se contradizem num trecho [F] | US$ 79 ou US$ 149 vitalício [F] | A do programa de design [NV] | **Parado:** última atualização em 26.11.2024 [F] | Evitar: aparelhos defasados |
| **Artboard Studio** (artboard.studio) | Gerador de mockups na web, com vídeo [F] | "Free users will only be granted personal licenses"; o uso que gera dinheiro pede licença comercial (https://artboard.studio/terms-and-agreement/licenses) [F] | Lite US$ 9/mês, Pro US$ 19/mês (anual), vitalício US$ 129 [F] | PNG, JPEG, WebP; MP4, WebM [F] | Ativo [F] | Só no plano pago |
| **Previewed** (previewed.app) | Mockups 2D e 3D, cenas animadas [F] | Grátis: "CC Attribution License"; pagos: "Commercial License" (https://previewed.app/pricing) [F] | Grátis a 720p; Plus US$ 9,99 único; Pro US$ 19/mês [F] | JPEG, PNG, MP4 [F] | **Dormente:** último registro em 06.02.2023 [F] | Evitar |
| **Shots** (shots.so) | Editor de mockups na web, com vídeo e animação [F] | "You retain all rights in your User Content"; os termos não tratam do uso comercial da exportação (https://shots.so/terms) [F] | Planos Free, Basic e Pro; a página de preços não carregou [NV] | PNG a 1× visto; o resto [NV] | Aparentemente ativo [NV] | Rápido para uma imagem de apresentação; conferir os termos antes do uso comercial |
| **Rotato** (rotato.app) | App de mockup 3D animado para Mac; versão web em beta [F] | "You can use videos and images produced and exported from Rotato in any of your awesome works, commercially or not" (https://www.rotato.app/about/terms) [F]; o teste é "for the sole purpose of evaluating and testing" e pode levar marca d'água (https://www.rotato.app/about/eula) [F] | Teste grátis; Basic US$ 79, Standard US$ 89, Premium US$ 199, pagamento único [F] | "Export 8K", H.264, ProRes 4444, HEVC; imagem em WebP ou AVIF [F] | Ativo: versão 161, 26.10.2026 [F] | **A melhor opção** para o vídeo de apresentação ao cliente; o teste não serve a trabalho pago |
| **Screely** (screely.com) | — | — | — | — | **Fora do ar:** a página padrão do servidor [F] | Não usar |
| **Figma Community** | Arquivos de mockup grátis e pagos [F] | Grátis: "Free files are published under an Attribution 4.0 International (CC BY 4.0) license", com crédito ao autor (https://help.figma.com/hc/en-us/articles/360042296374-Figma-Community-copyright-and-licensing) [F]; pagos: a "Community Paid Resource License" (https://www.figma.com/legal/community-paid-resource-license/) [F] | Pede conta do Figma [F] | A do Figma [NV] | Ativo [F] | Bom para a apresentação estática; o crédito ao autor vai na apresentação |
| **Minimal Mockups** (minimalmockups.com) | Dois mockups listados; "Minimal Mockups will be back soon" [F] | **Nenhuma licença publicada** [F] | [NV] | [NV] | Em transição [F] | Não usar até haver licença |

**O cuidado para não parecer genérico [I]:** o mockup de aparelho flutuando sobre degradê é o clichê das agências. A
apresentação que vende é a do site em uso, no ambiente do cliente: o celular na mão sobre a mesa do consultório, com a
foto feita pelo Atlas na sessão; o mockup de banco é a reserva.

---

## 7. A auditoria do kit

Cada linha foi conferida contra o arquivo em 08.11.2026 [F]. A classificação segue as diretrizes: o que é legal ou de
privacidade fica; o que limita a criação sai ou muda.

### 7.1 O que limita a qualidade da imagem

| Onde | O que diz | O efeito | Classe |
|---|---|---|---|
| `esteira/08`, linha 191 | "9. **Mandar o arquivo original**, não a foto reencaminhada pelo WhatsApp, que perde resolução." | Conselho sem canal nem conferência; as fotos chegaram de 1280 px | Limitador (muda) |
| `esteira/08`, linha 209 | "   - JPEG em sRGB com **3.000 px ou mais** no lado maior;" | Só para o fotógrafo contratado; 3.000 px não sobra para recortar; o P3 com perfil fica de fora | Limitador (muda) |
| `esteira/08`, linha 232 | "gere as larguras que o leiaute usa (por exemplo, 480, 960, 1440 e 1920 px)" | Larguras em px CSS, sem densidade | Limitador (muda) |
| `esteira/08`, linha 261 | "A imagem continua no tamanho em que aparece […] porque o arquivo maior que a tela não melhora nada que se veja." | "Tamanho" em px CSS, sem densidade: autoriza a foto de 1× numa tela de 2× | Limitador (muda) |
| `esteira/15-desempenho.md`, linha 419 | "Os retratos saem em 480 × 480, qualidade 82" | Número fixo de qualidade e de tamanho | Limitador (muda) |
| `base/ferramentas/preparar-fotos.mjs`, linhas 2, 37, 70 e 71 | WebP a 0,82 fixo; larguras de 480 a 1920; redução num passo pelo canvas | O teto de qualidade da ferramenta do kit | Limitador (muda) |
| `base/ferramentas/preparar-fotos.mjs`, linha 16 | "A foto do iPhone em HEIC não abre no Chrome: exporte como JPEG antes" | Manda recomprimir antes de preparar: a cascata | Limitador (muda) |
| `base/ferramentas/preparar-fotos.mjs`, linha 84 | "acima de 300 KB: confira a necessidade desta largura" | Empurra para a largura menor, contra a regra "sem teto" | Limitador (muda) |
| `base/ferramentas/conferir-pronto.mjs`, linha 139 | `if (kb > 400) falha(…)` | Reprova a capa de 2.880 px em qualidade alta; contradiz "sem teto" (`02-regua.md`, linha 208) | Limitador (muda) |
| `qualidade/02-regua.md`, linha 117 e seção 4 | A única falha de imagem é a "Imagem sem `alt`"; as passagens rodam a dpr 1 (`regua.mjs`, linhas 171 a 418, sem `deviceScaleFactor`) | Nenhuma medida de nitidez nem de ampliação | Lacuna (acrescentar) |
| `qualidade/11-design-e-anti-ia.md`, linha 65 | "Mesa: 1440 × 900 a 1×"; "Formato: JPEG, com qualidade 70 na página inteira e 82 na primeira tela." | O crítico não vê a nitidez | Limitador (muda) |
| `esteira/02-briefing.md`, linhas 23 e 172; `esteira/01-processo.md`, linha 80 | As fotos "chegam ao grupo" | O canal padrão é o grupo de mensagem, sem dizer como | Limitador (muda) |
| `esteira/modelos/formulario-de-briefing.html`, linha 432 | "Peça pelo WhatsApp agora, em SVG, PDF ou PNG" | O logotipo em PNG pela galeria sai recomprimido | Limitador (muda) |

### 7.2 O que veda o repertório de banco

| Onde | O que diz | Classe |
|---|---|---|
| `esteira/00-principios.md`, linha 15 | "nenhuma foto de banco de imagens nem imagem gerada por IA" | A parte da honestidade (a foto de banco como prova do cliente) é **legal (fica)**; o veto geral é **limitador (muda)** |
| `esteira/08`, linha 10; seção 2.2, linhas 56 a 62 | "banco de imagens vedado"; "**Regra.** Nenhuma foto de banco de imagens." | Limitador (muda). Os motivos escritos (a foto genérica é ignorada; na oficina, a de banco destrói a confiança) valem contra o banco **como prova**, não como repertório |
| `esteira/08`, linha 120 | "nunca para banco nem para IA" | O veto do conselho: **legal (fica)**; o "nunca para banco": **limitador (muda)** |
| `esteira/08`, linha 143 | "Vetor autoral, sem licença de terceiro" | Limitador (muda): veda a textura fotográfica |
| `esteira/08`, linha 269 | "Vídeo só com função" | Limitador (muda): veda o vídeo de ambiente. A pausa, o pôster e o sem som: **legal (fica)**, acessibilidade (WCAG 2.2.2, citada no próprio item) |
| `esteira/08`, linha 291 | "2. Nenhuma imagem de IA, de banco nem ilustração montada por código." | Limitador (muda) na parte do banco |
| `esteira/08`, linha 52 | "nunca a foto de banco do modelo que o cliente comprou" | **Fica:** as fotos do kit do Canva circulam nos perfis de outras nutricionistas, e a licença delas fora do Canva não foi verificada [NV] |
| `esteira/11-anti-ia.md`, linha 387 | I1, "**Banco de imagens**, ilustração genérica…" | Limitador (muda): a marca é a foto genérica, não a origem |
| `esteira/04-direcao-de-arte.md`, linhas 89 e 279 | "as fotos de corpo e as de banco **não entram**"; "Foto de banco e imagem de IA" | O corpo: **legal (fica)**, CFN; o banco: **limitador (muda)** |
| `esteira/nichos/README.md`, linha 84 | "Banco de imagens e imagem gerada por IA são **vedados**" | Limitador (muda) na parte do banco |
| `esteira/nichos/nutricao.md`, linha 161 | "Banco de imagens é vedado; e a foto de banco promete um corpo" | A promessa de corpo: **legal (fica)**; o veto geral: **limitador (muda)** |
| `esteira/01-processo.md`, 255; `esteira/02-briefing.md`, 181; `04-construcao.md`, 154; `claude/commands/construir.md`, 31; `esteira/03-planos.md`, 323; `00-do-pedido-ao-site.md`, 152; `claude/novo-site.md`, 77; `esteira/modelos/claude-do-projeto.md`, 50; `esteira/modelos/formulario-de-briefing.html`, 425; `claude/ferramental.md`, 26 | O mesmo veto, repetido | Limitador (muda), em harmonia (M18) |
| `componentes/README.md`, linhas 178 e 282; `componentes/inventario/blocos-e-primitivos.md`, linha 72 | As imagens dos blocos saem; "são pedido externo, vedado pelo kit" | O pedido externo: **privacidade (fica)**; o "entra a fotografia do negócio" como única saída: **limitador (muda)** |
| `esteira/14-funcionalidades/03-galeria.md`, linha 25 | "banco de imagens no lugar do trabalho do cliente" | **Fica:** já está certo (é o banco como prova) |
| `esteira/14-funcionalidades/06-presenca.md`, linha 63 | Nenhuma imagem de banco no perfil do Google | **Fica:** o perfil mostra o lugar real; se o Google veda o banco no perfil não foi verificado [NV] |
| `esteira/nichos/restaurante.md`, oficina, construção, odontologia, psicologia, medicina, barbearia, pet shop | O clichê do ramo e o banco no lugar do real | **Ficam** como cuidado de honestidade (o prato servido, a oficina real); a palavra "vedado" muda para "como prova" na harmonia |

### 7.3 O que já está certo e fica

- **"Rosto de pessoa real não recebe filtro"** (`esteira/19-o-padrao-atlas.md`, linha 203): fica, e ganha a ampliação por
  IA e a restauração de rosto (M31). Legal e de respeito à pessoa (Código Civil, art. 20, citado em `esteira/17`, seção
  3.6).
- **A foto publicada sem metadados** (`esteira/08`, linha 231; `conferir-pronto.mjs`, linhas 140 a 145): privacidade, fica.
- **As restrições dos conselhos** (`esteira/08`, seção 4): legais, ficam.
- **A autorização de imagem e a licença do fotógrafo** (`esteira/08`, seções 5 e 7; `esteira/17`, seção 3.6): legais,
  ficam.
- **Nenhum pedido externo** (`esteira/17`; régua, bloco 5): privacidade, fica; por isso o banco se baixa e se hospeda.
- **A imagem de IA, vedada fora da exceção marcada** (`esteira/08`, seção 2.1): fica como está; a ampliação por IA de
  material de repertório não é imagem gerada (seção 3.4) e entra por regra própria (M9).

---

## 8. O que este estudo não verificou

- As dimensões exatas do WhatsApp (padrão e HD) e se o documento é recomprimido: não publicadas.
- Se o claude.ai guarda o anexo reduzido, e onde o Claude Code guarda a imagem colada.
- A cadeia que reduziu as fotos desta cliente a 1280 px.
- O comportamento do Chrome com imagens P3 em telas de gama larga, em página oficial.
- O pacote do SSIMULACRA 2 no Homebrew.
- Os termos de entrega de Pixieset, Pic-Time e afins.
- A licença das fotos do kit do Canva fora do Canva.
- Se o Google veda foto de banco no perfil da empresa.
- A ferramenta `ampliacao.mjs` rodada num site inteiro (só numa página sintética, seção 5.4).
- A qualidade das ferramentas de ampliação por IA comparadas nesta máquina (nenhum binário foi rodado).

---

## 9. Mudanças no kit

**Como ler:** cada mudança traz o arquivo e a linha (conferidos em 08.11.2026), o texto atual entre aspas, copiado exato,
a ação, o texto novo pronto para entrar e o motivo. A classificação diz se a regra tocada é **legal ou de privacidade
(fica)**, **limitador criativo (sai ou muda)** ou **acréscimo** (regra nova, que não restringe a criação). Pela regra do
próprio kit (`esteira/README.md`, seção 5), cada número ou regra mudada se procura nos outros documentos no mesmo ato; as
repetições conhecidas estão em M18 e M28.

### 9.1 A imagem e a fotografia (`esteira/08-imagem-e-fotografia.md`)

#### M1 · linha 10: o estado do banco de imagens
- **Classificação:** limitador criativo (muda). A parte da IA fica como está.
- **Ação:** alterar.
- **Texto atual:** "> - **DECIDIDO** (12.09.2026, registro de decisões do Atlas): imagem gerada por IA vedada; banco de imagens vedado (contexto de nichos, seção 2)."
- **Texto novo:**

```markdown
> - **DECIDIDO** (12.09.2026, registro de decisões do Atlas): imagem gerada por IA vedada, com a exceção da imagem ilustrativa marcada (04.11.2026, seção 2.1). O banco de imagens, vedado na mesma data, foi **revisto em 08.11.2026** pelo condutor, Matheus Castro Oliveira de Luna Garcia, na reforma da esteira ("fotos de banco e material de terceiros estão liberados como repertório, respeitadas a privacidade e as licenças"): entra como repertório da direção de arte, nunca como prova do cliente (seção 2.2).
```

- **Motivo:** a diretriz libera o banco como repertório; o veto de 12.09.2026 nasceu contra o banco **no lugar** da foto
  real, e esse uso continua vedado (seção 2.2).

#### M2 · linhas 56 a 62: a seção 2.2, inteira
- **Classificação:** o veto geral é limitador criativo (sai); a honestidade, a norma do conselho, a licença e o pedido
  externo são legais ou de privacidade (ficam, reescritos dentro da seção).
- **Ação:** alterar (substituir a seção).
- **Texto atual:** "### 2.2 · Banco de imagens" … "**Regra.** Nenhuma foto de banco de imagens." … "- **Na oficina, destrói a confiança:** a pesquisa do ramo, em setembro, apontou que "fotografia de banco com modelo de macacão destrói a confiança"; tem de ser a oficina real. A única referência verdadeira tinha 49 fotos; o demo do Atlas, nenhuma (`nichos/analises/atlas--analise-oficina.md`, no repositório do Atlas)."
- **Texto novo:**

```markdown
### 2.2 · Banco de imagens e material de terceiros: repertório, nunca prova (revisto em 08.11.2026)

**Regra.** A foto, o vídeo e a textura de banco entram como **repertório da direção de arte**: a luz, a superfície, o objeto, a atmosfera, o movimento de fundo. Nunca como **prova do cliente**: nada de banco que diga "este é o lugar", "esta é a equipe", "este é o paciente", "este é o prato servido", "este é o resultado".

**Pode:**
- textura e superfície (papel, linho, madeira, pedra, folha, água, luz de janela);
- objeto e natureza-morta (alimento inteiro, louça, caderno, planta, a mesa sem gente);
- ambiente sem pessoa identificável, que não se passe pelo lugar do cliente;
- vídeo de fundo, pelas regras da seção 9;
- tratamento livre: recorte, cor na paleta, grão, duotônico, desfoque e ampliação por IA (seção 8.1).

**Não pode:**
- ocupar o lugar do que o conselho veda (seção 4): na nutrição, nenhum corpo, antes e depois nem prato de "resultado"; na advocacia, nenhum escritório; na saúde, nenhum paciente;
- ser apresentado como do cliente (o lugar, a equipe, o trabalho; no restaurante, o prato: CDC, art. 37, `nichos/restaurante.md`);
- mostrar pessoa que se passe por cliente, equipe ou paciente; pessoa reconhecível só com o termo do modelo conferido, e nunca na saúde (nenhum banco garante a autorização: `../estudos/2026-11-08-imagem-e-qualidade.md`, seção 6.3);
- mostrar marca de terceiro (recorta-se ou apaga-se);
- ser servido por pedido externo: o arquivo se baixa e se hospeda no próprio domínio, nunca por URL do banco nem pela API que obriga o vínculo direto (a do Unsplash);
- entrar sem licença registrada: uma linha por arquivo em `registros/licencas-de-imagem.md` (modelo em `modelos/licencas-de-imagem.md`), com a página da licença guardada em PDF no dia do download;
- ser gerado por IA (a peça de banco gerada por IA segue a seção 2.1).

**Objetivo.**
- **O que o veto de 12.09.2026 combatia continua vedado:** a foto genérica que ninguém olha (NN/g, https://www.nngroup.com/articles/photos-as-web-content/) [V] e, na oficina, a de banco que "destrói a confiança" no lugar da oficina real. O problema era o banco **como prova**.
- **O que o veto custava:** sem repertório, a escala da composição dependia só da foto do cliente. No site da Andreia Meireles (11.2026), com fotos de 1280 px, as cenas ou esticavam a foto ou ficavam sem imagem dominante (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`, fator 1).

**Como fazer** (o cuidado para não parecer genérico):
1. nunca a primeira página da busca nem o clichê do ramo (`nichos/<nicho>.md`, a lista do "Não");
2. buscar pelas palavras da direção de arte, não pelas do ramo;
3. preferir o detalhe e o macro ao plano geral;
4. tratar sempre na paleta e na luz das fotos do cliente;
5. conferir pela busca reversa quanto a foto já circula; se aparece em dezenas de sites do ramo, sai;
6. uma família de luz e de lente por site.

**Como conferir.** Cada arquivo de terceiro em `public/` tem a linha no registro de licenças; o crítico de fora responde se alguma imagem serviria a outro negócio do mesmo ramo (`11-anti-ia.md`, I1).
```

- **Motivo:** a diretriz; e o estudo de hoje mostra que a falta de repertório, somada à foto pequena, levou à cena sem
  imagem dominante. As regras legais (conselho, CDC, Código Civil, art. 20, licença, pedido externo) ficam dentro da seção.

#### M3 · linha 100: a lista de fotos ganha o orçamento de moldura
- **Classificação:** acréscimo.
- **Ação:** alterar o cabeçalho da tabela e as duas linhas de exemplo (101 e 102), e acrescentar o parágrafo depois da
  tabela.
- **Texto atual:** "| # | Seção do site | O quê | Corte | Categoria no Google | Pessoa? | Autorização |"
- **Texto novo:**

```markdown
| # | Seção do site | O quê | Corte | Categoria no Google | Pessoa? | Autorização | Lado do arquivo | Maior moldura (px CSS) |
|---|---|---|---|---|---|---|---|---|
| 1 | Capa | Fachada vista de quem chega pela rua principal, de manhã | 16:9 com espaço para texto à esquerda | Exterior | não | — | 6000 px | 3000 |
| 2 | Equipe | Retrato do barbeiro Fulano, na cadeira dele | 4:5 | Equipe | sim | Termo de 08.10, guardado | 4000 px | 2000 |

**O orçamento de moldura** (desde 08.11.2026): a maior largura em que a foto pode aparecer é o lado do arquivo, depois do recorte, dividido por 2 (a densidade-alvo da régua da imagem, `../qualidade/02-regua.md`, seção 13). Ele se preenche no recebimento (seção 6.2) e entra na direção de arte **antes** do leiaute: onde a foto do cliente não alcança a escala que a cena pede, a cena usa o repertório (seção 2.2) ou uma moldura menor, e nunca a foto esticada.
```

- **Motivo:** a direção de arte precisa saber, antes de compor, onde cada foto pode dominar.

#### M4 · linha 120: o lugar da foto vedada
- **Classificação:** o veto do conselho e da LGPD é legal (fica); o "nunca para banco" é limitador criativo (muda).
- **Ação:** alterar.
- **Texto atual:** "**Regra.** O conselho e a LGPD decidem o que se mostra. Onde há veto, o lugar da foto vai para um **substituto de custo zero**, nunca para banco nem para IA."
- **Texto novo:** "**Regra.** O conselho e a LGPD decidem o que se mostra. Onde há veto, o lugar da foto vai para um **substituto**: os de custo zero (abaixo) ou o repertório de banco que o veto não alcança (seção 2.2: a textura, o objeto, o ambiente sem pessoa e sem se passar pelo lugar do cliente). O banco nunca mostra o que o conselho veda, e a IA, só na exceção marcada (seção 2.1)."
- **Motivo:** o banco entra onde o veto não alcança; o que o conselho veda continua vedado em qualquer origem.

#### M5 · linha 143: a textura
- **Classificação:** limitador criativo (muda).
- **Ação:** alterar.
- **Texto atual:** "| **Textura e degradê gerados** | Com motivo de identidade | Vetor autoral, sem licença de terceiro (`06-cor-forma-e-superficie.md`, seção 9) |"
- **Texto novo:** "| **Textura, gerada ou fotografada** | Com motivo de identidade | Vetor autoral, ou a textura fotográfica de banco (papel, linho, madeira, folha, luz), com a licença registrada e o tratamento na paleta (seção 2.2); a ampliação por IA é livre nela (seção 8.1) (`06-cor-forma-e-superficie.md`, seção 9) |"
- **Motivo:** a textura fotográfica é o acabamento que o diagnóstico pede ("um retoque, um enriquecimento, um luxo") e que o
  vetor autoral nem sempre dá.

#### M6 · linha 191 e depois da 193: o envio do original e o recebimento
- **Classificação:** limitador criativo (muda): o conselho vago deixou passar fotos de 1280 px. A privacidade do original
  é acréscimo legal (fica).
- **Ação:** alterar a linha 191 e acrescentar as seções 6.1 e 6.2 depois da linha 193.
- **Texto atual:** "9. **Mandar o arquivo original**, não a foto reencaminhada pelo WhatsApp, que perde resolução."
- **Texto novo da linha 191:** "9. **Mandar o arquivo original, por um canal que não reduz** (seção 6.1): o AirDrop para o Mac de quem produz, com Opções → \"All Photos Data\" ligado; um link do Google Drive, do iCloud ou do WeTransfer; ou o WhatsApp **como Documento**. Nunca pela galeria do WhatsApp, pelo iMessage, pelo e-mail com o tamanho reduzido, por captura de tela, por rede social nem anexada no chat do Claude."
- **Texto novo, depois da linha 193:**

```markdown
### 6.1 · O canal (desde 08.11.2026)

| Canal | Aceito? |
|---|---|
| AirDrop para o Mac, com "All Photos Data" | **Sim, o melhor** quando a foto está num iPhone |
| Link do Google Drive, do WeTransfer, do iCloud ("Copiar link do iCloud") | **Sim** (o do WeTransfer gratuito vence em até 3 dias; o do iCloud, em 30) |
| WhatsApp como **Documento**, Telegram como arquivo | **Sim**, com a conferência da seção 6.2 |
| E-mail com o anexo em "Tamanho Real"; Gmail até 25 MB | Sim, para poucas fotos |
| Álbum compartilhado do iCloud criado no iOS ou no macOS 26 ou anterior | **Não**: reduz a 2.048 px no lado maior |
| Google Fotos em "Storage saver" | **Não**: reduz a 16 MP |
| WhatsApp como foto (padrão ou HD), iMessage, rede social, captura de tela | **Não** |
| Anexada no chat do Claude | **Não** como original: o que o Claude vê é reduzido, e o anexo não é um arquivo do projeto |

Todo canal aceito termina em `material/fotos/<sessão>/originais/`, fora do git. As fontes e a análise de cada canal: `../estudos/2026-11-08-imagem-e-qualidade.md`, seção 2.1.

**O original é dado pessoal:** traz a localização, o aparelho e a data. Fica fora do git, nunca vai a serviço externo (nem a ferramenta de ampliação na nuvem) e sai do site sem metadados (seção 8).

### 6.2 · O recebimento

**Regra.** Toda foto do cliente é conferida no dia em que chega, antes de entrar em qualquer leiaute: `node ferramentas/conferir-fotos.mjs material/fotos/<sessão>/originais`.

| O quê | Aprova | Se reprova |
|---|---|---|
| O lado maior | ≥ 4.000 px, ou ≥ 2× a maior moldura prevista | Pedir de novo, pelo canal certo, no mesmo dia, e avisar o condutor |
| A marca e o modelo da câmera | Presentes | Cópia de aplicativo: pedir o original |
| A data | A da sessão, variada | Todas iguais, na hora do envio: cópia de aplicativo |
| Os bits por pixel | Coerentes com o original | Abaixo de 1,5 com menos de 4 MP: cópia recomprimida |
| O perfil de cor | sRGB ou Display P3, embutido | Sem perfil: tratar como sRGB e conferir a cor |

Depois da conferência, os originais ficam só para leitura (`chmod a-w`), e o `LEIAME.md` da sessão registra o canal, a data e, por foto, o lado do arquivo e a maior moldura (seção 3).

**Objetivo.** No site da Andreia Meireles, as 24 fotos chegaram com 1280 ou 1600 px, sem câmera e com a mesma data, e foram encaixadas no leiaute sem que ninguém pedisse os originais (`../estudos/2026-11-08-imagem-e-qualidade.md`, seção 2.6). A conferência leva dez segundos.
```

- **Motivo:** o canal e a conferência eram o elo que faltava (diagnóstico, fator 1 e fator 10).

#### M7 · linhas 209 e 210: a entrega do fotógrafo
- **Classificação:** limitador criativo (muda).
- **Ação:** alterar as duas linhas.
- **Texto atual:** "   - JPEG em sRGB com **3.000 px ou mais** no lado maior;" e "   - mais o arquivo bruto (RAW);"
- **Texto novo:**

```markdown
   - JPEG na qualidade máxima do programa (12, ou 100), **sem redimensionar na exportação**, sem marca d'água, com o perfil de cor embutido (sRGB, ou Display P3 se o fotógrafo trabalha nele);
   - **4.000 px ou mais** no lado maior e, em qualquer caso, pelo menos 2× a maior largura em que a foto vai aparecer, antes do recorte (2.880 px para a borda a borda numa tela de 1440 px);
   - mais o arquivo bruto (RAW), quando houver, guardado como reserva;
   - pelo link de entrega (Google Drive, WeTransfer ou o serviço do fotógrafo), nunca pela galeria de um aplicativo de mensagem (seção 6.1).
   O mesmo mínimo vale para toda foto que entra no site, venha de onde vier (seção 6.2).
```

- **Motivo:** 3.000 px não sobra para recortar a uma tela de densidade 2; o mínimo valia só para o fotógrafo contratado.

#### M8 · linhas 229 a 239: o preparo
- **Classificação:** limitador criativo (muda).
- **Ação:** alterar (substituir o item 1 e a lista da ferramenta, das linhas 229 a 239).
- **Texto atual:** "1. **Gerar as versões fora do site**, por script, como o `ferramentas/preparar-fotos.mjs` do Atlas faz com as fotos dos sócios: quadrado de 480 px em WebP (qualidade 82), a partir da foto do celular de vários MB, respeitando a rotação gravada nela. O script não usa dependência: desenha com o Chrome sem janela." … "   - Para cada foto do site, gere as larguras que o leiaute usa (por exemplo, 480, 960, 1440 e 1920 px), em WebP; em AVIF também, quando a ferramenta de conversão adotada o produzir." … "Não usa dependência nova. A do Atlas (`web/ferramentas/preparar-fotos.mjs`) só faz o quadrado de 480 px."
- **Texto novo:**

```markdown
1. **Gerar as versões fora do site, numa geração só a partir do original** (desde 08.11.2026): `node ferramentas/preparar-fotos.mjs <original> <nome> --moldura=<px CSS>`. A ferramenta usa o `sharp` (libvips, Apache-2.0, aprovado em 08.11.2026):
   - aplica a orientação gravada, recorta na proporção pedida e reduz com o núcleo Lanczos 3, **sem nunca ampliar**;
   - gera as larguras pelos **pixels de tela**: a moldura em px CSS × 1, × 2 e, no celular, × 3, até onde o original alcança;
   - aplica uma nitidez leve, uma vez, depois da redução;
   - grava AVIF (croma 4:4:4) e WebP, com a qualidade escolhida pela medida (SSIMULACRA 2 de 85 ou mais nas fotos do cliente e na primeira tela; 80 nas texturas), e não por um número fixo;
   - converte para sRGB e tira todos os metadados (o padrão do `sharp`); o Display P3, só com `--p3`, com o perfil embutido;
   - lê o HEIC pelo `sips` do macOS, convertido sem perda para TIFF (`sips -s format tiff foto.heic --out foto.tiff`), nunca recomprimido em JPEG antes;
   - imprime o `<picture>` com `srcSet`, `sizes`, `width` e `height`.
   - **Nunca a recompressão em cascata:** cada arquivo servido sai do original; nenhum WebP ou AVIF gerado vira fonte de outro.
   - **Nunca a foto crua do celular no `public/`** (o caso do Atlas fica como está).
```

- **Motivo:** o preparo atual (canvas num passo, WebP a 0,82, larguras em px CSS) é o teto de qualidade do kit; o projeto
  já teve de contorná-lo na rodada 19b (`components/foto.tsx`, linhas 19 e 20).

#### M9 · depois da linha 263: a ampliação por IA
- **Classificação:** acréscimo (a ampliação nunca na foto do cliente é regra de respeito à pessoa e de direito de imagem:
  fica).
- **Ação:** acrescentar a seção 8.1, depois do parágrafo "**Imobiliária.**".
- **Texto novo:**

```markdown
### 8.1 · A ampliação por IA (desde 08.11.2026)

**Regra.** A ampliação por IA é livre no material de repertório sem pessoa identificável (textura, objeto, ambiente, foto de banco) e **vedada** no rosto de qualquer pessoa real, na foto do cliente, da pessoa dele, da equipe e do lugar dele como prova, no logotipo, no texto e no gráfico. A restauração de rosto (GFPGAN, CodeFormer e afins) é vedada sempre.

**Objetivo.** A ampliação "guesses what the details could be" (o próprio Upscayl): no material de repertório, isso é acabamento; na pessoa, é alterar a pessoa. A diretriz manda a foto do cliente quase não se alterar.

**Como fazer.**
- **O padrão:** o `realesrgan-ncnn-vulkan` (MIT; os pesos do Real-ESRGAN, BSD-3-Clause; binário universal para o Apple Silicon), com `-n realesrgan-x4plus` (o padrão da linha de comando é o modelo de anime); depois, o `preparar-fotos` reduz à moldura.
- **Com janela:** o Upscayl (`brew install --cask upscayl`), só com modelo de licença comercial: os marcados "Non-Commercial" no próprio aplicativo (Remacri, Ultramix, Ultrasharp) e os sem licença declarada ficam de fora.
- **Fora:** o SUPIR e os modelos CC-BY-NC (vedam o uso para cliente), e as ferramentas que exigem conta e assinatura (Topaz, Adobe).
- **O registro:** em `decisoes.md` (a ferramenta, a versão, o modelo, o fator) e a marca "ampliada por IA" no registro de licenças.

**Como conferir.** Nenhuma foto do cliente no registro de ampliadas; a régua da imagem trata a ampliada como qualquer outra.
```

- **Motivo:** a diretriz libera a ampliação por IA no material que não é a foto do cliente; faltava a regra, a ferramenta e
  a licença conferida.

#### M10 · linha 261: o peso e o tamanho
- **Classificação:** limitador criativo (muda).
- **Ação:** alterar a última frase.
- **Texto atual:** "A imagem continua no tamanho em que aparece (o `sizes` e as larguras acima), porque o arquivo maior que a tela não melhora nada que se veja."
- **Texto novo:** "A imagem sai nos **pixels de tela** em que aparece: a largura em px CSS vezes a densidade da tela, até 2× (e 3× no celular, quando o original alcança), pelo `sizes` e pelas larguras acima. O arquivo maior que os pixels de tela não melhora nada que se veja; o menor piora, e a régua da imagem o reprova (`../qualidade/02-regua.md`, seção 13)."
- **Motivo:** o "tamanho em que aparece" em px CSS autorizou a foto de 1× numa tela de 2×.

#### M11 · linha 269: o vídeo
- **Classificação:** "só com função" é limitador criativo (muda); a pausa, o pôster e o sem som são legais
  (acessibilidade, WCAG 2.2.2; Lei 13.146/2015): ficam.
- **Ação:** alterar.
- **Texto atual:** "**Regra.** Vídeo só com função: o restaurante de capa, o trabalho em andamento. Sempre **curto, sem som, com pausa e com pôster**."
- **Texto novo:** "**Regra.** Vídeo com função (o restaurante de capa, o trabalho em andamento) **ou como ambiente da direção de arte** (a luz de janela, a folha ao vento, a água), do cliente ou de banco (seção 2.2). Sempre **curto, sem som, com pausa e com pôster**. O de banco, com a licença registrada, sem pessoa que se passe pelo cliente, pela equipe ou por paciente, e nunca a peça gerada por IA."
- **Motivo:** metade dos Sites do Dia do Awwwards leva a tag "Animation" (diagnóstico, seção 4); o vídeo de ambiente é o
  movimento mais barato de acabamento, e a acessibilidade continua garantida pelo resto do item.

#### M12 · linha 291 e depois da 298: a lista de conferência
- **Classificação:** limitador criativo (muda) na parte do banco; o resto é acréscimo.
- **Ação:** alterar o item 2 e acrescentar os itens 10 e 11.
- **Texto atual:** "2. Nenhuma imagem de IA, de banco nem ilustração montada por código."
- **Texto novo:**

```markdown
2. Nenhuma imagem de IA fora da exceção marcada (seção 2.1), nenhuma ilustração montada por código; o banco só como repertório, com a licença registrada (seção 2.2).
```

  e, depois do item 9:

```markdown
10. Os originais conferidos no recebimento (seção 6.2), com o orçamento de moldura na lista de fotos (seção 3).
11. A régua da imagem aprova: nenhuma foto acima de 1,25× a densidade-alvo (`../qualidade/02-regua.md`, seção 13); nenhuma foto do cliente ampliada por IA (seção 8.1).
```

- **Motivo:** a conferência final precisa ver o que este estudo acrescenta.

### 9.2 Os princípios, o catálogo anti-IA, a direção de arte e os nichos

#### M13 · `esteira/00-principios.md`, linha 15
- **Classificação:** a foto de banco **como prova do cliente** é legal (fica: o site afirma só o que é verdade; o CDC já
  citado no kit); o veto geral é limitador criativo (muda).
- **Ação:** alterar.
- **Texto atual:** "  - nenhuma foto de banco de imagens nem imagem gerada por IA (a imagem de IA, vedada desde 12.09.2026; o banco de imagens, pelo contexto de nichos de 30.09.2026);"
- **Texto novo:** "  - nenhuma foto de banco apresentada como sendo do cliente (o lugar, a equipe, o paciente, o trabalho, o resultado) nem imagem gerada por IA fora da exceção marcada (a imagem de IA, vedada desde 12.09.2026, `08-imagem-e-fotografia.md`, seção 2.1); o banco entra como repertório da direção de arte, com a licença registrada (seção 2.2; revisto em 08.11.2026);"
- **Motivo:** o princípio é a verdade sobre o cliente; o repertório não afirma nada sobre ele.

#### M14 · `esteira/11-anti-ia.md`, linha 387: a marca I1
- **Classificação:** limitador criativo (muda): a marca continua, sobre a foto genérica.
- **Ação:** alterar.
- **Texto atual:** "| I1 | **Banco de imagens, ilustração genérica, 3D de "bolhas"** | Foto que serviria a qualquer negócio | NN/g (fotos genéricas são ignoradas); avaliação de 07.10 | [V] |"
- **Texto novo:** "| I1 | **Foto de banco crua, ilustração genérica, 3D de \"bolhas\"** | Foto que serviria a qualquer negócio: a de banco sem tratamento nem papel na composição, a primeira da busca, o clichê do ramo (na nutrição, a salada sorridente e a fita métrica); a de banco no lugar da foto do cliente | NN/g (fotos genéricas são ignoradas); avaliação de 07.10; revista em 08.11.2026 (`08-imagem-e-fotografia.md`, seção 2.2) | [V] |"
- **Motivo:** o que a pesquisa mediu foi a foto genérica, não a origem dela.

#### M15 · `esteira/04-direcao-de-arte.md`, linhas 89 e 279
- **Classificação:** a foto de corpo é legal (fica: CFN); a de banco do modelo do cliente fica, pela licença não
  verificada; o veto geral ao banco é limitador criativo (muda).
- **Ação:** alterar as duas linhas.
- **Texto atual (89):** "3. **Conferir contra a norma e o kit do Atlas:** o tom de venda do modelo ("sua melhor versão", emagrecimento), as fotos de corpo e as de banco **não entram**; a fonte que o catálogo anti-IA marca (T4, T5) entra só porque é do cliente, com o motivo escrito (seção 5)."
- **Texto novo (89):** "3. **Conferir contra a norma e o kit do Atlas:** o tom de venda do modelo (\"sua melhor versão\", emagrecimento) e as fotos de corpo **não entram**; as fotos de banco do próprio modelo também não (circulam nos perfis de outras empresas do ramo, e a licença delas fora do programa do modelo não foi conferida); o repertório de banco do site sai da direção de arte (`08-imagem-e-fotografia.md`, seção 2.2); a fonte que o catálogo anti-IA marca (T4, T5) entra só porque é do cliente, com o motivo escrito (seção 5)."
- **Texto atual (279):** "| Foto de banco e imagem de IA | `00-principios.md`, princípio 1 |"
- **Texto novo (279):** "| Foto de banco como prova do cliente, e imagem de IA fora da exceção marcada | `00-principios.md`, princípio 1; o banco como repertório, em `08-imagem-e-fotografia.md`, seção 2.2 |"
- **Motivo:** separar o que é legal do que limitava.

#### M16 · `esteira/nichos/README.md`, linha 84
- **Classificação:** limitador criativo (muda) na parte do banco; a IA fica.
- **Ação:** alterar.
- **Texto atual:** "- **Regra:** o briefing exige o material visual do cliente, por nicho (cada arquivo, seção 7). Banco de imagens e imagem gerada por IA são **vedados** (DECIDIDO, 12.09.2026)."
- **Texto novo:** "- **Regra:** o briefing exige o material visual do cliente, por nicho (cada arquivo, seção 7). A imagem gerada por IA é **vedada** (DECIDIDO, 12.09.2026; a exceção marcada em `../08-imagem-e-fotografia.md`, seção 2.1); o banco de imagens entra só como repertório, nunca no lugar da foto do cliente (revisto em 08.11.2026, seção 2.2)."
- **Motivo:** harmonia com M2.

#### M17 · `esteira/nichos/nutricao.md`, linha 161
- **Classificação:** a imagem de corpo e de resultado é legal (fica: CFN 599/2018, art. 58; CFN 856/2026, art. 69); o
  veto geral é limitador criativo (muda).
- **Ação:** alterar.
- **Texto atual:** "| Foto de banco de "alimentação saudável" | Banco de imagens é vedado; e a foto de banco promete um corpo |"
- **Texto novo:** "| Foto de banco de \"alimentação saudável\" com pessoa, corpo, prato de \"resultado\" ou antes e depois | O conselho veda o corpo e o resultado (CFN 599/2018, art. 58; CFN 856/2026, art. 69); a foto de banco com gente promete um corpo; e o Pexels e o Pixabay vedam retratar alguém \"as suffering from, or medicating for, a physical or mental ailment\". O banco de textura, de alimento inteiro, de luz e de objeto entra como repertório (`../08-imagem-e-fotografia.md`, seção 2.2) |"
- **Motivo:** manter o que é da norma, liberar o que é repertório.

#### M18 · a mesma mudança nos outros lugares do kit
- **Classificação:** limitador criativo (muda), em harmonia com M2 e M13; a parte do pedido externo fica (privacidade).
- **Ação:** alterar cada linha.

| Arquivo, linha | Texto atual | Texto novo |
|---|---|---|
| `esteira/01-processo.md`, 255 | "\| Foto insuficiente ou de baixa qualidade \| Pedir nova sessão pelo protocolo; até lá, usar os substitutos sem foto (tipografia em escala, mapa do bairro, número como elemento gráfico, espaço), nunca banco de imagens nem IA \|" | "\| Foto insuficiente ou de baixa qualidade \| Pedir os originais ou nova sessão pelo protocolo, no dia (`08-imagem-e-fotografia.md`, seção 6.2), e avisar o condutor; até lá, compor no orçamento de moldura, com o repertório de banco (seção 2.2) e os substitutos sem foto; nunca a foto esticada, nunca o banco como prova, nunca IA fora da exceção marcada \|" |
| `esteira/02-briefing.md`, 181 | "\| Foto de uma categoria \| Segue com os substitutos sem foto (tipografia em escala, número como elemento gráfico, mapa do bairro, espaço) e pede a foto; **nunca** preenche com banco de imagens ou IA \|" | "\| Foto de uma categoria \| Segue com os substitutos sem foto ou com o repertório de banco que não se passe pela categoria (`08-imagem-e-fotografia.md`, seção 2.2), e pede a foto; **nunca** preenche a categoria com banco nem com IA \|" |
| `04-construcao.md`, 154 | "   - nunca banco de imagens nem IA;" | "   - nunca o banco como prova do cliente nem IA fora da exceção marcada; o repertório de banco, pela seção 2.2 de `producao/esteira/08-imagem-e-fotografia.md`;" |
| `claude/commands/construir.md`, 31 | "   Falta foto: os substitutos de `producao/esteira/08-imagem-e-fotografia.md`, nunca banco de imagens nem IA." | "   Falta foto: os substitutos e o repertório de `producao/esteira/08-imagem-e-fotografia.md` (seções 2.2 e 4); nunca o banco como prova do cliente nem IA fora da exceção marcada." |
| `esteira/03-planos.md`, 323 | "- **Inventar:** depoimento, número sem fonte, foto de banco, imagem de IA, selo, prêmio." | "- **Inventar:** depoimento, número sem fonte, foto de banco apresentada como do cliente, imagem de IA fora da exceção marcada, selo, prêmio." |
| `00-do-pedido-ao-site.md`, 152 | "\| Foto de banco ou gerada por IA, depoimento ou número inventado \| Princípio 1 (`producao/esteira/00-principios.md`) \| Os substitutos sem foto de `producao/esteira/08-imagem-e-fotografia.md`; o protocolo de fotos \|" | "\| Foto de banco como se fosse do cliente, imagem gerada por IA, depoimento ou número inventado \| Princípio 1 (`producao/esteira/00-principios.md`) \| O repertório de banco e os substitutos sem foto de `producao/esteira/08-imagem-e-fotografia.md` (seções 2.2 e 4); o protocolo de fotos \|" |
| `claude/novo-site.md`, 77 | "- foto de banco nem gerada por IA;" | "- foto de banco como prova do cliente, nem imagem gerada por IA fora da exceção marcada;" |
| `esteira/modelos/claude-do-projeto.md`, 50 | "  - nenhuma foto de banco nem imagem gerada por IA;" | "  - nenhuma foto de banco como prova do cliente nem imagem gerada por IA fora da exceção marcada; o banco como repertório, com a licença registrada (`producao/esteira/08-imagem-e-fotografia.md`, seção 2.2);" |
| `esteira/modelos/formulario-de-briefing.html`, 425 | "O site nunca usa foto de banco de imagens nem imagem gerada por IA: sem foto real, o site sai com tipografia e mapa." | "O site nunca põe foto de banco no lugar da foto real nem usa imagem gerada por IA: sem foto real do lugar e da equipe, o site sai com tipografia, mapa e repertório de textura." |
| `claude/ferramental.md`, 26 | "  - imagem gerada por IA ou foto de banco;" | "  - ferramenta que gere imagem por IA para o site fora da exceção marcada, ou que sirva foto de banco de outro domínio (o banco entra por download, com a licença registrada);" |
| `esteira/13-tecnologia-e-estrutura.md`, 553 | "- `baixar-fonte.mjs`, `preparar-fotos.mjs` (várias larguras, sem metadados), `gerar-icones.mjs` (`apple-icon.png` e `favicon.ico`) e `capturar-compartilhamento.mjs`;" | "- `baixar-fonte.mjs`, `conferir-fotos.mjs` (o recebimento), `preparar-fotos.mjs` (pelo `sharp`: os pixels de tela, AVIF e WebP, sem metadados), `gerar-icones.mjs` (`apple-icon.png` e `favicon.ico`) e `capturar-compartilhamento.mjs`;" |

- **Motivo:** a regra dita de dois jeitos custa mais do que a própria regra (`esteira/README.md`, seção 5). A linha 25 de
  `esteira/14-funcionalidades/03-galeria.md` ("banco de imagens no lugar do trabalho do cliente") e a linha 63 de
  `esteira/14-funcionalidades/06-presenca.md` (nada de banco no perfil do Google, que mostra o lugar real) ficam como
  estão: já são o banco como prova.

### 9.3 O briefing e o roteiro

#### M19 · `esteira/02-briefing.md`, linhas 23, 99 e 172; `esteira/01-processo.md`, linha 80
- **Classificação:** limitador criativo (muda): o canal padrão, sem regra, é o grupo de mensagem.
- **Ação:** alterar.
- **Texto atual (02, linha 23):** "- **O relógio das 24 horas só começa** quando o briefing completo, as fotos, o logotipo e o contrato chegam ao grupo. Faltando material, anota-se a data em que chegou e o prazo se recalcula."
- **Texto novo (02, linha 23):** "- **O relógio das 24 horas só começa** quando o briefing completo, as fotos, o logotipo e o contrato chegam ao grupo. As fotos e o logotipo chegam como arquivo original, por link ou como Documento, nunca pela galeria do aplicativo de mensagem (`08-imagem-e-fotografia.md`, seção 6.1), e passam pela conferência do recebimento (seção 6.2). Faltando material, ou chegando reduzido, anota-se a data em que chegou o original e o prazo se recalcula."
- **Texto atual (02, linha 99, a célula do meio):** "luz do dia, 1×, sem zoom, nas duas orientações; o protocolo inteiro em `08-imagem-e-fotografia.md`"
- **Texto novo:** "luz do dia, 1×, sem zoom, nas duas orientações; enviadas como arquivo original, pelo canal da seção 6.1; o protocolo inteiro em `08-imagem-e-fotografia.md`"
- **Texto atual (02, linha 172):** "- [ ] Briefing, fotos, logotipo e contrato enviados ao grupo no mesmo dia."
- **Texto novo:** "- [ ] Briefing, fotos, logotipo e contrato enviados ao grupo no mesmo dia; as fotos e o logotipo como arquivo original (link ou Documento)."
- **Texto atual (01, linha 80):** "- **Sai:** o briefing completo, as fotos, o logotipo e o contrato, enviados ao grupo no mesmo dia."
- **Texto novo:** "- **Sai:** o briefing completo, as fotos e o logotipo em arquivo original (link ou Documento) e o contrato, enviados ao grupo no mesmo dia."
- **Motivo:** o canal decide a resolução.

#### M20 · `esteira/modelos/formulario-de-briefing.html`, linha 432
- **Classificação:** limitador criativo (muda).
- **Ação:** alterar.
- **Texto atual:** "        <tr><td>Tem arquivo digital?</td><td>Peça pelo WhatsApp agora, em SVG, PDF ou PNG</td></tr>"
- **Texto novo:** "        <tr><td>Tem arquivo digital?</td><td>Peça agora, em SVG, PDF ou PNG: pelo WhatsApp como Documento (não como foto), por e-mail ou por link</td></tr>"
- **Motivo:** o PNG enviado como foto sai recomprimido.

#### M21 · `01-roteiro-da-sessao.md`, linha 123
- **Classificação:** limitador criativo (muda), na parte do banco; o resto é acréscimo.
- **Ação:** alterar.
- **Texto atual:** "  4. **As fotos:** por `preparar-fotos`, com o `alt` em `conteudo/`; sem foto, os substitutos (`producao/esteira/08-imagem-e-fotografia.md`)."
- **Texto novo:** "  4. **As fotos:** conferidas no recebimento (`conferir-fotos`), preparadas por `preparar-fotos` nos pixels de tela, com o `alt` em `conteudo/`, e a régua da imagem aprovada (`node ferramentas/regua/ampliacao.mjs`); sem foto do cliente, o repertório de banco ou os substitutos (`producao/esteira/08-imagem-e-fotografia.md`, seções 2.2 e 4)."
- **Motivo:** a etapa passa a ter a conferência e a prova.

### 9.4 As ferramentas, as dependências e o desempenho

#### M22 · `claude/novo-site.md`, linha 74: o `sharp` na lista aprovada
- **Classificação:** limitador criativo (muda).
- **Ação:** alterar.
- **Texto atual:** "- dependência fora das do kit. As do kit são a pilha da base, o Playwright da régua, o `@playwright/test` 1.64.0 e o `@axe-core/playwright` 4.13.0, das suítes de ponta a ponta e de acessibilidade (aprovados em 08.10.2026), e, com o formulário ou a Agenda, o `nodemailer` e o `mysql2` (aprovados em 08.10.2026)."
- **Texto novo:** "- dependência fora das do kit. As do kit são a pilha da base, o Playwright da régua, o `@playwright/test` 1.64.0 e o `@axe-core/playwright` 4.13.0, das suítes de ponta a ponta e de acessibilidade (aprovados em 08.10.2026), o `sharp` 0.35.5 (Apache-2.0), de desenvolvimento, para o preparo das fotos (aprovado em 08.11.2026, na reforma da esteira; ele não vai ao site publicado), e, com o formulário ou a Agenda, o `nodemailer` e o `mysql2` (aprovados em 08.10.2026)."
- **Motivo:** a diretriz libera acrescentar dependências; o `sharp` é a ferramenta de preparo de referência, com o padrão
  certo de cor e de metadados (seção 4.7.1). A versão 0.35.5 é de 27.09.2026, publicada há mais de sete dias (a regra do
  `claude/ferramental.md`, linha 24).

#### M23 · `base/ferramentas/preparar-fotos.mjs`: a ferramenta, reescrita
- **Classificação:** limitador criativo (muda).
- **Ação:** alterar (reescrever pelo M8 e pelo código da seção 4.7.1).
- **Textos atuais:**
  - linha 2: "// recorta na proporção pedida, gera as larguras que o leiaute usa em WebP de qualidade 82 e, ao redesenhar"
  - linha 16: "// A foto do iPhone em HEIC não abre no Chrome: exporte como JPEG antes (Fotos > Arquivo > Exportar)."
  - linha 37: "const larguras = (opcao("larguras") ?? "480,960,1440,1920").split(",").map(Number).filter((n) => n > 0).sort((a, b) => a - b);"
  - linha 70: "        g.drawImage(img, x, y, w, h, 0, 0, largura, altura);"
  - linha 71: "        saidas.push({ largura, altura, dados: tela.toDataURL("image/webp", 0.82).split(",")[1] });"
  - linha 84: o aviso "acima de 300 KB: confira a necessidade desta largura"
- **Texto novo:** a ferramenta pela especificação do M8, com estas opções: `--moldura=<px CSS na mesa>`,
  `--celular=<px CSS no celular, padrão 100vw a 390>`, `--proporcao`, `--topo`, `--p3`, `--qualidade-minima=85`. As
  larguras saem de `moldura × [1, 2]` e `celular × [2, 3]`, até o lado do original; o aviso de peso sai; no lugar dele, o
  aviso "o original só alcança N px: a moldura máxima é N ÷ 2 px CSS".
- **Motivo:** o teto de qualidade do kit estava na ferramenta.

#### M24 · `base/ferramentas/conferir-pronto.mjs`, linha 139
- **Classificação:** limitador criativo (muda). A conferência de metadados das linhas 140 a 145 fica (privacidade).
- **Ação:** alterar.
- **Texto atual:** "  if (kb > 400) falha(`${f}: ${kb.toFixed(0)} KB (foto crua? prepare com ferramentas/preparar-fotos.mjs)`);"
- **Texto novo:**

```js
  // A foto crua se reconhece pelo formato e pelos metadados (abaixo), não pelo peso: a capa de 2.880 px em AVIF de
  // qualidade alta pode passar de 400 KB, e os sites de marca não têm teto (producao/qualidade/02-regua.md, bloco 5).
  if (/\.(jpe?g|png|heic|heif|tiff?)$/i.test(f) && kb > 400 && !f.endsWith("compartilhar.jpg")) aviso(`${f}: ${kb.toFixed(0)} KB em ${path.extname(f)} (foto crua? prepare com ferramentas/preparar-fotos.mjs)`);
```

- **Motivo:** a falha empurrava a qualidade para baixo e contradizia a regra "sem teto" da régua (linha 208).

#### M25 · `base/ferramentas/conferir-fotos.mjs` (nova)
- **Classificação:** acréscimo.
- **Ação:** acrescentar o arquivo, pelo esboço da seção 2.5, e a linha na tabela de `base/ferramentas/README.md`, depois
  da linha 14: "| `conferir-fotos.mjs` | Confere os originais recebidos: o lado maior, os megapixels, os bits por pixel, a câmera, a data, o perfil e o orçamento de moldura; reprova a cópia de aplicativo | No dia em que as fotos chegam |"
- **Motivo:** a conferência do recebimento, em dez segundos.

#### M26 · `esteira/15-desempenho.md`, linhas 419 e 422
- **Classificação:** limitador criativo (muda).
- **Ação:** alterar as duas linhas.
- **Texto atual (419):** "  1. **Preparo antes de publicar:** toda imagem é preparada na hora de entrar em `public/`, em WebP (AVIF quando ganhar no tamanho), na largura em que aparece. Os retratos saem em 480 × 480, qualidade 82 (`ferramentas/preparar-fotos.mjs`, em `13-tecnologia-e-estrutura.md`, seção 4)."
- **Texto novo (419):** "  1. **Preparo antes de publicar:** toda imagem é preparada na hora de entrar em `public/`, em AVIF e WebP, nos **pixels de tela** em que aparece (a largura em px CSS × 1, × 2 e, no celular, × 3), numa geração só a partir do original, com a qualidade escolhida pela medida (SSIMULACRA 2 de 85 ou mais nas fotos do cliente) e não por um número fixo (`ferramentas/preparar-fotos.mjs`; `08-imagem-e-fotografia.md`, seção 8)."
- **Texto atual (422):** "  4. **O resto:** `loading="lazy"`, `decoding="async"` e o esqueleto enquanto não chega."
- **Texto novo (422):** "  4. **O resto:** `loading=\"lazy\"`, `decoding=\"async\"` e o esqueleto enquanto não chega. A revelação de uma foto espera o `img.decode()` antes de animar, e nada repinta a foto a cada quadro durante a rolagem (filtro, máscara animada, `backdrop-filter`). Quando a régua dos quadros acusa o travamento, corrige-se a causa (a revelação, o filtro), e não a resolução da foto."
- **Motivo:** no projeto, a regra "só a menor abaixo de 1024 px" trocou a qualidade pelo desempenho
  (`components/foto.tsx`, linhas 17 a 19). O Chromium decodifica as imagens fora da linha principal ("image decoding can
  proceed in parallel on other threads", https://chromium.googlesource.com/chromium/src/+/HEAD/docs/how_cc_works.md) [F];
  o travamento costuma vir do que se faz com a foto, não do tamanho dela [I].

#### M27 · `claude/ferramental.md`, linha 55, e `ferramentas/conferir-ambiente.mjs`, depois da linha 55
- **Classificação:** acréscimo.
- **Ação:** acrescentar.
- **Texto atual (ferramental, 55):** "brew install poppler"
- **Texto novo, depois dela:**

```bash
# A imagem (desde 08.11.2026): a conferência do recebimento e os formatos à mão
brew install exiftool vips libavif webp
# Opcional, para ampliar material de repertório (nunca a foto do cliente): o Upscayl, com janela
brew install --cask upscayl
```

- **Texto novo (conferir-ambiente, depois da linha 55):**

```js
  ["exiftool (a conferência das fotos recebidas)", naPath("exiftool"), false, MAC ? "`brew install exiftool`" : "`sudo apt-get install libimage-exiftool-perl`"],
  ["avifenc e cwebp (os formatos à mão)", naPath("avifenc") && naPath("cwebp"), false, MAC ? "`brew install libavif webp`" : "`sudo apt-get install libavif-bin webp`"],
```

- **Motivo:** a diretriz libera instalar programas; a conferência e a comparação precisam deles. O pacote do Linux para o
  exiftool e o `libavif-bin` não foram verificados [NV].

### 9.5 A régua e o crítico

#### M28 · `qualidade/02-regua.md`: a régua da imagem
- **Classificação:** acréscimo.
- **Ação:** acrescentar a seção 13, depois da linha 548 (o fim do documento). A linha 450 da seção 11 ("Julgar gosto,
  direção de arte, 'cara de IA'") continua: a régua da imagem mede a ampliação, não o gosto.
- **Texto novo (seção 13):**

```markdown
## 13. A régua da imagem (`ampliacao.mjs`)

**O que é.** A régua da nitidez: mede, em cada foto desenhada, a **ampliação efetiva**, quantos pixels de tela cada pixel do arquivo servido ocupa. Roda à parte, como a dos quadros, no mesmo Chrome e contra o mesmo build. Nasceu em 08.11.2026, do estudo `../estudos/2026-11-08-imagem-e-qualidade.md` (seção 5), depois que as fotos do site da Andreia Meireles passaram em todas as rodadas com 2,25× de ampliação numa mesa Retina.

**A conta.** `s` é a escala do arquivo para a caixa pelo `object-fit` (`cover` e `fill`: o maior entre caixa ÷ arquivo na largura e na altura; `contain`: o menor; `none`: `naturalWidth ÷ arquivo`). `A = s × dpr`; o alvo é `s × min(dpr, 2)`. Os pixels do arquivo se leem abrindo o `currentSrc` numa imagem nova: o `naturalWidth` da `<img>` com `srcset` vem dividido pela densidade escolhida (medido no Chrome 156, 08.11.2026).

| Perfil | Janela | dpr |
|---|---|---|
| `mesa-1x`, `mesa-2x` | 1440 × 900 | 1 e 2 |
| `mesa-larga-1x` | 1920 × 1080 | 1 |
| `celular-2x`, `celular-3x` | 390 × 844, toque | 2 e 3 |

| Medida | Classe |
|---|---|
| Alvo acima de 1,25× | **Falha** |
| Alvo entre 1,0 e 1,25× | Aviso |
| A dpr 3, `A` acima de 1,5× | Aviso |
| O elemento com `data-ampliacao-livre` (o motivo no `decisoes.md`) | Fora da conta; nunca a foto do cliente |

**O diagnóstico de cada reprovação:** o `sizes` mente (havia candidato maior no `srcset`); falta a largura (o original tem, o `preparar-fotos` não gerou); falta o original (reduzir a moldura ou pedir o original, `../esteira/08-imagem-e-fotografia.md`, seções 3 e 6.2).

**Como rodar.** `node ferramentas/regua/ampliacao.mjs --base=http://localhost:3000 --pagina=/ --pagina=/<outra>`; o relatório vai para `.regua/ampliacao.json`. Com movimento reduzido (a foto em repouso), rolando a página inteira antes de medir.

**Por que falha desde o primeiro dia, contra a regra da seção 10.** A medida é geométrica: a caixa, o arquivo e a densidade não dependem de julgamento, e a exceção legítima (o desfoque de propósito) tem o atributo próprio. A calibração nos sites de exemplo e no primeiro cliente fica registrada na seção 6, como as outras.

**O que ela não vê.** A nitidez do próprio original (uma foto tremida de 6.000 px passa), a compressão (a medida da qualidade fica no preparo, `../esteira/08-imagem-e-fotografia.md`, seção 8), a imagem de fundo com `image-set()` e o `canvas`: conferência à mão.
```

- **Motivo:** "a única falha de imagem é a 'Imagem sem `alt`'" (diagnóstico, seção 5). O esboço da ferramenta está na
  seção 5.4 deste estudo; o `portar-regua` a copia com o resto, e o `qualidade/regua/README.md` ganha a linha dela.
  A escolha "seção 13, à parte", em vez de um bloco 11, evita mudar a contagem dos "dez blocos" que o kit repete
  (`esteira/README.md`, linhas 186 e 187; `qualidade/02-regua.md`, linha 3).

#### M29 · `qualidade/11-design-e-anti-ia.md`, linha 65: as capturas do crítico
- **Classificação:** limitador criativo (muda): o crítico não via a nitidez.
- **Ação:** alterar dois trechos da linha.
- **Texto atual (trecho 1):** "Mesa: 1440 × 900 a 1×, com as barras de rolagem ocultas. Celular: 390 × 844 a 2×, com toque emulado e sem hover."
- **Texto novo (trecho 1):** "Mesa: 1440 × 900 a 2× (a tela Retina), com as barras de rolagem ocultas. Celular: 390 × 844 a 3×, com toque emulado e sem hover. Mais, desde 08.11.2026, **um recorte 1:1 de cada foto da página**, a 2× na mesa e a 3× no celular, dentro do limite em que o modelo vê a imagem sem reduzi-la: até 2.576 px no lado maior e até 4.784 tokens visuais, contados como ⌈largura ÷ 28⌉ × ⌈altura ÷ 28⌉ (por exemplo, 1.920 × 1.920 ou 2.560 × 1.440; https://platform.claude.com/docs/en/build-with-claude/vision)."
- **Texto atual (trecho 2):** "Formato: JPEG, com qualidade 70 na página inteira e 82 na primeira tela."
- **Texto novo (trecho 2):** "Formato: PNG na primeira tela e nos recortes das fotos; JPEG de qualidade 90 na página inteira, que serve à composição, nunca à nitidez (o modelo reduz a página inteira a 2.576 px no lado maior)."
- **Motivo:** a 1× e em JPEG 70, o crítico nunca viu a foto mole; mesmo a 2×, a página inteira chega ao modelo reduzida.
  Só o recorte 1:1 mostra a nitidez.

### 9.6 A conformidade, o rosto e os componentes

#### M30 · `esteira/17-conformidade-e-normas.md`, depois das linhas 134 e 270
- **Classificação:** legal (acréscimo; fica): licença, direito autoral e direito de imagem.
- **Ação:** acrescentar uma linha à tabela da seção 3.6, depois da linha 134 ("| **Fontes** | …"), e um item à lista,
  depois da linha 270.
- **Texto novo (tabela):** "| **Imagem e vídeo de terceiros** (banco, mockup, modelo de IA de ampliação) | A licença lida no dia do download, com a página guardada em PDF; uma linha por arquivo em `registros/licencas-de-imagem.md` (o arquivo, o banco, o autor, a URL do item e da licença, a data, se foi ampliado por IA). Nenhum banco garante a autorização de quem aparece: pessoa reconhecível só com o termo do modelo conferido, e nunca na saúde. Marca de terceiro visível sai. O arquivo é hospedado no próprio domínio | Lei 9.610/1998; Código Civil, art. 20; a licença de cada banco (`../estudos/2026-11-08-imagem-e-qualidade.md`, seção 6.3) [NV, a leitura jurídica: A CONFIRMAR com advogado] |"
- **Texto novo (lista):** "- [ ] Registro das licenças de cada imagem e vídeo de terceiros, com a página da licença guardada (`registros/licencas-de-imagem.md`)."
- **Motivo:** o banco entra; a prova da licença tem de entrar junto.

#### M31 · `esteira/19-o-padrao-atlas.md`, linha 203: o rosto
- **Classificação:** legal e de respeito à pessoa (fica), com acréscimo.
- **Ação:** acrescentar uma frase ao fim do parágrafo.
- **Texto atual (o fim):** "O que une de verdade é uma foto nova, com a mesma luz e o mesmo fundo."
- **Texto novo (o fim):** "O que une de verdade é uma foto nova, com a mesma luz e o mesmo fundo. Também não se aplicam ao rosto, nem à pessoa inteira, o grão, o véu, a ampliação por IA nem a restauração de rosto (GFPGAN, CodeFormer e afins), que redesenham os traços (`08-imagem-e-fotografia.md`, seção 8.1)."
- **Motivo:** o grão e os véus sobre os rostos descumpriram a regra no projeto (diagnóstico, fator 1); a ampliação por IA,
  agora liberada no repertório, precisa da fronteira escrita.

#### M32 · `componentes/README.md`, linhas 178 e 282; `componentes/inventario/blocos-e-primitivos.md`, linha 72
- **Classificação:** o pedido externo é privacidade (fica); o "entra a fotografia do negócio" como única saída é
  limitador criativo (muda).
- **Ação:** alterar as três linhas.
- **Texto atual (README, 178):** "   - **As imagens dos blocos e dos demos:** vêm do Pinterest, do Freepik, do Flaticon, do Dribbble, do Unsplash, do Midjourney, de retratos fictícios. Saem todas: entra a fotografia do negócio (`../esteira/08-imagem-e-fotografia.md`)."
- **Texto novo (README, 178):** "   - **As imagens dos blocos e dos demos:** vêm do Pinterest, do Freepik, do Flaticon, do Dribbble, do Unsplash, do Midjourney, de retratos fictícios. Saem todas do código (são pedido externo, e a licença de cada uma é incerta): entra a fotografia do negócio ou o repertório de banco baixado, hospedado no próprio domínio e com a licença registrada (`../esteira/08-imagem-e-fotografia.md`, seção 2.2)."
- **Texto atual (README, 282):** "- **Imagens embutidas dos blocos** — Pinterest, Freepik, Flaticon, Dribbble, Themefisher, randomuser, pravatar: saem todas; entra a fotografia do negócio"
- **Texto novo (README, 282):** "- **Imagens embutidas dos blocos** — Pinterest, Freepik, Flaticon, Dribbble, Themefisher, randomuser, pravatar: saem todas; entra a fotografia do negócio ou o repertório de banco com a licença registrada (os retratos fictícios, nunca)"
- **Texto atual (inventário, 72):** "   As de `images.unsplash.com` são de licença livre, mas são pedido externo, vedado pelo kit. A regra é uma só: **toda imagem de bloco sai e entra a fotografia do negócio.**"
- **Texto novo (inventário, 72):** "   As de `images.unsplash.com` são de licença livre, mas são pedido externo, vedado pelo kit. A regra é uma só: **toda imagem de bloco sai do código; entra a fotografia do negócio ou o repertório de banco baixado e hospedado no próprio domínio, com a licença registrada** (`../../esteira/08-imagem-e-fotografia.md`, seção 2.2)."
- **Motivo:** harmonia com M2, sem tocar no pedido externo.

#### M33 · `esteira/modelos/licencas-de-imagem.md` (novo)
- **Classificação:** legal (acréscimo; fica).
- **Ação:** acrescentar o modelo, que o `novo-site` copia para `registros/licencas-de-imagem.md`.
- **Texto novo:**

```markdown
# As licenças das imagens e dos vídeos de terceiros

Uma linha por arquivo publicado que não é do cliente nem do Atlas (`producao/esteira/08-imagem-e-fotografia.md`, seção 2.2; `producao/esteira/17-conformidade-e-normas.md`, seção 3.6). A página da licença, em PDF do dia do download, vai em `material/licencas/` (fora do git).

| Arquivo em `public/` | Banco | Autor | URL do item | Licença (nome e URL) | Download | PDF da licença | Pessoa reconhecível? Termo? | Marca visível? | Ampliado por IA? (ferramenta, modelo) | Tratamento |
|---|---|---|---|---|---|---|---|---|---|---|
| `fotos/textura-linho-1440.avif` | Unsplash | [nome] | [URL] | Unsplash License, https://unsplash.com/license | dd.mm.aaaa | `material/licencas/…pdf` | não | não | não | recorte, cor na paleta |
```

- **Motivo:** a licença que não se registra no dia não se prova depois; três das dez licenças de banco lidas mudaram em
  2026 (seção 6.3).

### 9.7 O que fica como está, com o motivo

| Arquivo, linha | Regra | Por que fica |
|---|---|---|
| `esteira/08`, seção 2.1 | Imagem gerada por IA vedada, com a exceção marcada | Legal na saúde (CFN 856/2026, art. 69, citada na própria seção) e de confiança (as pesquisas citadas). A ampliação por IA de repertório é regra à parte (M9) |
| `esteira/08`, linha 52 | "nunca a foto de banco do modelo que o cliente comprou" | A licença das fotos do modelo fora do programa dele não foi verificada; e elas circulam no ramo |
| `esteira/08`, seção 4 | As restrições dos conselhos | Legal |
| `esteira/08`, seções 5 e 7, item 6 | A autorização de imagem; a licença do fotógrafo | Legal (Código Civil, art. 20; Lei 9.610/1998) |
| `esteira/08`, linha 231; `conferir-pronto.mjs`, linhas 140 a 145 | A foto publicada sem metadados | Privacidade |
| `esteira/08`, seção 9 (o resto) | O vídeo sem som, com pausa, pôster, parado com movimento reduzido, hospedado no domínio | Acessibilidade em lei (Lei 13.146/2015; WCAG 2.2.2) e privacidade |
| `esteira/14-funcionalidades/03-galeria.md`, 25; `06-presenca.md`, 63 | Nada de banco no lugar do trabalho do cliente; nada de banco no perfil do Google | Já é o banco como prova |
| `esteira/19`, linha 203 | Rosto sem filtro | Respeito à pessoa; ganha o acréscimo do M31 |
| `qualidade/02-regua.md`, bloco 3 | "Imagem sem `alt`" é falha | Acessibilidade em lei |

---

## Fontes

**Anthropic:**
- Vision: https://platform.claude.com/docs/en/build-with-claude/vision
- Upload files to Claude: https://support.claude.com/en/articles/8241126-upload-files-to-claude
- Claude Code, Tools reference: https://code.claude.com/docs/en/tools-reference
- Claude Code, Common workflows: https://code.claude.com/docs/en/common-workflows
- Relato não oficial: https://github.com/anthropics/claude-code/issues/45477

**Canais e aparelhos:**
- WhatsApp: https://faq.whatsapp.com/759301289012856/?locale=en_US&cms_platform=iphone · https://faq.whatsapp.com/453914586839706/?locale=en_US&cms_platform=iphone
- Apple: https://support.apple.com/en-us/116944 · https://support.apple.com/guide/iphone/change-advanced-camera-settings-iphb362b394e/ios · https://support.apple.com/en-us/119916 · https://support.apple.com/guide/iphone/share-photos-and-videos-iphf28f17237/ios · https://support.apple.com/guide/iphone/share-photos-and-videos-iphf28f17237/26/ios/26 · https://support.apple.com/en-us/148868 · https://support.apple.com/en-us/148676 · https://support.apple.com/en-us/118229 · https://support.apple.com/guide/photos/export-photos-videos-slideshows-and-memories-pht6e157c5f/mac · https://support.apple.com/en-us/120267 · https://support.apple.com/guide/mail/send-attachments-mlhlp1050/mac · https://support.apple.com/en-us/108329 · https://support.apple.com/en-us/118433 · https://support.apple.com/en-us/126470
- Google: https://support.google.com/photos/answer/6220791 · https://support.google.com/mail/answer/6584 · https://support.google.com/drive/answer/37603 · https://support.google.com/pixelcamera/answer/2838995 · https://support.google.com/pixelcamera/answer/14106982 · https://developer.android.com/media/platform/hdr-image-format
- Samsung: https://www.samsung.com/latin_en/support/mobile-devices/professional-photography-with-galaxy-expert-raw-app/
- WeTransfer: https://wetransfer.com/help-center/subscriptions/plan-limits · https://wetransfer.com/resources/free-file-transfer/wetransfer-free-plan · https://wetransfer.com/resources/free-file-transfer/wetransfer-file-size-limit
- Telegram: https://telegram.org/tour/channels?setln=en · https://telegram.org/faq

**Cor e navegador:**
- WebKit: https://webkit.org/blog/6682/improving-color-on-the-web/
- MDN: https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/naturalWidth · https://developer.mozilla.org/en-US/docs/Glossary/Color_space · https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/browserSettings/colorManagement
- SSIMULACRA 2: https://github.com/cloudinary/ssimulacra2

**Navegador e especificação:**
- WHATWG, imagens: https://html.spec.whatwg.org/multipage/images.html
- MDN: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img · https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decode
- Chromium: https://chromium.googlesource.com/chromium/src/+/HEAD/docs/how_cc_works.md
- caniuse, AVIF: https://github.com/Fyrd/caniuse/blob/main/features-json/avif.json
- O teto de 2× do Twitter, por citação de terceiro: https://www.andreaverlicchi.eu/blog/capping-image-fidelity-2x-minimize-loading-time/ (o original, https://blog.x.com/engineering/en_us/topics/infrastructure/2019/capping-image-fidelity-on-ultra-high-resolution-devices, recusou o acesso)

**Tratamento e ampliação:**
- sharp: https://sharp.pixelplumbing.com/api-output · https://sharp.pixelplumbing.com/api-resize · https://sharp.pixelplumbing.com/api-operation
- libvips: https://www.libvips.org/install.html · ImageMagick: https://imagemagick.org/download/
- Real-ESRGAN: https://github.com/xinntao/Real-ESRGAN · https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesrgan-ncnn-vulkan-20220424-macos.zip
- Upscayl: https://github.com/upscayl/upscayl · https://github.com/upscayl/upscayl/blob/main/renderer/locales/en.json · https://github.com/upscayl/upscayl-ncnn
- waifu2x: https://github.com/nagadomi/waifu2x · https://github.com/nihui/waifu2x-ncnn-vulkan
- chaiNNer: https://github.com/chaiNNer-org/chaiNNer · https://github.com/chaiNNer-org/chaiNNer/wiki/05--CLI
- SUPIR: https://github.com/Fanghua-Yu/SUPIR/blob/master/LICENSE
- OpenModelDB: https://github.com/OpenModelDB/open-model-database
- Topaz: https://docs.topazlabs.com/topaz-gigapixel/tgai-vs-tg · Pixelmator Pro: https://www.apple.com/pixelmator-pro/
- NTIRE 2025: https://arxiv.org/abs/2504.14582 · NTIRE 2026: https://arxiv.org/abs/2604.17306
- SwinIR, HAT, GFPGAN e CodeFormer: os arquivos LICENSE e README dos repositórios oficiais no GitHub, lidos em 08.11.2026

**Bancos de imagem e de vídeo:**
- Pexels: https://www.pexels.com/license/ · https://www.pexels.com/terms-of-service/ · https://www.pexels.com/api/documentation/
- Unsplash: https://unsplash.com/license · https://unsplash.com/terms · https://unsplash.com/plus/license · https://help.unsplash.com/en/articles/6536967 · https://unsplash.com/documentation · https://help.unsplash.com/en/articles/2511271
- Pixabay: https://pixabay.com/service/license-summary/ · https://pixabay.com/service/terms/ · https://pixabay.com/api/docs/
- Mixkit: https://mixkit.co/license/
- Coverr: https://coverr.co/license
- Freepik/Magnific: https://magnific.com/legal/terms-of-use · docs.magnific.com
- Burst: https://www.shopify.com/stock-photos/licenses/shopify-some-rights-reserved
- Reshot: https://elements.envato.com/learn/reshot-retiring
- StockSnap.io: todas as páginas oficiais recusaram o acesso em 08.11.2026

**Mockups:** https://www.mockupworld.co/about-mockup-world/ · https://www.mockupworld.co/faq/ · https://ls.graphics/terms-of-service · https://ls.graphics/unlimited-access · https://ls.graphics/free-mockups · https://angle.sh/pricing · https://angle.sh/terms · https://angle.sh/updates · https://artboard.studio/terms-and-agreement/licenses · https://previewed.app/pricing · https://previewed.app/changelog · https://shots.so/terms · https://www.rotato.app/about/terms · https://www.rotato.app/about/eula · https://www.rotato.app/pricing · https://www.rotato.app/blog/releases · https://help.figma.com/hc/en-us/articles/360042296374-Figma-Community-copyright-and-licensing · https://www.figma.com/legal/community-paid-resource-license/ · https://minimalmockups.com/

**Do kit e do projeto (lidos em 08.11.2026):** `estudos/2026-11-08-por-que-o-site-saiu-simples.md`; `esteira/00`, `01`, `02`,
`03`, `04`, `08`, `11`, `13`, `15`, `17`, `19`; `esteira/nichos/README.md` e `nutricao.md`; `esteira/modelos/`;
`qualidade/02-regua.md`, `11-design-e-anti-ia.md` e `regua/`; `base/ferramentas/preparar-fotos.mjs` e `conferir-pronto.mjs`;
`claude/`; `componentes/`; no projeto, `components/foto.tsx`, `decisoes.md` e `material/fotos/sessao-2026-11/LEIAME.md`.
