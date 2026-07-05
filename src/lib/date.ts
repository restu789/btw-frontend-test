export function formatToWIB(date: string) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jakarta"
  }).format(new Date(date));
}

export function formatForInput(date: string) {
  const current = new Date(date);
  const offset = current.getTimezoneOffset();
  const localDate = new Date(current.getTime() - offset * 60 * 1000);
  return localDate.toISOString().slice(0, 16);
}