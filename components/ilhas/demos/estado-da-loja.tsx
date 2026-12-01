"use client";

import { useEffect, useState } from "react";

import type { depositoSite } from "@/conteudo/demos/deposito";
import { horaDeNiteroi, type Agora } from "@/lib/demos/relogio";

type Site = typeof depositoSite;

const DIAS = ["dom.", "seg.", "ter.", "qua.", "qui.", "sex.", "sáb."];

/**
 * Liga a cada meio minuto: o estado da loja e o corte mudam com o relógio. A hora de parede de Niterói vem do relógio
 * comum das demos, pelas partes da data (`formatToParts`); até 30.11.2026, saía de reler como data um texto formatado
 * (`toLocaleString`), que depende do motor de datas do navegador (14-funcionalidades/01-base-de-todo-site.md, seção 5).
 */
function useAgora() {
  const [agora, setAgora] = useState<Agora | null>(null);
  useEffect(() => {
    const tique = () => setAgora(horaDeNiteroi());
    tique();
    const intervalo = window.setInterval(tique, 30_000);
    return () => window.clearInterval(intervalo);
  }, []);
  return agora;
}

/**
 * A barra do topo do Depósito (navegação viva do plano Profissional): se
 * a loja está aberta agora e quando fecha (ou quando abre), e quanto falta
 * para o corte da entrega do mesmo dia — pelo relógio de Niterói, no
 * próprio aparelho. Sem script, e antes da hidratação, fica o horário
 * escrito (o servidor não sabe a hora de quem lê).
 */
export function EstadoDaLoja({ status, expediente, horaDoCorte }: Pick<Site, "status" | "expediente" | "horaDoCorte">) {
  const agora = useAgora();
  if (!agora) return <span>{status.semScript}</span>;

  const { dia, minutos } = agora;
  const hoje = expediente[dia];
  const aberta = Boolean(hoje && minutos >= hoje[0] * 60 && minutos < hoje[1] * 60);

  let proximo = "";
  if (!aberta) {
    for (let d = 0; d < 7; d++) {
      const indice = (dia + d) % 7;
      const faixa = expediente[indice];
      if (!faixa) continue;
      if (d === 0 && minutos >= faixa[0] * 60) continue;
      let quando = DIAS[indice];
      if (d === 0) quando = "hoje";
      else if (d === 1) quando = "amanhã";
      proximo = `${status.abre} ${quando}, ${faixa[0]}h`;
      break;
    }
  }

  // O corte em três estados (14-funcionalidades/07-funcionalidades-do-oficio.md, seção 2.2): num dia útil, antes da
  // abertura, o corte de hoje ainda vem; da abertura ao corte, a contagem; depois dele, o próximo dia útil. No sábado e
  // no domingo não há corte. Até 30.11.2026, antes da abertura saía "encerrado".
  const diaUtil = dia >= 1 && dia <= 5;
  const falta = horaDoCorte * 60 - minutos;
  const restante = `${Math.floor(falta / 60)}h${String(falta % 60).padStart(2, "0")}`;
  let corte: string = status.foraDeDiaUtil;
  if (diaUtil && falta <= 0) corte = status.encerrado;
  else if (diaUtil && !aberta && hoje && minutos < hoje[0] * 60) corte = status.corte;
  else if (diaUtil) corte = `${status.corte} · ${status.faltam} ${restante}`;

  return (
    <>
      <span className="inline-flex items-center gap-2">
        <span aria-hidden="true" className={`dp-luz size-2 rounded-full ${aberta ? "dp-luz-aberta" : "dp-luz-fechada"}`} />
        {aberta ? `${status.aberto} · ${status.fecha} ${hoje![1]}h` : `${status.fechado} · ${proximo}`}
      </span>
      <span className="hidden text-muted-foreground md:inline">
        {corte}
      </span>
    </>
  );
}

/**
 * O marcador de "agora" na linha do dia do caminhão (página Entrega): a
 * posição da hora de Niterói entre a abertura e o fechamento do balcão.
 * A linha é a de um dia útil (7h às 18h, com o caminhão e o corte): fora do
 * expediente, e no sábado e no domingo, não aparece. Até 07/10, aparecia no
 * sábado sobre a linha de segunda a sexta, e até as 18h, depois de a loja
 * fechar às 13h.
 */
export function MarcadorDoAgora({ abre, fecha, rotulo }: { abre: number; fecha: number; rotulo: string }) {
  const agora = useAgora();
  if (!agora) return null;
  const horas = agora.minutos / 60;
  const { dia } = agora;
  if (horas < abre || horas > fecha || dia === 0 || dia === 6) return null;
  const posicao = ((horas - abre) / (fecha - abre)) * 100;
  // A linha fica na hora exata; o rótulo desliza em proporção — alinhado à
  // esquerda na abertura, centrado no meio do dia, à direita no fechamento.
  // Centrado sempre (até 08/10), perto das pontas metade dele saía da tela
  // no celular (régua, bloco 1, às 7h31).
  return (
    <span aria-hidden="true" className="absolute -top-3 bottom-0 flex w-px flex-col items-start" style={{ left: `${posicao}%` }}>
      <span className="dp-codigo rounded-sm bg-primary px-1.5 py-0.5 text-[10.5px] whitespace-nowrap text-primary-foreground" style={{ translate: `-${posicao}% 0` }}>
        {rotulo} · {Math.floor(agora.minutos / 60)}h{String(agora.minutos % 60).padStart(2, "0")}
      </span>
      <span className="w-px flex-1 bg-primary" />
    </span>
  );
}
