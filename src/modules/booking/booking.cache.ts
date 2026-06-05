export const BOOKING_KEYS = {
  lock: (tableId: string, startTime: string) =>
    `lock:table:${tableId}:slot:${new Date(startTime).getTime()}`,
};

export const BOOKING_TTLS = {
  LOCK: 5 * 60,
};
