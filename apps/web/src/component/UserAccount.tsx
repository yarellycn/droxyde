"use client";

import Button from "./shared/Button";
import { Pencil, LogOut } from "lucide-react";
import Input from "./shared/Input";
import User from "./shared/User";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import axios from "axios";
import { username } from "better-auth/plugins";
import { useRouter } from "next/navigation";

export default function UserAccount() {
  const [isDisabled, setDisabled] = useState(true);
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/login");
  };
  const handleUser = async () => {
    const user = await axios.get("http://localhost:3001/auth", {
      withCredentials: true,
    });
    console.log(user);
  };
  return (
    <section>
      <form className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
        <h1 className="text-white text-center text-5xl font-semibold mt-4">
          Mon profil
        </h1>
        <div className="w-full uppercase">
          <label className="pl-5 text-xl">
            Username
            <br />
            <Input type="text" />
          </label>
        </div>
        <Button type="button" variant="primary">
          <div className="flex items-center justify-center gap-4">
            <Pencil />
            Modifier mon profil
          </div>
        </Button>
        <Button type="button" variant="danger" onClick={handleLogout}>
          <div className="flex items-center justify-center gap-4">
            <LogOut />
            Se déconnecter
          </div>
        </Button>
        <Button type="button" variant="text">
          Retour
        </Button>
      </form>
    </section>
  );
}
