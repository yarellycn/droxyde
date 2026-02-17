"use client";

import { Resizable } from "re-resizable";
import { Bell, CalendarClock, Hash, Megaphone, Pin, Plus, UserRoundPlus, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import ContextMenu from "@/components/layout/ContextMenu";
import ConfigChannel from "@/components/layout/ConfigChannel";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import MessageList from "@/components/layout/MessageList";
import ServerMenu from "@/components/layout/ServerMenu";
import ServerProfile from "@/features/ServerProfile";
import { io, Socket } from 'socket.io-client';
import ActionServer from "@/components/layout/ActionServer";
import UserPanel from "@/components/layout/UserPanel";

interface ChatMessage {
  id: string;
  idUser: string;
  idChannel: string;
  message: string;
  createdAt: string;
}

export default function Server() {
  const [actionServer, setActionServer] = useState("");
  const [serverList, setServerList] = useState([]);
  const [showChannelConfig, setShowChannelConfig] = useState(false);
  const [currentServer, setCurrentServer] = useState<any>(null);
  const [channelList, setChannelList] = useState<any[]>([]);
  const [invite, setInvite] = useState("");
  const [idChannel, setIdChannel] = useState("");
  const [message, setMessage] = useState<ChatMessage[]>([]);
  const [data, setData] = useState({ message: '' })
  const params = useParams();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const socketClient = useRef<Socket | null>(null);
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const [showServerProfile, setShowServerProfile] = useState(false);

  const handleChannelConfig = () => {
    setShowChannelConfig(!showChannelConfig);
  };

  const onSendNewChannel = (idChannel: any) => {
    setChannelList((prev) => [...prev, {id: idChannel.id, name: idChannel.name, type: idChannel.type }]);
  }

  const handleOpenServer = (id: string) => router.push(`/server/${id}`);
  const handleDashboard = () => router.push(`/dashboard`);

  const getSocket = () => {
    if (!socketClient.current) {
      socketClient.current = io('http://localhost:3001/chat', {
        transports: ['websocket'],
      });

      socketClient.current.on('connect', () => {
        console.log('🟢 Socket connecté', socketClient.current?.id);
      });
    }
    return socketClient.current;
  };

  const handleSetIdChannel = async (channelId: string) => {
    const socketClient = getSocket();

    if (idChannel == channelId) {console.log("Vous êtes déjà dans le channel"); return;}
    setIdChannel(channelId);
    const responseMessage = await axios.get<ChatMessage[]>(`http://localhost:3001/channels/${channelId}/messages`, { withCredentials: true });

    setMessage(responseMessage.data);
    socketClient.emit('joinRoom', channelId);
  }

  const handleShowInvite = (state: string) => setInvite(state);

  const handleSetMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const socketClient = getSocket();

    if (!idChannel) return;
    const responseMessage = await axios.post(`http://localhost:3001/channels/${idChannel}/messages`, data, {
      withCredentials: true,
    });

    socketClient.emit('chatToServer', {...responseMessage.data, room: idChannel});
    setData({message: ""})
  }

  const handleDeleteChannel = async (idChannel: string) => {
    await axios.delete(`http://localhost:3001/channels/${idChannel}`, {
      withCredentials: true,
    });
    console.log(channelList)
    setChannelList(prev => prev.filter(channel => channel.id !== idChannel));    
  }

  useEffect(() => {
    const fetcher = async () => {
      try {
        const resServer = await axios.get("http://localhost:3001/servers", {
          withCredentials: true,
        });
        const resChannel = await axios.get(
          `http://localhost:3001/servers/${id}/channels`,
          { withCredentials: true },
        );
        const foundServer = resServer.data.find(
          (server: any) => server.id === id,
        );

        const nameUser = await axios.get('http://localhost:3001/me', { withCredentials: true });
        setUsername(nameUser.data.name);

        setServerList(resServer.data);
        setChannelList(resChannel.data);
        setCurrentServer(foundServer || null);
      } catch (error) {
        console.error("Erreur lors de la récupération des serveurs:", error);
      }
    };
    fetcher();

    const socketClient = getSocket();

    socketClient.on('chatToClient', (msg: any) => {
      console.log('📩 Message reçu :', msg);
      setMessage((prev) => [...prev, msg]);
    });

    socketClient.on('joinedRoom', (room: string) => {
      console.log('✅ Room rejointe :', room);
    });

    socketClient.on('leftRoom', (room: string) => {
      console.log('❌ Room quittée :', room);
    });

    return () => {
      socketClient.off('joinedRoom');
      socketClient.off('leftRoom');
    };
  }, [id]);

  return (
    <div className="flex flex-col w-full h-screen bg-[#341f43]">
      <div className="h-10 flex justify-center items-center text-white text-2xl">
        <ServerMenu
          serverName={currentServer?.name}
          onOpenProfile={() => setShowServerProfile(true)}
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
          {serverList.map((item: any, index) => (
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
                  {channelList.map((channel: any) => (
                    <ContextMenu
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
                        onClick={() => handleSetIdChannel(channel.id)}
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
                  <MessageList message={msg.message} date={msg.createdAt} name={username} />
                </li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={handleSetMessage}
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

        <div className="bg-[#45295b] w-86 h-full"></div>

        {showChannelConfig && id && (
          <ConfigChannel
            idServer={id}
            handleChannelConfig={handleChannelConfig}
            onSendNewChannel={onSendNewChannel}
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
