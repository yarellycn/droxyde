import { InputHTMLAttributes, forwardRef, ReactNode } from "react";

type InputProps = {
  label?: string;
  error?: string;
  rightElement?: ReactNode;
} & InputHTMLAttributes<HTMLInputElement>;

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, rightElement, className = "", ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5 text-left">
        {label && (
          <label className="pl-5 text-xl uppercase text-(--text-color-light)">
            {label}
          </label>
        )}
        <div className="relative w-full">
          <input
            ref={ref}
            className={`
              w-full h-11 rounded-md pl-4 pr-12 text-xl focus:outline-2 focus:outline-(--primary-button) 
              text-(--text-color-light) bg-(--input-background) border-(--input-border)
              ${error ? "border-red-500 outline-red-500 focus:outline-red-500" : ""}
              ${className}
            `}
            {...props}
          />
          {rightElement && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center">
              {rightElement}
            </div>
          )}
        </div>
        {error && (
          <span className="pl-5 text-sm text-red-500 normal-case">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
