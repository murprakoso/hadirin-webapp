export interface AttendanceStatus {
  date: string;
  checkedIn: boolean;
  checkedOut: boolean;
  masuk: string | null;
  keluar: string | null;
  status: string | null;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

/**
 * History absensi interface
 * @property {string | number} id - ID absensi
 * @property {string} date - Tanggal absensi
 * @property {string | null} masuk - Waktu absen masuk
 * @property {string | null} keluar - Waktu absen keluar
 * @property {string | null} status - Status absensi (Hadir, Sakit, Izin, Alpha)
 */
export interface AttendanceHistory {
  id: string | number;
  date: string;
  masuk: string | null;
  keluar: string | null;
  status: string | null;
}

export async function getAttendanceStatus() {
  const response = await fetch("/api/attendance/status", {
    method: "GET",
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Gagal mengambil status absensi");
  }

  return result.data as AttendanceStatus;
}

export async function checkIn() {
  const response = await fetch("/api/attendance/check-in", {
    method: "POST",
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Gagal melakukan absen masuk");
  }

  return result;
}

export async function checkOut() {
  const response = await fetch("/api/attendance/check-out", {
    method: "POST",
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Gagal melakukan absen keluar");
  }

  return result;
}

export async function getAttendanceHistory(
  startDate?: string,
  endDate?: string,
): Promise<AttendanceHistory[]> {
  const params = new URLSearchParams();

  if (startDate) {
    params.set("startDate", startDate);
  }

  if (endDate) {
    params.set("endDate", endDate);
  }

  const query = params.toString();

  const response = await fetch(
    `/api/attendance/history${query ? `?${query}` : ""}`,
    {
      method: "GET",
      cache: "no-store",
    },
  );

  const result = await response.json();

  console.log("History API response:", {
    status: response.status,
    ok: response.ok,
    result,
  });

  if (!response.ok || !result.success) {
    throw new Error(
      result.message ?? `Gagal mengambil history absensi (${response.status})`,
    );
  }

  return result.data ?? [];
}
