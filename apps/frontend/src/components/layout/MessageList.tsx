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
import { reactionService } from "@/services/reaction.service";
import { Reaction } from "@repo/types";

const EMOJIS = ["👍", "❤️", "😂", "😮", "😢", "🔥"];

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
  const [reactions, setReactions] = useState<Reaction[]>([]);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  useEffect(() => {
    setEditedMessage(currentMessage);
  }, [currentMessage]);

  useEffect(() => {
    const fetchReactions = async () => {
      const data = isDM
        ? await reactionService.getPrivateReactions(messageId)
        : await reactionService.getReactions(messageId);
      setReactions(data);
    };
    fetchReactions();
  }, [messageId, isDM]);

  const handleReaction = async (emoji: string) => {
    const alreadyReacted = reactions.some(
      (r) => r.emoji === emoji && r.userId === userData?.id,
    );

    if (isDM) {
      if (alreadyReacted) {
        await reactionService.removePrivateReaction(messageId, emoji);
      } else {
        await reactionService.addPrivateReaction(messageId, emoji);
      }
      const updated = await reactionService.getPrivateReactions(messageId);
      setReactions(updated);
    } else {
      if (alreadyReacted) {
        await reactionService.removeReaction(messageId, emoji);
      } else {
        await reactionService.addReaction(messageId, emoji);
      }
      const updated = await reactionService.getReactions(messageId);
      setReactions(updated);
    }

    setShowEmojiPicker(false);
  };

  const groupedReactions = EMOJIS.map((emoji) => ({
    emoji,
    count: reactions.filter((r) => r.emoji === emoji).length,
    reacted: reactions.some(
      (r) => r.emoji === emoji && r.userId === userData?.id,
    ),
  })).filter((r) => r.count > 0);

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
    <div className="flex group items-start w-full min-h-14 h-auto gap-3 pl-4 pr-3 hover:bg-[#242c3f] relative">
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
          {/* Réactions affichées sous le message */}
          {groupedReactions.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1">
              {groupedReactions.map(({ emoji, count, reacted }) => (
                <button
                  key={emoji}
                  onClick={() => handleReaction(emoji)}
                  className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs border cursor-pointer ${
                    reacted
                      ? "bg-[#895af633] border-[#895af6] text-[#895af6]"
                      : "bg-[#262b40] border-[#353a50] text-[#8a94a8]"
                  }`}
                >
                  {emoji} {count}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      {/* Boutons d'action au hover */}
      <div className="hidden group-hover:flex items-center gap-1 pt-2 shrink-0">
        {/* Bouton emoji */}
        <div className="relative">
          <button
            onClick={() => setShowEmojiPicker((v) => !v)}
            className="text-[#8a94a8] hover:text-white cursor-pointer text-lg"
          >
            😊
          </button>
          {showEmojiPicker && (
            <div className="absolute bottom-8 right-0 bg-[#2f1c3d] border border-[#353a50] rounded-xl p-2 flex gap-1 z-50">
              {EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => handleReaction(emoji)}
                  className="text-xl hover:scale-125 transition-transform cursor-pointer"
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Bouton ... pour modifier/supprimer (seulement pour l'auteur) */}
        {senderId === userData?.id && (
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
