import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import ToastContainer from "./components/ToastContainer.jsx";
import Home from "./pages/Home.jsx";
import Faq from "./pages/Faq.jsx";
import Loja from "./pages/Loja.jsx";
import Contato from "./pages/Contato.jsx";

// componente principal: junta navbar, rotas, rodape e os toasts
export default function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <Navbar />

      {/* cada rota e uma pagina */}
      <main className="conteudo" id="conteudo">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/loja" element={<Loja />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<Home />} /> {/* qualquer outra cai na Home */}
        </Routes>
      </main>

      <Footer />
      <ToastContainer />
    </div>
  );
}
