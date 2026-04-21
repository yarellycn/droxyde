import { getSocket, socketSendUser, socketTypingStop } from "@/services/socket";
import { SocketMsgType, SocketTypes, User } from "@repo/types";
import { useEffect, useRef } from "react";

export function useEventSocket<T extends SocketMsgType>(
  roomId: string | null,
  onMessage: (msg: T) => void,
  userData?: User,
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

    const handleMessage = (msg: SocketTypes) => {
      // if ("room" in msg && msg.room === roomId) {
      onMessageRef.current(msg as T);
      // Notification desktop si on est dans Electron
      if (
        typeof window !== "undefined" &&
        "electron" in window &&
        document.hidden // La fenêtre est en arrière-plan
      ) {
        const w = window as Window & {
          electron: { notify: (t: string, b: string) => void };
        };

        if ("flag" in msg && msg.flag === "channel_message") {
          w.electron.notify("Droxyde", "Nouveau message dans le channel");
        }

        if ("flag" in msg && msg.flag === "user_private_message") {
          w.electron.notify("Droxyde", "Nouveau message privé");
        }
      }
    };

    const handleBeforeUnload = () => {
      if (userData) {
        socketTypingStop(roomId, userData.id);
        socketSendUser(roomId, "channel_load_typing_message", {
          userId: userData?.id,
        });
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    socket.on("serverToUser", handleMessage);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      handleBeforeUnload();
      socket.emit("leaveRoom", roomId);
      socket.off("serverToUser", handleMessage);
    };
    // onMessage intentionnellement absent des deps (géré via ref)
  }, [socket, roomId, userData]);
}
