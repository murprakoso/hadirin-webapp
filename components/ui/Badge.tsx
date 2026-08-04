import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?:
    | "success"
    | "danger"
    | "warning"
    | "default";
}

export default function Badge({
  children,
  variant = "default",
}: BadgeProps) {

  return (
    <span
      className={cn(
        "rounded-full px-3 py-1 text-xs font-medium",

        {
          "bg-green-100 text-success":
            variant === "success",

          "bg-red-100 text-danger":
            variant === "danger",

          "bg-yellow-100 text-yellow-700":
            variant === "warning",

          "bg-gray-100 text-gray-600":
            variant === "default",
        }
      )}
    >
      {children}
    </span>
  );
}