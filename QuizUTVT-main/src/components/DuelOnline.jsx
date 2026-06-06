import { useEffect, useRef, useState } from "react";
import socket from "../socket";
import { SERVER_URL, TIMER_SECONDS } from "../config";
import Question from "./Question";
import Timer from "./Timer";
import ProgressBar from "./ProgressBar";

// Duelo 1v1 online: se sincroniza en tiempo real con la app móvil vía el mismo backend.
function DuelOnline({ goHome }) {
  const [phase, setPhase] = useState("lobby"); // lobby | waiting | playing | finished
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [you, setYou] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [players, setPlayers] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [opponentLeft, setOpponentLeft] = useState(false);
  const [connected, setConnected] = useState(socket.connected);
  const finishedRef = useRef(false);

  useEffect(() => {
    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);
    const onRoomState = (s) => {
      setPlayers(s.players);
      setPhase((p) => (s.status === "playing" && p === "waiting" ? "playing" : p));
    };
    const onGameStart = (s) => {
      setPlayers(s.players);
      setPhase("playing");
    };
    const onGameOver = (r) => {
      setResult(r);
      setPhase("finished");
    };
    const onOpponentLeft = () => setOpponentLeft(true);

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("roomState", onRoomState);
    socket.on("gameStart", onGameStart);
    socket.on("gameOver", onGameOver);
    socket.on("opponentLeft", onOpponentLeft);
    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("roomState", onRoomState);
      socket.off("gameStart", onGameStart);
      socket.off("gameOver", onGameOver);
      socket.off("opponentLeft", onOpponentLeft);
    };
  }, []);

  const createRoom = () => {
    setError("");
    socket.emit("createRoom", { name: name.trim() || "Jugador 1" }, (ack) => {
      if (ack?.error) return setError(ack.error);
      setCode(ack.code);
      setQuestions(ack.questions);
      setYou(ack.you);
      setPhase("waiting");
    });
  };

  const joinRoom = () => {
    setError("");
    if (joinCode.trim().length < 4) return setError("Ingresa un código de 4 dígitos");
    socket.emit("joinRoom", { code: joinCode.trim(), name: name.trim() || "Jugador 2" }, (ack) => {
      if (ack?.error) return setError(ack.error);
      setCode(ack.code);
      setQuestions(ack.questions);
      setYou(ack.you);
      setPhase("playing");
    });
  };

  const handleAnswer = (option) => {
    if (finishedRef.current) return;
    socket.emit("answer", { code, questionIndex: current, selectedOption: option });
    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1);
    } else {
      finishedRef.current = true;
      socket.emit("finish", { code });
    }
  };

  const leave = () => {
    socket.emit("leaveRoom", { code });
    goHome();
  };

  const me = players.find((p) => p.id === you);
  const opp = players.find((p) => p.id !== you);

  /* -------- LOBBY -------- */
  if (phase === "lobby") {
    return (
      <div className="quiz-container">
        <h1>Duelo 1v1 Online</h1>
        <p style={{ color: connected ? "#22c55e" : "#ef4444" }}>
          {connected ? "● Conectado al servidor" : `● Sin conexión a ${SERVER_URL}`}
        </p>

        <input
          className="duel-input"
          placeholder="Tu nombre"
          value={name}
          maxLength={16}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={createRoom} disabled={!connected}>Crear partida</button>

        <p>— o únete con un código —</p>
        <input
          className="duel-input duel-code"
          placeholder="0000"
          value={joinCode}
          maxLength={4}
          onChange={(e) => setJoinCode(e.target.value.replace(/[^0-9]/g, ""))}
        />
        <button onClick={joinRoom} disabled={!connected}>Unirse</button>

        {error && <p style={{ color: "#ef4444" }}>{error}</p>}
        <button onClick={goHome}>Volver al inicio</button>
      </div>
    );
  }

  /* -------- WAITING -------- */
  if (phase === "waiting") {
    return (
      <div className="quiz-container">
        <h2>Esperando rival…</h2>
        <p>Comparte este código:</p>
        <h1 className="duel-bigcode">{code}</h1>
        <p>Tu rival puede unirse desde la app móvil o esta web.</p>
        <button onClick={leave}>Cancelar</button>
      </div>
    );
  }

  /* -------- FINISHED -------- */
  if (phase === "finished" && result) {
    const sorted = [...result.players].sort((a, b) => b.score - a.score);
    return (
      <div className="result-container">
        <h1>Resultado del duelo</h1>
        {sorted.map((p) => (
          <div key={p.id} className="mp-box">
            <h2>{p.name}{p.id === you ? " (tú)" : ""}</h2>
            <p>{p.score} puntos</p>
          </div>
        ))}
        <h2 className="win">
          {result.winner === "Empate" ? "¡Empate!" : `Gana ${result.winner}`}
        </h2>
        <button onClick={goHome}>Volver al inicio</button>
      </div>
    );
  }

  /* -------- PLAYING -------- */
  const finishedMine = current >= questions.length || finishedRef.current;
  return (
    <div className="quiz-container">
      <div className="duel-scoreboard">
        <div>
          <strong>{me?.name || "Tú"}</strong>
          <div className="duel-score">{me?.score ?? 0}</div>
          <small>{me?.progress ?? 0}/{questions.length}</small>
        </div>
        <span className="duel-vs">VS</span>
        <div>
          <strong>{opp?.name || "Rival"}</strong>
          <div className="duel-score">{opp?.score ?? 0}</div>
          <small>{opp?.progress ?? 0}/{questions.length}</small>
        </div>
      </div>

      {opponentLeft && <p style={{ color: "#f59e0b" }}>Tu rival se desconectó.</p>}

      {finishedMine ? (
        <>
          <h2>¡Terminaste! 🎉</h2>
          <p>Esperando a que tu rival termine…</p>
        </>
      ) : (
        <>
          <ProgressBar current={current} total={questions.length} />
          <Timer key={current} duration={TIMER_SECONDS} onTimeUp={() => handleAnswer(null)} />
          <Question data={questions[current]} onAnswer={handleAnswer} />
        </>
      )}
    </div>
  );
}

export default DuelOnline;
