import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

// barra de cima. o NavLink ja marca o link da pagina atual sozinho
export default function Navbar() {
  const { quantidade } = useCart();

  const classe = ({ isActive }) => (isActive ? "ativo" : undefined);

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Navegacao principal">
        <span className="navbar-logo">☕ Café Aroma</span>
        <ul className="navbar-links">
          <li><NavLink to="/" className={classe} end>Início</NavLink></li>
          <li><NavLink to="/loja" className={classe}>Loja</NavLink></li>
          <li><NavLink to="/faq" className={classe}>FAQ</NavLink></li>
          <li><NavLink to="/contato" className={classe}>Contato</NavLink></li>
        </ul>

        <span className="navbar-cart" aria-label={`Carrinho com ${quantidade} itens`}>
          🛒
          {/* mostra o numero so quando tem item */}
          {quantidade > 0 && <span className="cart-badge">{quantidade}</span>}
        </span>
      </nav>
    </header>
  );
}
