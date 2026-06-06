// Prueba de integración: simula dos jugadores en un duelo 1v1.
// Uso: node src/testClient.js  (requiere el servidor corriendo en :4000)
const { io } = require("socket.io-client");

const URL = process.env.URL || "http://localhost:4000";

function makePlayer(name) {
  return new Promise((resolve) => {
    const socket = io(URL, { transports: ["websocket"] });
    const p = { name, socket, score: 0, questions: null, code: null };
    socket.on("connect", () => resolve(p));
  });
}

// Responde con probabilidad `accuracy` de acertar
function play(p, accuracy) {
  return new Promise((resolve) => {
    let i = 0;
    const answerNext = () => {
      if (i >= p.questions.length) {
        p.socket.emit("finish", { code: p.code });
        return resolve();
      }
      const q = p.questions[i];
      const correct = Math.random() < accuracy;
      const selectedOption = correct
        ? q.answer
        : q.options.find((o) => o !== q.answer);
      p.socket.emit("answer", { code: p.code, questionIndex: i, selectedOption });
      i++;
      setTimeout(answerNext, 60);
    };
    answerNext();
  });
}

(async () => {
  const p1 = await makePlayer("Ana");
  const p2 = await makePlayer("Beto");

  let updates = 0;
  p1.socket.on("roomState", (s) => {
    updates++;
    const line = s.players
      .map((pl) => `${pl.name}:${pl.score}(${pl.progress}/${p1.questions?.length ?? "?"})`)
      .join("  |  ");
    console.log(`[roomState ${s.status}] ${line}`);
  });

  const over = new Promise((resolve) => {
    p1.socket.on("gameOver", (r) => {
      console.log("\n🏁 gameOver:", r.players.map((x) => `${x.name}=${x.score}`).join(", "), "=> Gana:", r.winner);
      resolve();
    });
  });

  // P1 crea
  await new Promise((res) => {
    p1.socket.emit("createRoom", { name: p1.name }, (ack) => {
      p1.code = ack.code;
      p1.questions = ack.questions;
      console.log("Sala creada:", ack.code, "| preguntas:", ack.questions.length);
      res();
    });
  });

  // P2 se une
  await new Promise((res) => {
    p2.socket.emit("joinRoom", { code: p1.code, name: p2.name }, (ack) => {
      p2.code = ack.code;
      p2.questions = ack.questions;
      console.log("Beto se unió. Mismo orden de preguntas:",
        JSON.stringify(p1.questions.map(q=>q.id)) === JSON.stringify(p2.questions.map(q=>q.id)));
      res();
    });
  });

  await Promise.all([play(p1, 0.9), play(p2, 0.5)]);
  await over;

  console.log(`\nTotal de actualizaciones de estado recibidas: ${updates}`);
  p1.socket.close();
  p2.socket.close();
  process.exit(0);
})();
