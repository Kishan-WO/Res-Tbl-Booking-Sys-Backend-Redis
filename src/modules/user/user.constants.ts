export const USER_ROLES = ["customer", "owner"] as const;
export type UserRole = (typeof USER_ROLES)[number];
