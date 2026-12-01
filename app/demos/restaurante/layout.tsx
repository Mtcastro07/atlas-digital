import type { Viewport } from "next";

import { Barrado } from "@/components/demos/restaurante/barrado";
import { textoDaCasa, tituloDaCasa } from "@/components/demos/restaurante/fontes";
import { PortaDoSalao } from "@/components/ilhas/demos/restaurante/porta";
import { SalaoVivo } from "@/components/ilhas/demos/restaurante/salao-vivo";
import { CabecalhoFixo } from "@/components/transicao-de-pagina";
import { barra, expediente, fechamentos, paginas, porta, pratosDoDia, restauranteSite as casa } from "@/conteudo/demos/restaurante";
import type { Dia } from "@/lib/demos/relogio";
import { real } from "@/lib/demos/restaurante/pedido";

import "./restaurante.css";

// A Cozinha do Ingá, site de restaurante do plano Profissional no simulador, refeito pelo padrão Atlas em 09.10.2026
// (registros/demos/restaurante/identidade.md, seção 8): a parede do salão. O layout guarda o que atravessa as páginas:
// a porta de vidro, o barrado do pé da parede, a ilha do salão (as cenas, as peças, o balanço da lousa) e os filtros:
// o giz, que o texto escrito na lousa recebe, e a caneta, a do guardanapo e do que se escreve à mão no papel.

// O papel da casa de hoje (o verde-claro da comanda, desde 09.10.2026), e não o creme antigo.
export const viewport: Viewport = { themeColor: "#eef0e4" };

// O dia de hoje não se calcula no servidor (30.11.2026). Até então, o dia vinha do servidor, com um ISR de 10 minutos
// (revalidate = 600) para o prato de hoje e a plaquinha da porta: o primeiro visitante depois de um período sem visitas
// via o dia errado (numa segunda às 17h29, o site no ar dizia "Hoje, sábado"). Agora as páginas
// são estáticas, como o resto do site, e o dia se decide no navegador: o script abaixo, bloqueante e antes de tudo,
// grava o dia de Niterói em data-hoje no invólucro, antes da primeira pintura; as páginas desenham as variantes de
// todos os dias ([data-so-dia]), e o CSS (restaurante.css) mostra só a de hoje. Sem script, nenhum dia é afirmado.
// A regra do dia é a de lib/demos/relogio.ts (o fuso pelo nome, 0 = domingo). A ilha do salão (salao-vivo.tsx) refaz o
// atributo a cada página, para a navegação pelo cliente, onde o React não executa o script.
const DIA_DO_SALAO = `(function(){try{var n={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short"}).format(new Date())];if(n!==undefined)document.currentScript.parentElement.setAttribute("data-hoje",String(n))}catch(e){}})()`;

const DIAS: readonly Dia[] = [0, 1, 2, 3, 4, 5, 6];

export default function LayoutDoSalao({ children }: { children: React.ReactNode }) {
  const naPorta = paginas.filter((p) => p.naBarra).map(({ id, caminho, rotulo }) => ({ id, caminho, rotulo }));
  // O prato curto e o preço de cada dia, já formatados: a porta escolhe o de hoje no navegador.
  const pratos = DIAS.map((d) => {
    const prato = pratosDoDia[d];
    return prato ? `${prato.curto}, ${real(prato.preco)}` : null;
  });
  return (
    // suppressHydrationWarning: o script abaixo grava data-hoje antes de o React hidratar.
    <div data-demo="restaurante" className={`rs-salao ${tituloDaCasa.variable} ${textoDaCasa.variable}`} suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: DIA_DO_SALAO }} />
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        {/* O giz: a mão que ondula (o ruído largo), o traço que treme (o fino), as falhas do giz no quadro e o pó em volta. */}
        <filter id="giz-do-salao" x="-4%" y="-12%" width="108%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3" result="grao" />
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="1" seed="8" result="onda" />
          <feDisplacementMap in="SourceGraphic" in2="onda" scale="3" xChannelSelector="R" yChannelSelector="G" result="torto" />
          <feDisplacementMap in="torto" in2="grao" scale="1.5" result="tremido" />
          <feComponentTransfer in="grao" result="falhas">
            <feFuncA type="discrete" tableValues="1 1 0.45 1 0.85 1 0.6 1 1" />
          </feComponentTransfer>
          <feComposite in="tremido" in2="falhas" operator="in" result="giz" />
          <feGaussianBlur in="giz" stdDeviation="0.9" result="po" />
          <feComponentTransfer in="po" result="poeira">
            <feFuncA type="linear" slope="0.45" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode in="poeira" />
            <feMergeNode in="giz" />
          </feMerge>
        </filter>
        <filter id="caneta-do-salao" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="5" result="tremor" />
          <feDisplacementMap in="SourceGraphic" in2="tremor" scale="5" />
        </filter>
      </svg>
      <CabecalhoFixo>
        <PortaDoSalao
          nome={casa.nome}
          descricao={porta.descricao}
          inicio={casa.caminho}
          paginas={naPorta}
          rotuloDasPaginas={barra.navegacao}
          pedido={paginas.find((p) => p.id === "pedido")!.caminho}
          acao={casa.acao.curto}
          textos={porta}
          expediente={expediente}
          fechamentos={fechamentos}
          pratos={pratos}
        />
      </CabecalhoFixo>
      <main id="conteudo" tabIndex={-1} className="rs-conteudo">
        {children}
      </main>
      <Barrado />
      <SalaoVivo />
    </div>
  );
}
