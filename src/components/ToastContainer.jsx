import { useToast } from "../context/ToastContext.jsx";

// icone e titulo de cada tipo
const ICONES = {
  sucesso: "✓",
  erro: "✕",
  info: "ℹ",
  aviso: "⚠",
};

const TITULOS = {
  sucesso: "Sucesso",
  erro: "Erro",
  info: "Informação",
  aviso: "Atenção",
};

// Notificação Toast. pega a lista do contexto e desenha. some sozinho ou no X
export default function ToastContainer() {
  const { toasts, removerToast } = useToast();

  return (
    <div className="toast-container" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast ${toast.tipo}`}>
          <span className="toast-icone" aria-hidden="true">{ICONES[toast.tipo]}</span>
          <div className="toast-conteudo">
            <div className="toast-titulo">{TITULOS[toast.tipo]}</div>
            <div className="toast-mensagem">{toast.mensagem}</div>
          </div>
          <button
            className="toast-fechar"
            onClick={() => removerToast(toast.id)}
            aria-label="Fechar notificação"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
