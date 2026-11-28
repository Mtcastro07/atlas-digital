import Link from "next/link";

import { Envelope } from "@/components/estrutura";
import { CabecalhoRetratil } from "@/components/ilhas/cabecalho-retratil";
import { ControleDoMovimento } from "@/components/ilhas/controle-do-movimento";
import { MenuCelular } from "@/components/ilhas/menu-celular";
import { NavegacaoDoAtlas } from "@/components/ilhas/navegacao-do-atlas";
import { Logotipo } from "@/components/marca/logotipo";
import { IconeWhatsApp } from "@/components/icones";
import { buttonVariants } from "@/components/ui/button";
import { acaoOrcamento, falarNoWhatsApp, mensagens, navegacao } from "@/conteudo/site";
import { cn } from "@/lib/utils";
import { linkWhatsApp } from "@/lib/whatsapp";

/**
 * Cabeçalho com as medidas e a organização do site de 28/08: 72 px de
 * altura, o logotipo grande o bastante para o giro do globo se ver e três
 * colunas — marca, menu, ações —, com o menu no centro exato da página,
 * qualquer que seja a largura da marca ou do botão. A barra é uma pílula
 * de vidro líquido (da branchCto), quase transparente: flutua sobre a
 * página, e no Chromium com ponteiro fino o que passa por trás se dobra na
 * borda (ilha VidroLiquido). Ela se adapta ao que passa por trás
 * (ilhas/cabecalho-retratil.tsx): vidro escuro com texto creme sobre o
 * escuro, vidro claro com texto navy sobre o claro. A pílula sai um pouco
 * da coluna (12 px de cada lado; 16 px a partir de 768 px). No hover, cada item do menu só clareia e um traço de bronze se
 * acende embaixo (desde 03/10, a pedido do usuário: sem as letras que
 * rolavam, aqui e na ação). Recuos simétricos (03/10), na escala de 4 px
 * (regra 2): a pílula tem 52 px (h-13) e os botões, 44 px, então a ação é
 * concêntrica à pílula com 4 px de folga em cima, embaixo e à direita
 * (pr-1); e o logotipo fica à mesma distância da borda esquerda que o texto
 * do último botão da borda direita — 4 + 20 (o px-5 da ação) = 24 px a
 * partir de 1024 px (lg:pl-6); abaixo, 4 + 12 (o px-3 do botão Menu) = 16
 * px (pl-4). Até 03/10, a pílula tinha 56 px, com 6 px de folga e recuos
 * de 26 e 18 px, fora da escala. Ao lado da ação, o botão de pausa do
 * movimento contínuo (a esfera da capa, a faixa de nichos, o globo de O
 * Atlas, o reflexo da chamada final). No celular, recolhe ao rolar para
 * baixo. Desde 01/10 o site tem uma página por assunto: o cabeçalho fica
 * no layout (app/(atlas)/layout.tsx), não remonta na troca de página, e o
 * menu marca a página aberta (ilha NavegacaoDoAtlas). De 19.11 a
 * 23.11.2026, a pílula foi sólida; desde a parte L (23.11.2026), volta ao
 * vidro, na mesa e no celular, com a refração e com as tintas reforçadas,
 * e a troca de tom por opacidade (app/vidro.css). A ação e o
 * menu na letra de interface (15 px), nos lugares das telas: a marca a 23
 * px, o menu a 308 px com 25 px entre os itens, a pausa encostada na ação, a
 * ação a 3 px da borda. Esses lugares e a letra de 15 px valem a partir de
 * 1280 px (xl:): de 1024 a 1279, a pílula é mais estreita, e o menu fica a
 * 14 px, centrado, como antes. Um cabeçalho só para o site todo (D9). Desde a parte BE (26.11.2026; decisões 42 e 44), sem o
 * <ViewTransition> das demos (CabecalhoFixo): sozinho, ele ainda abria a View Transition do documento a cada ida, com a
 * captura da tela inteira e o esmaecer da página que sai, que a entrada do Atlas (14.11.2026) já tinha tirado.
 */
export function Cabecalho() {
  return (
    <CabecalhoRetratil>
      <Envelope className="flex h-18 items-center">
        {/* O tom fica na pílula, não no <header>: lá, a regra base pintaria a faixa inteira de navy. A coluna da marca pode
            encolher (minmax(0, 1fr)) e a pílula é contêiner: com a letra a 200% a 390 px, o rótulo "Menu" recolhe
            (menu-celular.tsx) e nada passa da tela (Impeccable, 16/10). */}
        <div
          data-tom="escuro"
          data-ancora="cabecalho"
          data-vidro-liquido
          data-vidro-desfoque="20"
          data-vidro-intensidade="1.8"
          className="vd-barra @container pointer-events-auto -mx-3 grid h-13 grow grid-cols-[minmax(0,1fr)_auto] items-center gap-[16px] rounded-full pr-1 pl-[16px] md:-mx-4 lg:grid-cols-[1fr_auto_1fr] lg:gap-6 lg:pl-6 xl:grid-cols-[223px_auto_1fr] xl:pr-[3px] xl:pl-[23px]"
        >
          {/* No hover, o globo gira; com movimento reduzido, sem o giro, o logotipo responde em cor. */}
          <Link
            href="/"
            prefetch={false}
            aria-label="Atlas Digital — início"
            className="inline-flex min-h-11 items-center justify-self-start text-foreground transition-colors duration-300 ease-atlas motion-reduce:hover:text-accent lg:rounded-full"
          >
            <Logotipo recorte="globo-cabecalho" className="h-[31px] w-auto md:h-[34px]" decorativo />
          </Link>

          <NavegacaoDoAtlas itens={navegacao} />

          {/* Na mesa, o anel da pausa por dentro dela: colada à ação (gap 0, a tela 01), o anel de fora invadia a ação (a etapa 8). */}
          <div className="flex items-center gap-[6px] justify-self-end md:gap-[8px] lg:gap-0 lg:[&>button:focus-visible]:outline-offset-[-2px]">
            <ControleDoMovimento doServidor />{" "}
            <Link href={acaoOrcamento.destino} data-peca="acao-do-cabecalho" className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex xl:text-interface")}>
              {acaoOrcamento.rotulo}
            </Link>{" "}
            {/* No celular, o WhatsApp entre a pausa e o Menu (a parte D, 24.11.2026; a proposta dos críticos de fora, aceita
                pelo condutor): só o ícone, num alvo de 44 px. Desde a parte AC (25.11.2026; decisoes.md, item 26), o único
                outro WhatsApp fixo é a pílula da faixa do pé de /orcamento (ilhas/montador.tsx); o atalho flutuante saiu. Desde a
                decisão 49 (27.11.2026, o item 11 da rodada 4), também na mesa, à direita de "Montar orçamento"; para ele caber na
                pílula, a partir de 1280 px a primeira coluna da barra passou de 261 a 223 px (a navegação, 38 px à esquerda). */}
            <a
              href={linkWhatsApp(mensagens.flutuante)}
              target="_blank"
              rel="noopener noreferrer"
              data-peca="whatsapp-do-cabecalho"
              className="inline-flex size-[44px] items-center justify-center rounded-full text-foreground no-underline transition-colors duration-300 hover:bg-foreground/10 lg:ml-[4px]"
            >
              <IconeWhatsApp className="size-[20px]" />
              <span className="sr-only">{falarNoWhatsApp}, abre em nova aba</span>
            </a>{" "}
            {/* O logotipo do painel vem pronto daqui: desenhado no servidor, sem levar o `cn` ao navegador. */}
            <MenuCelular itens={navegacao} acao={acaoOrcamento} marca={<Logotipo recorte="globo-menu" className="h-[31px] w-auto" decorativo />} />
          </div>
        </div>
      </Envelope>
    </CabecalhoRetratil>
  );
}
