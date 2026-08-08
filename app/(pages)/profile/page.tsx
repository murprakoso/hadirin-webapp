import MobileContainer from "@/components/layout/MobileContainer";
import BottomNavigation from "@/components/layout/BottomNavigation";
import Card from "@/components/ui/Card";

export default function ProfilePage() {
  return (
    <MobileContainer>
      <div className="min-h-screen pb-24">
        <header className="py-6 text-center">
          <div
            className="
              mx-auto
              flex
              h-20
              w-20
              items-center
              justify-center
              rounded-full
              bg-primary
              text-2xl
              font-semibold
              text-white
            "
          >
            E
          </div>

          <h1 className="mt-4 text-xl font-semibold">Eko</h1>

          <p className="text-sm text-gray-500">Karyawan</p>
        </header>

        <Card>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Username</p>

              <p className="font-medium">eko</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Jabatan</p>

              <p className="font-medium">Staff</p>
            </div>
          </div>
        </Card>

        <BottomNavigation />
      </div>
    </MobileContainer>
  );
}
