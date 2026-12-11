import Link from "next/link";

import { metadadosDaPagina } from "@/components/demos/nutricao/metadados";
import { AcaoWhatsApp, DESENHOS, EmLinhas, EmLinhasNaMesa, Fio, NumeroDoWhatsapp, ParteNaPeca } from "@/components/demos/nutricao/pecas";
import { Rodape } from "@/components/demos/nutricao/rodape";
import { CAPA_PENDENTE, TocarCapa } from "@/components/ilhas/demos/nutricao/capa";
import { EmendasCortadas } from "@/components/ilhas/demos/nutricao/emendas";
import { TamborDasTrocas } from "@/components/ilhas/demos/nutricao/tambor";
import { inicio, paginaDe, partesDaLinha } from "@/conteudo/demos/nutricao";

export const metadata = metadadosDaPagina("inicio");

// A consulta (o início), as seis cenas de direcao/demos/nutricao/inicio.html (D13) e o rodapé. As duas cenas sob medida do
// Essencial: a capa ("O corte primeiro", ilhas/demos/nutricao/capa.tsx) e o pico (o tambor, tambor.tsx); a emenda da capa
// com a cena 2 pela rolagem (CSS) e as duas emendas cortadas (E1, emendas.tsx) são revelação. As geometrias das emendas e
// dos fios de chamada são as da tela, sem mudar um número. (N6, 10.12.2026; agente construtor, a pedido do condutor
// simulado; a ratificar pelo condutor real.)
// N7 (11.12.2026), o celular pelas telas aprovadas (D16; direcao/demos/nutricao/celular-inicio.html): as mesmas cenas e o
// mesmo texto; só as peças desenhadas (aria-hidden) ganham o que o celular desenha: a capa em camadas do desenho do
// celular (o mesmo momento), o fio da legenda pela esquerda (D10), os fios e os nomes da anatomia dentro de cada peça
// (.na-peca, com as coordenadas da tela), a abóbora em pose própria e o fio da moldura; as emendas E1 também no celular.
// N8 (D18, 11.12.2026): o h2 da cena 2 com a quebra desenhada na mesa (item 3); na cena 6, a mensagem entre aspas logo
// depois do título, sem a frase de interface (item 2).
// D22 (11.12.2026): o horário da cena 6 com os algarismos tabulares, a classe do preço (item 2); e um espaço entre as
// marcas vizinhas que o texto sem o CSS (o robô) lia coladas (item 3): a ação e o vínculo ao lado dela, os dois caminhos e
// os nomes da anatomia. Na fila (flex) e antes de uma caixa posta por cima, o espaço sozinho não se desenha.

const { capa, primeiraConsulta, plano, retorno, ausencia, pedido } = inicio;
const valores = paginaDe("valores");
const consultorio = paginaDe("consultorio");

/** As camadas da capa (o protótipo da N5): a base, os anéis de fora para dentro e o brilho, em cada metade. Cada camada
 *  tem o desenho da mesa (capa-metade-*, a partir de 64rem) e o do celular (celular-metade-*, N7): um <picture>, para cada
 *  largura baixar só o seu. */
const CAMADAS = [
  ["base", "base"],
  ["aneis fora", "aneis-fora"],
  ["aneis meio", "aneis-meio"],
  ["aneis dentro", "aneis-dentro"],
  ["brilho", "brilho"],
] as const;

/** A emenda cortada, com a geometria da tela (inicio.html): a reta de cada lado, a faca e as tintas. */
function Emenda({ qual, estilo }: { qual: "2-3" | "5-6"; estilo: Record<string, string> }) {
  return (
    <div className="corte-emenda" aria-hidden="true" data-emenda={qual} style={estilo as React.CSSProperties}>
      <div className="corte-par">
        <div className="corte-depois" />
        <div className="corte-tampa" />
      </div>
      <div className="corte-faca" />
    </div>
  );
}

// O y do corte no meio da página (--corte-yc) e o ponto da faca que muda de tinta (--corte-ate-pivo) ficam em
// nutricao.css, por largura: na mesa, os da tela da mesa; no celular, os da tela do celular (o corte pelo meio, yc 0).
const EMENDA_23 = {
  "--corte-m": "-0.158384",
  "--corte-mabs": "0.158384",
  "--corte-k": "1.012465",
  "--corte-ang": "171.000deg",
  "--corte-giro": "9.000deg",
  "--corte-fx": "100cqw",
  "--corte-antes": "var(--campo)",
  "--corte-depois": "var(--card)",
};
const EMENDA_56 = {
  "--corte-m": "0.158384",
  "--corte-mabs": "0.158384",
  "--corte-k": "1.012465",
  "--corte-ang": "9.000deg",
  "--corte-giro": "-9.000deg",
  "--corte-fx": "0px",
  "--corte-antes": "var(--foreground)",
  "--corte-depois": "var(--background)",
};

/** O nome de uma parte, na caixa da cena a 1440 (E4): `antes`, quando o nome fica à esquerda do fio. Com um espaço antes
 *  (D22, item 3), como o ParteNaPeca. */
const Parte = ({ nome, x, y, tom = "escuro", antes = false }: { nome: string; x: number; y: number; tom?: "claro" | "escuro"; antes?: boolean }) => (
  <>
    {" "}
    <span className={`t-legenda nome-da-parte ${tom}${antes ? " antes" : ""}`} style={{ left: x, top: y }}>
      {nome}
    </span>
  </>
);

export default function PaginaInicial() {
  const [nervura, talo] = primeiraConsulta.nomes;
  const [pescoco, casca, sementes, polpa, cavidade] = retorno.nomes;
  const [folha, taloDaBeterraba, cascaDaBeterraba, raiz] = pedido.nomes;
  return (
    <>
      <main id="conteudo" tabIndex={-1} data-displays="0">
        {/* Cena 1 · a capa: a beterraba cortada ao meio, que sangra à direita e desce ao campo da cena 2. */}
        <section className="secao-cena cena-capa grade" id="cena-1" data-ancora="cena-1" data-cena="1" data-capa="objeto" data-abertura="objeto">
          <h1 className="titulo-da-capa" data-ancora="capa-titulo">
            <EmLinhas linhas={capa.titulo} />
          </h1>
          <div className="capa-texto" data-ancora="capa-texto">
            <p className="t-rotulo capa-definicao" data-ancora="capa-definicao">
              {capa.definicao}
            </p>
            <p className="t-lide lide" data-ancora="capa-lide">
              {capa.lide}
            </p>
            <p className="t-corpo capa-amostra apagado" data-ancora="capa-amostra">
              {capa.amostra}
            </p>
            <div className="acoes" data-ancora="capa-acoes">
              <AcaoWhatsApp faca ancora="acao-principal" />{" "}
              <Link className="ligacao t-corpo" href={valores.caminho}>
                {capa.secundaria}
              </Link>
            </div>
          </div>
          <script dangerouslySetInnerHTML={{ __html: CAPA_PENDENTE }} />
          <figure
            className="capa-objeto capa-em-camadas"
            data-ancora="capa-objeto"
            data-quebra="a beterraba cortada sangra à direita, e a metade de baixo atravessa a emenda para o campo da cena 2"
          >
            {([1, 2] as const).map((n) => (
              <div key={n} className={`deriva deriva-${n}`}>
                <div className={`metade metade-${n}`}>
                  {CAMADAS.map(([classe, arquivo]) => (
                    <picture key={arquivo}>
                      <source media="(min-width: 64rem)" srcSet={`${DESENHOS}/capa-metade-${n}-${arquivo}.svg`} width={760} height={820} />
                      <img className={classe} src={`${DESENHOS}/celular-metade-${n}-${arquivo}.svg`} alt="" width={420} height={460} fetchPriority={arquivo === "base" ? "high" : undefined} />
                    </picture>
                  ))}
                </div>
              </div>
            ))}
            <span className="faca" />
          </figure>
          <p className="t-legenda capa-legenda" data-ancora="capa-legenda">
            {capa.legenda.vista}
          </p>
          <Fio className="fio-de-chamada capa-fio so-mesa" viewBox="0 0 150 30" chamadas={[{ d: "M8,11 H124", ponto: [124, 11] }]} />
          {/* D10: o fio da legenda desce pela margem e chega à casca da metade de cima pela esquerda, sem riscá-la. */}
          <Fio className="fio-de-chamada capa-fio so-celular" viewBox="0 0 160 150" chamadas={[{ d: "M6,2 V128 H150", ponto: [150, 128] }]} />
          <TocarCapa />
        </section>

        {/* Cena 2 · a primeira consulta, no campo da polpa. */}
        <section className="secao-cena cena-campo cena-2 grade" id="cena-2" data-cena="2" data-ancora="cena-2">
          <h2 className="t-h2 cena-2-titulo" data-ancora="cena-2-titulo">
            <EmLinhasNaMesa linhas={primeiraConsulta.titulo} />
          </h2>
          <div className="cena-2-texto" data-ancora="cena-2-texto">
            <p className="t-lide">{primeiraConsulta.lide}</p>
            <p className="t-corpo">{primeiraConsulta.exames}</p>
            <p className="t-corpo">{primeiraConsulta.formato}</p>
          </div>
          <div className="chamadas chamadas-couve" aria-hidden="true">
            <Fio className="fio-de-chamada" viewBox="0 0 1440 760" largura={1440} altura={760} chamadas={[{ d: "M768,711 L842,700 H854", ponto: [768, 711] }]} />
            <Fio className="fio-de-chamada no-verso" viewBox="0 0 1440 760" largura={1440} altura={760} chamadas={[{ d: "M579,594 L800,470 H812", ponto: [579, 594] }]} />
            <Parte nome={nervura} x={817} y={460} tom="claro" />
            <Parte nome={talo} x={859} y={690} />
          </div>
        </section>

        {/* Cena 3 · o pico: o plano por escrito e o tambor das trocas. */}
        <section className="secao-cena cena-miolo cena-3 grade" id="cena-3" data-ancora="cena-3" data-cena="3">
          <Emenda qual="2-3" estilo={EMENDA_23} />
          <figure className="emenda-couve" aria-hidden="true" data-ancora="emenda-couve" data-quebra="a folha de couve atravessa a emenda, do campo da polpa (cena 2) ao miolo do plano">
            <img src={`${DESENHOS}/emenda-couve.svg`} alt="" width={740} height={600} loading="lazy" />
            <Fio className="fio-de-chamada fios-da-peca so-celular" viewBox="228 176 740 600" esticado raio={6.53} chamadas={[{ d: "M915.5,697.1 L983.88,740 H1010", ponto: [915.5, 697.1] }]} />
            <ParteNaPeca nome={talo} x={105.68} y={94} />
            <Fio className="fio-de-chamada fios-da-peca no-verso so-celular" viewBox="228 176 740 600" esticado raio={6.53} chamadas={[{ d: "M727.2,579.5 L878.88,452 H905", ponto: [727.2, 579.5] }]} />
            <ParteNaPeca nome={nervura} x={91.49} y={46} tom="claro" />
          </figure>
          <p className="t-legenda couve-legenda" data-ancora="emenda-couve-legenda">
            {primeiraConsulta.legenda.vista}
          </p>
          <div className="plano-texto" data-ancora="plano-texto">
            <h2 className="t-h2" data-ancora="plano-titulo">
              {plano.titulo}
            </h2>
            <div className="plano-corpo" data-ancora="plano-corpo">
              {plano.texto.map((t) => (
                <p key={t} className="t-corpo">
                  {t}
                </p>
              ))}
              <p className="t-corpo forte">{plano.entrega}</p>
            </div>
          </div>
          <TamborDasTrocas rotulo={plano.tambor.rotulo} refeicoes={plano.tambor.refeicoes} partes={partesDaLinha} pasta={DESENHOS} />
          <p className="t-legenda ressalva" data-ancora="plano-ressalva">
            {plano.ressalva}
          </p>
        </section>

        {/* Cena 4 · o retorno, na matéria da abóbora. */}
        <section className="secao-cena cena-abobora cena-4 grade" id="cena-4" data-cena="4" data-ancora="cena-4">
          <figure
            className="cena4-abobora"
            aria-hidden="true"
            data-ancora="retorno-objeto"
            data-quebra="a metade da abóbora, cortada ao comprido, atravessa a cena em diagonal: a ponta do pescoço sobe à cena 3, e o bojo desce ao verso da cena 5"
          >
            <picture>
              <source media="(min-width: 64rem)" srcSet={`${DESENHOS}/cena4-abobora-comprido.svg`} width={1440} height={1240} />
              <img src={`${DESENHOS}/cena4-abobora-celular.svg`} alt="" width={300} height={780} loading="lazy" />
            </picture>
            <Fio
              className="fio-de-chamada fios-da-peca so-celular"
              viewBox="0 0 300 780"
              esticado
              chamadas={[
                { d: "M245.5,89.9 L202,58 H190", ponto: [245.5, 89.9] },
                { d: "M186.5,490.3 L2,564 H-10", ponto: [186.5, 490.3] },
                { d: "M59.6,550 L2,588 H-10", ponto: [59.6, 550] },
                { d: "M152.3,537.3 L2,612 H-10", ponto: [152.3, 537.3] },
                { d: "M107,583.9 L2,636 H-10", ponto: [107, 583.9] },
              ]}
            />
            <ParteNaPeca nome={pescoco} x={63.33} y={7.44} esq />
            <ParteNaPeca nome={cavidade} x={-3.33} y={72.31} esq />
            <ParteNaPeca nome={casca} x={-3.33} y={75.38} esq />
            <ParteNaPeca nome={sementes} x={-3.33} y={78.46} esq />
            <ParteNaPeca nome={polpa} x={-3.33} y={81.54} esq />
          </figure>
          <div className="chamadas chamadas-abobora" aria-hidden="true">
            <Fio
              className="fio-de-chamada"
              viewBox="0 0 1440 1000"
              largura={1440}
              altura={1000}
              chamadas={[
                { d: "M1196,246 L1000,150 H988", ponto: [1196, 246] },
                { d: "M693,651 L600,600 H588", ponto: [693, 651] },
                { d: "M842,696 L600,690 H588", ponto: [842, 696] },
                { d: "M741,735 L620,780 H608", ponto: [741, 735] },
                { d: "M926,648 L1140,580 H1152", ponto: [926, 648] },
              ]}
            />
            <Parte nome={pescoco} x={983} y={140} antes />
            <Parte nome={casca} x={583} y={590} antes />
            <Parte nome={sementes} x={583} y={680} antes />
            <Parte nome={polpa} x={603} y={770} antes />
            <Parte nome={cavidade} x={1157} y={570} />
          </div>
          <div className="retorno-texto" data-ancora="retorno-texto">
            <h2 className="t-h2" data-ancora="retorno-titulo">
              {retorno.titulo}
            </h2>
            <p className="t-lide">{retorno.lide}</p>
            <p className="t-corpo">{retorno.ajuste}</p>
            <p className="t-corpo">{retorno.continuidade}</p>
          </div>
          <p className="t-legenda cena4-legenda" data-ancora="retorno-legenda">
            <span aria-hidden="true">{retorno.legenda.vista}</span>
            <span className="so-leitor">{retorno.legenda.lida}</span>
          </p>
        </section>

        {/* Cena 5 · o que este site não tem: o verso da prancha e a moldura vazia. */}
        <section className="secao-cena cena-verso cena-5 grade" id="cena-5" data-cena="5" data-ancora="cena-5">
          <div className="ausencia-texto" data-ancora="ausencia-texto">
            <h2 className="t-h2" data-ancora="ausencia-titulo">
              {ausencia.titulo}
            </h2>
            <p className="t-lide">{ausencia.lide}</p>
            <p className="t-corpo verso-miudo">{ausencia.norma}</p>
          </div>
          <figure className="moldura-vazia" aria-hidden="true" data-ancora="ausencia-moldura">
            <img src={`${DESENHOS}/cena5-moldura.svg`} alt="" width={534} height={420} loading="lazy" />
          </figure>
          <p className="t-legenda moldura-legenda" data-ancora="ausencia-legenda">
            {ausencia.legenda.vista}
          </p>
          <Fio className="fio-de-chamada no-verso moldura-fio so-mesa" viewBox="0 0 60 100" chamadas={[{ d: "M52,99.5 H40 L44,12", ponto: [44, 12] }]} />
          {/* No celular, a moldura fica de pé sobre a emenda cortada 5 → 6, e o fio desce da legenda ao alto dela. */}
          <Fio className="fio-de-chamada no-verso moldura-fio so-celular" viewBox="0 0 40 60" chamadas={[{ d: "M2,2 H20 V56", ponto: [20, 56] }]} />
        </section>

        {/* Cena 6 · o pedido de horário, em dois grupos: o ato e o miúdo. */}
        <section className="secao-cena cena-6 grade" id="cena-6" data-ancora="cena-6" data-cena="6">
          <Emenda qual="5-6" estilo={EMENDA_56} />
          <figure
            className="cena6-beterraba"
            aria-hidden="true"
            data-ancora="pedido-objeto"
            data-quebra="a beterraba inteira atravessa as duas emendas: as folhas sobem ao verso da cena 5, a raiz desce ao rodapé"
          >
            <img src={`${DESENHOS}/cena6-beterraba-inteira.svg`} alt="" width={800} height={1325} loading="lazy" />
            <Fio
              className="fio-de-chamada fios-da-peca so-celular"
              viewBox="0 0 640 1060"
              esticado
              raio={7.14}
              chamadas={[
                { d: "M470,300 L531.45,170 H560", ponto: [470, 300] },
                { d: "M287,351 L88.55,330 H60", ponto: [287, 351] },
                { d: "M123.3,600 L48.55,690 H20", ponto: [123.3, 600] },
              ]}
            />
            <ParteNaPeca nome={folha} x={87.5} y={16.04} />
            <ParteNaPeca nome={taloDaBeterraba} x={9.38} y={31.13} esq />
            <ParteNaPeca nome={cascaDaBeterraba} x={3.13} y={65.09} esq />
            <Fio className="fio-de-chamada fios-da-peca no-verso so-celular" viewBox="0 0 640 1060" esticado raio={7.14} chamadas={[{ d: "M287,856 L351.45,904 H380", ponto: [287, 856] }]} />
            <ParteNaPeca nome={raiz} x={59.38} y={85.28} tom="claro" />
          </figure>
          <div className="chamadas chamadas-beterraba" aria-hidden="true">
            <Fio
              className="fio-de-chamada"
              viewBox="0 0 1440 800"
              largura={1440}
              altura={800}
              chamadas={[
                { d: "M1158,65 L1082,110 H1070", ponto: [1158, 65] },
                { d: "M1149,209 L1000,176 H988", ponto: [1149, 209] },
                { d: "M944,520 L902,470 H890", ponto: [944, 520] },
                { d: "M1174,790 L1230,768 H1242", ponto: [1174, 790] },
              ]}
            />
            <Parte nome={folha} x={1065} y={100} antes />
            <Parte nome={taloDaBeterraba} x={983} y={166} antes />
            <Parte nome={cascaDaBeterraba} x={885} y={460} antes />
            <Parte nome={raiz} x={1247} y={758} />
          </div>
          <div className="pedido-texto">
            <div className="pedido-ato" data-ancora="pedido-ato">
              <h2 className="t-h2" data-ancora="pedido-titulo">
                {pedido.titulo}
              </h2>
              <p className="t-h3 mensagem" data-ancora="pedido-mensagem">
                “{pedido.mensagem}”
              </p>
              <div className="pedido-acao" data-ancora="pedido-acao">
                <AcaoWhatsApp faca />{" "}
                <NumeroDoWhatsapp className="ligacao tabular numero" ancora="pedido-numero" />
              </div>
              <p className="t-corpo apagado so-na-demo" data-ancora="pedido-so-na-demo">
                {pedido.soNaDemo}
              </p>
            </div>
            <div className="pedido-miudo t-corpo" data-ancora="pedido-miudo">
              <p className="t-lide prazo" data-ancora="pedido-prazo">
                {pedido.prazo}
              </p>
              <p className="horario tabular" data-ancora="pedido-horario">
                {pedido.horario}
              </p>
              <p data-ancora="pedido-o-que-dizer">{pedido.oQueDizer}</p>
              <p data-ancora="pedido-dado-de-saude">{pedido.dadoDeSaude}</p>
              <nav className="caminhos" aria-label={pedido.caminhos.rotulo} data-ancora="pedido-caminhos">
                <Link className="ligacao" href={valores.caminho}>
                  {pedido.caminhos.valores}
                </Link>{" "}
                <Link className="ligacao" href={consultorio.caminho}>
                  {pedido.caminhos.consultorio}
                </Link>
              </nav>
            </div>
          </div>
          <p className="t-legenda cena6-legenda" data-ancora="pedido-legenda">
            <span aria-hidden="true">{pedido.legenda.vista}</span>
            <span className="so-leitor">{pedido.legenda.lida}</span>
          </p>
        </section>
        <EmendasCortadas />
      </main>
      <Rodape atual="inicio" />
    </>
  );
}
