export function getFullDate(releaseDate: string): string {
  if (!releaseDate) return "N/A";

  return new Intl.DateTimeFormat("en-Us", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${releaseDate}T00:00:00Z`));
}
