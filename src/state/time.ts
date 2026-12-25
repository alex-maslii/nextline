/** Minutes after midnight. The prototype covers one day. */
export type Time = number;

export function at(clock: string): Time {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(clock);
  if (!match) throw new Error(`Not a time: ${clock}`);
  return Number(match[1]) * 60 + Number(match[2]);
}

export function clock(time: Time): string {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${two(Math.floor(time / 60))}:${two(time % 60)}`;
}
