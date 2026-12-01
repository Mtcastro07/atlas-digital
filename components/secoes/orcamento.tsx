import { Envelope, Secao } from "@/components/estrutura";
import { Montador } from "@/components/ilhas/montador";
import { Apoio, Lide } from "@/components/tipografia";
import { buttonVariants } from "@/components/ui/button";
import { falarNoWhatsApp, mensagens, orcamento, simulador } from "@/conteudo/site";
import { linkWhatsApp } from "@/lib/whatsapp";

/** O aviso para quem está sem script: o montador precisa dele, e a conversa pode começar pelo WhatsApp. */
function SemScript() {
  return (
    <noscript>
      <Apoio className="mt-6">{orcamento.semScript}</Apoio>
      <a href={linkWhatsApp(mensagens.contato)} rel="noopener noreferrer" className={buttonVariants({ className: "mt-4" })}>
        {falarNoWhatsApp}
      </a>
    </noscript>
  );
}

/**
 * O montador de orçamento, na névoa (o bloco claro de decisão), no início: o texto à esquerda e o painel à direita. O
 * aviso para quem está sem script fica sob o texto. Na mesa, desde 19.11.2026, a tela 05 (o contrato da construção,
 * seção 4.4): o texto deixa de ficar preso, e o painel (a ilha) ocupa a coluna da direita. A rota das etapas saiu na
 * decisão 45, e a maquete que entrou no lugar dela, na 49; com elas saíram a segunda linha da grade e a altura mínima de
 * 741 px, que deixavam 222 px vazios sob o painel (a rodada 5, item 5).
 */
export function Orcamento() {
  return (
    <Secao id="orcamento" tom="claro" mapa={3}>
      <Envelope className="grid items-start gap-12 lg:grid-cols-[415px_1fr] lg:gap-x-16 lg:gap-y-0">
        <div data-ancora="texto">
          <p className="text-rotulo font-semibold text-accent lg:text-pequeno">{orcamento.rotulo}</p>
          {/* Num parágrafo só, que quebra onde couber: em linhas fixas, a coluna estreita partia cada uma em duas.
              No degrau dos números (24 a 36 px), como era: no dos títulos de seção, quebraria em quatro ou cinco
              linhas ao lado do painel. */}
          <h2 className="mt-3.5 text-numero lg:tracking-titulo">{orcamento.titulo.join(" ")}</h2>
          <Lide className="mt-6">{orcamento.lide}</Lide>
          {/* a decisão 50 (27.11.2026): a mensalidade, num rótulo discreto junto à descrição (sem permanência mínima desde 30.11.2026) */}
          <p className="mt-4 text-rotulo font-semibold text-muted-foreground lg:text-pequeno">{orcamento.permanencia}</p>
          <SemScript />
        </div>
        <Montador privacidade={orcamento.privacidade} inicio />
      </Envelope>
    </Secao>
  );
}

/**
 * A figura da página Orçamento (desde 16/10): o próprio montador, com a
 * tabela completa (ilhas/montador.tsx), logo abaixo do título "Dois
 * toques, valor exato." — a abertura e a ferramenta numa cena só, e a
 * primeira tela, na mesa, já com o plano para escolher. Até 16/10, a
 * figura era a equação (plano mais módulos é igual a criação mais
 * mensalidade), num cartão parado que repetia o lide, e o montador vinha
 * numa seção à parte, na mesma névoa, com a borda de cima no pé da
 * primeira tela (o crítico de fora: a abertura mais pobre das seis). O
 * aviso para quem está sem script vem antes do painel.
 */
export function MontadorDaPagina() {
  return (
    <>
      <SemScript />
      <Montador
        privacidade={orcamento.privacidade}
        completo={{
          textos: orcamento.completo,
          sites: simulador.sites.map(({ plano, nome, caminho }) => ({ plano, nome, caminho })),
        }}
      />
    </>
  );
}
