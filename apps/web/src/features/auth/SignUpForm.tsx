"use client";

import { authClient } from "@/lib/auth-client";
import Button from "../../components/ui/Button";
import { useState } from "react";
import { useRouter } from "next/navigation";

const SignUpForm = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfim, setPasswordConfim] = useState("");
  const router = useRouter();

  const { data: session } = authClient.useSession();

  const getIdentifier = () => {
    const random = Math.floor(Math.random() * 10000);
    return random.toString().padStart(4, "0");
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !email || !password || !passwordConfim) {
      console.error("Tous les champs sont requis");
      return;
    }

    if (password !== passwordConfim) {
      console.error("Les mots de passes ne sont pas identiques");
      return;
    }

    const { data, error } = await authClient.signUp.email({
      email,
      password,
      name: username,
      username,
      userIdentifier: `${username}#${getIdentifier()}`,
    });

    if (error) {
      console.error("Erreur signup:", error);
      return;
    }

    router.push("/dashboard");
    console.log("User created:", data);
  };

  return (
    <form
      onSubmit={handleSignUp}
      className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-lg p-12 m-11 gap-4 text-(--text-color-light)"
    >
      <div className="w-full uppercase">
        <label className="pl-5 text-xl">
          Nom d&apos;utilisateur
          <br />
          <input
            placeholder="Ex: SkyGamer, Lina_Art, Max42"
            onChange={(e) => setUsername(e.target.value)}
            className="w-full h-11 rounded-lg pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"
          />
        </label>
      </div>
      <div className="w-full uppercase">
        <label className="pl-5 text-xl">
          Adresse email
          <br />
          <input
            placeholder="exemple@email.com"
            value={email}
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-11 rounded-lg pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"
          />
        </label>
      </div>
      <div className="w-full uppercase">
        <label className="pl-5 text-xl">
          Mot de passe
          <br />
          <input
            placeholder="8 caractères minimum"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full h-11 rounded-lg pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"
          />
        </label>
      </div>
      <div className="w-full uppercase">
        <label className="pl-5 text-xl">
          Confirmer mot de passe
          <br />
          <input
            placeholder="Rentre à nouveau ton mot de passe"
            type="password"
            value={passwordConfim}
            onChange={(e) => setPasswordConfim(e.target.value)}
            className="w-full h-11 rounded-lg pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"
          />
        </label>
      </div>
      <Button type="submit">S&apos;inscrire</Button>
      <p className="text-lg">
        Vous avez déjà un compte ?{" "}
        <a href="/login" className="font-semibold hover:underline">
          Se connecter
        </a>
      </p>
    </form>
  );
};

export default SignUpForm;
