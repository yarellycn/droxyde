"use client";

import { io, Socket } from "socket.io-client";
import { useEffect, useRef, useState } from "react";

interface Data {
  sender: string;
  room: string;
  message: string;
}

export default function Test() {
  const [room, setRoom] = useState("");
  const socketClient = useRef<Socket | null>(null);
  const [list, setList] = useState<string[]>([]);
  const [data, setData] = useState<Data[]>([]);
  const [message, setMessage] = useState("");

  const getSocket = () => {
    if (!socketClient.current) {
      socketClient.current = io("http://localhost:3001/chat", {
        transports: ["websocket"],
      });

      socketClient.current.on("connect", () => {
        console.log("🟢 Socket connecté", socketClient.current?.id);
      });
    }
    return socketClient.current;
  };

  useEffect(() => {
    const socketClient = getSocket();

    socketClient.on("chatToClient", (msg: Data) => {
      console.log("📩 Message reçu :", msg.message);
      setList((prev) => [...prev, msg.message]);
    });

    socketClient.on("joinedRoom", (room: string) => {
      console.log("✅ Room rejointe :", room);
    });

    socketClient.on("leftRoom", (room: string) => {
      console.log("❌ Room quittée :", room);
    });

    return () => {
      socketClient.off("joinedRoom");
      socketClient.off("leftRoom");
    };
  }, []);

  const handleJoinRoom = (roomName: string) => {
    const socketClient = getSocket();
    if (room != "") {
      console.log("Vous êtes déjà dans une room");
      return;
    }
    socketClient.emit("joinRoom", roomName);
    setRoom(roomName);
  };

  const handleLeftRoom = () => {
    const socketClient = getSocket();
    if (room == "") {
      console.log("Vous ne faites partie d'aucune room");
      return;
    }
    socketClient.emit("leaveRoom", room);
    setRoom("");
  };

  const handlesendMessage = (e: Event) => {
    e.preventDefault();
    if (room == "") {
      console.log("Vous ne faites partie d'aucune room");
      return;
    }
    const socketClient = getSocket();
    const data: Data = { sender: "me", room: room, message: message };
    socketClient?.emit("chatToServer", data);
    setData((prev) => [...prev, data]);
    setMessage("");
  };

  return (
    <div className="flex-col gap-2">
      <div className="flex gap-2">
        <button
          className="w-100 h-20 bg-red-700 cursor-pointer"
          onClick={() => handleJoinRoom("Room1")}
        >
          Join Room
        </button>
        <button
          className="w-100 h-20 bg-red-700 cursor-pointer"
          onClick={() => {
            handleLeftRoom();
          }}
        >
          Left Room
        </button>
      </div>

      <form onSubmit={(e: any) => handlesendMessage(e)}>
        <input
          type="text"
          placeholder="Envoyer un message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-200 h-20 mt-20 rounded-2xl bg-gray-500"
        />
        <input
          type="submit"
          value="send"
          className="w-200 h-20 mt-2 rounded-2xl bg-blue-500 cursor-pointer"
        />
      </form>

      <ul>
        {list.map((item, index) => (
          <li className="text-white" key={index}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
