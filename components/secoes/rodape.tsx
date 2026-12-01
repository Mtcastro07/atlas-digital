import Link from "next/link";

import { Envelope } from "@/components/estrutura";
import { IconeWhatsApp, SimboloDeAcessibilidade } from "@/components/icones";
import { ReduzirMovimento } from "@/components/ilhas/reduzir-movimento";
import { Logotipo } from "@/components/marca/logotipo";
import { contato, metadados, navegacao, paginaDe, rodape } from "@/conteudo/site";
import { linkWhatsApp } from "@/lib/whatsapp";

const titulo = "text-rotulo font-semibold text-foreground";
// lg:leading-[1.55] (D-4, etapa 7): a entrelinha das linhas da tela 06 (.rodape li herda a do corpo da rota, 1,55); com a
// de 1,5, o texto ficava 0,35 px abaixo e a âncora rodape-contato passava de 3% de pixels (medido: 37,69 contra 37,34).
// No celular (a tela m08), os vínculos a 15 px, na tinta do texto.
const vinculo =
  "inline-flex min-h-11 min-w-11 items-center text-nota text-muted-foreground no-underline transition-colors duration-300 ease-atlas hover:text-foreground max-lg:text-interface max-lg:text-foreground lg:leading-[1.55] hv-vinc";
const [usuarioDoEmail, dominioDoEmail] = contato.email.split("@");

/**
 * Rodapé em névoa, texto pequeno, como nas lojas de fabricante: marca,
 * índice das páginas, contato e o selo, em três colunas da mesma largura
 * (desde 02/10). O índice são as seis páginas internas em duas colunas de
 * três, na ordem do menu, de cima para baixo — o início saiu da lista em
 * 03/10 (pedido do usuário: simetria) e é o vínculo do logotipo, cujo
 * globo gira como o do cabeçalho: sob o ponteiro, no computador; a cada
 * aparecimento, no celular (ilhas/giro-do-globo.tsx). Assim, as três
 * colunas têm a mesma altura: três linhas cada. No celular, a folga
 * inferior reserva o espaço da ação flutuante. Fica no layout: o mesmo em
 * todas as páginas. Desde 19.11.2026 (a tela 06; o contrato da construção,
 * seção 4.7): na mesa, sem a borda de cima (a troca de tom já separa); a
 * linha final abre com um filete só, a 9%, e logo abaixo dele a atribuição
 * do relevo do Fim (T8); o selo, os direitos, a Acessibilidade e o
 * "Reduzir movimento" seguem embaixo. Como a tela, as colunas com a altura
 * do conteúdo, a letra sem o aperto do corpo, e o logotipo no alto da coluna
 * (o alvo de 44 px fica, com 2,5 px de margem negativa em cima e embaixo).
 * No celular, desde 23.11.2026 (N7.2, a parte K; a tela m08): o WhatsApp à frente do contato, com o ícone e o peso da
 * ação; "Acessibilidade" e "Reduzir movimento" na mesma linha, alinhados (como na mesa). Desde a parte D (24.11.2026),
 * mais curto: a definição numa linha, o texto miúdo a 14 px e a folga de baixo de 48 px mais a área segura (era a do
 * atalho do WhatsApp, 112 px: com o WhatsApp no cabeçalho, o atalho não volta sobre o rodapé).
 */
export function Rodape() {
  return (
    <footer data-tom="claro" data-ancora="rodape" className="border-t border-border pt-12 pb-[calc(3rem+env(safe-area-inset-bottom))] md:pt-20 lg:border-t-transparent lg:pb-16 lg:tracking-normal">
      <Envelope>
        {/* no tablet, as colunas de páginas e de contato na largura do texto, e a marca no resto: em três terços iguais, o e-mail e o WhatsApp quebravam em duas linhas a 768 (a rodada 5, item 14) */}
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto_auto] md:gap-10 lg:grid-cols-3 lg:items-start">
          <div data-ancora="rodape-marca">
            {/* O logotipo leva ao início (que saiu da lista de páginas) e, como no cabeçalho, o globo gira sob o ponteiro
                (com movimento reduzido, sem o giro, o logotipo responde em cor). */}
            <Link
              href="/"
              prefetch={false}
              aria-label="Atlas Digital — início"
              className="inline-flex min-h-11 items-center text-foreground transition-colors duration-300 ease-atlas motion-reduce:hover:text-accent lg:flex lg:w-fit lg:-my-[2.5px]"
            >
              <Logotipo recorte="globo-rodape" className="h-[39px] w-auto" decorativo />
            </Link>
            {/* No celular, a definição numa linha (a parte D); a inteira fica na mesa e nos dados estruturados. */}
            <p className="mt-5 max-w-[32ch] text-nota text-muted-foreground max-lg:hidden">{rodape.descricao}</p>
            <p className="mt-4 text-nota text-muted-foreground lg:hidden">{rodape.descricaoCurta}</p>
          </div>
          {/* #indice: destino do gatilho "Menu" quando o script não está disponível. */}
          <nav id="indice" aria-label="Páginas" data-ancora="rodape-paginas">
            <p className={titulo}>Páginas</p>
            <ul className="mt-2 grid grid-flow-col grid-rows-3 gap-x-6">
              {navegacao.map((item) => (
                <li key={item.id}>
                  <Link href={item.caminho} className={vinculo}>
                    <span className="hv-tx">{item.rotulo}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div data-ancora="rodape-contato">
            <p className={titulo}>Contato</p>
            <ul className="mt-2">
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
                {/* No tablet, a coluna é mais estreita que o endereço: ele quebra logo depois do "@" (<wbr>, que não vai junto quando se copia). */}
                <a href={`mailto:${contato.email}`} className={`${vinculo} min-w-0`}>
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
        </div>
        {/* No celular, o texto miúdo a 14 px (a parte D; era 12). */}
        <div className="mt-7 border-t border-border pt-6 text-rotulo text-muted-foreground max-lg:text-nota lg:mt-5 lg:pt-1">
          {/* Até 75 caracteres por linha (a parte AA; o detector do Impeccable: 173 na mesa). */}
          <p className="max-w-[75ch]">{rodape.atribuicao}</p>
          <p className="mt-2 max-w-[75ch]">{rodape.atribuicaoDosMapas}</p>
          <p className="mt-6 max-w-[60ch]">{rodape.selo}</p>
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
            <span>{rodape.direitos}</span>{" "}
            <span>{metadados.slogan}</span>
          </p>
          {/* O símbolo e a declaração de acessibilidade, ao lado de "Reduzir movimento" (Lei 13.146/2015, art. 63, § 1º; 14.11.2026).
              Na mesa, os dois numa linha flexível centrada: lado a lado em inline-flex, a linha de base os desalinhava (a etapa 8). */}
          <div className="mt-3 flex flex-wrap items-center">
          <Link
            href={paginaDe("acessibilidade").caminho}
            className="-ml-3 mr-3 inline-flex min-h-11 items-center gap-2 rounded-full px-3 font-semibold text-muted-foreground no-underline transition-colors duration-300 ease-atlas hover:bg-foreground/10 hover:text-foreground"
          >
            <SimboloDeAcessibilidade className="size-5" />
            {paginaDe("acessibilidade").menu}
          </Link>{" "}
          {/* A privacidade, ao lado da acessibilidade (01.12.2026; decisão 63, item 4): o mesmo vínculo, sem símbolo. */}
          <Link
            href={paginaDe("privacidade").caminho}
            className="-ml-3 mr-3 inline-flex min-h-11 items-center rounded-full px-3 font-semibold text-muted-foreground no-underline transition-colors duration-300 ease-atlas hover:bg-foreground/10 hover:text-foreground"
          >
            {paginaDe("privacidade").menu}
          </Link>{" "}
          <ReduzirMovimento className="-ml-3 inline-flex min-h-11 cursor-pointer items-center rounded-full px-3 font-semibold text-muted-foreground transition-colors duration-300 ease-atlas hover:bg-foreground/10 hover:text-foreground aria-pressed:bg-foreground/10 aria-pressed:text-foreground" />
          </div>
        </div>
      </Envelope>
    </footer>
  );
}
