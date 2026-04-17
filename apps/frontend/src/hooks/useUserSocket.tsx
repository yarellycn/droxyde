"use client";

import { api } from "@/lib/axios";
import { useRouter } from "next/navigation";
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useEventSocket } from "./useEventSocket";
import {
  Friend,
  PrivateMessage,
  Server,
  SocketTypes,
  SocketUserType,
  TypingUser,
  User,
  UserContextType,
} from "@repo/types";
import {
  getSocket,
  socketJoin,
  socketSendUser,
  socketTypingGet,
} from "@/services/socket";
import { type Socket } from "socket.io-client";

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: PropsWithChildren) => {
  const [serverList, setServerList] = useState<Server[]>([]);
  const [privateMessage, setPrivateMessage] = useState<PrivateMessage[]>([]);
  const [userData, setUserData] = useState<User>();
  const [countNotify, setCountNotify] = useState(0);
  const [friend, setFriend] = useState<Friend[]>([]);
  const [socket] = useState<Socket | null>(getSocket());
  const [typingUsers, setTypingUsers] = useState<TypingUser[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetcherServer = async () => {
      // Charger la liste des serveurs de l'utilisateur
      const res = await api.get("/servers", { withCredentials: true });
      setServerList(res.data);

      // Récupération des infos de l'utilisateur
      const user = await api.get("/me", { withCredentials: true });
      setUserData(user.data);
      socketJoin(user.data.id);
    };
    fetcherServer();
  }, []);

  useEventSocket(
    userData?.id ?? null,
    useCallback(
      async (el: SocketTypes<SocketUserType>) => {
        switch (el.flag) {
          case "user_kick": {
            // Suppression de l'utilisateur au serveur
            await api.post(
              `/servers/${el.data.id}/leave`,
              {},
              { withCredentials: true },
            );

            // Mise à jour de la liste des serveurs de l'utilisateur kick
            setServerList((prev) =>
              prev.filter((prv) => prv.id !== el.data.id),
            );

            // Redirection vers le dashboard
            if (el.data.url == `/server/${el.data.id}`) {
              router.push(`/?state=${el.data.state}`);
            }

            // Actualisation de la liste des utilisateurs du serveur après la suppression de l'utilisateur kick
            socketSendUser(el.data.id, "role_priority_update");
            break;
          }

          case "user_private_message": {
            setPrivateMessage((prev) => [...prev, el.data]);
            break;
          }

          case "user_private_message_update": {
            console.log("RECEIVED UPDATE", el.data);
            // setPrivateMessage((prev) => prev.map((msg) => (msg.id === el.data.id ? el.data : msg)));
            setPrivateMessage((prev) => {
              const exists = prev.some((msg) => msg.id === el.data.id);

              console.log("EXISTS?", exists);

              if (exists) {
                return prev.map((msg) =>
                  msg.id === el.data.id ? el.data : msg,
                );
              } else {
                // message not found → add it
                return [...prev, el.data];
              }
            });
            break;
          }

          case "user_private_message_delete": {
            setPrivateMessage((prev) =>
              prev.filter((msg) => msg.id !== el.data.id),
            );
            break;
          }

          case "user_send_notify": {
            setCountNotify(countNotify + 1);
            const friendList = await api.get("/users", {
              withCredentials: true,
            });
            setFriend(friendList.data.friends);
            break;
          }

          case "user_accept_notify": {
            const friendList = await api.get("/users", {
              withCredentials: true,
            });
            setFriend(friendList.data.friends);
            break;
          }

          case "channel_load_typing_message": {
            if (!userData?.id) return null;
            socketTypingGet(userData?.id).then((res) => {
              console.log("Typing users:", res);
              if (res.ok) {
                setTypingUsers(res.payload);
              }
            });
            break;
          }
        }
      },
      [router, countNotify, userData?.id, setTypingUsers],
    ),
    userData,
  );

  return (
    <UserContext.Provider
      value={{
        socket,
        userData,
        setUserData,
        privateMessage,
        setPrivateMessage,
        countNotify,
        setCountNotify,
        friend,
        setFriend,
        serverList,
        setServerList,
        typingUsers,
        setTypingUsers,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within a UserProvider");
  return context;
};
