import Button from "../component/shared/Button";
import Input from "./shared/Input";

const LoginForm = () => {
  return (
    <form className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
        <div className="w-full uppercase">
            <label className="text-xl">
                Nom d&apos;utilisateur / adresse email
                <br />
                <Input type="text" placeholder="Ex: SkyGamer, Lina_Art, Max42, exemple@mail.com" />
            </label>
        </div>
        <div className="w-full uppercase">
            <label className="text-xl">
                Mot de passe
                <br />
                <Input type="text" placeholder="8 caractères minimum" />
            </label>
        </div>
        <Button type="submit">Se connecter</Button>
        <p className="flex gap-1.5 text-lg">
            Pas encore de compte ?
            <a href="/register" className="font-[600] underline">S&apos;inscrire</a>
          </p>
    </form>
  );
};

export default LoginForm;
