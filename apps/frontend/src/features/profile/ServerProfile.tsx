"use client";

import Button from "../../components/ui/Button";
<<<<<<<< HEAD:apps/frontend/src/features/profile/profile/ServerProfile.tsx
import { Pencil, LogOut, Check } from "lucide-react";
import Input from "../../components/ui/Input";
========
import Input from "../../components/ui/Input";
import { Pencil, Check } from "lucide-react";
>>>>>>>> f6116c407e0a8484b7488b5c67a2d1066271a5ad:apps/frontend/src/features/profile/ServerProfile.tsx
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/axios";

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

  useEffect(() => {
    setServerName(initialName);
  }, [initialName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!serverName) {
      console.error("Tous les champs sont requis");
      return;
    }

    try {
      await api.patch(
        `/servers/${serverId}`,
        { name: serverName },
        { withCredentials: true },
      );

      setIsEditing(false);
    } catch (error) {
      console.error("Error updating server", error);
    }
  };

  return (
    <section>
      <form className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
        <h1 className="text-white text-center text-5xl font-semibold mt-4">
          Profil du serveur
        </h1>
        <div className="w-full uppercase">
          <label className="pl-5 text-xl">
            Nom du serveur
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
            {isEditing
              ? "Enregistrer les modifications"
              : "Modifier mon profil"}
          </div>
        </Button>
        <Button
          type="button"
          variant="text"
          onClick={() => {
            if (isEditing) {
              setIsEditing(false);
            } else {
              onClose();
            }
          }}
        >
          Retour
        </Button>
      </form>
    </section>
  );
}
