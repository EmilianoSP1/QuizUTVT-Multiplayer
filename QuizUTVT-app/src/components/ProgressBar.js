import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, radius } from "../theme";

export default function ProgressBar({ current, total }) {
  const percent = ((current + 1) / total) * 100;
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        Pregunta {current + 1} de {total}
      </Text>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percent}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%", marginBottom: 16 },
  label: { color: colors.muted, marginBottom: 8, fontSize: 14 },
  track: {
    height: 10,
    backgroundColor: colors.border,
    borderRadius: radius,
    overflow: "hidden",
  },
  fill: { height: "100%", backgroundColor: colors.primary },
});
