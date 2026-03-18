import { api } from "@/lib/axios";
import { Channel } from "@shared-types/index";
import { Hash, Megaphone } from "lucide-react";
import { useState } from "react";
import {useTranslations} from "next-intl";

export default function ConfigChannel({
  idServer,
  handleChannelConfig,
  handleCreateChannel,
}: {
  idServer: string;
  handleChannelConfig: () => void;
  handleCreateChannel: (prev: Channel) => void;
}) {
  const [data, setData] = useState({
    name: "",
    type: true,
  });
  const t = useTranslations("configChannel");

  const handleChannel = async (e: React.FormEvent) => {
    e.preventDefault();
    const channelData = await api.post(`/servers/${idServer}/channels`, data, {
      withCredentials: true,
    });
    handleChannelConfig();
    handleCreateChannel(channelData.data);
  };


  return (
    <form
      onSubmit={handleChannel}
      className="bg-[#2f1c3d] fixed top-2/4 left-2/4 -translate-x-1/2 -translate-y-1/2 w-100 h-max p-4 rounded-[10px] z-48"
    >
      <h1 className="text-[rgb(224,224,224)] text-[26px] font-medium">
        {t("createChannel")}
      </h1>

      <h2 className="text-[rgb(224,224,224)] text-[18px] font-medium">
        {t("channelType")}
      </h2>

      <div className="mt-4">
        <div className="flex gap-2 text-[rgb(224,224,224)] text-[16px]">
          <input
            type="radio"
            name="channelType"
            checked={data.type === true}
            onChange={() => setData((prev) => ({ ...prev, type: true }))}
            className="
              appearance-none w-5 h-5
              border border-neutral-900
              rounded-full cursor-pointer
              bg-white grid place-content-center

              before:content-['✓']
              before:text-xs before:text-white
              before:scale-0
              before:transition-transform before:duration-100

              checked:bg-neutral-900
              checked:before:scale-100
            "
          />
          <h1 className="flex items-center gap-1.5">
            <Hash size="16" /> {t("textChannel")}
          </h1>
        </div>

        <p className="text-[#a3a3a3] ml-7">
          {t("textChannelDescription")}
        </p>
      </div>

      <div className="mt-4">
        <div className="flex gap-2 text-[rgb(224,224,224)] text-[16px]">
          <input
            type="radio"
            name="channelType"
            checked={data.type === false}
            onChange={() => setData((prev) => ({ ...prev, type: false }))}
            className="
              appearance-none w-5 h-5
              border border-neutral-900
              rounded-full cursor-pointer
              bg-white grid place-content-center

              before:content-['✓']
              before:text-xs before:text-white
              before:scale-0
              before:transition-transform before:duration-100

              checked:bg-neutral-900
              checked:before:scale-100
            "
          />
          <h1 className="flex items-center gap-1.5">
            <Megaphone size="16" /> {t("voiceChannel")}
          </h1>
        </div>

        <p className="text-[#a3a3a3] ml-7">
          {t("voiceChannelDescription")}
        </p>
      </div>

      <div className="mt-6 text-[rgb(224,224,224)] text-[18px]">
        <label>{t("channelName")}</label>
        <input
          value={data.name}
          onChange={(e) =>
            setData((prev) => ({
              ...prev,
              name: e.target.value,
            }))
          }
          className="bg-[#2f1c3d] text-[rgb(224,224,224)] w-full h-8 rounded-md flex items-center gap-4 pl-4 border border-[rgba(121,121,121,0.3)]"
          placeholder={t("channelName")}
        />
      </div>

      <div className="flex justify-center text-[rgb(224,224,224)] mt-4 gap-2">
        <button
          type="button"
          onClick={handleChannelConfig}
          className="bg-[#3f2154] cursor-pointer border border-[rgba(121,121,121,0.2)] w-40 h-10 rounded-md"
        >
          {t("Canceled")}
        </button>
        <button
          type="submit"
          className="bg-[hsl(232.941_46.667%_50%)] cursor-pointer border border-[rgba(121,121,121,0.2)] w-40 h-10 rounded-md"
        >
          {t("createButton1")}
        </button>
      </div>
    </form>
  );
}
