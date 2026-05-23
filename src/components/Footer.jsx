import { Link } from "react-router-dom";

// rodape
export default function Footer() {
  return (
    <footer className="rodape">
      <div className="container">
        <div className="rodape-grid">
          <div>
            <div className="rodape-logo">☕ Café Aroma</div>
            <p style={{ fontSize: "0.92rem" }}>
              Cafés especiais torrados artesanalmente, do grão à xícara, desde 2018.
            </p>
          </div>
          <div>
            <h4>Navegação</h4>
            <ul>
              <li><Link to="/">Início</Link></li>
              <li><Link to="/loja">Loja</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contato">Contato</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contato</h4>
            <ul>
              <li>Rua dos Cafezais, 123 — SP</li>
              <li>contato@cafearoma.com.br</li>
              <li>(11) 4002-8922</li>
            </ul>
          </div>
          <div>
            <h4>Redes sociais</h4>
            <ul>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="rodape-bottom">
          © 2026 Café Aroma — Atividade React 2026.1. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
