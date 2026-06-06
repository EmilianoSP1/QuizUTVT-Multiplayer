# QuizUTVT — Backend (Express + Socket.IO)

API REST y servidor de tiempo real para duelos 1v1.

## Ejecutar
```bash
npm install
npm start            # http://localhost:4000
npm run dev          # con --watch (recarga al guardar)
npm run test:duel    # simula un duelo de 2 jugadores (servidor debe estar corriendo)
```

## REST
- `GET /health` — estado del servidor.
- `GET /questions` — catálogo completo (20 preguntas).
- `GET /questions/quiz` — set barajado de 10 preguntas (modo individual).

## Socket.IO (duelo 1v1)
**Cliente → servidor:** `createRoom`, `joinRoom`, `answer`, `finish`, `leaveRoom`
**Servidor → cliente:** `roomState`, `gameStart`, `gameOver`, `opponentLeft`

Ver detalle de payloads en el README principal del proyecto.

## Archivos
```
src/
  server.js        REST + Socket.IO + manejo de eventos
  gameManager.js   salas en memoria, validación de respuestas, ganador
  questions.js     fuente única de preguntas
  testClient.js    prueba de integración (2 jugadores)
```

## Notas
- Salas en memoria; se limpian solas cuando ambos jugadores se desconectan.
- La validación de respuestas es **autoritativa en el servidor**.
- Configurables: `TOTAL_QUESTIONS` (preguntas por duelo) en `gameManager.js`.
