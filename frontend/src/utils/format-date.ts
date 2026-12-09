export function formatDate(dateString: string): string {
  if (!dateString) return "";
  const parts = dateString.split("-");
  const date =
    parts.length === 3 && parts[0].length === 2
      ? new Date(`${parts[2]}-${parts[1]}-${parts[0]}`)
      : new Date(dateString);

  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
export function apiDateToInputDate(apiDate: string): string {
  const parts = apiDate.split("-");
  if (parts.length !== 3) return apiDate;
  const [day, month, year] = parts;
  return `${year}-${month}-${day}`;
}
export function inputDateToApiDate(inputDate: string): string {
  const parts = inputDate.split("-");
  if (parts.length !== 3) return inputDate;
  const [year, month, day] = parts;
  return `${day}-${month}-${year}`;
}