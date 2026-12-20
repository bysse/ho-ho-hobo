/** The game runs through December: day 1 is Dec 1 and Christmas is day 25. Players only ever see the countdown. */
export function countdown(day: number): string {
  const left = 25 - day;
  if (left > 1) return `${left} days until Christmas`;
  if (left === 1) return "Christmas Eve!";
  if (left === 0) return "Merry Christmas!";
  return "After Christmas";
}

/** The countdown shows each morning (and all of Christmas Eve onwards); the rest of the day it's just the clock. */
export function showCountdown(day: number, hours: number): boolean {
  return day >= 24 || (hours >= 4 && hours < 10);
}
