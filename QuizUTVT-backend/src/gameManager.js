// Gestor de salas de duelo 1v1 en memoria.
// Una sala = un código de 4 dígitos, dos jugadores, un set de preguntas barajado idéntico.
const questions = require("./questions");

const TOTAL_QUESTIONS = 10; // preguntas por duelo (de las 20 disponibles)

const rooms = new Map(); // code -> room

// Barajado Fisher-Yates (misma lógica que la web)
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildQuizQuestions() {
  return shuffle(questions)
    .slice(0, TOTAL_QUESTIONS)
    .map((q) => ({
      id: q.id,
      category: q.category,
      question: q.question,
      options: shuffle(q.options),
      answer: q.answer,
    }));
}

function generateCode() {
  let code;
  do {
    code = String(Math.floor(1000 + Math.random() * 9000));
  } while (rooms.has(code));
  return code;
}

function publicPlayers(room) {
  return Object.values(room.players).map((p) => ({
    id: p.id,
    name: p.name,
    score: p.score,
    progress: p.progress,
    finished: p.finished,
    connected: p.connected,
  }));
}

function createRoom(socketId, name) {
  const code = generateCode();
  const room = {
    code,
    status: "waiting", // waiting -> playing -> finished
    questions: buildQuizQuestions(),
    hostId: socketId,
    players: {
      [socketId]: {
        id: socketId,
        name: name || "Jugador 1",
        score: 0,
        progress: 0,
        finished: false,
        connected: true,
      },
    },
  };
  rooms.set(code, room);
  return room;
}

function joinRoom(code, socketId, name) {
  const room = rooms.get(code);
  if (!room) return { error: "Sala no encontrada" };
  const players = Object.values(room.players);
  if (players.length >= 2 && !room.players[socketId])
    return { error: "La sala está llena" };
  if (room.status === "finished") return { error: "La partida ya terminó" };

  room.players[socketId] = {
    id: socketId,
    name: name || "Jugador 2",
    score: 0,
    progress: 0,
    finished: false,
    connected: true,
  };
  if (Object.keys(room.players).length === 2) room.status = "playing";
  return { room };
}

function recordAnswer(code, socketId, questionIndex, selectedOption) {
  const room = rooms.get(code);
  if (!room) return { error: "Sala no encontrada" };
  const player = room.players[socketId];
  if (!player) return { error: "Jugador no encontrado" };

  const q = room.questions[questionIndex];
  // Validación autoritativa en el servidor
  const isCorrect = !!q && selectedOption === q.answer;
  if (isCorrect) player.score += 1;
  player.progress = Math.min(questionIndex + 1, room.questions.length);

  return { room, isCorrect };
}

function finishPlayer(code, socketId) {
  const room = rooms.get(code);
  if (!room) return { error: "Sala no encontrada" };
  const player = room.players[socketId];
  if (player) player.finished = true;

  const players = Object.values(room.players);
  const allFinished = players.length === 2 && players.every((p) => p.finished);
  if (allFinished) {
    room.status = "finished";
    const [a, b] = players;
    let winner = "Empate";
    if (a.score > b.score) winner = a.name;
    else if (b.score > a.score) winner = b.name;
    return { room, gameOver: true, result: { players, winner } };
  }
  return { room, gameOver: false };
}

// Devuelve las salas afectadas al desconectarse un socket
function removePlayer(socketId) {
  const affected = [];
  for (const room of rooms.values()) {
    if (room.players[socketId]) {
      room.players[socketId].connected = false;
      affected.push(room);
    }
  }
  return affected;
}

function getRoom(code) {
  return rooms.get(code);
}

// Limpieza periódica de salas vacías/terminadas viejas
function cleanup() {
  for (const [code, room] of rooms.entries()) {
    const players = Object.values(room.players);
    const noneConnected = players.every((p) => !p.connected);
    if (noneConnected) rooms.delete(code);
  }
}
setInterval(cleanup, 60 * 1000);

module.exports = {
  TOTAL_QUESTIONS,
  createRoom,
  joinRoom,
  recordAnswer,
  finishPlayer,
  removePlayer,
  getRoom,
  publicPlayers,
  buildQuizQuestions,
};
