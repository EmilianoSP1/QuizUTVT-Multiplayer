import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors, radius } from "../theme";

// data: { question, options, category? }
export default function Question({ data, onAnswer, disabled }) {
  return (
    <View style={styles.box}>
      {data.category ? <Text style={styles.cat}>{data.category}</Text> : null}
      <Text style={styles.question}>{data.question}</Text>

      <View style={styles.options}>
        {data.options.map((opt, index) => (
          <TouchableOpacity
            key={index}
            style={styles.option}
            activeOpacity={0.8}
            disabled={disabled}
            onPress={() => onAnswer(opt)}
          >
            <Text style={styles.optionText}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { width: "100%" },
  cat: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  question: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 20,
    lineHeight: 28,
  },
  options: { gap: 12 },
  option: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius,
    paddingVertical: 16,
    paddingHorizontal: 18,
  },
  optionText: { color: colors.text, fontSize: 16 },
});
