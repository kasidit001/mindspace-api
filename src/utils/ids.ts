import { BadRequestError } from "./errors";

/**
 * Ids are Postgres integer identities. Path, query and body values arrive as strings or numbers,
 * so controllers run them through here before a use case sees them.
 */
const MAX_ID = 2147483647;

/** A positive int4 id from a number or a plain digit string, else null. */
export function toId(v: unknown): number | null {
  const n = typeof v === "number" ? v : typeof v === "string" && /^[1-9]\d{0,9}$/.test(v) ? Number(v) : NaN;
  return Number.isSafeInteger(n) && n >= 1 && n <= MAX_ID ? n : null;
}

export function isId(v: unknown): v is number {
  return typeof v === "number" && toId(v) !== null;
}

/** Required id from a path parameter. */
export function idParam(v: unknown, name = "id"): number {
  const id = toId(v);
  if (id === null) throw new BadRequestError(`Invalid ${name}`);
  return id;
}

/** Optional id: absent or null is fine, anything present must be a valid id. */
export function optionalId(v: unknown, name: string): number | null | undefined {
  if (v === undefined || v === null) return v;
  return idParam(v, name);
}
