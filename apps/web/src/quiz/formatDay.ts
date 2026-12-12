// `YYYY-MM-DD` dates are parsed as UTC midnight: format in UTC too, so the day doesn't shift.
const day = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const dayWithYear = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** "Jeudi 10 décembre", with the year only when it isn't this one: a quiz's day, under its title. */
export function formatDay(isoDate: string): string {
  const date = new Date(isoDate);
  const text = (date.getUTCFullYear() === new Date().getFullYear() ? day : dayWithYear).format(date);
  return text.charAt(0).toUpperCase() + text.slice(1);
}
