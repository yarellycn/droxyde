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

interface ServerProfileProps {
  serverId: string;
  servName: string;
  onClose: () => void;
}

export default function ServerProfile({
  serverId,
  servName,
  onClose,
}: ServerProfileProps) {
  const [serverName] = useState(servName);
  const [roleName, setRoleName] = useState("");
  const [priority, setPriority] = useState("");
  const [navbar, setNavbar] = useState("profil");
  const [banList, setBanList] = useState<BanUser[] | undefined>();
  const { rolePriority, setRolePriority } = useServer();
  const { addToast } = useToast();
  const t = useTranslations("toastMessages");

  useEffect(() => {
    const fetch = async () => {
      const res = await api.get(`/servers/roles/${serverId}`, {
        withCredentials: true,
      });

      const formattedRoles = (res.data?.[0]?.roles ?? []).map((rl: Role) => ({
        id: rl.id,
        name: rl.name,
        priority: rl.priority,
      }));

      setRolePriority(formattedRoles);
    };

    fetch();
  }, [serverId, setRolePriority]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!serverName) {
      addToast(t("unauthorized"), "error");
      return;
    }

    try {
      await api.patch(
        `/servers/${serverId}`,
        { name: serverName },
        { withCredentials: true },
      );

      addToast(t("serverUpdateSuccess"), "success");
    } catch (e) {
      addToast(t("serverUpdateError"), "error");
      console.error(e);
    }
  };

  const handleCreateRole = async () => {
    if (!roleName || !priority) return;

    const currentPriority = Number(priority);
    const roleUpdate: { id: string; priority: string }[] = [];

    // Décaler les priorités à partir de la priorité du nouveau rôle
    rolePriority.map((prev) => {
      if (Number(prev.priority) >= currentPriority) {
        prev.priority = (Number(prev.priority) + 1).toString();
        roleUpdate.push({ id: prev.id, priority: prev.priority });
      }
    });

    // Appel API pour créer le rôle
    await api.post(
      `/roles/${serverId}`,
      { name: roleName, priority },
      { withCredentials: true },
    );

    // Appel API pour update les priorités
    await api.patch("/roles", {
      roles: roleUpdate.map((role) => ({
        id: role.id,
        priority: role.priority,
      })),
    });

    // Après modification des données on les récupère
    const res = await api.get(`/servers/roles/${serverId}`, {
      withCredentials: true,
    });

    const formattedRoles = (res.data[0].roles ?? []).map(
      (role: RolePriority) => ({
        id: role.id,
        name: role.name,
        priority: role.priority,
      }),
    );
    setRolePriority(formattedRoles);
    socketSendUser(serverId, "role_priority_update");
  };

  const handleSetPriotiry = (value: string) => {
    if (/^[0-9]*$/.test(value)) {
      setPriority(value);
    }
  };

  const handleGetUsersBan = async () => {
    const getBanServerList = await api.get<BanUser[]>(`/ban/list/${serverId}`, {
      withCredentials: true,
    });

    setBanList(getBanServerList.data);
  };

  const handleUnban = async (userId: string) => {
    await api.delete(`/ban/${serverId}/${userId}`, { withCredentials: true });
    setBanList((prev) => (prev ?? []).filter((user) => user.userId !== userId));
  };

  return (
    <>
      <div
        className="fixed top-0 left-0 w-full h-full bg-[rgb(0,0,0,.5)] z-998"
        onClick={onClose}
      ></div>
      <section className="flex absolute overflow-hidden top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-999 w-[88%] h-[86vh] bg-(--container-background) rounded-3xl gap-4 text-(--text-color-light)">
        <div className="bg-(--container-popup) p-3 w-60">
          <div className="flex items-center gap-2 cursor-pointer mb-4">
            <div className="bg-red-700 w-10 h-10 rounded-full"></div>
            <div className="flex flex-col">
              <span className="text-[20px]">zarco70</span>
              <span>Modier votre profil</span>
            </div>
          </div>
          <nav>
            <ul>
              <li className="text-[18px] cursor-pointer">Profile du serveur</li>
              <li
                className="text-[18px] cursor-pointer"
                onClick={() => setNavbar("role")}
              >
                Rôles & Permissions
              </li>
              <li
                className="text-[18px] cursor-pointer"
                onClick={() => {
                  setNavbar("blacklist");
                  handleGetUsersBan();
                }}
              >
                BlackList
              </li>
            </ul>
          </nav>
        </div>
        <div className="w-full flex items-center justify-center">
          <div className="w-170 h-full mt-50">
            {navbar === "role" ? (
              <>
                <h2 className="text-[22px] font-medium">Créer un rôle</h2>
                <form className="flex gap-4">
                  <div className="w-full">
                    <label>Nom du rôle</label>
                    <Input
                      type="text"
                      value={roleName}
                      onChange={(e) => setRoleName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="w-max">
                    <label>Niveau de priorité</label>
                    <Input
                      type="text"
                      value={priority}
                      onChange={(e) => handleSetPriotiry(e.target.value)}
                      required
                    />
                  </div>
                  <div className="w-60">
                    <button
                      type="button"
                      onClick={handleCreateRole}
                      className="bg-purple-700 text-[white] w-full h-11 rounded-lg mt-6 text-[20px] font-bold cursor-pointer"
                    >
                      Ajouter
                    </button>
                  </div>
                </form>
                <ul className="mt-8 h-[60%] overflow-y-auto">
                  <li>
                    <RoleSorter
                      serverId={serverId}
                      title="Priorités des rôles"
                      className="p-2 pl-4 text-[22px] rounded-lg font-medium hover:bg-(--container-popup) cursor-pointer"
                      roles={rolePriority}
                    />
                  </li>
                </ul>
              </>
            ) : (
              navbar === "blacklist" && (
                <>
                  <table className="w-full text-center border-collapse bg-gray-900 rounded-lg overflow-hidden shadow-lg">
                    <thead className="bg-gray-800 text-gray-300 uppercase text-sm">
                      <tr>
                        <th className="py-3 px-4">Pseudo</th>
                        <th className="py-3 px-4">Durée</th>
                        <th className="py-3 px-4">Actions</th>
                      </tr>
                    </thead>

                    <tbody className="text-gray-200">
                      {(banList ?? []).map((prev, index) => {
                        return (
                          <tr
                            key={index}
                            className="border-b border-gray-700 hover:bg-gray-800 transition duration-200"
                          >
                            <th className="py-3 px-4 font-medium">
                              {prev.name}
                            </th>

                            <td className="py-3 px-4">
                              <span
                                className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                  prev.expiresAt
                                    ? "bg-yellow-500/20 text-yellow-400"
                                    : "bg-red-500/20 text-red-400"
                                }`}
                              >
                                {prev.expiresAt ? "Temporaire" : "Définitif"}
                              </span>
                            </td>

                            <td className="py-3 px-4">
                              <button
                                onClick={() => handleUnban(prev.userId)}
                                className="bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 rounded-md transition cursor-pointer"
                              >
                                Unban
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </>
              )
            )}
          </div>
        </div>
      </section>
    </>
  );
}
