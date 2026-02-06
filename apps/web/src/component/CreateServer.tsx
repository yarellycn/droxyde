"use client"

import Button from "./shared/Button";
import { Link2 } from "lucide-react";
import Input from "./shared/Input";
import axios from 'axios';
import { useState } from "react";

export default function CreateServer({ className }: {className: string}) {

  const [data, setData] = useState({
    name: ''
  })

  const handleSubmitServer = async (e: Event) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/servers', data, { withCredentials: true });
    } catch (e) {
      console.log("Erreur", e)
    }
  }

  return (
    <section className={`${className} fixed top-2/4 left-2/4 -translate-x-1/2 -translate-y-1/2 z-999`}>
      <div className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
        <h1 className="text-white text-center text-5xl font-semibold mt-4">
          Crée ton serveur
        </h1>
        <h2 className="text-center text-xl text-(--text-color-dark)">
          Donne un nom et une icône à ton serveur pour commencer à discuter avec
          tes amis. Tu pourras les modifier plus tard.
        </h2>
        <p>**** IMAGE LOADER A METTRE ****</p>
        <form onSubmit={(e: any) => handleSubmitServer(e)} className="w-full uppercase">
          <label className="text-xl">
            Nom du serveur
            <br />
            <Input type="text" value={data.name} onChange={(e) => setData((prev) => ({ ...prev, name: e.target.value }))} placeholder="Le serveur de ***USERNAME***" />
          </label>
          <Button type="submit">Créer</Button>
        </form>
        <h1 className="text-white text-center text-2xl font-semibold mt-4">
          Tu as déjà une invitation ?
        </h1>
        <Button variant="secondary">
          <div
            className="flex items-center justify-center gap-4"
          >
            <Link2 />
            Rejoindre un serveur
          </div>
        </Button>
        <Button variant="text">Retour</Button>
      </div>
    </section>
  );
}
