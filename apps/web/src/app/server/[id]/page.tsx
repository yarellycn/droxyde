"use client";

import { Resizable } from "re-resizable";
import { Bell, CalendarClock, Hash, Megaphone, Pin, Plus, UserRoundPlus, Users } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import ContextMenu from "@/components/layout/ContextMenu";
import ConfigChannel from "@/components/layout/ConfigChannel";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import MessageList from "@/components/layout/MessageList";
import ServerMenu from "@/components/layout/ServerMenu";
import ServerProfile from "@/features/profile/ServerProfile";
import ActionServer from "@/components/layout/ActionServer";
import UserPanel from "@/components/layout/UserPanel";
import { socketJoin, socketKickUser, socketSendMessage } from "@/services/socket";
import { useChatSocket } from "@/features/hooks/useChatSocket";
import User from "@/components/layout/User";
import { useToast } from "@/components/ui/ToastContext";
import { TOAST_MESSAGES } from "@/constant/Toast";

import { usePathname } from "next/navigation";
import { useServerList } from "@/hooks/useServer";

interface ChatMessage {
  message: string;
  createdAt: string;
  id: string;
}

export default function Server() {
  const [actionServer, setActionServer] = useState("");
  const [showChannelConfig, setShowChannelConfig] = useState(false);
  const [currentServer, setCurrentServer] = useState<any>(null);
  const [channelList, setChannelList] = useState<any[]>([]);
  const [invite, setInvite] = useState("");
  const [message, setMessage] = useState<ChatMessage[]>([]);
  const [data, setData] = useState({ message: '' })
  const [dataUser, setDataUser] = useState<any>([]);
  const [showServerProfile, setShowServerProfile] = useState(false);
  const [roomChannel, setRoomChannel] = useState<string>("");
  const [roomServer, setRoomServer] = useState<string>("");
  const [userServer, setUserServer] = useState<any>([]);
  const [userRole, setUserRole] = useState<any>([]);
  const { serverList, setServerList } = useServerList();
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { addToast } = useToast();


  // Mets à jour le join/leave des room au changement de roomChannel
  // Utilisation de flag personnalisé pour savoir quel code à executer
  useChatSocket(roomChannel, useCallback((msg: any) => {
    if(msg.data.flag == "message") {
      setMessage((prev) => [...prev, {message: msg.data.message, createdAt: msg.data.createdAt, id: msg.data.id}]);
    }
  }, []));

  // Mets à jour le join/leave des room au changement de roomServer
  // Utilisation de flag personnalisé pour savoir quel code à executer
  useChatSocket(roomServer, useCallback((msg: any) => {
    if(msg.data.flag == "channel_create") {
      setChannelList((prev) => [...prev, {id: msg.data.id, name: msg.data.name, type: msg.data.type }]);
    } else if(msg.data.flag == "channel_delete") {
      setChannelList(prev => prev.filter(channel => channel.id !== msg.data.id));
    } if (msg.data.flag == "update_server_userList") {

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
          Object.entries(msg.data.role).map(([roles, users]: any) => {

            // On va ensuite filtrer uniquement les roles dans notre tableau pour garder
            // uniquement les utilisateur ayant un id différent de "msg.data.userId"
            // à cette étape les roles restent intactes
            return [
              roles,
              users.filter((u: any) => u.userId === msg.data.userId)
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
  }, []));

  const handleChannelConfig = () => { setShowChannelConfig(!showChannelConfig); };
  const handleShowInvite = (state: string) => setInvite(state);
  const handleOpenServer = (id: string) => router.push(`/server/${id}`);
  const handleDashboard = () => router.push(`/dashboard`);

  // Création d'un channel
  const handleCreateChannel = (newChannelRoom: any) => {
    
    const channelContent = {id: newChannelRoom.id, name: newChannelRoom.name, type: newChannelRoom.type, flag: "channel_create" }
    socketSendMessage(channelContent, roomServer);
  }

  // Suppression d'un channel
  const handleDeleteChannel = async (idChannel: string) => {
     try {
    await axios.delete(`http://localhost:3001/channels/${idChannel}`, {
      withCredentials: true,
    });
    socketSendMessage({id: idChannel, flag: "channel_delete"}, roomServer)
    }catch (error) {
      addToast(TOAST_MESSAGES.CHANNEL_DELETE_ERROR, "error");
    }
  };

  // Rejoindre un channel
  const handleJoinChannel = async (channelId: string) => {
    if (roomChannel == channelId) {console.log("Vous êtes déjà dans le channel"); return;}
    try {
    setRoomChannel(channelId);
    const responseMessage = await axios.get<ChatMessage[]>(`http://localhost:3001/channels/${channelId}/messages`, { withCredentials: true });
    setMessage(responseMessage.data);
    }catch (error) {
      addToast(TOAST_MESSAGES.CHANNEL_JOIN_ERROR, "error");
    }
  };

  // Envoyer un message dans un channel
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomChannel) return;
    try {
    const responseMessage = await axios.post(`http://localhost:3001/channels/${roomChannel}/messages`, data, {
      withCredentials: true,
    });

    const messageContent = {message: responseMessage.data.message, createdAt: responseMessage.data.createdAt, flag: "message"};
    socketSendMessage(messageContent, roomChannel);
    setData({message: ""})
  }catch (error) {
    addToast(TOAST_MESSAGES.MESSAGE_SEND_ERROR, "error");
  }
};

  // Permet de copier le lien d'invitation du serveur
  const handleCopieInviteLink = async () => {
    const link = await axios.get(`http://localhost:3001/invite/${id}`, { withCredentials: true });
    try {
    await navigator.clipboard.writeText(link.data);
    addToast(TOAST_MESSAGES.INVITE_COPY_SUCCESS, "success");
  } catch (error) {
    addToast(TOAST_MESSAGES.INVITE_COPY_ERROR, "error");
  }
};

  // Permet d'expulser un utilisateur du serveur
  const handleKickUser = (kickUserId: string) => {
    socketKickUser(kickUserId, {id: id, url: pathname});
    socketSendMessage({flag: "update_server_userList", userId: dataUser.id, role: userServer}, String(id));
  }

  useEffect(() => {

    // Rejoint la room du serveur
    // pour l'ajout et la suppresion de channel en socket
    setRoomServer(String(id));
    socketJoin(String(id))
    
    const fetcher = async () => {
      try {

        // Récupération des utilisateurs d'un serveur sous la forme :
        // Admin: [
        //   user: "user1",
        //   user: "user5"
        // ]
        // Membre: [
        //   user: "user8",
        //   user: "user2"
        // ]
        const userToServer = await axios.get(`http://localhost:3001/roles/${id}`, { withCredentials: true });
        setUserServer(userToServer.data);

        // Récupération de la liste des channels
        const resChannel = await axios.get(`http://localhost:3001/servers/${id}/channels`, { withCredentials: true });
        setChannelList(resChannel.data);

        // Permet de stocker le serveur actuel de l'utilisateur
        const foundServer = await axios.get(`http://localhost:3001/server/${id}`, { withCredentials: true });
        setCurrentServer(foundServer.data);

        // Permet de stocker le nom de l'utilisateur
        const nameUser = await axios.get('http://localhost:3001/me', { withCredentials: true });
        setDataUser(nameUser.data);

        // Permet de récupérer les rôles de l'utilisateur
        const roles = await axios.get(`http://localhost:3001/roles/user/${id}`, { withCredentials: true });
        const allRole = [];
        for(let role of roles.data) {
          allRole.push(role.role);
        }
        setUserRole(allRole)

      } catch (error) {
        addToast(TOAST_MESSAGES.SERVER_LOAD_ERROR, "error");
      }
    };
    fetcher();
  }, [id]);

  return (
    <div className="flex flex-col w-full h-screen bg-[#341f43]">
      <div className="h-10 flex justify-center items-center text-white text-2xl">
        <ServerMenu
          serverName={currentServer?.name}
          onOpenProfile={() => setShowServerProfile(true)}
          inviteLink={handleCopieInviteLink}
        />
      </div>
      <div className="flex w-full flex-1">
        <div className="relative flex h-full">
          <ul className="w-17 h-full bg-[#341f43] text-white flex flex-col items-center overflow-y-auto">
          <li className="border-b-2 border-[rgba(121,121,121,0.2)]">
            <button onClick={handleDashboard}>
              <img
                src="/logo.png"
                className="aspect-square w-12 h-12 rounded-2xl cursor-pointer mb-1"
              />
            </button>
          </li>
          {serverList.map((item: any, index: number) => (
            <li key={item.id} className={index === 0 ? "mt-3" : ""}>
              <button onClick={() => handleOpenServer(item.id)}>
                <img
                  src="/logo.png"
                  className="aspect-square w-12 h-12 rounded-2xl cursor-pointer"
                />
              </button>
            </li>
          ))}
          <li>
            <div
              onClick={() => setActionServer("create")}
              className="bg-linear-to-br from-[#5865F2] to-[#7289DA] aspect-square w-12 h-12 rounded-2xl flex justify-center items-center cursor-pointer mb-2.5"
            >
              <Plus size="26" />
            </div>
          </li>
        </ul>

        <ContextMenu
          className="flex"
          options={[
            {
              label: "Masquer les salons muets",
              onClick: () => alert("Option 1 cliquée"),
            },
            { label: "Créer un salon", onClick: () => handleChannelConfig() },
            {
              label: "Créer une catégorie",
              onClick: () => alert("Option 3 cliquée"),
            },
            {
              label: "Inviter sur le serveur",
              onClick: () => alert("Option 3 cliquée"),
            },
          ]}
        >
          <Resizable
            defaultSize={{ width: 384 }}
            enable={{ right: true }}
            minWidth={290}
            maxWidth={384}
            className="h-full"
            style={{ zIndex: "10" }}
          >
            <div className="flex flex-col h-full bg-[#341f43] border-l border-t border-[rgba(121,121,121,0.2)] rounded-tl-xl p-2.5">
              <div className="border-b border-[rgba(121,121,121,0.2)] h-14 flex items-center justify-between text-white pb-2.5">
                <button className="hover:bg-[#3e2550] pl-2.5 pr-2.5 w-max h-full text-xl text-white rounded-xl cursor-pointer">
                  Pré-MSC
                </button>
                <UserRoundPlus
                  size="30"
                  className="hover:bg-[#3e2550] p-1.5 cursor-pointer rounded-lg"
                />
              </div>

              <div className="border-[rgba(121,121,121,0.2)] h-15 pb-2.5">
                <button className="bg-[#3e2550] w-full h-full mt-3 mb-3 text-[22px] text-[rgb(224,224,224)] rounded-[10px] cursor-pointer flex items-center gap-4 pl-4">
                  <CalendarClock size="20" /> Evénement
                </button>
              </div>

              <div className="pt-2.5 flex-1 overflow-y-auto">
                <ul className="flex flex-col gap-2 text-[rgba(224,224,224,0.73)] text-[20px]">
                  {channelList.map((channel: any, index) => (
                    <ContextMenu
                        key={index}
                        className="flex w-full"
                        options={[
                          {
                            label: "Supprimer le salon",
                            onClick: () => handleDeleteChannel(channel.id),
                          },
                          {
                            label: "Modifier le salon",
                            onClick: () => alert("Option 3 cliquée"),
                          }
                        ]}
                      >
                      <li
                        key={channel.id}
                        onClick={() => handleJoinChannel(channel.id)}
                        className="flex justify-between hover:bg-[#3e2550] pl-2 pr-2 rounded-lg cursor-pointer w-full"
                        onMouseEnter={() => handleShowInvite(channel.id)}
                        onMouseLeave={() => handleShowInvite("")}
                      >

                        <button className="flex items-center gap-2 cursor-pointer">
                          {channel.type ? (
                            <Hash size="20" />
                          ) : (
                            <Megaphone size="20" />
                          )}{" "}
                          {channel.name}
                        </button>

                        {invite === channel.id && (
                          <UserRoundPlus
                            size="28"
                            className="hover:bg-[#3e2550] p-1.5 cursor-pointer rounded-lg"
                          />
                        )}
                      </li>
                    </ContextMenu>
                  ))}
                </ul>
              </div>
            </div>
          </Resizable>
          </ContextMenu>

          <div className="absolute bottom-0 left-0 w-full pl-2 pr-2 mb-2 z-999">
            <UserPanel />
          </div>
        </div>

        <div className="flex flex-1 flex-col h-[94vh] bg-[#3e2550] border-t border-r border-[rgba(121,121,121,0.2)] min-w-0">
          <div className="flex justify-between items-center border-b border-[rgba(121,121,121,0.2)] h-14 px-4">
            <div className="flex items-center text-[22px] gap-2 text-[rgb(224,224,224)]">
              <Hash size={20} /> général
            </div>
            <div className="flex gap-4 min-w-0 items-center not-last text-[rgb(224,224,224)]">
              <Bell size={20} className="cursor-pointer" />
              <Pin size={20} className="cursor-pointer rotate-45" />
              <Users size={20} className="cursor-pointer" />
              <input
                className="min-w-0 bg-[#2f1c3d] text-[rgb(224,224,224)] rounded-[10px] h-9 w-80 pl-4 border border-[rgba(121,121,121,0.3)] outline-none focus:border-[#5865F2]"
                placeholder="Recherche"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <ul className="flex flex-col gap-2">
              {message.map((msg: any, index) => (
                <li key={index}>
                  <MessageList currentMessage={msg.message} date={msg.createdAt} name={dataUser.username} messageId={msg.id}/>
                </li>
              ))}
            </ul>
          </div>
          <form
            onSubmit={handleSendMessage}
            className="border-t border-[rgba(121,121,121,0.2)] p-4 bg-[#3e2550] shrink-0"
          >
            <input
              value={data.message}
              onChange={(e) =>
                setData((prev) => ({ ...prev, message: e.target.value }))
              }
              className="w-full bg-[#2f1c3d] text-[rgb(224,224,224)] h-12 rounded-md pl-4 border border-[rgba(121,121,121,0.3)] outline-none focus:border-[#5865F2]"
              placeholder="Envoyer un message dans #general"
            />
          </form>
        </div>

        <ul className="bg-[#45295b] w-86 h-full pl-2 pt-2">
          {Object.entries(userServer).map(([role, users]: any, index: number) => (
            <div key={index}>
              <h2 className="text-[1rem] text-[rgb(152,153,161)] font-medium ml-2 mt-4">
                {role} - {users.length}
              </h2>
                {users.map((usr: any, i: number) => (
                  <ContextMenu
                    options={[
                      {
                        condition: dataUser.username !== usr.name && userRole.includes("Admin"),
                        label: `Expulser .${usr.name}`,
                        onClick: () => handleKickUser(usr.userId),
                      }
                    ]}
                  >
                    <li key={i}>
                      <User name={usr.name} />
                    </li>
                  </ContextMenu>
                ))}
            </div>
          ))}
        </ul>

        {showChannelConfig && id && (
          <ConfigChannel
            idServer={id}
            handleChannelConfig={handleChannelConfig}
            handleCreateChannel={handleCreateChannel}
          />
        )}
        {showChannelConfig && (
          <div
            className="fixed inset-0 bg-black/60 z-40"
            onClick={handleChannelConfig}
          ></div>
        )}
        {actionServer && (
          <ActionServer
            action={actionServer}
            onClose={() => setActionServer("")}
            onSwitch={(value: any) => setActionServer(value)}
          />
        )}
        {showServerProfile && currentServer && id && (
          <>
            <div
              className="fixed inset-0 bg-black/60 z-40"
              onClick={() => setShowServerProfile(false)}
            />

            <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
              <div className="pointer-events-auto">
                <ServerProfile
                  serverId={id}
                  initialName={currentServer?.name || ""}
                  onClose={() => setShowServerProfile(false)}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
