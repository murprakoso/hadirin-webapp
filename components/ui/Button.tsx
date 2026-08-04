import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";


interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "secondary"
    | "success"
    | "danger";

  fullWidth?: boolean;
}


export default function Button({
  children,
  variant = "primary",
  fullWidth,
  className,
  ...props
}: ButtonProps) {


  return (
    <button
      className={cn(

        "rounded-xl px-4 py-3 font-medium transition",

        {
          "bg-primary text-white hover:bg-secondary":
            variant === "primary",

          "bg-secondary text-white hover:bg-primary":
            variant === "secondary",

          "bg-success text-white":
            variant === "success",

          "bg-danger text-white":
            variant === "danger",
        },

        fullWidth && "w-full",

        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}