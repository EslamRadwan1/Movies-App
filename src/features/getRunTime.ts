export function getRunTime(runtime?: number): string {
  if (!runtime) return "0h 0m";
  const hours = (runtime / 60).toFixed();
  const minutes = runtime % 60;

  return `${hours}h ${minutes}m`;
}
