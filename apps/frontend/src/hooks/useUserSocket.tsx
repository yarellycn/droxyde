"use client"

import { api } from "@/lib/axios";
import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useEventSocket } from "./useEventSocket";

const UserContext = createContext<any>(null);

export const UserProvider = ({ children }: any) => {
    const [serverList, setServerList] = useState<any[]>([]);
    const [privateMessage, setPrivateMessage] = useState<any>([]);
    const [userData, setUserData] = useState<any>([]);
    const [countNotify, setCountNotify] = useState(0);
    const [friend, setFriend] = useState<any>([]);
    const router = useRouter();

    useEffect(() => {
        const fetcherServer = async () => {
            // Charger la liste des serveurs de l'utilisateur
            const res = await api.get("/servers", { withCredentials: true });
            setServerList(res.data);

            // Récupération des infos de l'utilisateur
            const user = await api.get("/me", { withCredentials: true });
            setUserData(user.data);
        }
        fetcherServer();
    }, []);

    useEventSocket(userData.id, useCallback( async (el: any) => {
      console.log(el)
      switch (el.flag) {
        case "user_kick": {
          await api.post(`/servers/${el.data.id}/leave`, {}, { withCredentials: true });
          setServerList((prev: any) => prev.filter((prv: any) => prv.id !== el.data.id));
          if(el.data.url == `/server/${el.data.id}`) {
            router.push("/dashboard?state=kick");
          }
          break;
        }

        case "user_private_message": {
          setPrivateMessage((prev: any) => [...prev, el.data]);
          break;
        }

        case "user_send_notify": {
          setCountNotify(countNotify+1);
          const friendList = await api.get("/users", { withCredentials: true });
          setFriend(friendList.data.friends);
          break;
        }

        case "user_accept_notify": {
          const friendList = await api.get("/users", { withCredentials: true });
          setFriend(friendList.data.friends);
          break;
        }
      }
    }, [serverList, privateMessage, countNotify, friend]));

  return (
    <UserContext.Provider value={{ privateMessage, setPrivateMessage, setCountNotify, countNotify, setFriend, friend, serverList, setServerList }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);