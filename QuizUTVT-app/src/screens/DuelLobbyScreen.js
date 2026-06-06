import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import socket from "../socket";
import { SERVER_URL } from "../config";
import { colors, radius } from "../theme";

export default function DuelLobbyScreen({ navigate }) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [connected, setConnected] = useState(socket.connected);

  useEffect(() => {
    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);
    const onError = () => setConnected(false);
    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("connect_error", onError);
    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error", onError);
    };
  }, []);

  const createRoom = () => {
    setError("");
    setBusy(true);
    socket.emit("createRoom", { name: name.trim() || "Jugador 1" }, (ack) => {
      setBusy(false);
      if (ack?.error) return setError(ack.error);
      navigate("duel", {
        code: ack.code,
        questions: ack.questions,
        you: ack.you,
        name: name.trim() || "Jugador 1",
        isHost: true,
      });
    });
  };

  const joinRoom = () => {
    setError("");
    if (code.trim().length < 4) return setError("Ingresa un código de 4 dígitos");
    setBusy(true);
    socket.emit("joinRoom", { code: code.trim(), name: name.trim() || "Jugador 2" }, (ack) => {
      setBusy(false);
      if (ack?.error) return setError(ack.error);
      navigate("duel", {
        code: ack.code,
        questions: ack.questions,
        you: ack.you,
        name: name.trim() || "Jugador 2",
        isHost: false,
      });
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Duelo 1v1</Text>
      <Text style={styles.sub}>Reta a un amigo en móvil o web.</Text>

      <View style={[styles.statusDot, { backgroundColor: connected ? colors.accent : colors.danger }]} />
      <Text style={styles.statusText}>
        {connected ? "Conectado al servidor" : `Sin conexión a ${SERVER_URL}`}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Tu nombre"
        placeholderTextColor={colors.muted}
        value={name}
        onChangeText={setName}
        maxLength={16}
      />

      <TouchableOpacity
        style={[styles.btn, styles.btnAccent, busy && styles.btnDisabled]}
        onPress={createRoom}
        disabled={busy || !connected}
      >
        <Text style={styles.btnText}>Crear partida</Text>
      </TouchableOpacity>

      <Text style={styles.or}>— o únete con un código —</Text>

      <TextInput
        style={[styles.input, styles.codeInput]}
        placeholder="0000"
        placeholderTextColor={colors.muted}
        value={code}
        onChangeText={(t) => setCode(t.replace(/[^0-9]/g, ""))}
        keyboardType="number-pad"
        maxLength={4}
      />

      <TouchableOpacity
        style={[styles.btn, busy && styles.btnDisabled]}
        onPress={joinRoom}
        disabled={busy || !connected}
      >
        <Text style={styles.btnText}>Unirse</Text>
      </TouchableOpacity>

      {busy && <ActivityIndicator color={colors.primary} style={{ marginTop: 16 }} />}
      {!!error && <Text style={styles.error}>{error}</Text>}

      <TouchableOpacity onPress={() => navigate("home")} style={{ marginTop: 28 }}>
        <Text style={styles.back}>← Volver</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center" },
  title: { color: colors.text, fontSize: 32, fontWeight: "800", textAlign: "center" },
  sub: { color: colors.muted, textAlign: "center", marginBottom: 18 },
  statusDot: { width: 10, height: 10, borderRadius: 5, alignSelf: "center", marginBottom: 6 },
  statusText: { color: colors.muted, fontSize: 12, textAlign: "center", marginBottom: 20 },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius,
    color: colors.text,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 14,
  },
  codeInput: { textAlign: "center", fontSize: 28, letterSpacing: 8, fontWeight: "800" },
  btn: {
    backgroundColor: colors.primary,
    paddingVertical: 15,
    borderRadius: radius,
    alignItems: "center",
  },
  btnAccent: { backgroundColor: colors.accent },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: "#fff", fontSize: 17, fontWeight: "700" },
  or: { color: colors.muted, textAlign: "center", marginVertical: 18 },
  error: { color: colors.danger, textAlign: "center", marginTop: 14 },
  back: { color: colors.primary, textAlign: "center", fontSize: 16 },
});
