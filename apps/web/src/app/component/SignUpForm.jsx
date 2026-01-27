"use client"

const SignUpForm = () => {
    return (
        <div className="signUpWrapper">
            <div className="signUpContent">
                <h1>Viens discuter</h1>
                <h2>Échange avec des personnes qui partagent tes centres d'intérêt.</h2>
                <form className="formWrapper">
                    <div className="formField">
                        <label>Nom d'utilisateur<br />
                            <input placeholder="Ex: SkyGamer, Lina_Art, Max42"></input>
                        </label>
                    </div>
                    <div className="formField">
                        <label>Adresse email<br />
                            <input placeholder="exemple@email.com"></input>
                        </label>
                    </div>
                    <div className="formField">
                        <label>Mot de passe<br />
                            <input placeholder="8 caractères minimum"></input>
                        </label>
                    </div>
                    <div className="formField">
                        <label>Confirmer mot de passe<br />
                            <input placeholder="Rentre à nouveau ton mot de passe"></input>
                        </label>
                    </div>
                    <button className="mainButton">S'inscrire</button>
                    <p>Vous avez déjà un compte ? <a href="https://www.mozilla.org/fr/">Se connecter</a>
                    </p>
                </form>
            </div>
        </div>
    )
}

export default SignUpForm;