"use client";

import { LogIn } from "lucide-react";
import MobileContainer from "@/components/layout/MobileContainer";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.SubmitEvent) => {
    e.preventDefault();

    // bypass login sementara
    router.push("/dashboard");
  };

  return (
    <MobileContainer>
      <div className="flex min-h-screen flex-col justify-center">
        {/* Header */}
        <div className="mb-8 text-center">
          <div
            className="
              mx-auto mb-4
              flex h-16 w-16
              items-center justify-center
              rounded-2xl
              bg-primary
              text-white
            "
          >
            <LogIn size={32} />
          </div>

          <h1 className="text-2xl font-semibold">Selamat Datang</h1>

          <p className="mt-2 text-sm text-gray-500">
            Silakan login untuk melakukan absensi
          </p>
        </div>

        {/* Card */}
        <div
          className="
            rounded-2xl
            bg-white
            p-6
            shadow-sm
          "
        >
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium">Username</label>

              <input
                type="text"
                placeholder="Masukkan username"
                className="
                  w-full
                  rounded-xl
                  border border-gray-200
                  px-4 py-3
                  outline-none
                  focus:border-primary
                  focus:ring-2
                  focus:ring-primary/20
                "
              />
            </div>

            <button
              type="submit"
              className="
                w-full
                rounded-xl
                bg-primary
                py-3
                font-medium
                text-white
                hover:bg-secondary
              "
            >
              Login
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          Absensi App © 2026
        </p>
      </div>
    </MobileContainer>
  );
}
