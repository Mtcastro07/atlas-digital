// O telefone e o e-mail de um texto corrido viram vínculos: o da declaração de acessibilidade e o da página de privacidade
// (desde 01.12.2026, comum às duas; antes, só em app/(atlas)/acessibilidade/page.tsx).
import { contato } from "@/conteudo/contato";
import { linkWhatsApp } from "@/lib/whatsapp";

/** O telefone e o e-mail do texto viram vínculos, como no rodapé (a etapa 8: em texto puro, quem relata uma barreira os
 * copiava à mão). Na frase, o alvo de toque passa a 44 px de altura pelo ::after, sem mexer na linha, e o endereço quebra
 * em vez de passar da tela com a letra a 200% (a parte AA, 25.11.2026). */
export function comContato(texto: string) {
  return texto.split(/(\(\d{2}\) [\d-]+|[\w.-]+@[\w.-]+\w)/).map((parte, i) =>
    parte === contato.telefone ? (
      <a key={i} href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className="relative text-foreground underline underline-offset-4 [overflow-wrap:anywhere] after:absolute after:inset-x-0 after:-inset-y-[12px]">
        {parte}
        <span className="sr-only">, abre em nova aba</span>
      </a>
    ) : parte === contato.email ? (
      <a key={i} href={`mailto:${parte}`} className="relative text-foreground underline underline-offset-4 [overflow-wrap:anywhere] after:absolute after:inset-x-0 after:-inset-y-[12px]">
        {parte}
      </a>
    ) : (
      parte
    ),
  );
}

