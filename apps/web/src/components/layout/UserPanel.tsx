"use client";

import { Headphones, HeadphoneOff, Settings, MicOff, Mic } from "lucide-react";
import ButtonSwitch from "../ui/ButtonSwitch";
import { useEffect, useState } from "react";
import Popup from "./Popup";
import { authClient } from "@/lib/auth-client";
import UserProfile from "../../features/UserProfile";

export default function UserPanel() {
  const [isSettingsActive, setIsSettingsActive] = useState(false);
  const [username, setUsername] = useState("");
  const { data: session } = authClient.useSession();

  useEffect(() => {
    if (session?.user) {
      setUsername(session.user.username || "");
    }
  }, [session]);

  const handleSettings = (state: boolean) => {
    setIsSettingsActive(state);
  };
  return (
    <>
      <div className="flex items-center gap-4 pl-1 pr-1 bg-(--container-background) h-14 text-[14px] rounded-md">
        <div className="flex items-center gap-2 w-full hover:bg-[rgb(77,56,100)] rounded-lg p-1 cursor-pointer">
          <span className="w-8 h-8 aspect-square rounded-full bg-red-500"></span>
          <div className="flex flex-col">
            <h1 className="text-[rgb(251,251,251)] text-[16px] font-medium">
              {username}
            </h1>
            <span className="text-[rgb(167,168,177)] text-[12px]">
              Invisible
            </span>
          </div>
        </div>

        <div className="flex gap-3 text-[rgb(235,235,235)]">
          <ButtonSwitch
            iconEnable={<Mic size="22" />}
            iconDisable={<MicOff size="22" />}
          />
          <ButtonSwitch
            iconEnable={<Headphones size="22" />}
            iconDisable={<HeadphoneOff size="22" />}
          />

          <p className="p-1.5 cursor-pointer hover:bg-[rgb(77,56,100)] rounded-lg" onClick={() => handleSettings(true)}>
            <Settings size={22} />
          </p>
        </div>
      </div>

      {isSettingsActive && (
        <Popup onClose={() => handleSettings(false)}>
          <UserProfile onClose={() => handleSettings(false)} />
        </Popup>
      )}
    </>
  );
}
