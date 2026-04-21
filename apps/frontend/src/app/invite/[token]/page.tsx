"use client";

import { api } from "../../../../api/axios";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useToast } from "@/components/ui/ToastContext";
import { TOAST_MESSAGES } from "@/constant/Toast";
import { socketSendUser } from "@/lib/socket";

export default function InviteToken() {
  const router = useRouter();
  const params = useParams();
  const { addToast } = useToast();

  const token = Array.isArray(params.token) ? params.token[0] : params.token;

  useEffect(() => {
    // redirection de l'utilisateur vers le serveur et ajout de l'utilisateur au serveur
    const redirect = async () => {
      try {
        // récupération du serveur avec le token
        const findServer = await api.get(`/invite/token/${token}`, {
          withCredentials: true,
        });

        const checkUserBan = await api.get(`/ban/${findServer.data.link}`, {
          withCredentials: true,
        });

        if (checkUserBan.data.length === 0) {
          // Ajout de l'utilisateur au serveur
          await api.post(
            `/servers/${findServer.data.link}/join`,
            {},
            { withCredentials: true },
          );

          socketSendUser(findServer.data.link, "server_join");

          // redirection vers le serveur
          addToast(TOAST_MESSAGES.SERVER_JOIN_SUCCESS, "success");
          router.push(`/server/${findServer.data.link}`);
          socketSendUser(findServer.data.link, "role_priority_update");
        } else {
          addToast(TOAST_MESSAGES.SERVER_BAN_ERROR, "error");
          router.push("/");
        }
      } catch (e) {
        addToast(TOAST_MESSAGES.SERVER_JOIN_ERROR, "error");
        router.push("/");
        console.error(e);
      }
    };

    if (token) {
      redirect();
    }
  }, [token, router, addToast]);
  return null;
}
