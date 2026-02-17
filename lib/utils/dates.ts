import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, parseISO } from "date-fns";

export function getLocalDateString(date?: Date): string {
  const d = date ?? new Date();
  return format(d, "yyyy-MM-dd");
}

export function getWeekRange(date: Date): { start: string; end: string } {
  const weekStart = startOfWeek(date, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(date, { weekStartsOn: 1 });
  return { start: format(weekStart, "yyyy-MM-dd"), end: format(weekEnd, "yyyy-MM-dd") };
}

export function getMonthRange(date: Date): { start: string; end: string } {
  return { start: format(startOfMonth(date), "yyyy-MM-dd"), end: format(endOfMonth(date), "yyyy-MM-dd") };
}

export function parseDateString(dateStr: string): Date {
  return parseISO(dateStr);
}
