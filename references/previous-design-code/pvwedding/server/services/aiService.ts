import { CONFIG, aiConfigured } from "../config.js";
import { getAiSettings, getEventSchedules, getVenueConfig } from "../lib/store.js";

export interface AiChatResponse {
  ok: boolean;
  reply: string;
  source: "gemini_api" | "verified_knowledge_base";
  lang: "en" | "mr";
}

/**
 * Builds the strictly grounded wedding context from verified data only.
 * Never fabricates dates, venues, or unconfirmed details.
 */
function buildVerifiedKnowledgeContext(): string {
  const events = getEventSchedules();
  const venue = getVenueConfig();

  const eventsSummary = events
    .map(
      (e, idx) =>
        `${idx + 1}. ${e.titleEn} (${e.titleMr}): Date: ${e.date || "To be announced"}, Time: ${
          e.time || "To be announced"
        }, Venue: ${e.venue || venue.nameEn || "To be announced"}, Dress Code: ${
          e.dressCodeEn || "Traditional Indian Attire"
        }`
    )
    .join("\n");

  return [
    "VERIFIED WEDDING FACTS (DO NOT INVENT ANY DETAILS OUTSIDE THIS LIST):",
    "- Bride: Pallavi Babanrao Gadale (पल्लवी बबनराव गडाळे), daughter of Babanrao & Sahitrabai Gadale, granddaughter of Shamrao & Gayabai Gadale (The Gadale Family / गडाळे परिवार).",
    "- Groom: Vijay Landge (विजय लांडगे) (The Landge Family / लांडगे परिवार).",
    "- Main Wedding Date (Vivah Sohala): 10 February 2027 (१० फेब्रुवारी २०२७).",
    `- Wedding Venue: ${
      venue.nameEn
        ? `${venue.nameEn} (${venue.addressEn || ""})`
        : "The exact venue is currently being finalised by the family and will be updated on the website as soon as confirmed."
    }`,
    `- RSVP Deadline: ${venue.rsvpDeadline || "1 February 2027"}.`,
    "- Ceremonies & Dress Codes:",
    eventsSummary,
    "- How to RSVP: Guests can confirm attendance in the RSVP section on the website by entering their name, family name, WhatsApp number, number of attendees, events attending, and dietary preferences.",
    "- Digital Invitation & QR Check-in: Guests receive a personalized invitation link (/invite/GUEST-XXXX) with a unique QR code and downloadable Royal PDF Invitation card for smooth check-in at the venue."
  ].join("\n");
}

/**
 * Deterministic verified knowledge base responder. Used when GEMINI_API_KEY is
 * awaiting configuration or as an instant fallback so guests always receive
 * accurate, non-fabricated answers in English or Marathi.
 */
function answerFromVerifiedKnowledgeBase(question: string, lang: "en" | "mr"): string {
  const q = question.toLowerCase();
  const events = getEventSchedules();
  const venue = getVenueConfig();

  const isMarathiQuery = lang === "mr" || /[\u0900-\u097F]/.test(question);

  if (
    q.includes("when") ||
    q.includes("date") ||
    q.includes("तारीख") ||
    q.includes("कधी") ||
    q.includes("केव्हा")
  ) {
    return isMarathiQuery
      ? "पल्लवी बबनराव गडाळे आणि विजय लांडगे यांचा शुभविवाह सोहळा **१० फेब्रुवारी २०२७** रोजी संपन्न होणार आहे. हळद व मेहंदी ८ फेब्रुवारी २०२७ रोजी आणि संगीत व स्वागत समारंभ ९ फेब्रुवारी २०२७ रोजी नियोजित आहेत."
      : "The wedding (Vivah Sohala) of **Pallavi Babanrao Gadale & Vijay Landge** takes place on **10 February 2027**. Pre-wedding celebrations begin with Haldi & Mehndi on 8 February 2027, followed by Sangeet & Reception on 9 February 2027.";
  }

  if (
    q.includes("where") ||
    q.includes("venue") ||
    q.includes("location") ||
    q.includes("reach") ||
    q.includes("map") ||
    q.includes("direction") ||
    q.includes("ठिकाण") ||
    q.includes("स्थळ") ||
    q.includes("कुठे")
  ) {
    if (venue.nameEn || venue.nameMr) {
      return isMarathiQuery
        ? `विवाहस्थळ: **${venue.nameMr || venue.nameEn}**, ${venue.addressMr || venue.addressEn}. आपण वेबसाईटवरील 'विवाहस्थळ' (Venue) विभागातून गुगल मॅप्स दिशादर्शन मिळवू शकता.`
        : `The wedding venue is **${venue.nameEn}** (${venue.addressEn}). You can click "Get Directions" in the Venue section to open Google Maps navigation.`;
    }
    return isMarathiQuery
      ? "विवाहस्थळ सध्या कुटुंबाकडून निश्चित केले जात आहे. ठिकाण निश्चित होताच वेबसाईटवरील 'विवाहस्थळ' (Venue) विभागात गुगल मॅप्स लिंकसह अद्ययावत केले जाईल."
      : "The wedding venue is currently being finalised by the families. As soon as it is confirmed, the exact address and Google Maps navigation link will appear in the **Venue** section of this invitation.";
  }

  if (
    q.includes("event") ||
    q.includes("schedule") ||
    q.includes("ceremon") ||
    q.includes("haldi") ||
    q.includes("mehndi") ||
    q.includes("sangeet") ||
    q.includes("reception") ||
    q.includes("कार्यक्रम") ||
    q.includes("हळद") ||
    q.includes("संगीत")
  ) {
    if (isMarathiQuery) {
      const lines = events.map(
        (e) => `• **${e.titleMr} (${e.titleEn})**: ${e.date || "तारीख लवकरच"} · ${e.time || "वेळ लवकरच"}`
      );
      return `विवाह सोहळ्यातील प्रमुख कार्यक्रम खालीलप्रमाणे आहेत:\n${lines.join("\n")}`;
    }
    const lines = events.map(
      (e) => `• **${e.titleEn} (${e.titleMr})**: ${e.date || "Date TBA"} · ${e.time || "Time TBA"}`
    );
    return `Here are the five wedding ceremonies:\n${lines.join("\n")}`;
  }

  if (q.includes("dress") || q.includes("wear") || q.includes("attire") || q.includes("पोशाख") || q.includes("ड्रेस")) {
    if (isMarathiQuery) {
      return events.map((e) => `• **${e.titleMr}**: ${e.dressCodeMr}`).join("\n");
    }
    return (
      "Suggested dress codes for the celebrations:\n" +
      events.map((e) => `• **${e.titleEn}**: ${e.dressCodeEn}`).join("\n")
    );
  }

  if (q.includes("rsvp") || q.includes("confirm") || q.includes("attend") || q.includes("उपस्थिती")) {
    return isMarathiQuery
      ? "आपली उपस्थिती कळवण्यासाठी वेबसाईटवरील **RSVP (उपस्थिती कळवा)** विभागात जाऊन आपले नाव, कुटुंबाचे नाव, व्हॉट्सॲप क्रमांक, पाहुण्यांची संख्या आणि सहभागी होणारे कार्यक्रम निवडा."
      : "You can confirm your attendance in the **RSVP** section on this page. Simply enter your name, family name, WhatsApp number, number of guests, dietary preferences, and select the ceremonies you will attend.";
  }

  if (q.includes("download") || q.includes("pdf") || q.includes("qr") || q.includes("invite") || q.includes("निमंत्रण")) {
    return isMarathiQuery
      ? "आपण **वैयक्तिक निमंत्रण (Personal Invitation)** विभागात आपले नाव टाकून स्वतःची निमंत्रण लिंक, QR कोड आणि शाही PDF निमंत्रण पत्रिका डाउनलोड करू शकता."
      : "You can generate and download your personalized **Royal PDF Wedding Invitation** with your unique guest QR code in the **Personal Invitation** section of the website.";
  }

  if (q.includes("family") || q.includes("bride") || q.includes("groom") || q.includes("कुटुंब") || q.includes("वधू") || q.includes("वर")) {
    return isMarathiQuery
      ? "वधू **पल्लवी बबनराव गडाळे** (बबनराव आणि सहित्राबाई गडाळे यांची कन्या; शामराव आणि गयाबाई यांची नात) आणि वर **विजय लांडगे** यांचा हा शुभविवाह सोहळा गडाळे आणि लांडगे परिवारांच्या आशीर्वादाने संपन्न होत आहे."
      : "Bride **Pallavi Babanrao Gadale** (daughter of Babanrao & Sahitrabai Gadale, granddaughter of Shamrao & Gayabai Gadale) and Groom **Vijay Landge** are uniting with the blessings of the Gadale and Landge families.";
  }

  return isMarathiQuery
    ? "नमस्कार! मी पल्लवी आणि विजय विवाह सहाय्यक आहे. विवाह सोहळा **१० फेब्रुवारी २०२७** रोजी आहे. आपण मला कार्यक्रमांचे वेळापत्रक, ड्रेस कोड, विवाहस्थळ, RSVP किंवा PDF निमंत्रणाबद्दल विचारू शकता."
    : "Namaste! I am the **Pallavi & Vijay Wedding Assistant**. The wedding is on **10 February 2027**. Feel free to ask me about the ceremony schedule (Haldi, Mehndi, Sangeet, Reception, Vivah Sohala), dress codes, venue status, RSVP, or downloading your PDF invitation card.";
}

export async function generateWeddingAssistantReply(params: {
  message: string;
  lang: "en" | "mr";
  guestName?: string;
}): Promise<AiChatResponse> {
  const settings = getAiSettings();
  if (!settings.enabled) {
    return {
      ok: true,
      reply:
        params.lang === "mr"
          ? "सहाय्यक सध्या तात्पुरता बंद आहे. कृपया वेबसाईटवरील माहिती पहा."
          : "The Wedding Assistant is currently paused by the administrator.",
      source: "verified_knowledge_base",
      lang: params.lang
    };
  }

  if (aiConfigured()) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${CONFIG.ai.model}:generateContent?key=${CONFIG.ai.apiKey}`;
      const systemInstruction =
        "You are the official 'Pallavi & Vijay Wedding Assistant' for the luxury Indian wedding of Pallavi Babanrao Gadale and Vijay Landge on 10 February 2027. " +
        "Answer warmly, concisely, and respectfully in the user's language (English or Marathi). " +
        "CRITICAL RULE: Use ONLY the verified wedding facts provided below. Never invent venues, times, or stories. If a venue or time is listed as 'To be announced', state honestly that the family is finalising it.\n\n" +
        buildVerifiedKnowledgeContext();

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `[Language preference: ${params.lang}] ${
                    params.guestName ? `[Guest: ${params.guestName}] ` : ""
                  }${params.message}`
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 320
          }
        })
      });

      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) {
          return {
            ok: true,
            reply: text,
            source: "gemini_api",
            lang: params.lang
          };
        }
      }
    } catch (err) {
      console.error("[ai] Gemini API call failed, falling back to verified knowledge base:", (err as Error).message);
    }
  }

  return {
    ok: true,
    reply: answerFromVerifiedKnowledgeBase(params.message, params.lang),
    source: "verified_knowledge_base",
    lang: params.lang
  };
}
