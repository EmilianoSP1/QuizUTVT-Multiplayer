import { useState } from "react";
import Home from "./components/Home";
import Quiz from "./components/Quiz";
import MultiplayerResult from "./components/MultiplayerResult";
import DuelOnline from "./components/DuelOnline";

function App() {
  const [start, setStart] = useState(false);
  const [mode, setMode] = useState("");

  const [playerTurn, setPlayerTurn] = useState(1);
  const [player1Score, setPlayer1Score] = useState(null);
  const [player2Score, setPlayer2Score] = useState(null);

  const goHome = () => {
    setStart(false);
    setMode("");
    setPlayerTurn(1);
    setPlayer1Score(null);
    setPlayer2Score(null);
  };

  // RESULTADO MULTIJUGADOR FINAL
  if (player1Score !== null && player2Score !== null && mode === "multi") {
    return (
      <MultiplayerResult
        player1={player1Score}
        player2={player2Score}
        goHome={goHome}
      />
    );
  }

  return (
    <div>
      {!start ? (
        <Home setStart={setStart} setMode={setMode} />
      ) : mode === "online" ? (
        <DuelOnline goHome={goHome} />
      ) : (
        <Quiz
          mode={mode}
          goHome={goHome}
          playerTurn={playerTurn}
          setPlayerTurn={setPlayerTurn}
          setPlayer1Score={setPlayer1Score}
          setPlayer2Score={setPlayer2Score}
        />
      )}
    </div>
  );
}

export default App;
