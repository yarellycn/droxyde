"use client";

import { Resizable } from "re-resizable";
import {
  Bell,
  CalendarClock,
  Hash,
  Megaphone,
  Pin,
  Plus,
  UserRoundPlus,
  Users,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import ContextMenu from "@/components/layout/ContextMenu";
import ConfigChannel from "@/components/layout/ConfigChannel";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import MessageList from "@/components/layout/MessageList";
import ServerMenu from "@/components/layout/ServerMenu";
import ServerProfile from "@/features/profile/ServerProfile";
import ActionServer from "@/components/layout/ActionServer";
import UserPanel from "@/components/layout/UserPanel";
import { socketJoin, socketSendMessage } from "@/services/socket";
import { useChatSocket } from "@/features/hooks/useChatSocket";
import UserComponent from "@/components/layout/User";
import { api } from "@/lib/axios";
import Image from "next/image";
import {
  Server as ServerType,
  Channel,
  Message,
  User,
  SocketChatMessage,
} from "@/types";

export default function ServerPage() {
  const [actionServer, setActionServer] = useState("");
  const [serverList, setServerList] = useState<ServerType[]>([]);
  const [showChannelConfig, setShowChannelConfig] = useState(false);
  const [currentServer, setCurrentServer] = useState<ServerType | null>(null);
  const [channelList, setChannelList] = useState<Channel[]>([]);
  const [invite, setInvite] = useState("");
  const [message, setMessage] = useState<Message[]>([]);
  const [data, setData] = useState({ message: "" });
  const [username, setUsername] = useState("");
  const [showServerProfile, setShowServerProfile] = useState(false);
  const [roomChannel, setRoomChannel] = useState<string>("");
  const [roomServer, setRoomServer] = useState<string>("");
  const [userServer, setUserServer] = useState<Record<string, User[]>>({});
  const params = useParams();
  const router = useRouter();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  // Mets à jour le join/leave des room au changement de roomChannel
  // Utilisation de flag personnalisé pour savoir quel code à executer
  useChatSocket(
    roomChannel,
    useCallback((msg: SocketChatMessage) => {
      const msgData = msg.data as any; // Temporary cast for flag checking
      if (msgData.flag === "message") {
        setMessage((prev) => [
          ...prev,
          {
            id: msgData.id,
            userId: msgData.userId,
            idChannel: roomChannel,
            message: msgData.message,
            createdAt: msgData.createdAt,
          },
        ]);
      }
    }, [roomChannel]),
  );

  // Mets à jour le join/leave des room au changement de roomServer
  // Utilisation de flag personnalisé pour savoir quel code à executer
  useChatSocket(
    roomServer,
    useCallback((msg: SocketChatMessage) => {
      const msgData = msg.data as any; // Temporary cast for flag checking
      if (msgData.flag === "channel_create") {
        setChannelList((prev) => [
          ...prev,
          { id: msgData.id, name: msgData.name, type: msgData.type, idServer: roomServer },
        ]);
      } else if (msgData.flag === "channel_delete") {
        setChannelList((prev) =>
          prev.filter((channel) => channel.id !== msgData.id),
        );
      }
    }, [roomServer]),
  );

  const handleChannelConfig = () => {
    setShowChannelConfig(!showChannelConfig);
  };
  const handleShowInvite = (state: string) => setInvite(state);
  const handleOpenServer = (serverId: string) => router.push(`/server/${serverId}`);
  const handleDashboard = () => router.push(`/dashboard`);

  // Création d'un channel
  const handleCreateChannel = (newChannelRoom: Channel) => {
    const channelContent = {
      id: newChannelRoom.id,
      name: newChannelRoom.name,
      type: newChannelRoom.type,
      flag: "channel_create",
    };
    socketSendMessage(channelContent, roomServer);
  };

  // Suppression d'un channel
  const handleDeleteChannel = async (idChannel: string) => {
    await api.delete(`/channels/${idChannel}`, {
      withCredentials: true,
    });
    socketSendMessage({ id: idChannel, flag: "channel_delete" }, roomServer);
  };

  // Rejoindre un channel
  const handleJoinChannel = async (channelId: string) => {
    if (roomChannel === channelId) {
      console.log("Vous êtes déjà dans le channel");
      return;
    }
    setRoomChannel(channelId);
    const responseMessage = await api.get<Message[]>(
      `/channels/${channelId}/messages`,
      { withCredentials: true },
    );
    setMessage(responseMessage.data);
  };

  // Envoyer un message dans un channel
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomChannel) return;
    const responseMessage = await api.post(
      `/channels/${roomChannel}/messages`,
      data,
      {
        withCredentials: true,
      },
    );

    const messageContent = {
      id: responseMessage.data.id,
      message: responseMessage.data.message,
      createdAt: responseMessage.data.createdAt,
      flag: "message",
    };
    socketSendMessage(messageContent, roomChannel);
    setData({ message: "" });
  };

  const handleCopieInviteLink = async () => {
    const link = await api.get(`/invite/${id}`, {
      withCredentials: true,
    });
    navigator.clipboard.writeText(link.data);
  };

  useEffect(() => {
    // Rejoint la room du serveur
    // pour l'ajout et la suppresion de channel en socket
    if (!id) return;
    setRoomServer(String(id));
    socketJoin(String(id));

    const fetcher = async () => {
      try {
        const userToServer = await api.get(`/roles/${id}`, {
          withCredentials: true,
        });
        setUserServer(userToServer.data);

        const resServer = await api.get<ServerType[]>("/servers", {
          withCredentials: true,
        });
        const resChannel = await api.get<Channel[]>(`/servers/${id}/channels`, {
          withCredentials: true,
        });
        const foundServer = resServer.data.find(
          (server) => server.id === id,
        );

        const nameUser = await api.get("/me", {
          withCredentials: true,
        });
        setUsername(nameUser.data.name);

        setServerList(resServer.data);
        setChannelList(resChannel.data);
        setCurrentServer(foundServer || null);
      } catch (error) {
        console.error("Erreur lors de la récupération des serveurs:", error);
      }
    };
    fetcher();
  }, [id]);

  return (
    <div className="flex flex-col w-full h-screen bg-[#341f43]">
      <div className="h-10 flex justify-center items-center text-white text-2xl">
        <ServerMenu
          serverName={currentServer?.name || ""}
          onOpenProfile={() => setShowServerProfile(true)}
          inviteLink={handleCopieInviteLink}
        />
      </div>
      <div className="flex w-full flex-1">
        <div className="relative flex h-full">
          <ul className="w-17 h-full bg-[#341f43] text-white flex flex-col items-center overflow-y-auto">
            <li className="border-b-2 border-[rgba(121,121,121,0.2)]">
              <button onClick={handleDashboard}>
                <Image
                  src="/logo.png"
                  className="aspect-square w-12 h-12 rounded-2xl cursor-pointer mb-1"
                  width={48}
                  height={48}
                  alt="Dashboard"
                />
              </button>
            </li>
            {serverList.map((item, index) => (
              <li key={item.id} className={index === 0 ? "mt-3" : ""}>
                <button onClick={() => handleOpenServer(item.id)}>
                  <Image
                    src="/logo.png"
                    className="aspect-square w-12 h-12 rounded-2xl cursor-pointer"
                    width={48}
                    height={48}
                    alt={item.name}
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
                    {currentServer?.name}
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
                    {channelList.map((channel, index) => (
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
                          },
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
              {message.map((msg, index) => (
                <li key={index}>
                  <MessageList
                    currentMessage={msg.message}
                    date={msg.createdAt as string}
                    name={username}
                    messageId={msg.id}
                  />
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
          {Object.entries(userServer).map(
            ([role, users], index) => (
              <div key={index}>
                <h2 className="text-[1rem] text-[rgb(152,153,161)] font-medium ml-2 mt-4">
                  {role} - {users.length}
                </h2>

                {users.map((usr, i) => (
                  <li key={i}>
                    <UserComponent name={usr.name} />
                  </li>
                ))}
              </div>
            ),
          )}
        </ul>

        {showChannelConfig && id && (
          <ConfigChannel
            idServer={String(id)}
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
            onSwitch={(value: string) => setActionServer(value)}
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
                  serverId={String(id)}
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
