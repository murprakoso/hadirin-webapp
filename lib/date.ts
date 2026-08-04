import { AttendanceHistory } from "@/types/attendance";


export function filterByDateRange(
  data: AttendanceHistory[],
  startDate?: string,
  endDate?: string
) {

  return data.filter((item) => {

    if (!startDate && !endDate) {
      return true;
    }


    const itemDate = item.date;


    if (
      startDate &&
      itemDate < startDate
    ) {
      return false;
    }


    if (
      endDate &&
      itemDate > endDate
    ) {
      return false;
    }


    return true;
  });
}