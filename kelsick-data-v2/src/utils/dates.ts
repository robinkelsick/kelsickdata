export function formatResumeDate(
  date: string | null
): string {
  if (!date) return "Present";

  const [year, month] = date.split("-").map(Number);

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

export function formatDateRange(
  startDate: string,
  endDate: string | null
): string {
  return `${formatResumeDate(startDate)} - ${formatResumeDate(endDate)}`;
}