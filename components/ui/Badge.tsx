import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "success" | "danger" | "warning" | "default";
}

export default function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        `
        inline-flex
        items-center
        justify-center

        h-6
        rounded-full

        px-3

        text-xs
        font-medium

        whitespace-nowrap
        `,

        {
          "bg-green-100 text-success": variant === "success",

          "bg-red-100 text-danger": variant === "danger",

          "bg-yellow-100 text-yellow-700": variant === "warning",

          "bg-gray-100 text-gray-600": variant === "default",
        },
      )}
    >
      {children}
    </span>
  );
}
