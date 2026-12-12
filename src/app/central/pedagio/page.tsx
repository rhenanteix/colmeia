import { ListaPedagio, type ItemPedagio } from "@/components/central/projeto-aberto/pedagio";
import { Policial } from "@/components/central/projeto-aberto/policial";

export const metadata = { title: "Projeto aberto" };

const ITENS: ItemPedagio[] = [
  {
    id: "estrela-colmeia",
    titulo: "Dar uma estrela na Colmeia",
    texto: "É o repositório oficial da Colmeia no GitHub. Uma estrela já ajuda muito.",
    acao: "Estrelar",
    link: "https://github.com/rhenanteix/colmeia",
  },
  {
    id: "central-original",
    titulo: "Conhecer a Central original",
    texto: "A Colmeia nasceu sobre a Central, projeto aberto de Matheus Mongarde. Vale dar uma força lá também.",
    acao: "Conhecer",
    link: "https://github.com/matheusmongarde/central",
  },
  {
    id: "licenca",
    titulo: "Ler a licença",
    texto: "MIT: use, mude e venda como quiser, mantendo os avisos de copyright.",
    acao: "Ler",
    link: "https://github.com/rhenanteix/colmeia/blob/master/LICENSE",
  },
];

/** O guarda em pontilhado, a placa PARE e o cartão com os itens por cima. */
export default function Pedagio() {
  return (
    <section className="cx-painel cx-pedagio-palco">
      <div className="cx-pedagio-chao" aria-hidden="true" />
      <div className="cx-pedagio-guarda">
        <Policial className="cx-pedagio-policial" />
        <span className="cx-pedagio-pare">Pare</span>
      </div>
      <div className="cx-pedagio-cartao">
        <p className="cx-sobrelinha">Projeto aberto</p>
        <h1 className="cx-pedagio-titulo">A Colmeia é aberta e grátis para sempre.</h1>
        <p className="cx-pedagio-texto">O pedágio é outro: não custa nada e ajuda quem faz e quem está começando.</p>
        <ListaPedagio itens={ITENS} />
      </div>
    </section>
  );
}
