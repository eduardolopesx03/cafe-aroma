import { createContext, useContext, useState, useCallback } from "react";

// carrinho num contexto global (desafio extra). a Loja adiciona e o numero
// no 🛒 da Navbar muda sozinho
const CartContext = createContext(null);

export function useCart() {
  const contexto = useContext(CartContext);
  if (!contexto) {
    throw new Error("useCart precisa ser usado dentro de <CartProvider>.");
  }
  return contexto;
}

export function CartProvider({ children }) {
  const [itens, setItens] = useState([]);

  const adicionarAoCarrinho = useCallback((produto) => {
    setItens((atuais) => [...atuais, produto]);
  }, []);

  const limparCarrinho = useCallback(() => setItens([]), []);

  const quantidade = itens.length; // total de itens

  return (
    <CartContext.Provider value={{ itens, quantidade, adicionarAoCarrinho, limparCarrinho }}>
      {children}
    </CartContext.Provider>
  );
}
