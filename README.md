# ☕ Café Aroma — Atividade React 2026.1

Aplicação web **responsiva** feita em **React.js** de uma loja/cafeteria online
fictícia ("Café Aroma"). O site é o tema; os **6 componentes visuais obrigatórios**
servem esse tema (FAQ, catálogo, perfil do café, abas, filtros e notificações).

## ✅ Os 6 componentes e onde estão

| Componente            | Arquivo                              | Onde aparece no site                          |
| --------------------- | ------------------------------------ | --------------------------------------------- |
| 1. Acordeão           | `src/components/Accordion.jsx`       | **FAQ** (dúvidas de entrega, pagamento...)    |
| 2. Paginação          | `src/components/Pagination.jsx`      | **Loja** (catálogo de produtos)              |
| 3. Barra de Progresso | `src/components/ProgressBar.jsx`     | **Início** (perfil sensorial do café)         |
| 4. Abas               | `src/components/Tabs.jsx`            | **Início** (história / ambiente / grãos)      |
| 5. Menu Suspenso      | `src/components/Dropdown.jsx`        | **Loja** (filtrar/ordenar) e **Contato** (assunto) |
| 6. Notificação Toast  | `src/components/ToastContainer.jsx`  | Global ("adicionado ao carrinho", envio de form) |

### Desafio extra (0,5 ponto) — implementados os DOIS
- **React Router**: navegação entre as páginas `Início`, `Loja`, `FAQ`, `Contato` — ver `src/App.jsx` e `src/components/Navbar.jsx`.
- **Context API (estado global)**: usado em dois contextos compartilhados entre componentes não relacionados:
  - `src/context/ToastContext.jsx` — notificações toast.
  - `src/context/CartContext.jsx` — carrinho (o badge 🛒 na navbar atualiza quando você adiciona um produto na Loja).

### Conceitos de React demonstrados
- Componentes funcionais e composição (`App.jsx` orquestra os demais).
- **props** (ex.: `Accordion`, `Pagination`, `ProgressBar`, `Dropdown` recebem dados via props).
- **state local** com `useState` (abas, acordeão, paginação, filtros da loja, formulário de contato).
- **hooks** `useEffect` (animação do perfil do café; fechar dropdown ao clicar fora) e `useRef`.
- Manipulação de eventos (cliques, envio de formulário, navegação).
- Acessibilidade: tags semânticas HTML5 + atributos ARIA (`aria-expanded`, `role`, `aria-live`, etc.).

## 🗺️ Páginas
- **Início** (`/`) — apresentação, abas sobre a cafeteria e o perfil sensorial do café em destaque (barras animadas).
- **Loja** (`/loja`) — catálogo com filtro por categoria, ordenação, paginação e botão "Adicionar" (carrinho + toast).
- **FAQ** (`/faq`) — perguntas frequentes em acordeão.
- **Contato** (`/contato`) — formulário com menu suspenso de assunto e toast de confirmação.

## 🚀 Como rodar

> Pré-requisito: **Node.js** instalado (já detectado na sua máquina).

1. Abra o terminal **dentro da pasta do projeto**:
   ```powershell
   cd "$env:USERPROFILE\Desktop\atividade-react"
   ```
2. Instale as dependências (só na primeira vez):
   ```powershell
   npm install
   ```
3. Inicie a aplicação em modo de desenvolvimento:
   ```powershell
   npm run dev
   ```
4. O navegador abre sozinho. Se não abrir, acesse o endereço mostrado no terminal
   (normalmente **http://localhost:5173**).

Para parar o servidor: pressione `Ctrl + C` no terminal.

### Gerar versão de produção (opcional)
```powershell
npm run build      # gera a pasta dist/
npm run preview    # serve a versão de produção localmente
```

## 📁 Estrutura
```
atividade-react/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── img/                     # imagens (fotos de café) usadas no site
└── src/
    ├── main.jsx                 # ponto de entrada (Router + Contexts)
    ├── App.jsx                  # componente principal (rotas)
    ├── index.css                # estilos globais + responsividade
    ├── data/
    │   └── produtos.js          # catálogo de produtos (dados)
    ├── context/
    │   ├── ToastContext.jsx     # estado global das notificações
    │   └── CartContext.jsx      # estado global do carrinho
    ├── components/
    │   ├── Navbar.jsx           # navegação + carrinho
    │   ├── Footer.jsx           # rodapé
    │   ├── ScrollToTop.jsx      # rola ao topo ao trocar de rota
    │   ├── ProdutoCard.jsx      # card de produto (Home e Loja)
    │   ├── Accordion.jsx        # (1) componente obrigatório
    │   ├── Pagination.jsx       # (2) componente obrigatório
    │   ├── ProgressBar.jsx      # (3) componente obrigatório
    │   ├── Tabs.jsx            # (4) componente obrigatório
    │   ├── Dropdown.jsx         # (5) componente obrigatório
    │   └── ToastContainer.jsx   # (6) componente obrigatório
    └── pages/                   # páginas (uma por rota)
        ├── Home.jsx             # landing page
        ├── Loja.jsx
        ├── Faq.jsx
        └── Contato.jsx
```

## 📱 Responsividade
O CSS é *mobile-first* com media queries em **600px** (tablet) e **900px** (desktop).
Para testar: abra o DevTools do navegador (`F12`) e ative o modo dispositivo (`Ctrl+Shift+M`).
