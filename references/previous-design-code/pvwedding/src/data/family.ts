import type { PersonPhoto } from "./config";

export interface Elder {
  key: string;
  en: string;
  mr: string;
  roleEn: string;
  roleMr: string;
}

/** Named respectfully, in order of seniority. */
export const ELDERS: Elder[] = [
  { key: "shamrao", en: "Shamrao", mr: "शामराव", roleEn: "Grandfather", roleMr: "आजोबा" },
  { key: "gayabai", en: "Gayabai", mr: "गयाबाई", roleEn: "Grandmother", roleMr: "आजी" },
  { key: "babanrao", en: "Babanrao", mr: "बबनराव", roleEn: "Father", roleMr: "वडील" },
  { key: "sahitrabai", en: "Sahitrabai", mr: "सहित्राबाई", roleEn: "Mother", roleMr: "आई" }
];

export type ElderPhotos = Record<string, PersonPhoto>;
