import React, { useEffect, useRef, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import socket from "../socket";
import { TIMER_SECONDS } from "../config";
import { colors, radius } from "../theme";
import Question from "../components/Question";
import Timer from "../components/Timer";
import ProgressBar from "../components/ProgressBar";

export default function DuelScreen({ params, navigate }) {
  const { code, questions, you, isHost } = params;

  const [phase, setPhase] = useState(isHost ? "waiting" : "playing");
  const [current, setCurrent] = useState(0);
  const [players, setPlayers] = useState([]);
  const [result, setResult] = useState(null);
  const [opponentLeft, setOpponentLeft] = useState(false);
  const finishedRef = useRef(false);

  useEffect(() => {
    const onRoomState = (s) => {
      setPlayers(s.players);
      if (s.status === "playing" && phase === "waiting") setPhase("playing");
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

    socket.on("roomState", onRoomState);
    socket.on("gameStart", onGameStart);
    socket.on("gameOver", onGameOver);
    socket.on("opponentLeft", onOpponentLeft);

    return () => {
      socket.off("roomState", onRoomState);
      socket.off("gameStart", onGameStart);
      socket.off("gameOver", onGameOver);
      socket.off("opponentLeft", onOpponentLeft);
    };
  }, [phase]);

  const me = players.find((p) => p.id === you);
  const opp = players.find((p) => p.id !== you);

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
    navigate("home");
  };

  /* --------- WAITING (host) --------- */
  if (phase === "waiting") {
    return (
      <View style={styles.center}>
        <Text style={styles.h2}>Esperando rival…</Text>
        <Text style={styles.codeLabel}>Comparte este código:</Text>
        <Text style={styles.code}>{code}</Text>
        <Text style={styles.hint}>
          Tu rival puede unirse desde la app móvil o la versión web.
        </Text>
        <TouchableOpacity style={[styles.btn, styles.btnGhost]} onPress={leave}>
          <Text style={styles.btnText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  /* --------- FINISHED --------- */
  if (phase === "finished" && result) {
    const sorted = [...result.players].sort((a, b) => b.score - a.score);
    const youWon = result.winner === me?.name && result.winner !== "Empate";
    return (
      <View style={styles.center}>
        <Text style={styles.h1}>Resultado del duelo</Text>
        {sorted.map((p) => (
          <View
            key={p.id}
            style={[styles.scoreRow, p.id === you && styles.scoreRowMe]}
          >
            <Text style={styles.scoreName}>{p.name}{p.id === you ? " (tú)" : ""}</Text>
            <Text style={styles.scoreVal}>{p.score}</Text>
          </View>
        ))}
        <Text style={[styles.verdict, { color: youWon ? colors.accent : colors.warning }]}>
          {result.winner === "Empate" ? "¡Empate!" : `Gana ${result.winner}`}
        </Text>
        <TouchableOpacity style={styles.btn} onPress={() => navigate("home")}>
          <Text style={styles.btnText}>Volver al inicio</Text>
        </TouchableOpacity>
      </View>
    );
  }

  /* --------- PLAYING --------- */
  const finishedMine = current >= questions.length || finishedRef.current;
  return (
    <View style={styles.gameWrap}>
      {/* Marcador en vivo */}
      <View style={styles.scoreboard}>
        <View style={styles.sbCol}>
          <Text style={styles.sbName} numberOfLines={1}>{me?.name || "Tú"}</Text>
          <Text style={styles.sbScore}>{me?.score ?? 0}</Text>
          <Text style={styles.sbProg}>{me?.progress ?? 0}/{questions.length}</Text>
        </View>
        <Text style={styles.vs}>VS</Text>
        <View style={styles.sbCol}>
          <Text style={styles.sbName} numberOfLines={1}>{opp?.name || "Rival"}</Text>
          <Text style={styles.sbScore}>{opp?.score ?? 0}</Text>
          <Text style={styles.sbProg}>{opp?.progress ?? 0}/{questions.length}</Text>
        </View>
      </View>

      {opponentLeft && <Text style={styles.warn}>Tu rival se desconectó.</Text>}

      {finishedMine ? (
        <View style={styles.center}>
          <Text style={styles.h2}>¡Terminaste! 🎉</Text>
          <Text style={styles.hint}>Esperando a que tu rival termine…</Text>
        </View>
      ) : (
        <>
          <ProgressBar current={current} total={questions.length} />
          <Timer key={current} duration={TIMER_SECONDS} onTimeUp={() => handleAnswer(null)} />
          <Question data={questions[current]} onAnswer={handleAnswer} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  gameWrap: { flex: 1, padding: 24, justifyContent: "center" },
  h1: { color: colors.text, fontSize: 28, fontWeight: "800", marginBottom: 20 },
  h2: { color: colors.text, fontSize: 24, fontWeight: "800", marginBottom: 10 },
  codeLabel: { color: colors.muted, marginTop: 20 },
  code: {
    color: colors.primary,
    fontSize: 56,
    fontWeight: "900",
    letterSpacing: 10,
    marginVertical: 8,
  },
  hint: { color: colors.muted, textAlign: "center", marginTop: 8, paddingHorizontal: 20 },
  scoreboard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 20,
  },
  sbCol: { flex: 1, alignItems: "center" },
  sbName: { color: colors.text, fontSize: 14, fontWeight: "700" },
  sbScore: { color: colors.primary, fontSize: 32, fontWeight: "900" },
  sbProg: { color: colors.muted, fontSize: 12 },
  vs: { color: colors.muted, fontWeight: "800", marginHorizontal: 8 },
  warn: { color: colors.warning, textAlign: "center", marginBottom: 12 },
  scoreRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 10,
  },
  scoreRowMe: { borderColor: colors.primary },
  scoreName: { color: colors.text, fontSize: 18, fontWeight: "700" },
  scoreVal: { color: colors.primary, fontSize: 18, fontWeight: "900" },
  verdict: { fontSize: 22, fontWeight: "800", marginVertical: 20 },
  btn: {
    width: "100%",
    backgroundColor: colors.primary,
    paddingVertical: 15,
    borderRadius: radius,
    alignItems: "center",
    marginTop: 12,
  },
  btnGhost: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
