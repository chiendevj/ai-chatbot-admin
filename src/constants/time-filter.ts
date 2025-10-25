import dayjs from "dayjs";

export const FILTER_MONTHS = Array.from({ length: 12 }).map((_, month) => {
  return {
    label: dayjs().month(month).format("MMMM"),
    value: month + "",
  };
});

export const FILTER_DAYS = Array.from({ length: 7 }).map((_, day) => {
  // 2025-09-15 is default Monday
  return {
    label: dayjs("2025-09-15").add(day, "day").format("dddd"),
    value: day + "",
  };
});

export const FILTER_HOURS: string[] = Array.from({ length: 24 }, (_, i) => {
  const suffix = i < 12 ? "AM" : "PM";
  const hour = i % 12 === 0 ? 12 : i % 12;
  return `${hour} ${suffix}`;
});

export function getLatestMonths() {
  const labels: string[] = [];

  const recentMonth = dayjs().month();
  const filterMonths = Array.from({ length: 12 }).map((_, month) =>
    dayjs().month(month).format("MMM"),
  );

  labels.push(...filterMonths.filter((_, month) => month > recentMonth));
  labels.push(...filterMonths.filter((_, month) => month <= recentMonth));

  return labels;
}
