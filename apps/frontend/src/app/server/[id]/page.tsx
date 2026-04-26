"use client";

import {
  Hash,
  MessageCircleMore,
  Plus,
  Settings,
  Trash,
  Users,
} from "lucide-react";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import {
  socketJoin,
  socketSendUser,
  socketStopTyping,
  socketTyping,
} from "@/lib/socket";
import { useUser } from "@/hooks/useUserSocket";
import { Channel, Role, UserFromServerData } from "@repo/types";
import { useServer } from "@/hooks/useServerSocket";
import { inter, rajdhani } from "@/app/font";
import MessageList from "@/components/layout/MessageList";
import GifPicker from "@/components/layout/GifPicker";
import ServerProfile from "@/components/features/profile/ServerProfile";
import { messageService } from "@/services/callback/message.service";
import { channelService } from "@/services/callback/channel.service";
import { serverService } from "@/services/callback/server.service";
import UserItem from "@/components/features/server/UserItem";
import { reputationService } from "@/services/reputation.service";
import { useLocale, useTranslations } from "next-intl";
import { handleChangeLocale } from "@/i18n/change-cookie";
import { getInitials } from "@/services/initial.service";
import Image from "next/image";
import UserProfile from "@/components/features/profile/UserProfile";
import { useToast } from "@/providers/ToastProvider";

export default function ServerPage() {
  const [showServerProfil, setShowServerProfil] = useState(false);
  const [userMessage, setUserMessage] = useState("");
  const [creatingChannel, setCreatingChannel] = useState(false);
  const [channelName, setChannelName] = useState("");
  const [channelId, setChannelId] = useState("");
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [banDate, setBanDate] = useState<Date>(new Date());
  const [roleList, setRoleList] = useState<Role[]>([]);
  const [selectChannel, setSelectChannel] = useState<{
    id: string;
    name: string;
  }>({ id: "", name: "" });
  const { userList, setUserList, onlineUsers } = useServer();
  const [showGifPicker, setShowGifPicker] = useState(false);

  const { roomServer, setRoomServer, roomChannel, setRoomChannel } =
    useServer();
  const { setTypingUsers, typingUsers } = useServer();
  const { channelList, setChannelList } = useServer();
  const { serverInfo, setServerInfo } = useServer();
  const { setUserData } = useUser();
  const { setHistoryChannelMessage, historyChannelMessage } = useServer();
  const { userData } = useUser();
  const { push } = useToast();

  const locale = useLocale();
  const params = useParams();
  const inputRef = useRef<HTMLInputElement>(null);
  const firstChannel = useRef<HTMLLIElement>(null);
  const t = useTranslations("server");
  const tGlobal = useTranslations("global");

  const handleChannelSelect = async (
    channelId: string,
    channelName: string,
  ) => {
    setSelectChannel({ id: channelId, name: channelName });
    setRoomChannel(channelId);
    socketJoin(channelId);
    setChannelId(channelId);
    setTypingUsers([]);
    setHistoryChannelMessage(
      await messageService.getChannelMessages(channelId),
    );
  };

  const handleCreateChannel = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const chlID = await channelService.createChannel(
        roomServer,
        channelName,
        true,
      );
      setChannelList(await channelService.getChannelToServer(roomServer));
      socketSendUser(roomServer, "server_channel_create", { id: roomServer });
      setSelectChannel({ id: chlID.id, name: chlID.name });
      setRoomChannel(chlID.id);
      setChannelId(chlID.id);
      setHistoryChannelMessage([]);
      setChannelName("");

      push({
        tag: "Succès",
        title: "Création d'un salon",
        desc: "Vous avez créé un salon avec succès",
        variant: "success",
        icon: <Users size={20} color="#00e676" />,
      });
    } catch (e) {
      push({
        tag: "Error",
        title: "Création d'un salon",
        desc: "Une erreur est survenu veuillez contacter le support",
        variant: "error",
        icon: <Users size={20} color="#00e676" />,
      });
      console.error(e);
    }
  };

  const handleChannelDelete = async (channelId: string) => {
    try {
      if (channelList.length === 1) {
        push({
          tag: "Error",
          title: "Suppression d'un salon",
          desc: "Vous devez avoir au moins un salon dans votre serveur",
          variant: "error",
          icon: <Users size={20} color="#ff3d57" />,
        });
        return;
      }
      firstChannel.current?.focus();
      await channelService.deleteChannel(channelId);
      setChannelList(
        await channelService.getChannelToServer(serverInfo?.id ?? ""),
      );

      socketSendUser(roomServer, "server_channel_delete");
      push({
        tag: "Succès",
        title: "Suppression d'un salon",
        desc: "Vous avez supprimé un salon avec succès",
        variant: "success",
        icon: <Users size={20} color="#00e676" />,
      });
    } catch (e) {
      push({
        tag: "Error",
        title: "Suppression d'un salon",
        desc: "Une erreur est survenu veuillez contacter le support",
        variant: "error",
        icon: <Users size={20} color="#00e676" />,
      });
      console.error(e);
    }
  };

  const handleSendMessage = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await messageService.sendChannelMessage(
      roomChannel,
      userMessage,
      userData?.name ?? "",
    );
    setHistoryChannelMessage(
      await messageService.getChannelMessages(roomChannel),
    );
    socketSendUser(roomChannel, "channel_message", { id: userData?.id });
    socketStopTyping(channelId, userData?.id ?? "", "typing_stop");
    setUserMessage("");
  };

  const handleDeleteMessage = async (messageId: string) => {
    await messageService.deleteChannelMessages(messageId);
    setHistoryChannelMessage(
      await messageService.getChannelMessages(channelId),
    );

    socketSendUser(channelId, "channel_message_delete", { id: channelId });
  };

  const handleSelectGif = async (gifUrl: string) => {
    setShowGifPicker(false);
    try {
      await messageService.sendChannelMessage(
        roomChannel,
        gifUrl,
        userData?.name ?? "",
      );
      setHistoryChannelMessage(
        await messageService.getChannelMessages(roomChannel),
      );
      socketSendUser(roomChannel, "channel_message", { id: userData?.id });
    } catch (e) {
      console.error(e);
    }
  };
  const handleTypingUser = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.value !== "") {
      socketTyping(
        channelId,
        userData?.id ?? "",
        userData?.name ?? "",
        "typing_send",
      );
    } else {
      socketStopTyping(channelId, userData?.id ?? "", "typing_stop");
    }
    setUserMessage(e.target.value);
  };

  const handlekick = (userId: string) => {
    socketSendUser(userId, "user_kick", { id: serverInfo?.id });
    push({
      tag: "Succès",
      title: "Expulsion",
      desc: "Vous avez expulsé un utilisateur avec succès",
      variant: "success",
      icon: <Users size={20} color="#00e676" />,
    });
  };

  const handleBan = async (userId: string, date?: Date) => {
    try {
      socketSendUser(userId, "user_kick", { id: serverInfo?.id });
      if (date) {
        await serverService.banUserFromServer(
          userId,
          serverInfo?.id ?? "",
          date,
        );
      } else {
        await serverService.banUserFromServer(userId, serverInfo?.id ?? "");
      }
      push({
        tag: "Succès",
        title: "Bannissement",
        desc: "Vous avez banni un joueur avec succès",
        variant: "success",
        icon: <Users size={20} color="#00e676" />,
      });
    } catch (e) {
      push({
        tag: "Error",
        title: "Bannissement",
        desc: "Une erreur est survenu veuillez contacter le support",
        variant: "error",
        icon: <Users size={20} color="#ff3d57" />,
      });
      console.error(e);
    }
  };

  const handleAddRoleToUser = async (roleId: string, userId: string) => {
    await serverService.addUserToRole(roleId, userId);
    setRoleList(await serverService.getRoleFromServer(roomServer));
    setUserList(await serverService.getUsersFromServer(roomServer));
  };

  const handleRemoveRoleToUser = async (roleId: string, userId: string) => {
    await serverService.removeUserToRole(roleId, userId);
    setRoleList(await serverService.getRoleFromServer(roomServer));
    setUserList(await serverService.getUsersFromServer(roomServer));
  };

  const handleVote = async (toUserId: string, value: number) => {
    await reputationService.vote(toUserId, value);
  };

  useEffect(() => {
    const room = Array.isArray(params.id) ? params.id[0] : params.id;

    if (!room) return;

    setRoomServer(room);
    socketJoin(room);

    const fetcher = async () => {
      try {
        const server = await serverService.getServer(room);
        const channels = await channelService.getChannelToServer(room);
        const users = await serverService.getUsersFromServer(room);
        const roles = await serverService.getRoleFromServer(room);

        setServerInfo(server);
        setChannelList(channels);
        setUserList(users);
        setRoleList(roles);

        if (channels.length > 0) {
          const first = channels[0];
          setSelectChannel({ id: first.id, name: first.name });
          setRoomChannel(first.id);
          setChannelId(first.id);
          setHistoryChannelMessage(
            await messageService.getChannelMessages(first.id),
          );
        }

        if (creatingChannel) {
          inputRef.current?.focus();
        }
      } catch (e) {
        console.error(e);
      }
    };

    fetcher();
  }, [
    creatingChannel,
    params.id,
    serverInfo?.id,
    setChannelList,
    setHistoryChannelMessage,
    setRoomChannel,
    setRoomServer,
    setServerInfo,
    setUserData,
    setUserList,
  ]);

  return (
    <>
      {showUserProfile && (
        <UserProfile onClose={() => setShowUserProfile(false)} />
      )}
      {showServerProfil && (
        <ServerProfile
          serverId={roomServer}
          close={() => setShowServerProfil(false)}
        />
      )}
      <div className="flex">
        <div className="flex flex-col w-56 h-screen justify-between border border-[#353a5080] bg-[#1d2434] border-[1px solid #353a5080]">
          <div className="flex items-center justify-between bg-[linear-gradient(to_right,hsl(258_90%_66%/.1),transparent)] border-b border-[#353a5088] py-3 px-4">
            <div className="flex flex-col">
              <h1
                className={`${rajdhani.className} text-[#f2f5f8] uppercase tracking-[.05em] font-bold text-[.875rem] leading-5 pr-2 m-0`}
              >
                {serverInfo?.serverName}
              </h1>
              <span
                className={`${inter.className} text-[#8a94a8] text-[.75rem] leading-4 m-0`}
              >
                {userList &&
                  userList.roles.reduce(
                    (acc, role) => acc + role.users.length,
                    0,
                  ) + userList.usersWithoutRole.length}{" "}
                {t("server-members")}
              </span>
            </div>
            <button
              onClick={() => setShowServerProfil(true)}
              className="flex items-center justify-center text-[#8a94a8] hover:text-[#f2f5f8] rounded-[.6rem] bg-[#262b40] hover:bg-[#303650] w-7 h-7 cursor-pointer"
            >
              <Settings size={14} />
            </button>
          </div>

          <ul className="flex flex-col flex-1 gap-0.5 p-2 overflow-y-auto no-scrollbar">
            {channelList.map((prev: Channel, index) => (
              <li
                key={index}
                className="relative"
                ref={index === channelList.length ? firstChannel : null}
              >
                <button
                  onClick={() => handleChannelSelect(prev.id, prev.name)}
                  className={`flex items-center w-full gap-2 text-[#8a94a8] hover:text-[#f2f5f8] hover:bg-[#303650] py-2 px-3 rounded-lg cursor-pointer ${selectChannel.id === prev.id ? "text-[#f2f5f8] bg-[#895af626] before:content-[''] before:absolute before:-left-0.5 before:top-1/2 before:-translate-y-1/2 before:w-0.5 before:h-3/5 before:rounded-tr-[3px] before:rounded-br-[3px] before:bg-[hsl(258_90%_66%)] before:[box-shadow:0_0_8px_hsl(258_90%_66%/.8)]" : ""}`}
                >
                  <Hash
                    size={14}
                    color={selectChannel.id === prev.id ? "#895af6" : "#8a94a8"}
                  />
                  <span
                    className={`${inter.className} text-[.875rem] leading-5 font-medium`}
                  >
                    {prev.name}
                  </span>
                </button>
              </li>
            ))}
            <li className="text-[#8a94a880] hover:text-[#8a94a8] text-[.75rem] my-1.5 mx-3 rounded-lg">
              {!creatingChannel ? (
                <button
                  onClick={() => {
                    setCreatingChannel(true);
                    setChannelName("");
                  }}
                  className="flex items-center gap-2 w-full cursor-pointer"
                >
                  <Plus size={12} /> {t("server-create-channel")}
                </button>
              ) : (
                <form onSubmit={(e) => handleCreateChannel(e)}>
                  <input
                    ref={inputRef}
                    type="text"
                    value={channelName}
                    onBlur={() => setCreatingChannel(false)}
                    onChange={(e) => setChannelName(e.target.value)}
                    placeholder={t("server-channel-name-placeholder")}
                    className={`${inter.className} text-[.75rem] text-[#f2f5f8] bg-[#262b40] w-full py-1 px-2 rounded-lg border border-[#0ddff266] focus:outline-none focus:ring-0 focus:border-[#0ddff266]`}
                  />
                </form>
              )}
            </li>
          </ul>
          <div className="group flex items-center justify-between w-full h-14 pl-3 pr-3 border-t border-[#353a5080] bg-[#151823] border-t-[1px_solid_#353a5080] cursor-pointer">
            <div className="flex items-center gap-3">
              <div
                onClick={() => setShowUserProfile(true)}
                className={`flex ${rajdhani.className} relative items-center justify-center w-8 h-8 text-[#895af6] font-bold text-[.75rem] leading-4 bg-[linear-gradient(to_bottom_right,hsl(258_90%_66%/.4),hsl(185_90%_50%/.2))] border border-[#895af64d] rounded-xl`}
              >
                {getInitials(userData?.name ?? "??")}
                <span className="absolute -right-0.5 -bottom-0.5 w-2.5 h-2.5 bg-[#26d971] border-2 border-[#151823] rounded-[100%]"></span>
              </div>

              <div>
                <p
                  className={`${inter.className} font-semibold text-[.75rem] leading-4 m-0 text-[#f2f5f8]`}
                >
                  {userData?.name}
                </p>

                <div className="relative h-4 overflow-hidden">
                  <div className="transition-transform duration-300 ease-out group-hover:-translate-y-4">
                    <p
                      className={`${inter.className} h-4 leading-4 text-[#26d971] text-[.75rem] m-0 whitespace-nowrap`}
                    >
                      {tGlobal("user-status-online")}
                    </p>

                    <p
                      className={`${inter.className} h-4 leading-4 text-[#9aa4b2] text-[.75rem] m-0 whitespace-nowrap`}
                    >
                      {userData?.userIdentifier}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <button
              className="cursor-pointer"
              onClick={() => handleChangeLocale(locale === "fr" ? "en" : "fr")}
            >
              <Image
                width={20}
                height={15}
                src={
                  locale === "fr"
                    ? "https://flagcdn.com/w20/fr.png"
                    : "https://flagcdn.com/w20/us.png"
                }
                alt="FR"
              />
            </button>
          </div>
        </div>

        {/* Contenu */}
        <div className="flex-1 flex flex-col items-center justify-center h-screen overflow-hidden bg-[#151823]">
          <div className="flex items-center justify-between border-b border-[#353a50] pl-4 pr-4 w-full h-12 bg-[#1f2333]">
            <div className="flex items-center gap-2">
              <div
                className={`${rajdhani.className} flex items-center justify-center`}
              >
                <Hash size={16} color="#8a94a8" />
              </div>
              <div
                className={`${inter.className} text-[#f2f5f8] font-semibold text-[.875rem] leading-5 border-r border-[#353a50] pr-3`}
              >
                {selectChannel.name}
              </div>
              <p
                className={`${inter.className} text-[#8a94a8] text-[.75rem] leading-4`}
              >
                {t("server-chat-room")}
              </p>
            </div>
            <div className="flex gap-1.5 text-[#8a94a8] text-[.75rem] leading-4">
              <Users size={14} />
              <span>
                {userList &&
                  userList.roles.reduce(
                    (acc, role) => acc + role.users.length,
                    0,
                  ) + userList.usersWithoutRole.length}
              </span>
            </div>
          </div>

          <div className="relative flex flex-col flex-1 w-full overflow-y-auto min-h-0">
            <button
              className="absolute right-2 top-2 cursor-pointer"
              onClick={() => handleChannelDelete(channelId)}
            >
              <Trash size={18} color="#ec5555" />
            </button>
            {historyChannelMessage.length === 0 ? (
              <div className="flex flex-col w-full h-full items-center justify-center">
                <div className="flex items-center justify-center bg-[#262b40] border border-[#353a50] rounded-2xl w-16 h-16">
                  <MessageCircleMore size={28} color="#8a94a8" />
                </div>

                <p
                  className={`${inter.className} text-[#8a94a8] text-[.875rem] mt-3`}
                >
                  {tGlobal("no-message")}
                </p>
              </div>
            ) : (
              <ul className="flex flex-col gap-1 mt-auto w-full">
                {historyChannelMessage.map((prev) => (
                  <li key={prev.id}>
                    <MessageList
                      name={prev.name}
                      createdAt={prev.createdAt}
                      currentMessage={prev.message}
                      messageId={prev.id}
                      senderId={prev.userId}
                      roomId={prev.idChannel}
                      handleDeleteMessage={handleDeleteMessage}
                      isDM={false}
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
          <form
            className="w-full p-4 shrink-0"
            onSubmit={(e) => handleSendMessage(e)}
          >
            <div className="relative">
              {showGifPicker && (
                <GifPicker
                  onSelect={handleSelectGif}
                  onClose={() => setShowGifPicker(false)}
                />
              )}
              {typingUsers.length > 0 && (
                <span
                  className={`${inter.className} pl-3 text-[#8a94a8] text-[.75rem]`}
                >
                  {typingUsers.map((user) => user.name).join(", ")}
                  {typingUsers.length === 1 ? " est" : " sont"} en train
                  d&apos;écrire
                </span>
              )}
              <div className="flex bg-[#262b40] w-full pt-3 pb-3 pl-4 pr-4 rounded-2xl border border-[#353a5099] focus:ring-0 focus:border-[#895af6] items-center place-content-between">
                <input
                  type="text"
                  value={userMessage}
                  onChange={(e) => handleTypingUser(e)}
                  placeholder={`${t("server-input-placeholder")} #${selectChannel.name}`}
                  className={`${inter.className} ${
                    userMessage.length === 0
                      ? "text-[#8a94a899]"
                      : "text-[#f2f5f8]"
                  } focus:outline-none w-full`}
                />
                <button
                  type="button"
                  onClick={() => setShowGifPicker((v) => !v)}
                  className="cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="24px"
                    viewBox="0 -960 960 960"
                    width="24px"
                    fill="#CCCCCC"
                  >
                    <path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm240-160h60v-240h-60v240Zm-160 0h80q17 0 28.5-11.5T400-400v-80h-60v60h-40v-120h100v-20q0-17-11.5-28.5T360-600h-80q-17 0-28.5 11.5T240-560v160q0 17 11.5 28.5T280-360Zm280 0h60v-80h80v-60h-80v-40h120v-60H560v240ZM200-200v-560 560Z" />
                  </svg>
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Liste des utilisateurs */}
        <div className="flex flex-col content-center w-52 bg-[#1f2333] overflow-y-auto border border-[#353a50]">
          <h1
            className={`${inter.className} flex gap-1 text-[#8a94a8] py-3 px-4 border-b border-[#353a5080] tracking-widest uppercase font-bold text-[.75rem] leading-4 m-0`}
          >
            {t("server-members")}

            {
              <span className="text-[#f2f5f8]">
                (
                {userList &&
                  userList.roles.reduce(
                    (acc, role) => acc + role.users.length,
                    0,
                  ) + userList.usersWithoutRole.length}
                )
              </span>
            }
          </h1>
          <div className="flex-1 p-2">
            {userList?.roles.map((role) => (
              <div key={role?.id}>
                <div
                  className={`${inter.className} flex text-[#8a94a8] uppercase font-bold text-[10px] pt-3 pb-1 px-2 m-0 tracking-widest`}
                >
                  {role.name} - {role.users.length}
                </div>
                {role.users.map((user: UserFromServerData) => (
                  <UserItem
                    key={user.id}
                    user={user}
                    roleList={roleList}
                    onlineUsers={onlineUsers}
                    handleAddRoleToUser={handleAddRoleToUser}
                    handleRemoveRoleToUser={handleRemoveRoleToUser}
                    handleBan={handleBan}
                    handlekick={handlekick}
                    banDate={banDate}
                    setBanDate={setBanDate}
                  />
                ))}
              </div>
            ))}

            {userList && userList?.usersWithoutRole.length > 0 && (
              <div>
                {userList?.usersWithoutRole.map((user) => (
                  <UserItem
                    key={user.id}
                    user={user}
                    roleList={roleList}
                    onlineUsers={onlineUsers}
                    handleAddRoleToUser={handleAddRoleToUser}
                    handleRemoveRoleToUser={handleRemoveRoleToUser}
                    handleBan={handleBan}
                    handlekick={handlekick}
                    banDate={banDate}
                    setBanDate={setBanDate}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
