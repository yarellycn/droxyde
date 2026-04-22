import { io, type Socket } from "socket.io-client";

let socketInstance: Socket | null = null;

export function getSocket(): Socket {
  if (!socketInstance) {
    const socketUrl = process.env.NEXT_PUBLIC_API_URL
      ? process.env.NEXT_PUBLIC_API_URL.replace("/api", "")
      : "http://localhost:3001";

    socketInstance = io(`${socketUrl}/chat`, {
      transports: ["websocket"],
      autoConnect: true,
    });

    socketInstance.on("connect", () => {
      console.log("🟢 Socket connecté", socketInstance?.id);
    });

    socketInstance.on("disconnect", () => {
      console.log("🔴 Socket déconnecté");
    });
  }

  return socketInstance;
}

export const socketJoin = async (id: string) => {
  getSocket().emit("joinRoom", id);
};

export const socketTyping = async (
  roomId: string,
  userId: string,
  name: string,
  flag: string,
) => {
  getSocket().emit("typing_start", { roomId, userId, name, flag });
};

export const socketStopTyping = async (
  roomId: string,
  userId: string,
  flag: string,
) => {
  getSocket().emit("typing_stop", { roomId, userId, flag });
};

export const socketSendUser = async (
  room: string,
  flag: string,
  data?: unknown,
) => {
  getSocket().emit("userToServer", { room, flag, data });
};
