"use client";

import Button from "@/components/ui/Button";
import { Pencil, LogOut, Check } from "lucide-react";
import Input from "@/components/ui/Input";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/ToastContext";
import { TOAST_MESSAGES } from "@/constant/Toast";
import {useTranslations} from "next-intl";

interface UserProfileProps {
  onClose: () => void;
}

export default function UserProfile({ onClose }: UserProfileProps) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const { data: session } = authClient.useSession();
  const { addToast } = useToast();
  const t = useTranslations("userProfile");
  
  

  useEffect(() => {
    if (session?.user) {
      setUsername(session.user.username || "");
      setEmail(session.user.email || "");
    }
  }, [session]);

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/login");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !email) {
      addToast(t("identifierFieldRequired"), "error");
      return;
    }

    try {
      await authClient.updateUser({
        username,
      });
      await authClient.changeEmail({
        newEmail: email,
      });
      addToast(t("userUpdateSuccess"), "success");   
      setIsEditing(false);
    } catch (e) {
      addToast(t("userUpdateError"), "error");
      console.error(e);
    }
  };

  return (
    <section>
      <form className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
        <h1 className="text-white text-center text-5xl font-semibold mt-4">
          {t("title")}
        </h1>
        <div className="w-full uppercase">
          <label className="pl-5 text-xl">
            {t("userName")}
            <br />
            <Input
              type="text"
              value={username}
              disabled={!isEditing}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>
        </div>
        <div className="w-full uppercase">
          <label className="pl-5 text-xl">
            {t("email")}
            <br />
            <Input
              type="text"
              value={email}
              disabled={!isEditing}
              onChange={(e) => setEmail(e.target.value)}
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
              ? t("registerModif")
              : t("editButton2")}
          </div>
        </Button>
        {!isEditing && (
          <Button type="button" variant="danger" onClick={handleLogout}>
            <div className="flex items-center justify-center gap-4">
              <LogOut />
              {t("logoutButton")}
            </div>
          </Button>
        )}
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
          {t("backButton")}
        </Button>
      </form>
    </section>
  );
}
