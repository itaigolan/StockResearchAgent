const DAY_MS = 24 * 60 * 60 * 1000;

export enum Interval {
  ONE_MIN = "1min",
  FIVE_MIN = "5min",
  THIRTY_MIN = "30min",
  ONE_DAY = "1day",
}

/**
 * Fine-grained interval used when the entire investment is short enough
 * that a single range request can also provide good endpoint prices.
 */
export const getRangeInterval = (start: Date, end: Date): Interval => {
  const days = (end.getTime() - start.getTime()) / DAY_MS;

  if (days <= 1) {
    return Interval.ONE_MIN;
  }

  if (days <= 7) {
    return Interval.FIVE_MIN;
  }

  if (days <= 30) {
    return Interval.THIRTY_MIN;
  }

  return Interval.ONE_DAY;
}