"use client";
import { useState } from "react";
import { Mic, MicOff, ChevronDown, Headphones, HeadphoneOff, Settings } from "lucide-react";

export default function Support() {
  const [isPhone, setIsPhone] = useState(true);
  const [isHeadphone, setIsHeadphone] = useState(true);
  const [isPhoneHover, setIsPhoneHover] = useState(false);
  const [isHeadPhoneHover, setIsHeadPhoneHover] = useState(false);
  const [isPhoneChevronDownHover, setIsPhoneChevronDownHover] = useState(false);
  const [isHeadPhoneChevronDownHover, setIsHeadPhoneChevronDownHover] = useState(false);

  const handlePhone = () => setIsPhone(!isPhone);
  const handleHeadPhone = () => setIsHeadphone(!isHeadphone);

  return (
    <div className="flex items-center gap-4 justify-between pl-1 pr-1 bg-[rgb(56,40,73)] h-14 text-[14px] border-[7px] border-[rgb(56,40,73)]">
      
      <div className="flex items-center gap-2 w-full hover:bg-[rgb(77,56,100)] rounded-lg p-1 cursor-pointer">
        <span className="w-8 h-8 aspect-square rounded-full bg-red-500"></span>
        <div className="flex flex-col">
          <h1 className="text-[rgb(251,251,251)] text-[16px] font-medium">zarco70</h1>
          <span className="text-[rgb(167,168,177)] text-[12px]">Invisible</span>
        </div>
      </div>

      <div className="flex gap-4 text-[rgb(235,235,235)]">
        
        <div className="flex items-center gap-[1.5px] rounded-tl-lg rounded-bl-lg overflow-hidden">
          <span
            className={`p-1.5 cursor-pointer ${isPhoneHover ? "bg-[rgb(77,56,100)]" : isPhoneChevronDownHover && "bg-[rgb(63,46,81)]"}`}
            onClick={handlePhone}
            onMouseEnter={() => setIsPhoneHover(true)}
            onMouseLeave={() => setIsPhoneHover(false)}
          >
            {isPhone ? <Mic size={22} /> : <MicOff size={22} />}
          </span>
          <span
            className={`rounded-tr-lg rounded-br-lg h-full flex items-center ${
              isPhoneHover ? "bg-[rgb(63,46,81)]" : isPhoneChevronDownHover && "bg-[rgb(77,56,100)]"}`}
            onMouseEnter={() => setIsPhoneChevronDownHover(true)}
            onMouseLeave={() => setIsPhoneChevronDownHover(false)}
          >
            <ChevronDown className="cursor-pointer" size={16} />
          </span>
        </div>

        <div className="flex items-center gap-[1.5px] rounded-tl-lg rounded-bl-lg overflow-hidden">
          <span
            className={`p-1.5 cursor-pointer ${isHeadPhoneHover ? "bg-[rgb(77,56,100)]" : isHeadPhoneChevronDownHover && "bg-[rgb(63,46,81)]"}`}
            onClick={handleHeadPhone}
            onMouseEnter={() => setIsHeadPhoneHover(true)}
            onMouseLeave={() => setIsHeadPhoneHover(false)}
          >
            {isHeadphone ? <Headphones size={22} /> : <HeadphoneOff size={22} />}
          </span>
          <span
            className={`rounded-tr-lg rounded-br-lg h-full flex items-center ${
              isHeadPhoneHover ? "bg-[rgb(63,46,81)]" : isHeadPhoneChevronDownHover && "bg-[rgb(77,56,100)]"}`}
            onMouseEnter={() => setIsHeadPhoneChevronDownHover(true)}
            onMouseLeave={() => setIsHeadPhoneChevronDownHover(false)}
          >
            <ChevronDown className="cursor-pointer" size={16} />
          </span>
        </div>

        <p className="p-1.5 cursor-pointer hover:bg-[rgb(77,56,100)] rounded-lg">
          <Settings size={22} />
        </p>
      </div>
    </div>
  );
}
