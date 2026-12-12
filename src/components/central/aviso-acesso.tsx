/** "Sem acesso" da Colmeia (nunca redireciona ao painel). */
export function AvisoAcesso() {
  return (
    <main className="cx-sem-acesso">
      <p className="cx-sobrelinha">Colmeia</p>
      <h1 className="cx-titulo">Sem acesso.</h1>
      <p className="cx-subtitulo">A Colmeia ainda está em teste e não está aberta para este usuário.</p>
    </main>
  );
}
