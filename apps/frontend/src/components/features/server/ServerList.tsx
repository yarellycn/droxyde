"use client";

import { rajdhani } from "@/app/font";
import { useUser } from "@/hooks/useUserSocket";
import { Gamepad2, House, LogOut, Plus } from "lucide-react";
import { useState } from "react";
import CreateServer from "./CreateServer";
import { useRouter } from "next/navigation";
import { getInitials } from "@/services/initial.service";
import { socketJoin } from "@/lib/socket";
import { friendApi } from "../../../api/friend.api";

export default function ServerList() {
  const [select, setSelect] = useState("home");
  const [openCreateServer, setOpenCreateServer] = useState(false);
  const router = useRouter();
  const { serverList } = useUser();

  return (
    <>
      {openCreateServer && (
        <CreateServer handleClose={() => setOpenCreateServer(false)} />
      )}
      <div className="flex flex-col relative items-center justify-between bg-[#151823] h-screen w-17 pt-4 pb-4">
        <div className="relative overflow-y-auto no-scrollbar">
          <div
            onClick={async () => {
              setSelect(
                (await friendApi.getFriend()).length === 0 ? "home" : "friend",
              );
              router.push("/");
            }}
            className={`${select === "home" ? "before:content-[''] before:absolute before:-left-0.5 before:top-1/2 before:-translate-y-1/2 before:w-0.75 before:h-3/5 before:rounded-tr-[3px] before:rounded-br-[3px] before:bg-[hsl(258_90%_66%)] before:[box-shadow:0_0_8px_hsl(258_90%_66%/.8)]" : ""} relative flex items-center justify-center w-10 h-10 bg-[#895af633] [box-shadow:0_0_12px_hsl(258_90%_66%/.12),inset_0_0_12px_hsl(258_90%_66%/.04)] border border-[#895af673] rounded-xl cursor-pointer mb-4`}
          >
            <Gamepad2 size={20} color="#895af6" />
          </div>
          <div className="border border-[#353a50] w-[80%] ml-[10%] mb-4"></div>
          <div
            className={`relative ${select === "friend" ? "before:content-[''] before:absolute before:-left-0.5 before:top-1/2 before:-translate-y-1/2 before:w-0.75 before:h-3/5 before:rounded-tr-[3px] before:rounded-br-[3px] before:bg-[hsl(258_90%_66%)] before:[box-shadow:0_0_8px_hsl(258_90%_66%/.8)]" : ""} flex items-center justify-center w-10 h-10 bg-[#895af633] [box-shadow:0_0_12px_hsl(258_90%_66%/.12),inset_0_0_12px_hsl(258_90%_66%/.04)] rounded-xl cursor-pointer mb-4`}
            onClick={() => {
              setSelect("friend");
              router.push("/");
            }}
          >
            <House size={20} color="#895af6" />
          </div>
          <div className="border-b border-[#353a50] w-[80%] ml-[10%] mb-4"></div>
          {serverList.map((server, index) => (
            <div
              key={index}
              className={`relative ${select === server.id ? "before:content-[''] before:absolute before:-left-0.5 before:top-1/2 before:-translate-y-1/2 before:w-0.75 before:h-3/5 before:rounded-tr-[3px] before:rounded-br-[3px] before:bg-[hsl(258_90%_66%)] before:[box-shadow:0_0_8px_hsl(258_90%_66%/.8)] border border-[#895af673] bg-[#895af633] text-[#895af6]" : ""} flex ${rajdhani.className} font-bold text-[#8a94a8] items-center justify-center w-10 h-10 bg-[#262b40] [box-shadow:0_0_12px_hsl(258_90%_66%/.12),inset_0_0_12px_hsl(258_90%_66%/.04)] rounded-xl text-[.875rem] leading-5 cursor-pointer mb-4`}
              onClick={() => {
                socketJoin(server.id);
                setSelect(server.id);
                router.push(`/server/${server.id}`);
              }}
            >
              {getInitials(server.name)}
            </div>
          ))}
        </div>
        <div>
          <div className="border-t border-[#353a50] w-[80%] ml-[10%] mb-4"></div>
          <div className="flex flex-col gap-3">
            <div
              className="flex font-bold text-[#895af6] items-center justify-center w-10 h-10 bg-[#262b40] [box-shadow:0_0_12px_hsl(258_90%_66%/.12),inset_0_0_12px_hsl(258_90%_66%/.04)] rounded-xl text-[.875rem] leading-5 cursor-pointer hover:text-[#26d971] hover:bg-[#26d97133]"
              onClick={() => setOpenCreateServer(true)}
            >
              <Plus size={20} />
            </div>
            <div
              className="flex font-bold text-[#895af6] items-center justify-center w-10 h-10 bg-[#262b40] [box-shadow:0_0_12px_hsl(258_90%_66%/.12),inset_0_0_12px_hsl(258_90%_66%/.04)] rounded-xl text-[.875rem] leading-5 cursor-pointer hover:text-[#ec5555] hover:bg-[#ec555533]"
              onClick={() => setSelect("friend")}
            >
              <LogOut size={16} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
