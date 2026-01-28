import Button from "../component/shared/Button";
const SignUpForm = () => {
  return (
    <section className="">
      <div className="signUpContent">
        <form className="formWrapper">
          <div className="formField">
            <label>
              Nom d&apos;utilisateur
              <br />
              <input placeholder="Ex: SkyGamer, Lina_Art, Max42"></input>
            </label>
          </div>
          <div className="formField">
            <label>
              Adresse email
              <br />
              <input placeholder="exemple@email.com"></input>
            </label>
          </div>
          <div className="formField">
            <label>
              Mot de passe
              <br />
              <input placeholder="8 caractères minimum"></input>
            </label>
          </div>
          <div className="formField">
            <label>
              Confirmer mot de passe
              <br />
              <input placeholder="Rentre à nouveau ton mot de passe"></input>
            </label>
          </div>
          <Button />
          <p>
            Vous avez déjà un compte ?{" "}
            <a href="https://www.mozilla.org/fr/">Se connecter</a>
          </p>
        </form>
      </div>
    </section>
  );
};

export default SignUpForm;
