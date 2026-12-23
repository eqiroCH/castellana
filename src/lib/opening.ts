import type { OpeningHours, Slot } from "@/content/site";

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
const DAY_MS = 86_400_000;

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Calendar day (as UTC midnight, so days can be added) and minutes since midnight in Europe/Zurich, whatever the visitor's zone. */
export function zurichNow(date = new Date()): { today: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Zurich",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return { today: Date.UTC(get("year"), get("month") - 1, get("day")), minutes: get("hour") * 60 + get("minute") };
}

/** Easter Sunday in the Gregorian calendar. */
function easter(year: number): number {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return Date.UTC(year, Math.floor(n / 31) - 1, (n % 31) + 1);
}

/** Public holidays in the canton of Zurich: shops are closed. 2 January is not one of them. */
function isHoliday(day: number): boolean {
  const date = new Date(day);
  if (["01-01", "05-01", "08-01", "12-25", "12-26"].includes(date.toISOString().slice(5, 10))) return true;
  // Good Friday, Easter Monday, Ascension Day, Whit Monday
  return [-2, 1, 39, 50].includes((day - easter(date.getUTCFullYear())) / DAY_MS);
}

export type OpenStatus = { open: boolean; text: string };

/** «Heute geöffnet bis 18:30», «Mittagspause, ab 13:30 wieder geöffnet», «Feiertag, geschlossen. Öffnet Montag um 08:00». */
export function openStatus(hours: readonly OpeningHours[], specialDays: Readonly<Record<string, readonly Slot[]>> = {}, now = zurichNow()): OpenStatus {
  const slotsOn = (day: number): readonly Slot[] => {
    const date = new Date(day);
    const special = specialDays[date.toISOString().slice(5, 10)];
    if (special) return special;
    return isHoliday(day) ? [] : (hours.find((h) => h.days.includes(DAYS[date.getUTCDay()]))?.slots ?? []);
  };
  const today = slotsOn(now.today);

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
  const closed = isHoliday(now.today) ? "Feiertag, geschlossen." : "Geschlossen.";
  for (let i = 1; i <= 7; i++) {
    const day = now.today + i * DAY_MS;
    const slots = slotsOn(day);
    if (slots.length) return { open: false, text: `${closed} Öffnet ${i === 1 ? "morgen" : DAY_DE[DAYS[new Date(day).getUTCDay()]]} um ${slots[0][0]}` };
  }
  return { open: false, text: closed };
}
