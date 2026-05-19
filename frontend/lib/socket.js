"use client";

import { io } from "socket.io-client";

let socketInstance;

export function getSocket() {
  if (!socketInstance) {
    // Reuse one socket connection so we do not create duplicate listeners.
    socketInstance = io(process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000", {
      autoConnect: true,
      transports: ["websocket"],
      reconnection: true,
      reconnectionAttempts: 5,
    });
  }

  return socketInstance;
}
