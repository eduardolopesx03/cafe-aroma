import { createContext, useContext, useState, useCallback } from "react";

// toasts num contexto global (desafio extra). qualquer pagina chama e o
// ToastContainer mostra na tela
const ToastContext = createContext(null);

// atalho pra pegar o contexto
export function useToast() {
  const contexto = useContext(ToastContext);
  if (!contexto) {
    throw new Error("useToast precisa ser usado dentro de <ToastProvider>.");
  }
  return contexto;
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removerToast = useCallback((id) => {
    setToasts((atuais) => atuais.filter((t) => t.id !== id));
  }, []);

  // cria o toast e some sozinho depois de um tempo
  const adicionarToast = useCallback(
    (mensagem, tipo = "info", duracao = 4000) => {
      const id = Date.now() + Math.random();
      setToasts((atuais) => [...atuais, { id, mensagem, tipo }]);
      setTimeout(() => removerToast(id), duracao);
    },
    [removerToast]
  );

  return (
    <ToastContext.Provider value={{ toasts, adicionarToast, removerToast }}>
      {children}
    </ToastContext.Provider>
  );
}
