// Cliente Socket.IO singleton para toda la app.
import { io } from "socket.io-client";
import { SERVER_URL } from "./config";

export const socket = io(SERVER_URL, {
  transports: ["websocket"],
  autoConnect: true,
});

export default socket;
