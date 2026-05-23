import { useState } from "react";

// Acordeão (FAQ). guardo só o indice do item aberto, null = nenhum
// (a atividade pedia um aberto por vez)
export default function Accordion({ itens = [] }) {
  const [aberto, setAberto] = useState(null);

  // abre o item; se ja era ele, fecha
  const alternar = (indice) => {
    setAberto((atual) => (atual === indice ? null : indice));
  };

  return (
    <div className="acordeao">
      {itens.map((item, indice) => {
        const estaAberto = aberto === indice;
        return (
          <div className="acordeao-item" key={indice}>
            <h3>
              <button
                className="acordeao-cabecalho"
                onClick={() => alternar(indice)}
                aria-expanded={estaAberto}
                aria-controls={`painel-acordeao-${indice}`}
              >
                <span>{item.titulo}</span>
                <span className={`acordeao-icone ${estaAberto ? "aberto" : ""}`} aria-hidden="true">▼</span>
              </button>
            </h3>

            {/* a classe "aberto" anima a altura no CSS */}
            <div
              id={`painel-acordeao-${indice}`}
              className={`acordeao-corpo ${estaAberto ? "aberto" : ""}`}
              role="region"
            >
              <div className="acordeao-corpo-interno">
                <p>{item.conteudo}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
