"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = () => {
    console.log("logout");
    router.push("/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="
        flex h-10 w-10
        items-center justify-center
        rounded-full
        bg-white
        shadow-sm
      "
    >
      <LogOut size={20} className="text-red-500" />
    </button>
  );
}
