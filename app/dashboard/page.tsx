import AttendanceCard from "@/components/attendance/AttendanceCard";
import BottomNavigation from "@/components/layout/BottomNavigation";
import Header from "@/components/layout/Header";
import MobileContainer from "@/components/layout/MobileContainer";
import LiveClock from "@/components/shared/LiveClock";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <MobileContainer>
      <div className="min-h-screen pb-24">
        <Header name={user?.name ?? "User"} />

        <main className="space-y-5">
          <LiveClock />
          <AttendanceCard />
        </main>

        <BottomNavigation />
      </div>
    </MobileContainer>
  );
}
