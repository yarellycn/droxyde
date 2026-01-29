import Button from "../component/shared/Button";
import { CirclePlus, Link2, Users } from 'lucide-react';

const Welcome = () => {
    return (
        <div className="flex flex-col items-center w-170 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
            <div className="flex justify-center items-center w-80 aspect-square rounded-3xl bg-[radial-gradient(circle,rgba(102,31,153,1)_0%,rgba(50,19,74,1)_50%)]">
                <Users size={150}/>
            </div>
            <h1 className="text-white text-center text-5xl font-semibold mt-4">
                Prêt à commencer l'aventure ?
            </h1>
            <h2 className="text-center text-xl text-(--text-color-dark)">
                Les serveurs sont l'endroit où toi et tes amis pouvez discuter et passer du temps ensemble. Crée le tien ou rejoins une communauté existante pour te lancer.
            </h2>
            <Button>
                <div className="flex items-center justify-center gap-4">
                    <CirclePlus/>Créer mon serveur
                </div>
            </Button>
            <Button variant="secondary">
                <div className="flex items-center justify-center gap-4">
                    <Link2 />Rejoindre un serveur
                </div>
            </Button>
        </div>
    )
}

export default Welcome;