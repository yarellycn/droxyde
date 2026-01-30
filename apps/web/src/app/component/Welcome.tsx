"use client";

import { useState } from "react";
import Button from "../component/shared/Button";
import { CirclePlus, Link2, Users } from 'lucide-react';
import CreateServer from "./CreateServer";
import JoinServer from "./JoinServer";

const Welcome = () => {
    const [createServer, setCreateServer] = useState(false);
    const [joinServer, setJoinServer] = useState(false);

    const handleCreateServer = (state: boolean) => {
        setCreateServer(state);
    }

    const handleJoinServer = (state: boolean) => {
        setJoinServer(state);
    }
    
    return (
        <>              
            <div className="flex flex-col items-center w-170 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
                <div className="flex justify-center items-center w-80 aspect-square rounded-3xl bg-[radial-gradient(circle,rgba(102,31,153,1)_0%,rgba(50,19,74,1)_50%)]">
                    <Users size={150}/>
                </div>
                <h1 className="text-white text-center text-5xl font-semibold mt-4">
                    Prêt à commencer l&apos;aventure ?
                </h1>
                <h2 className="text-center text-xl text-(--text-color-dark)">
                    Les serveurs sont l&apos;endroit où toi et tes amis pouvez discuter et passer du temps ensemble. Crée le tien ou rejoins une communauté existante pour te lancer.
                </h2>
                <Button className="flex items-center justify-center gap-4" onClick={() => handleCreateServer(true)}>
                    <CirclePlus/>Créer mon serveur
                </Button>
                <Button variant="secondary" className="flex items-center justify-center gap-4" onClick={() => handleJoinServer(true)}>
                    <Link2 />Rejoindre un serveur
                </Button>
            </div>
            
            {(createServer || joinServer) && 
                <div className="fixed top-0 left-0 w-full h-full bg-[rgb(0,0,0,.5)]" onClick={() => {handleJoinServer(false); handleCreateServer(false)}}></div>
            }

            {createServer ?
                <CreateServer className="fixed top-2/4 left-2/4 -translate-x-1/2 -translate-y-1/2"
                    handleCreateServer={(param: boolean) => handleCreateServer(param)}
                    handleJoinServer={(param: boolean) => handleJoinServer(param)}
                />
            : joinServer &&
                <JoinServer className="fixed top-2/4 left-2/4 -translate-x-1/2 -translate-y-1/2" />
            }
        </>
    )
}

export default Welcome;