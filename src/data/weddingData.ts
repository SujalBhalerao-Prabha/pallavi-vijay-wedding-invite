/**
 * Central Wedding Data & Editable Invitation Schema — Stage 1
 *
 * PRIVACY & ACCURACY RULES:
 * - Only first names "Pallavi" (Bride) and "Vijay" (Groom) appear.
 * - Zero family-member names and zero invented guest names.
 * - Confirmed date: 10 February 2027 (Wednesday).
 * - All unconfirmed dates, timings, venues, and addresses remain editable placeholders.
 */

export type CeremonyId = 'mehendi' | 'haldi' | 'sangeet' | 'wedding';

export type CeremonyTheme = 'mehendi' | 'haldi' | 'sangeet' | 'wedding';

export type RsvpStatus = 'pending' | 'accepted' | 'declined';

export interface CoupleDetails {
  brideFirstName: string;
  groomFirstName: string;
  monogram: string;
  coverLabel: string;
  coverTapPrompt: string;
  archHeader: string;
  archSubtitle: string;
  introEyebrow: string;
  introMessage: string;
  closingHeadline: string;
}

export interface WeddingDateDetails {
  isoDate: string;
  ceremonyStartTime24h: string | null;
  venueTimezoneOffset: string;
  venueTimezoneLabel: string;
  weekday: string;
  month: string;
  day: string;
  year: string;
  formattedDate: string;
  timePlaceholder: string;
  scratchPrompt: string;
  scratchCardTitle: string;
  scratchCardSubtitle: string;
  countdownHeading: string;
  countdownPlaceholders: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
}

export interface CeremonyDetails {
  id: CeremonyId;
  theme: CeremonyTheme;
  title: string;
  timelineShortTitle: string;
  timelineSubtitle: string;
  dateLabel: string;
  timeLabel: string;
  venueLabel: string;
  isDateConfirmed: boolean;
  description: string;
  attireHint: string;
  accentNote: string;
}

export interface VenueDetails {
  sectionTitle: string;
  isVenueConfirmed: boolean;
  venueNamePlaceholder: string;
  dateLabel: string;
  timePlaceholder: string;
  addressLine1Placeholder: string;
  addressLine2Placeholder: string;
  googleMapsUrl?: string;
  directionsUrl?: string;
  coordinates?: { lat: number; lng: number };
  viewLocationLabel: string;
  getDirectionsLabel: string;
  mapPreviewNote: string;
}

export interface DressCodeSwatch {
  name: string;
  hex: string;
  ringHex: string;
}

export interface DressCodeDetails {
  sectionTitle: string;
  description: string;
  swatches: DressCodeSwatch[];
}

export interface PersonalInvitationTemplate {
  sectionTitle: string;
  eyebrow: string;
  salutationTemplate: string;
  greetingBody: string;
  closingSignature: string;
  linkPatternPreview: string;
  whatsappPreviewLabel: string;
  qrPassPreviewLabel: string;
  privacyGuarantee: string;
}

/**
 * Editable schema for individual guest invitations (Stage 2+ ready).
 * Each guest receives an isolated record keyed by an unguessable `inviteToken`.
 * In Stage 1, only a single editable placeholder preview is stored here.
 */
export interface GuestInvitationRecord {
  guestId: string;
  inviteToken: string;
  salutationPrefix: string;
  guestDisplayNamePlaceholder: string;
  personalNote: string;
  invitedCeremonyIds: CeremonyId[];
  maxPartySize: number;
  rsvpStatus: RsvpStatus;
  qrPassPlaceholderCode: string;
  whatsappSharePreviewText: string;
}

export interface RsvpDetails {
  sectionTitle: string;
  replyByPlaceholder: string;
  sealTitle: string;
  sealPrompt: string;
  modalTitle: string;
  modalSubtitle: string;
  nameFieldPlaceholder: string;
  attendanceQuestion: string;
  acceptLabel: string;
  declineLabel: string;
  guestCountLabel: string;
  messagePlaceholder: string;
  submitPreviewLabel: string;
}

export interface WelcomeLetterDetails {
  scriptHeading: string;
  paragraph1: string;
  paragraph2: string;
  joinUsLabel: string;
  dateLabel: string;
  timingPlaceholder: string;
}

export interface WeddingDataSchema {
  couple: CoupleDetails;
  welcomeLetter: WelcomeLetterDetails;
  weddingDate: WeddingDateDetails;
  ceremonies: CeremonyDetails[];
  venue: VenueDetails;
  dressCode: DressCodeDetails;
  personalInvitationTemplate: PersonalInvitationTemplate;
  sampleGuestInvitation: GuestInvitationRecord;
  rsvp: RsvpDetails;
}

export const weddingData: WeddingDataSchema = {
  couple: {
    brideFirstName: 'Pallavi',
    groomFirstName: 'Vijay',
    monogram: 'P & V',
    coverLabel: "You're Invited",
    coverTapPrompt: 'Tap the seal to open',
    archHeader: 'Wedding Day',
    archSubtitle: 'invite you to celebrate their wedding',
    introEyebrow: 'With joyful hearts',
    introMessage:
      'warmly invite you to celebrate the day they become one, surrounded by the people they love most.',
    closingHeadline: 'Hope to see you there!',
  },

  welcomeLetter: {
    scriptHeading: 'Welcome',
    paragraph1:
      'With hearts full of happiness and gratitude, we welcome you to share in one of the most treasured days of our lives. Having our dearest friends and loved ones beside us makes this celebration even more meaningful.',
    paragraph2:
      'Thank you for being here, sharing our joy, and becoming part of memories that Pallavi & Vijay will cherish forever.',
    joinUsLabel: 'Join Us',
    dateLabel: '10 February 2027',
    timingPlaceholder: 'Celebration timings to be confirmed',
  },

  weddingDate: {
    isoDate: '2027-02-10',
    ceremonyStartTime24h: null,
    venueTimezoneOffset: '+05:30',
    venueTimezoneLabel: 'IST (UTC+05:30)',
    weekday: 'Wednesday',
    month: 'February',
    day: '10',
    year: '2027',
    formattedDate: '10 February 2027',
    timePlaceholder: 'Timing to be confirmed',
    scratchPrompt: 'Scratch to reveal the date',
    scratchCardTitle: 'Scratch here',
    scratchCardSubtitle: 'to reveal the date',
    countdownHeading: 'The Celebration Begins',
    countdownPlaceholders: {
      days: '--',
      hours: '--',
      minutes: '--',
      seconds: '--',
    },
  },

  ceremonies: [
    {
      id: 'mehendi',
      theme: 'mehendi',
      title: 'Mehendi Ceremony',
      timelineShortTitle: 'Mehendi Ceremony',
      timelineSubtitle: 'Henna artistry, floral rhythms & warm gatherings',
      dateLabel: 'Date to be confirmed',
      timeLabel: 'Time to be confirmed',
      venueLabel: 'Venue to be confirmed',
      isDateConfirmed: false,
      description:
        'An intimate afternoon adorned with intricate henna motifs, botanical blooms, folk melodies, and joyful blessings ahead of the wedding festivities.',
      attireHint: 'Festive botanicals & light heirloom silhouettes',
      accentNote: 'Traditional Henna & Floral Celebration',
    },
    {
      id: 'haldi',
      theme: 'haldi',
      title: 'Haldi Ceremony',
      timelineShortTitle: 'Haldi Ceremony',
      timelineSubtitle: 'Golden turmeric rituals & sunlit blessings',
      dateLabel: 'Date to be confirmed',
      timeLabel: 'Time to be confirmed',
      venueLabel: 'Venue to be confirmed',
      isDateConfirmed: false,
      description:
        'A radiant morning ceremony bathed in golden turmeric, marigold petals, and auspicious warmth as loved ones gather to bless Pallavi and Vijay.',
      attireHint: 'Warm marigold, saffron & ivory hues',
      accentNote: 'Auspicious Marigold & Gold Ritual',
    },
    {
      id: 'sangeet',
      theme: 'sangeet',
      title: 'Sangeet Ceremony',
      timelineShortTitle: 'Sangeet Ceremony',
      timelineSubtitle: 'Music, choreography & evening celebrations',
      dateLabel: 'Date to be confirmed',
      timeLabel: 'Time to be confirmed',
      venueLabel: 'Venue to be confirmed',
      isDateConfirmed: false,
      description:
        'An enchanting evening of music, celebratory dances, candlelit gold accents, and shared joy celebrating the union of Pallavi and Vijay.',
      attireHint: 'Evening festive & jewel-toned elegance',
      accentNote: 'Musical Night & Celebrations',
    },
    {
      id: 'wedding',
      theme: 'wedding',
      title: 'Wedding Ceremony',
      timelineShortTitle: 'Wedding Ceremony',
      timelineSubtitle: 'The sacred union & vows',
      dateLabel: '10 February 2027 (Wednesday)',
      timeLabel: 'Time to be confirmed',
      venueLabel: 'Venue to be confirmed',
      isDateConfirmed: true,
      description:
        'The auspicious ceremony where Pallavi and Vijay begin their lifelong journey together, surrounded by sacred traditions, florals, and timeless grace.',
      attireHint: 'Rose Gold, Burgundy & Warm Champagne',
      accentNote: 'Main Wedding Celebration • Confirmed Date',
    },
  ],

  venue: {
    sectionTitle: 'Location',
    isVenueConfirmed: false,
    venueNamePlaceholder: 'Venue Name to be Confirmed',
    dateLabel: 'Wednesday, 10 February 2027',
    timePlaceholder: 'Time to be confirmed',
    addressLine1Placeholder: 'Venue Street Address Placeholder',
    addressLine2Placeholder: 'City & Postal Details to be Confirmed',
    viewLocationLabel: 'View Location',
    getDirectionsLabel: 'Get Directions',
    mapPreviewNote: 'Interactive map link will be enabled once venue is confirmed.',
  },

  dressCode: {
    sectionTitle: 'Dress Code',
    description:
      'We kindly invite guests to adorn Rose Gold, Burgundy and Warm Espresso tones for the celebration',
    swatches: [
      {
        name: 'Rose Gold',
        hex: '#D9A79C',
        ringHex: '#C68B7E',
      },
      {
        name: 'Burgundy',
        hex: '#74121D',
        ringHex: '#540A12',
      },
      {
        name: 'Warm Espresso',
        hex: '#6D4C41',
        ringHex: '#4E342E',
      },
    ],
  },

  personalInvitationTemplate: {
    sectionTitle: 'Personal Invitation',
    eyebrow: 'Bespoke Guest Experience Preview',
    salutationTemplate: 'Dear [Guest Name],',
    greetingBody:
      'With great joy, we invite you to celebrate this special occasion with us.',
    closingSignature: 'With warmth, Pallavi & Vijay',
    linkPatternPreview: 'https://pallavi-vijay.example/invite/[unique-guest-token]',
    whatsappPreviewLabel: 'WhatsApp Share Preview (Stage 2+)',
    qrPassPreviewLabel: 'Personal QR Pass Preview',
    privacyGuarantee:
      'Privacy by Design: Each guest link loads only that single guest’s invitation record. No complete guest list or other guests’ details are ever exposed.',
  },

  sampleGuestInvitation: {
    guestId: 'preview-guest-001',
    inviteToken: 'pv-preview-token-placeholder',
    salutationPrefix: 'Dear',
    guestDisplayNamePlaceholder: '[Guest Name]',
    personalNote:
      'Your presence will bring warmth and blessings to every ceremony we share.',
    invitedCeremonyIds: ['mehendi', 'haldi', 'sangeet', 'wedding'],
    maxPartySize: 2,
    rsvpStatus: 'pending',
    qrPassPlaceholderCode: 'PV-2027-PASS-PREVIEW',
    whatsappSharePreviewText:
      'Dear [Guest Name], with great joy Pallavi & Vijay invite you to celebrate their wedding on 10 February 2027. View your personal invitation: [Unique Link]',
  },

  rsvp: {
    sectionTitle: 'Confirm Your Attendance',
    replyByPlaceholder: 'Kindly reply by [RSVP Date to be confirmed]',
    sealTitle: 'RSVP',
    sealPrompt: 'Tap the seal to reply',
    modalTitle: 'Kindly Reply',
    modalSubtitle: 'We would be honoured to celebrate with you',
    nameFieldPlaceholder: 'Your Name',
    attendanceQuestion: 'Will you be attending?',
    acceptLabel: 'Accept with pleasure',
    declineLabel: 'Decline with regret',
    guestCountLabel: 'Number of guests attending',
    messagePlaceholder: 'A message for Pallavi & Vijay (optional)',
    submitPreviewLabel: 'Send RSVP',
  },
};
