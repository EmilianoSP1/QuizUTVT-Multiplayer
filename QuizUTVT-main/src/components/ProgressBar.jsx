function ProgressBar({ current, total }) {
  const percent = ((current + 1) / total) * 100;

  return (
    <div className="progress-container">

      <p>
        Pregunta {current + 1} de {total}
      </p>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percent}%` }}
        />
      </div>

    </div>
  );
}

export default ProgressBar;