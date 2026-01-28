"use client";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

type ButtonSwitchProps = {
  iconEnable: React.ReactNode;
  iconDisable: React.ReactNode;
};

export default function ButtonSwitch({ iconEnable, iconDisable }: ButtonSwitchProps) {

    const [isIcon, setIsIcon] = useState(true);
    const [isIconHover, setIsIconHover] = useState(false);
    const [isIconChevronDownHover, setIsIconChevronDownHover] = useState(false);

    const handleIcon = () => setIsIcon(!isIcon);
    const handleIconHover = (state: boolean) => setIsIconHover(state);
    const handleChevronDown = (state: boolean) => setIsIconChevronDownHover(state);

    return (
        <div className="flex items-center gap-[1.5px] rounded-tl-lg rounded-bl-lg overflow-hidden">
          <span
            className={`p-1.5 cursor-pointer ${isIconHover ? "bg-[rgb(77,56,100)]" : isIconChevronDownHover && "bg-[rgb(63,46,81)]"}`}
            onClick={handleIcon}
            onMouseEnter={() => handleIconHover(true)}
            onMouseLeave={() => handleIconHover(false)}
          >
            {isIcon ? iconEnable : iconDisable}
          </span>
          <span
            className={`rounded-tr-lg rounded-br-lg h-full flex items-center ${
              isIconHover ? "bg-[rgb(63,46,81)]" : isIconChevronDownHover && "bg-[rgb(77,56,100)]"}`}
            onMouseEnter={() => handleChevronDown(true)}
            onMouseLeave={() => handleChevronDown(false)}
          >
            <ChevronDown className="cursor-pointer" size={16} />
          </span>
        </div>
    )
}