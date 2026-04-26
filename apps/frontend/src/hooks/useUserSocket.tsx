"use client";

import { api } from "../api/axios";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useEventSocket } from "./useEventSocket";
import {
  CouterNotify,
  Friend,
  PrivateMessage,
  Server,
  SocketMsgType,
  SocketTypes,
  SocketUserType,
  TypingUser,
  User,
  UserContextType,
} from "@repo/types";
import {
  getSocket,
  socketJoin,
  socketSendUser,
  socketUserOnline,
} from "@/lib/socket";
import { type Socket } from "socket.io-client";
import { friendService } from "@/services/callback/friend.service";
import { serverService } from "@/services/callback/server.service";
import { messageService } from "@/services/callback/message.service";
import { userService } from "@/services/callback/user.service";

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: PropsWithChildren) => {
  const [serverList, setServerList] = useState<Server[]>([]);
  const [privateMessage, setPrivateMessage] = useState<PrivateMessage[]>([]);
  const [userData, setUserData] = useState<User>();
  const [socket] = useState<Socket | null>(getSocket());
  const [friend, setFriend] = useState<Friend[]>([]);
  const [waitingFriend, setWaitingFriend] = useState<Friend[]>([]);
  const [pendingFriend, setPendingFriend] = useState<Friend[]>([]);
  const [serverCounter, setServerCounter] = useState(0);
  const [typingUsers, setTypingUsers] = useState<TypingUser[]>([]);
  const [receiverId, setReceiverId] = useState("");
  const [receiverName, setReceiverName] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const [historyPrivateMessage, setHistoryPrivateMessage] = useState<
    PrivateMessage[]
  >([]);
  const [countNotify, setCountNotify] = useState<CouterNotify[]>([
    {
      waiting: 0,
    },
  ]);

  useEffect(() => {
    const fetcherServer = async () => {
      try {
        setWaitingFriend(await friendService.getWaitingFriendRequest());
        setPendingFriend(await friendService.getPendingFriendRequest());
        setFriend(await friendService.getFriend());
        const servers = await serverService.getUserServers();
        setServerList(servers);
        setServerCounter(servers.length);

        const pending = await friendService.getPendingFriendRequest();
        setCountNotify([
          {
            waiting: pending.length,
          },
        ]);

        // Récupération des infos de l'utilisateur
        const user = await api.get("/me", { withCredentials: true });
        setUserData(user.data);
        socketJoin(user.data.id);
        socketUserOnline(user.data.id);
      } catch (error) {
        console.error("Failed to fetch initial user data:", error);
      }
    };
    fetcherServer();
  }, []);

  useEventSocket(
    userData?.id ?? null,
    useCallback(
      async (el: SocketTypes<SocketUserType>) => {
        switch (el.flag) {
          case "user_kick": {
            await serverService.leaveServer(el.data.id);
            setServerList(await serverService.getUserServers());
            if (pathname === `/server/${el.data.id}`) {
              router.push("/");
            }
            socketSendUser(el.data.id, "server_update_user");
            break;
          }

          case "user_private_message": {
            setHistoryPrivateMessage(
              await messageService.getPrivateMessages(el.data.receiverId),
            );
            break;
          }

          case "user_private_message_update": {
            setHistoryPrivateMessage(
              await messageService.getPrivateMessages(el.data.id),
            );
            break;
          }

          case "user_private_message_delete": {
            setHistoryPrivateMessage(
              await messageService.getPrivateMessages(el.data.id),
            );
            break;
          }

          case "user_send_notify": {
            setPendingFriend(await friendService.getPendingFriendRequest());
            break;
          }

          case "user_accept_notify": {
            setWaitingFriend(await friendService.getWaitingFriendRequest());
            setFriend(await friendService.getFriend());
            break;
          }

          case "user_decline_notify": {
            setWaitingFriend(await friendService.getWaitingFriendRequest());
            break;
          }

          case "user_remove_friend": {
            setFriend(await friendService.getFriend());
            if (receiverId) {
              setReceiverId("");
              setReceiverName("");
            }
            break;
          }

          case "typing_send": {
            setTypingUsers((prev) => [...prev, el.data]);
            break;
          }

          case "typing_stop": {
            setTypingUsers((prev) =>
              prev.filter((prv) => prv.userId !== el.data.userId),
            );
          }
        }
      },
      [pathname, receiverId, router],
    ),
    userData,
  );

  useEventSocket(
    "global-server",
    useCallback(
      async (el: SocketMsgType) => {
        switch (el.flag) {
          case "server_delete": {
            setServerList(await serverService.getUserServers());
            if (pathname === `/server/${el.data.id}`) {
              router.push("/");
            }
            break;
          }

          case "global_update_userData": {
            setUserData(await userService.getCurrentUser());
          }
        }
      },
      [pathname, router],
    ),
  );

  return (
    <UserContext.Provider
      value={{
        socket,
        userData,
        setUserData,
        privateMessage,
        setPrivateMessage,
        countNotify,
        setCountNotify,
        waitingFriend,
        setWaitingFriend,
        historyPrivateMessage,
        setHistoryPrivateMessage,
        pendingFriend,
        setPendingFriend,
        friend,
        setFriend,
        serverList,
        setServerList,
        serverCounter,
        setServerCounter,
        typingUsers,
        setTypingUsers,
        setReceiverId,
        receiverId,
        setReceiverName,
        receiverName,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within a UserProvider");
  return context;
};
