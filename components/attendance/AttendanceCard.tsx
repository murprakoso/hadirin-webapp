"use client";

import { useEffect, useState } from "react";
import { Clock, LogIn, LogOut, LoaderCircle, Timer } from "lucide-react";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

import {
  checkIn,
  checkOut,
  getAttendanceStatus,
  type AttendanceStatus,
} from "@/lib/attendance";

// ============================================
// Helper
// ============================================

/**
 * Mengubah HH:mm:ss menjadi total detik
 */
function timeToSeconds(time?: string | null) {
  if (!time) {
    return null;
  }

  const match = time.match(/^(\d{2}):(\d{2}):(\d{2})$/);

  if (!match) {
    return null;
  }

  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const seconds = Number(match[3]);

  return hours * 60 * 60 + minutes * 60 + seconds;
}

/**
 * Mengubah Date menjadi total detik
 */
function dateToSeconds(date: Date) {
  return date.getHours() * 60 * 60 + date.getMinutes() * 60 + date.getSeconds();
}

/**
 * Menghitung durasi kerja
 */
function calculateDuration(startTime?: string | null, endTime?: string | null) {
  const start = timeToSeconds(startTime);

  if (start === null) {
    return 0;
  }

  const end = endTime ? timeToSeconds(endTime) : dateToSeconds(new Date());

  if (end === null) {
    return 0;
  }

  let duration = end - start;

  // Antisipasi jika melewati tengah malam
  if (duration < 0) {
    duration += 24 * 60 * 60;
  }

  return duration;
}

/**
 * Format durasi menjadi HH:mm:ss
 */
function formatDuration(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);

  const minutes = Math.floor((totalSeconds % 3600) / 60);

  const seconds = totalSeconds % 60;

  return [
    String(hours).padStart(2, "0"),
    String(minutes).padStart(2, "0"),
    String(seconds).padStart(2, "0"),
  ].join(":");
}

/**
 * Format waktu untuk tampilan
 *
 * 08:01:23 -> 08:01
 */
function formatTime(time?: string | null) {
  if (!time) {
    return "--:--";
  }

  // Format HH:mm:ss
  if (/^\d{2}:\d{2}:\d{2}$/.test(time)) {
    return time.slice(0, 5);
  }

  // Fallback jika masih berupa Date string
  const date = new Date(time);

  if (!Number.isNaN(date.getTime())) {
    return date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  }

  return "--:--";
}

// ============================================
// Component
// ============================================

export default function AttendanceCard() {
  const [attendance, setAttendance] = useState<AttendanceStatus | null>(null);

  const [loading, setLoading] = useState(true);

  const [actionLoading, setActionLoading] = useState(false);

  const [error, setError] = useState("");

  /**
   * Counter jam kerja
   */
  const [workDuration, setWorkDuration] = useState(0);

  /**
   * Ambil status absensi hari ini
   */
  const loadAttendance = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAttendanceStatus();

      setAttendance(data);
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Gagal mengambil status absensi",
      );
    } finally {
      setLoading(false);
    }
  };

  /**
   * Load status pertama kali
   */
  useEffect(() => {
    loadAttendance();
  }, []);

  /**
   * Counter jam kerja
   *
   * Jika sudah masuk:
   * counter berjalan setiap detik.
   *
   * Jika sudah keluar:
   * counter berhenti pada waktu keluar.
   */
  useEffect(() => {
    if (!attendance?.checkedIn) {
      setWorkDuration(0);
      return;
    }

    const updateDuration = () => {
      const duration = calculateDuration(
        attendance.masuk,
        attendance.checkedOut ? attendance.keluar : null,
      );

      setWorkDuration(duration);
    };

    // Hitung langsung
    updateDuration();

    // Jika belum keluar,
    // update setiap detik
    if (!attendance.checkedOut) {
      const interval = setInterval(updateDuration, 1000);

      return () => {
        clearInterval(interval);
      };
    }
  }, [
    attendance?.checkedIn,
    attendance?.checkedOut,
    attendance?.masuk,
    attendance?.keluar,
  ]);

  /**
   * Absen masuk
   */
  const handleCheckIn = async () => {
    try {
      setActionLoading(true);
      setError("");

      await checkIn();

      await loadAttendance();
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error ? error.message : "Gagal melakukan absen masuk",
      );
    } finally {
      setActionLoading(false);
    }
  };

  /**
   * Absen keluar
   */
  const handleCheckOut = async () => {
    try {
      setActionLoading(true);
      setError("");

      await checkOut();

      await loadAttendance();
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error ? error.message : "Gagal melakukan absen keluar",
      );
    } finally {
      setActionLoading(false);
    }
  };

  /**
   * Loading pertama kali
   */
  if (loading) {
    return (
      <Card>
        <div className="flex items-center justify-center py-6">
          <LoaderCircle size={22} className="animate-spin text-primary" />

          <span className="ml-2 text-sm text-gray-500">Memuat absensi...</span>
        </div>
      </Card>
    );
  }

  const checkedIn = attendance?.checkedIn ?? false;

  const checkedOut = attendance?.checkedOut ?? false;

  const statusText = checkedOut
    ? "Absensi Lengkap"
    : checkedIn
      ? "Sudah Absen Masuk"
      : "Belum Absen";

  const badgeText = checkedOut ? "Selesai" : checkedIn ? "Hadir" : "Belum";

  return (
    <Card>
      {/* Status */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">Status Absensi</p>

          <h2 className="mt-1 text-lg font-semibold">{statusText}</h2>
        </div>

        <Badge variant={checkedIn ? "success" : undefined}>{badgeText}</Badge>
      </div>

      {/* Time */}
      <div
        className="
          mt-6
          grid
          grid-cols-2
          gap-4
        "
      >
        {/* Masuk */}
        <div
          className="
            rounded-xl
            bg-background
            p-4
          "
        >
          <div className="flex items-center gap-2">
            <LogIn size={18} className="text-success" />

            <span className="text-sm text-gray-500">Masuk</span>
          </div>

          <p className="mt-2 text-xl font-semibold">
            {formatTime(attendance?.masuk)}
          </p>
        </div>

        {/* Keluar */}
        <div
          className="
            rounded-xl
            bg-background
            p-4
          "
        >
          <div className="flex items-center gap-2">
            <LogOut size={18} className="text-danger" />

            <span className="text-sm text-gray-500">Keluar</span>
          </div>

          <p className="mt-2 text-xl font-semibold">
            {formatTime(attendance?.keluar)}
          </p>
        </div>
      </div>

      {/* Work Duration */}
      {checkedIn && (
        <div
          className="
            mt-4
            rounded-xl
            bg-background
            p-4
          "
        >
          <div className="flex items-center gap-2">
            <Timer size={18} className="text-primary" />

            <span className="text-sm text-gray-500">Total Jam Kerja</span>
          </div>

          <p
            className="
              mt-2
              text-2xl
              font-semibold
              tracking-wide
            "
          >
            {formatDuration(workDuration)}
          </p>

          {!checkedOut && (
            <p className="mt-1 text-xs text-gray-400">Waktu kerja berjalan</p>
          )}
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="mt-4 text-center text-sm text-red-600">{error}</p>
      )}

      {/* Button */}
      <div className="mt-6">
        {/* Belum masuk */}
        {!checkedIn && (
          <Button
            variant="success"
            fullWidth
            onClick={handleCheckIn}
            disabled={actionLoading}
          >
            {actionLoading ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Memproses...
              </>
            ) : (
              <>
                <Clock size={18} />
                Absen Masuk
              </>
            )}
          </Button>
        )}

        {/* Sudah masuk, belum keluar */}
        {checkedIn && !checkedOut && (
          <Button
            variant="danger"
            fullWidth
            onClick={handleCheckOut}
            disabled={actionLoading}
          >
            {actionLoading ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Memproses...
              </>
            ) : (
              <>
                <Clock size={18} />
                Absen Keluar
              </>
            )}
          </Button>
        )}

        {/* Sudah lengkap */}
        {checkedIn && checkedOut && (
          <div
            className="
              rounded-xl
              bg-green-50
              px-4
              py-3
              text-center
              text-sm
              font-medium
              text-green-700
            "
          >
            Absensi hari ini sudah lengkap
          </div>
        )}
      </div>
    </Card>
  );
}
