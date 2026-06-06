import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { colors, radius } from "../theme";

export default function HomeScreen({ navigate }) {
  return (
    <View style={styles.container}>
      <Image source={require("../../assets/logo-utvt.png")} style={styles.logo} resizeMode="contain" />
      <Text style={styles.title}>QuizUTVT</Text>
      <Text style={styles.subtitle}>
        Trivia de Ingeniería en Desarrollo y Gestión de Software
      </Text>

      <TouchableOpacity style={styles.btn} onPress={() => navigate("solo")}>
        <Text style={styles.btnText}>🎯  Individual</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btn, styles.btnAccent]}
        onPress={() => navigate("lobby")}
      >
        <Text style={styles.btnText}>⚔️  Duelo 1v1 en vivo</Text>
      </TouchableOpacity>

      <Text style={styles.hint}>
        El duelo se sincroniza en tiempo real con la versión web.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  logo: { width: 120, height: 120, marginBottom: 16 },
  title: { color: colors.text, fontSize: 40, fontWeight: "800", marginBottom: 6 },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    textAlign: "center",
    marginBottom: 36,
    paddingHorizontal: 12,
  },
  btn: {
    width: "100%",
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: radius,
    marginBottom: 14,
    alignItems: "center",
  },
  btnAccent: { backgroundColor: colors.accent },
  btnText: { color: "#fff", fontSize: 18, fontWeight: "700" },
  hint: { color: colors.muted, fontSize: 13, textAlign: "center", marginTop: 20 },
});
