function ReviewAnswers({ answers, goHome }) {
  return (
    <div className="review-container">

      <h1>Revisión de Respuestas</h1>

      {answers.map((a, index) => (
        <div
          key={index}
          className={a.isCorrect ? "correct" : "wrong"}
        >
          <h3>{a.question}</h3>

          <p>Tu respuesta: {a.option || "Sin respuesta"}</p>

          <p>
            {a.isCorrect ? "Correcto " : "Incorrecto "}
          </p>
        </div>
      ))}

      <button onClick={goHome}>
        Volver al inicio
      </button>

    </div>
  );
}

export default ReviewAnswers;