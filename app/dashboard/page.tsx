import MobileContainer from "@/components/layout/MobileContainer";

export default function DashboardPage() {
  return (
    <MobileContainer>
      <div className="flex min-h-screen flex-col">

        <header className="py-6">
          <h1 className="text-xl font-semibold">
            Dashboard
          </h1>

          <p className="text-sm text-gray-500">
            Selamat datang kembali
          </p>
        </header>


        <div
          className="
            rounded-2xl
            bg-white
            p-6
            shadow-sm
          "
        >
          <h2 className="font-semibold">
            Absensi Hari Ini
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Belum melakukan absensi
          </p>
        </div>


      </div>
    </MobileContainer>
  );
}