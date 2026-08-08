"use client";

import { cn } from "@/lib/utils";

interface InputDateProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "onChange"
> {
  label?: string;
  onChange?: (value: string) => void;
}

export default function InputDate({
  label,
  value = "",
  onChange,
  className,
  ...props
}: InputDateProps) {
  return (
    <div className="space-y-1">
      {label && <label className="text-xs text-gray-500">{label}</label>}

      <input
        type="date"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={cn(
          `
          h-10
          w-full
          min-w-0
          appearance-none
          rounded-lg
          border
          border-gray-200
          bg-white
          px-3
          text-sm
          text-text
          outline-none
          transition

          focus:border-primary
          focus:ring-2
          focus:ring-primary/20

          disabled:cursor-not-allowed
          disabled:bg-gray-100
          `,
          className,
        )}
        {...props}
      />
    </div>
  );
}
