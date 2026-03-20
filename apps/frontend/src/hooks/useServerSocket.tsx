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
  Server,
  ServerContextType,
  SocketChannelType,
  SocketServerType,
} from "@repo/types";
import { User } from "better-auth";
import { api } from "@/lib/axios";

const ServerContext = createContext<ServerContextType | undefined>(undefined);

export const ServerProvider = ({ children }: PropsWithChildren) => {
  const [roomChannel, setRoomChannel] = useState("");
  const [roomServer, setRoomServer] = useState("");
  const [message, setMessage] = useState<Message[]>([]);
  const [channelList, setChannelList] = useState<Channel[]>([]);
  const [userList, setUserList] = useState<Server[]>([]);
  const [userData, setUserData] = useState<User>();

  useEffect(() => {
    const fetcherServer = async () => {
      // Récupération des infos de l'utilisateur
      const user = await api.get("/me", { withCredentials: true });
      setUserData(user.data);
    };
    fetcherServer();
  }, []);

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

          case "role_toggle":
            if (!userData) break;

            setUserList((prev) =>
              prev.map((server) => {
                let userStillHasRole = false;

                const newRoles = (server.roles ?? []).map((role) => {
                  // Si ce n’est pas le rôle à toggle, on retourne tel quel
                  if (role.id !== el.data) return role;

                  // Vérifie si userData est déjà dans ce rôle
                  const userExists = role.users.some(
                    (u) => u.id === userData.id,
                  );

                  // Ajouter si absent, supprimer si présent
                  const updatedUsers = userExists
                    ? role.users.filter((u) => u.id !== userData.id)
                    : [...role.users, userData];

                  // Si le l'utilisateur est présent dans ce rôle après update
                  if (updatedUsers.some((u) => u.id === userData.id)) {
                    userStillHasRole = true;
                  }

                  return {
                    ...role,
                    users: updatedUsers,
                  };
                });

                // Gestion du tableau des users sans rôle
                let updatedUsersWithoutRole = server.users ?? [];

                if (userStillHasRole) {
                  // Si userData a maintenant au moins un rôle → on le retire du tableau sans rôle
                  updatedUsersWithoutRole = updatedUsersWithoutRole.filter(
                    (u) => u.id !== userData.id,
                  );
                } else {
                  // Si userData n’a plus aucun rôle on l’ajoute dan le tableau sans rôle s’il n’y est pas déjà
                  if (
                    !updatedUsersWithoutRole.some((u) => u.id === userData.id)
                  ) {
                    updatedUsersWithoutRole = [
                      ...updatedUsersWithoutRole,
                      userData,
                    ];
                  }
                }

                return {
                  ...server,
                  roles: newRoles,
                  users: updatedUsersWithoutRole,
                };
              }),
            );
            break;
        }
      },
      [userData],
    ),
  );

  useEventSocket(
    roomChannel,
    useCallback(async (el: SocketChannelType) => {
      switch (el.flag) {
        case "channel_message": {
          setMessage((prev) => [...prev, el.data]);
          break;
        }
      }
    }, []),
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
