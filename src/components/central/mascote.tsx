"use client";

/**
 * Mascotes da Colmeia: as abelhinhas oficiais (public/bees/*.png, herdadas do
 * projeto Colmeia original). Os ids internos seguem os da base Central
 * (rastro/pauta/trato/conselho/rotina/norte/revisor) para não quebrar rotas,
 * banco nem CSS; cada id aponta para a sua abelhinha:
 *   norte (Diretoria)     -> Abelha Rainha      (rainha.png)
 *   rastro (Presença)     -> Abelha Exploradora (exploradora.png)
 *   pauta (Redes)         -> Abelha Atendimento (atendimento.png)
 *   trato (Vendas)        -> Abelha Vendas      (vendas.png)
 *   conselho (Estratégia) -> Abelha Financeiro  (financeiro.png)
 *   rotina (Operação)     -> Abelha Operações   (operacoes.png)
 *   revisor (Bastidor)    -> Abelha Segurança   (seguranca.png)
 *   central (marca)       -> Abelha Rainha      (rainha.png)
 * A oitava abelhinha, RH (rh.png), fica reservada para um futuro departamento
 * de pessoas; o arquivo segue em public/bees.
 */
import Image from "next/image";

export type IdMascote = "central" | "rastro" | "pauta" | "trato" | "conselho" | "rotina" | "norte" | "revisor";
export type EstadoMascote = "idle" | "thinking" | "working" | "waiting" | "blocked" | "done";

/** Tons do meio: funcionam no claro e no escuro. */
export const COR_MASCOTE: Record<IdMascote, string> = {
  central: "#d97706",
  rastro: "#0b8a7f",
  pauta: "#c23c86",
  trato: "#c96a12",
  conselho: "#4b50c4",
  rotina: "#24894a",
  norte: "#d97706",
  revisor: "#b23a48",
};

/** Arquivo da abelhinha de cada id interno (public/bees). */
export const ABELHA_DO_ID: Record<IdMascote, string> = {
  central: "rainha",
  rastro: "exploradora",
  pauta: "atendimento",
  trato: "vendas",
  conselho: "financeiro",
  rotina: "operacoes",
  norte: "rainha",
  revisor: "seguranca",
};

export function Mascote({
  id,
  tamanho = 48,
  rotulo,
  className,
}: {
  id: IdMascote;
  tamanho?: number;
  estado?: EstadoMascote;
  humor?: "neutral" | "happy";
  seguir?: boolean;
  /** Sem uso com os PNGs: mantido para as chamadas existentes. */
  parado?: boolean;
  /** Nome acessível; sem ele, decorativo. */
  rotulo?: string;
  className?: string;
}) {
  const abelha = ABELHA_DO_ID[id] ?? "rainha";
  return (
    <span
      className={className ? `cx-mascote ${className}` : "cx-mascote"}
      style={{ width: tamanho, height: tamanho }}
      role={rotulo ? "img" : undefined}
      aria-label={rotulo}
      aria-hidden={rotulo ? undefined : true}
      data-mascote={id}
    >
      <Image
        src={`/bees/${abelha}.png`}
        alt=""
        width={tamanho}
        height={tamanho}
        style={{ width: tamanho, height: tamanho, objectFit: "contain", display: "block" }}
        draggable={false}
      />
    </span>
  );
}
