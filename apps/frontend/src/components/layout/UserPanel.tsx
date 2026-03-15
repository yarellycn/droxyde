"use client";

import { Headphones, HeadphoneOff, Settings, MicOff, Mic } from "lucide-react";
import { useEffect, useState } from "react";
import UserProfile from "../../features/profile/UserProfile";
import ButtonSwitch from "../ui/ButtonSwitch";
import Popup from "../ui/Popup";
import axios from "axios";

export default function UserPanel() {
  const [isSettingsActive, setIsSettingsActive] = useState(false);
  const [username, setUsername] = useState("");
  const [hiddenState, setHiddenState] = useState(false);
  const [identifier, setIdentifier] = useState("");

  useEffect(() => {
    const fetcher = async () => {

      // Récupération des informations de l'utilisateur
      const res = await axios.get("http://localhost:3001/me", { withCredentials: true });
      setUsername(res.data.name);
      setIdentifier(res.data.userIdentifier)
    }
    
    fetcher();
  }, []);

  const handleSettings = (state: boolean) => {
    setIsSettingsActive(state);
  };
  return (
    <>
      <div 
        className="flex items-center gap-4 pl-1 pr-1 bg-(--container-background) h-14 text-[14px] rounded-md"
        onMouseEnter={() => setHiddenState(true)}
        onMouseLeave={() => setHiddenState(false)}
      >
        <div className="flex items-center gap-2 w-full hover:bg-[rgb(77,56,100)] rounded-lg p-1 cursor-pointer">
          <span className="w-8 h-8 aspect-square rounded-full bg-red-500"></span>
          <div className="flex flex-col">
            <h1 className="text-[rgb(251,251,251)] text-[16px] font-medium">
              {username}
            </h1>
            <div className="flex flex-col h-4 overflow-hidden text-[rgb(167,168,177)] text-[14px]">
              {hiddenState ?
                <span>{identifier}</span>
              :
                <span>Invisible</span>
              }
            </div>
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
