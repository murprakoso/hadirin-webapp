import AttendanceCard from "@/components/attendance/AttendanceCard";
import BottomNavigation from "@/components/layout/BottomNavigation";
import Header from "@/components/layout/Header";
import MobileContainer from "@/components/layout/MobileContainer";

export default function DashboardPage() {
  return (
    <MobileContainer>
      <div className="min-h-screen pb-24">
        <Header name="Eko" />

        <main className="space-y-5">
          <AttendanceCard />
        </main>

        <BottomNavigation />
      </div>
    </MobileContainer>
  );
}
