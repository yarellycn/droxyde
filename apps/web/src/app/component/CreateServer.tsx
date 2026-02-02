import Button from "../component/shared/Button";
import { Link2 } from 'lucide-react';
import Input from "./shared/Input";

interface CreateServerProps {
  className: string;
  handleCreateServer: (param: boolean) => void;
  handleJoinServer: (param: boolean) => void;
}

export default function CreateServer({className, handleCreateServer, handleJoinServer}: CreateServerProps) {
    return (
        <section className={`${className}`}>
            <form className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
                <h1 className="text-white text-center text-5xl font-semibold mt-4">
                    Crée ton serveur
                </h1>
                <h2 className="text-center text-xl text-(--text-color-dark)">
                    Donne un nom et une icône à ton serveur pour commencer à discuter avec tes amis. Tu pourras les modifier plus tard.
                </h2>
                <p>**** IMAGE LOADER A METTRE ****</p>
                <div className="w-full uppercase">
                    <label className="text-xl">
                        Nom du serveur
                        <br />
                        <Input type="text" placeholder="Le serveur de ***USERNAME***" />
                    </label>
                </div>
                <Button type="submit">Créer</Button>
                <h1 className="text-white text-center text-2xl font-semibold mt-4">
                    Tu as déjà une invitation ?
                </h1>
                <Button variant="secondary">
                    <div className="flex items-center justify-center gap-4" onClick={() => {handleCreateServer(false); handleJoinServer(true)}}>
                        <Link2 />Rejoindre un serveur
                    </div>
                </Button>
                <Button variant="text">Retour</Button>
            </form>
        </section>
    )
}
