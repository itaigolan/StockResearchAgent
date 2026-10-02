export const getStartOfDay = (date: Date): Date => {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
};

export const getEndOfDay = (date: Date): Date => {
  const result = new Date(date);
  result.setHours(23, 59, 59, 999);
  return result;
};

export const formatDateTime = (date: Date): string => {
  // Twelve Data accepts YYYY-MM-DD HH:mm:ss.
  // We'll need to make our timezone handling explicit separately.
  return date.toISOString().slice(0, 19).replace("T", " ");
}

export const parseUtcDateTime = (datetime: string): Date => {
  return new Date(datetime.replace(" ", "T") + "Z");
};