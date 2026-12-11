import Link from "next/link";

import { NavegacaoDaNutricao } from "@/components/ilhas/demos/nutricao/navegacao";
import { cabecalho, negocio, paginas } from "@/conteudo/demos/nutricao";

import { AcaoWhatsApp } from "./pecas";

// O cabeçalho da Nutrição Icaraí, em toda página (o layout): a placa da porta (o nome e, embaixo, quem atende, com o
// registro: o CRN à vista em toda página, também no celular), as três páginas, o lugar e a ação. No celular, a placa e as
// três páginas numa linha (sem "Menu": D9, item 3; até quatro vínculos à vista); o lugar e a ação saem (a capa os tem; em
// Valores e no Consultório, a ação só do celular embaixo do lide, D16). Na 404, também sai (D20, item 4; antes, numa
// terceira linha, como desenhada em D16): o "Voltar à consulta" é o único botão cheio. (N6, 10.12.2026; N7, 11.12.2026.)
// D22, item 3: o espaço entre o nome e quem atende, para o texto sem o CSS (o robô) não colar "Nutrição IcaraíMaria"; na
// placa (grade), o espaço sozinho entre dois itens não se desenha.

export function Cabecalho() {
  const itens = paginas.map(({ id, caminho, rotulo }) => ({ id, caminho, rotulo }));
  return (
    <header className="cabecalho grade" data-ancora="cabecalho">
      <Link className="placa" href={negocio.caminho} data-ancora="cabecalho-nome">
        <span className="nome">{cabecalho.nome}</span>{" "}
        <span className="t-rotulo">{cabecalho.identificacao}</span>
      </Link>
      <NavegacaoDaNutricao itens={itens} rotulo={cabecalho.navegacao} />
      <p className="lugar t-rotulo" data-ancora="cabecalho-lugar">
        {cabecalho.lugar[0]}
        <br />
        {cabecalho.lugar[1]}
      </p>
      <AcaoWhatsApp pequena ancora="cabecalho-acao" />
    </header>
  );
}
