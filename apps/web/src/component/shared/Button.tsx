import { ReactNode, ButtonHTMLAttributes } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "text" | "danger";
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variantStyles = {
  primary:
    "w-full h-17 rounded-3xl mt-7 bg-(--primary-button) border-0 hover:shadow-[0_0_5px_rgb(107,51,147)] active:bg-[rgb(86,12,139)] active:shadow-[0_0_5px_rgb(38,9,60)]",
  secondary:
    "w-full h-17 rounded-3xl bg-(--container-background) border border-white hover:shadow-[0_0_5px_white] active:bg-[rgb(22,13,34)] active:border-[rgb(30,21,42)] active:shadow-[0_0_5px_gray]",
  danger:
    "w-full h-17 rounded-3xl bg-red-900 hover:shadow-[0_0_5px_red] active:bg-red-950 active:border-[rgb(30,21,42)] active:shadow-[0_0_5px_gray]",
  text: "hover:underline",
};

export default function Button({
  onClick,
  type,
  className,
  children,
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`
        ${className} cursor-pointer text-white text-xl
        ${variantStyles[variant]}
      `}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
