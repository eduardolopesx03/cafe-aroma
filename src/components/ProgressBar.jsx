// Barra de Progresso. recebe valor 0-100 por props e isso vira a largura da barra
export default function ProgressBar({ valor = 0, rotulo = "", mostrarPercentual = true }) {
  const valorSeguro = Math.min(100, Math.max(0, valor)); // trava entre 0 e 100

  return (
    <div className="barra-progresso-bloco">
      {(rotulo || mostrarPercentual) && (
        <div className="barra-progresso-rotulo">
          <span>{rotulo}</span>
          {mostrarPercentual && <span>{valorSeguro}%</span>}
        </div>
      )}

      <div
        className="barra-progresso-trilha"
        role="progressbar"
        aria-valuenow={valorSeguro}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={rotulo || "Progresso"}
      >
        <div
          className="barra-progresso-preenchimento"
          style={{ width: `${valorSeguro}%` }}
        />
      </div>
    </div>
  );
}
