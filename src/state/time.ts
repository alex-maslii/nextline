/** Minutes after midnight. A trip after the next midnight belongs to the same day, from 1440 on. */
export type Time = number;

export function at(clock: string): Time {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(clock);
  if (!match) throw new Error(`Not a time: ${clock}`);
  return Number(match[1]) * 60 + Number(match[2]);
}

export const MIDNIGHT: Time = 24 * 60;

export function clock(time: Time): string {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${two(Math.floor(time / 60) % 24)}:${two(time % 60)}`;
}
