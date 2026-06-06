import React, { useState } from "react";
import { StatusBar, StyleSheet } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { colors } from "./src/theme";
import HomeScreen from "./src/screens/HomeScreen";
import SoloQuizScreen from "./src/screens/SoloQuizScreen";
import DuelLobbyScreen from "./src/screens/DuelLobbyScreen";
import DuelScreen from "./src/screens/DuelScreen";

// Navegación ligera por estado (sin dependencias nativas extra).
export default function App() {
  const [screen, setScreen] = useState("home");
  const [params, setParams] = useState({});

  const navigate = (next, nextParams = {}) => {
    setParams(nextParams);
    setScreen(next);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.root}>
        <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
        {screen === "home" && <HomeScreen navigate={navigate} />}
        {screen === "solo" && <SoloQuizScreen navigate={navigate} />}
        {screen === "lobby" && <DuelLobbyScreen navigate={navigate} />}
        {screen === "duel" && <DuelScreen params={params} navigate={navigate} />}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
});
