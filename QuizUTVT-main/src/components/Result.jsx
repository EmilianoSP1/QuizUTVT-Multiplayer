import Confetti from "react-confetti";
import { useState, useEffect } from "react";

function Result({ score, total, goHome, setShowReview }) {
  const percentage = (score / total) * 100;
  const passed = percentage >= 80;

  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // ajustar confetti a pantalla
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const best = localStorage.getItem("bestScore") || 0;

  return (
    <div className="result-container">

      {/* 🎉 CONFETTI SOLO SI APRUEBA */}
      {passed && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
        />
      )}

      <h1>Resultados QuizUTVT</h1>

      <h2>{score} / {total}</h2>

      <p>{percentage.toFixed(0)}%</p>

      <p>Mejor puntaje: {best}%</p>

      {passed ? (
        <h3 className="win">¡FELICIDADES, BIEN HECHO!</h3>
      ) : (
        <h3 className="lose">NO TE RINDAS</h3>
      )}

      <button onClick={() => setShowReview(true)}>
        Ver respuestas
      </button>

      <button onClick={goHome}>
        Volver al inicio
      </button>

    </div>
  );
}

export default Result;