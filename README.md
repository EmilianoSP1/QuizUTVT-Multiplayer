# QuizUTVT Multiplayer

Aplicación de trivia con modo individual y duelo 1 vs 1 en tiempo real usando Socket.IO.

## Ejecutar el Backend

Abrir una terminal:

```bash
cd QuizUTVT-backend
npm install
npm run dev
```

Debería aparecer:

```bash
✅ QuizUTVT backend escuchando en http://localhost:4000
REST: GET /health | GET /questions | GET /questions/quiz
Socket.IO: duelo 1v1 en tiempo real
```

## Ejecutar la App Móvil

Abrir una segunda terminal:

```bash
cd QuizUTVT-app
npm install
npx expo start --clear --tunnel
```

Escanear el código QR con Expo Go.

## Ejecutar la Aplicación Web

Abrir una tercera terminal:

```bash
cd QuizUTVT-main
npm install
npm start
```

La aplicación web se abrirá en:

```text
http://localhost:3000
```

## Probar el Duelo 1 vs 1

1. Iniciar el backend.
2. Abrir la aplicación web.
3. Abrir la aplicación móvil desde Expo Go.
4. Crear una partida desde uno de los dispositivos.
5. Unirse con el código desde el otro dispositivo.
6. Jugar el duelo en tiempo real.

