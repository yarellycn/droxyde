import { api } from "@/lib/axios";
import { ConfigProvider, Dropdown, MenuProps } from "antd";
import { Ellipsis } from "lucide-react";
import { useEffect, useState } from "react";
import Button from "../ui/Button";
import { socketSendUser } from "@/services/socket";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useUser } from "@/hooks/useUserSocket";
import { set } from "zod";
import { useServer } from "@/hooks/useServerSocket";

export default function MessageList({
  currentMessage,
  name,
  date,
  messageId,
  senderId,
  roomId,
  isDM,
}: {
  currentMessage: string;
  name?: string;
  date: string | Date;
  messageId: string;
  senderId: string;
  roomId: string;
  isDM: boolean;
}) {
  const dateObj = new Date(date);
  const [isEditing, setIsEditing] = useState(false);
  const [editedMessage, setEditedMessage] = useState("");
  const [localId, setLocalId] = useState("");
  const t = useTranslations("messageList");
  const { setPrivateMessage } = useUser();
  const { setMessage } = useServer();

  useEffect(() => {
    setEditedMessage(currentMessage);
  }, [currentMessage]);

  useEffect(() => {
    const fetcher = async () => {
      // Récupération des informations de l'utilisateur
      const res = await api.get("/me", { withCredentials: true });
      setLocalId(res.data.id);
    };

    fetcher();
  }, []);

  const isMessageFromLocalUser = localId === senderId;

  const items: MenuProps["items"] = [
    {
      key: "1",
      label: t("modifyMessage"),
      onClick: () => setIsEditing(true),
    },
    {
      type: "divider",
    },
    {
      key: "2",
      label: t("deleteMessage"),
      danger: true,
      onClick: () => handleDelete(),
    },
  ];

  /** Fonction qui rétablit le message dans son état initial avant toute tentative de modification et définit la variable boolean isEditing à faux. */
  const handleCancelEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEditedMessage(currentMessage);
    setIsEditing(false);
  };

  /** Fonction qui modifie un message envoyé précemment */
  const handleSubmitEdit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!editedMessage) {
      console.error("Le message ne peut pas être vide.");
      return;
    }

    try {
      if (isDM) {
        const updatedPrivateMessage = await api.patch(
          `/messages/private/${messageId}`,
          { message: editedMessage },
          { withCredentials: true },
        );

        // setPrivateMessage((prev) =>
        //   prev.map((msg) =>
        //     msg.id === messageId ? updatedPrivateMessage.data : msg,
        //   ),
        // );
        socketSendUser(
          roomId,
          "user_private_message_update",
          updatedPrivateMessage.data,
        );
        socketSendUser(
          senderId,
          "user_private_message_update",
          updatedPrivateMessage.data,
        );
      } else {
        const updatedChannelMessage = await api.patch(
          `/messages/${messageId}`,
          { message: editedMessage },
          { withCredentials: true },
        );
        // setMessage((prev) =>
        //   prev.map((msg) =>
        //     msg.id === messageId ? updatedChannelMessage.data : msg,
        //   ),
        // );
        socketSendUser(
          roomId,
          "channel_message_update",
          updatedChannelMessage.data,
        );
        socketSendUser(
          senderId,
          "channel_message_update",
          updatedChannelMessage.data,
        );
      }
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating server", error);
    }
  };

  /** Fonction qui supprime un message envoyé précemment */
  const handleDelete = async () => {
    try {
      if (isDM) {
        await api.delete(`/messages/private/${messageId}`, {
          withCredentials: true,
        });
        socketSendUser(roomId, "user_private_message_delete", {
          id: messageId,
        });
        socketSendUser(senderId, "user_private_message_delete", {
          id: messageId,
        });
      } else {
        await api.delete(`/messages/${messageId}`, { withCredentials: true });
        socketSendUser(roomId, "channel_message_delete", { id: messageId });
      }
    } catch (error) {
      console.error("Error deleting message", error);
    }
  };

  return (
    <div className="pl-6 pr-6 pt-2">
      <div className="flex gap-3 hover:bg-[#482b5c] p-2 rounded-lg">
        <Image
          src="/logo.png"
          width={48}
          height={48}
          style={{ width: "48px", height: "48px" }}
          className="rounded-2xl aspect-square cursor-pointer mb-3"
          alt="Logo"
        />
        <div className="flex flex-col flex-1 min-w-0">
          {/** Header */}
          <div className="text-white font-bold text-[18px] -mb-1">
            {name}
            <span className="text-sm text-gray-400 font-normal ml-1">
              {`${dateObj.getHours().toString().padStart(2, "0")}:${dateObj.getMinutes().toString().padStart(2, "0")}`}
            </span>
          </div>

          {/**Message */}
          {isEditing ? (
            <textarea
              // type="text"
              value={editedMessage}
              className="text-[rgb(224,224,224)] text-[16px] break-all whitespace-normal mt-2 pt-4 pb-4 pr-2 pl-2 bg-[#341f43] rounded-xl focus:outline-none border-2 border-[rgba(121,121,121,0.3)] resize-none"
              disabled={!isEditing}
              onChange={(e) => setEditedMessage(e.target.value)}
            />
          ) : (
            <p className="text-[rgb(224,224,224)] text-[16px] break-all whitespace-normal">
              {editedMessage}
            </p>
          )}

          {/**Boutons en edition*/}
          {isEditing && (
            <div className="flex gap-2 mt-1 ml-6">
              <Button type="button" variant="text" onClick={handleSubmitEdit}>
                Enregistrer
              </Button>
              <Button type="button" variant="text" onClick={handleCancelEdit}>
                Annuler
              </Button>
            </div>
          )}
        </div>

        {/** Dropdown */}
        {isMessageFromLocalUser && (
          <ConfigProvider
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
              menu={{ items }}
              trigger={["click"]}
              placement="bottomRight"
            >
              <Ellipsis className="text-white cursor-pointer" />
            </Dropdown>
          </ConfigProvider>
        )}
      </div>
    </div>
  );
}
