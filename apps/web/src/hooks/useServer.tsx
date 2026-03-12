"use client"

import { useServerKickSocket } from "@/features/hooks/useServerKickSocket";
import axios from "axios";
import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

const ServerListContext = createContext<any>(null);

export const ServerProvider = ({ children }: any) => {
    const [serverList, setServerList] = useState<any[]>([]);
    const [userData, setUserData] = useState<any>([]);
    const router = useRouter();

    useEffect(() => {
        const fetcherServer = async () => {
            // Charger la liste des serveurs de l'utilisateur
            const res = await axios.get("http://localhost:3001/servers", { withCredentials: true });
            setServerList(res.data);

            // Récupération des infos de l'utilisateur
            const user = await axios.get("http://localhost:3001/me", { withCredentials: true });
            setUserData(user.data);
        }
        fetcherServer();
    }, []);

    useServerKickSocket(userData.id, useCallback( async (msg: any) => {
        await axios.post(`http://localhost:3001/servers/${msg.data.id}/leave`, {}, { withCredentials: true });
        setServerList((prev: any) => prev.filter((prv: any) => prv.id !== msg.data.id));
        if(msg.data.url == `/server/${msg.data.id}`) {
            router.push("/dashboard?state=kick");
        }
    }, [serverList]));

  return (
    <ServerListContext.Provider value={{ serverList, setServerList }}>
      {children}
    </ServerListContext.Provider>
  );
};

export const useServerList = () => useContext(ServerListContext);