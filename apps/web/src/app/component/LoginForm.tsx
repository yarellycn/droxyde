import Button from "../component/shared/Button";

const LoginForm = () => {
  return (
    <form className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
      <div className="w-full uppercase">
        <label className="pl-5 text-xl">
          Nom d'utilisateur / adresse email
          <br />
          <input
            placeholder="Ex: SkyGamer, Lina_Art, Max42, exemple@mail.com"
            className="w-full h-11 rounded-3xl pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"
          ></input>
        </label>
      </div>
      <div className="w-full uppercase">
        <label className="pl-5 text-xl">
          Mot de passe
          <br />
          <input
            placeholder="8 caractères minimum"
            className="w-full h-11 rounded-3xl pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"
          ></input>
        </label>
      </div>
      <Button type="submit">Se connecter</Button>
    </form>
  );
};

export default LoginForm;
