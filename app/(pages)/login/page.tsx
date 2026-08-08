"use client";

import { LogIn } from "lucide-react";
import MobileContainer from "@/components/layout/MobileContainer";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.SubmitEvent) => {
    e.preventDefault();

    console.log("handleLogin", username);
    setError("");

    // setLoading(true);

    // // simulasi request API
    // await new Promise((resolve) => setTimeout(resolve, 1500));

    // // bypass login sementara
    // router.push("/daihboard");

    if (!username.trim()) {
      setError("Username wajib diisi");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/auth/login", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          username: username.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.message || "Login gagal");

        return;
      }

      router.push("/dashboard");

      router.refresh();
    } catch (error) {
      console.error(error);

      setError("Tidak dapat terhubung ke server");
    } finally {
      setLoading(false);
    }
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
            <Input
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              disabled={loading}
              placeholder="Masukan username..."
            />

            {error && <p className="text-sm text-red-600">{error}</p>}

            <Button
              type="submit"
              fullWidth
              loading={loading}
              loadingText="Memproses..."
            >
              Login
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          Absensi App © 2026
        </p>
      </div>
    </MobileContainer>
  );
}
