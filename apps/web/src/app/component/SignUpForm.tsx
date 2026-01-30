import Button from "../component/shared/Button";
import Input from "./shared/Input";
const SignUpForm = () => {
  return (
        <form className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-lg p-12 m-11 gap-4 text-(--text-color-light)">
          <div className="w-full uppercase">
            <label className="text-xl">
              Nom d&apos;utilisateur
              <br />
              <Input type="text" placeholder="Ex: SkyGamer, Lina_Art, Max42" />
            </label>
          </div>
          <div className="w-full uppercase">
            <label className="text-xl">
              Adresse email
              <br />
              <Input type="text" placeholder="exemple@email.com" />
            </label>
          </div>
          <div className="w-full uppercase">
            <label className="text-xl">
              Mot de passe
              <br />
              <Input type="text" placeholder="8 caractères minimum" />
            </label>
          </div>
          <div className="w-full uppercase">
            <label className="text-xl">
              Confirmer mot de passe
              <br />
              <Input type="text" placeholder="Rentre à nouveau ton mot de passe" />
            </label>
          </div>
          <Button type="submit">S&apos;inscrire</Button>
          <p className="flex gap-1.5 text-lg">
            Vous avez déjà un compte ?
            <a href="/login" className="font-[600] underline">Se connecter</a>
          </p>
        </form>
  );
};

export default SignUpForm;
