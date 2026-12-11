import { metadadosDaPagina } from "@/components/demos/nutricao/metadados";
import { AcaoWhatsApp, EmLinhas } from "@/components/demos/nutricao/pecas";
import { Rodape } from "@/components/demos/nutricao/rodape";
import { emMinutos, emReais, valores } from "@/conteudo/demos/nutricao";

export const metadata = metadadosDaPagina("valores");

// Valores: a abertura da tela aprovada (telas.html, "valores-abertura": o talão de recibo, com o h1 composto em duas
// linhas, a tabela na grade, o pagamento e a identificação embaixo, como a assinatura do verbete). O preço só aqui, nunca
// maior que o nome do serviço (D2). Embaixo da abertura, o que a tela não desenha (N6, composto no sistema da tela): as
// duas perguntas, com o h2 só para o leitor de tela (D14, resposta 4), na mesma grade e com o mesmo fio do talão, e a ação.
// Na porta da mesa (D15, item 1), a linha do retorno volta às duas linhas da tela, e a identificação, para cima da dobra.
// (N6, 10.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor real.)
// N7 (11.12.2026), o celular pela tela aprovada (D16, a escolha C; direcao/demos/nutricao/celular-valores-c.html): a ação do
// WhatsApp só do celular embaixo do lide, antes da tabela (a ação ao lado do preço); na mesa, fora por display: none (e
// fora da árvore de acessibilidade); o talão em fichas na grade de quatro colunas.
// N8 (D18, item 8; D17, item 4): as âncoras da tela do celular com o mesmo nome no site (cada ficha de serviço:
// valores-primeira e valores-retorno). A "valores-pagamento" fica na linha do pagamento, como na tela da mesa: a do
// celular dá o mesmo nome à ficha inteira, e uma caixa não cabe nas duas.

export default function PaginaDosValores() {
  return (
    <>
      <main id="conteudo" tabIndex={-1} className="pagina-miolo" data-displays="0">
        <section className="secao-cena valores-abertura grade" data-ancora="valores-cena-1" data-abertura="composicao">
          <h1 className="valores-titulo" data-ancora="valores-titulo">
            <EmLinhas linhas={valores.titulo} />
          </h1>
          <p className="t-lide valores-lide" data-ancora="valores-lide">
            {valores.lide}
          </p>
          <div className="acao-da-abertura so-celular" data-ancora="valores-acao-abertura">
            <AcaoWhatsApp faca />
          </div>
          <div className="itens" data-ancora="valores-itens">
            {valores.itens.map((item) => (
              <div key={item.id} className="item" data-ancora={`valores-${item.id}`}>
                <h2 className="t-h2 servico">{item.nome}</h2>
                <p className="t-corpo duracao tabular">{emMinutos(item.duracao)}</p>
                <p className="t-h3 preco tabular">{emReais(item.preco)}</p>
                <p className="t-corpo compreende">{item.compreende}</p>
              </div>
            ))}
            <div className="item pagamento">
              <p className="t-corpo servico" data-ancora="valores-pagamento">
                {valores.pagamento}
              </p>
              <p className="t-corpo remarcacao" data-ancora="valores-remarcacao">
                {valores.remarcacao}
              </p>
            </div>
          </div>
          <p className="t-corpo valores-quem" data-ancora="valores-quem">
            {valores.identificacao}
          </p>
        </section>
        <section className="secao-cena valores-perguntas grade" aria-labelledby="perguntas" data-ancora="valores-perguntas">
          <h2 id="perguntas" className="so-leitor">
            {valores.perguntas.titulo}
          </h2>
          {valores.perguntas.itens.map((p) => (
            <div key={p.pergunta} className="pergunta">
              <h3 className="t-h3">{p.pergunta}</h3>
              <p className="t-corpo">{p.resposta}</p>
            </div>
          ))}
          <p className="fecho" data-ancora="valores-acao">
            <AcaoWhatsApp />
          </p>
        </section>
      </main>
      <Rodape atual="valores" />
    </>
  );
}
