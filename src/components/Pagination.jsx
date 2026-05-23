// Paginação. não guarda estado proprio: recebe tudo por props e avisa o pai
export default function Pagination({ paginaAtual, totalPaginas, aoMudarPagina }) {
  const paginas = Array.from({ length: totalPaginas }, (_, i) => i + 1);

  const irPara = (pagina) => {
    if (pagina >= 1 && pagina <= totalPaginas) {
      aoMudarPagina(pagina);
    }
  };

  return (
    <nav className="paginacao" aria-label="Paginacao de resultados">
      {/* desativa na primeira pagina */}
      <button
        onClick={() => irPara(paginaAtual - 1)}
        disabled={paginaAtual === 1}
        aria-label="Página anterior"
      >
        ‹ Anterior
      </button>

      {paginas.map((pagina) => (
        <button
          key={pagina}
          onClick={() => irPara(pagina)}
          className={pagina === paginaAtual ? "ativo" : ""}
          aria-current={pagina === paginaAtual ? "page" : undefined}
        >
          {pagina}
        </button>
      ))}

      {/* desativa na ultima */}
      <button
        onClick={() => irPara(paginaAtual + 1)}
        disabled={paginaAtual === totalPaginas}
        aria-label="Próxima página"
      >
        Próxima ›
      </button>
    </nav>
  );
}
