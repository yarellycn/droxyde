"use client";

import { rajdhani } from "@/app/font";
import { useUser } from "@/hooks/useUserSocket";
import { Gamepad2, House, LogOut, Plus, Users } from "lucide-react";
import { useEffect, useState } from "react";
import CreateServer from "@/components/features/server/CreateServer";
import { useParams, useRouter } from "next/navigation";
import { getInitials } from "@/services/initial.service";
import { socketJoin, socketSendUser } from "@/lib/socket";
import { friendApi } from "@/api/friend.api";
import { authClient } from "@/lib/auth-client";
import { ConfigProvider, Dropdown } from "antd";
import { useTranslations } from "next-intl";
import { useToast } from "@/providers/ToastProvider";

export default function ServerList() {
  const params = useParams();
  const room = Array.isArray(params.id) ? params.id[0] : params.id;
  const [select, setSelect] = useState(room);
  const [openCreateServer, setOpenCreateServer] = useState(false);
  const router = useRouter();
  const { serverList } = useUser();
  const { userData } = useUser();
  const { push } = useToast();
  const t = useTranslations("contextMenu");

  const API_URL = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"
  ).replace(/\/api$/, "");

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

          {/* LISTE DES SERVEURS */}
          {serverList.map((server, index) => (
            <ConfigProvider
              key={index}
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
                menu={{
                  items: [
                    {
                      key: "1",
                      label: t("contextmenu-server-leave"),
                      onClick: () => {
                        try {
                          push({
                            tag: "Succès",
                            title: "Quitter Serveur",
                            desc: "Vous avez quitté le serveur avec succès",
                            variant: "success",
                            icon: <Users size={20} color="#00e676" />,
                          });
                        } catch (e) {
                          push({
                            tag: "Error",
                            title: "Quitter Serveur",
                            desc: "Une erreur est survenu veuillez contacter le support",
                            variant: "error",
                            icon: <Users size={20} color="#ff3d57" />,
                          });
                          console.error(e);
                        }
                        socketSendUser(userData?.id ?? "", "user_kick", {
                          id: server.id,
                        });
                      },
                      danger: true,
                    },
                  ],
                }}
                trigger={["contextMenu"]}
                placement="bottomRight"
              >
                <div
                  title={server.serverName}
                  className={`relative ${
                    select === server.id
                      ? "before:content-[''] before:absolute before:-left-0.5 before:top-1/2 before:-translate-y-1/2 before:w-0.75 before:h-3/5 before:rounded-tr-[3px] before:rounded-br-[3px] before:bg-[hsl(258_90%_66%)] before:[box-shadow:0_0_8px_hsl(258_90%_66%/.8)] border border-[#895af673] bg-[#895af633] text-[#895af6]"
                      : "bg-[#262b40]"
                  } flex ${rajdhani.className} font-bold text-[#8a94a8] items-center justify-center w-10 h-10 [box-shadow:0_0_12px_hsl(258_90%_66%/.12),inset_0_0_12px_hsl(258_90%_66%/.04)] rounded-xl text-[.875rem] leading-5 cursor-pointer mb-4 overflow-hidden transition-all hover:rounded-lg`}
                  onClick={() => {
                    socketJoin(server.id);
                    setSelect(server.id);
                    router.push(`/server/${server.id}`);
                  }}
                >
                  {/* Si vous souhaitez utiliser Next/Image il faut ajouter un module export dans next.config.ts */}
                  {server.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={`${API_URL}${server.imageUrl}`}
                      alt={server.serverName}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Sécurité : si l'image ne charge pas, on affiche les initiales
                        (e.target as HTMLImageElement).style.display = "none";
                        (
                          e.target as HTMLImageElement
                        ).parentElement!.innerText = getInitials(
                          server.serverName,
                        );
                      }}
                    />
                  ) : (
                    // Sinon, affichage des initiales (comportement par défaut)
                    getInitials(server.serverName)
                  )}
                </div>
              </Dropdown>
            </ConfigProvider>
          ))}
        </div>

        {/* Pied de la barre latérale */}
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
              onClick={async () => {
                await authClient.signOut({
                  fetchOptions: {
                    onSuccess: () => {
                      router.push("/login"); // redirect to login page
                    },
                  },
                });
              }}
            >
              <LogOut size={16} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
