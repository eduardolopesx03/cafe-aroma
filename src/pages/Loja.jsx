import { useState } from "react";
import Pagination from "../components/Pagination.jsx";
import Dropdown from "../components/Dropdown.jsx";
import ProdutoCard from "../components/ProdutoCard.jsx";
import { PRODUTOS } from "../data/produtos.js";

const ITENS_POR_PAGINA = 6;

// pagina da Loja. tem o Menu Suspenso (filtrar/ordenar) e a Paginação
export default function Loja() {
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [categoria, setCategoria] = useState("Todas");
  const [ordenacao, setOrdenacao] = useState("padrao");

  // filtra pela categoria, ordena e corta so os itens da pagina atual
  let lista = PRODUTOS.filter((p) => categoria === "Todas" || p.categoria === categoria);
  lista = [...lista].sort((a, b) => {
    if (ordenacao === "menor") return a.preco - b.preco;
    if (ordenacao === "maior") return b.preco - a.preco;
    if (ordenacao === "nome") return a.nome.localeCompare(b.nome);
    return 0;
  });

  const totalPaginas = Math.max(1, Math.ceil(lista.length / ITENS_POR_PAGINA));
  const inicio = (paginaAtual - 1) * ITENS_POR_PAGINA;
  const visiveis = lista.slice(inicio, inicio + ITENS_POR_PAGINA);

  // ao escolher uma opcao volto pra pagina 1
  const opcoesCategoria = ["Todas", "Grãos", "Cápsulas", "Acessórios", "Bebidas"].map((c) => ({
    texto: c,
    aoSelecionar: () => { setCategoria(c); setPaginaAtual(1); },
  }));
  const opcoesOrdenacao = [
    { texto: "Padrão",      aoSelecionar: () => { setOrdenacao("padrao"); setPaginaAtual(1); } },
    { texto: "Menor preço", aoSelecionar: () => { setOrdenacao("menor"); setPaginaAtual(1); } },
    { texto: "Maior preço", aoSelecionar: () => { setOrdenacao("maior"); setPaginaAtual(1); } },
    { texto: "Nome (A-Z)",  aoSelecionar: () => { setOrdenacao("nome"); setPaginaAtual(1); } },
  ];

  return (
    <>
      <header className="page-header">
        <h1>Nossa Loja</h1>
        <p>Escolha seus grãos, cápsulas, bebidas e acessórios favoritos.</p>
      </header>

      <section className="pagina">
        <div className="container">
          {/* menus de filtrar e ordenar */}
          <div className="loja-filtros">
            <div className="loja-campo">
              <label>Categoria</label>
              <Dropdown rotulo="Todas" opcoes={opcoesCategoria} />
            </div>
            <div className="loja-campo">
              <label>Ordenar por</label>
              <Dropdown rotulo="Padrão" opcoes={opcoesOrdenacao} />
            </div>
          </div>

          {/* produtos da pagina atual */}
          <div className="grade-produtos">
            {visiveis.map((produto) => (
              <ProdutoCard key={produto.id} produto={produto} />
            ))}
          </div>

          <Pagination
            paginaAtual={paginaAtual}
            totalPaginas={totalPaginas}
            aoMudarPagina={setPaginaAtual}
          />
        </div>
      </section>
    </>
  );
}
