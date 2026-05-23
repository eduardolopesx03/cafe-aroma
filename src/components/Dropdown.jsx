import { useState, useEffect, useRef } from "react";

// Menu Suspenso. o estado diz se ta aberto e o que foi escolhido; opcoes vem por props
export default function Dropdown({ rotulo = "Selecione", opcoes = [] }) {
  const [aberto, setAberto] = useState(false);
  const [selecionado, setSelecionado] = useState(null);
  const refMenu = useRef(null);

  // fecha se clicar fora do menu
  useEffect(() => {
    function aoClicarFora(evento) {
      if (refMenu.current && !refMenu.current.contains(evento.target)) {
        setAberto(false);
      }
    }
    document.addEventListener("mousedown", aoClicarFora);
    return () => document.removeEventListener("mousedown", aoClicarFora);
  }, []);

  const escolher = (opcao) => {
    setSelecionado(opcao.texto);
    setAberto(false);
    if (opcao.aoSelecionar) opcao.aoSelecionar(opcao);
  };

  return (
    <div className="dropdown" ref={refMenu}>
      <button
        className="dropdown-gatilho"
        onClick={() => setAberto((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={aberto}
      >
        <span>{selecionado || rotulo}</span>
        <span className={`dropdown-seta ${aberto ? "aberto" : ""}`} aria-hidden="true">▼</span>
      </button>

      {aberto && (
        <ul className="dropdown-lista" role="listbox">
          {opcoes.map((opcao, indice) => (
            <li key={indice} role="option" aria-selected={selecionado === opcao.texto}>
              <button onClick={() => escolher(opcao)}>{opcao.texto}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
