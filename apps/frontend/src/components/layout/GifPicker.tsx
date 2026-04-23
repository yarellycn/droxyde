"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { inter } from "@/app/font";

interface KlipyGif {
  id: number;
  slug: string;
  file: {
    hd?: { gif?: { url: string } };
    md?: { gif?: { url: string } };
    sm?: { gif?: { url: string } };
  };
  title?: string;
}

interface GifPickerProps {
  onSelect: (gifUrl: string) => void;
  onClose: () => void;
}

const KLIPY_API_KEY = process.env.NEXT_PUBLIC_KLIPY_API_KEY;

export default function GifPicker({ onSelect, onClose }: GifPickerProps) {
  const [query, setQuery] = useState("");
  const [gifs, setGifs] = useState<KlipyGif[]>([]);
  const [trendingGifs, setTrendingGifs] = useState<KlipyGif[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  /**
   * Fonction pour récupérer les gifs depuis l'API Klipy en fonction de la recherche de l'utilisateur et du numéro de page.
   * @param searchQuery : String qui contient ce que l'user recherche
   * @param pageNum : Numéro de la page
   * @returns void
   */
  const fetchGifs = async (searchQuery: string, pageNum = 1) => {
    /** Si la recherche est vide, on clear la grille de gifs et on arrête la fonction */
    if (!searchQuery.trim()) {
      setGifs([]);
      return;
    }
    setLoading(true);
    /** Appel à l'API pour récupérer les gifs (data en raw) */
    /** Traitement de la réponse en JSON. Sans cette ligne, on ne pourrait pas accéder aux données de res */
    /** Si la réponse contient des données, on met à jour les gifs affchés:
     * Si pageNum est 1, ca veut dire que l'utilisateur fait une nouvelle recherche et on remplace les gifs actuels par les nouveaux
     * Sinon, ca veut dire que l'utilisateur scroll pour charger plus de gifs et on ajoute les nouveaux gifs à la liste actuelle
     */
    try {
      const res = await fetch(
        `https://api.klipy.com/api/v1/${KLIPY_API_KEY}/gifs/search?page=${pageNum}&per_page=24&q=${searchQuery}`,
      );
      const json = await res.json();
      console.log("Klipy API response:", json);
      if (json.result && json.data) {
        setGifs((prev) =>
          pageNum === 1 ? json.data.data : [...prev, ...json.data.data],
        );
        setPage(pageNum);
      }
    } catch (error) {
      console.error("Error fetching gifs:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTrendingGifs = async () => {
    setLoading(true);
    const pageNum = 1;
    try {
      const res = await fetch(
        `https://api.klipy.com/api/v1/${KLIPY_API_KEY}/gifs/trending?page=${pageNum}&per_page=24`,
      );
      const json = await res.json();
      if (json.result && json.data) {
        setTrendingGifs(json.data.data);
        setPage(pageNum);
      }
    } catch (error) {
      console.error("Error fetching trending gifs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrendingGifs();
  }, []);

  /**
   * Cet Effect est déclenché à chaque fois que l'utilisateur tape dans la barre de recherche.
   * S'il y a un timer en cours (l'utilisateur a tapé récemment), on le clear.
   * Ensuite, on crée un nouveau timer qui va appeler fetchGifs après 400ms d'inactivité.
   * Return function qui clear le timer si le composant est fermé ou si query change avant les 400ms.
   */
  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      console.log("Fetching gifs for query:", query);
      fetchGifs(query, 1);
    }, 200);
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [query]);

  /**
   * Cet Effect est déclenché à chaque fois que le composant est affiché. Il ajoute un event listener pour détecter les clics en dehors du conteneur du GifPicker.
   * Si le conteneur existe et que le clic est en dehors de celui-ci, on appelle la fonction onClose pour fermer le GifPicker.
   * Return function qui remove l'event listener lorsque le composant est fermé.
   */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, [onClose]);

  /**
   * Fonction pour extraire l'URL du gif à partir de l'objet KlipyGif. Elle essaie d'abord d'obtenir l'URL du fichier gif, puis celle du preview, et si aucune n'est disponible, elle retourne une chaîne vide.
   * @param gif : Objet KlipyGif dont on veut extraire l'URL
   * @returns : URL du gif ou chaîne vide
   */
  const getGifUrl = (gif: KlipyGif): string => {
    const gifUrl =
      gif.file.md?.gif?.url ||
      gif.file.hd?.gif?.url ||
      gif.file.sm?.gif?.url ||
      "";
    if (!gifUrl) {
      console.log("No valid URL found for this gif:", gif);
    }
    return gifUrl;
  };

  return (
    <div
      ref={containerRef}
      className="absolute w-100 h-100 bottom-full right-0 border border-[#353a5099] bg-[#1d2434] rounded-[.6rem] mb-6 p-2 flex flex-col gap-2"
    >
      <div className="w-full h-10 p-2 outline-none rounded-[.6rem] bg-[#262b40] border border-[#353a5099] focus:border-[#895af6] flex items-center gap-2">
        <Search size={16} color="#deddda" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Recherche sur Klipy"
          className={`${inter.className} ${
            query.length === 0 ? "text-[#8a94a899]" : "text-[#f2f5f8]"
          } outline-none w-full`}
        />
      </div>
      <div className="w-full h-85 overflow-y-auto">
        {loading && <p className="text-[white]">Loading...</p>}
        {query.trim() === "" && (
          <div className="grid grid-cols-3 gap-2 p-2">
            {trendingGifs.map((gif) => (
              <div key={gif.id} className="w-full h-full">
                <img
                  src={getGifUrl(gif)}
                  alt={gif.title ?? "gif"}
                  className="w-full h-full object-cover cursor-pointer rounded-sm"
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={() => {
                    onSelect(getGifUrl(gif));
                    console.log("Selected GIF URL:", getGifUrl(gif));
                  }}
                />
              </div>
            ))}
          </div>
        )}
        {/* {!loading && gifs.length === 0 && <p className="text-[white]">No results</p>} */}
        <div className="grid grid-cols-3 gap-2 p-2">
          {gifs.map((gif) => (
            <div key={gif.id} className="w-full h-full">
              <img
                src={getGifUrl(gif)}
                alt={gif.title ?? "gif"}
                className="w-full h-full object-cover cursor-pointer rounded-sm"
                onMouseDown={(e) => e.stopPropagation()}
                onClick={() => {
                  onSelect(getGifUrl(gif));
                  console.log("Selected GIF URL:", getGifUrl(gif));
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
