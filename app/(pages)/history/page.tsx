"use client";

import { useEffect, useState } from "react";
import {
  LogIn,
  LogOut,
  LoaderCircle,
  ChevronUp,
  ChevronDown,
} from "lucide-react";

import MobileContainer from "@/components/layout/MobileContainer";
import Header from "@/components/layout/Header";
import BottomNavigation from "@/components/layout/BottomNavigation";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import InputDate from "@/components/ui/InputDate";

import { getAttendanceHistory, type AttendanceHistory } from "@/lib/attendance";
import { formatWorkDuration } from "@/lib/date";
import Button from "@/components/ui/Button";

export default function HistoryPage() {
  const [startDate, setStartDate] = useState("");

  const [endDate, setEndDate] = useState("");

  const [histories, setHistories] = useState<AttendanceHistory[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  /**
   * Ambil history dari API
   */
  const loadHistory = async (start = startDate, end = endDate) => {
    try {
      setLoading(true);
      setError("");

      const data = await getAttendanceHistory(
        start || undefined,
        end || undefined,
      );

      setHistories(data);
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Gagal mengambil riwayat absensi",
      );
    } finally {
      setLoading(false);
    }
  };

  /**
   * Load history pertama kali
   */
  useEffect(() => {
    loadHistory();
  }, []);

  /**
   * Terapkan filter
   */
  const handleFilter = async () => {
    if (startDate && endDate && startDate > endDate) {
      setError("Tanggal mulai tidak boleh lebih besar dari tanggal akhir.");

      return;
    }

    await loadHistory(startDate, endDate);
  };

  /**
   * Reset filter
   */
  const resetFilter = async () => {
    setStartDate("");
    setEndDate("");

    await loadHistory("", "");
  };

  /**
   * Format tanggal
   *
   * 2026-08-08
   * →
   * 08 Agustus 2026
   */
  const formatDate = (date: string) => {
    const [year, month, day] = date.split("-").map(Number);

    const value = new Date(year, month - 1, day);

    return value.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  /**
   * Format waktu
   *
   * 08:01:23 → 08:01
   */
  const formatTime = (time?: string | null) => {
    if (!time) {
      return "--:--";
    }

    if (/^\d{2}:\d{2}:\d{2}$/.test(time)) {
      return time.slice(0, 5);
    }

    return time;
  };

  const [filterOpen, setFilterOpen] = useState(false);
  // const resetFilter = () => {
  //   setStartDate("");
  //   setEndDate("");
  // };
  const hasFilter = Boolean(startDate || endDate);

  return (
    <MobileContainer>
      {/* <div className="min-h-screen pb-24"> */}
      <div className="flex h-screen flex-col">
        {/* Header */}
        <div className="shrink-0">
          <Header name="Riwayat Absensi" />
        </div>

        {/* Filter */}
        <div className="shrink-0 pb-4">
          {" "}
          <Card>
            {" "}
            {/* Filter Header */}{" "}
            <button
              type="button"
              onClick={() => setFilterOpen((prev) => !prev)}
              className=" flex w-full items-center justify-between text-left "
            >
              {" "}
              <div>
                {" "}
                <div className="flex items-center gap-2">
                  {" "}
                  <h2 className="text-sm font-semibold">
                    {" "}
                    Filter Periode{" "}
                  </h2>{" "}
                  {hasFilter && (
                    <span className=" rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary ">
                      {" "}
                      Aktif{" "}
                    </span>
                  )}{" "}
                </div>{" "}
                {!filterOpen && (
                  <p className="mt-1 text-xs text-gray-500">
                    {" "}
                    {hasFilter
                      ? `${startDate || "..."} - ${endDate || "..."}`
                      : "Pilih rentang tanggal absensi"}{" "}
                  </p>
                )}{" "}
              </div>{" "}
              {filterOpen ? (
                <ChevronUp size={18} className="text-gray-400" />
              ) : (
                <ChevronDown size={18} className="text-gray-400" />
              )}{" "}
            </button>{" "}
            {/* Filter Content */}{" "}
            {filterOpen && (
              <div className="mt-4 space-y-4">
                {" "}
                <p className="text-xs text-gray-500">
                  {" "}
                  Pilih rentang tanggal absensi{" "}
                </p>{" "}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
                  {" "}
                  <InputDate
                    label="Mulai"
                    value={startDate}
                    onChange={setStartDate}
                  />{" "}
                  <span className="hidden pb-2 text-center text-gray-400 sm:block">
                    {" "}
                    -{" "}
                  </span>{" "}
                  <InputDate
                    label="Sampai"
                    value={endDate}
                    onChange={setEndDate}
                  />{" "}
                </div>{" "}
                {hasFilter && (
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      type="button"
                      variant="primary"
                      fullWidth
                      onClick={handleFilter}
                      className="text-sm font-medium px-4 py-2"
                      loading={loading}
                      loadingText="Memuat..."
                    >
                      Terapkan
                    </Button>

                    <Button
                      type="button"
                      variant="secondary"
                      fullWidth
                      onClick={resetFilter}
                      className="text-sm font-medium px-4 py-2 bg-amber-50 text-amber-700 hover:bg-amber-100"
                    >
                      Reset
                    </Button>
                  </div>
                )}{" "}
              </div>
            )}{" "}
          </Card>{" "}
        </div>

        {/* Error */}
        {error && (
          <div
            className="
              mt-4
              rounded-xl
              bg-red-50
              px-4
              py-3
              text-sm
              text-red-600
            "
          >
            {error}
          </div>
        )}

        {/* History */}
        <div className="min-h-0 flex-1 overflow-y-auto pb-10 mb-20">
          <div className="mt-5 pr-1 space-y-4">
            {loading ? (
              <Card>
                <div
                  className="
                  flex
                  items-center
                  justify-center
                  py-6
                "
                >
                  <LoaderCircle
                    size={22}
                    className="
                    animate-spin
                    text-primary
                  "
                  />

                  <span className="ml-2 text-sm text-gray-500">
                    Memuat riwayat...
                  </span>
                </div>
              </Card>
            ) : histories.length === 0 ? (
              <Card>
                <div className="py-6 text-center">
                  <p className="text-sm font-medium">
                    Belum ada riwayat absensi
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Tidak ditemukan data pada periode yang dipilih.
                  </p>
                </div>
              </Card>
            ) : (
              histories.map((item) => (
                <Card key={item.id}>
                  <div className="flex justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-medium">{formatDate(item.date)}</p>

                      <div className="mt-3 space-y-1 text-sm text-gray-500">
                        <div className="flex items-center">
                          <LogIn size={16} className="mr-1.5 text-success" />

                          <span>Masuk {formatTime(item.masuk)}</span>
                        </div>

                        <div className="flex items-center">
                          <LogOut size={16} className="mr-1.5 text-danger" />

                          <span>Keluar {formatTime(item.keluar)}</span>
                        </div>
                      </div>

                      {/* Durasi */}
                      <div className="mt-3">
                        <p className="text-xs text-gray-400">Durasi kerja</p>

                        <p className="text-sm font-semibold text-text">
                          {formatWorkDuration(item.masuk, item.keluar)}
                        </p>
                      </div>
                    </div>

                    <Badge variant="success">{item.status ?? "Hadir"}</Badge>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>

        <BottomNavigation />
      </div>
    </MobileContainer>
  );
}
