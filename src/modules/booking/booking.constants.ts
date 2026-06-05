export const BOOKING_STATUS = [
  "booked",
  "cancelled",
  "completed",
  "pending",
] as const;

export type BookingStatus = (typeof BOOKING_STATUS)[number];
