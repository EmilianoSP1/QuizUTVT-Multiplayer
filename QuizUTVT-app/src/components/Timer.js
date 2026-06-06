import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, radius } from "../theme";

// Mismo comportamiento que la web: cuenta regresiva; al llegar a 0 dispara onTimeUp.
export default function Timer({ duration, onTimeUp }) {
  const [time, setTime] = useState(duration);

  useEffect(() => {
    if (time === 0) {
      onTimeUp();
      return;
    }
    const interval = setInterval(() => setTime((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [time]);

  const low = time <= 5;
  return (
    <View style={[styles.box, low && styles.boxLow]}>
      <Text style={[styles.text, low && styles.textLow]}>⏱ {time}s</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignSelf: "center",
    paddingHorizontal: 18,
    paddingVertical: 8,
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 16,
  },
  boxLow: { borderColor: colors.danger },
  text: { color: colors.text, fontSize: 18, fontWeight: "700" },
  textLow: { color: colors.danger },
});
