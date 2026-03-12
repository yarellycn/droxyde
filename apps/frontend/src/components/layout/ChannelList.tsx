import { useEffect, useState } from "react";
import { api } from "@/lib/axios";
import { ChevronDown, Plus } from "lucide-react";

export default function ChannelList({ name }: { name: string }) {
  const [list, setList] = useState([]);
  const [showChannels, setShowChannels] = useState(true);
  const [rotate, setRotate] = useState(false);

  useEffect(() => {
    const channels = async () => {
      const response = await api.get("/channels").then((response) => {
        setList(response.data);
      });
    };
    channels();
  }, []);

  const handleShow = () => {
    setShowChannels(!showChannels);
    setRotate(!rotate);
  };

  return (
    <div className="w-full">
      <div className="text-gray-400 flex justify-between items-center">
        <button
          className="font-bold px-2 w-full text-left text-[14px] cursor-pointer hover:text-white flex items-center gap-1"
          onClick={handleShow}
        >
          {name}{" "}
          <ChevronDown
            size="14"
            className={`transition-transform duration-200 ${rotate && "-rotate-90"}`}
          />
        </button>
        <Plus
          size="14"
          className="hover:text-white cursor-pointer transition-transform duration-500 hover:rotate-90"
        />
      </div>

      {showChannels && (
        <div>
          {list.map((channel) => (
            <div
              key={channel}
              className="text-gray-300 px-2 py-1 hover:bg-gray-700 rounded"
            >
              # {channel}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
