import type { NextConfig } from "next";
import { contato } from "./conteudo/contato";
import { lerTecnicas, montarPolitica } from "./ferramentas/politica.mjs";

// O modo de saída (producao/esteira/18-publicacao-e-manutencao.md, seção 1). O padrão fica escrito aqui (o
// novo-site o escolhe pelo plano e pelos módulos); a variável SAIDA só o troca numa compilação.
// - "estatico": o site sem formulário nem Agenda, servido pela hospedagem comum, sem servidor.
//   Gera out/; o postbuild grava o .htaccess com os cabeçalhos (ferramentas/gerar-htaccess.mjs).
// - "servidor": o web app Node.js da Hostinger, que força o standalone. Obrigatório com formulário,
//   Agenda ou relatório de acessos (o conferir-pronto acusa a combinação errada).
const servidor = (process.env.SAIDA ?? "estatico") === "servidor";

// O domínio do cliente, sem "www": uma fonte só, conteudo/contato.ts.
const dominio = contato.dominio;
const desenvolvimento = process.env.NODE_ENV === "development";
// Ligue SITE_NO_DOMINIO=1 nas variáveis do web app só na virada do domínio: antes, o
// endereço temporário da hospedagem serve para conferir o site novo (producao/esteira/13, seção 5).
const noDominio = process.env.SITE_NO_DOMINIO === "1";
// O rascunho e a homologação no web app ficam fora da busca: ligue SITE_HOMOLOGACAO=1 nas variáveis do web app
// e desligue na virada do domínio (producao/esteira/18-publicacao-e-manutencao.md, seções 2.2 e 6.2). No estático, o mesmo
// vem do RASCUNHO=1 do gerar-htaccess.
const homologacao = process.env.SITE_HOMOLOGACAO === "1";

// A política de conteúdo: tudo do próprio site (producao/esteira/13-tecnologia-e-estrutura.md, seções 5 e 5.4;
// producao/esteira/17-conformidade-e-normas.md, seção 4). Uma fonte só, ferramentas/politica.mjs, que o gerar-htaccess.mjs
// também usa no estático: as duas saem iguais. Os blocos por técnica (o WASM, o worker de blob:, a textura do .glb, o
// vídeo em fluxo) se ligam em politica.json, com a razão também no decisoes.md (desde 10.11.2026).
const politica = montarPolitica({ dominio, desenvolvimento, tecnicas: lerTecnicas() });

const seguranca = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Content-Security-Policy", value: politica },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "geolocation=(), microphone=(), camera=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // O noindex por cabeçalho, e não por Disallow no robots.txt: o robô bloqueado não leria o noindex.
  ...(homologacao ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
];

const nextConfig: NextConfig = servidor
  ? {
      // O standalone, como a Hostinger o compila no web app Node.js (producao/esteira/13-tecnologia-e-estrutura.md,
      // seção 5.1): a medição local é a do que vai ao ar. Sobe com PORT=3100 npm run servidor.
      output: "standalone",
      poweredByHeader: false,
      // A compilação no web app da Hostinger (14.11.2026, medido no site da Andreia Meireles, 13.11.2026): o Turbopack
      // abre um processo de Node para o PostCSS, e no hPanel o processo saía antes de conectar ("exits with status 0
      // before connecting", no CSS da fonte do next/font/local). O build é o do webpack (package.json, `next build
      // --webpack`), que roda o PostCSS no próprio processo, com a geração das páginas num processo só. Igual pixel a
      // pixel nas 10 páginas daquele site (producao/esteira/18-publicacao-e-manutencao.md, seção 2.2).
      experimental: { cpus: 1 },
      async headers() {
        return [
          { source: "/:caminho*", headers: seguranca },
          // O endereço temporário da Hostinger sempre fora da busca, pelo nome dele, e não só pela variável
          // SITE_HOMOLOGACAO: no site da Andreia Meireles (13.11.2026), com a variável posta no hPanel, o build saiu sem o
          // X-Robots-Tag (producao/esteira/18-publicacao-e-manutencao.md, seção 6.2). Depois da virada, ele redireciona
          // para o domínio, que não leva este cabeçalho.
          {
            source: "/:caminho*",
            has: [{ type: "host" as const, value: "(?<temporario>.+)\\.hostingersite\\.com" }],
            headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
          },
        ];
      },
      async redirects() {
        return [
          // www converge para o domínio raiz.
          { source: "/:caminho*", has: [{ type: "host", value: `www.${dominio}` }], destination: `https://${dominio}/:caminho*`, permanent: true },
          // O endereço temporário da hospedagem converge só depois da virada.
          ...(noDominio
            ? [{ source: "/:caminho*", has: [{ type: "host" as const, value: "(?<temporario>.+)\\.hostingersite\\.com" }], destination: `https://${dominio}/:caminho*`, permanent: true }]
            : []),
        ];
      },
    }
  : {
      poweredByHeader: false,
      output: "export",
      // A pasta por página (/servicos/index.html): a hospedagem comum serve sem reescrita.
      trailingSlash: true,
      // Sem servidor, não há otimização de imagem: as fotos saem prontas do preparar-fotos.
      images: { unoptimized: true },
    };

export default nextConfig;
