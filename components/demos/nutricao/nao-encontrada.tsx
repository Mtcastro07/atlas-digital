import Link from "next/link";

import { DESENHOS, EmLinhas } from "@/components/demos/nutricao/pecas";
import { Rodape } from "@/components/demos/nutricao/rodape";
import { naoEncontrada, negocio, paginaDe } from "@/conteudo/demos/nutricao";

// A página que não existe (telas.html, "nao-encontrada"): o título, as três páginas como vínculos no texto, a volta e a
// moldura com a meia beterraba em traço (o espécime fora do fio: o que não está aqui). A volta sem a seta: a seta é só da
// ação do WhatsApp (K3). Um componente só para os dois caminhos que a mostram: o [...resto] (o endereço desconhecido,
// desenhado no servidor) e o not-found.tsx (a fronteira do Next, no navegador). (N6, 10.12.2026; D15, item 3.)
// N8 (D18, item 8; D17, itens 3 e 4): o desenho num <picture>, para o servidor não o anunciar como pré-carregamento em toda
// página (a 404 vai no pacote de cada página, pela fronteira do not-found, e o aviso do console dizia "sem uso"). E as
// âncoras das duas telas aprovadas, a da mesa (telas.html) e a do celular (celular-nao-encontrada.html), que dão nomes
// diferentes à mesma caixa: o <main> leva a da cena do celular (a mesma caixa da seção), a ação leva a "voltar" e o
// parágrafo dela a "acao", e a moldura fica dentro de uma caixa do mesmo tamanho, cada uma com um nome.

export function PaginaNaoEncontrada() {
  const { antes, vinculos, entre, ultimo, fim } = naoEncontrada.texto;
  return (
    <>
      <main id="conteudo" tabIndex={-1} data-displays="0" data-ancora="nao-encontrada">
        <section className="secao-cena nao-encontrada grade" data-ancora="nao-encontrada-cena" data-abertura="composicao">
          <div className="nao-encontrada-texto">
            <h1 data-ancora="nao-encontrada-titulo">
              <EmLinhas linhas={naoEncontrada.titulo} />
            </h1>
            <p className="t-lide" data-ancora="nao-encontrada-texto">
              {antes}
              {vinculos.map((v, i) => (
                <span key={v.id}>
                  {i === vinculos.length - 1 ? ultimo : i > 0 ? entre : null}
                  <Link className="ligacao" href={paginaDe(v.id).caminho}>
                    {v.texto}
                  </Link>
                </span>
              ))}
              {fim}
            </p>
            <p data-ancora="nao-encontrada-acao">
              <Link className="acao" href={negocio.caminho} data-ancora="nao-encontrada-voltar">
                {naoEncontrada.voltar}
              </Link>
            </p>
          </div>
          <div className="nao-encontrada-quadro" data-ancora="nao-encontrada-desenho">
            <figure className="nao-encontrada-moldura" data-ancora="nao-encontrada-moldura">
              <picture className="sem-pre-carga">
                <img src={`${DESENHOS}/nao-encontrada-beterraba.svg`} alt="" width={300} height={300} />
              </picture>
              <figcaption className="t-legenda">{naoEncontrada.legenda.vista}</figcaption>
            </figure>
          </div>
        </section>
      </main>
      <Rodape />
    </>
  );
}
