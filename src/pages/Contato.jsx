import { useState } from "react";
import Dropdown from "../components/Dropdown.jsx";
import { useToast } from "../context/ToastContext.jsx";

// pagina de Contato. usa o Menu Suspenso (assunto) e mostra um toast no envio
export default function Contato() {
  const { adicionarToast } = useToast();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [assunto, setAssunto] = useState("");
  const [resetKey, setResetKey] = useState(0); // muda no envio pra limpar o Dropdown

  const assuntos = ["Dúvida sobre pedido", "Assinatura mensal", "Parcerias", "Elogios e sugestões"].map(
    (texto) => ({ texto, aoSelecionar: () => setAssunto(texto) })
  );

  const enviar = (evento) => {
    evento.preventDefault(); // nao recarrega a pagina
    if (!nome || !email || !assunto || !mensagem) {
      adicionarToast("Preencha todos os campos antes de enviar.", "aviso");
      return;
    }
    adicionarToast(`Obrigado, ${nome}! Sua mensagem foi enviada.`, "sucesso");
    setNome(""); setEmail(""); setMensagem(""); setAssunto("");
    setResetKey((k) => k + 1);
  };

  return (
    <>
      <header className="page-header">
        <h1>Fale Conosco</h1>
        <p>Tem alguma dúvida ou sugestão? A nossa equipe responde rapidinho.</p>
      </header>

      <section className="pagina">
        <div className="container">
          <div className="contato-grid">
            {/* coluna das informacoes */}
            <aside>
              <h2 style={{ marginBottom: "1.2rem" }}>Onde nos encontrar</h2>
              <div className="contato-info-item">
                <span className="icone" aria-hidden="true">📍</span>
                <div><strong>Endereço</strong><span>Rua dos Cafezais, 123 — São Paulo/SP</span></div>
              </div>
              <div className="contato-info-item">
                <span className="icone" aria-hidden="true">✉️</span>
                <div><strong>E-mail</strong><span>contato@cafearoma.com.br</span></div>
              </div>
              <div className="contato-info-item">
                <span className="icone" aria-hidden="true">📞</span>
                <div><strong>Telefone</strong><span>(11) 4002-8922</span></div>
              </div>
              <div className="contato-info-item">
                <span className="icone" aria-hidden="true">🕒</span>
                <div><strong>Horário</strong><span>Seg a Sáb, das 8h às 20h</span></div>
              </div>
            </aside>

            {/* coluna do formulario */}
            <div className="card">
              <form className="form-contato" onSubmit={enviar}>
                <div className="form-campo">
                  <label htmlFor="nome">Nome</label>
                  <input id="nome" type="text" value={nome}
                    onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" />
                </div>
                <div className="form-campo">
                  <label htmlFor="email">E-mail</label>
                  <input id="email" type="email" value={email}
                    onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com" />
                </div>

                <div className="form-campo">
                  <label>Assunto</label>
                  <Dropdown key={resetKey} rotulo="Selecione o assunto" opcoes={assuntos} />
                </div>

                <div className="form-campo">
                  <label htmlFor="mensagem">Mensagem</label>
                  <textarea id="mensagem" rows="4" value={mensagem}
                    onChange={(e) => setMensagem(e.target.value)} placeholder="Escreva sua mensagem..." />
                </div>

                <button type="submit" className="btn btn-primario">Enviar mensagem</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
