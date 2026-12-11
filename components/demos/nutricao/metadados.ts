import type { Metadata } from "next";

import { metadadosDoExemplo } from "@/lib/metadados";
import { naoEncontrada, negocio, paginaDe, paginaLegalDe, type IdDaPagina, type IdDaPaginaLegal } from "@/conteudo/demos/nutricao";

// Os metadados das três páginas da Nutrição Icaraí (o noindex vem do layout de app/demos). O <title>: no início, inteiro,
// com a marca; nas outras, com " · Nutrição Icaraí"; e, sempre, " · demonstração". A descrição leva "Estabelecimento
// fictício."; o cartão, o título curto e a descrição curta (conteudo/demos/nutricao.ts, o tipo Pagina). (N6, 10.12.2026.)
// D20 (11.12.2026): a descrição própria da 404 (item 4) e os metadados das duas páginas legais (item 7).

const DEMONSTRACAO = "demonstração";
const FICTICIO = "Estabelecimento fictício.";

export function metadadosDaPagina(id: IdDaPagina): Metadata {
  const p = paginaDe(id);
  const titulo = id === "inicio" ? `${p.titulo} · ${DEMONSTRACAO}` : `${p.titulo} · ${negocio.nome} · ${DEMONSTRACAO}`;
  const base = metadadosDoExemplo({ nome: negocio.nome, titulo, descricao: `${p.descricao} ${FICTICIO}`, caminho: p.caminho, nicho: "nutricao" });
  const cartao = { title: p.tituloCurto, description: `${p.descricaoCurta} ${FICTICIO}` };
  return { ...base, openGraph: { ...base.openGraph, ...cartao }, twitter: { ...base.twitter, ...cartao } };
}

export const tituloDaNaoEncontrada = (rotulo: string) => `${rotulo} · ${negocio.nome} · ${DEMONSTRACAO}`;

/** A página que não existe (D20, item 4; normas T14): o título da demo e a descrição própria, com "Estabelecimento
 *  fictício." (antes, a do Atlas, do layout raiz). Sem endereço canônico nem cartão: a página não existe. */
export const metadadosDaNaoEncontrada = (): Metadata => ({
  title: tituloDaNaoEncontrada(naoEncontrada.rotulo),
  description: `${naoEncontrada.descricao} ${FICTICIO}`,
});

/** As páginas legais (D20, item 7): os metadados das três páginas, pelos mesmos campos (o título com a marca e
 *  " · demonstração", a descrição com "Estabelecimento fictício.", o canônico e o cartão). O noindex vem do layout de
 *  app/demos. */
export function metadadosDaPaginaLegal(id: IdDaPaginaLegal): Metadata {
  const p = paginaLegalDe(id);
  const titulo = `${p.titulo} · ${negocio.nome} · ${DEMONSTRACAO}`;
  const base = metadadosDoExemplo({ nome: negocio.nome, titulo, descricao: `${p.descricao} ${FICTICIO}`, caminho: p.caminho, nicho: "nutricao" });
  const cartao = { title: p.tituloCurto, description: `${p.descricaoCurta} ${FICTICIO}` };
  return { ...base, openGraph: { ...base.openGraph, ...cartao }, twitter: { ...base.twitter, ...cartao } };
}
