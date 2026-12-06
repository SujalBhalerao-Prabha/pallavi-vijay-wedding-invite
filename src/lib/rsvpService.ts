import type { CeremonyId } from '../data/weddingData';

export interface RsvpSubmissionPayload {
  guestId: string;
  inviteToken: string;
  guestName: string;
  attending: 'accept' | 'decline';
  partyCount: number;
  maxPartySize: number;
  invitedCeremonyIds: CeremonyId[];
  message: string;
  submittedAtIso: string;
}

export interface RsvpSubmissionResult {
  persisted: boolean;
  status: 'saved' | 'preview_only' | 'error';
  referenceId?: string;
  summaryText: string;
}

export function isRsvpBackendConfigured(): boolean {
  const url = import.meta.env.VITE_RSVP_API_URL as string | undefined;
  return Boolean(url && url.trim().length > 0);
}

export function formatRsvpSummary(payload: RsvpSubmissionPayload): string {
  const attendance =
    payload.attending === 'accept'
      ? `Attending (${payload.partyCount} of ${payload.maxPartySize} permitted)`
      : 'Unable to attend';
  const note = payload.message.trim() ? `\nNote: ${payload.message.trim()}` : '';
  return `Pallavi & Vijay Wedding RSVP (10 Feb 2027)\nGuest: ${payload.guestName}\nStatus: ${attendance}\nPass: ${payload.inviteToken}${note}`;
}

/**
 * Validates and submits RSVP to `VITE_RSVP_API_URL` when configured.
 * When no backend URL is configured, returns `preview_only` without fabricating
 * a saved confirmation.
 */
export async function submitRsvp(
  payload: RsvpSubmissionPayload,
): Promise<RsvpSubmissionResult> {
  const summaryText = formatRsvpSummary(payload);
  const endpoint = import.meta.env.VITE_RSVP_API_URL as string | undefined;

  if (!endpoint || !endpoint.trim()) {
    return {
      persisted: false,
      status: 'preview_only',
      summaryText,
    };
  }

  try {
    const res = await fetch(endpoint.trim(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return {
        persisted: false,
        status: 'error',
        summaryText,
      };
    }

    let referenceId = payload.inviteToken;
    try {
      const data = (await res.json()) as { id?: string; referenceId?: string };
      if (data.referenceId || data.id) {
        referenceId = String(data.referenceId || data.id);
      }
    } catch {
      /* ignore empty JSON body */
    }

    return {
      persisted: true,
      status: 'saved',
      referenceId,
      summaryText,
    };
  } catch {
    return {
      persisted: false,
      status: 'error',
      summaryText,
    };
  }
}
