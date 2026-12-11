import type { Metadata } from "next";

import { metadadosDoExemplo } from "@/lib/metadados";
import { negocio, paginaDe, type IdDaPagina } from "@/conteudo/demos/nutricao";

// Os metadados das três páginas da Nutrição Icaraí (o noindex vem do layout de app/demos). O <title>: no início, inteiro,
// com a marca; nas outras, com " · Nutrição Icaraí"; e, sempre, " · demonstração". A descrição leva "Estabelecimento
// fictício."; o cartão, o título curto e a descrição curta (conteudo/demos/nutricao.ts, o tipo Pagina). (N6, 10.12.2026.)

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
