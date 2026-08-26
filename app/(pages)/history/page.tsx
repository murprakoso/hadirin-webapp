"use client";

import { useEffect, useRef } from "react";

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
import Button from "@/components/ui/Button";

import { formatWorkDuration } from "@/lib/date";

import { useHistory } from "./action";

export default function HistoryPage() {
  const {
    startDate,
    endDate,

    histories,

    loading,
    loadingMore,

    hasMore,

    error,

    filterOpen,
    hasFilter,

    setStartDate,
    setEndDate,

    loadMore,

    handleFilter,
    resetFilter,

    toggleFilter,
  } = useHistory();

  /**
   * =====================================================
   * SCROLL CONTAINER
   * =====================================================
   *
   * Container ini memiliki:
   *
   * overflow-y-auto
   *
   * sehingga digunakan sebagai root
   * IntersectionObserver.
   */
  const historyContainerRef = useRef<HTMLDivElement | null>(null);

  /**
   * =====================================================
   * LOAD MORE SENTINEL
   * =====================================================
   *
   * Element ini berada di paling bawah
   * daftar history.
   */
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  /**
   * =====================================================
   * INFINITE SCROLL
   * =====================================================
   */
  useEffect(() => {
    const container = historyContainerRef.current;

    const target = loadMoreRef.current;

    /**
     * Pastikan element tersedia.
     */
    if (!container || !target) {
      return;
    }

    /**
     * Tidak perlu observer jika
     * semua data sudah ditampilkan.
     */
    if (!hasMore) {
      return;
    }

    /**
     * Jangan membuat observer ketika
     * initial loading.
     */
    if (loading) {
      return;
    }

    console.log("IntersectionObserver aktif", {
      hasMore,
      loading,
      loadingMore,
    });

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (!entry?.isIntersecting) {
          return;
        }

        console.log("Sentinel terlihat → loadMore()");

        loadMore();
      },
      {
        /**
         * Gunakan scroll container
         * sebagai root.
         */
        root: container,

        /**
         * Mulai load sebelum benar-benar
         * mencapai bagian paling bawah.
         */
        rootMargin: "100px 0px 100px 0px",

        threshold: 0,
      },
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [hasMore, loading, loadingMore, loadMore]);

  /**
   * =====================================================
   * FORMAT DATE
   * =====================================================
   *
   * 2026-08-08
   * ↓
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
   * =====================================================
   * FORMAT TIME
   * =====================================================
   *
   * 08:01:23
   * ↓
   * 08:01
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

  return (
    <MobileContainer>
      <div className="flex h-screen flex-col">
        {/* ================================================= */}
        {/* Header */}
        {/* ================================================= */}

        <div className="shrink-0">
          <Header name="Riwayat Absensi" />
        </div>

        {/* ================================================= */}
        {/* Filter */}
        {/* ================================================= */}

        <div className="shrink-0 pb-4">
          <Card>
            {/* Filter Header */}

            <button
              type="button"
              onClick={toggleFilter}
              className="
                flex
                w-full
                items-center
                justify-between
                text-left
              "
            >
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold">Filter Periode</h2>

                  {hasFilter && (
                    <span
                      className="
                        rounded-full
                        bg-primary/10
                        px-2
                        py-0.5
                        text-[10px]
                        font-medium
                        text-primary
                      "
                    >
                      Aktif
                    </span>
                  )}
                </div>

                {!filterOpen && (
                  <p className="mt-1 text-xs text-gray-500">
                    {hasFilter
                      ? `${startDate || "..."} - ${endDate || "..."}`
                      : "Pilih rentang tanggal absensi"}
                  </p>
                )}
              </div>

              {filterOpen ? (
                <ChevronUp size={18} className="text-gray-400" />
              ) : (
                <ChevronDown size={18} className="text-gray-400" />
              )}
            </button>

            {/* Filter Content */}

            {filterOpen && (
              <div className="mt-4 space-y-4">
                <p className="text-xs text-gray-500">
                  Pilih rentang tanggal absensi
                </p>

                <div
                  className="
                    grid
                    grid-cols-1
                    gap-3
                    sm:grid-cols-[1fr_auto_1fr]
                    sm:items-end
                  "
                >
                  <InputDate
                    label="Mulai"
                    value={startDate}
                    onChange={setStartDate}
                  />

                  <span
                    className="
                      hidden
                      pb-2
                      text-center
                      text-gray-400
                      sm:block
                    "
                  >
                    -
                  </span>

                  <InputDate
                    label="Sampai"
                    value={endDate}
                    onChange={setEndDate}
                  />
                </div>

                {hasFilter && (
                  <div className="grid grid-cols-2 gap-3">
                    {/* Terapkan */}

                    <Button
                      type="button"
                      variant="primary"
                      fullWidth
                      onClick={handleFilter}
                      className="
                        px-4
                        py-2
                        text-sm
                        font-medium
                      "
                      loading={loading}
                      loadingText="Memuat..."
                    >
                      Terapkan
                    </Button>

                    {/* Reset */}

                    <Button
                      type="button"
                      variant="secondary"
                      fullWidth
                      onClick={resetFilter}
                      className="
                        bg-amber-50
                        px-4
                        py-2
                        text-sm
                        font-medium
                        text-amber-700
                        hover:bg-amber-100
                      "
                    >
                      Reset
                    </Button>
                  </div>
                )}
              </div>
            )}
          </Card>
        </div>

        {/* ================================================= */}
        {/* Error */}
        {/* ================================================= */}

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

        {/* ================================================= */}
        {/* History Scroll Container */}
        {/* ================================================= */}

        <div
          ref={historyContainerRef}
          className="
            mb-20
            min-h-0
            flex-1
            overflow-y-auto
            pb-10
          "
        >
          <div className="mt-5 space-y-4 pr-1">
            {/* ================================================= */}
            {/* Initial Loading */}
            {/* ================================================= */}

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
              /* ================================================= */
              /* Empty State */
              /* ================================================= */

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
              /* ================================================= */
              /* History List */
              /* ================================================= */

              histories.map((item) => (
                <Card key={item.id}>
                  <div className="flex justify-between gap-4">
                    {/* Information */}

                    <div className="min-w-0">
                      {/* Date */}

                      <p className="font-medium">{formatDate(item.date)}</p>

                      {/* Time */}

                      <div
                        className="
                            mt-3
                            space-y-1
                            text-sm
                            text-gray-500
                          "
                      >
                        {/* Masuk */}

                        <div className="flex items-center">
                          <LogIn
                            size={16}
                            className="
                                mr-1.5
                                text-success
                              "
                          />

                          <span>Masuk {formatTime(item.masuk)}</span>
                        </div>

                        {/* Keluar */}

                        <div className="flex items-center">
                          <LogOut
                            size={16}
                            className="
                                mr-1.5
                                text-danger
                              "
                          />

                          <span>Keluar {formatTime(item.keluar)}</span>
                        </div>
                      </div>

                      {/* Durasi */}

                      <div className="mt-3">
                        <p className="text-xs text-gray-400">Durasi kerja</p>

                        <p
                          className="
                              text-sm
                              font-semibold
                              text-text
                            "
                        >
                          {formatWorkDuration(item.masuk, item.keluar)}
                        </p>
                      </div>
                    </div>

                    {/* Status */}

                    <Badge variant="success">{item.status ?? "Hadir"}</Badge>
                  </div>
                </Card>
              ))
            )}

            {/* ================================================= */}
            {/* Infinite Scroll Sentinel */}
            {/* ================================================= */}

            {hasMore && !loading && (
              <div
                ref={loadMoreRef}
                className="
                    flex
                    min-h-16
                    items-center
                    justify-center
                    py-4
                  "
              >
                {loadingMore ? (
                  <div className="flex items-center">
                    <LoaderCircle
                      size={18}
                      className="
                          animate-spin
                          text-primary
                        "
                    />

                    <span className="ml-2 text-sm text-gray-500">
                      Memuat data berikutnya...
                    </span>
                  </div>
                ) : (
                  <span className="text-xs text-gray-300">
                    Scroll untuk memuat data
                  </span>
                )}
              </div>
            )}

            {/* ================================================= */}
            {/* End of History */}
            {/* ================================================= */}

            {!hasMore && histories.length > 0 && (
              <p
                className="
                    py-4
                    text-center
                    text-xs
                    text-gray-400
                  "
              >
                Semua riwayat telah ditampilkan.
              </p>
            )}
          </div>
        </div>

        {/* ================================================= */}
        {/* Bottom Navigation */}
        {/* ================================================= */}

        <BottomNavigation />
      </div>
    </MobileContainer>
  );
}
