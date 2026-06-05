export const TABLE_TYPES = ["indoor", "outdoor", "vip"] as const;
export type TableType = (typeof TABLE_TYPES)[number];
