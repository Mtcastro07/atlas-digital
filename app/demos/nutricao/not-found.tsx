import type { Metadata } from "next";

import { PaginaNaoEncontrada } from "@/components/demos/nutricao/nao-encontrada";
import { metadadosDaNaoEncontrada } from "@/components/demos/nutricao/metadados";

// A fronteira do Next para a página que não existe, dentro da folha (o cabeçalho e o rodapé), sem a 404 do Atlas. O
// endereço desconhecido sob /demos/nutricao é desenhado no servidor pelo [...resto]/page.tsx, com a mesma página
// (components/demos/nutricao/nao-encontrada.tsx); esta fronteira é a que o navegador mostra depois da hidratação e na
// navegação por dentro do site. (N6, 10.12.2026; D15, item 3.)

// D20, item 4: o título e a descrição próprios (antes, só o título; a descrição era a do Atlas).
export const metadata: Metadata = metadadosDaNaoEncontrada();

export default function NaoEncontrada() {
  return <PaginaNaoEncontrada />;
}
