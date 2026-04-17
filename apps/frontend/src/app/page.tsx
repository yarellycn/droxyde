"use client";

import { Resizable } from "re-resizable";
import { Check, Plus, Users, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import UserPanel from "@/components/layout/UserPanel";
import ActionServer from "@/components/layout/ActionServer";
import {
  getSocket,
  socketSendUser,
  socketTypingStart,
  socketTypingStop,
} from "@/services/socket";
import { api } from "@/lib/axios";
import MessageList from "@/components/layout/MessageList";
import { useToast } from "@/components/ui/ToastContext";
import { useTranslations } from "next-intl";
import { useUser } from "@/hooks/useUserSocket";
import { Friend, Server, PrivateMessage } from "@repo/types";
import Image from "next/image";
import UserInfo from "@/components/layout/UserInfo";

export default function Home() {
  const [actionServer, setActionServer] = useState("");
  const [navbar, setNavbar] = useState("online");
  const [identifier, setIdentifier] = useState("");
  const [receiverId, setReceiverId] = useState("");
  const [userMessage, setUserMessage] = useState("");
  const [kickUser, setKickUser] = useState(false);
  const { userData } = useUser();
  const { serverList } = useUser();
  const { privateMessage, setPrivateMessage } = useUser();
  const { countNotify, setCountNotify } = useUser();
  const { friend, setFriend } = useUser();
  const { typingUsers } = useUser();
  const { addToast } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const url = `${pathname}?${searchParams.toString()}`;
  const t = useTranslations("Home");
  const [localId, setLocalId] = useState("");
  const dmRoomId = getDmRoomId(localId, receiverId);

  function getDmRoomId(userA: string, userB: string) {
    return [userA, userB].sort().join("_");
  }

  useEffect(() => {
    const fetcher = async () => {
      // Récupération des informations de l'utilisateur
      const res = await api.get("/me", { withCredentials: true });
      setLocalId(res.data.id);
    };

    fetcher();
  }, []);

  useEffect(() => {
    if (!localId || !receiverId) return;

    const socket = getSocket();
    const dmRoomId = getDmRoomId(localId, receiverId);

    console.log("JOIN DM ROOM:", dmRoomId);

    socket.emit("joinRoom", dmRoomId);

    return () => {
      socket.emit("leaveRoom", dmRoomId);
    };
  }, [localId, receiverId]);

  // Toaster/Alerte de notification d'erreur ou de succès pour les envois de demandes d'amis
  const handleFriendRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await api.post(
        "/users/send",
        { identifier: encodeURIComponent(identifier) },
        { withCredentials: true },
      );

      setIdentifier("");
      socketSendUser(userData?.id ?? "", "user_send_notify");

      addToast(t("friendRequestSuccess"), "success");
    } catch (e) {
      addToast(t("friendRequestError"), "error");
      console.error(e);
    }
  };

  // Accepte ou refuse une demande d'ami et notifie le sender du résultat avec le socket,
  // puis affiche une notification toast de succès ou d'erreur selon le résultat
  const handleFriendAccept = async (
    e: React.MouseEvent<HTMLButtonElement>,
    senderId: string,
    accept: boolean,
  ) => {
    e.preventDefault();
    try {
      await api.post(
        "/users/response",
        { senderId, accept },
        { withCredentials: true },
      );
      await api.delete(`/notify/${userData?.id}`, {
        withCredentials: true,
      });
      setCountNotify(countNotify - 1);
      socketSendUser(senderId, "user_accept_notify");
      socketSendUser(userData?.id ?? "", "user_accept_notify");

      if (accept) {
        addToast(t("friendRequestAccepted"), "success");
      } else {
        addToast(t("friendRequestDeclined"), "success");
      }
    } catch (e) {
      addToast(t("serverJoinSuccess"), "error");
      console.error(e);
    }
  };

  // Afficher la discussion avec un utilisateur
  const handleUserDiscussion = async (receiverId: string) => {
    const discussion = await api.get(`/messages/private/${receiverId}`, {
      withCredentials: true,
    });
    setPrivateMessage(discussion.data);
    setReceiverId(receiverId);
    setNavbar("discussion");
  };

  // Envoi des messages privés
  const handleSendPrivateMessage = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    if (!userData) return;
    if (userMessage === "") return;

    try {
      const userPrivateMessage = await api.post(
        "/messages/private",
        { receiverId: receiverId, message: userMessage, name: userData?.name },
        { withCredentials: true },
      );
      // Ajout du message dynamique au sender
      setPrivateMessage((prev) => [...prev, userPrivateMessage.data]);
      console.log("DATA: ", userPrivateMessage.data);

      // Envoi du message au receiver avec le socket
      socketSendUser(
        receiverId,
        "user_private_message",
        userPrivateMessage.data,
      );
      setUserMessage("");
    } catch (error) {
      console.error(t("messageSendError"), error);
    }
  };

  const handleTypingMessage = async (typingMessage: string) => {
    if (typingMessage.trim().length >= 1 && userMessage.trim().length === 0) {
      socketTypingStart(receiverId, userData?.id, userData?.name);
      socketSendUser(receiverId, "channel_load_typing_message", {
        name: userData?.name,
        userId: userData?.id,
      });
    } else if (
      typingMessage.trim().length === 0 &&
      userMessage.trim().length >= 1
    ) {
      socketTypingStop(receiverId, userData?.id);
      socketSendUser(receiverId, "channel_load_typing_message", {
        name: userData?.name,
        userId: userData?.id,
      });
    }
    setUserMessage(typingMessage);
  };

  useEffect(() => {
    const fetcherServer = async () => {
      // Charger la liste d'ami
      try {
        const friendList = await api.get("/users", {
          withCredentials: true,
        });
        setFriend(friendList.data.friends);
      } catch (error) {
        console.error(
          "Erreur lors de la récupération de la liste d'ami:",
          error,
        );
      }

      // Charger le nombre de notifications de type friend_request
      try {
        const res = await api.get("/notify/type/friend_request", {
          withCredentials: true,
        });
        setCountNotify(res.data.length);
      } catch (error) {
        console.error(
          "Erreur lors de la récupération des notifications:",
          error,
        );
      }

      // Vérification de l'url pour afficher la popup de kick
      if (url == "/?state=kick") {
        router.push("/");
        setKickUser(true);
      }
    };

    fetcherServer();
  }, [router, setCountNotify, setFriend, url]);

  // Pour gérer le beforeunload sur receiverId pour les messages privés
  // useEventSocket(
  //   receiverId || null,
  //   () => {}, // callback vide, on ne traite pas les messages ici
  //   userData,
  // );

  return (
    <div className="flex flex-col w-full h-screen bg-[#341f43]">
      {kickUser && (
        <>
          <div
            className="fixed inset-0 bg-black/60 z-40"
            onClick={() => setKickUser(false)}
          ></div>
          <section className="fixed top-2/4 left-2/4 -translate-x-1/2 -translate-y-1/2 z-999">
            <div className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
              <h1 className="text-red-700 text-[24px]">{t("kickass")}</h1>
              <p className="">{t("kickassEscape")}</p>
            </div>
          </section>
        </>
      )}
      {actionServer !== "" && (
        <ActionServer
          action={actionServer}
          onClose={() => setActionServer("")}
          onSwitch={(value: string) => setActionServer(value)}
        />
      )}
      <div className="w-full h-10 flex justify-center items-center text-white text-2xl">
        <p className="cursor-default">{t("header")}</p>
      </div>
      <div className="flex w-full flex-1">
        <Resizable
          defaultSize={{ width: 384 }}
          enable={{ right: true }}
          minWidth={290}
          maxWidth={384}
          className="h-full flex"
          style={{ zIndex: "10" }}
        >
          <ul className="w-17 h-full bg-[#341f43] text-white flex flex-col items-center">
            <li className="border-b-2 border-[rgba(121,121,121,0.2)]">
              <Image
                src="/logo.png"
                width={48}
                height={48}
                className="rounded-2xl cursor-pointer mb-3"
                alt="Logo"
              />
            </li>
            {(serverList ?? []).map((item: Server, index: number) => (
              <li key={item.id} className={index === 0 ? "mt-3" : ""}>
                <button onClick={() => router.push(`/server/${item.id}`)}>
                  <Image
                    src="/logo.png"
                    width={48}
                    height={48}
                    className="rounded-2xl aspect-square cursor-pointer mb-3"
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
          <div className="flex-1 bg-[#341f43] border-l border-t border-[rgba(121,121,121,0.2)] rounded-tl-xl overflow-hidden p-2.5">
            <div className="border-b border-[rgba(121,121,121,0.2)] pb-2.5 h-14">
              <button className="bg-[#3e2550] w-full h-full text-xl text-white rounded-xl cursor-pointer">
                {t("searchOrStart")}
              </button>
            </div>
            <div className="border-b border-[rgba(121,121,121,0.2)] h-15 pb-2.5">
              <button className="bg-[#3e2550] w-full h-full mt-3 mb-3 text-[22px] text-[rgb(224,224,224)] rounded-[10px] cursor-pointer flex items-center gap-4 pl-4">
                <Users size="22" /> {t("friends")}
              </button>
            </div>
            <div className="flex flex-col pt-2.5">
              <h2 className="flex items-center pl-3 justify-between text-[rgb(224,224,224)] text-[20px]">
                {t("header")}
                <Plus size="18" />
              </h2>
              <ul>
                {(friend ?? [])
                  .filter((item: Friend) => item.accept)
                  .map((frd: Friend, index: number) => (
                    <li
                      key={index}
                      onClick={() => handleUserDiscussion(frd.sender.id)}
                    >
                      <UserInfo name={frd.sender.name} />
                    </li>
                  ))}
              </ul>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full pl-2 pr-2 mb-2">
            <UserPanel />
          </div>
        </Resizable>
        <div className="flex-1 bg-[#3e2550] border-t border-r border-[rgba(121,121,121,0.2)] pb-2.5 pt-2.5 pr-6 pl-6">
          <div className="flex border-b border-[rgba(121,121,121,0.2)] pb-2.5 h-14 gap-4">
            <div className="flex items-center text-[22px] gap-2 text-[rgb(224,224,224)]">
              <Users size="22" /> {t("friends")}
            </div>
            <button
              onClick={() => setNavbar("online")}
              className={`text-[22px] gap-2 text-[rgb(224,224,224)] hover:bg-[#482b5c] ${navbar == "online" && "bg-[#754694]"} cursor-pointer pl-3 pr-3 rounded-xl`}
            >
              {t("online")}
            </button>
            <button className="text-[22px] gap-2 text-[rgb(224,224,224)] hover:bg-[#482b5c] cursor-pointer pl-3 pr-3 rounded-xl">
              {t("all")}
            </button>
            <div className="relative">
              {countNotify > 0 && (
                <span className="flex items-center justify-center text-white text-[14px] font-medium w-4 h-4 rounded-full bg-red-700 absolute right-0">
                  {countNotify}
                </span>
              )}
              <button
                onClick={() => setNavbar("add")}
                className={`text-[22px] h-full gap-2 text-white bg-[rgb(68,82,187)] hover:bg-[#4f5dce] font-medium ${navbar == "add" && "bg-[rgb(68,82,187,.3)] text-[rgb(93,112,255)]"} cursor-pointer pl-3 pr-3 rounded-xl`}
              >
                {t("add")}
              </button>
            </div>
          </div>
          <div className="relative h-[83vh] pb-2.5 overflow-y-auto">
            {navbar == "online" ? (
              <>
                <input
                  className="bg-[#2f1c3d] w-full h-12 mt-3 mb-3 text-[22px] text-[rgb(224,224,224)] rounded-[10px] flex items-center gap-4 pl-4 border border-[rgba(121,121,121,0.3)]"
                  placeholder={t("searchOrStart")}
                />
                <p className="text-[22px] text-white mt-6">{t("online")}- 24</p>
              </>
            ) : navbar == "add" ? (
              <>
                <h1 className="font-medium text-3xl text-white mt-4">
                  {" "}
                  {t("add")}
                </h1>
                <h2 className="text-white text-xl">{t("addaFriend")}</h2>
                <form onSubmit={handleFriendRequest}>
                  <input
                    onChange={(e) => setIdentifier(e.target.value)}
                    value={identifier}
                    className="bg-[#2f1c3d] w-full h-12 mt-3 mb-3 text-[18px] text-[rgb(224,224,224)] rounded-[10px] flex items-center gap-4 pl-4 border border-[rgba(121,121,121,0.3)]"
                    placeholder={t("addaFriend")}
                  />
                </form>
                <ul className="flex flex-col gap-4">
                  {(friend ?? [])
                    .filter((item: Friend) => !item.accept)
                    .map((frd: Friend, index: number) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 w-full hover:bg-[rgb(67,48,87)] rounded-lg p-1"
                      >
                        <span className="w-8 h-8 aspect-square rounded-full bg-red-500"></span>
                        <div className="flex items-center justify-between w-full">
                          <div className="flex flex-col">
                            <h1 className="text-[rgb(251,251,251)] text-[16px] font-medium">
                              {frd.sender.name}
                            </h1>
                            <span className="text-[rgb(167,168,177)] text-[12px]">
                              Invisible
                            </span>
                          </div>
                          <form className="flex gap-4">
                            <button
                              type="button"
                              className="flex items-center justify-center cursor-pointer text-[rgb(13,199,0)] bg-[rgb(0,0,0,.3)] hover:bg-[rgb(0,0,0,.6)] w-6 h-6 rounded-full"
                              onClick={(e) =>
                                handleFriendAccept(e, frd.sender.id, true)
                              }
                            >
                              <Check size="16" />
                            </button>
                            <button
                              type="button"
                              className="flex items-center justify-center cursor-pointer text-[rgb(199,0,0)] bg-[rgb(0,0,0,.3)] hover:bg-[rgb(0,0,0,.6)] w-6 h-6 rounded-full"
                              onClick={(e) =>
                                handleFriendAccept(e, frd.sender.id, false)
                              }
                            >
                              <X size="16" />
                            </button>
                          </form>
                        </div>
                      </li>
                    ))}
                </ul>
              </>
            ) : (
              navbar == "discussion" && (
                <>
                  <div>
                    <ul>
                      {(privateMessage ?? [])
                        .sort(
                          (a: PrivateMessage, b: PrivateMessage) =>
                            new Date(a.createdAt).getTime() -
                            new Date(b.createdAt).getTime(),
                        )
                        .map((frd: PrivateMessage, index: number) => (
                          // <li key={index}>
                          <li key={frd.id}>
                            <MessageList
                              currentMessage={frd.message}
                              date={frd.createdAt}
                              name={frd.name}
                              messageId={frd.id}
                              senderId={frd.senderId}
                              roomId={dmRoomId}
                              isDM={true}
                            />
                          </li>
                        ))}
                    </ul>
                  </div>
                </>
              )
            )}
          </div>
          {navbar == "discussion" && (
            <form
              onSubmit={(e) => handleSendPrivateMessage(e)}
              className="w-full border-t border-[rgba(121,121,121,0.2)] p-4 bg-[#3e2550]"
            >
              {(() => {
                const usersToShow = typingUsers.filter(
                  (u) => u.userId !== userData?.id,
                );

                if (usersToShow.length === 0) return null;

                return (
                  <div className="flex items-center">
                    <ul className="flex">
                      {usersToShow.map((user, index) => (
                        <li key={index} className="text-sm text-gray-400 mb-1">
                          {user.name}
                          {index < usersToShow.length - 1 && ", "}
                        </li>
                      ))}
                    </ul>

                    <p className="text-sm text-gray-400 mb-1">
                      &nbsp;est en train d&apos;écrire
                    </p>
                  </div>
                );
              })()}
              <input
                onChange={(e) => handleTypingMessage(e.target.value)}
                value={userMessage}
                className="w-full bg-[#2f1c3d] text-[rgb(224,224,224)] h-12 rounded-md pl-4 border border-[rgba(121,121,121,0.3)] outline-none focus:border-[#5865F2]"
                placeholder="Envoyer un message à user"
              />
            </form>
          )}
        </div>

        <div className="bg-[#45295b] w-86 h-full"></div>
      </div>
    </div>
  );
}
