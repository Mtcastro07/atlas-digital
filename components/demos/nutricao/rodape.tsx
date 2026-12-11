import Link from "next/link";

import { paginas, rodape, type IdDaPagina } from "@/conteudo/demos/nutricao";

import { NumeroDoWhatsapp } from "./pecas";

// O rodapé · o verso da prancha (o vinho): quem atende, com o conselho por extenso (D2), o endereço e o horário, as
// páginas, o colofão (com o apoio de ferramenta automatizada: CFN 856/2026, art. 37), o selo de ficção e o crédito do
// plano. Em cada página (dentro do invólucro do template), para a raiz da beterraba da cena 6 passar por cima dele.
// (N6, 10.12.2026.)

export function Rodape({ atual }: { atual?: IdDaPagina }) {
  return (
    <footer className="rodape grade" id="rodape" data-cena="rodape" data-ancora="rodape">
      <div className="rodape-quem" data-ancora="rodape-quem">
        <p className="nome-do-rodape">{rodape.nome}</p>
        <p className="t-corpo">
          {rodape.quem[0]}
          <br />
          {rodape.quem[1]}
        </p>
      </div>
      <div className="rodape-onde t-corpo" data-ancora="rodape-onde">
        <p>
          {rodape.endereco[0]}
          <br />
          {rodape.endereco[1]}
        </p>
        <p>
          {rodape.horario[0]}
          <br />
          {rodape.horario[1]}
        </p>
        <p>
          <NumeroDoWhatsapp />
        </p>
      </div>
      <nav className="rodape-paginas t-corpo" aria-label={rodape.navegacao} data-ancora="rodape-paginas">
        {paginas.map((p) => (
          <Link key={p.id} href={p.caminho} aria-current={p.id === atual ? "page" : undefined}>
            {p.rotulo}
          </Link>
        ))}
      </nav>
      <p className="t-rotulo rodape-colofao" data-ancora="rodape-colofao">
        {rodape.colofao}
      </p>
      <p className="t-rotulo rodape-selo" data-ancora="rodape-selo">
        {rodape.selo}
      </p>
      <p className="t-rotulo rodape-credito" data-ancora="rodape-credito">
        {rodape.credito}
      </p>
    </footer>
  );
}
