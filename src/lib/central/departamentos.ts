/**
 * Departamentos que o cliente vê na Colmeia (sem DIRETORIA e BASTIDOR).
 * Módulo puro: pode ser importado por componentes de cliente.
 */
import type { Departamento } from "@/generated/prisma/enums";

export type SlugDepartamento = "presenca" | "redes" | "vendas" | "estrategia" | "operacao";

export type InfoDepartamento = {
  slug: SlugDepartamento;
  departamento: Departamento;
  nome: string;
  chefe: string;
  /** Abelhinhas que leem números (sem pedido livre): o botão pede uma nova leitura. */
  leitura: boolean;
};

export const DEPARTAMENTOS_CENTRAL: readonly InfoDepartamento[] = [
  { slug: "presenca", departamento: "PRESENCA", nome: "Presença", chefe: "Abelha Exploradora", leitura: true },
  { slug: "redes", departamento: "REDES", nome: "Redes", chefe: "Abelha Atendimento", leitura: false },
  { slug: "vendas", departamento: "VENDAS", nome: "Vendas", chefe: "Abelha Vendas", leitura: false },
  { slug: "estrategia", departamento: "ESTRATEGIA", nome: "Estratégia", chefe: "Abelha Financeiro", leitura: false },
  { slug: "operacao", departamento: "OPERACAO", nome: "Operação", chefe: "Abelha Operações", leitura: true },
];

export function departamentoPorSlug(slug: string): InfoDepartamento | null {
  return DEPARTAMENTOS_CENTRAL.find((d) => d.slug === slug) ?? null;
}

export function departamentoPorChefe(chefe: string): InfoDepartamento | null {
  return DEPARTAMENTOS_CENTRAL.find((d) => d.chefe === chefe) ?? null;
}

export function departamentoPorEnum(dep: Departamento): InfoDepartamento | null {
  return DEPARTAMENTOS_CENTRAL.find((d) => d.departamento === dep) ?? null;
}
