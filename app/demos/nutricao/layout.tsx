import type { Viewport } from "next";

import { Cabecalho } from "@/components/demos/nutricao/cabecalho";
import { textoDaNutricao, tituloDaNutricao } from "@/components/demos/nutricao/fontes";
import { cabecalho } from "@/conteudo/demos/nutricao";

import "./nutricao.css";

// A Nutrição Icaraí, site do plano Essencial (três páginas, o limite do plano), construída na N6 sobre as telas aprovadas
// (D13; direcao/demos/nutricao/). O layout guarda o que atravessa as páginas: a raiz do site (o tom, as fontes), o "Pular
// para o conteúdo" e o cabeçalho, com a navegação que leva a troca de página. O conteúdo de cada página e o rodapé vêm do
// template (o invólucro que entra e sai) e da página. O selo de ficção e o noindex vêm do layout comum (app/demos/).
// (10.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor real.)

export const viewport: Viewport = { themeColor: "#fbe2ea" };

export default function LayoutDaNutricao({ children }: { children: React.ReactNode }) {
  return (
    <div data-demo="nutricao" className={`${tituloDaNutricao.variable} ${textoDaNutricao.variable}`}>
      <a className="pular" href="#conteudo">
        {cabecalho.pular}
      </a>
      <Cabecalho />
      {/* O fundo da troca de página (D18, item 6): parado e fora da vista; a navegação o acende no tom da página nova. */}
      <span className="fundo-da-troca" aria-hidden="true" />
      {children}
    </div>
  );
}
