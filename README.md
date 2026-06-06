# QuizUTVT — Web + Móvil + Backend en tiempo real

Trivia de la carrera de Ingeniería en Desarrollo y Gestión de Software (UTVT), con tres
piezas que comparten la misma lógica de juego y el mismo backend:

```
QuizUTVT-main/
├── QuizUTVT-main/        ← App WEB (React / Create React App)  [ya existía]
├── QuizUTVT-app/         ← App MÓVIL (React Native + Expo)     [nueva]
└── QuizUTVT-backend/     ← API REST + Socket.IO (Node)         [nuevo]
```

---

## 1. Arquitectura actual (lo que había)

La web original **no tenía backend**: era 100% cliente.

| Aspecto        | Cómo estaba implementado |
|----------------|--------------------------|
| **Preguntas**  | Hardcodeadas en `src/data/questions.js` (20 preguntas con `question`, `options`, `answer`). |
| **Barajado**   | `utils/shuffleQuestions.js` y `utils/shuffleOptions.js` (Fisher-Yates). |
| **Estado del juego** | `useState` en `App.js` y `Quiz.jsx` (pregunta actual, respuestas, puntaje). |
| **Jugadores**  | No existían como entidad. El "multijugador" era **local por turnos**: Jugador 1 jugaba, luego Jugador 2, y se comparaban (`MultiplayerResult.jsx`). |
| **Puntuaciones** | Solo el mejor puntaje propio en `localStorage` (`bestScore`). Nada se compartía. |
| **Tiempo**     | `Timer.jsx`, 20s por pregunta; al agotarse cuenta como incorrecta. |

**Conclusión:** para "unirse a partidas" y "sincronizar en tiempo real" hacía falta
crear un backend real. Eso es lo que se añadió.

### Qué se reutilizó para la app móvil
- La **data de preguntas** (misma fuente, ahora también en el backend).
- La **lógica de barajado** (Fisher-Yates idéntico).
- El **patrón de pantallas** Home → Quiz → Result.
- El **Timer de 20s**, la **ProgressBar** y el componente **Question**.
- El concepto de **mejor puntaje** (ahora con `AsyncStorage` en vez de `localStorage`).

---

## 2. Arquitectura nueva

```
        ┌─────────────┐         ┌─────────────┐
        │  App WEB    │         │  App MÓVIL  │
        │  (React)    │         │ (Expo / RN) │
        └──────┬──────┘         └──────┬──────┘
               │  Socket.IO  +  REST   │
               └───────────┬───────────┘
                           ▼
                 ┌───────────────────┐
                 │   QuizUTVT-backend│
                 │ Express + Socket.IO│
                 │  preguntas + salas │
                 └───────────────────┘
```

- **Fuente única de preguntas:** `QuizUTVT-backend/src/questions.js`. El servidor
  baraja un set por sala, así **ambos jugadores reciben el mismo orden** (duelo justo).
- **Modo Individual:** sigue siendo offline en cada cliente (no necesita servidor).
- **Duelo 1v1 en vivo:** gestionado por Socket.IO. Validación de respuestas
  **autoritativa en el servidor** (el cliente no puede inflar su puntaje).

### Flujo del duelo (eventos Socket.IO)

| Evento (cliente → servidor) | Acción |
|---|---|
| `createRoom { name }` | Crea sala, devuelve `code` (4 dígitos) + preguntas. |
| `joinRoom { code, name }` | Se une como 2º jugador; dispara `gameStart`. |
| `answer { code, questionIndex, selectedOption }` | El servidor valida y suma puntos. |
| `finish { code }` | Marca al jugador como terminado. |
| `leaveRoom { code }` | Sale de la sala. |

| Evento (servidor → cliente) | Significado |
|---|---|
| `roomState` | Estado en vivo: jugadores, puntajes y progreso (sincronización). |
| `gameStart` | Hay 2 jugadores, empieza el duelo. |
| `gameOver` | Ambos terminaron; incluye ganador. |
| `opponentLeft` | El rival se desconectó. |

---

## 3. Cómo ejecutar todo

### a) Backend (primero)
```bash
cd QuizUTVT-backend
npm install
npm start            # http://localhost:4000
npm run test:duel    # opcional: simula un duelo de 2 jugadores
```

### b) Web
```bash
cd QuizUTVT-main
npm install
npm start            # http://localhost:3000
```
La web usa `http://localhost:4000` por defecto (configurable en `src/config.js`).

### c) App móvil (Expo)
```bash
cd QuizUTVT-app
npm install
npx expo start       # escanea el QR con Expo Go
```
**Importante:** en un teléfono físico, `localhost` apunta al teléfono, no a tu PC.
Edita `QuizUTVT-app/src/config.js` y pon la **IP LAN de tu PC** (ej. `http://192.168.1.50:4000`).
PC y teléfono deben estar en la misma red Wi-Fi.

### Probar la sincronización en tiempo real
1. Arranca el backend.
2. Abre la web → "Duelo 1v1 Online" → **Crear partida** (obtienes un código).
3. En el móvil → "Duelo 1v1 en vivo" → **Unirse** con ese código.
4. Verás los puntajes de ambos actualizándose en vivo en las dos pantallas.

---

## 4. Notas técnicas
- Salas en memoria (se limpian solas al desconectarse ambos jugadores). Para
  persistencia real (historial, ranking global) se podría añadir una base de datos.
- 10 preguntas por duelo (configurable: `TOTAL_QUESTIONS` en `gameManager.js`).
- 20s por pregunta (configurable: `TIMER_SECONDS` en cada `config.js`).
