"use client";

import { useEventSocket } from "./useEventSocket";
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  Channel,
  Message,
  RolePriority,
  Server,
  ServerContextType,
  SocketChannelType,
  SocketServerType,
  TypingUser,
  User,
} from "@repo/types";
import { api } from "@/lib/axios";
import { socketTypingGet } from "@/services/socket";

const ServerContext = createContext<ServerContextType | undefined>(undefined);

export const ServerProvider = ({ children }: PropsWithChildren) => {
  const [roomChannel, setRoomChannel] = useState("");
  const [roomServer, setRoomServer] = useState("");
  const [message, setMessage] = useState<Message[]>([]);
  const [channelList, setChannelList] = useState<Channel[]>([]);
  const [userList, setUserList] = useState<Server[]>([]);
  const [userData, setUserData] = useState<User>();
  const [rolePriority, setRolePriority] = useState<RolePriority[]>([]);
  const [typingUsers, setTypingUsers] = useState<TypingUser[]>([]);

  useEffect(() => {
    const fetcherServer = async () => {
      // Récupération des infos de l'utilisateur
      const user = await api.get("/me", { withCredentials: true });
      setUserData(user.data);
    };
    fetcherServer();
  }, [setUserData]);

  useEventSocket(
    roomServer,
    useCallback(
      async (el: SocketServerType) => {
        switch (el.flag) {
          case "server_channel_create": {
            setChannelList((prev) => [...prev, el.data]);
            break;
          }

          case "server_channel_delete": {
            setChannelList((prev) =>
              prev.filter((channel) => channel.id !== el.data.id),
            );
            break;
          }

          case "role_priority_update": {
            const users = await api.get(`/servers/roles/${roomServer}`, {
              withCredentials: true,
            });
            setUserList(users.data);
            break;
          }
        }
      },
      [roomServer],
    ),
  );

  useEventSocket(
    roomChannel,
    useCallback(
      async (el: SocketChannelType) => {
        switch (el.flag) {
          case "channel_message": {
            setMessage((prev) => [...prev, el.data]);
            break;
          }

          case "channel_message_update": {
            setMessage((prev) =>
              prev.map((msg) => (msg.id === el.data.id ? el.data : msg)),
            );
            break;
          }

          case "channel_message_delete": {
            setMessage((prev) => prev.filter((msg) => msg.id !== el.data.id));
            break;
          }

          case "channel_load_typing_message": {
            console.log("test channel load");
            socketTypingGet(roomChannel).then((res) => {
              console.log("Typing users:", res);
              if (res.ok) {
                setTypingUsers(res.payload);
              }
            });
            break;
          }
        }
      },
      [roomChannel],
    ),
    userData,
  );

  return (
    <ServerContext.Provider
      value={{
        message,
        setMessage,
        channelList,
        setChannelList,
        roomServer,
        setRoomServer,
        roomChannel,
        setRoomChannel,
        userList,
        setUserList,
        rolePriority,
        setRolePriority,
        userData,
        setUserData,
        typingUsers,
        setTypingUsers,
      }}
    >
      {children}
    </ServerContext.Provider>
  );
};

export const useServer = (): ServerContextType => {
  const context = useContext(ServerContext);
  if (!context) throw new Error("useServer must be used within a UserProvider");
  return context;
};
