"use client";

import {
  Check,
  Clock,
  MessageCircleMore,
  UserPlus,
  Users,
  X,
  Zap,
} from "lucide-react";
import { ChangeEvent, useEffect, useState } from "react";
import {
  socketSendUser,
  getSocket,
  socketTyping,
  socketStopTyping,
} from "@/lib/socket";
import { useLocale, useTranslations } from "next-intl";
import { useUser } from "@/hooks/useUserSocket";
import { Friend } from "@repo/types";
import { getInitials } from "@/services/initial.service";
import MessageList from "@/components/layout/MessageList";
import GifPicker from "@/components/layout/GifPicker";
import { useServer } from "@/hooks/useServerSocket";
import { authClient } from "@/lib/auth-client";
import { userService } from "@/services/callback/user.service";
import { friendService } from "@/services/callback/friend.service";
import { messageService } from "@/services/callback/message.service";
import { ConfigProvider, Dropdown } from "antd";
import UserProfile from "@/components/features/profile/UserProfile";
import { inter, rajdhani } from "./font";
import Image from "next/image";
import { handleChangeLocale } from "@/i18n/change-cookie";
import { useToast } from "@/providers/ToastProvider";

export default function Home() {
  const [selectFriend, setSelectFriend] = useState("all");
  const [identifier, setIdentifier] = useState("");
  const [receiverId, setReceiverId] = useState("");
  const [receiverName, setReceiverName] = useState("");
  const [userMessage, setUserMessage] = useState("");
  const [localId, setLocalId] = useState("");
  const [showGifPicker, setShowGifPicker] = useState(false);
  const [showUserProfile, setShowUserProfile] = useState(false);
  const { serverCounter } = useUser();
  const { historyPrivateMessage, setHistoryPrivateMessage } = useUser();
  const { userData } = useUser();
  const { friend, setFriend } = useUser();
  const { waitingFriend, setWaitingFriend } = useUser();
  const { pendingFriend, setPendingFriend } = useUser();
  const { setTypingUsers, typingUsers } = useUser();
  const { data: session } = authClient.useSession();
  const { onlineUsers } = useServer();
  const { push } = useToast();

  const t = useTranslations("dashBoard");
  const tContextMenu = useTranslations("contextMenu");
  const tGlobal = useTranslations("global");
  const locale = useLocale();

  function getDmRoomId(userA: string, userB: string) {
    return [userA, userB].sort().join("_");
  }

  useEffect(() => {
    if (!session) return;
    const fetcher = async () => {
      // Récupération des informations de l'utilisateur
      const res = await userService.getCurrentUser();
      setLocalId(res.id);
    };

    fetcher();
  }, [session]);

  useEffect(() => {
    if (!localId || !receiverId) return;

    const socket = getSocket();
    const dmRoomId = getDmRoomId(localId, receiverId);

    socket.emit("joinRoom", dmRoomId);

    return () => {
      socket.emit("leaveRoom", dmRoomId);
    };
  }, [localId, receiverId]);

  const handleFriendRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await friendService.sendFriendRequest(identifier);
      const targetUser = await userService.getUserByIdentifier(identifier);
      setWaitingFriend(await friendService.getWaitingFriendRequest());

      socketSendUser(targetUser.id, "user_send_notify");
      setIdentifier("");
      push({
        tag: "Succès",
        title: "Demande d'ami",
        desc: "Une demande d'ami à été envoyé avec succès",
        variant: "success",
        icon: <Users size={20} color="#00e676" />,
      });
    } catch (e) {
      push({
        tag: "Error",
        title: "Demande d'ami",
        desc: "La demande d'ami à échoué",
        variant: "error",
        icon: <Users size={20} color="#ff3d57" />,
      });
      console.error(e);
    }
  };

  const handleFriendAccept = async (
    e: React.MouseEvent<SVGSVGElement>,
    senderId: string,
  ) => {
    e.preventDefault();
    try {
      await friendService.acceptFriendRequest(senderId);
      setPendingFriend(await friendService.getPendingFriendRequest());
      setFriend(await friendService.getFriend());

      socketSendUser(senderId, "user_accept_notify");
      push({
        tag: "Succès",
        title: "Réponse ami",
        desc: "Vous avez accepté la demande d'ami",
        variant: "success",
        icon: <Users size={20} color="#00e676" />,
      });
    } catch (e) {
      push({
        tag: "Error",
        title: "Réponse ami",
        desc: "Une erreur est survenu veuillez contacter le support",
        variant: "error",
        icon: <Users size={20} color="#00e676" />,
      });
      console.error(e);
    }
  };

  const handleFriendDecline = async (
    e: React.MouseEvent<SVGSVGElement>,
    senderId: string,
  ) => {
    e.preventDefault();
    try {
      await friendService.declineFriendRequest(senderId);
      setPendingFriend(await friendService.getPendingFriendRequest());

      socketSendUser(senderId, "user_decline_notify");
      push({
        tag: "Succès",
        title: "Réponse ami",
        desc: "Vous avez décliné la demande d'ami",
        variant: "success",
        icon: <Users size={20} color="#00e676" />,
      });
    } catch (e) {
      push({
        tag: "Error",
        title: "Réponse ami",
        desc: "Une erreur est survenu veuillez contacter le support",
        variant: "error",
        icon: <Users size={20} color="#00e676" />,
      });
      console.error(e);
    }
  };

  const handleRemoveFriend = async (friendId: string) => {
    await friendService.removeFriend(friendId);
    socketSendUser(friendId, "user_remove_friend");
    setFriend(await friendService.getFriend());
    if (receiverId) {
      setReceiverId("");
      setReceiverName("");
    }
  };

  const handleShowPrivateChat = async (friendId: string) => {
    setReceiverId(friendId);
    const response = await userService.getUserById(friendId);
    setReceiverName(response.name);
    setHistoryPrivateMessage(await messageService.getPrivateMessages(friendId));
    socketStopTyping(friendId, userData?.id ?? "", "typing_stop");
    setTypingUsers([]);
  };

  const handleSendMessage = async (
    e: React.FormEvent<HTMLFormElement>,
    receiverId: string,
  ) => {
    e.preventDefault();
    await messageService.sendPrivateMessage(
      receiverId,
      userMessage,
      userData?.name ?? "",
    );
    setHistoryPrivateMessage(
      await messageService.getPrivateMessages(receiverId),
    );
    socketSendUser(receiverId, "user_private_message", {
      receiverId: userData?.id,
    });
    setUserMessage("");
  };

  const handleSelectGif = async (gifUrl: string) => {
    setShowGifPicker(false);
    if (!userData) return;
    try {
      await messageService.sendPrivateMessage(receiverId, gifUrl, receiverName);
      setHistoryPrivateMessage(
        await messageService.getPrivateMessages(receiverId),
      );
      socketSendUser(receiverId, "user_private_message", {
        receiverId: userData.id,
      });
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteMessage = async (messageId: string) => {
    await messageService.deletePrivateMessages(messageId);
    setHistoryPrivateMessage(
      await messageService.getPrivateMessages(receiverId),
    );

    socketSendUser(receiverId, "user_private_message_delete", {
      id: userData?.id,
    });
  };

  const handleTypingUser = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.value !== "") {
      socketTyping(
        receiverId,
        userData?.id ?? "",
        userData?.name ?? "",
        "typing_send",
      );
    } else {
      socketStopTyping(receiverId, userData?.id ?? "", "typing_stop");
    }
    setUserMessage(e.target.value);
  };

  return (
    <div className="flex">
      {showUserProfile && (
        <UserProfile onClose={() => setShowUserProfile(false)} />
      )}
      {/* Amis */}
      <div className="flex flex-col justify-between border border-[#353a5080] bg-[#1d2434] h-screen w-[18rem] border-[1px solid #353a5080]">
        <div className="border-b border-[#353a5088] mb-4 pt-4 pb-2 pl-4 pr-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center bg-[#895af633] rounded-xl w-8 h-8">
                <Users size={16} color="#895af6" />
              </div>
              <h1
                className={`${rajdhani.className} text-[#f2f5f8] uppercase tracking-[.05em] font-bold text-[1rem] leading-6 m-0`}
              >
                {t("dashboard-friend")}
              </h1>
            </div>
            <div
              className={`${inter.className} flex items-center justify-center w-max h-max font-semibold text-[#895af6] bg-[#895af633] rounded-full text-[.75rem] leading-4 pt-0.5 pb-0.5 pl-2 pr-2`}
            >
              {friend.length}
            </div>
          </div>
          <div className="flex bg-[#151823] p-1 rounded-xl gap-1">
            <button
              className={`${selectFriend === "all" ? "text-[#895af6] [box-shadow:0_1px_2px_0_rgb(0_0_0/.05)] bg-[#895af633]" : "text-[#8a94a8]"} ${inter.className} font-semibold text-[.75rem] leading-4 w-full h-max pt-1.5 pb-1.5 rounded-[.6rem] gap-1 cursor-pointer`}
              onClick={() => setSelectFriend("all")}
            >
              {t("dashboard-nav-all-friend")}
            </button>
            <button
              className={`flex items-center justify-center gap-1 ${selectFriend === "pending" ? "text-[#895af6] [box-shadow:0_1px_2px_0_rgb(0_0_0/.05)] bg-[#895af633]" : "text-[#8a94a8]"} ${inter.className} font-semibold text-[.75rem] leading-4 w-full h-max pt-1.5 pb-1.5 rounded-[.6rem] gap-1 cursor-pointer`}
              onClick={() => setSelectFriend("pending")}
            >
              {t("dashboard-nav-wait-friend")}
              {pendingFriend.length !== 0 && (
                <span className="flex items-center justify-center leading-none w-4 h-4 font-bold bg-[#f04cbacc] text-[white] text-[9px] rounded-[100%]">
                  {pendingFriend.length}
                </span>
              )}
            </button>
            <button
              className={`${selectFriend === "add" ? "text-[#895af6] [box-shadow:0_1px_2px_0_rgb(0_0_0/.05)] bg-[#895af633]" : "text-[#8a94a8]"} ${inter.className} font-semibold text-[.75rem] leading-4 w-full h-max pt-1.5 pb-1.5 rounded-[.6rem] gap-1 cursor-pointer`}
              onClick={() => setSelectFriend("add")}
            >
              + {t("dashboard-nav-add-friend")}
            </button>
          </div>
        </div>
        <div className="flex-1 pb-2 pl-4 pr-4">
          {selectFriend === "all" ? (
            <div
              className={`flex flex-col items-center gap-3 ${friend.length === 0 && "pt-10 pb-10"}`}
            >
              {friend.length === 0 ? (
                <>
                  <div className="flex items-center justify-center w-14 h-14 bg-[#262b40] rounded-2xl">
                    <UserPlus size={24} color="#8a94a8" />
                  </div>

                  <p
                    className={`${inter.className} text-[#8a94a8] text-[.875rem] leading-5 m-0`}
                  >
                    {t("dashboard-no-friend")}
                  </p>

                  <button
                    className={`${inter.className} text-[#895af6] text-[.75rem] leading-4 cursor-pointer normal-case m-0 p-0`}
                    onClick={() => setSelectFriend("add")}
                  >
                    {t("dashboard-redirect-friend")} →
                  </button>
                </>
              ) : (
                friend.map((frd: Friend, index) => (
                  <ConfigProvider
                    key={index}
                    theme={{
                      token: {
                        colorBgElevated: "#2f1c3d",
                        colorText: "white",
                        colorSplit: "rgba(121,121,121,0.3)",
                        controlItemBgHover: "#3e2550",
                      },
                    }}
                  >
                    <Dropdown
                      trigger={["contextMenu"]}
                      placement="bottomRight"
                      menu={{
                        items: [
                          {
                            key: "1",
                            label: tContextMenu("contextmenu-friend-remove"),
                            danger: true,
                            onClick: () => handleRemoveFriend(frd.id),
                          },
                        ],
                      }}
                    >
                      <button
                        onClick={() => handleShowPrivateChat(frd.id)}
                        className="flex items-center w-full gap-3 pt-2.5 pb-2.5 pl-3 pr-3 rounded-xl hover:bg-[#242c3f] cursor-pointer"
                      >
                        <div
                          className={`${rajdhani.className} flex items-center justify-center w-9 h-9 text-[#8a94a8] bg-[#303650] font-bold text-[0.875rem] leading-5 rounded-xl`}
                        >
                          {getInitials(frd.name)}
                        </div>

                        <div className="flex-1">
                          <p
                            className={`${inter.className} text-left font-semibold text-[#f2f5f8] text-[0.875rem] leading-5 m-0`}
                          >
                            {frd.name}
                          </p>
                          <p
                            className={`${inter.className} h-4 leading-4 text-left ${onlineUsers.includes(frd.id) ? "text-[#26d971]" : "text-[#8a94a8]"} text-[.75rem] m-0 whitespace-nowrap`}
                          >
                            {onlineUsers.includes(frd.id)
                              ? tGlobal("user-status-online")
                              : tGlobal("user-status-offline")}
                          </p>
                        </div>
                      </button>
                    </Dropdown>
                  </ConfigProvider>
                ))
              )}
            </div>
          ) : selectFriend === "pending" ? (
            <div
              className={`${inter.className} text-[#8a94a8] text-[.875rem] text-center leading-5 m-0 ${pendingFriend.length === 0 && waitingFriend.length === 0 && "pt-10 pb-10"}`}
            >
              {pendingFriend.length === 0 && waitingFriend.length === 0 ? (
                `${t("dashboard-no-wait-friend")}`
              ) : (
                <>
                  {pendingFriend.length > 0 && (
                    <>
                      <h1 className="text-[#8a94a8] text-left font-bold tracking-widest uppercase text-[0.75rem] leading-4 pb-2 pl-3 pr-3 m-0">
                        {t("dashboard-friend-receive-status")} - 1
                      </h1>
                      {pendingFriend.map((frd: Friend, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 pt-2.5 pb-2.5 pl-3 pr-3 rounded-xl hover:bg-[#242c3f]"
                        >
                          <div
                            className={`${rajdhani.className} flex items-center justify-center w-9 h-9 text-[#0ddff2] bg-[#0ddff233] font-bold text-[0.875rem] leading-5 rounded-xl border border-[#0ddff259]`}
                          >
                            {getInitials(frd.sender.name)}
                          </div>
                          <div className="flex-1">
                            <p
                              className={`${inter.className} text-left font-semibold text-[#f2f5f8] text-[0.875rem] leading-5 m-0`}
                            >
                              {frd.sender.name}
                            </p>
                            <p
                              className={`${inter.className} text-[#8a94a8] text-[0.75rem] leading-4 m-0 text-left`}
                            >
                              {t("dashboard-sent-friend")}
                            </p>
                          </div>
                          <div className="flex gap-1.5">
                            <Check
                              size={28}
                              onClick={(e) =>
                                handleFriendAccept(e, frd.sender.id)
                              }
                              className="p-1.5 text-[#26d971] bg-[#26d97133] rounded-[.6rem] cursor-pointer"
                            />
                            <X
                              size={28}
                              onClick={(e) =>
                                handleFriendDecline(e, frd.sender.id)
                              }
                              className="p-1.5 text-[#ec5555] bg-[#ec555526] rounded-[.6rem] cursor-pointer"
                            />
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                  {waitingFriend.length > 0 && (
                    <>
                      <h1 className="text-[#8a94a8] text-left font-bold tracking-widest uppercase text-[0.75rem] leading-4 pb-2 pl-3 pr-3 m-0">
                        {t("dashboard-friend-wait-status")} - 1
                      </h1>
                      {waitingFriend.map((frd: Friend, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 pt-2.5 pb-2.5 pl-3 pr-3 rounded-xl hover:bg-[#242c3f]"
                        >
                          <div
                            className={`${rajdhani.className} flex items-center justify-center w-9 h-9 text-[#8a94a8] bg-[#303650] font-bold text-[0.875rem] leading-5 rounded-xl`}
                          >
                            {getInitials(frd.receiver.name)}
                          </div>
                          <div className="flex-1">
                            <p
                              className={`${inter.className} text-left font-semibold text-[#f2f5f8] text-[0.875rem] leading-5 m-0`}
                            >
                              {frd.receiver.name}
                            </p>
                            <p
                              className={`${inter.className} text-[#8a94a8] text-[0.75rem] leading-4 m-0 text-left`}
                            >
                              {t("dashboard-waiting-friend")}...
                            </p>
                          </div>
                          <Clock size={16} />
                        </div>
                      ))}
                    </>
                  )}
                </>
              )}
            </div>
          ) : (
            selectFriend === "add" && (
              <div className="bg-[#262b40] p-4 border border-[#353a5080] rounded-2xl mb-4">
                <h1
                  className={`${rajdhani.className} text-[#f2f5f8] uppercase tracking-[.05em] font-bold text-[.875rem] leading-5 m-0 mb-1`}
                >
                  {t("dashboard-add-friend-title")}
                </h1>
                <p
                  className={`${inter.className} text-[#8a94a8] text-[.75rem] leading-4 m-0 mb-3`}
                >
                  {t("dashboard-add-friend-desc")}
                </p>
                <form onSubmit={handleFriendRequest}>
                  <input
                    type="text"
                    onChange={(e) => setIdentifier(e.target.value)}
                    value={identifier}
                    placeholder={t("dashboard-add-friend-placeholder")}
                    className={`${inter.className} w-full mb-2 bg-[#1f2333] text-[#f2f5f8] text-[.875rem] leading-5 pt-2 pb-2 pl-3 pr-3 border border-[#353a50] rounded-xl flex-1 focus:outline-none focus:ring-0 focus:border-[#895af6]`}
                  />
                  <button className="w-full [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)] [box-shadow:0_0_18px_hsl(258_90%_66%/.5),0_0_36px_hsl(258_90%_66%/.25)] bg-[#895af6] text-[white] font-semibold text-[.875rem] leading-5 pt-2 pb-2 pl-4 pr-4 rounded-xl cursor-pointer">
                    {t("dashboard-add-friend-button")}
                  </button>
                </form>
              </div>
            )
          )}
        </div>
        <div className="group flex items-center justify-between w-full h-14 pl-3 pr-3 border-t border-[#353a5080] bg-[#151823] border-t-[1px_solid_#353a5080] cursor-pointer">
          <div className="flex items-center gap-3">
            <div
              className={`flex ${rajdhani.className} relative items-center justify-center w-8 h-8 text-[#895af6] font-bold text-[.75rem] leading-4 bg-[linear-gradient(to_bottom_right,hsl(258_90%_66%/.4),hsl(185_90%_50%/.2))] border border-[#895af64d] rounded-xl`}
              onClick={() => setShowUserProfile(true)}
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
      {!receiverId ? (
        <>
          <div className="flex-1 flex flex-col items-center justify-center h-screen bg-[#151823] bg-[linear-gradient(rgba(99,102,241,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.05)_1px,transparent_1px)] bg-size-[28px_28px]">
            <div
              className={`flex ${inter.className} items-center gap-2 text-[#895af6] tracking-widest uppercase font-semibold text-[.75rem] leading-4 pt-1.5 pb-1.5 pl-4 pr-4 bg-[#895af61a] border border-[#895af640] rounded-full mb-5`}
            >
              <Zap size="14" />
              {t("dashboard-welcome")}, {userData?.name}
            </div>
            <h1
              className={`${rajdhani.className} mb-2 tracking-widest leading-none uppercase font-bold text-[3rem] text-[#f2f5f8]`}
            >
              {t("dashboard-slogan")}
            </h1>
            <p
              className={`${inter.className} text-[#8a94a8] text-[.875rem] leading-5 m-0`}
            >
              {t("dashboard-sub-slogan")}
            </p>
            <div className="flex gap-4 mt-6">
              <div
                className={`flex flex-col items-center gap-2 text-[#895af6] pt-5 pb-5 pl-8 pr-8 bg-[#895af61a] border border-[#895af640] rounded-2xl mb-5`}
              >
                <h1
                  className={`${rajdhani.className} font-bold text-[2.25rem] leading-10 uppercase m-0 p-0`}
                >
                  {friend.length}
                </h1>
                <p
                  className={`${inter.className} tracking-[.05em] uppercase text-[#8a94a8] text-[.75rem] leading-4 m-0 p-0`}
                >
                  {t("dashboard-friend")}
                </p>
              </div>
              <div
                className={`flex flex-col items-center gap-2 text-[#895af6] pt-5 pb-5 pl-8 pr-8 bg-[#0ddff21a] border border-[#0ddff233] rounded-2xl mb-5`}
              >
                <h1
                  className={`${rajdhani.className} font-bold text-[2.25rem] leading-10 uppercase m-0 p-0 text-[#0ddff2]`}
                >
                  {serverCounter}
                </h1>
                <p
                  className={`${inter.className} tracking-[.05em] uppercase text-[#8a94a8] text-[.75rem] leading-4 m-0 p-0`}
                >
                  {t("dashboard-server")}
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-1 flex-col h-screen bg-[#151823] pb-4">
          {/* HEADER */}
          <div className="flex items-center gap-3 mb-4 pl-4 pr-4 border-b border-[#353a50] w-full h-12 bg-[#1f2333]">
            <div
              className={`${rajdhani.className} flex items-center justify-center bg-[#895af633] border border-[#895af64d] text-[#895af6] font-bold text-[.75rem] leading-4 rounded-xl w-8 h-8`}
            >
              {getInitials(receiverName)}
            </div>

            <div
              className={`${inter.className} text-[#f2f5f8] font-semibold text-[.875rem] leading-5`}
            >
              {receiverName}
            </div>
            <p
              className={`${inter.className} ${onlineUsers.includes(receiverId) ? "text-[#26d971]" : "text-[#8a94a8]"} text-[.75rem]`}
            >
              {onlineUsers.includes(receiverId)
                ? tGlobal("user-status-online")
                : tGlobal("user-status-offline")}
            </p>
          </div>

          {/* ZONE MESSAGES */}
          <div className="flex flex-col flex-1 w-full overflow-y-auto min-h-0">
            {historyPrivateMessage.length === 0 ? (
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
                {historyPrivateMessage.map((prev) => (
                  <li key={prev.id}>
                    <MessageList
                      name={prev.name}
                      createdAt={prev.createdAt}
                      currentMessage={prev.message}
                      messageId={prev.id}
                      senderId={prev.senderId}
                      roomId={prev.receiverId}
                      isDM={true}
                      handleDeleteMessage={handleDeleteMessage}
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* INPUT */}
          <form
            className="w-full p-4"
            onSubmit={(e) => handleSendMessage(e, receiverId)}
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
                  placeholder={`${t("dashboard-placeholder-privateMessage")} ${receiverName}`}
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
      )}
    </div>
  );
}
