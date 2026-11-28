import { CartaViva } from "@/components/ilhas/carta-viva";
import { MapaDeNiteroi } from "@/components/ilhas/mapa-de-niteroi";
import { Meridiano } from "@/components/ilhas/meridiano";
import { Portas } from "@/components/paginas/portas";
import { Capa } from "@/components/secoes/capa";
import { Destaques } from "@/components/secoes/destaques";
import { Fim } from "@/components/secoes/fim";
import { Fundacao } from "@/components/secoes/fundacao";
import { Orcamento } from "@/components/secoes/orcamento";
import { Passos } from "@/components/secoes/passos";
import { Viagem } from "@/components/secoes/viagem";
import { capaDoAtlas, jsonLd } from "@/lib/dados-estruturados";
import { metadadosDaPagina } from "@/lib/metadados";

export const metadata = metadadosDaPagina("inicio");

/**
 * O início: só o essencial sobre o Atlas, numa ordem de decisão (desde
 * 03/10, a pedido do usuário; o resto se aprofunda na página de cada
 * assunto):
 * 1. a capa — a proposta e a ação, sozinhas na primeira tela (o que vem
 *    primeiro e por último numa sequência é o que mais se retém: efeito de
 *    posição serial, Murdock, 1962);
 * 2. os destaques e os nichos — o padrão de execução, primeiro na ordem do
 *    argumento da ata (IV.1);
 * 3. o trabalho, em caixas que se empilham — o valor antes do preço
 *    (Karmarkar, Shiv e Knutson, 2015: o preço visto primeiro faz julgar
 *    pelo custo; o produto visto primeiro, pelo que ele entrega);
 * 4. o orçamento, na tabela de 28/08 — um passo pequeno, sem cadastro,
 *    antes da conversa (pé na porta: Freedman e Fraser, 1966);
 * 5. a condição de fundação — a escassez verdadeira junto da decisão de
 *    preço (Worchel, Lee e Adewole, 1975);
 * 6. as seis portas — para quem quer ler mais antes de decidir;
 * 7. a chamada final — a ação de novo, no fim.
 * Desde 19.11.2026, as telas quietas da N6 (o contrato da construção, seção 6.2), com o motor do N5 (ilhas/carta-viva.tsx).
 * Os tons alternam a partir da capa: navy, névoa, navy, névoa, navy,
 * névoa, navy.
 */
export default function Inicio() {
  return (
    <>
      {/* A viagem do globo ao balcão (a parte AS; decisões 36 e 37): envolve a capa; sem WebGL, na pausa e com movimento
          reduzido, a capa como sempre e o balcão parado logo abaixo. */}
      <Viagem>
        <Capa />
      </Viagem>
      <Destaques />
      <Passos />
      <Orcamento />
      <Fundacao destino="#orcamento" />
      <Portas />
      <Fim />
      {/* O motor do início (o protótipo N5, portado; o contrato da construção, seção 4.14): o globo que gira, a carta que se
          desdobra na rolagem e o ponto de bronze que narra as cenas. Desenha num canvas e num ponto fixos, por portal no
          <body>; parado, valem os pôsteres de cada cena. */}
      <CartaViva />
      {/* O meridiano do celular (N7.2, a parte K): o ponto que desce a régua dos Destaques e o traço dos Passos com a
          rolagem, e o pouso do ponto do Fim. Só abaixo de 1024 px. */}
      <Meridiano />
      {/* O mapa de Niterói (a parte N): a carta em faixa do litoral, de Itacoatiara à entrada da baía, por trás das cenas,
          só abaixo de 1024 px; liga as fatias depois da carga. */}
      <MapaDeNiteroi />
      {/* O site e o negócio local ficam aqui, e não no layout raiz: os sites de demonstração (app/demos/) não são o Atlas. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(capaDoAtlas)} />
    </>
  );
}
