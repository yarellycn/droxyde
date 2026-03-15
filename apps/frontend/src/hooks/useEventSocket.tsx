import { getSocket } from "@/services/socket";
import { useEffect, useRef } from "react";

export function useEventSocket(
  roomId: string | null,
  onMessage: (msg: any) => void
) {
  const socket = getSocket();

  // Ref stable pour éviter de re-déclencher le useEffect
  // si le parent redéfinit la fonction onMessage à chaque render
  const onMessageRef = useRef(onMessage);
  useEffect(() => {
    onMessageRef.current = onMessage;
  }, [onMessage]);

  useEffect(() => {
    // Pas de room -> on n'écoute rien
    if (!roomId) return;

    // Join immédiat, synchrone, avant d'enregistrer le listener
    socket.emit("joinRoom", roomId);

    const handleMessage = (msg: any) => {
      if (msg.room === roomId)
      {
        onMessageRef.current(msg);
      }
    };

    socket.on("serverToUser", handleMessage);

    return () => {
      socket.emit("leaveRoom", roomId);
      socket.off("serverToUser", handleMessage);
    };
    // onMessage intentionnellement absent des deps (géré via ref)
  }, [socket, roomId]);
}
