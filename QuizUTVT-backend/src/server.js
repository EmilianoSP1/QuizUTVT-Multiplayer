// QuizUTVT - Servidor API REST + Socket.IO
// Maneja: catálogo de preguntas, duelos 1v1 en tiempo real y puntuaciones.
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const questions = require("./questions");
const game = require("./gameManager");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

const PORT = process.env.PORT || 4000;

/* ----------------------------- REST API ----------------------------- */

app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// Catálogo completo (modo individual web/móvil lo puede usar)
app.get("/questions", (req, res) => {
  res.json({ total: questions.length, questions });
});

// Set barajado para una partida individual (sin estado en servidor)
app.get("/questions/quiz", (req, res) => {
  res.json({ questions: game.buildQuizQuestions() });
});

/* --------------------------- Socket.IO: Duelo ----------------------- */

function emitRoomState(room) {
  io.to(room.code).emit("roomState", {
    code: room.code,
    status: room.status,
    players: game.publicPlayers(room),
  });
}

io.on("connection", (socket) => {
  // Crear sala
  socket.on("createRoom", ({ name }, cb) => {
    const room = game.createRoom(socket.id, name);
    socket.join(room.code);
    if (typeof cb === "function")
      cb({ code: room.code, questions: room.questions, you: socket.id });
    emitRoomState(room);
  });

  // Unirse a sala
  socket.on("joinRoom", ({ code, name }, cb) => {
    const { room, error } = game.joinRoom(code, socket.id, name);
    if (error) {
      if (typeof cb === "function") cb({ error });
      return;
    }
    socket.join(room.code);
    if (typeof cb === "function")
      cb({ code: room.code, questions: room.questions, you: socket.id });
    emitRoomState(room);

    // Si ya hay 2 jugadores, arranca el duelo para ambos
    if (room.status === "playing") {
      io.to(room.code).emit("gameStart", {
        code: room.code,
        questions: room.questions,
        players: game.publicPlayers(room),
      });
    }
  });

  // Respuesta de un jugador
  socket.on("answer", ({ code, questionIndex, selectedOption }) => {
    const { room, isCorrect, error } = game.recordAnswer(
      code,
      socket.id,
      questionIndex,
      selectedOption
    );
    if (error) return;
    socket.emit("answerResult", { questionIndex, isCorrect });
    emitRoomState(room); // sincroniza puntajes/progreso a ambos en vivo
  });

  // Un jugador terminó todas sus preguntas
  socket.on("finish", ({ code }) => {
    const { room, gameOver, result, error } = game.finishPlayer(code, socket.id);
    if (error) return;
    emitRoomState(room);
    if (gameOver) {
      io.to(room.code).emit("gameOver", result);
    }
  });

  socket.on("leaveRoom", ({ code }) => {
    socket.leave(code);
    const affected = game.removePlayer(socket.id);
    affected.forEach((room) => {
      emitRoomState(room);
      io.to(room.code).emit("opponentLeft", { id: socket.id });
    });
  });

  socket.on("disconnect", () => {
    const affected = game.removePlayer(socket.id);
    affected.forEach((room) => {
      emitRoomState(room);
      io.to(room.code).emit("opponentLeft", { id: socket.id });
    });
  });
});

server.listen(PORT, () => {
  console.log(`✅ QuizUTVT backend escuchando en http://localhost:${PORT}`);
  console.log(`   REST:  GET /health  |  GET /questions  |  GET /questions/quiz`);
  console.log(`   Socket.IO: duelo 1v1 en tiempo real`);
});

module.exports = { app, server, io };
