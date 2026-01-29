import { ReactNode, ButtonHTMLAttributes } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variantStyles = {
  "primary": 
    "bg-(--primary-button) border-0 hover:shadow-[0_0_5px_rgb(107,51,147)] active:bg-[rgb(86,12,139)] active:shadow-[0_0_5px_rgb(38,9,60)]",
  "secondary":
    "bg-(--container-background) border border-white hover:shadow-[0_0_5px_white] active:bg-[rgb(22,13,34)] active:border-[rgb(30,21,42)] active:shadow-[0_0_5px_gray]"
}

export default function Button({ 
  children, 
  variant = "primary",
  ...props 
}: ButtonProps) {
  return (
    <button className={`
        w-full h-17 rounded-3xl cursor-pointer text-white text-xl mt-7
        ${variantStyles[variant]}
      `}
      {...props}
      >
        {children}
    </button>);
}