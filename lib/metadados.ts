import type { Metadata } from "next";

import { paginaDe, type IdDaPagina } from "@/conteudo/site";
import { prazos } from "@/conteudo/prazos";

// Os metadados de cada página do site (título, descrição, endereço
// canônico e compartilhamento). A imagem de compartilhamento do início é o
// cartão da marca (public/compartilhar.jpg); a de cada página interna, desde
// a decisão 55 (28.11.2026), um cartão composto como o do início
// (public/compartilhar/<id>.jpg; até ali, a foto da abertura). As duas saem de
// ferramentas/capturar-compartilhamento.mjs. Os sites de exemplo
// (app/demos/) usam metadadosDoExemplo, abaixo: o cartão deles é a primeira
// tela do próprio site.

const imagemDeCompartilhamento = {
  url: "/compartilhar.jpg",
  width: 1200,
  height: 630,
  alt: `Atlas Digital — o rascunho do seu site em ${prazos.horas}h. Sites para o comércio local de Niterói.`,
};

export function metadadosDaPagina(id: IdDaPagina): Metadata {
  const pagina = paginaDe(id);
  const imagem =
    id === "inicio"
      ? imagemDeCompartilhamento
      : { url: `/compartilhar/${id}.jpg`, width: 1200, height: 630, alt: `${pagina.titulo}: o cartão da página, com a marca do Atlas.` };
  return {
    title: pagina.titulo,
    description: pagina.descricao,
    alternates: { canonical: pagina.caminho },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "Atlas Digital",
      url: pagina.caminho,
      title: pagina.titulo,
      description: pagina.descricao,
      images: [imagem],
    },
    twitter: {
      card: "summary_large_image",
      title: pagina.titulo,
      description: pagina.descricao,
      images: [imagem.url],
    },
  };
}

type Exemplo = {
  /** O nome do estabelecimento fictício (o nome do site no cartão). */
  nome: string;
  titulo: string;
  descricao: string;
  caminho: string;
  /** O nicho do site de exemplo (o id de simulador.sites): dá o cartão, public/simulador/<nicho>-compartilhar.jpg. */
  nicho: string;
};

/**
 * Os metadados de uma página de site de exemplo. O noindex vem do layout de
 * app/demos. O cartão de compartilhamento é a primeira tela do site, em
 * 1200 × 630 (ferramentas/capturar-simulador.mjs): o vendedor manda o
 * endereço pelo WhatsApp, e sem as marcações og: ele chegava cru (régua,
 * bloco 3; até 07/10, os sites de exemplo não as tinham).
 */
export function metadadosDoExemplo({ nome, titulo, descricao, caminho, nicho }: Exemplo): Metadata {
  const imagem = { url: `/simulador/${nicho}-compartilhar.jpg`, width: 1200, height: 630, alt: `${nome}: a primeira tela do site de exemplo.` };
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: { type: "website", locale: "pt_BR", siteName: nome, url: caminho, title: titulo, description: descricao, images: [imagem] },
    twitter: { card: "summary_large_image", title: titulo, description: descricao, images: [imagem.url] },
  };
}
