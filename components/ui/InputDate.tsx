"use client";

import { cn } from "@/lib/utils";


interface InputDateProps {
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  className?: string;
  disabled?: boolean;
  min?: string;
  max?: string;
}


export default function InputDate({
  value = "",
  onChange,
  label,
  className,
  disabled,
  min,
  max,
}: InputDateProps) {

  return (
    <div className="space-y-1">

      {label && (
        <label className="text-xs text-gray-500">
          {label}
        </label>
      )}


      <input
        type="date"
        value={value}
        min={min}
        max={max}
        disabled={disabled}
        onChange={(e) =>
          onChange?.(e.target.value)
        }
        className={cn(
          `
          h-10
          w-full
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
          className
        )}
      />

    </div>
  );
}