"use client";

import { useEffect, useState } from "react";

import { getAttendanceHistory, type AttendanceHistory } from "@/lib/attendance";

export function useHistory() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [histories, setHistories] = useState<AttendanceHistory[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filterOpen, setFilterOpen] = useState(false);

  /**
   * Apakah filter sedang digunakan
   */
  const hasFilter = Boolean(startDate || endDate);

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
   * Toggle filter
   */
  const toggleFilter = () => {
    setFilterOpen((prev) => !prev);
  };

  return {
    // state
    startDate,
    endDate,
    histories,
    loading,
    error,
    filterOpen,
    hasFilter,

    // setter
    setStartDate,
    setEndDate,

    // action
    loadHistory,
    handleFilter,
    resetFilter,
    toggleFilter,
  };
}
