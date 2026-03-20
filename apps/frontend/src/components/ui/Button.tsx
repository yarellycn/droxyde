import { ReactNode, ButtonHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";

type ButtonProps = {
  children?: ReactNode;
  variant?: "primary" | "secondary" | "text" | "danger";
  loading?: boolean;
  className?: string;
  type?: string;
  disabled?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variantStyles = {
  primary:
    "w-full h-17 rounded-3xl mt-7 bg-(--primary-button) border-0 hover:shadow-[0_0_5px_rgb(107,51,147)] active:bg-[rgb(86,12,139)] active:shadow-[0_0_5px_rgb(38,9,60)] disabled:opacity-50 disabled:cursor-not-allowed",
  secondary:
    "w-full h-17 rounded-3xl bg-(--container-background) border border-white hover:shadow-[0_0_5px_white] active:bg-[rgb(22,13,34)] active:border-[rgb(30,21,42)] active:shadow-[0_0_5px_gray] disabled:opacity-50 disabled:cursor-not-allowed",
  danger:
    "w-full h-17 rounded-3xl bg-red-900 hover:shadow-[0_0_5px_red] active:bg-red-950 active:border-[rgb(30,21,42)] active:shadow-[0_0_5px_gray] disabled:opacity-50 disabled:cursor-not-allowed",
  text: "hover:underline disabled:opacity-50 disabled:cursor-not-allowed",
};

export default function Button({
  onClick,
  type,
  className,
  children,
  variant = "primary",
  loading = false,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`
        ${className} cursor-pointer text-white text-xl flex items-center justify-center gap-2
        ${variantStyles[variant]}
      `}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="animate-spin w-5 h-5" />}
      {children}
    </button>
  );
}
