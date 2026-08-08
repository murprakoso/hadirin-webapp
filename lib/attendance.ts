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
