import MobileContainer from "@/components/layout/MobileContainer";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

export default function DashboardPage() {

  return (
    <MobileContainer>

      <div className="flex min-h-screen flex-col">

        {/* Header */}
        <header className="py-6">
          <h1 className="text-xl font-semibold">
            Selamat pagi 👋
          </h1>

          <p className="text-sm text-gray-500">
            Jangan lupa melakukan absensi
          </p>
        </header>


        {/* Status */}
        <Card>

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-gray-500">
                Status Hari Ini
              </p>

              <h2 className="mt-1 text-lg font-semibold">
                Belum Absen
              </h2>
            </div>


            <Badge>
              Pending
            </Badge>

          </div>

        </Card>


        {/* Action */}
        <div className="mt-5">

          <Button
            fullWidth
            variant="success"
          >
            Absen Masuk
          </Button>

        </div>


        {/* Time Info */}
        <div className="mt-5 space-y-4">

          <Card>

            <p className="text-sm text-gray-500">
              Jam Masuk
            </p>

            <p className="mt-2 text-2xl font-semibold">
              --:--
            </p>

          </Card>


          <Card>

            <p className="text-sm text-gray-500">
              Jam Keluar
            </p>

            <p className="mt-2 text-2xl font-semibold">
              --:--
            </p>

          </Card>

        </div>


      </div>

    </MobileContainer>
  );
}