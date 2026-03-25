"use client";

import Input from "../../components/ui/Input";
import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import { useToast } from "@/components/ui/ToastContext";
import { useTranslations } from "next-intl";
import RoleSorter from "@/components/layout/SortableItem";
import { Role, RolePriority } from "@repo/types";
import { useServer } from "@/hooks/useServerSocket";
import { socketSendUser } from "@/services/socket";

interface ServerProfileProps {
  close: boolean;
  serverId: string;
  servName: string;
  onClose: () => void;
}

export default function ServerProfile({
  close,
  serverId,
  servName,
  onClose,
}: ServerProfileProps) {
  const [serverName] = useState(servName);
  const [roleName, setRoleName] = useState("");
  const [priority, setPriority] = useState("");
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
        console.log(
          `${prev.priority} = ${Number(prev.priority + 1).toString()};`,
        );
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
    console.log("UPDATE", roleUpdate);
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

  return (
    <>
      {close && (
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
                  <li className="text-[18px] cursor-pointer">
                    Profile du serveur
                  </li>
                  <li className="text-[18px] cursor-pointer">
                    Rôles & Permissions
                  </li>
                </ul>
              </nav>
            </div>
            <div className="w-full flex items-center justify-center">
              <div className="w-170 h-full mt-50">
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
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
