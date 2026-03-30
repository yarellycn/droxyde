import { useToast } from "@/components/ui/ToastContext";
import { api } from "@/lib/axios";
import { useEffect, useState } from "react";
import { Link2 } from "lucide-react";
import Button from "../ui/Button";
import Input from "../ui/Input";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useUserSocket";
import { User } from "@repo/types";
import { useTranslations } from "next-intl";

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
  const [inviteLink, setInviteLink] = useState("");
  const t = useTranslations("actionServer");

  useEffect(() => {
    const fetch = async () => {
      const usr = await api.get("/me", { withCredentials: true });
      setUsername(usr.data);
    };
    fetch();
  }, []);

  const handleSubmitServer = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const serverData = await api.post("/servers", data, {
        withCredentials: true,
      });
      addToast(t("serverCreationSuccess"), "success");
      onClose();
      setServerList((prev) => [...prev, serverData.data]);
      router.push(`/server/${serverData.data.id}`);
    } catch (e) {
      addToast(t("serverCreationError"), "error");
      console.error(e);
    }
  };

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const url = inviteLink.trim();
    const token = url.split("/").filter(Boolean).pop();

    if (!token) {
      addToast(t("serverJoinError"), "error");
      return;
    }

    console.log("[JOIN] token =", token);
    router.push(`/invite/${token}`);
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
                {t("title")}
              </h1>
              <h2 className="text-center text-xl text-(--text-color-dark)">
                {t("subtitle")}
              </h2>
              <p>**** IMAGE LOADER A METTRE ****</p>
              <form
                onSubmit={(e: React.FormEvent) => handleSubmitServer(e)}
                className="w-full uppercase"
              >
                <label className="pl-5 text-xl">
                  {t("serverName")}
                  <br />
                  <Input
                    type="text"
                    value={data.name}
                    onChange={(e) =>
                      setData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder={`${t("serverNamePlaceholder")}${username?.name}`}
                  />
                </label>
                <Button type="submit">{t("createButton")}</Button>
              </form>
              <h1 className="text-white text-center text-2xl font-semibold mt-4">
                {t("invitationButton")}
              </h1>
              <Button variant="secondary" onClick={() => onSwitch("join")}>
                <div className="flex items-center justify-center gap-4">
                  <Link2 />
                  {t("joinServer")}
                </div>
              </Button>
              <Button variant="text" type="button" onClick={onClose}>
                {t("backButton")}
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
              <form
                className="flex flex-col items-center w-145 max-w-[40vw] bg-(--container-background) rounded-3xl p-12 m-11 gap-4 text-(--text-color-light)"
                onSubmit={handleJoinSubmit}
              >
                <h1 className="text-white text-center text-5xl font-semibold mt-4">
                  {t("joinServer")}
                </h1>
                <h2 className="text-center text-xl text-(--text-color-dark)">
                  {t("subtitle2")}
                </h2>
                <div className="w-full uppercase">
                  <label className="pl-5 text-xl">
                    {t("inviteLink")}
                    <br />
                    <Input
                      type="text"
                      placeholder="https://chat.app/h9937D"
                      value={inviteLink}
                      onChange={(e) => setInviteLink(e.target.value)}
                    />
                  </label>
                </div>
                <Button type="submit">{t("joinButton")}</Button>
                <Button
                  variant="text"
                  type="button"
                  onClick={() => onSwitch("create")}
                >
                  {t("backButton")}
                </Button>
              </form>
            </section>
          </div>
        )
      )}
    </div>
  );
}
