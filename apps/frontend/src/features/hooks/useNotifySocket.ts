import { getSocket } from "@/services/socket";
import { useEffect, useRef } from "react";

type ChatNotify = {
  id?: string;
  room: string;
  sender: string;
  content: string;
};

export function useNotifySocket(
  userId: string | null,
  onNotify: (msg: ChatNotify) => void
) {
  const socket = getSocket();

  // Ref stable pour éviter de re-déclencher le useEffect
  // si le parent redéfinit la fonction onNotify à chaque render
  const onNotifyRef = useRef(onNotify);
  useEffect(() => {
    onNotifyRef.current = onNotify;
  }, [onNotify]);

  useEffect(() => {
    // Pas de room -> on n'écoute rien
    if (!userId) return;

    // Join immédiat, synchrone, avant d'enregistrer le listener
    socket.emit("joinRoom", userId);

    const handleNotify = (msg: ChatNotify) => {
      if (msg.room === userId) {
        onNotifyRef.current(msg);
      }
    };

    socket.on("chatToNotifyClient", handleNotify);

    return () => {
      socket.emit("leaveRoom", userId);
      socket.off("chatToNotifyClient", handleNotify);
    };
    // onNotify intentionnellement absent des deps (géré via ref)
  }, [socket, userId]);
}
