/** The game runs through December: day 1 is Dec 1 and Christmas is day 25. */
export interface CalendarDay {
  date: string;
  countdown: string;
}

export function calendar(day: number): CalendarDay {
  const date = day <= 31 ? `Dec ${day}` : `Jan ${day - 31}`;
  const left = 25 - day;
  let countdown: string;
  if (left > 1) countdown = `${left} days until Christmas`;
  else if (left === 1) countdown = "Christmas Eve!";
  else if (left === 0) countdown = "Merry Christmas!";
  else countdown = "After Christmas";
  return { date, countdown };
}
