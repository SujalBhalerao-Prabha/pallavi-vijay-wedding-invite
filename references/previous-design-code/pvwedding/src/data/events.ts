import type { EventKey } from "./wedding";

import haldi from "@/assets/events/haldi.webp";
import haldiSm from "@/assets/events/haldi-sm.webp";
import mehndi from "@/assets/events/mehndi.webp";
import mehndiSm from "@/assets/events/mehndi-sm.webp";
import sangeet from "@/assets/events/sangeet.webp";
import sangeetSm from "@/assets/events/sangeet-sm.webp";
import reception from "@/assets/events/reception.webp";
import receptionSm from "@/assets/events/reception-sm.webp";
import vivah from "@/assets/events/wedding.webp";
import vivahSm from "@/assets/events/wedding-sm.webp";

/** The atmosphere layer each ceremony renders behind its copy. */
export type Atmosphere = "petals" | "lanterns" | "stage" | "bokeh" | "divine";

export interface EventScene {
  key: EventKey;
  /** Image supplied by the family and locked to this ceremony only. */
  image: string;
  imageSmall: string;
  /** Crop focus — keeps the couple's faces out of the gradient. */
  pos: string;
  titleEn: string;
  titleMr: string;
  ledeEn: string;
  ledeMr: string;
  dressCodeEn: string;
  dressCodeMr: string;
  atmosphere: Atmosphere;
  /** Where the copy sits, so no two scenes share a composition. */
  align: "left" | "right" | "center";
  /** Gradient band that carries the eye into the next ceremony. */
  bridge?: "haldi" | "mehndi" | "sangeet" | "reception";
}

export const EVENT_SCENES: EventScene[] = [
  {
    key: "haldi",
    image: haldi,
    imageSmall: haldiSm,
    pos: "center 62%",
    titleEn: "Haldi",
    titleMr: "हळद",
    ledeEn:
      "Turmeric, marigold and morning sun. The first blessing of the week, at home, with the people who raised them.",
    ledeMr:
      "हळद, झेंडू आणि सकाळचं ऊन. आठवड्यातला पहिला आशीर्वाद — घरी, ज्यांनी वाढवलं त्यांच्यासोबत.",
    dressCodeEn: "Shades of Marigold Yellow & Ivory",
    dressCodeMr: "पिवळा आणि आयव्हरी पारंपरिक पोशाख",
    atmosphere: "petals",
    align: "left",
    bridge: "haldi"
  },
  {
    key: "mehndi",
    image: mehndi,
    imageSmall: mehndiSm,
    pos: "center 60%",
    titleEn: "Mehndi",
    titleMr: "मेहंदी",
    ledeEn:
      "Green, gold and lantern light. An evening that moves slowly — henna drying, songs starting, nobody in a hurry.",
    ledeMr:
      "हिरवा, सोनेरी आणि कंदिलांचा उजेड. संथ चालणारी संध्याकाळ — मेहंदी सुकत असताना गाणी सुरू होतात.",
    dressCodeEn: "Emerald Green & Festive Gold",
    dressCodeMr: "हिरवा आणि सोनेरी उत्सवी पोशाख",
    atmosphere: "lanterns",
    align: "right",
    bridge: "mehndi"
  },
  {
    key: "sangeet",
    image: sangeet,
    imageSmall: sangeetSm,
    pos: "center 55%",
    titleEn: "Sangeet",
    titleMr: "संगीत",
    ledeEn:
      "Both families on one floor. Rehearsed dances, unrehearsed ones, and an aunt who refuses to sit down.",
    ledeMr:
      "दोन्ही कुटुंबं एकाच मंचावर. तयार केलेली नृत्यं, न ठरवलेलीही — आणि बसायला तयार नसलेली मावशी.",
    dressCodeEn: "Royal Indo-Western & Shimmer",
    dressCodeMr: "इंडो-वेस्टर्न आणि शाही पोशाख",
    atmosphere: "stage",
    align: "left",
    bridge: "sangeet"
  },
  {
    key: "reception",
    image: reception,
    imageSmall: receptionSm,
    pos: "center 52%",
    titleEn: "Reception",
    titleMr: "स्वागत समारंभ",
    ledeEn:
      "Chandeliers, quiet corners and a long line of well-wishers. The evening the two families become one guest list.",
    ledeMr:
      "झुंबरं, शांत कोपरे आणि आशीर्वाद देणाऱ्यांची रांग. ज्या संध्याकाळी दोन कुटुंबं एक होतात.",
    dressCodeEn: "Royal Evening Ethnic & Formals",
    dressCodeMr: "शाही संध्याकाळचा पारंपरिक पोशाख",
    atmosphere: "bokeh",
    align: "right",
    bridge: "reception"
  },
  {
    key: "vivah",
    image: vivah,
    imageSmall: vivahSm,
    pos: "center 58%",
    titleEn: "Vivah Sohala",
    titleMr: "विवाह सोहळा",
    ledeEn: "The vows. Everything before this was preparation; everything after is the beginning.",
    ledeMr: "सप्तपदी. याआधीचं सगळं तयारी होती; यानंतरचं सगळं सुरुवात आहे.",
    dressCodeEn: "Traditional Paithani, Silk Sarees & Royal Sherwani",
    dressCodeMr: "पारंपरिक पैठणी, रेशमी साडी आणि शेरवानी",
    atmosphere: "divine",
    align: "center"
  }
];
