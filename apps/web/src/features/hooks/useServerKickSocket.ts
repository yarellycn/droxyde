import { getSocket } from "@/services/socket";
import { useEffect, useRef } from "react";

type KickMessage = {
  room: string;
  data: any;
};

export function useServerKickSocket(
  kickUser: string | null,
  onMessage: (msg: KickMessage) => void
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
    if (!kickUser) return;

    // Join immédiat, synchrone, avant d'enregistrer le listener
    socket.emit("joinRoom", kickUser);

    const handleMessage = (msg: KickMessage) => {
      if (msg.room === kickUser) {
        onMessageRef.current(msg);
      }
    };

    socket.on("kickToClient", handleMessage);

    return () => {
      socket.emit("leaveRoom", kickUser);
      socket.off("kickToClient", handleMessage);
    };
    // onMessage intentionnellement absent des deps (géré via ref)
  }, [socket, kickUser]);
}
