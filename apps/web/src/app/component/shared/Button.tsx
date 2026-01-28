import { ReactNode, ButtonHTMLAttributes } from "react";

type ButtonProps = {
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({ children, ...props }: ButtonProps) {
  return (
    <button className="
        w-full h-17 bg-(--main-button) rounded-3xl border-0 cursor-pointer text-white text-xl mt-7
        hover:shadow-[0_0_5px_rgb(107,51,147)]
        active:bg-[rgb(86,12,139)]
        active:shadow-[0_0_5px_rgb(38,9,60)]
      "
      {...props}
      >
        {children}
    </button>);
}