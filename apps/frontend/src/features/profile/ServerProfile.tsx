"use client";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { Pencil, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/axios";
import { useToast } from "@/components/ui/ToastContext";
import { useTranslations } from "next-intl";

interface ServerProfileProps {
  onClose: () => void;
  serverId: string;
  initialName: string;
}

export default function ServerProfile({
  onClose,
  serverId,
  initialName,
}: ServerProfileProps) {
  const [serverName, setServerName] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const { data: session } = authClient.useSession();
  const { addToast } = useToast();
  const t = useTranslations("toastMessages");
  const [roleName, setRoleName] = useState("");

  useEffect(() => {
    setServerName(initialName);
  }, [initialName]);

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
      setIsEditing(false);
    } catch (e) {
      addToast(t("serverUpdateError"), "error");
      console.error(e);
    }
  };

  const handleCreateRole = async () => {
    await api.post(
      `/roles/${serverId}`,
      { name: roleName },
      { withCredentials: true },
    );
  };

  return (
    <section className="flex items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
      <form>
        <h1 className="text-white text-center text-5xl font-semibold mt-4">
          {t("serverProfile")}
        </h1>
        <div className="w-full uppercase">
          <label className="pl-5 text-xl">
            {t("serverName")}
            <br />
            <Input
              type="text"
              value={serverName}
              disabled={!isEditing}
              onChange={(e) => setServerName(e.target.value)}
            />
          </label>
        </div>
        <Button
          type={isEditing ? "button" : "submit"}
          variant="primary"
          onClick={isEditing ? handleSubmit : () => setIsEditing(true)}
        >
          <div className="flex items-center justify-center gap-4">
            {isEditing ? <Check /> : <Pencil />}
            {isEditing ? t("registerModif") : t("editButton")}
          </div>
        </Button>
        <Button
          type="button"
          variant="primary"
          onClick={() => {
            if (isEditing) {
              setIsEditing(true);
            } else {
              onClose();
            }
          }}
        >
          {t("backButton")}
        </Button>
      </form>
      <form>
        <h1 className="text-white text-center text-5xl font-semibold mt-4">
          Create Role
        </h1>
        <Input
          type="text"
          value={roleName}
          onChange={(e) => setRoleName(e.target.value)}
        />
        <Button type="button" onClick={handleCreateRole}>
          Valider le rôle
        </Button>
      </form>
    </section>
  );
}
