import { ReactNode, InputHTMLAttributes, EventHandler } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export default function Input({
  onChange,
  placeholder,
  type,
  readOnly,
  ...props
}: InputProps) {
  return (
    <input
      onChange={onChange}
      type={type}
      placeholder={placeholder}
      className="w-full h-11 rounded-md pl-4 text-xl focus:outline-2 focus:outline-(--primary-button) text-(--text-color-light) bg-(--input-background) border-(--input-border)"
      {...props}
    ></input>
  );
}
