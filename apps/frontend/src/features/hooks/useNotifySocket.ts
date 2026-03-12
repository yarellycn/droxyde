import { getSocket } from "@/services/socket";
import { useEffect, useRef } from "react";
import { SocketNotifyMessage } from "@/types";

export function useNotifySocket(
  userId: string | null,
  onNotify: (msg: SocketNotifyMessage) => void | Promise<void>
) {
  const socket = getSocket();

  const onNotifyRef = useRef(onNotify);
  useEffect(() => {
    onNotifyRef.current = onNotify;
  }, [onNotify]);

  useEffect(() => {
    if (!userId) return;

    socket.emit("joinRoom", userId);

    const handleNotify = (msg: SocketNotifyMessage) => {
      if (msg.room === userId) {
        onNotifyRef.current(msg);
      }
    };

    socket.on("chatToNotifyClient", handleNotify);

    return () => {
      socket.emit("leaveRoom", userId);
      socket.off("chatToNotifyClient", handleNotify);
    };
  }, [socket, userId]);
}
