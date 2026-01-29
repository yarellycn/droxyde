import Button from "./shared/Button";

const JoinServer = () => {
return (
    <section>
        <form className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
            <h1 className="text-white text-center text-5xl font-semibold mt-4">
                Rejoindre un serveur
            </h1>
            <h2 className="text-center text-xl text-(--text-color-dark)">
                Saisis ci-dessous un lien d'invitation pour rejoindre un serveur existant.
            </h2>
            <div className="w-full uppercase">
                <label className="pl-5 text-xl">
                    Lien d'invitation
                    <br />
                    <input type="text" placeholder="https://chat.app/h9937D" className="w-full h-11 rounded-lg pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"></input>
                </label>
            </div>
            <Button type="submit">Rejoindre le serveur</Button>
            <Button variant="text">Retour</Button>
        </form>
    </section>
)
}

export default JoinServer;