import { api } from "../../api/axios";
import { ConfigProvider, Dropdown, MenuProps } from "antd";
import { Ellipsis } from "lucide-react";
import { useEffect, useState } from "react";
import Button from "../ui/Button";
import { socketSendUser } from "@/lib/socket";
import { useTranslations } from "next-intl";
import { useUser } from "@/hooks/useUserSocket";
import { getInitials } from "@/services/initial.service";
import { inter, rajdhani } from "@/app/font";
import { formattedDate } from "@/services/formattedDate.service";
import { useServer } from "@/hooks/useServerSocket";
import { messageService } from "@/services/callback/message.service";

export default function MessageList({
  currentMessage,
  name,
  createdAt,
  messageId,
  senderId,
  roomId,
  isDM,
  handleDeleteMessage,
}: {
  currentMessage: string;
  name: string;
  messageId: string;
  createdAt: string | Date;
  senderId: string;
  roomId: string;
  isDM: boolean;
  handleDeleteMessage: (messageId: string) => void;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedMessage, setEditedMessage] = useState("");
  const { setHistoryPrivateMessage } = useUser();
  const { setHistoryChannelMessage } = useServer();
  const { userData } = useUser();
  const t = useTranslations("messageList");

  useEffect(() => {
    setEditedMessage(currentMessage);
  }, [currentMessage]);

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
      onClick: () => handleDeleteMessage(messageId),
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
        await api.patch(
          `/messages/private/${messageId}`,
          { message: editedMessage },
          { withCredentials: true },
        );

        setHistoryPrivateMessage(
          await messageService.getPrivateMessages(roomId),
        );

        socketSendUser(roomId, "user_private_message_update", { id: senderId });
      } else {
        await api.patch(
          `/messages/${messageId}`,
          { message: editedMessage },
          { withCredentials: true },
        );
        setHistoryChannelMessage(
          await messageService.getChannelMessages(roomId),
        );
        socketSendUser(roomId, "channel_message_update", { id: roomId });
      }
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating server", error);
    }
  };

  function isGifUrl(message: string) {
    try {
      const url = new URL(message);
      return (
        url.hostname.includes("klipy") || /\.gif(\?|$)/i.test(url.pathname)
      );
    } catch {
      return false;
    }
  }

  return (
    <div className="flex group items-center w-full min-h-14 h-auto gap-3 pl-4 pr-3 hover:bg-[#242c3f] overflow-hidden">
      <div className="flex gap-3 p-2 rounded-lg w-full min-w-0">
        <div
          className={`flex ${rajdhani.className} relative items-center justify-center shrink-0 w-10 h-10 text-[#895af6] font-bold text-[.75rem] leading-4 bg-[linear-gradient(to_bottom_right,hsl(258_90%_66%/.4),hsl(185_90%_50%/.2))] border border-[#895af64d] rounded-xl`}
        >
          {getInitials(name)}
        </div>

        <div className="flex flex-col gap-1.5 min-w-0 overflow-hidden">
          <div className="flex items-center gap-2 min-w-0">
            <p
              className={`${inter.className} font-semibold truncate text-[.90rem] leading-4 m-0 text-[#f2f5f8]`}
            >
              {name}
            </p>
            <span className="text-[#8a94a8] shrink-0 text-[10px]">
              {formattedDate(new Date(createdAt))}
            </span>
          </div>

          {/**Message */}
          {isEditing ? (
            <div className="flex items-center">
              <textarea
                value={editedMessage}
                className={`${inter.className} p-1.5 text-[#f2f5f8] text-[.75rem] bg-[#262b40] w-full h-8 resize-none rounded-md border border-[#353a5099] focus:outline-none focus:ring-0 focus:border-[#895af6]`}
                onChange={(e) => setEditedMessage(e.target.value)}
              />
              <div>
                <div className="flex gap-2 mt-1 ml-6">
                  <Button
                    type="button"
                    variant="text"
                    onClick={handleSubmitEdit}
                  >
                    Enregistrer
                  </Button>
                  <Button
                    type="button"
                    variant="text"
                    onClick={handleCancelEdit}
                  >
                    Annuler
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <p
              className={`${inter.className} leading-4 overflow-hidden w-full text-[#f2f5f8] text-[.75rem] m-0 wrap-break-word max-w-full`}
            >
              {isGifUrl(currentMessage) ? (
                <img src={currentMessage} className="max-w-70 max-h-70" />
              ) : (
                <span>{currentMessage}</span>
              )}
            </p>
          )}
        </div>
      </div>
      {/** Dropdown */}
      <div
        className={`hidden ${senderId === userData?.id && "group-hover:block"}`}
      >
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
      </div>
    </div>
  );
}
