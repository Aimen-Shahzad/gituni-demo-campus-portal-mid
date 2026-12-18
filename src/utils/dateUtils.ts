export function getCurrentSemester(referenceDate: Date = new Date()): string {
  const year = referenceDate.getUTCFullYear();
  const month = referenceDate.getUTCMonth() + 1;

  if (month <= 5) {
    return `Spring ${year}`;
  }
  if (month <= 8) {
    return `Summer ${year}`;
  }
  return `Fall ${year}`;
}

export function isWithinEnrollmentWindow(
  targetDate: Date = new Date()
): boolean {
  const dayOfMonth = targetDate.getUTCDate();
  return dayOfMonth >= 1 && dayOfMonth <= 28;
}

export function formatTermDate(value: Date | string): string {
  const parsed = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(parsed.getTime())) {
    return "Unknown date";
  }
  return parsed.toISOString().slice(0, 10);
}
