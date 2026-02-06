import { useEffect, useState } from "react";
import axios from "axios";

export default function ChannelList({name}: {name: string}) {
  const [list, setList] = useState([]);
  const [showChannels, setShowChannels] = useState(true);

  useEffect(() => {
    const channels = async () => {
      const response = await axios.get("/api/channels")
        .then((response) => {
          setList(response.data);
        })
    }
    channels();
  }, [])

  const handleShow = () => {
    setShowChannels(!showChannels);
  }

  return (
    <div>
      <button className="text-gray-400 text-xs font-bold px-2 mb-2" onClick={handleShow}>
        {name}
      </button>

      {showChannels &&
      <div>
          {list.map((channel) => (
            <div key={channel} className="text-gray-300 px-2 py-1 hover:bg-gray-700 rounded">
              # {channel}
            </div>
          ))}
      </div>
      }
    </div>
  );
}
