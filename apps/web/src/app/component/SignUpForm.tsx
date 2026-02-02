"use client";

import Button from "../component/shared/Button";
import { authClient } from "../auth-client";
import { useState } from "react";

const SignUpForm = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { data: session } = authClient.useSession();

  console.log(session);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log(username, email, password);
    const { data, error } = await authClient.signUp.email({
      email, // required
      name: username, // required
      password, // required
      username,
    });

    if (error) {
      console.error(error);
      return;
    }

    console.log("User created:", data);
  };

  // if (session) {
    
  // } else {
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
            ></input>
          </label>
        </div>
        <div className="w-full uppercase">
          <label className="pl-5 text-xl">
            Adresse email
            <br />
            <input
              placeholder="exemple@email.com"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 rounded-lg pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"
            ></input>
          </label>
        </div>
        <div className="w-full uppercase">
          <label className="pl-5 text-xl">
            Mot de passe
            <br />
            <input
              placeholder="8 caractères minimum"
              className="w-full h-11 rounded-lg pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"
            ></input>
          </label>
        </div>
        <div className="w-full uppercase">
          <label className="pl-5 text-xl">
            Confirmer mot de passe
            <br />
            <input
              placeholder="Rentre à nouveau ton mot de passe"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-11 rounded-lg pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"
            ></input>
          </label>
        </div>
        <Button type="submit">S'inscrire</Button>
        <p className="text-lg">
          Vous avez déjà un compte ? <a href="">Se connecter</a>
        </p>
      </form>
    );
  }
// };

export default SignUpForm;
