import MobileContainer from "@/components/layout/MobileContainer";
import Header from "@/components/layout/Header";
import BottomNavigation from "@/components/layout/BottomNavigation";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";


const histories = [
  {
    date: "04 Agustus 2026",
    masuk: "08:01",
    keluar: "17:05",
    status: "Hadir",
  },
  {
    date: "03 Agustus 2026",
    masuk: "08:10",
    keluar: "17:02",
    status: "Hadir",
  },
];


export default function HistoryPage() {

  return (
    <MobileContainer>

      <div className="min-h-screen pb-24">

        <Header name="Riwayat Absensi" />


        <div className="space-y-4">

          {histories.map((item) => (

            <Card key={item.date}>

              <div className="flex justify-between">

                <div>
                  <p className="font-medium">
                    {item.date}
                  </p>

                  <div className="mt-3 text-sm text-gray-500">
                    Masuk {item.masuk}
                    <br />
                    Keluar {item.keluar}
                  </div>
                </div>


                <Badge variant="success">
                  {item.status}
                </Badge>

              </div>

            </Card>

          ))}

        </div>


        <BottomNavigation />

      </div>

    </MobileContainer>
  );
}