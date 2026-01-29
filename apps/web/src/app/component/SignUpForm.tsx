import Button from "../component/shared/Button";
const SignUpForm = () => {
  return (
        <form className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
          <div className="w-full uppercase">
            <label className="pl-5 text-xl">
              Nom d&apos;utilisateur
              <br />
              <input placeholder="Ex: SkyGamer, Lina_Art, Max42" className="w-full h-11 rounded-3xl pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"></input>
            </label>
          </div>
          <div className="w-full uppercase">
            <label className="pl-5 text-xl">
              Adresse email
              <br />
              <input placeholder="exemple@email.com" className="w-full h-11 rounded-3xl pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"></input>
            </label>
          </div>
          <div className="w-full uppercase">
            <label className="pl-5 text-xl">
              Mot de passe
              <br />
              <input placeholder="8 caractères minimum" className="w-full h-11 rounded-3xl pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"></input>
            </label>
          </div>
          <div className="w-full uppercase">
            <label className="pl-5 text-xl">
              Confirmer mot de passe
              <br />
              <input placeholder="Rentre à nouveau ton mot de passe" className="w-full h-11 rounded-3xl pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"></input>
            </label>
          </div>
          <Button type="submit">S'inscrire</Button>
          <p className="text-lg">
            Vous avez déjà un compte ?{" "}
            <a href="">Se connecter</a>
          </p>
        </form>
  );
};

export default SignUpForm;
