import { getSocket } from "@/services/socket";
import { useEffect, useRef } from "react";
import { SocketChatMessage } from "@/types";

export function useChatSocket(
  roomId: string | null,
  onMessage: (msg: SocketChatMessage) => void | Promise<void>
) {
  const socket = getSocket();

  const onMessageRef = useRef(onMessage);
  useEffect(() => {
    onMessageRef.current = onMessage;
  }, [onMessage]);

  useEffect(() => {
    if (!roomId) return;

    socket.emit("joinRoom", roomId);

    const handleMessage = (msg: SocketChatMessage) => {
      if (msg.room === roomId) {
        onMessageRef.current(msg);
      }
    };

    socket.on("chatToClient", handleMessage);

    return () => {
      socket.emit("leaveRoom", roomId);
      socket.off("chatToClient", handleMessage);
    };
  }, [socket, roomId]);
}
