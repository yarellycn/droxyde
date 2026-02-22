"use client";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { authClient } from "../../lib/auth-client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const LoginForm = () => {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);


  const validateEmail = (email: string) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      );
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const isEmail: boolean = !!validateEmail(identifier);

    if (isEmail) {
      const { data, error } = await authClient.signIn.email({
        email: identifier,
        password,
        callbackURL: "/dashboard",
      });
      if (error) {
        console.error(error);
      }
    } else {
      const { data, error } = await authClient.signIn.username({
        username: identifier,
        password,
        callbackURL: "/dashboard",
      });

      if (data && !error) {
        router.push("/dashboard");
      }

      if (error) {
        console.error(error);
      }
    }
  };

  return (
    <form
      onSubmit={handleLogin}
      className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)"
    >
      <div className="w-full uppercase">
        <label className="pl-5 text-xl">
          Nom d&apos;utilisateur / adresse email
          <br />
          <Input
            onChange={(e) => setIdentifier(e.target.value)}
            type="text"
            placeholder="Ex: SkyGamer, Lina_Art, Max42, exemple@mail.com"
          />
        </label>
      </div>
      <div className="w-full uppercase">
        <label className="pl-5 text-xl">
          Mot de passe
          <br />
          <Input
            onChange={(e) => setPassword(e.target.value)}
            type={showPassword ? "text" : "password"}
            placeholder="8 caractères minimum"
          />
        </label>
        <label className="pl-5 mt-2 flex items-center gap-2 text-sm normal-case">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={(e) => setShowPassword(e.target.checked)}
          />
          Afficher le mot de passe
        </label>
      </div>
      <Button type="submit">Se connecter</Button>
      <p className="flex gap-1.5 text-lg">
        Pas encore de compte ?
        <a href="/register" className="font-semibold underline">
          S&apos;inscrire
        </a>
      </p>
    </form>
  );
};

export default LoginForm;
