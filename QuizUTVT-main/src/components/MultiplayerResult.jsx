function MultiplayerResult({ player1, player2, goHome }) {
  const winner =
    player1 > player2
      ? "Gana Jugador 1"
      : player2 > player1
      ? "Gana Jugador 2"
      : "Empate";

  return (
    <div className="result-container">

      <h1>Resultado Multijugador</h1>

      <div className="mp-box">
        <h2>Jugador 1</h2>
        <p>{player1} puntos</p>
      </div>

      <div className="mp-box">
        <h2>Jugador 2</h2>
        <p>{player2} puntos</p>
      </div>

      <h2 className="win">{winner}</h2>

      <button onClick={goHome}>
        Volver al inicio
      </button>

    </div>
  );
}

export default MultiplayerResult;