"use client";
import MobileContainer from "@/components/layout/MobileContainer";
import Header from "@/components/layout/Header";
import BottomNavigation from "@/components/layout/BottomNavigation";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { useState } from "react";
import { filterByDateRange } from "@/lib/date";
import InputDate from "@/components/ui/InputDate";
import { LogIn, LogOut } from "lucide-react";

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
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const filteredHistories = filterByDateRange(histories, startDate, endDate);

  const resetFilter = () => {
    setStartDate("");
    setEndDate("");
  };

  return (
    <MobileContainer>
      <div className="min-h-screen pb-24">
        <Header name="Riwayat Absensi" />

        <Card>
          <div className="space-y-4">
            <div>
              <h2 className="text-sm font-semibold">Filter Periode</h2>

              <p className="text-xs text-gray-500">
                Pilih rentang tanggal absensi
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
              <InputDate
                label="Mulai"
                value={startDate}
                onChange={setStartDate}
              />

              <span className="hidden pb-2 text-center text-gray-400 sm:block">
                -
              </span>

              <InputDate label="Sampai" value={endDate} onChange={setEndDate} />
            </div>

            {(startDate || endDate) && (
              <button
                onClick={resetFilter}
                className="
                  text-sm
                  font-medium
                  text-primary
                "
              >
                Reset filter
              </button>
            )}
          </div>
        </Card>

        <div className="mt-5 space-y-4">
          {histories.map((item) => (
            <Card key={item.date}>
              <div className="flex justify-between">
                <div>
                  <p className="font-medium">{item.date}</p>

                  <div className="mt-3 text-sm text-gray-500">
                    <LogIn
                      size={16}
                      className="inline-block mr-1 text-success"
                    />
                    Masuk {item.masuk}
                    <br />
                    <LogOut
                      size={16}
                      className="inline-block mr-1 text-danger"
                    />
                    Keluar {item.keluar}
                  </div>
                </div>

                <Badge variant="success">{item.status}</Badge>
              </div>
            </Card>
          ))}
        </div>

        <BottomNavigation />
      </div>
    </MobileContainer>
  );
}
