"use client";

import Input from "../../components/ui/Input";
import { useEffect, useState } from "react";
import { api } from "../../../api/axios";
import { useToast } from "@/components/ui/ToastContext";
import { useTranslations } from "next-intl";
import RoleSorter from "@/components/layout/SortableItem";
import { BanUser, Role, RolePriority } from "@repo/types";
import { useServer } from "@/hooks/useServerSocket";
import { socketSendUser } from "@/lib/socket";
import {
  Ban,
  Gamepad2,
  Plus,
  Shield,
  Trash,
  Trash2,
  User,
  X,
} from "lucide-react";
import { inter, rajdhani } from "@/app/font";
import { serverService } from "@/services/server.service";
import { useUser } from "@/hooks/useUserSocket";

export default function ServerProfile({
  close,
  serverId,
}: {
  close: () => void;
  serverId: string;
}) {
  const [selectOption, setSelectOption] = useState("profil");
  const [serverName, setServerName] = useState("");
  const [roleName, setRoleName] = useState("");
  const { addToast } = useToast();
  const { setServerList } = useUser();
  const t = useTranslations("toastMessages");

  const handleUpdateServerName = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    await serverService.updateServerData(serverId, {
      name: serverName,
    });

    setServerList(await serverService.getUserServers());
    setServerName("");
  };

  return (
    <>
      <div className="fixed inset-0 bg-[#1b1e2dcc] backdrop-blur-xs flex items-center justify-center z-50">
        <div className="max-w-2xl overflow-hidden h-[90vh] w-full border border-[#895af673] bg-[#1d2434] rounded-[.6rem] mb-6">
          <div className="flex justify-between items-center border-b border-[#353a50] px-4 py-6">
            <h1
              className={`${rajdhani.className} uppercase tracking-[.05em] font-bold text-[1.25rem] leading-7 m-0 text-[#f2f5f8]`}
            >
              Configuration
            </h1>
            <X size={20} color="#8a94a8" cursor={"pointer"} onClick={close} />
          </div>

          <div className="flex h-full">
            <div className="w-44 h-full p-2 bg-[#0d1017] border-r border-[#353a50]">
              <ul className="flex flex-col gap-1">
                <li
                  onClick={() => setSelectOption("profil")}
                  className={`${inter.className} flex items-center gap-2 text-[#8a94a8] ${selectOption !== "profil" && "hover:text-[#f2f5f8] hover:bg-[#161b27]"} ${selectOption == "profil" && "text-[#895af6] bg-[#895af633]"} font-semibold text-[.875rem] leading-5 text-left py-2 px-3 cursor-pointer rounded-lg`}
                >
                  <User size={16} /> Profil
                </li>
                <li
                  onClick={() => setSelectOption("role")}
                  className={`${inter.className} flex items-center gap-2 text-[#8a94a8] ${selectOption !== "role" && "hover:text-[#f2f5f8] hover:bg-[#161b27]"} ${selectOption == "role" && "text-[#895af6] bg-[#895af633]"} font-semibold text-[.875rem] leading-5 text-left py-2 px-3 cursor-pointer rounded-lg`}
                >
                  <Shield size={16} /> Rôles
                </li>
                <li
                  onClick={() => setSelectOption("ban")}
                  className={`${inter.className} flex items-center gap-2 text-[#8a94a8] ${selectOption !== "ban" && "hover:text-[#f2f5f8] hover:bg-[#161b27]"} ${selectOption == "ban" && "text-[#895af6] bg-[#895af633]"} font-semibold text-[.875rem] leading-5 text-left py-2 px-3 cursor-pointer rounded-lg`}
                >
                  <Ban size={16} /> Blacklist
                </li>
              </ul>
            </div>
            <div className="flex-1 p-6">
              {selectOption === "profil" ? (
                <form onSubmit={(e) => handleUpdateServerName(e)}>
                  <label
                    className={`${inter.className} text-[#8a94a8] mb-2 tracking-[.05em] uppercase font-semibold text-[.75rem] leading-4`}
                  >
                    Nom du serveur *
                  </label>
                  <input
                    value={serverName}
                    onChange={(e) => setServerName(e.target.value)}
                    type="text"
                    className={`${inter.className} w-full mb-2 bg-[#262b40] text-[#f2f5f8] text-[.875rem] leading-5 pt-3 pb-3 pl-4 pr-4 border border-[#353a50] rounded-xl flex-1 focus:outline-none focus:ring-0 focus:border-[#895af6]`}
                  />

                  <label
                    className={`${inter.className} text-[#8a94a8] tracking-[.05em] uppercase font-semibold text-[.75rem] leading-4 mb-2`}
                  >
                    Description
                  </label>
                  <textarea
                    className={`${inter.className} w-full h-24 resize-none mb-2 bg-[#262b40] text-[#f2f5f8] text-[.875rem] leading-5 pt-3 pb-3 pl-4 pr-4 border border-[#353a50] rounded-xl focus:outline-none focus:ring-0 focus:border-[#895af6]`}
                  ></textarea>
                  <button
                    disabled={serverName.length === 0}
                    className={`${rajdhani.className} w-max h-11 ${serverName.length === 0 ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} font-bold w-full uppercase [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)] [box-shadow:0_0_18px_hsl(258_90%_66%/.5),0_0_36px_hsl(258_90%_66%/.25)] bg-[#895af6] text-[white] text-[1rem] leading-5 tracking-[.05em] py-2 px-6 rounded-lg`}
                  >
                    Sauvegarder
                  </button>
                </form>
              ) : selectOption == "role" ? (
                <div>
                  <div className="flex flex-col">
                    <label
                      className={`${inter.className} text-[#f2f5f8] mb-2 font-semibold text-[.875rem] leading-5`}
                    >
                      Rôle (1)
                    </label>
                    <form
                      onSubmit={(e) => handleUpdateServerName(e)}
                      className="flex gap-2 mb-2"
                    >
                      <input
                        value={roleName}
                        onChange={(e) => setRoleName(e.target.value)}
                        placeholder="Nom du rôle"
                        type="text"
                        className={`${inter.className} mb-2 bg-[#262b40] text-[#f2f5f8] text-[.875rem] leading-5 py-2 px-3 border border-[#353a50] rounded-xl focus:outline-none focus:ring-0 focus:border-[#895af6]`}
                      />
                      <button
                        className={`${inter.className} mb-2 w-max bg-[#895af633] text-[#895af6] text-[.875rem] leading-5 py-2 px-3 border border-[#353a50] rounded-xl focus:outline-none focus:ring-0 focus:border-[#895af6] cursor-pointer`}
                      >
                        <Plus size={16} />
                      </button>
                    </form>
                    <ul className="flex flex-col gap-2">
                      <li className="flex gap-3 bg-[#262b40] py-2 px-3 border border-[#353a50] rounded-lg">
                        <span
                          className={`${inter.className} flex-1 text-[#f2f5f8] font-semibold text-sm`}
                        >
                          Admin
                        </span>
                        <button className="text-[#8a94a8] hover:text-[#ec5555] cursor-pointer">
                          <Trash2 size={14} />
                        </button>
                      </li>
                      <li className="flex gap-3 bg-[#262b40] py-2 px-3 border border-[#353a50] rounded-lg">
                        <span
                          className={`${inter.className} flex-1 text-[#f2f5f8] font-semibold text-sm`}
                        >
                          Admin
                        </span>
                        <button className="text-[#8a94a8] hover:text-[#ec5555] cursor-pointer">
                          <Trash2 size={14} />
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              ) : (
                selectOption == "ban" && (
                  <div>
                    <div>
                      <h1
                        className={`${inter.className} text-[#f2f5f8] mb-2 font-semibold text-[.875rem] leading-5`}
                      >
                        Utilisateurs bannis (0)
                      </h1>
                      <div className="flex flex-col gap-2 mt-14 items-center justify-center text-[#8a94a8]">
                        <Ban size={32} />
                        <p className="text-sm m-0">Aucun utilisateur banni</p>
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
