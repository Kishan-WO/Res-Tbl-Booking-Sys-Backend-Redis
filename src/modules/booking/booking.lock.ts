import crypto from "crypto";
import { getRequestId } from "@/shared/context/requestContext.js";
import {
  acquireGenericLock,
  releaseGenericLock,
} from "@/shared/redis/redis.lock.js";
import { BOOKING_KEYS, BOOKING_TTLS } from "./booking.cache.js";

export type TableId = string;
export type ISODateString = string;

export const acquireBookingLock = async (
  tableId: TableId,
  startTime: ISODateString,
): Promise<string | null> => {
  const key = BOOKING_KEYS.lock(tableId, startTime);
  const tokenValue = `${crypto.randomUUID()}:${getRequestId()}`;
  const ttl = BOOKING_TTLS.LOCK;

  const success = await acquireGenericLock(key, tokenValue, ttl);

  return success ? tokenValue : null;
};

export const releaseBookingLock = async (
  tableId: TableId,
  startTime: ISODateString,
  lockValue: string,
): Promise<number> => {
  const key = BOOKING_KEYS.lock(tableId, startTime);
  return await releaseGenericLock(key, lockValue);
};
