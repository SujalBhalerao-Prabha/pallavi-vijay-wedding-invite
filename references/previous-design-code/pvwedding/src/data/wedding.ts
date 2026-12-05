/**
 * Immutable facts about the wedding. These do not change — everything the
 * family still has to decide lives in `config.ts` instead.
 */

export const WEDDING = {
  bride: {
    firstEn: "Pallavi",
    firstMr: "पल्लवी",
    fullEn: "Pallavi Babanrao Gadale",
    fullMr: "पल्लवी बबनराव गडाळे",
    familyEn: "The Gadale Family",
    familyMr: "गडाळे परिवार"
  },
  groom: {
    firstEn: "Vijay",
    firstMr: "विजय",
    fullEn: "Vijay Landge",
    fullMr: "विजय लांडगे",
    familyEn: "The Landge Family",
    familyMr: "लांडगे परिवार"
  },
  date: {
    iso: "2027-02-10T09:00:00+05:30",
    dayEn: "10",
    dayMr: "१०",
    monthEn: "FEBRUARY",
    monthMr: "फेब्रुवारी",
    yearEn: "2027",
    yearMr: "२०२७",
    longEn: "10 FEBRUARY 2027",
    longMr: "१० फेब्रुवारी २०२७"
  },
  monogram: "PV"
} as const;

export type EventKey = "haldi" | "mehndi" | "sangeet" | "reception" | "vivah";
