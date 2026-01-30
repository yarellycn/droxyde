import Button from "./shared/Button";
import Input from "./shared/Input";

export default function JoinServer({className}: {className: string}) {
    return (
        <section className={`${className}`}>
            <form className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
                <h1 className="text-white text-center text-5xl font-semibold mt-4">
                    Rejoindre un serveur
                </h1>
                <h2 className="text-center text-xl text-(--text-color-dark)">
                    Saisis ci-dessous un lien d&apos;invitation pour rejoindre un serveur existant.
                </h2>
                <div className="w-full uppercase">
                    <label className="text-xl">
                        Lien d&apos;invitation
                        <br />
                        <Input type="text" placeholder="https://chat.app/h9937D" />
                    </label>
                </div>
                <Button type="submit">Rejoindre le serveur</Button>
                <Button variant="text">Retour</Button>
            </form>
        </section>
    )
}