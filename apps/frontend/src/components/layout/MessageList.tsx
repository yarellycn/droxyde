import { api } from "@/lib/axios";
import { Ellipsis } from "lucide-react";
import { useEffect, useState } from "react";

export default function MessageList({
  currentMessage,
  name,
  date,
  messageId,
}: {
  currentMessage: string;
  name: string;
  date: string | Date;
  messageId: string;
}) {
  const dateObj = new Date(date);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setMessage(currentMessage);
  }, [currentMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!message) {
      console.error("Le message ne peut pas être vide.");
      return;
    }

    try {
      await api.patch(
        `/messages/private/${messageId}`,
        { message: message },
        { withCredentials: true },
      );

      (console.log(messageId), setIsEditing(false));
    } catch (error) {
      console.error("Error updating server", error);
    }
  };

  /** Function that settles the message as it was before trying to edit it and settles the isEditing boolean as false */
  const handleCancelEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(currentMessage);
    setIsEditing(false);
  };

  return (
    <div className="pl-6 pr-6 pt-2 overflow-hidden">
      <div className="overflow-hidden">
        <div className="flex gap-3 hover:bg-[#482b5c] p-2 rounded-lg overflow-hidden">
          <img src="/logo.png" className="w-10 h-10 rounded-full" alt="image" />
          <div className="overflow-hidden">
            <div className="text-white font-bold text-[18px] -mb-1">
              {name}{" "}
              <span className="text-sm text-gray-400 font-normal ml-1">{`${dateObj.getHours().toString().padStart(2, "0")}:${dateObj.getMinutes().toString().padStart(2, "0")}`}</span>
            </div>
            <input
              type="text"
              value={message}
              className="text-[rgb(224,224,224)] text-[16px] overflow-hidden wrap-break-word whitespace-normal"
              disabled={!isEditing}
              onChange={(e) => setMessage(e.target.value)}
            />
            {isEditing && (
              <button
                className="hover:cursor-pointer bg-white"
                onClick={handleSubmit}
              >
                Enregistrer
              </button>
            )}
            {isEditing && (
              <button
                className="hover:cursor-pointer bg-white"
                onClick={handleCancelEdit}
              >
                Annuler
              </button>
            )}
          </div>
          <button
            className="hover:cursor-pointer bg-white"
            onClick={() => setIsEditing(true)}
          >
            {/* <Ellipsis/> */}Edit
          </button>
        </div>
      </div>
    </div>
  );
}
