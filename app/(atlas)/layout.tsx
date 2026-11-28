import { Ancoras } from "@/components/ilhas/ancoras";
import { LuzDoCursor } from "@/components/ilhas/luz-do-cursor";
import { RolagemSuave } from "@/components/ilhas/rolagem-suave";
import { VidroLiquido } from "@/components/ilhas/vidro-liquido";
import { Cabecalho } from "@/components/secoes/cabecalho";
import { Rodape } from "@/components/secoes/rodape";

// As páginas do site do Atlas (o grupo "(atlas)" não entra no endereço).
// Desde 01/10, a pedido do usuário, cada assunto tem a sua página:
// início, para quem, planos, orçamento, o trabalho, o Atlas e dúvidas. O
// layout guarda o que atravessa as páginas — o cabeçalho de vidro, o
// rodapé — e as ilhas que delegam ou que
// refazem a leitura a cada página (luz do cursor e botão magnético,
// âncoras, refração do vidro). Os sites de demonstração (app/demos/)
// ficam fora deste grupo: não recebem nada disto.

export default function LayoutDoAtlas({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Cabecalho />
      {/* Os displays declarados (a conferir-escala, caso d; a decisão 38, item 6): o máximo de uma página, o início (o cartaz
          do Fim, a marca dos Passos e os totais do montador). shortcut: um teto para todas as páginas; por página, quando o
          roteiro de cenas pedir. */}
      <main id="conteudo" data-displays="3">{children}</main>
      <Rodape />
      <LuzDoCursor />
      <Ancoras />
      <VidroLiquido />
      <RolagemSuave />
    </>
  );
}
