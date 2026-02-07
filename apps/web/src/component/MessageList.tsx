export default function MessageList({
  message,
  date,
}: {
  message: string;
  date: string | Date;
}) {
  const dateObj = new Date(date);

  return (
    <div className="pl-6 pr-6 pt-2">
      <div className="flex gap-3 hover:bg-[#482b5c] p-2 rounded-lg">
        <img src="/logo.png" className="w-10 h-10 rounded-full" alt="image" />
        <div>
          <div className="text-white font-bold text-[18px] -mb-1">
            zarco70{" "}
            <span className="text-sm text-gray-400 font-normal ml-1">{`${dateObj.getHours().toString().padStart(2, "0")}:${dateObj.getMinutes().toString().padStart(2, "0")}`}</span>
          </div>
          <div className="text-[rgb(224,224,224)] text-[16px]">{message}</div>
        </div>
      </div>
    </div>
  );
}
