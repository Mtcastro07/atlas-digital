import Link from "next/link";

import { Envelope } from "@/components/estrutura";
import { IconeWhatsApp, SimboloDeAcessibilidade } from "@/components/icones";
import { ReduzirMovimento } from "@/components/ilhas/reduzir-movimento";
import { Logotipo } from "@/components/marca/logotipo";
import { contato, metadados, navegacao, paginaDe, rodape } from "@/conteudo/site";
import { linkWhatsApp } from "@/lib/whatsapp";

// O rótulo de cada coluna; no celular, na coluna estreita da faixa, com o recuo que o alinha ao primeiro item (o vínculo
// tem 44 px de altura, e a letra dele fica no meio). Abaixo de 376 px, em cima dos itens (a 320, ao lado, "O trabalho" e o
// e-mail quebravam em duas linhas).
const titulo = "text-rotulo font-semibold text-foreground min-[376px]:max-lg:pt-[13px]";
// lg:leading-[1.55] (D-4, etapa 7): a entrelinha das linhas da tela 06. No celular (a tela m08), os vínculos a 15 px, na
// tinta do texto.
const vinculo =
  "inline-flex min-h-11 min-w-11 items-center text-nota text-muted-foreground no-underline transition-colors duration-300 ease-atlas hover:text-foreground max-lg:text-interface max-lg:text-foreground lg:leading-[1.55] hv-vinc";
// Cada coluna de cima: na mesa, com o filete à esquerda; no celular, uma faixa da largura toda, com o filete em cima, o
// rótulo numa coluna estreita e os itens ao lado (abaixo de 376 px, o rótulo em cima).
const coluna =
  "max-lg:border-t max-lg:border-border max-lg:py-[18px] min-[376px]:max-lg:grid min-[376px]:max-lg:grid-cols-[6.25rem_minmax(0,1fr)] min-[376px]:max-lg:items-start lg:border-l lg:border-border lg:pl-[22px]";
// As células da faixa do miúdo: na mesa, da mesma largura, com o filete à esquerda.
// No celular e no tablet, empilhadas, até 75 caracteres por linha (o detector do Impeccable).
const celula = "max-w-[75ch] pt-3 lg:max-w-none lg:border-l lg:border-border lg:px-[22px] lg:pt-5";
const [usuarioDoEmail, dominioDoEmail] = contato.email.split("@");

/**
 * O rodapé, desde a decisão 94 (03.12.2026; o condutor: "deixe ele simétrico e mais harmonioso, como nos sites do
 * awwwards", e, das referências, a Q3: o miúdo em células iguais e a marca na base). O mesmo em todas as páginas (fica no
 * layout), em névoa, em quatro andares:
 * 1. Quatro colunas da mesma largura, com um filete entre elas e três linhas cada: a marca (o logotipo, que leva ao
 *    início, e a definição curta), as Páginas (seis, em duas colunas de três, na ordem do menu), o Contato e "Este site"
 *    (a Acessibilidade, com o símbolo, a Privacidade e "Reduzir movimento", que antes ficavam soltos embaixo). A definição
 *    longa fica nos dados estruturados (lib/dados-estruturados.ts).
 * 2. A faixa do miúdo: três células iguais, com filetes: o crédito do relevo (o Copernicus, que a licença pede visível),
 *    o dos mapas (o IBGE e o OpenStreetMap, ODbL) e o plano deste site.
 * 3. A linha de três pontos: o ©, o lema no centro e "Nenhum cookie, nenhum rastreador".
 * 4. O nome "Atlas Digital", na letra dos títulos, de ponta a ponta, a 8% da tinta, cortado no pé: só decoração, fora do
 *    leitor de tela (as referências: Woonpact, 360 Lexington Ave, Front Yard; material/referencias/estudo-rodape-2026-12-03/).
 * No celular, cada coluna vira uma faixa com o rótulo à esquerda (a Q4), a faixa do miúdo empilha e a linha de três
 * pontos centra. Até a decisão 94: três colunas (a marca com a definição longa, em nove linhas, contra três das outras) e
 * o miúdo solto na metade esquerda; desde 19.11.2026 (a tela 06), sem a borda de cima na mesa.
 */
export function Rodape() {
  return (
    <footer
      data-tom="claro"
      data-ancora="rodape"
      className="overflow-hidden border-t border-border pt-12 pb-[env(safe-area-inset-bottom)] md:pt-20 lg:border-t-transparent lg:tracking-normal"
    >
      {/* @container: o nome da base mede a largura do conteúdo (cqw), e não a da tela. */}
      <Envelope className="@container">
        {/* De 1024 a 1279 px, duas por duas, com o filete em cruz (em quatro, a coluna ficava com 214 px, e o e-mail, com 230,
            quebrava); de 1280 em diante, as quatro em linha. */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-4">
          <div data-ancora="rodape-marca" className="pb-[18px] lg:pr-[22px] lg:max-xl:pb-6 xl:pb-0">
            {/* O logotipo leva ao início (que não está na lista de páginas) e, como no cabeçalho, o globo gira sob o ponteiro
                (com movimento reduzido, sem o giro, o logotipo responde em cor). */}
            <Link
              href="/"
              prefetch={false}
              aria-label="Atlas Digital — início"
              className="inline-flex min-h-11 items-center text-foreground transition-colors duration-300 ease-atlas motion-reduce:hover:text-accent lg:flex lg:w-fit lg:-my-[2.5px]"
            >
              <Logotipo recorte="globo-rodape" className="h-[39px] w-auto" decorativo />
            </Link>
            <p className="mt-3.5 text-nota text-muted-foreground lg:mt-[18px] lg:max-w-[26ch] lg:leading-[1.55]">{rodape.descricaoCurta}</p>
          </div>
          {/* #indice: destino do gatilho "Menu" quando o script não está disponível. */}
          <nav id="indice" aria-label="Páginas" data-ancora="rodape-paginas" className={`${coluna} lg:max-xl:pb-6`}>
            <p className={titulo}>Páginas</p>
            <ul className="grid grid-flow-col grid-rows-3 gap-x-6 md:max-lg:justify-start md:max-lg:gap-x-16 lg:mt-2">
              {navegacao.map((item) => (
                <li key={item.id}>
                  <Link href={item.caminho} className={vinculo}>
                    <span className="hv-tx">{item.rotulo}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div data-ancora="rodape-contato" className={`${coluna} lg:max-xl:border-t lg:max-xl:border-l-0 lg:max-xl:pt-6 lg:max-xl:pl-0`}>
            <p className={titulo}>Contato</p>
            <ul className="min-w-0 lg:mt-2">
              <li>
                {/* No celular (a tela m08), o WhatsApp à frente do contato: o ícone e o peso da ação. */}
                <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className={`${vinculo} max-lg:font-semibold max-lg:text-foreground`}>
                  <IconeWhatsApp className="mr-2.5 size-4.5 flex-none lg:hidden" />
                  <span className="hv-tx">WhatsApp {contato.telefone}</span>
                  {/* O aviso da aba nova, só para o leitor de tela (16-acessibilidade, seção 5; 14.11.2026). */}
                  <span className="sr-only">, abre em nova aba</span>
                </a>
              </li>
              <li>
                {/* Numa linha só na mesa; se faltar lugar (no celular de 320 px), quebra depois do "@" (<wbr>, que não vai junto
                    quando se copia). */}
                <a href={`mailto:${contato.email}`} className={`${vinculo} min-w-0 lg:whitespace-nowrap xl:tracking-[-0.005em]`}>
                  <span className="hv-tx">
                    {usuarioDoEmail}@<wbr />
                    {dominioDoEmail}
                  </span>
                </a>
              </li>
              <li className="flex min-h-11 items-center text-nota text-muted-foreground max-lg:text-interface max-lg:text-foreground lg:leading-[1.55]">
                {contato.cidade}, {contato.estado}
              </li>
            </ul>
          </div>
          {/* O símbolo e a declaração de acessibilidade (Lei 13.146/2015, art. 63, § 1º; 14.11.2026), a privacidade (01.12.2026;
              a decisão 63, item 4) e "Reduzir movimento", juntos numa coluna, como as outras (a decisão 94). */}
          <div data-ancora="rodape-site" className={`${coluna} lg:max-xl:border-t lg:max-xl:pt-6`}>
            <p className={titulo}>{rodape.rotuloDoSite}</p>
            <ul className="lg:mt-2">
              <li>
                <Link href={paginaDe("acessibilidade").caminho} className={`${vinculo} gap-2`}>
                  <SimboloDeAcessibilidade className="size-5 flex-none" />
                  <span className="hv-tx">{paginaDe("acessibilidade").menu}</span>
                </Link>
              </li>
              <li>
                <Link href={paginaDe("privacidade").caminho} className={vinculo}>
                  <span className="hv-tx">{paginaDe("privacidade").menu}</span>
                </Link>
              </li>
              <li>
                <ReduzirMovimento className={`${vinculo} cursor-pointer aria-pressed:text-foreground`} />
              </li>
            </ul>
          </div>
        </div>
        {/* A faixa do miúdo: três células iguais (no celular, empilhadas, a 14 px). */}
        <div className="grid border-t border-border text-rotulo leading-[1.5] text-muted-foreground max-lg:mt-0 max-lg:text-nota lg:mt-14 lg:grid-cols-3">
          <p className="max-w-[75ch] pt-4 lg:max-w-none lg:pt-5 lg:pr-[22px]">{rodape.atribuicao}</p>{" "}
          <p className={celula}>{rodape.atribuicaoDosMapas}</p>{" "}
          <p className={celula}>{rodape.selo}</p>
        </div>
        {/* A linha de três pontos: na mesa, o © numa ponta, o lema no centro e o "sem rastreio" na outra; no celular, centrada. */}
        <div className="mt-6 grid gap-y-1 border-t border-border pt-4 text-rotulo text-muted-foreground max-lg:justify-items-center max-lg:text-center max-lg:text-nota lg:mt-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:pt-[18px]">
          <p className="lg:justify-self-start">{rodape.direitos}</p>{" "}
          <p>{metadados.slogan}</p>{" "}
          <p className="lg:justify-self-end">{rodape.semRastreio}</p>
        </div>
        {/* O nome na base, de ponta a ponta do conteúdo em qualquer largura (nesta letra e neste espaço, o nome mede 6,27
            vezes o corpo, contada a sobra lateral do desenho: o corpo é 100cqw / 6,27), cortado no pé (a altura de 0,74 da
            letra mostra o corpo das minúsculas e corta as descendentes). */}
        <p
          aria-hidden="true"
          className="mt-7 h-[0.74em] overflow-hidden font-display text-[15.95cqw] leading-none tracking-[-0.035em] whitespace-nowrap text-foreground/8 select-none lg:mt-10"
        >
          Atlas Digital
        </p>
      </Envelope>
    </footer>
  );
}
