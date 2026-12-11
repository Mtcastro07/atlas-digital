import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PaginaNaoEncontrada } from "@/components/demos/nutricao/nao-encontrada";
import { metadadosDaNaoEncontrada } from "@/components/demos/nutricao/metadados";

// Qualquer endereço desconhecido sob /demos/nutricao: a página que não existe, dentro da folha, sem a 404 do Atlas
// (fechamento com o Impeccable, 16.10.2026; o mesmo padrão do pet shop).
//
// D15, item 3 (a porta da mesa, 10.12.2026): sem script, ela ficava em branco, e o título passava ao do Atlas depois da
// hidratação. A causa é do Next 16: o notFound() lançado na página derruba o HTML inteiro, e o servidor manda só a casca de
// erro (<html id="__next_error__"> com o <body> vazio), que o navegador desenha depois, com o script, e com os metadados da
// raiz. Daqui, a página se desenha no servidor, inteira, com o h1 e os vínculos; e o notFound() fica numa fronteira vazia
// (fallback nulo, nenhuma seção dentro: não é o <Suspense> por seção que a esteira proíbe, 13-tecnologia, seção 3.1), só
// para a resposta sair 404. A página é estática (force-static): no pré-desenho, o Next termina o HTML com a página e
// devolve o 404 pelo erro dentro da fronteira ("React can complete a prerender after an HTTP access fallback … is thrown
// inside a Suspense boundary"). Medido num app de teste com o mesmo Next: dinâmica, a mesma montagem sai 200; estática,
// 404 com a página no HTML, e o título fica o da demo depois da hidratação. No navegador, a fronteira do not-found.tsx
// troca a página pela mesma página.

export const dynamic = "force-static";

// D20, item 4: o título e a descrição próprios (antes, só o título; a descrição era a do Atlas).
export const metadata: Metadata = metadadosDaNaoEncontrada();

function Responder404(): React.ReactNode {
  notFound();
}

export default function Resto() {
  return (
    <>
      <PaginaNaoEncontrada />
      <Suspense fallback={null}>
        <Responder404 />
      </Suspense>
    </>
  );
}
