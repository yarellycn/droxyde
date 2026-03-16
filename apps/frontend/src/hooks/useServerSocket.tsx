"use client"

import { createContext, PropsWithChildren, useCallback, useContext, useState } from "react";
import { useEventSocket } from "./useEventSocket";
import { Channel, Message, ServerContextType, User } from "@shared-types/index";

const ServerContext = createContext<ServerContextType | undefined>(undefined);

export const ServerProvider = ({ children }: PropsWithChildren) => {
  const [roomChannel, setRoomChannel] = useState("");
  const [roomServer, setRoomServer] = useState("");
  const [message, setMessage] = useState<Message[]>([]);
  const [channelList, setChannelList] = useState<Channel[]>([]);
  const [userServer, setUserServer] = useState<Record<string, User[]>>({});

  useEventSocket(roomServer, useCallback( async (el: any) => {
    switch (el.flag) {
      case "room_server_channel_create": {
        setChannelList((prev) => [...prev, {id: el.data.id, name: el.data.name, type: el.data.type }]);
        break;
      }

      case "room_server_channel_delete": {
        setChannelList(prev => prev.filter(channel => channel.id !== el.data.id));
        break;
      }

      case "room_server_update_list": {
        // Les données de "msg.data.role" ressembles à ça :
        // Admin: [
        //   user: "user1",
        //   user: "user5"
        // ]
        // Membre: [
        //   user: "user8",
        //   user: "user2"
        // ]
        setUserServer(
          Object.fromEntries(
            // Object.entries permet déconstuire l'objet "msg.data.role" en tableau soit :
            // [Admin, [user1, user2, ...]], [Mod, [user9, user6, ...]]
            // cela permet de mapper les éléments en séparant les roles des users
            (Object.entries(el.data.role) ?? []).map(([roles, users]: any) => {

              // On va ensuite filtrer uniquement les roles dans notre tableau pour garder
              // uniquement les utilisateur ayant un id différent de "msg.data.userId"
              // à cette étape les roles restent intactes
              return [
                roles,
                users.filter((u: any) => u.userId === el.data.userId)
              ]
            // Une fois que l'utilisateur ciblé est supprimé, on a plus cas vérifier si des roles
            // ne possèdent plus d'utilisateur dans ce cas la on supprime également les roles concernés
            }).filter(([_, users]: any) => users.length > 0)

            // Une fois tout le traitement terminé, Object.fromEntries va permettre de reconstruire le tableau à
            // sont état d'origine avec les données mis à jours on retrouve alors cette structure :
            // Les données de "msg.data.role" ressembles à ça :
            // Admin: [
            //   user: "user1",
            //   user: "user5"
            // ]
            // Membre: [
            //   user: "user8",
            //   user: "user2"
            // ]
          )
        )
      }
      break;
    }
  }, []));

  useEventSocket(roomChannel, useCallback( async (el: any) => {
    switch (el.flag) {
      case "room_message": {
        setMessage((prev) => [...prev, {message: el.data.message, createdAt: el.data.createdAt, id: el.data.id}]);
        break;
      }
    }
  }, []));

  return (
    <ServerContext.Provider value={{ message, setMessage, channelList, setChannelList, roomServer, setRoomServer, roomChannel, setRoomChannel, userServer, setUserServer }}>
      {children}
    </ServerContext.Provider>
  );
};

export const useServer = (): ServerContext => {
  const context = useContext(ServerContext);
  if (!context) throw new Error("useServer must be used within a UserProvider");
  return context;
};