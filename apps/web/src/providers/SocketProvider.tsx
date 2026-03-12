"use client";

import { getSocket, socketJoin } from "@/services/socket";
import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { type Socket } from "socket.io-client";

const SocketContext = createContext<Socket | null>(null);

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const socket = getSocket();
    setSocket(socket);
    
    const fetcher = async () => {
      const res = await axios.get("http://localhost:3001/me", { withCredentials: true });
      // Chaque utilisateur rejoigne leur propre room pour recevoir un message ou une notif ou un kick, les
      // sender devront se connecter à la l'id du receiver
      socketJoin(res.data.id);
    }
    
    fetcher();
  }, []);

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
}

export const useSocket = () => useContext(SocketContext);