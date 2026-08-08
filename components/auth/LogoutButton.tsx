"use client";

import { LoaderCircle, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface LogoutButtonProps {
  name?: string;
}

export default function LogoutButton({ name = "User" }: LogoutButtonProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message);
      }

      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);

      setLoading(false);
    }
  };

  return (
    <div className="group relative">
      {/* Button */}
      <button
        type="button"
        onClick={handleLogout}
        disabled={loading}
        aria-label={`Logout sebagai ${name}`}
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-full
          bg-white
          shadow-sm
          transition

          hover:bg-gray-50
          active:scale-95

          disabled:cursor-not-allowed
          disabled:opacity-70
        "
      >
        {loading ? (
          <LoaderCircle
            size={20}
            className="
              animate-spin
              text-red-500
            "
          />
        ) : (
          <LogOut size={20} className="text-red-500" />
        )}
      </button>

      {/* Tooltip */}
      <div
        className="
          pointer-events-none
          absolute
          right-0
          top-full
          z-50
          mt-2

          whitespace-nowrap
          rounded-lg
          bg-gray-900
          px-3
          py-2

          text-xs
          text-white

          opacity-0
          shadow-lg
          transition-opacity
          duration-200

          group-hover:opacity-100
        "
      >
        Logout sebagai {name}
      </div>
    </div>
  );
}
