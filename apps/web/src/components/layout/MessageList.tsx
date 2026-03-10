import { Ellipsis } from 'lucide-react';

export default function MessageList({message, name, date}: {message: string, name: string, date: string | Date}) {
  const dateObj = new Date(date);

  return (
    <div className="pl-6 pr-6 pt-2 overflow-hidden">
      <div className="overflow-hidden">
        <div className="flex gap-3 hover:bg-[#482b5c] p-2 rounded-lg overflow-hidden">
          <img src="/logo.png" className="w-10 h-10 rounded-full" alt="image" />
          <div className="overflow-hidden">
            <div className="text-white font-bold text-[18px] -mb-1">
              {name} <span className="text-sm text-gray-400 font-normal ml-1">{`${dateObj.getHours().toString().padStart(2, '0')}:${dateObj.getMinutes().toString().padStart(2, '0')}`}</span>
            </div>
            <div className="text-[rgb(224,224,224)] text-[16px] overflow-hidden wrap-break-word whitespace-normal">{message}</div>
          </div>
          <button className="hover:cursor-pointer bg-white">
            {/* <Ellipsis/> */}Edit
          </button>
        </div>
      </div>
    </div>
  );
}