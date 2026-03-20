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
import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
// import ContextMenu from "@/components/layout/ContextMenu";
import ConfigChannel from "@/components/layout/ConfigChannel";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import MessageList from "@/components/layout/MessageList";
import ServerMenu from "@/components/layout/ServerMenu";
import ServerProfile from "@/features/profile/ServerProfile";
import ActionServer from "@/components/layout/ActionServer";
import UserPanel from "@/components/layout/UserPanel";
import { socketJoin, socketSendUser } from "@/services/socket";
import { useToast } from "@/components/ui/ToastContext";
import { TOAST_MESSAGES } from "@/constant/Toast";
import { usePathname } from "next/navigation";
import { useUser } from "@/hooks/useUserSocket";
import { useTranslations } from "next-intl";
import { Channel, Message, Role, Server } from "@repo/types";
import { useServer } from "@/hooks/useServerSocket";
import Image from "next/image";
import * as ContextMenu from "@radix-ui/react-context-menu";
import UserInfo from "@/components/layout/UserInfo";
import type { AxiosError } from "axios";

export default function ServerPage() {
  const [actionServer, setActionServer] = useState("");
  const [showChannelConfig, setShowChannelConfig] = useState(false);
  const [currentServer, setCurrentServer] = useState<Server | null>(null);
  const [invite, setInvite] = useState("");
  const [data, setData] = useState({ message: "" });
  const [showServerProfile, setShowServerProfile] = useState(false);

  const [checkedRoles, setCheckedRoles] = useState<RoleChecked[]>([]);
  const { userList, setUserList } = useServer();
  const { message, setMessage } = useServer();
  const { serverList } = useUser();
  const { channelList, setChannelList } = useServer();
  const { roomChannel, setRoomChannel } = useServer();
  const { roomServer, setRoomServer } = useServer();
  const { userData, setUserData } = useUser();
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { addToast } = useToast();
  const t = useTranslations("toastMessages");

  const handleChannelConfig = () => {
    setShowChannelConfig(!showChannelConfig);
  };
  const handleShowInvite = (state: string) => setInvite(state);
  const handleOpenServer = (id: string) => router.push(`/server/${id}`);
  const handleHome = () => router.push(`/`);

  // Création d'un channel
  const handleCreateChannel = (newChannelRoom: Channel) => {
    socketSendUser(roomServer, "server_channel_create", newChannelRoom);
  };

  // Suppression d'un channel
  const handleDeleteChannel = async (idChannel: string) => {
    try {
      await api.delete(`/channels/${idChannel}`, {
        withCredentials: true,
      });
      socketSendUser(roomServer, "server_channel_delete", { id: idChannel });
    } catch (e) {
      addToast(TOAST_MESSAGES.CHANNEL_DELETE_ERROR, "error");
      console.log(e);
    }
  };

  // Rejoindre un channel
  const handleJoinChannel = async (channelId: string) => {
    if (roomChannel == channelId) {
      console.log("Vous êtes déjà dans le channel");
      return;
    }
    try {
      setRoomChannel(channelId);
      const responseMessage = await api.get(`/channels/${channelId}/messages`, {
        withCredentials: true,
      });
      setMessage(responseMessage.data);
    } catch (e) {
      addToast(TOAST_MESSAGES.CHANNEL_JOIN_ERROR, "error");
      console.log(e);
    }
  };

  // Envoyer un message dans un channel
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomChannel) return;
    try {
      const responseMessage = await api.post(
        `/channels/${roomChannel}/messages`,
        data,
        {
          withCredentials: true,
        },
      );

      socketSendUser(roomChannel, "channel_message", responseMessage);
      setData({ message: "" });
    } catch (e) {
      addToast(TOAST_MESSAGES.MESSAGE_SEND_ERROR, "error");
      console.log(e);
    }
  };

  // Permet de copier le lien d'invitation du serveur
  const handleCopieInviteLink = async () => {
    const link = await api.get(`/invite/${id}`, { withCredentials: true });
    try {
      await navigator.clipboard.writeText(link.data);
      addToast(TOAST_MESSAGES.INVITE_COPY_SUCCESS, "success");
    } catch (e) {
      addToast(TOAST_MESSAGES.INVITE_COPY_ERROR, "error");
      console.log(e);
    }
  };

  // Permet d'expulser un utilisateur du serveur
  const handleKickUser = (targetUserId: string) => {
    socketSendUser(targetUserId, "user_kick", { id: id, url: pathname });
  };

  // Permet de d'ajouter ou de supprimer un rôle d'un utilisateur
  const handleToggleRole = async (toggleRole: boolean, roleId: string) => {
    if (toggleRole) {
      await api.post(`/users/role/assign/${roleId}`);
    } else {
      await api.post(`/users/role/unassign/${roleId}`);
    }

    socketSendUser(roomServer, "role_toggle", roleId);
  };

  useEffect(() => {
    // Rejoint la room du serveur
    // pour l'ajout et la suppresion de channel en socket
    setRoomServer(String(id));
    socketJoin(String(id));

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
        await api.get(`/servers/${id}/access`, {
          withCredentials: true,
        });

        // Récupération de la liste des channels
        const resChannel = await api.get(`/servers/${id}/channels`, {
          withCredentials: true,
        });
        setChannelList(resChannel.data);

        // Permet de stocker le serveur actuel de l'utilisateur
        const foundServer = await api.get(`/server/${id}`, {
          withCredentials: true,
        });
        setCurrentServer(foundServer.data);

        // Permet de récupérer la liste des utilisateur d'un serveur avec leur rôle
        const users = await api.get(`/servers/roles/${id}`, {
          withCredentials: true,
        });
        console.log(users.data);
        setUserList(users.data);
        setCheckedRoles(
          users.data?.[0]?.roles?.map((role: Role) => ({
            roleId: role.id,
            checked: role.users.some((user) => user.id === userData?.id),
          })) || [],
        );

        // Permet de stocker le nom de l'utilisateur
        const nameUser = await api.get("/me", { withCredentials: true });
        setUserData(nameUser.data);
      } catch (e) {
        addToast(TOAST_MESSAGES.SERVER_LOAD_ERROR, "error");
        console.log(e);
      }
    };
    fetcher();
  }, [
    addToast,
    id,
    setChannelList,
    setRoomServer,
    setUserData,
    setUserList,
    userData?.id,
  ]);

  const handleDeleteServer = async () => {
    try {
      await api.delete(`/servers/${id}`, {
        withCredentials: true,
      });

      addToast(TOAST_MESSAGES.SERVER_DELETE_SUCCESS, "success");
      router.push("/");
    } catch (e) {
      addToast(TOAST_MESSAGES.SERVER_DELETE_ERROR, "error");
      console.log(e);
    }
  };

  return (
    <div className="flex flex-col w-full h-screen bg-[#341f43]">
      <div className="h-10 flex justify-center items-center text-white text-2xl">
        <ServerMenu
          serverName={currentServer?.name}
          onOpenProfile={() => setShowServerProfile(true)}
          inviteLink={handleCopieInviteLink}
          onDeleteServer={handleDeleteServer}
        />
      </div>
      <div className="flex w-full flex-1">
        <div className="relative flex h-full">
          <ul className="w-17 h-full bg-[#341f43] text-white flex flex-col items-center overflow-y-auto">
            <li className="border-b-2 border-[rgba(121,121,121,0.2)]">
              <button onClick={handleHome}>
                <Image
                  src="/logo.png"
                  width={48}
                  height={48}
                  className="aspect-square w-12 h-12 rounded-2xl cursor-pointer mb-1"
                  alt="Logo"
                />
              </button>
            </li>
            {(serverList ?? []).map((item: Server, index: number) => (
              <li key={item.id} className={index === 0 ? "mt-3" : ""}>
                <button onClick={() => handleOpenServer(item.id)}>
                  <Image
                    src="/logo.png"
                    width={48}
                    height={48}
                    className="aspect-square w-12 h-12 rounded-2xl cursor-pointer mb-1"
                    alt="Logo"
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

          <ContextMenu.Root>
            <ContextMenu.Trigger>
              <Resizable
                defaultSize={{ width: 384 }}
                enable={{ right: true }}
                minWidth={290}
                maxWidth={384}
                className="h-full"
                style={{ zIndex: 10 }}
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
                      <CalendarClock size="20" /> {t("Event1")}
                    </button>
                  </div>

                  <div className="pt-2.5 flex-1 overflow-y-auto">
                    <ul className="flex flex-col gap-2 text-[rgba(224,224,224,0.73)] text-[20px]">
                      {(channelList ?? []).map((channel, index) => (
                        <ContextMenu.Root key={index}>
                          <ContextMenu.Trigger className="flex w-full">
                            <li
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
                          </ContextMenu.Trigger>

                          <ContextMenu.Portal>
                            <ContextMenu.Content className="bg-gray-800 text-white rounded shadow-lg min-w-45 z-9999">
                              <ContextMenu.Item
                                onSelect={() => handleDeleteChannel(channel.id)}
                                className="px-4 py-2 hover:bg-[#3e2550] cursor-pointer"
                              >
                                {t("Label5")}
                              </ContextMenu.Item>
                              <ContextMenu.Item
                                onSelect={() => alert("Option 3 cliquée")}
                                className="px-4 py-2 hover:bg-[#3e2550] cursor-pointer"
                              >
                                {t("Label6")}
                              </ContextMenu.Item>
                            </ContextMenu.Content>
                          </ContextMenu.Portal>
                        </ContextMenu.Root>
                      ))}
                    </ul>
                  </div>
                </div>
              </Resizable>
            </ContextMenu.Trigger>

            <ContextMenu.Portal>
              <ContextMenu.Content className="bg-gray-800 text-white rounded shadow-lg min-w-50 z-9999">
                <ContextMenu.Item onSelect={() => alert("Option 1")}>
                  {t("Label1")}
                </ContextMenu.Item>
                <ContextMenu.Item onSelect={handleChannelConfig}>
                  {t("Label2")}
                </ContextMenu.Item>
                <ContextMenu.Item onSelect={() => alert("Option 3")}>
                  {t("Label3")}
                </ContextMenu.Item>
              </ContextMenu.Content>
            </ContextMenu.Portal>
          </ContextMenu.Root>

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
                placeholder={t("Recherche")}
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <ul className="flex flex-col gap-2">
              {
                // currentMessage: string;
                // name: string;
                // date: string | Date;
                // messageId: string;
                // senderId: string;
                // roomId: string;
                // isDM: boolean

                (message ?? []).map((msg: Message, index: number) => (
                  <li key={index}>
                    <MessageList
                      currentMessage={msg.message}
                      date={msg.createdAt}
                      name={msg.name}
                      senderId={msg.userId}
                      messageId={msg.id}
                      roomId={msg.idChannel}
                      isDM={false}
                    />
                  </li>
                ))
              }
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
              placeholder={`${t("Msg1")} # general`}
            />
          </form>
        </div>

        <div className="bg-[#45295b] w-86 h-full pl-2 pt-2">
          {/* userList contient 2 tableaux : roles[] et users[]
          roles[] contient la liste des utilisateurs ayant un rôle
          users[] contient les utilisateurs qui n'ont pas de rôle */}
          {userList.map((prev, i) => (
            <div key={i}>
              {(prev.roles ?? []).map(
                (role, i) =>
                  role.users.length > 0 && (
                    <div key={i}>
                      <h1>{role.name}</h1>
                      {role.users.map((user, i) => (
                        <ContextMenu.Root key={i}>
                          <ContextMenu.Trigger className="bg-gray-700 text-white rounded">
                            <li>
                              <UserInfo name={user.name} />
                            </li>
                          </ContextMenu.Trigger>
                          <ContextMenu.Content className="bg-gray-800 text-white rounded shadow-lg min-w-50">
                            <ContextMenu.Sub>
                              <ContextMenu.SubTrigger className="flex justify-between items-center px-4 py-2 hover:bg-gray-700 cursor-pointer">
                                <span>Rôles</span> {">"}
                              </ContextMenu.SubTrigger>
                              <ContextMenu.SubContent className="bg-gray-800 text-white rounded shadow-lg min-w-45">
                                {(prev.roles ?? []).map((rl, i) => (
                                  <ContextMenu.Item
                                    key={i}
                                    onSelect={(e) => {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      const role: RoleChecked | undefined =
                                        checkedRoles.find(
                                          (r) => r.roleId === rl.id,
                                        );

                                      const newChecked: boolean = role
                                        ? !role.checked
                                        : true;
                                      handleToggleRole(newChecked, rl.id);
                                      setCheckedRoles((prev) =>
                                        prev.map((r) =>
                                          r.roleId === rl.id
                                            ? { ...r, checked: !r.checked }
                                            : r,
                                        ),
                                      );
                                    }}
                                    onChange={() => {}}
                                  >
                                    {rl.name}
                                    <input
                                      type="checkbox"
                                      checked={
                                        checkedRoles.find(
                                          (r) => r.roleId === rl.id,
                                        )?.checked || false
                                      }
                                      onChange={() => {}}
                                    />
                                  </ContextMenu.Item>
                                ))}
                              </ContextMenu.SubContent>
                            </ContextMenu.Sub>
                            <ContextMenu.Item
                              onSelect={() => alert("Clicked!")}
                            >
                              Expulser .{user.name}
                            </ContextMenu.Item>
                          </ContextMenu.Content>
                        </ContextMenu.Root>
                      ))}
                    </div>
                  ),
              )}
              {(prev.users ?? []).map((usr, i) => (
                <ContextMenu.Root key={i}>
                  <ContextMenu.Trigger className="bg-gray-700 text-white rounded">
                    <li>
                      <UserInfo name={usr.name} />
                    </li>
                  </ContextMenu.Trigger>
                  <ContextMenu.Content className="bg-gray-800 text-white rounded shadow-lg min-w-50">
                    <ContextMenu.Sub>
                      <ContextMenu.SubTrigger className="flex justify-between items-center px-4 py-2 hover:bg-gray-700 cursor-pointer">
                        <span>Rôles</span> {">"}
                      </ContextMenu.SubTrigger>
                      <ContextMenu.SubContent className="bg-gray-800 text-white rounded shadow-lg min-w-45">
                        {(prev.roles ?? []).map((rl, i) => (
                          <ContextMenu.Item
                            key={i}
                            onSelect={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              const role: RoleChecked | undefined =
                                checkedRoles.find((r) => r.roleId === rl.id);

                              const newChecked: boolean = role
                                ? !role.checked
                                : true;
                              handleToggleRole(newChecked, rl.id);
                              setCheckedRoles((prev) =>
                                prev.map((r) =>
                                  r.roleId === rl.id
                                    ? { ...r, checked: !r.checked }
                                    : r,
                                ),
                              );
                            }}
                            onChange={() => {}}
                          >
                            {rl.name}
                            <input
                              type="checkbox"
                              checked={
                                checkedRoles.find((r) => r.roleId === rl.id)
                                  ?.checked || false
                              }
                              onChange={() => {}}
                            />
                          </ContextMenu.Item>
                        ))}
                      </ContextMenu.SubContent>
                    </ContextMenu.Sub>
                    <ContextMenu.Item onSelect={() => alert("Clicked!")}>
                      Expulser .{usr.name}
                    </ContextMenu.Item>
                  </ContextMenu.Content>
                </ContextMenu.Root>
              ))}
            </div>
          ))}
        </div>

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
            onSwitch={(value) => setActionServer(value)}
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
