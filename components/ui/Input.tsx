import {
  InputHTMLAttributes,
} from "react";


interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}


export default function Input({
  label,
  error,
  className = "",
  ...props
}: InputProps) {

  return (
    <div className="space-y-2">

      {label && (
        <label className="block text-sm font-medium text-text">
          {label}
        </label>
      )}


      <input
        className={`
          w-full
          rounded-xl
          border
          border-gray-200
          px-4
          py-3
          outline-none
          transition

          focus:border-primary
          focus:ring-2
          focus:ring-primary/20

          ${error ? "border-danger" : ""}
          ${className}
        `}
        {...props}
      />


      {error && (
        <p className="text-sm text-danger">
          {error}
        </p>
      )}

    </div>
  );
}