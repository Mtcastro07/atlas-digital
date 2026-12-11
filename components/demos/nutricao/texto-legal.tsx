import { legais, type IdDaPaginaLegal, type TextoLegal } from "@/conteudo/demos/nutricao";

import { EmLinhas } from "./pecas";
import { Rodape } from "./rodape";

// Uma página legal da Nutrição Icaraí (o aviso de privacidade, a declaração de acessibilidade; D20, item 7): obrigação, e
// não conteúdo, fora do limite de três páginas (o cabeçalho segue com três). A composição é a de Valores, na folha, sem
// peça nova: o h1 em duas linhas, a segunda recuada quatro colunas na mesa e uma no celular (como "Quanto custa / cada
// consulta."), o lide embaixo e os blocos no talão, cada um com o fio em cima: o h2 nas quatro primeiras colunas e o texto
// corrido a partir da quinta, na mesma linha do recuo do título, a até 75 caracteres por linha. A data no pé, à direita,
// como a identificação de Valores. O noindex vem do layout de app/demos; o selo de ficção, do rodapé de toda página.
// (11.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor real.)

export function PaginaLegal({ id, texto }: { id: IdDaPaginaLegal; texto: TextoLegal }) {
  return (
    <>
      <main id="conteudo" tabIndex={-1} data-displays="0" data-ancora={`legal-${id}`}>
        <section className="secao-cena legal-abertura grade" data-ancora="legal-cena-1" data-abertura="composicao">
          <h1 className="legal-titulo" data-ancora="legal-titulo">
            <EmLinhas linhas={texto.titulo} />
          </h1>
          <p className="t-lide legal-lide" data-ancora="legal-lide">
            {texto.lide}
          </p>
          <div className="legal-blocos" data-ancora="legal-blocos">
            {texto.blocos.map((b) => (
              <div key={b.titulo} className="legal-bloco">
                <h2 className="t-h3">{b.titulo}</h2>
                <div className="legal-texto t-corpo">
                  {b.paragrafos?.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {b.itens && (
                    <ul>
                      {b.itens.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="t-corpo legal-data" data-ancora="legal-data">
            {legais.data(texto.data)}
          </p>
        </section>
      </main>
      <Rodape atual={id} />
    </>
  );
}
