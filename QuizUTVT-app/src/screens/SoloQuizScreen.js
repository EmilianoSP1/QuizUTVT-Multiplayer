import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import questions from "../data/questions";
import { shuffle } from "../utils/shuffle";
import { TIMER_SECONDS } from "../config";
import { colors, radius } from "../theme";
import Question from "../components/Question";
import Timer from "../components/Timer";
import ProgressBar from "../components/ProgressBar";

const QUIZ_SIZE = 10;

export default function SoloQuizScreen({ navigate }) {
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [best, setBest] = useState(0);

  useEffect(() => {
    const shuffled = shuffle(questions)
      .slice(0, QUIZ_SIZE)
      .map((q) => ({ ...q, options: shuffle(q.options) }));
    setQuizQuestions(shuffled);
    AsyncStorage.getItem("bestScore").then((v) => setBest(Number(v) || 0));
  }, []);

  const handleAnswer = (option) => {
    const q = quizQuestions[current];
    const isCorrect = option === q.answer;
    setAnswers((prev) => [...prev, { question: q.question, option, answer: q.answer, isCorrect }]);
    if (isCorrect) setScore((s) => s + 1);

    if (current + 1 < quizQuestions.length) {
      setCurrent((c) => c + 1);
    } else {
      finish(isCorrect ? score + 1 : score);
    }
  };

  const finish = async (finalScore) => {
    setFinished(true);
    const percentage = (finalScore / quizQuestions.length) * 100;
    const stored = Number(await AsyncStorage.getItem("bestScore")) || 0;
    if (percentage > stored) {
      await AsyncStorage.setItem("bestScore", String(Math.round(percentage)));
      setBest(Math.round(percentage));
    } else {
      setBest(stored);
    }
  };

  if (quizQuestions.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.loading}>Cargando…</Text>
      </View>
    );
  }

  // Revisión de respuestas
  if (finished && showReview) {
    return (
      <ScrollView contentContainerStyle={styles.reviewWrap}>
        <Text style={styles.h1}>Revisión</Text>
        {answers.map((a, i) => (
          <View key={i} style={styles.reviewCard}>
            <Text style={styles.reviewQ}>{i + 1}. {a.question}</Text>
            <Text style={[styles.reviewA, { color: a.isCorrect ? colors.accent : colors.danger }]}>
              Tu respuesta: {a.option ?? "Sin responder"} {a.isCorrect ? "✓" : "✗"}
            </Text>
            {!a.isCorrect && (
              <Text style={styles.reviewCorrect}>Correcta: {a.answer}</Text>
            )}
          </View>
        ))}
        <TouchableOpacity style={styles.btn} onPress={() => navigate("home")}>
          <Text style={styles.btnText}>Volver al inicio</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  // Resultado
  if (finished) {
    const total = quizQuestions.length;
    const percentage = Math.round((score / total) * 100);
    const passed = percentage >= 80;
    return (
      <View style={styles.center}>
        <Text style={styles.h1}>Resultados</Text>
        <Text style={styles.bigScore}>{score} / {total}</Text>
        <Text style={styles.percent}>{percentage}%</Text>
        <Text style={styles.best}>Mejor puntaje: {best}%</Text>
        <Text style={[styles.verdict, { color: passed ? colors.accent : colors.warning }]}>
          {passed ? "¡FELICIDADES, BIEN HECHO!" : "NO TE RINDAS"}
        </Text>
        <TouchableOpacity style={styles.btn} onPress={() => setShowReview(true)}>
          <Text style={styles.btnText}>Ver respuestas</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.btnGhost]} onPress={() => navigate("home")}>
          <Text style={styles.btnText}>Volver al inicio</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Juego
  return (
    <View style={styles.gameWrap}>
      <Text style={styles.mode}>Modo Individual</Text>
      <ProgressBar current={current} total={quizQuestions.length} />
      <Timer key={current} duration={TIMER_SECONDS} onTimeUp={() => handleAnswer(null)} />
      <Question data={quizQuestions[current]} onAnswer={handleAnswer} />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  gameWrap: { flex: 1, padding: 24, justifyContent: "center" },
  reviewWrap: { padding: 24, paddingTop: 60 },
  loading: { color: colors.text, fontSize: 18 },
  mode: { color: colors.muted, fontSize: 16, textAlign: "center", marginBottom: 12 },
  h1: { color: colors.text, fontSize: 28, fontWeight: "800", marginBottom: 16, textAlign: "center" },
  bigScore: { color: colors.text, fontSize: 48, fontWeight: "800" },
  percent: { color: colors.primary, fontSize: 22, marginTop: 4 },
  best: { color: colors.muted, marginTop: 8, marginBottom: 12 },
  verdict: { fontSize: 20, fontWeight: "800", marginBottom: 24 },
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
  reviewCard: {
    backgroundColor: colors.card,
    borderRadius: radius,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  reviewQ: { color: colors.text, fontSize: 15, fontWeight: "700", marginBottom: 6 },
  reviewA: { fontSize: 14 },
  reviewCorrect: { color: colors.muted, fontSize: 14, marginTop: 4 },
});
