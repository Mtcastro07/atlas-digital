import Link from "next/link";
import { Fragment } from "react";

import { legais, paginas, paginasLegais, rodape, type IdDaPagina, type IdDaPaginaLegal } from "@/conteudo/demos/nutricao";

import { NumeroDoWhatsapp } from "./pecas";
import { SimboloDeAcessibilidade } from "./simbolos";

// O rodapé · o verso da prancha (o vinho): quem atende, com o conselho por extenso (D2), o endereço e o horário, as
// páginas, o colofão (com o apoio de ferramenta automatizada: CFN 856/2026, art. 37), o selo de ficção e o crédito do
// plano. Em cada página (dentro do invólucro do template), para a raiz da beterraba da cena 6 passar por cima dele.
// (N6, 10.12.2026.)
// D20, item 7 (11.12.2026): em toda página, os dois avisos ("Privacidade" e "Acessibilidade", as páginas legais, que não
// contam no limite de três) num grupo próprio, logo depois das páginas; o símbolo de acessibilidade, com o nome dele,
// antes do vínculo "Acessibilidade", que se chama só pela palavra. O símbolo fica por cima do respiro da esquerda do
// vínculo (sem receber o ponteiro): o toque nele é o toque no vínculo, e o anel de foco envolve os dois.
// D22, itens 2 e 3: o horário com os algarismos tabulares (a classe do preço); e um espaço entre os vínculos das páginas e
// entre os dois avisos, para o texto sem o CSS (o robô) não colar "A consultaValores" nem "PrivacidadeAcessibilidade"; na
// grade e na fila, o espaço sozinho entre dois itens não se desenha.

export function Rodape({ atual }: { atual?: IdDaPagina | IdDaPaginaLegal }) {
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
        <p className="tabular">
          {rodape.horario[0]}
          <br />
          {rodape.horario[1]}
        </p>
        <p>
          <NumeroDoWhatsapp />
        </p>
      </div>
      <nav className="rodape-paginas t-corpo" aria-label={rodape.navegacao} data-ancora="rodape-paginas">
        {paginas.map((p, i) => (
          <Fragment key={p.id}>
            {i > 0 && " "}
            <Link href={p.caminho} aria-current={p.id === atual ? "page" : undefined}>
              {p.rotulo}
            </Link>
          </Fragment>
        ))}
      </nav>
      <nav className="rodape-avisos t-corpo" aria-label={legais.navegacao} data-ancora="rodape-avisos">
        {paginasLegais.map((p, i) => (
          <Fragment key={p.id}>
            {i > 0 && " "}
            <span className={`aviso aviso-${p.id}`}>
              {p.id === "acessibilidade" && <SimboloDeAcessibilidade nome={legais.simbolo} />}
              <Link href={p.caminho} aria-current={p.id === atual ? "page" : undefined}>
                {p.rotulo}
              </Link>
            </span>
          </Fragment>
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
