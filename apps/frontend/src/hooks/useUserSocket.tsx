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
  User,
  UserContextType,
} from "@repo/types";
import { getSocket, socketJoin } from "@/services/socket";
import { type Socket } from "socket.io-client";

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: PropsWithChildren) => {
  const [serverList, setServerList] = useState<Server[]>([]);
  const [privateMessage, setPrivateMessage] = useState<PrivateMessage[]>([]);
  const [userData, setUserData] = useState<User>();
  const [countNotify, setCountNotify] = useState(0);
  const [friend, setFriend] = useState<Friend[]>([]);
  const [socket] = useState<Socket | null>(getSocket());
  const router = useRouter();

  useEffect(() => {
    const fetcherServer = async () => {
      // Charger la liste des serveurs de l'utilisateur
      const res = await api.get("/servers", { withCredentials: true });
      setServerList(res.data);

      // Récupération des infos de l'utilisateur
      const user = await api.get("/me", { withCredentials: true });
      setUserData(user.data);
      socketJoin(res.data.id);
    };
    fetcherServer();
  }, []);

  useEventSocket(
    userData?.id ?? null,
    useCallback(
      async (el: SocketTypes<SocketUserType>) => {
        switch (el.flag) {
          case "user_kick": {
            await api.post(
              `/servers/${el.data?.id}/leave`,
              {},
              { withCredentials: true },
            );
            setServerList((prev) =>
              prev.filter((prv) => prv.id !== el.data?.id),
            );
            if (el.data?.url == `/server/${el.data?.id}`) {
              router.push("/dashboard?state=kick");
            }
            break;
          }

          case "user_private_message": {
            setPrivateMessage((prev) => [...prev, el.data]);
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
        }
      },
      [router, countNotify],
    ),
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
