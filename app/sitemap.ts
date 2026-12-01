import type { MetadataRoute } from "next";

import { contato, paginas } from "@/conteudo/site";

// As páginas do site do Atlas (os sites de demonstração ficam fora: são
// noindex). Atualize `ultimaAlteracao` só a cada publicação com mudança de
// conteúdo: o Google só aceita datas "consistently and verifiably accurate".
// Sem changeFrequency e priority, que o Google ignora (build-sitemap).
// shortcut: uma data para as sete páginas; quando uma mudança tocar só uma página, passar a data para cada entrada de paginas
// 14.11.2026: a declaração de acessibilidade e o texto de Dúvidas (a data à mão é a regra do kit: 21-busca-e-ias.md, seção 3).
// 01.12.2026: os prazos do contrato B, a condição dos cinco primeiros contratos, Dúvidas e a página /privacidade.
const ultimaAlteracao = "2026-12-01";

export default function sitemap(): MetadataRoute.Sitemap {
  return paginas.map((pagina) => ({
    url: `${contato.url}${pagina.caminho}`,
    lastModified: ultimaAlteracao,
  }));
}
