"use client"

import axios from "axios";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function InviteToken() {

    const router = useRouter();
    const params = useParams();
    const token = Array.isArray(params.token) ? params.token[0] : params.token;

    useEffect(() => {
        // redirection de l'utilisateur vers le serveur et ajout de l'utilisateur au serveur
        const redirect = async () => {
            // récupération du serveur avec le token
            const findServer = await axios.get(`http://localhost:3001/invite/token/${token}`, { withCredentials: true });

            // Ajout de l'utilisateur au serveur
            await axios.post(`http://localhost:3001/servers/${findServer.data.link}/join`, {}, { withCredentials: true });

            // redirection vers le serveur
            router.push(`/server/${findServer.data.link}`)
        }

        redirect();
    })
}