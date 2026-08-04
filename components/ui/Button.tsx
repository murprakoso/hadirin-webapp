import { ButtonHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "success" | "danger";

  fullWidth?: boolean;

  loading?: boolean;

  loadingText?: string;
}

export default function Button({
  children,
  variant = "primary",
  fullWidth,
  loading = false,
  loadingText,
  disabled,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={loading || disabled}
      className={cn(
        "flex items-center justify-center gap-2",
        "rounded-xl px-4 py-3",
        "font-medium transition",
        "disabled:cursor-not-allowed",
        "disabled:opacity-70",

        {
          "bg-primary text-white hover:bg-secondary": variant === "primary",

          "bg-secondary text-white hover:bg-primary": variant === "secondary",

          "bg-success text-white": variant === "success",

          "bg-danger text-white": variant === "danger",
        },

        fullWidth && "w-full",

        className,
      )}
      {...props}
    >
      {loading && <Loader2 size={18} className="animate-spin" />}

      {loading ? (loadingText ?? "Loading...") : children}
    </button>
  );
}
