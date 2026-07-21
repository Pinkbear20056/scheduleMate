export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

// grid column for each day (column 1 is the time-label column)
export const DAY_INDEX = { Mon: 2, Tue: 3, Wed: 4, Thu: 5, Fri: 6 };

export const DAY_LABELS = { Mon: "Mon", Tue: "Tue", Wed: "Wed", Thu: "Thu", Fri: "Fri" };

export const SLOT_MINUTES = 30;

export function toMinutes(time) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}
