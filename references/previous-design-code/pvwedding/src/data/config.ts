/* ===========================================================================
 *  EDIT THIS FILE — nothing else is required to make the site yours.
 *
 *  1. photos        real photographs of Pallavi, Vijay and the families
 *  2. gallery       the photo journey
 *  3. elderPhotos   portraits of the four elders
 *  4. schedule      dates, times and venues for the five ceremonies
 *  5. venue         where the wedding happens
 *  6. contact       the family WhatsApp number that receives RSVPs
 *  7. tracks        licensed audio only
 *
 *  Anything left blank shows an honest "to be announced" state rather than
 *  an invented detail.
 * ======================================================================== */

import type { EventKey } from "./wedding";

export interface PersonPhoto {
  /** Image URL, imported asset, or data URI. Empty = ornamental panel. */
  src: string;
  /** CSS object-position, e.g. "center 25%" keeps faces high in the crop. */
  pos?: string;
  alt?: string;
}

export interface GalleryItem extends PersonPhoto {
  layout: "a" | "b" | "wide" | "c" | "d" | "tall";
  caption?: string;
}

export interface ScheduleEntry {
  /** e.g. "8 February 2027" — leave "" until it is decided. */
  date: string;
  /** e.g. "10:00 AM onwards" */
  time: string;
  /** Venue name and area. */
  venue: string;
  /** Google Maps link. Leave "" to hide the map button. */
  mapUrl: string;
}

/** Photo slots used by the narrative scenes. */
export const PHOTOS: Record<string, PersonPhoto> = {
  hero: { src: "", pos: "center 30%", alt: "Pallavi and Vijay" },
  familyBride: { src: "", pos: "center 30%", alt: "The Gadale family" },
  brideHalf: { src: "", pos: "center 25%", alt: "Pallavi" },
  groomHalf: { src: "", pos: "center 25%", alt: "Vijay" },
  bride: { src: "", pos: "center 22%", alt: "Pallavi" },
  groom: { src: "", pos: "center 22%", alt: "Vijay" },
  together: { src: "", pos: "center 38%", alt: "Pallavi and Vijay" },
  final: { src: "", pos: "center 35%", alt: "Pallavi and Vijay" }
};

/** The cinematic photo journey. Add or remove freely. */
export const GALLERY: GalleryItem[] = [
  { src: "", layout: "a", pos: "center 28%", caption: "" },
  { src: "", layout: "b", pos: "center 30%", caption: "" },
  { src: "", layout: "wide", pos: "center 40%", caption: "" },
  { src: "", layout: "c", pos: "center 28%", caption: "" },
  { src: "", layout: "d", pos: "center 28%", caption: "" },
  { src: "", layout: "wide", pos: "center 42%", caption: "" }
];

/** Portraits for the family blessings scene, keyed by elder. */
export const ELDER_PHOTOS: Record<string, PersonPhoto> = {
  shamrao: { src: "", pos: "center 26%" },
  gayabai: { src: "", pos: "center 26%" },
  babanrao: { src: "", pos: "center 26%" },
  sahitrabai: { src: "", pos: "center 26%" }
};

/** When and where each ceremony happens. Blank fields stay honest. */
export const SCHEDULE: Record<EventKey, ScheduleEntry> = {
  haldi: { date: "", time: "", venue: "", mapUrl: "" },
  mehndi: { date: "", time: "", venue: "", mapUrl: "" },
  sangeet: { date: "", time: "", venue: "", mapUrl: "" },
  reception: { date: "", time: "", venue: "", mapUrl: "" },
  vivah: { date: "10 February 2027", time: "", venue: "", mapUrl: "" }
};

export const VENUE = {
  nameEn: "",
  nameMr: "",
  addressEn: "",
  addressMr: "",
  mapUrl: ""
};

export const CONTACT = {
  /**
   * Full international form, digits only. Example: "919876543210".
   * Until this is filled in, RSVP and wishes are disabled with a clear
   * message instead of pretending to send.
   */
  whatsapp: ""
};

export interface Track {
  title: string;
  artist?: string;
  category?: string;
  /** Only audio you are licensed to use. Put files in /public/music. */
  src: string;
}

export const TRACKS: Track[] = [];

/** Set true once you have a server running `npm run dev:server`. */
export const USE_BACKEND_WHATSAPP = false;
