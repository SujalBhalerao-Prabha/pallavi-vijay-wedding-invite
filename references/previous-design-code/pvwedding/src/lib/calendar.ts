/**
 * Builds a Google Calendar link AND downloadable .ics file for a ceremony.
 * Returns null when a date is not yet fixed.
 */

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function stamp(d: Date): string {
  return (
    d.getUTCFullYear() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    "T" +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    "00Z"
  );
}

function parseEventDate(dateText: string, timeText: string): { start: Date; end: Date } | null {
  if (!dateText.trim()) return null;
  const cleanTime = timeText.replace(/onwards|(\(.*\))/gi, "").trim() || "10:00 AM";
  const start = new Date(`${dateText} ${cleanTime} GMT+0530`);
  const parsed = Number.isNaN(start.getTime()) ? new Date(`${dateText} 10:00 GMT+0530`) : start;
  if (Number.isNaN(parsed.getTime())) return null;
  const end = new Date(parsed.getTime() + 3 * 60 * 60 * 1000);
  return { start: parsed, end };
}

export function calendarUrl(
  title: string,
  dateText: string,
  timeText: string,
  venue: string
): string | null {
  const range = parseEventDate(dateText, timeText);
  if (!range) return null;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${title} — Pallavi & Vijay Wedding`,
    dates: `${stamp(range.start)}/${stamp(range.end)}`,
    details: "Wedding celebrations of Pallavi Babanrao Gadale & Vijay Landge (10 February 2027).",
    location: venue || ""
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(
  title: string,
  dateText: string,
  timeText: string,
  venue: string
): void {
  const range = parseEventDate(dateText, timeText) ?? {
    start: new Date("2027-02-10T09:00:00+05:30"),
    end: new Date("2027-02-10T14:00:00+05:30")
  };

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Pallavi & Vijay Wedding 2027//EN",
    "BEGIN:VEVENT",
    `UID:pv-2027-${title.toLowerCase().replace(/\s+/g, "-")}@pallavivijay2027.com`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(range.start)}`,
    `DTEND:${stamp(range.end)}`,
    `SUMMARY:${title} — Pallavi & Vijay Wedding`,
    `DESCRIPTION:Wedding celebrations of Pallavi Babanrao Gadale & Vijay Landge`,
    `LOCATION:${venue || "To be announced"}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Pallavi_Vijay_${title.replace(/\s+/g, "_")}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
