// URL del backend QuizUTVT para la versión web.
// En desarrollo local el navegador corre en la misma máquina que el servidor,
// así que localhost funciona. Cambia esto si el backend está en otra IP/host.
export const SERVER_URL =
  process.env.REACT_APP_SERVER_URL || "http://localhost:4000";

export const TIMER_SECONDS = 20;
