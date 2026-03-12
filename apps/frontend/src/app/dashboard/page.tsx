"use client";

import { Resizable } from "re-resizable";
import { Check, Plus, Users, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import UserPanel from "@/components/layout/UserPanel";
import ActionServer from "@/components/layout/ActionServer";
import UserComponent from "@/components/layout/User";
import {
  socketJoin,
  socketSendMessage,
  socketSendNotify,
} from "@/services/socket";
import { useNotifySocket } from "@/features/hooks/useNotifySocket";
import { api } from "@/lib/axios";
import MessageList from "@/components/layout/MessageList";
import { useChatSocket } from "@/features/hooks/useChatSocket";
import Texthelper from "@/components/ui/Texthelper";
import Image from "next/image";
import {
  User,
  Friend,
  Server,
  PrivateMessage,
  SocketNotifyMessage,
  SocketChatMessage,
} from "@/types";

export default function DashboardPage() {
  const [actionServer, setActionServer] = useState("");
  const [serverList, setServerList] = useState<Server[]>([]);
  const [navbar, setNavbar] = useState("online");
  const [identifier, setIdentifier] = useState("");
  const [friend, setFriend] = useState<Friend[]>([]);
  const [userId, setUserId] = useState("");
  const [userInfo, setUserInfo] = useState<User | null>(null);
  const [countNotify, setCountNotify] = useState(0);
  const [privateMessage, setPrivateMessage] = useState<PrivateMessage[]>([]);
  const [userMessage, setUserMessage] = useState("");
  const [receiverId, setReceiverId] = useState("");
  const router = useRouter();

  // Ecoute les notifications :
  // - friend_request notifie le receveur d'une demande d'ami et ajoute dynamiquement la demande
  // - friend_accept ajoute le receveur dans la liste d'ami du sender
  useNotifySocket(
    userId,
    useCallback(async (msg: SocketNotifyMessage) => {
      if (msg.flag === "friend_request" || msg.flag === "friend_accept") {
        if (msg.flag === "friend_request") {
          setCountNotify((prev) => prev + 1);
        }
        const friendList = await api.get("/users", {
          withCredentials: true,
        });
        setFriend(friendList.data.friends);
      }
    }, []),
  );

  // Mets à jour le join/leave des room au changement de userId
  useChatSocket(
    userId,
    useCallback((msg: SocketChatMessage) => {
      setPrivateMessage((prev) => [...prev, msg.data as PrivateMessage]);
    }, []),
  );

  // Toaster/Alerte de notification d'erreur ou de succès pour les envoies demandes d'amis
  const [friendRequestStatus, setFriendRequestStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  // Ajoute le sender dans une liste d'attente du receveur
  // Une fois ajouté, on récupère l'id du receveur et on lui envoie une notification

  const handleFriendRequest = async (e: React.FormEvent) => {
    e.preventDefault();

    setFriendRequestStatus({ type: null, message: "" });

    try {
      const result = await api.post(
        "/users/send",
        { identifier: encodeURIComponent(identifier) },
        { withCredentials: true },
      );

      setIdentifier("");
      socketSendNotify("friend_request", result.data.userId);

      setFriendRequestStatus({
        type: "success",
        message: "Demande d'ami envoyée avec succès.",
      });
    } catch (error) {
      setFriendRequestStatus({
        type: "error",
        message: `Aucun utilisateur trouvé avec cet identifiant: ${error}`,
      });
    }
  };

  const handleFriendAccept = async (
    e: React.MouseEvent<HTMLButtonElement>,
    senderId: string,
    accept: boolean,
  ) => {
    e.preventDefault();
    // Ajout du sender et du receveur dans les liste d'amis respectives
    // Suppression de la notification lié à la demande
    await api.post(
      "/users/response",
      { senderId: senderId, accept: accept },
      { withCredentials: true },
    );
    await api.delete(`/notify/${userId}`, {
      withCredentials: true,
    });
    setCountNotify((prev) => prev - 1);

    // Envoi des notifications aux sender et receiver
    socketSendNotify("friend_accept", senderId);
    socketSendNotify("friend_accept", userId);
  };

  // Afficher la discussion avec un utilisateur
  const handleUserDiscussion = async (frd: Friend) => {
    const res = await api.get(`/messages/private/${frd.sender.id}`, {
      withCredentials: true,
    });
    setPrivateMessage(res.data);
    setReceiverId(frd.sender.id);
    setNavbar("discussion");
  };

  // Envoi des messages privés
  const handleSendPrivateMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInfo) return;
    const userData = await api.post(
      "/messages/private",
      { receiverId: receiverId, message: userMessage, name: userInfo.name },
      { withCredentials: true },
    );

    // Ajout du message dynamique au sender
    setPrivateMessage((prev) => [...prev, userData.data as PrivateMessage]);

    // Envoi du message au receiver avec le socket
    socketSendMessage(userData.data, receiverId);
    setUserMessage("");
  };

  useEffect(() => {
    const fetcherServer = async () => {
      // Charger la liste des serveurs de l'utilisateur
      try {
        const res = await api.get("/servers", {
          withCredentials: true,
        });
        setServerList(res.data);
      } catch (error) {
        console.error("Erreur lors de la récupération des serveurs:", error);
      }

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

      // Charger le nombre de notification de demande d'amis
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

      // Récupération des informations de l'utilisateur
      const res = await api.get("/me", {
        withCredentials: true,
      });
      setUserInfo(res.data);
      socketJoin(res.data.id);
      setUserId(res.data.id);
    };

    fetcherServer();
  }, []);

  return (
    <div className="flex flex-col w-full h-screen bg-[#341f43]">
      {actionServer !== "" && (
        <ActionServer
          action={actionServer}
          onClose={() => setActionServer("")}
          onSwitch={(value: string) => setActionServer(value)}
        />
      )}
      <div className="w-full h-10 flex justify-center items-center text-white text-2xl">
        <p className="cursor-default">Messages privés</p>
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
                className="aspect-square w-12 h-12 rounded-2xl cursor-pointer mb-3"
                width={48}
                height={48}
                alt="Logo"
              />
            </li>
            {serverList.map((item, index) => (
              <li key={item.id} className={index === 0 ? "mt-3" : ""}>
                <button onClick={() => router.push(`/server/${item.id}`)}>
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
          <div className="flex-1 bg-[#341f43] border-l border-t border-[rgba(121,121,121,0.2)] rounded-tl-xl overflow-hidden p-2.5">
            <div className="border-b border-[rgba(121,121,121,0.2)] pb-2.5 h-14">
              <button className="bg-[#3e2550] w-full h-full text-xl text-white rounded-xl cursor-pointer">
                Recherche ou lance une conversation
              </button>
            </div>
            <div className="border-b border-[rgba(121,121,121,0.2)] h-15 pb-2.5">
              <button className="bg-[#3e2550] w-full h-full mt-3 mb-3 text-[22px] text-[rgb(224,224,224)] rounded-[10px] cursor-pointer flex items-center gap-4 pl-4">
                <Users size="22" /> Amis
              </button>
            </div>
            <div className="flex flex-col pt-2.5">
              <h2 className="flex items-center pl-3 justify-between text-[rgb(224,224,224)] text-[20px]">
                Messages privés <Plus size="18" />
              </h2>
              <ul>
                {friend
                  .filter((item) => item.accept)
                  .map((frd, index) => (
                    <li key={index} onClick={() => handleUserDiscussion(frd)}>
                      <UserComponent name={frd.sender.name} />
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
              <Users size="22" /> Amis
            </div>
            <button
              onClick={() => setNavbar("online")}
              className={`text-[22px] gap-2 text-[rgb(224,224,224)] hover:bg-[#482b5c] ${navbar == "online" && "bg-[#754694]"} cursor-pointer pl-3 pr-3 rounded-xl`}
            >
              En ligne
            </button>
            <button className="text-[22px] gap-2 text-[rgb(224,224,224)] hover:bg-[#482b5c] cursor-pointer pl-3 pr-3 rounded-xl">
              Tous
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
                Ajouter
              </button>
            </div>
          </div>
          <div className="relative h-[83vh] pb-2.5">
            {navbar == "online" ? (
              <>
                <input
                  className="bg-[#2f1c3d] w-full h-12 mt-3 mb-3 text-[22px] text-[rgb(224,224,224)] rounded-[10px] flex items-center gap-4 pl-4 border border-[rgba(121,121,121,0.3)]"
                  placeholder="Recherche"
                />
                <p className="text-[22px] text-white mt-6">En ligne - 24</p>
              </>
            ) : navbar == "add" ? (
              <>
                <h1 className="font-medium text-3xl text-white mt-4">
                  Ajouter
                </h1>
                <h2 className="text-white text-xl">
                  Tu peux ajouter des amis grâce à leurs noms d&apos;utilisateur
                  Discord.
                </h2>
                <form onSubmit={handleFriendRequest}>
                  <input
                    onChange={(e) => setIdentifier(e.target.value)}
                    value={identifier}
                    className="bg-[#2f1c3d] w-full h-12 mt-3 mb-3 text-[18px] text-[rgb(224,224,224)] rounded-[10px] flex items-center gap-4 pl-4 border border-[rgba(121,121,121,0.3)]"
                    placeholder="Tu peux ajouter des amis grâce à leurs noms d'utilisateur Droxyde."
                  />
                  {friendRequestStatus.type && (
                    <div className="mt-1">
                      <Texthelper
                        type={friendRequestStatus.type}
                        message={friendRequestStatus.message}
                      />
                    </div>
                  )}
                </form>
                <ul className="flex flex-col gap-4">
                  {friend
                    .filter((item) => !item.accept)
                    .map((frd, index) => (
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
                  <form
                    onSubmit={handleSendPrivateMessage}
                    className="absolute bottom-[-4%] w-full border-t border-[rgba(121,121,121,0.2)] p-4 bg-[#3e2550]"
                  >
                    <input
                      onChange={(e) => setUserMessage(e.target.value)}
                      value={userMessage}
                      className="w-full bg-[#2f1c3d] text-[rgb(224,224,224)] h-12 rounded-md pl-4 border border-[rgba(121,121,121,0.3)] outline-none focus:border-[#5865F2]"
                      placeholder="Envoyer un message dans #general"
                    />
                  </form>
                  <ul>
                    {privateMessage
                      .sort((frd1, frd2) =>
                        frd1.createdAt > frd2.createdAt ? 1 : -1,
                      )
                      .map((frd, index) => (
                        <li key={index}>
                          <MessageList
                            currentMessage={frd.message}
                            date={frd.createdAt as string}
                            name={frd.name}
                            messageId={frd.id}
                          />
                        </li>
                      ))}
                  </ul>
                </>
              )
            )}
          </div>
        </div>

        <div className="bg-[#45295b] w-86 h-full"></div>
      </div>
    </div>
  );
}
