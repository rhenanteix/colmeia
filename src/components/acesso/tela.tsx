import type { ReactNode } from "react";

import { LogoCentral } from "@/components/central/logo";
import { Mascote, type IdMascote } from "@/components/central/mascote";

const EQUIPE: Array<{ id: IdMascote; nome: string; faz: string }> = [
  { id: "rastro", nome: "Abelha Exploradora", faz: "acha o seu negócio no Google e vigia os vizinhos" },
  { id: "pauta", nome: "Abelha Atendimento", faz: "planeja, escreve e monta os posts" },
  { id: "trato", nome: "Abelha Vendas", faz: "copy, proposta e follow-up" },
  { id: "conselho", nome: "Abelha Financeiro", faz: "oferta, preço e concorrentes" },
  { id: "rotina", nome: "Abelha Operações", faz: "lê os números do mês" },
  { id: "norte", nome: "Abelha Rainha", faz: "escolhe a ação da semana" },
  { id: "revisor", nome: "Abelha Segurança", faz: "tira a cara de IA antes de você ver" },
];

/** Tela de acesso: a equipe de um lado (viva, olha o cursor), o formulário do outro. */
export function TelaAcesso({ titulo, sub, children }: { titulo: string; sub?: ReactNode; children: ReactNode }) {
  return (
    <div className="ac">
      <aside className="ac-equipe" aria-label="A sua equipe">
        <div className="ac-equipe-topo">
          <p className="ac-sobrelinha">Projeto aberto · grátis para sempre</p>
          <p className="ac-manchete">A sua empresa, tocada por uma equipe que não dorme.</p>
        </div>
        <ul className="ac-equipe-lista">
          {EQUIPE.map((c, i) => (
            <li key={c.id} className="ac-membro">
              <Mascote id={c.id} tamanho={56} humor={i % 3 === 0 ? "happy" : "neutral"} />
              <span>
                <strong>{c.nome}</strong>
                <span>{c.faz}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="ac-rodape-equipe">Tudo o que eles fazem passa por você antes de sair.</p>
      </aside>
      <main className="ac-lado">
        <LogoCentral tamanho={34} vivo />
        <div className="ac-miolo">
          <h1 className="ac-titulo">{titulo}</h1>
          {sub ? <p className="ac-sub">{sub}</p> : null}
          <div className="ac-corpo">{children}</div>
        </div>
        <p className="ac-pedagio">
          Grátis e aberto, sobre a Central de Matheus Mongarde (MIT). Código em{" "}
          <a href="https://github.com/rhenanteix/colmeia" target="_blank" rel="noreferrer">
            github.com/rhenanteix/colmeia
          </a>
          .
        </p>
      </main>
    </div>
  );
}
