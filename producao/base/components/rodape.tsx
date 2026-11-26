// components/rodape.tsx — o índice do site, o contato e o bloco de conformidade
// (producao/esteira/17-conformidade-e-normas.md, seção 4): razão social e CNPJ (ou o selo de ficção, no
// exemplo), o registro do conselho, o aviso de privacidade, o símbolo e a declaração de
// acessibilidade, e o crédito do Atlas (producao/esteira/14-funcionalidades/01-base-de-todo-site.md, seção 9).
import Link from "next/link";
import { expediente, negocio } from "@/conteudo/negocio";
import { paginaDe, paginasDoMenu, rodape } from "@/conteudo/site";
import { horarioResumido } from "@/lib/horario";
import { telefoneVisivel, vinculoDoWhatsapp } from "@/lib/whatsapp";
import { Endereco } from "./endereco";
import { SimboloDeAcessibilidade } from "./simbolos";
import { VinculoDoMapa } from "./vinculo-do-mapa";

export function Rodape() {
  return (
    <footer className="mt-24 border-t border-border bg-muted">
      <div className="envelope mx-auto grid max-w-pagina gap-10 py-14 md:grid-cols-3">
        <nav aria-label="Índice do site" id="indice">
          {/* Os títulos das colunas são h2 para o leitor de tela (WCAG 1.3.1) e têm o papel do rótulo: a única classe de
              tamanho num título da base, porque o h2 da folha global é o título de cena (producao/esteira/05-tipografia.md,
              seção 6.0, item 4; a exceção está em producao/estudos/2026-11-08-integracao-5-codigo.md). */}
          <h2 className="text-rotulo font-semibold text-muted-foreground">{rodape.paginas}</h2>
          <ul className="mt-3 grid gap-1">
            {paginasDoMenu.map((p) => (
              <li key={p.id}>
                {/* min-w-11: o alvo de 44 × 44 px também na largura, no rótulo curto ("Início", "Onde"), que a régua mede
                    desde 10.11.2026 (producao/esteira/16-acessibilidade.md, seção 3.6). */}
                <Link href={p.caminho} className="inline-flex min-h-11 min-w-11 items-center no-underline hover:underline">
                  {p.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-rotulo font-semibold text-muted-foreground">{rodape.contato}</h2>
          <ul className="mt-3 grid gap-1">
            <li>
              <a href={vinculoDoWhatsapp(negocio.whatsapp)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center no-underline hover:underline">
                <span className="tabular whitespace-nowrap">WhatsApp {telefoneVisivel(negocio.whatsapp)}</span>
                <span className="sr-only">, abre em nova aba</span>
              </a>
            </li>
            <li>
              <a href={`tel:+${negocio.telefone}`} className="inline-flex min-h-11 items-center no-underline hover:underline">
                <span className="tabular whitespace-nowrap">Telefone {telefoneVisivel(negocio.telefone)}</span>
              </a>
            </li>
            <li>
              <Endereco />
              <VinculoDoMapa />
            </li>
            <li className="text-legenda">{horarioResumido(expediente)}</li>
            <li className="text-legenda text-muted-foreground">{negocio.prazoDeResposta}</li>
          </ul>
        </div>

        <div className="text-legenda">
          <h2 className="text-rotulo font-semibold text-muted-foreground">{rodape.site}</h2>
          {/* Quem fornece: o selo (exemplo); a razão social e o CNPJ (empresa); o nome completo, com o
              registro abaixo (profissional pessoa física, sem CPF). */}
          {negocio.exemplo ? (
            <p className="mt-3">{rodape.selo}</p>
          ) : negocio.cnpj ? (
            <p className="mt-3">
              {negocio.razaoSocial}, CNPJ <span className="tabular whitespace-nowrap">{negocio.cnpj}</span>
            </p>
          ) : (
            <p className="mt-3">{negocio.nomeCompleto}</p>
          )}
          {/* Sem quebra: "CRMV-" numa linha e "RJ 00000" na outra não se leem como um registro. */}
          {negocio.registro && <p className="mt-2 whitespace-nowrap">{negocio.registro}</p>}
          <ul className="mt-3 grid gap-1">
            <li>
              <Link href={paginaDe("privacidade").caminho} className="inline-flex min-h-11 items-center no-underline hover:underline">
                {paginaDe("privacidade").rotulo}
              </Link>
            </li>
            <li>
              <Link href={paginaDe("acessibilidade").caminho} className="inline-flex min-h-11 items-center gap-2 no-underline hover:underline">
                <SimboloDeAcessibilidade className="size-6" />
                {paginaDe("acessibilidade").rotulo}
              </Link>
            </li>
          </ul>
          <p className="mt-4 text-muted-foreground">
            {negocio.exemplo ? rodape.creditoDoExemplo(negocio.plano) : rodape.credito}
          </p>
        </div>
      </div>
    </footer>
  );
}
