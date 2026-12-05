import { slug, titleCase } from "./utils";

/**
 * Short, human-readable invitation ID. Ambiguous characters (0/O, 1/I) are
 * left out so guests can read it off a screenshot.
 */
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function makeInvitationId(seed: string): string {
  let hash = 2166136261;
  const source = `${seed}|${Date.now()}|${Math.random()}`;
  for (let i = 0; i < source.length; i += 1) {
    hash ^= source.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  let out = "";
  let x = hash >>> 0;
  for (let i = 0; i < 5; i += 1) {
    out += ALPHABET[x % ALPHABET.length];
    x = Math.floor(x / ALPHABET.length) + 7;
  }
  return out;
}

export interface Invitation {
  id: string;
  /** atharva-sudame-X7K92 */
  handle: string;
  /** Absolute link the guest opens. */
  url: string;
  fullName: string;
}

export function buildInvitation(guestName: string, familyName: string): Invitation {
  const fullName = `${guestName.trim()} ${familyName.trim()}`.trim();
  const id = makeInvitationId(fullName);
  const handle = `${slug(guestName)}-${slug(familyName)}-${id}`;
  const url = `${window.location.origin}${window.location.pathname}?to=${encodeURIComponent(handle)}`;
  return { id, handle, url, fullName };
}

/** Read ?to=atharva-sudame-X7K92 back into a display name. */
export function readInvitedName(search: string): string | null {
  const to = new URLSearchParams(search).get("to");
  if (!to) return null;
  const parts = to.replace(/[^a-zA-Z0-9-]/g, "").split("-").filter(Boolean);
  if (parts.length < 2) return null;
  parts.pop(); // drop the ID
  const name = titleCase(parts.join(" "));
  return name || null;
}
