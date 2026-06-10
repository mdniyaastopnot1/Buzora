import { Server as HttpServer } from "http";
import { Server } from "socket.io";

type GlobalWithSocket = typeof globalThis & {
  io?: Server;
};

export function getSocketServer(server?: HttpServer) {
  const globalSocket = globalThis as GlobalWithSocket;

  if (!globalSocket.io && server) {
    globalSocket.io = new Server(server, {
      path: "/api/socket/io",
      cors: {
        origin: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
      },
    });

    globalSocket.io.on("connection", (socket) => {
      socket.on("presence:update", (userId: string) => {
        socket.broadcast.emit("presence:online", userId);
      });

      socket.on("message:send", (message) => {
        socket.broadcast.emit("message:receive", message);
      });

      socket.on("notification:new", (notification) => {
        socket.broadcast.emit("notification:new", notification);
      });

      socket.on("community:post", (payload) => {
        socket.broadcast.emit("community:post", payload);
      });
    });
  }

  return globalSocket.io;
}
