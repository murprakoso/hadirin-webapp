import { AttendanceHistory } from "@/types/attendance";

/**
 * Memfilter data berdasarkan rentang tanggal
 * @param data
 * @param startDate
 * @param endDate
 * @returns
 */
export function filterByDateRange(
  data: AttendanceHistory[],
  startDate?: string,
  endDate?: string,
) {
  return data.filter((item) => {
    if (!startDate && !endDate) {
      return true;
    }

    const itemDate = item.date;

    if (startDate && itemDate < startDate) {
      return false;
    }

    if (endDate && itemDate > endDate) {
      return false;
    }

    return true;
  });
}

/**
 * Menghitung durasi kerja berdasarkan waktu masuk dan keluar
 * @param masuk
 * @param keluar
 * @returns
 */
export function calculateWorkDuration(
  masuk?: string | null,
  keluar?: string | null,
) {
  if (!masuk || !keluar) {
    return null;
  }

  const parseTime = (value: string) => {
    const [hours, minutes, seconds = 0] = value.split(":").map(Number);

    return hours * 60 * 60 + minutes * 60 + seconds;
  };

  const start = parseTime(masuk);
  const end = parseTime(keluar);

  let duration = end - start;

  // Jika melewati tengah malam
  if (duration < 0) {
    duration += 24 * 60 * 60;
  }

  const hours = Math.floor(duration / 3600);

  const minutes = Math.floor((duration % 3600) / 60);

  const seconds = duration % 60;

  return {
    hours,
    minutes,
    seconds,
    totalSeconds: duration,
  };
}

/**
 * Memformat durasi kerja menjadi string yang lebih mudah dibaca
 * @param masuk 
 * @param keluar 
 * @returns 
 */
export function formatWorkDuration(
  masuk?: string | null,
  keluar?: string | null,
) {
  const duration = calculateWorkDuration(masuk, keluar);

  if (!duration) {
    return "--";
  }

  const { hours, minutes, seconds } = duration;

  return `${hours}j ${minutes}m ${seconds}d`;
}
