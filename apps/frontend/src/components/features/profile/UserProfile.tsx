"use client";

import { Pencil, LogOut, Check, X, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { inter, rajdhani } from "@/app/font";
import { getInitials } from "@/services/initial.service";
import { reputationService } from "@/services/reputation.service";
import { Reputation } from "@repo/types";
import { useUser } from "@/hooks/useUserSocket";
import { useToast } from "@/providers/ToastProvider";
import { userService } from "@/services/callback/user.service";
import { socketSendUser } from "@/lib/socket";

interface UserProfileProps {
  onClose: () => void;
}

export default function UserProfile({ onClose }: UserProfileProps) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const { data: session } = authClient.useSession();
  const { setUserData, userData } = useUser();
  const { push } = useToast();
  const t = useTranslations("userProfile");
  const [reputation, setReputation] = useState<Reputation | null>(null);

  useEffect(() => {
    if (session?.user) {
      setUsername(session.user.username || "");
      setEmail(session.user.email || "");
      reputationService.getReputation(session.user.id).then(setReputation);
    }
  }, [session]);

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/login");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !email) {
      return;
    }

    try {
      await authClient.updateUser({
        username,
        name: username,
      });
      if (email !== userData?.email) {
        await authClient.changeEmail({
          newEmail: email,
        });
      }

      setUserData(await userService.getCurrentUser());
      socketSendUser("global", "global_update_userData");

      push({
        tag: "Succès",
        title: "Profil utilisateur",
        desc: "Votre profil à été modifié avec succès",
        variant: "success",
        icon: <Users size={20} color="#00e676" />,
      });

      setIsEditing(false);
    } catch (e) {
      push({
        tag: "Error",
        title: "Demande d'ami",
        desc: "La demande d'ami à échoué",
        variant: "error",
        icon: <Users size={20} color="#ff3d57" />,
      });
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-[#1d2434] border border-[#353a5080] rounded-2xl p-6 w-96 flex flex-col gap-4">
        {/* Header */}
        {reputation && (
          <div className="flex items-center justify-between bg-[#262b40] border border-[#353a5080] rounded-xl px-4 py-3">
            <div className="flex flex-col gap-1">
              <p
                className={`${inter.className} text-[#8a94a8] text-[.75rem] uppercase tracking-widest font-bold m-0`}
              >
                Réputation
              </p>
              <p
                className={`${rajdhani.className} font-bold text-[1.1rem] m-0 ${
                  reputation.title === "Heroxydien"
                    ? "text-[#267ad9] drop-shadow-[0_0_12px_rgba(38,122,217,1)] [text-shadow:0_0_20px_rgba(38,122,217,0.8),0_0_40px_rgba(38,122,217,0.4)]"
                    : reputation.title === "Darkoxydien"
                      ? "text-[#ec5555] drop-shadow-[0_0_12px_rgba(236,85,85,1)] [text-shadow:0_0_20px_rgba(236,85,85,0.8),0_0_40px_rgba(236,85,85,0.4)]"
                      : "text-[#26d971] drop-shadow-[0_0_12px_rgba(38,217,113,1)] [text-shadow:0_0_20px_rgba(38,217,113,0.8),0_0_40px_rgba(38,217,113,0.4)]"
                }`}
              >
                {reputation.title}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <p
                className={`${inter.className} text-[#8a94a8] text-[.75rem] m-0`}
              >
                Aura
              </p>
              <p
                className={`${rajdhani.className} font-bold text-[1.1rem] m-0 ${
                  reputation.score > 0
                    ? "text-[#26d971]"
                    : reputation.score < 0
                      ? "text-[#ec5555]"
                      : "text-[#8a94a8]"
                }`}
              >
                {reputation.score > 0
                  ? `+${reputation.score}`
                  : reputation.score}
              </p>
            </div>
          </div>
        )}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`flex ${rajdhani.className} items-center justify-center w-12 h-12 text-[#895af6] font-bold text-[1rem] bg-[linear-gradient(to_bottom_right,hsl(258_90%_66%/.4),hsl(185_90%_50%/.2))] border border-[#895af64d] rounded-xl`}
            >
              {getInitials(username)}
            </div>
            <div>
              <p
                className={`${rajdhani.className} text-[#f2f5f8] font-bold text-[1rem] uppercase tracking-wide m-0`}
              >
                {username}
              </p>
              <p
                className={`${inter.className} text-[#26d971] text-[.75rem] m-0`}
              >
                En ligne
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#8a94a8] hover:text-white cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="border-t border-[#353a5080]" />

        {/* Champs */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label
              className={`${inter.className} text-[#8a94a8] text-[.75rem] uppercase tracking-widest font-bold`}
            >
              Nom d&apos;utilisateur
            </label>
            <input
              type="text"
              value={username}
              disabled={!isEditing}
              onChange={(e) => setUsername(e.target.value)}
              className={`${inter.className} text-[#f2f5f8] text-[.875rem] bg-[#262b40] border border-[#353a5099] rounded-xl px-3 py-2 focus:outline-none focus:border-[#895af6] disabled:opacity-60`}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              className={`${inter.className} text-[#8a94a8] text-[.75rem] uppercase tracking-widest font-bold`}
            >
              Adresse email
            </label>
            <input
              type="text"
              value={email}
              disabled={!isEditing}
              onChange={(e) => setEmail(e.target.value)}
              className={`${inter.className} text-[#f2f5f8] text-[.875rem] bg-[#262b40] border border-[#353a5099] rounded-xl px-3 py-2 focus:outline-none focus:border-[#895af6] disabled:opacity-60`}
            />
          </div>
        </div>

        <div className="border-t border-[#353a5080]" />

        {/* Boutons */}
        <div className="flex flex-col gap-2">
          <button
            onClick={isEditing ? handleSubmit : () => setIsEditing(true)}
            className="flex items-center justify-center gap-2 bg-[#895af633] hover:bg-[#895af650] border border-[#895af64d] text-[#895af6] font-semibold text-[.875rem] py-2 px-4 rounded-xl cursor-pointer"
          >
            {isEditing ? <Check size={16} /> : <Pencil size={16} />}
            {isEditing ? "Enregistrer" : "Modifier le profil"}
          </button>

          {!isEditing && (
            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 bg-[#ec555526] hover:bg-[#ec555540] border border-[#ec555540] text-[#ec5555] font-semibold text-[.875rem] py-2 px-4 rounded-xl cursor-pointer"
            >
              <LogOut size={16} />
              Se déconnecter
            </button>
          )}

          {isEditing && (
            <button
              onClick={() => setIsEditing(false)}
              className={`${inter.className} text-[#8a94a8] hover:text-white text-[.875rem] py-2 cursor-pointer`}
            >
              Annuler
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
