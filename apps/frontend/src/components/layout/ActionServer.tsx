import { useToast } from "@/components/ui/ToastContext";
import { TOAST_MESSAGES } from "@/constant/Toast";
import { api } from "@/lib/axios";
import { useEffect, useState } from "react";
import { Link2 } from "lucide-react";
import Button from "../ui/Button";
import Input from "../ui/Input";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useUserSocket";
import { User } from "@shared-types/index";

export default function ActionServer({
  action,
  onClose,
  onSwitch,
}: {
  action: string;
  onClose: () => void;
  onSwitch: (value: string) => void;
}) {
  const [data, setData] = useState({ name: "" });
  const [username, setUsername] = useState<User | null>(null);
  const { setServerList } = useUser();
  const { addToast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const fetch = async () => {
      const usr = await api.get("/me", { withCredentials: true });
      setUsername(usr.data);
    }
    fetch();
  }, []);

  const handleSubmitServer = async (e: React.FormEvent) => {
    e.preventDefault();
    try
    {
      const serverData = await api.post("/servers", data, {
        withCredentials: true,
      });
      addToast(TOAST_MESSAGES.SERVER_CREATE_SUCCESS, "success");
      onClose();
      setServerList(prev => [...prev, serverData.data]);
      router.push(`/server/${serverData.data.id}`);
    } catch (e)
    {
      addToast(TOAST_MESSAGES.SERVER_CREATE_ERROR, "error");
      console.error(e)
    }
  };

  return (
    <div>
      {action == "create" ? (
        <div>
          <div
            className="fixed inset-0 bg-black/60 z-40"
            onClick={onClose}
          ></div>
          <section className="fixed top-2/4 left-2/4 -translate-x-1/2 -translate-y-1/2 z-999">
            <div className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
              <h1 className="text-white text-center text-5xl font-semibold mt-4">
                Crée ton serveur
              </h1>
              <h2 className="text-center text-xl text-(--text-color-dark)">
                Donne un nom et une icône à ton serveur pour commencer à
                discuter avec tes amis. Tu pourras les modifier plus tard.
              </h2>
              <p>**** IMAGE LOADER A METTRE ****</p>
              <form
                onSubmit={(e: React.FormEvent) => handleSubmitServer(e)}
                className="w-full uppercase"
              >
                <label className="pl-5 text-xl">
                  Nom du serveur
                  <br />
                  <Input
                    type="text"
                    value={data.name}
                    onChange={(e) =>
                      setData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder={`Le serveur de ${username?.name}`}
                  />
                </label>
                <Button type="submit">Créer</Button>
              </form>
              <h1 className="text-white text-center text-2xl font-semibold mt-4">
                Tu as déjà une invitation ?
              </h1>
              <Button variant="secondary" onClick={() => onSwitch("join")}>
                <div className="flex items-center justify-center gap-4">
                  <Link2 />
                  Rejoindre un serveur
                </div>
              </Button>
              <Button variant="text" type="button" onClick={onClose}>
                Retour
              </Button>
            </div>
          </section>
        </div>
      ) : (
        action == "join" && (
          <div>
            <div
              className="fixed inset-0 bg-black/60 z-40"
              onClick={onClose}
            ></div>
            <section className="fixed top-2/4 left-2/4 -translate-x-1/2 -translate-y-1/2 z-999">
              <form className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)">
                <h1 className="text-white text-center text-5xl font-semibold mt-4">
                  Rejoindre un serveur
                </h1>
                <h2 className="text-center text-xl text-(--text-color-dark)">
                  Saisis ci-dessous un lien d&apos;invitation pour rejoindre un
                  serveur existant.
                </h2>
                <div className="w-full uppercase">
                  <label className="pl-5 text-xl">
                    Lien d&apos;invitation
                    <br />
                    <Input type="text" placeholder="https://chat.app/h9937D" />
                  </label>
                </div>
                <Button type="submit">Rejoindre le serveur</Button>
                <Button
                  variant="text"
                  type="button"
                  onClick={() => onSwitch("create")}
                >
                  Retour
                </Button>
              </form>
            </section>
          </div>
        )
      )}
    </div>
  );
}
