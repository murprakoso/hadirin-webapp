"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { getAttendanceHistory, type AttendanceHistory } from "@/lib/attendance";

const PAGE_SIZE = 5;

export function useHistory() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [histories, setHistories] = useState<AttendanceHistory[]>([]);

  const [page, setPage] = useState(1);

  const [hasMore, setHasMore] = useState(true);

  const [loading, setLoading] = useState(true);

  const [loadingMore, setLoadingMore] = useState(false);

  const [error, setError] = useState("");

  const [filterOpen, setFilterOpen] = useState(false);

  /**
   * Lock untuk mencegah multiple request
   * loadMore secara bersamaan.
   */
  const loadingMoreRef = useRef(false);

  /**
   * Menyimpan halaman terakhir
   * secara synchronous.
   */
  const pageRef = useRef(1);

  /**
   * Menyimpan status hasMore
   * secara synchronous.
   */
  const hasMoreRef = useRef(true);

  /**
   * ID request.
   *
   * Digunakan supaya response dari request
   * lama tidak menimpa hasil filter terbaru.
   */
  const requestIdRef = useRef(0);

  /**
   * Apakah filter sedang aktif.
   */
  const hasFilter = Boolean(startDate || endDate);

  /**
   * =====================================================
   * LOAD PAGE PERTAMA
   * =====================================================
   */
  const loadHistory = useCallback(
    async (start = startDate, end = endDate) => {
      /**
       * Request baru.
       */
      const requestId = ++requestIdRef.current;

      try {
        setLoading(true);
        setError("");

        /**
         * Reset status pagination
         * sebelum request.
         */
        loadingMoreRef.current = false;

        pageRef.current = 1;

        hasMoreRef.current = true;

        setPage(1);
        setHasMore(true);

        console.log("Loading history:", {
          page: 1,
          limit: PAGE_SIZE,
          startDate: start || undefined,
          endDate: end || undefined,
        });

        const result = await getAttendanceHistory(
          start || undefined,
          end || undefined,
          1,
          PAGE_SIZE,
        );

        /**
         * Kalau ada request yang lebih baru,
         * abaikan response ini.
         */
        if (requestId !== requestIdRef.current) {
          return;
        }

        /**
         * Ganti seluruh data.
         */
        setHistories(result.data);

        /**
         * Update pagination.
         */
        pageRef.current = 1;

        setPage(1);

        hasMoreRef.current = result.hasMore;

        setHasMore(result.hasMore);

        console.log("History page 1 loaded:", {
          dataLength: result.data.length,
          hasMore: result.hasMore,
        });
      } catch (error) {
        /**
         * Jangan tampilkan error dari
         * request lama.
         */
        if (requestId !== requestIdRef.current) {
          return;
        }

        console.error(error);

        setError(
          error instanceof Error
            ? error.message
            : "Gagal mengambil riwayat absensi",
        );
      } finally {
        if (requestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    },
    [startDate, endDate],
  );

  /**
   * =====================================================
   * LOAD PAGE BERIKUTNYA
   * =====================================================
   */
  const loadMore = useCallback(async () => {
    /**
     * Jangan melakukan request jika:
     *
     * 1. initial loading masih berjalan
     * 2. request loadMore sedang berjalan
     * 3. tidak ada halaman berikutnya
     */
    if (loading) {
      console.log("loadMore dibatalkan: initial loading");

      return;
    }

    if (loadingMoreRef.current) {
      console.log("loadMore dibatalkan: request masih berjalan");

      return;
    }

    if (!hasMoreRef.current) {
      console.log("loadMore dibatalkan: tidak ada data berikutnya");

      return;
    }

    /**
     * Lock request.
     */
    loadingMoreRef.current = true;

    setLoadingMore(true);
    setError("");

    /**
     * Halaman berikutnya.
     */
    const nextPage = pageRef.current + 1;

    /**
     * Simpan request ID saat ini.
     */
    const requestId = requestIdRef.current;

    try {
      console.log("Loading next history page:", {
        currentPage: pageRef.current,

        nextPage,

        limit: PAGE_SIZE,

        startDate: startDate || undefined,

        endDate: endDate || undefined,
      });

      const result = await getAttendanceHistory(
        startDate || undefined,
        endDate || undefined,
        nextPage,
        PAGE_SIZE,
      );

      /**
       * Jika user sudah mengganti filter
       * ketika request masih berjalan,
       * abaikan response ini.
       */
      if (requestId !== requestIdRef.current) {
        return;
      }

      /**
       * Jika API mengembalikan data kosong,
       * berarti tidak ada halaman berikutnya.
       */
      if (result.data.length === 0) {
        pageRef.current = nextPage;

        setPage(nextPage);

        hasMoreRef.current = false;

        setHasMore(false);

        console.log("Tidak ada data pada page:", nextPage);

        return;
      }

      /**
       * Tambahkan data baru
       * ke history sebelumnya.
       */
      setHistories((prev) => [...prev, ...result.data]);

      /**
       * Update halaman.
       */
      pageRef.current = nextPage;

      setPage(nextPage);

      /**
       * Update hasMore.
       */
      hasMoreRef.current = result.hasMore;

      setHasMore(result.hasMore);

      console.log("History page loaded:", {
        page: nextPage,

        dataLength: result.data.length,

        total: result.total,

        hasMore: result.hasMore,
      });
    } catch (error) {
      if (requestId !== requestIdRef.current) {
        return;
      }

      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Gagal memuat riwayat berikutnya",
      );
    } finally {
      /**
       * Unlock request.
       */
      loadingMoreRef.current = false;

      setLoadingMore(false);
    }
  }, [loading, startDate, endDate]);

  /**
   * =====================================================
   * INITIAL LOAD
   * =====================================================
   */
  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  /**
   * =====================================================
   * FILTER
   * =====================================================
   */
  const handleFilter = async () => {
    if (startDate && endDate && startDate > endDate) {
      setError("Tanggal mulai tidak boleh lebih besar dari tanggal akhir.");

      return;
    }

    await loadHistory(startDate, endDate);
  };

  /**
   * =====================================================
   * RESET FILTER
   * =====================================================
   */
  const resetFilter = async () => {
    setStartDate("");
    setEndDate("");

    await loadHistory("", "");
  };

  /**
   * =====================================================
   * TOGGLE FILTER
   * =====================================================
   */
  const toggleFilter = () => {
    setFilterOpen((prev) => !prev);
  };

  return {
    startDate,
    endDate,

    histories,

    page,

    loading,
    loadingMore,

    hasMore,

    error,

    filterOpen,
    hasFilter,

    setStartDate,
    setEndDate,

    loadHistory,
    loadMore,

    handleFilter,
    resetFilter,

    toggleFilter,
  };
}
