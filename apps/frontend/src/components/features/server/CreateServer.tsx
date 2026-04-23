"use client";

import { inter, rajdhani } from "@/app/font";
import { useUser } from "@/hooks/useUserSocket";
import { Gamepad2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { serverService } from "@/services/server.service";
import { socketJoin } from "@/lib/socket";
import { useUpload } from "@/hooks/useUpload";
import Image from "next/image";
import { ImageCropper } from "@/components/layout/ImageCropper";

export default function CreateServer({
  handleClose,
}: {
  handleClose: () => void;
}) {
  const [serverName, setServerName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [finalBlob, setFinalBlob] = useState<Blob | null>(null);

  const { setServerList, setServerCounter } = useUser();

  const router = useRouter();
  const { file, setFile, error, handleFile } = useUpload(5, [
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
  ]);

  const handleCreateServer = async (
    e: React.MouseEvent<HTMLButtonElement> | React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    try {
      // const utilisé tant que la back ne sera pas modifié pour accepter formData
      // Ajout des formData
      const formData = new FormData();
      formData.append("name", serverName);
      formData.append("description", description);
      if (finalBlob) formData.append("file", finalBlob, "icon.webp");

      // const newServer = await serverService.createServer(serverName);

      //TODO: A utiliser lorsque le back aura été modifié
      const newServer = await serverService.createServer(formData);

      setServerList(await serverService.getUserServers());
      setServerCounter((await serverService.getUserServers()).length);
      socketJoin(newServer.id);
      router.push(`/server/${newServer.id}`);
      handleClose();
    } catch (e) {
      console.error("Erreur lors de la création du serveur:", e);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#1b1e2dcc] backdrop-blur-xs flex items-center justify-center z-50">
      {/* Affiche le Cropper si une image est sélectionnée mais pas encore validée */}
      {file && !finalBlob && (
        <ImageCropper
          image={URL.createObjectURL(file)}
          onCropComplete={(blob: Blob) => setFinalBlob(blob)}
          onCancel={() => setFile(null)}
        />
      )}

      <div className="max-w-100 w-full p-6 border border-[#895af673] bg-[#1d2434] rounded-[.6rem] mb-6">
        <div className="flex justify-between items-center mb-6">
          <h1
            className={`${rajdhani.className} uppercase tracking-[.05em] font-bold text-[1.25rem] leading-7 m-0 text-[#f2f5f8]`}
          >
            Créer un serveur
          </h1>
          <X
            size={20}
            color="#8a94a8"
            cursor={"pointer"}
            onClick={handleClose}
          />
        </div>
        {/* Affichage de l'image de server */}
        <div className="mb-6">
          <label className="flex flex-col items-center cursor-pointer group">
            <input
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleFile}
            />

            <div className=" overflow-hidden w-20 h-20 rounded-xl border-2 border-dashed text-[#6b7280] hover:text-[#895af6] border-[#353a50] flex items-center justify-center bg-[#262b40] hover:border-[#895af6] transition">
              {finalBlob ? (
                <Image
                  src={URL.createObjectURL(finalBlob)}
                  className="w-full h-full object-cover"
                  alt="server icon"
                  width={32}
                  height={32}
                />
              ) : (
                <Gamepad2 size={32} />
              )}
            </div>

            <span className="text-[#8a94a8] text-[.75rem] leading-4 m-0 mt-2">
              Icône du serveur
            </span>
          </label>
          {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
        </div>

        <form onSubmit={(e) => handleCreateServer(e)}>
          <div className="flex flex-col mb-2">
            <label
              className={`${inter.className} text-[#8a94a8] tracking-[.05em] uppercase font-semibold text-[.75rem] leading-4 mb-2`}
            >
              Nom du serveur *
            </label>
            <input
              value={serverName}
              onChange={(e) => setServerName(e.target.value)}
              type="text"
              placeholder="Mon super serveur"
              required={true}
              className={`${inter.className} w-full mb-2 bg-[#262b40] text-[#f2f5f8] text-[.875rem] leading-5 pt-3 pb-3 pl-4 pr-4 border border-[#353a50] rounded-xl flex-1 focus:outline-none focus:ring-0 focus:border-[#895af6]`}
            />
          </div>
          <div className="flex flex-col">
            <label
              className={`${inter.className} text-[#8a94a8] tracking-[.05em] uppercase font-semibold text-[.75rem] leading-4 mb-2`}
            >
              Description
            </label>
            <textarea
              placeholder="Décris ton serveur..."
              className={`${inter.className} w-full h-24 resize-none mb-2 bg-[#262b40] text-[#f2f5f8] text-[.875rem] leading-5 pt-3 pb-3 pl-4 pr-4 border border-[#353a50] rounded-xl focus:outline-none focus:ring-0 focus:border-[#895af6]`}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              className={`${rajdhani.className} font-semibold bg-[#262b40] text-[#f2f5f8] pt-3 pb-3 rounded-[.6rem] cursor-pointer w-full`}
            >
              Annuler
            </button>
            <button
              type="button"
              disabled={serverName.length === 0}
              onClick={(e) => handleCreateServer(e)}
              className={`${rajdhani.className} ${serverName.length === 0 ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} font-bold w-full uppercase [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)] [box-shadow:0_0_18px_hsl(258_90%_66%/.5),0_0_36px_hsl(258_90%_66%/.25)] bg-[#895af6] text-[white] text-[1rem] leading-5 tracking-[.05em] pt-2 pb-2 pl-4 pr-4 rounded-xl`}
            >
              Créer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
