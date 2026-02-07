import { mockMessages } from "@/component/MockData";

export default function MessageList() {
  return (
    <div className="flex-1 bg-[#3e2550] border-t border-r border-[rgba(121,121,121,0.2)] flex flex-col">
      <div className="h-14 border-b border-[rgba(121,121,121,0.2)] px-3 flex items-center gap-2 text-[rgb(224,224,224)] text-[22px]">
        # général
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-1">
        {mockMessages.map((m) => (
          <div
            key={m.id}
            className="flex gap-3 hover:bg-[#482b5c] p-2 rounded-lg"
          >
            <img
              src={m.avatar}
              className="w-10 h-10 rounded-full"
              alt={m.author}
            />
            <div>
              <div className="text-white font-bold text-[18px] -mb-1">
                {m.author}{" "}
                <span className="text-sm text-gray-400 font-normal ml-1">
                  {m.time}
                </span>
              </div>
              <div className="text-[rgb(224,224,224)] text-[16px]">
                {m.content}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="px-6 pb-4">
        <input
          placeholder="Envoyer un message dans #général"
          className="w-full bg-[#2f1c3d] text-[rgb(224,224,224)] px-4 py-3 rounded-lg outline-none border border-[rgba(121,121,121,0.3)]"
        />
      </div>
    </div>
  );
}
