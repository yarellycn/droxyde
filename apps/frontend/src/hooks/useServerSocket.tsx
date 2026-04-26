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
  UserRole,
  TypingUser,
  User,
  Role,
} from "@repo/types";
import { api } from "../api/axios";
import { socketJoin, socketTypingGet, getSocket } from "@/lib/socket";
import { channelService } from "@/services/callback/channel.service";
import { serverService } from "@/services/callback/server.service";
import { messageService } from "@/services/callback/message.service";

const ServerContext = createContext<ServerContextType | undefined>(undefined);

export const ServerProvider = ({ children }: PropsWithChildren) => {
  const [roomChannel, setRoomChannel] = useState("");
  const [roomServer, setRoomServer] = useState("");
  const [channelList, setChannelList] = useState<Channel[]>([]);
  const [userList, setUserList] = useState<UserRole | null>(null);
  const [roleList, setRoleList] = useState<Role[]>([]);
  const [userData, setUserData] = useState<User>();
  const [rolePriority, setRolePriority] = useState<RolePriority[]>([]);
  const [typingUsers, setTypingUsers] = useState<TypingUser[]>([]);
  const [serverInfo, setServerInfo] = useState<Server | null>(null);
  const [historyChannelMessage, setHistoryChannelMessage] = useState<Message[]>(
    [],
  );
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);

  useEffect(() => {
    const fetcherServer = async () => {
      // Récupération des infos de l'utilisateur
      const user = await api.get("/me", { withCredentials: true });
      setUserData(user.data);

      socketJoin("global-server");

      const socket = getSocket();
      socket.on("online_users", (users: string[]) => {
        setOnlineUsers(users);
      });

      return () => {
        socket.off("online_users");
      };
    };
    fetcherServer();
  }, [setUserData]);

  useEventSocket(
    roomServer,
    useCallback(
      async (el: SocketServerType) => {
        switch (el.flag) {
          case "server_channel_create": {
            setChannelList(await channelService.getChannelToServer(el.data.id));
            break;
          }

          case "server_update_user": {
            setUserList(await serverService.getUsersFromServer(roomServer));
            break;
          }

          case "server_channel_delete": {
            setChannelList(await channelService.getChannelToServer(roomServer));
            break;
          }

          case "server_join": {
            setUserList(await serverService.getUsersFromServer(roomServer));
          }

          case "server_create_role": {
            setRoleList(await serverService.getRoleFromServer(roomServer));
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
            setHistoryChannelMessage(
              await messageService.getChannelMessages(el.room ?? ""),
            );
            break;
          }

          case "channel_message_update": {
            setHistoryChannelMessage(
              await messageService.getChannelMessages(el.data.id),
            );
            break;
          }

          case "channel_message_delete": {
            setHistoryChannelMessage(
              await messageService.getChannelMessages(el.data.id),
            );
            break;
          }

          case "channel_load_typing_message": {
            socketTypingGet(roomChannel).then((res) => {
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
        historyChannelMessage,
        setHistoryChannelMessage,
        channelList,
        setChannelList,
        roomServer,
        setRoomServer,
        roomChannel,
        setRoomChannel,
        serverInfo,
        setServerInfo,
        userList,
        setUserList,
        roleList,
        setRoleList,
        rolePriority,
        setRolePriority,
        userData,
        setUserData,
        typingUsers,
        setTypingUsers,
        onlineUsers,
        setOnlineUsers,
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
