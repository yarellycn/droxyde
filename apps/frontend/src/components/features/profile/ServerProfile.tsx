"use client";

import { useTranslations } from "next-intl";
import {
  Ban,
  Clipboard,
  ClipboardCheck,
  Plus,
  Shield,
  Trash,
  User,
  Users,
  X,
} from "lucide-react";
import { inter, rajdhani } from "@/app/font";
import { useUser } from "@/hooks/useUserSocket";
import { FormEvent, useEffect, useState } from "react";
import { useServer } from "@/hooks/useServerSocket";
import { socketSendUser } from "@/lib/socket";
import { serverService } from "@/services/callback/server.service";
import { inviteService } from "@/services/callback/invite.service";
import { Role } from "@repo/types";
import DragList from "@/components/ui/DragList";
import { useToast } from "@/providers/ToastProvider";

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
  const [copyClipBoard, setCopyClipBoard] = useState(false);
  const { roleList, setRoleList } = useServer();
  const [role, setRole] = useState<
    { id: string; priority: string; label: string }[]
  >([]);
  const { serverInfo, setServerInfo } = useServer();
  const { setUserList } = useServer();
  const { setServerList } = useUser();
  const t = useTranslations("server");
  const { push } = useToast();

  const handleUpdateServerName = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    await serverService.updateServerData(serverId, {
      serverName,
    });

    setServerInfo(await serverService.getServer(serverId));
    setServerList(await serverService.getUserServers());
    setServerName("");
    close();
  };

  const handleCopyInvite = async () => {
    await navigator.clipboard.writeText(await inviteService.copyLink(serverId));
    setCopyClipBoard(true);
  };

  const handleDeleteServer = async () => {
    try {
      await serverService.deleteServer(serverInfo?.id ?? "");
      setServerList(await serverService.getUserServers());
      socketSendUser("global-server", "server_delete", { id: serverInfo?.id });
      push({
        tag: "Succès",
        title: "Suppression du serveur",
        desc: "Vous avez supprimé le serveur avec succès",
        variant: "success",
        icon: <Users size={20} color="#00e676" />,
      });
    } catch (e) {
      push({
        tag: "Error",
        title: "Création d'un salon",
        desc: "Une erreur est survenu veuillez contacter le support",
        variant: "error",
        icon: <Users size={20} color="#ff3d57" />,
      });
      console.error(e);
    }
  };

  const handleCreateRole = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await serverService.createRole(serverInfo?.id ?? "", roleName);
    setRoleList(await serverService.getRoleFromServer(serverInfo?.id ?? ""));
    socketSendUser(serverInfo?.id ?? "", "server_create_role");
    handleSetItemsRole();
    setRoleName("");
  };

  const handleDeleteRole = async (roleId: string) => {
    await serverService.deleteRole(roleId);
    setRoleList(await serverService.getRoleFromServer(serverInfo?.id ?? ""));
    setUserList(await serverService.getUsersFromServer(serverInfo?.id ?? ""));
    socketSendUser(serverInfo?.id ?? "", "server_create_role");
    socketSendUser(serverInfo?.id ?? "", "server_update_user");
    handleSetItemsRole();
  };

  const handleSetItemsRole = async () => {
    const rl = await serverService.getRoleFromServer(serverInfo?.id ?? "");
    setRoleList(rl);

    const transformedRoles = rl.map((item: Role) => ({
      id: item.id,
      priority: item.priority,
      label: item.name,
    }));

    setRole(transformedRoles);
  };

  useEffect(() => {
    const fetch = async () => {
      const rl = await serverService.getRoleFromServer(serverInfo?.id ?? "");
      setRoleList(rl);

      const transformedRoles = rl.map((item: Role) => ({
        id: item.id,
        priority: item.priority,
        label: item.name,
      }));

      setRole(transformedRoles);
    };

    fetch();
  }, [serverInfo?.id, setRoleList]);

  return (
    <>
      <div className="fixed inset-0 bg-[#1b1e2dcc] backdrop-blur-xs flex items-center justify-center z-50">
        <div className="max-w-2xl h-[90vh] overflow-hidden w-full border border-[#895af673] bg-[#1d2434] rounded-[.6rem] mb-6 flex flex-col">
          <div className="flex justify-between items-center border-b border-[#353a50] px-4 py-6">
            <h1
              className={`${rajdhani.className} uppercase tracking-[.05em] font-bold text-[1.25rem] leading-7 m-0 text-[#f2f5f8]`}
            >
              {t("server-profile-title")}
            </h1>
            <X size={20} color="#8a94a8" cursor={"pointer"} onClick={close} />
          </div>

          <div className="flex h-full">
            <div className="w-44 h-full p-2 bg-[#0d1017] border-r border-[#353a50]">
              <ul className="flex flex-col justify-between gap-1 h-full">
                <div>
                  <li
                    onClick={() => setSelectOption("profil")}
                    className={`${inter.className} flex items-center gap-2 text-[#8a94a8] ${selectOption !== "profil" && "hover:text-[#f2f5f8] hover:bg-[#161b27]"} ${selectOption == "profil" && "text-[#895af6] bg-[#895af633]"} font-semibold text-[.875rem] leading-5 text-left py-2 px-3 cursor-pointer rounded-lg`}
                  >
                    <User size={16} /> {t("server-profile-nav-profile")}
                  </li>
                  <li
                    onClick={() => setSelectOption("role")}
                    className={`${inter.className} flex items-center gap-2 text-[#8a94a8] ${selectOption !== "role" && "hover:text-[#f2f5f8] hover:bg-[#161b27]"} ${selectOption == "role" && "text-[#895af6] bg-[#895af633]"} font-semibold text-[.875rem] leading-5 text-left py-2 px-3 cursor-pointer rounded-lg`}
                  >
                    <Shield size={16} /> {t("server-profile-nav-role")}
                  </li>
                  <li
                    onClick={() => setSelectOption("ban")}
                    className={`${inter.className} flex items-center gap-2 text-[#8a94a8] ${selectOption !== "ban" && "hover:text-[#f2f5f8] hover:bg-[#161b27]"} ${selectOption == "ban" && "text-[#895af6] bg-[#895af633]"} font-semibold text-[.875rem] leading-5 text-left py-2 px-3 cursor-pointer rounded-lg`}
                  >
                    <Ban size={16} /> {t("server-profile-nav-ban")}
                  </li>
                </div>
                <div>
                  <li
                    onClick={handleCopyInvite}
                    className={`${inter.className} flex items-center gap-2 border-t border-[#353a5080] text-[#8a94a8] hover:text-[#f2f5f8] hover:bg-[#161b27]" font-semibold text-[.875rem] leading-5 text-left py-2 px-3 cursor-pointer rounded-lg`}
                  >
                    {!copyClipBoard ? (
                      <Clipboard size={16} />
                    ) : (
                      <ClipboardCheck size={16} />
                    )}
                    {t("server-invite")}
                  </li>
                  <li
                    onClick={handleDeleteServer}
                    className={`${inter.className} flex items-center gap-2 text-[#8a94a8] hover:text-[#ec5555] font-semibold text-[.875rem] leading-5 text-left py-2 px-3 cursor-pointer rounded-lg`}
                  >
                    <Trash size={16} />
                    {t("server-profile-delete")}
                  </li>
                </div>
              </ul>
            </div>
            <div className="flex-1 p-6">
              {selectOption === "profil" ? (
                <form onSubmit={(e) => handleUpdateServerName(e)}>
                  <label
                    className={`${inter.className} text-[#8a94a8] mb-2 tracking-[.05em] uppercase font-semibold text-[.75rem] leading-4`}
                  >
                    {t("server-profile-nav-profile-serverName")} *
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
                    {t("server-profile-nav-profile-desc")}
                  </label>
                  <textarea
                    className={`${inter.className} w-full h-24 resize-none mb-2 bg-[#262b40] text-[#f2f5f8] text-[.875rem] leading-5 pt-3 pb-3 pl-4 pr-4 border border-[#353a50] rounded-xl focus:outline-none focus:ring-0 focus:border-[#895af6]`}
                  ></textarea>
                  <button
                    disabled={serverName.length === 0}
                    className={`${rajdhani.className} w-max h-11 ${serverName.length === 0 ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} font-bold w-full uppercase [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)] [box-shadow:0_0_18px_hsl(258_90%_66%/.5),0_0_36px_hsl(258_90%_66%/.25)] bg-[#895af6] text-[white] text-[1rem] leading-5 tracking-[.05em] py-2 px-6 rounded-lg`}
                  >
                    {t("server-profile-nav-profile-button")}
                  </button>
                </form>
              ) : selectOption == "role" ? (
                <div>
                  <div className="flex flex-col">
                    <label
                      className={`${inter.className} text-[#f2f5f8] mb-2 font-semibold text-[.875rem] leading-5`}
                    >
                      {t("server-profile-nav-role-title")} ({roleList.length})
                    </label>
                    <form
                      onSubmit={(e) => handleCreateRole(e)}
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
                    <DragList
                      items={role}
                      setItems={setRole}
                      handleDeleteRole={handleDeleteRole}
                    />
                  </div>
                </div>
              ) : (
                selectOption == "ban" && (
                  <div>
                    <div>
                      <h1
                        className={`${inter.className} text-[#f2f5f8] mb-2 font-semibold text-[.875rem] leading-5`}
                      >
                        {t("server-profile-nav-ban-count")} (0)
                      </h1>
                      <div className="flex flex-col gap-2 mt-14 items-center justify-center text-[#8a94a8]">
                        <Ban size={32} />
                        <p className="text-sm m-0">
                          {t("server-profile-nav-ban-empty")}
                        </p>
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
