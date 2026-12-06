import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { askWeddingAssistant } from "@/lib/api";

interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text: string;
}

const QUICK_PROMPTS_EN = [
  "When is the wedding?",
  "What are the wedding events?",
  "What is the dress code?",
  "Where is the wedding venue?",
  "How can I confirm attendance?",
  "Can I download the invitation?"
];

const QUICK_PROMPTS_MR = [
  "विवाह कधी आहे?",
  "विवाहाचे कार्यक्रम कोणते आहेत?",
  "ड्रेस कोड काय आहे?",
  "विवाहस्थळ कुठे आहे?",
  "उपस्थिती (RSVP) कशी कळवावी?"
];

/**
 * Floating AI Wedding Assistant ("Pallavi & Vijay Wedding Assistant").
 * Connects to POST /api/ai/chat (Gemini API + verified wedding knowledge base)
 * and never exposes any API key in the browser.
 */
export function AiAssistant() {
  const { t, lang } = useI18n();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text:
        lang === "mr"
          ? "नमस्कार! मी पल्लवी आणि विजय विवाह सहाय्यक आहे. १० फेब्रुवारी २०२७ च्या विवाह सोहळ्याबद्दल, कार्यक्रमांबद्दल किंवा ड्रेस कोडबद्दल काहीही विचारा."
          : "Namaste! I am the Pallavi & Vijay Wedding Assistant. Ask me anything about the 10 February 2027 wedding ceremonies, dress codes, RSVP, or digital invitation."
    }
  ]);

  const sendQuestion = async (questionText: string) => {
    const q = questionText.trim();
    if (!q || busy) return;

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: "user", text: q };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setBusy(true);

    try {
      const res = await askWeddingAssistant(q, lang);
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, role: "bot", text: res.reply }
      ]);
    } finally {
      setBusy(false);
    }
  };

  const quickList = lang === "mr" ? QUICK_PROMPTS_MR : QUICK_PROMPTS_EN;

  return (
    <div className="ai-dock">
      {open ? (
        <div className="ai-panel" role="dialog" aria-label={t("ai.title")}>
          <div className="ai-head">
            <span className="ai-head-title">{t("ai.title")}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              style={{ fontSize: "0.7rem", color: "var(--champagne-gold)" }}
            >
              ✕
            </button>
          </div>

          <div className="ai-messages">
            {messages.map((m) => (
              <div key={m.id} className={`ai-bubble ${m.role}`}>
                {m.text}
              </div>
            ))}
            {busy ? (
              <div className="ai-bubble bot" style={{ opacity: 0.7 }}>
                …
              </div>
            ) : null}
          </div>

          <div className="ai-quick">
            {quickList.map((qp) => (
              <button key={qp} type="button" onClick={() => void sendQuestion(qp)}>
                {qp}
              </button>
            ))}
          </div>

          <form
            className="ai-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuestion(input);
            }}
          >
            <input
              value={input}
              placeholder={t("ai.placeholder")}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" disabled={busy}>
              {t("ai.send")}
            </button>
          </form>
        </div>
      ) : null}

      <button
        type="button"
        className="ai-fab"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2l2.2 5.8L20 10l-5.8 2.2L12 18l-2.2-5.8L4 10l5.8-2.2z" />
        </svg>
        <span>{t("ai.button")}</span>
      </button>
    </div>
  );
}
