import type { OpeningHours } from "@/content/site";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
const DAY_DE: Record<(typeof DAYS)[number], string> = {
  Sunday: "Sonntag",
  Monday: "Montag",
  Tuesday: "Dienstag",
  Wednesday: "Mittwoch",
  Thursday: "Donnerstag",
  Friday: "Freitag",
  Saturday: "Samstag",
};

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Weekday index (0 = Sunday) and minutes since midnight in Europe/Zurich, whatever the visitor's zone. */
export function zurichNow(date = new Date()): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Zurich",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { day: DAYS.indexOf(get("weekday") as (typeof DAYS)[number]), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export type OpenStatus = { open: boolean; text: string };

/** «Heute geöffnet bis 18:30», «Mittagspause, ab 13:30 wieder geöffnet», «Öffnet Montag um 08:00». */
export function openStatus(hours: readonly OpeningHours[], now = zurichNow()): OpenStatus {
  const slotsFor = (day: number) => hours.find((h) => h.days.includes(DAYS[day]))?.slots ?? [];
  const today = slotsFor(now.day);

  for (const [from, to] of today) {
    if (now.minutes >= toMin(from) && now.minutes < toMin(to)) {
      const last = today[today.length - 1][1];
      return { open: true, text: to === last ? `Heute geöffnet bis ${to}` : `Geöffnet bis ${to}, nachmittags ${today[today.length - 1][0]}\u00a0bis\u00a0${last}` };
    }
  }
  const laterToday = today.find(([from]) => toMin(from) > now.minutes);
  if (laterToday) {
    const isBreak = today.some(([, to]) => toMin(to) <= now.minutes);
    return { open: false, text: isBreak ? `Mittagspause, ab ${laterToday[0]} wieder geöffnet` : `Heute geöffnet ab ${laterToday[0]}` };
  }
  for (let i = 1; i <= 7; i++) {
    const day = (now.day + i) % 7;
    const slots = slotsFor(day);
    if (slots.length) return { open: false, text: `Geschlossen. Öffnet ${i === 1 ? "morgen" : DAY_DE[DAYS[day]]} um ${slots[0][0]}` };
  }
  return { open: false, text: "Geschlossen" };
}
