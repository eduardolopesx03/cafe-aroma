import { useState } from "react";

// Abas. o estado guarda qual aba ta ativa; mostro so o conteudo dela
export default function Tabs({ abas = [] }) {
  const [ativa, setAtiva] = useState(0);

  return (
    <div className="abas">
      <div className="abas-cabecalho" role="tablist" aria-label="Abas de conteudo">
        {abas.map((aba, indice) => (
          <button
            key={indice}
            role="tab"
            id={`aba-${indice}`}
            aria-selected={ativa === indice}
            aria-controls={`painel-${indice}`}
            className={`abas-botao ${ativa === indice ? "ativo" : ""}`}
            onClick={() => setAtiva(indice)}
          >
            {aba.titulo}
          </button>
        ))}
      </div>

      <div
        className="abas-painel"
        role="tabpanel"
        id={`painel-${ativa}`}
        aria-labelledby={`aba-${ativa}`}
      >
        {abas[ativa]?.conteudo}
      </div>
    </div>
  );
}
