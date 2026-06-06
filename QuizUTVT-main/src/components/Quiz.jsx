import { useEffect, useState } from "react";
import questions from "../data/questions";
import { shuffleQuestions } from "../utils/shuffleQuestions";
import { shuffleOptions } from "../utils/shuffleOptions";

import Question from "./Question";
import Timer from "./Timer";
import ProgressBar from "./ProgressBar";
import Result from "./Result";
import ReviewAnswers from "./ReviewAnswers";

function Quiz({
  mode,
  goHome,
  playerTurn,
  setPlayerTurn,
  setPlayer1Score,
  setPlayer2Score
}) {
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [showReview, setShowReview] = useState(false);

  // cargar preguntas aleatorias
  useEffect(() => {
    const shuffled = shuffleQuestions(questions).map((q) => ({
      ...q,
      options: shuffleOptions(q.options),
    }));

    setQuizQuestions(shuffled);
  }, []);

  //  mejor puntaje
  useEffect(() => {
    if (finished && quizQuestions.length > 0) {
      const percentage = (score / quizQuestions.length) * 100;
      const best = localStorage.getItem("bestScore") || 0;

      if (percentage > best) {
        localStorage.setItem("bestScore", percentage);
      }
    }
  }, [finished]);

  const handleAnswer = (option) => {
    const isCorrect =
      option === quizQuestions[current].answer;

    const newAnswers = [
      ...answers,
      {
        question: quizQuestions[current].question,
        option,
        isCorrect
      }
    ];

    setAnswers(newAnswers);

    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    nextQuestion();
  };

  const resetForNextPlayer = () => {
    const shuffled = shuffleQuestions(questions).map((q) => ({
      ...q,
      options: shuffleOptions(q.options),
    }));

    setQuizQuestions(shuffled);
    setCurrent(0);
    setAnswers([]);
    setScore(0);
    setFinished(false);
    setShowReview(false);
  };

  const nextQuestion = () => {
    if (current + 1 < quizQuestions.length) {
      setCurrent(current + 1);
    } else {
      setFinished(true);

      //  MULTIJUGADOR
      if (mode === "multi") {
        if (playerTurn === 1) {
          setPlayer1Score(score);
          setPlayerTurn(2);

          setTimeout(() => {
            resetForNextPlayer();
          }, 1000);
        } else {
          setPlayer2Score(score);
        }
      }
    }
  };

  if (quizQuestions.length === 0) return <h2>Cargando...</h2>;

  //  revisión
  if (finished && showReview) {
    return (
      <ReviewAnswers
        answers={answers}
        goHome={goHome}
      />
    );
  }

  //  resultado
  if (finished) {
    return (
      <Result
        score={score}
        total={quizQuestions.length}
        goHome={goHome}
        setShowReview={setShowReview}
        mode={mode}
      />
    );
  }

  return (
    <div className="quiz-container">

      <h2>
        {mode === "multi"
          ? `Jugador ${playerTurn}`
          : "Modo Individual"}
      </h2>

      <ProgressBar
        current={current}
        total={quizQuestions.length}
      />

      <Timer
        key={current}
        duration={20}
        onTimeUp={() => handleAnswer(null)}
      />

      <Question
        data={quizQuestions[current]}
        onAnswer={handleAnswer}
      />

    </div>
  );
}

export default Quiz;