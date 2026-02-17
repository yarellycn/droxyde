"use client";

import { Resizable } from "re-resizable";
import { Plus, Users } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import UserPanel from "@/components/layout/UserPanel";
import ActionServer from "@/components/layout/ActionServer";

export default function DashboardPage() {
  const [actionServer, setActionServer] = useState("");
  const [serverList, setServerList] = useState([]);
  const router = useRouter();

  const handleOpenServer = (id: string) => {
    router.push(`/server/${id}`);
  };

  useEffect(() => {
    const fetcher = async () => {
      try {
        const res = await axios.get("http://localhost:3001/servers", {
          withCredentials: true,
        });
        setServerList(res.data);
      } catch (error) {
        console.error("Erreur lors de la récupération des serveurs:", error);
      }
    };
    fetcher();
  }, []);

  return (
    <div className="flex flex-col w-full h-screen bg-[#341f43]">
      {actionServer !== "" && (
        <ActionServer
          action={actionServer}
          onClose={() => setActionServer("")}
          onSwitch={(value: any) => setActionServer(value)}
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
              <img
                src="/logo.png"
                className="aspect-square w-12 h-12 rounded-2xl cursor-pointer mb-3"
              />
            </li>
            {serverList.map((item: any, index) => (
              <li key={item.id} className={index === 0 ? "mt-3" : ""}>
                <button onClick={() => handleOpenServer(item.id)}>
                  <img
                    src="/logo.png"
                    className="aspect-square w-12 h-12 rounded-2xl cursor-pointer"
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
            <div className="pl-3 pt-2.5">
              <h2 className="flex items-center justify-between text-[rgb(224,224,224)] text-[20px]">
                Messages privés <Plus size="18" />
              </h2>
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
            <button className="text-[22px] gap-2 text-[rgb(224,224,224)] hover:bg-[#482b5c] cursor-pointer pl-3 pr-3 rounded-xl">
              En ligne
            </button>
            <button className="text-[22px] gap-2 text-[rgb(224,224,224)] hover:bg-[#482b5c] cursor-pointer pl-3 pr-3 rounded-xl">
              Tous
            </button>
            <button
              className="text-[22px] gap-2 text-white hover:bg-[#482b5c] cursor-pointer pl-3 pr-3 rounded-xl"
              style={{ backgroundColor: "hsl(232.941 calc(1*46.667%) 50% /1)" }}
            >
              Ajouter
            </button>
          </div>
          <div className="h-15 pb-2.5">
            <input
              className="bg-[#2f1c3d] w-full h-full mt-3 mb-3 text-[22px] text-[rgb(224,224,224)] rounded-[10px] cursor-pointer flex items-center gap-4 pl-4 border border-[rgba(121,121,121,0.3)]"
              placeholder="Recherche"
            />
            <p className="text-[22px] text-white mt-6">En ligne - 24</p>
          </div>
          <div></div>
        </div>
        <div className="bg-[#45295b] w-86 h-full"></div>
      </div>
    </div>
  );
}
