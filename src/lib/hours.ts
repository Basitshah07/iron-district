// Mon–Sat 6:00–23:00, Sun 8:00–20:00 (demo hours from data/gym.ts)
export type DayHours = { day: string; label: string; open: number; close: number };
export const weekHours: DayHours[] = [
  { day: "Monday", label: "6:00 AM – 11:00 PM", open: 6, close: 23 },
  { day: "Tuesday", label: "6:00 AM – 11:00 PM", open: 6, close: 23 },
  { day: "Wednesday", label: "6:00 AM – 11:00 PM", open: 6, close: 23 },
  { day: "Thursday", label: "6:00 AM – 11:00 PM", open: 6, close: 23 },
  { day: "Friday", label: "6:00 AM – 11:00 PM", open: 6, close: 23 },
  { day: "Saturday", label: "6:00 AM – 11:00 PM", open: 6, close: 23 },
  { day: "Sunday", label: "8:00 AM – 8:00 PM", open: 8, close: 20 },
];
// JS getDay(): 0=Sunday … 6=Saturday → index into Mon-first array
export const todayIndex = (d: Date) => (d.getDay() + 6) % 7;
export function openStatus(now: Date): { open: boolean; message: string } {
  const idx = todayIndex(now);
  const today = weekHours[idx];
  const hour = now.getHours() + now.getMinutes() / 60;
  if (hour >= today.open && hour < today.close)
    return { open: true, message: `Open now · closes ${today.close === 23 ? "11:00 PM" : "8:00 PM"}` };
  if (hour < today.open)
    return { open: false, message: `Closed · opens today at ${today.open === 6 ? "6:00 AM" : "8:00 AM"}` };
  const tomorrow = weekHours[(idx + 1) % 7];
  return { open: false, message: `Closed · opens tomorrow at ${tomorrow.open === 6 ? "6:00 AM" : "8:00 AM"}` };
}
