import { useToast } from "../context/ToastContext.jsx";
import { useCart } from "../context/CartContext.jsx";

// card de produto, usado na Home e na Loja. adicionar -> carrinho + toast
export default function ProdutoCard({ produto }) {
  const { adicionarToast } = useToast();
  const { adicionarAoCarrinho } = useCart();

  const comprar = () => {
    adicionarAoCarrinho(produto);
    adicionarToast(`"${produto.nome}" adicionado ao carrinho!`, "sucesso");
  };

  return (
    <article className="produto">
      <img className="produto-img" src={produto.img} alt={produto.nome} loading="lazy" />
      <div className="produto-info">
        <span className="produto-cat">{produto.categoria}</span>
        <h4>{produto.nome}</h4>
        <p className="produto-desc">{produto.desc}</p>
        <span className="produto-preco">R$ {produto.preco.toFixed(2)}</span>
        <button className="produto-add" onClick={comprar}>Adicionar ao carrinho</button>
      </div>
    </article>
  );
}
