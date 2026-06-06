# QuizUTVT — App móvil (React Native + Expo SDK 54)

App móvil que comparte lógica y backend con la versión web. Compatible con **Expo Go (SDK 54)**.

## Pantallas
- **Home** — elige Individual o Duelo 1v1.
- **Individual** (`SoloQuizScreen`) — offline, 10 preguntas, Timer 20s, revisión y mejor puntaje en `AsyncStorage`.
- **Lobby** (`DuelLobbyScreen`) — crea una partida (código de 4 dígitos) o únete a una.
- **Duelo** (`DuelScreen`) — marcador en vivo (tú vs rival), sincronizado por Socket.IO con web y móvil.

## Versiones (Expo SDK 54)
| Paquete | Versión |
|---|---|
| expo | ~54.0.10 |
| react | 19.1.0 |
| react-native | 0.81.4 |
| expo-status-bar | ~3.0.9 |
| react-native-safe-area-context | ~5.6.0 |
| @react-native-async-storage/async-storage | 2.2.0 |
| socket.io-client | ^4.7.5 |

## Ejecutar (después de actualizar a SDK 54)
```bash
cd QuizUTVT-app
rm -rf node_modules package-lock.json   # limpia restos del SDK 51
npm install
npx expo install --check                 # confirma que todo está alineado con SDK 54
npx expo start -c                        # -c limpia la caché de Metro
```
Abre con **Expo Go** (escanea el QR).

## Configurar el backend
Edita `src/config.js` → `SERVER_URL`:
- Emulador Android: `http://10.0.2.2:4000`
- Simulador iOS / web: `http://localhost:4000`
- **Teléfono físico:** `http://TU_IP_LAN:4000` (misma Wi-Fi que tu PC)

> El backend (`QuizUTVT-backend`) debe estar corriendo para el modo Duelo.

## Estructura
```
App.js                  navegación por estado (SafeAreaProvider)
src/
  config.js             URL del backend, segundos del timer
  socket.js             cliente Socket.IO singleton
  theme.js              colores/estilos
  data/questions.js     preguntas locales (modo individual)
  utils/shuffle.js      Fisher-Yates
  components/           Question, Timer, ProgressBar
  screens/              Home, SoloQuiz, DuelLobby, Duel
```
