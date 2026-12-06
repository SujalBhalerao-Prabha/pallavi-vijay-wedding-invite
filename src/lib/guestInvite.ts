import type { CeremonyId, GuestInvitationRecord } from '../data/weddingData';

const VALID_CEREMONIES: CeremonyId[] = ['mehendi', 'haldi', 'sangeet', 'wedding'];

export interface ResolvedGuestState {
  guest: GuestInvitationRecord;
  isPersonalizedFromUrl: boolean;
  inviteUrl: string;
}

function makeShortPassCode(seed: string): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  let code = 'PV27-';
  let x = hash >>> 0;
  for (let i = 0; i < 6; i += 1) {
    code += alphabet[x % alphabet.length];
    x = Math.floor(x / alphabet.length) + 11;
  }
  return code;
}

function parseCeremonyIds(raw: string | null): CeremonyId[] {
  if (!raw) return [...VALID_CEREMONIES];
  const parsed = raw
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter((s): s is CeremonyId =>
      (VALID_CEREMONIES as string[]).includes(s),
    );
  return parsed.length > 0 ? parsed : [...VALID_CEREMONIES];
}

function decodeBase64Json(encoded: string): Record<string, unknown> | null {
  try {
    const normalized = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const pad = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
    const binary = window.atob(normalized + pad);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const jsonText = new TextDecoder().decode(bytes);
    const parsed: unknown = JSON.parse(jsonText);
    return typeof parsed === 'object' && parsed !== null
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

function encodeBase64Json(obj: Record<string, unknown>): string {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return window
    .btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

/**
 * Resolves a guest-specific invitation from URL path (`/invite/<token>`) or
 * query params (`?invite=<token>` / `?to=<encodedPayload>&events=...&party=...`)
 * without exposing any global guest directory.
 */
export function resolveGuestFromUrl(
  fallback: GuestInvitationRecord,
): ResolvedGuestState {
  if (typeof window === 'undefined') {
    return {
      guest: fallback,
      isPersonalizedFromUrl: false,
      inviteUrl: fallback.inviteToken,
    };
  }

  const url = new URL(window.location.href);
  const pathMatch = url.pathname.match(/\/invite\/([a-zA-Z0-9_-]{4,80})/);
  const tokenParam = url.searchParams.get('invite') || url.searchParams.get('token') || pathMatch?.[1];
  const encodedPayload = url.searchParams.get('to');
  const eventsParam = url.searchParams.get('events');
  const partyParam = url.searchParams.get('party');

  if (encodedPayload) {
    const payload = decodeBase64Json(encodedPayload);
    if (payload) {
      const name =
        typeof payload.n === 'string' && payload.n.trim()
          ? payload.n.trim().slice(0, 60)
          : fallback.guestDisplayNamePlaceholder;
      const partyRaw = Number(payload.p);
      const maxPartySize =
        Number.isFinite(partyRaw) && partyRaw >= 1 && partyRaw <= 12
          ? Math.floor(partyRaw)
          : fallback.maxPartySize;
      const invitedCeremonyIds = Array.isArray(payload.e)
        ? parseCeremonyIds(payload.e.map(String).join(','))
        : fallback.invitedCeremonyIds;
      const token =
        typeof payload.t === 'string' && payload.t.trim()
          ? payload.t.trim().slice(0, 48)
          : makeShortPassCode(name);

      return {
        guest: {
          ...fallback,
          guestId: `guest-${token.toLowerCase()}`,
          inviteToken: token,
          guestDisplayNamePlaceholder: name,
          invitedCeremonyIds,
          maxPartySize,
          qrPassPlaceholderCode: makeShortPassCode(`${token}:${name}`),
        },
        isPersonalizedFromUrl: true,
        inviteUrl: window.location.href,
      };
    }
  }

  if (tokenParam || eventsParam || partyParam) {
    const cleanToken = (tokenParam || fallback.inviteToken).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 60);
    const partyNum = Number(partyParam);
    const maxPartySize =
      Number.isFinite(partyNum) && partyNum >= 1 && partyNum <= 12
        ? Math.floor(partyNum)
        : fallback.maxPartySize;
    const invitedCeremonyIds = parseCeremonyIds(eventsParam);

    return {
      guest: {
        ...fallback,
        guestId: `guest-${cleanToken.toLowerCase()}`,
        inviteToken: cleanToken || fallback.inviteToken,
        invitedCeremonyIds,
        maxPartySize,
        qrPassPlaceholderCode: makeShortPassCode(cleanToken || fallback.inviteToken),
      },
      isPersonalizedFromUrl: Boolean(tokenParam || eventsParam || partyParam),
      inviteUrl: window.location.href,
    };
  }

  return {
    guest: fallback,
    isPersonalizedFromUrl: false,
    inviteUrl: `${window.location.origin}${window.location.pathname}`,
  };
}

/**
 * Optional backend fetch for `/api/invitations/:token` when `VITE_GUEST_API_URL` is configured.
 */
export async function fetchGuestByToken(
  token: string,
  fallback: GuestInvitationRecord,
): Promise<GuestInvitationRecord | null> {
  const baseUrl = import.meta.env.VITE_GUEST_API_URL as string | undefined;
  if (!baseUrl || !token) return null;

  try {
    const res = await fetch(`${baseUrl.replace(/\/$/, '')}/${encodeURIComponent(token)}`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Partial<GuestInvitationRecord>;
    if (!data || typeof data !== 'object') return null;

    return {
      ...fallback,
      ...data,
      invitedCeremonyIds: Array.isArray(data.invitedCeremonyIds)
        ? parseCeremonyIds(data.invitedCeremonyIds.join(','))
        : fallback.invitedCeremonyIds,
      maxPartySize:
        typeof data.maxPartySize === 'number' && data.maxPartySize >= 1
          ? Math.min(12, Math.floor(data.maxPartySize))
          : fallback.maxPartySize,
    };
  } catch {
    return null;
  }
}

export function buildGuestInviteUrl(
  guestName: string,
  invitedCeremonyIds: CeremonyId[],
  maxPartySize: number,
): { url: string; passCode: string } {
  const cleanName = guestName.trim().slice(0, 60);
  const token = makeShortPassCode(cleanName || 'guest-preview');
  const encoded = encodeBase64Json({
    n: cleanName || undefined,
    e: invitedCeremonyIds,
    p: maxPartySize,
    t: token,
  });

  const origin =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://pallavi-vijay.example/';
  return {
    url: `${origin}?to=${encoded}`,
    passCode: token,
  };
}
