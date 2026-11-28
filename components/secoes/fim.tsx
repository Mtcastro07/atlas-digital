import Link from "next/link";

import { Envelope, Secao } from "@/components/estrutura";
import { IconeSeta, IconeWhatsApp } from "@/components/icones";
import { Lide, Titulo } from "@/components/tipografia";
import { buttonVariants } from "@/components/ui/button";
import { acaoOrcamento, contato, falarNoWhatsApp, figuras, fim, mensagens } from "@/conteudo/site";
import { cn } from "@/lib/utils";
import { linkWhatsApp } from "@/lib/whatsapp";

import css from "./fim.module.css";

// A cena da chamada final (da branchCto) corre ao contrário da capa: do
// navy da página à moldura, com a luz quente embaixo, à direita. No celular, até o N7.
const cenaDoFim = {
  "--cena-topo": "var(--background)",
  "--cena-base": "var(--moldura)",
  "--luz-x": "82%",
  "--luz-y": "78%",
  "--aurora-x": "10%",
  "--aurora-y": "100%",
} as React.CSSProperties;

/**
 * Chamada final, centrada, antes do rodapé, só no início. A ação responde como toda "Montar orçamento" do site, com o
 * hover do sistema. Dúvidas termina como as outras páginas internas, na próxima página.
 * Desde 19.11.2026 (a tela 06; o contrato da construção, seção 4.7): sai o reflexo do título (a animação, apagada na integração), que fica
 * com um degradê fixo. Na mesa, a cena de 552 px (a luz pela esquerda, o pé na noite, o grão a 0,09) e o lugar: o
 * relevo da entrada da baía de Guanabara (Copernicus DEM GLO-30; public/fim/relevo-*.webp, com o realce da redução
 * gravado na imagem), o ponto de bronze na costa de Niterói e as coordenadas numa pílula; o véu atrás do texto; o
 * horário de atendimento (a T6) numa pílula. O relevo crescia uma vez a partir do ponto, com o motor ligado; desde
 * 20.11.2026 (o pedido do condutor), fica parado e à vista, como a tela, com ou sem o motor.
 * No celular, desde 23.11.2026 (N7.2, a parte K; a tela m07): o relevo chega no pé da cena, com o ponto, o fio e as
 * coordenadas; o ponto pousa uma vez ao chegar. Desde a parte X (24.11.2026), uma chapa própria em retrato
 * (public/fim/relevo-celular.webp, de direcao/prototipos/elevacao-3/relevo.mjs, celular): a entrada da baía inteira, sem
 * corte duro nas bordas nem no pé. A carta de Niterói das cenas de cima chega até ela (a fatia 6). As duas ações na
 * largura, com o WhatsApp na pílula de contorno.
 */
export function Fim() {
  return (
    <Secao data-ancora="fim" data-carta-cena="fim" aria-label="Chamada final" tom="escuro" mapa={6} className={cn("vd-cena vd-grao overflow-hidden text-center", css.fim)} style={cenaDoFim}>
      <div data-carta="relevo" aria-hidden="true" className={cn("hidden lg:block", css.relevo)}>
        {/* A luz que passa devagar sobre a água (a adição 24; decisões 28 e 29, 25.11.2026): atrás da chapa, só aparece
            onde a chapa é transparente, a água. Para fora de vista (data-ambiente), na pausa e com o movimento reduzido. */}
        <span data-ambiente="" className={cn("mov-constante", css.luz)} />
        <img
          src="/fim/relevo-1440.webp"
          srcSet="/fim/relevo-1440.webp 1440w, /fim/relevo-2880.webp 2880w"
          sizes="max(1440px, 100vw)"
          alt=""
          width={1440}
          height={488}
          loading="lazy"
          className={css.chapa}
        />
        <svg className={css.chamada} viewBox="0 0 1440 488" aria-hidden="true">
          <path d="M1240.4 205.4L1176 129" fill="none" stroke="#f3efec" strokeOpacity=".45" strokeWidth=".6" />
        </svg>
        <span data-carta="ponto-do-fim" className={css.ponto} />
        <span data-peca="coordenadas" className={css.coordenadas}>
          <b>{contato.cidade}</b> · {figuras.coordenadas.latitude} · {figuras.coordenadas.longitude}
        </span>
      </div>
      <div aria-hidden="true" className={cn("hidden lg:block", css.veu)} />
      {/* O relevo do celular (a tela m07), depois do texto: só se baixa abaixo de 1024 px (preguiçoso e fora da mesa). */}
      <div aria-hidden="true" data-pouso="" className={cn("lg:hidden", css.relevoCelular)}>
        <span data-ambiente="" className={cn("mov-constante", css.luz)} />
        <img src="/fim/relevo-celular.webp" alt="" width={975} height={950} loading="lazy" className={css.chapa} />
        <svg className={css.chamada} viewBox="0 0 390 380">
          <path d="M216.5 89.9L287 130.3" fill="none" stroke="#f3efec" strokeOpacity=".35" strokeWidth="1" />
        </svg>
        <span className={css.ponto} />
        <span className={css.coordenadas}>
          <b>{contato.cidade}</b> · {figuras.coordenadas.latitude} · {figuras.coordenadas.longitude}
        </span>
      </div>
      <Envelope className={css.envelope}>
        <Titulo data-ancora="fim-titulo" data-papel="display" linhas={fim.titulo} className={cn("mx-auto", css.titulo)} />
        <Lide data-ancora="fim-lide" className={cn("mx-auto mt-8", css.lide)}>
          {fim.lide}
        </Lide>
        <div data-ancora="fim-acoes" className={cn("mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4", css.acoes)}>
          <Link href={acaoOrcamento.destino} data-peca="acao-principal" className={buttonVariants({ size: "chamada", className: "hv-botao" })}>
            {/* A ação de decisão: com ponteiro fino, o rótulo rola uma linha junto da luz (os hovers refinados, app/movimento.css). */}
            <span className="hv-rolo">
              <span>{acaoOrcamento.rotulo}</span>
              <span aria-hidden="true">{acaoOrcamento.rotulo}</span>
            </span>
          </Link>{" "}
          <a href={linkWhatsApp(mensagens.contato)} target="_blank" rel="noopener noreferrer" data-peca="acao-secundaria" className={cn(buttonVariants({ variant: "link", size: "link", className: "hv-vinc" }), css.vinculo)}>
            <IconeWhatsApp className="size-4.5 lg:hidden" />
            <span className="hv-tx">{falarNoWhatsApp}</span>
            <IconeSeta className="size-3.5 max-lg:hidden" />
            {/* O aviso da aba nova, só para o leitor de tela (16-acessibilidade, seção 5; 14.11.2026). */}
            <span className="sr-only">, abre em nova aba</span>
          </a>
        </div>
        {/* O horário (a T6): os dias e a resposta, com o separador de 1 × 14 entre os dois. */}
        <p data-ancora="horario" className={cn("mt-8 flex justify-center", css.horario)}>
          <span data-peca="horario-pilula" className={css.placa}>
            <b>{fim.horario.dias}</b>
            <i aria-hidden="true" className={css.separador} /> {fim.horario.resposta}
          </span>
        </p>
      </Envelope>
    </Secao>
  );
}
