/**
 * Client-side validation. The server validates again with Zod — this is for
 * fast feedback only and is never trusted on its own.
 */

export const isName = (v: string): boolean =>
  /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]{1,48}$/u.test(v.trim());

export const isPhone = (v: string): boolean => /^\+?[0-9][0-9\s-]{7,16}$/.test(v.trim());

export const isEmail = (v: string): boolean =>
  !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

export const isWish = (v: string): boolean => v.trim().length > 2 && v.trim().length <= 400;

export type Errors = Record<string, string>;
