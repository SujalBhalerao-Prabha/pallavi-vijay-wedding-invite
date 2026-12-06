import { renderQrSvgMarkup } from "./qr";

export interface PdfInvitationPayload {
  guestCode: string;
  fullName: string;
  familyName: string;
  invitationUrl: string;
  qrPayload: string;
  lang?: "en" | "mr";
}

/**
 * Generates a print-ready Royal Luxury Wedding Invitation card in a dedicated
 * print/PDF window (and downloadable HTML/PDF card) featuring:
 * - Royal Black (#080706), Deep Burgundy (#3A101B) & Champagne Gold (#D6B875) styling
 * - Personalized Guest & Family Name
 * - Complete ceremony schedule for 10 February 2027
 * - Unique Guest QR Code & Invitation URL
 */
export function openOrDownloadRoyalPdfInvitation(data: PdfInvitationPayload): void {
  const qrSvg = renderQrSvgMarkup(data.qrPayload, "#080706", "#F5F0E6");
  const isMr = data.lang === "mr";

  const html = `<!doctype html>
<html lang="${isMr ? "mr" : "en"}">
<head>
  <meta charset="UTF-8" />
  <title>Pallavi & Vijay — Royal Wedding Invitation (${data.guestCode})</title>
  <link href="https://fonts.googleapis.com/css2?family=Marcellus&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Jost:wght@300;400&family=Tiro+Devanagari+Marathi&display=swap" rel="stylesheet" />
  <style>
    @page { size: A4 portrait; margin: 0; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body {
      margin: 0;
      background: #080706;
      color: #F5F0E6;
      font-family: ${isMr ? '"Tiro Devanagari Marathi", serif' : '"Cormorant Garamond", Georgia, serif'};
      display: flex;
       flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 24px;
    }
    .card {
      width: min(680px, 100%);
      border: 2px solid #D6B875;
      outline: 1px solid rgba(214, 184, 117, 0.4);
      outline-offset: -10px;
      background: radial-gradient(ellipse at 50% 25%, #3A101B 0%, #18060B 55%, #080706 100%);
      padding: 48px 40px;
      text-align: center;
      position: relative;
      box-shadow: 0 24px 80px rgba(0,0,0,0.85);
    }
    .kicker {
      font-family: "Jost", sans-serif;
      font-size: 11px;
      letter-spacing: 0.38em;
      text-transform: uppercase;
      color: #D6B875;
      margin: 0 0 14px;
    }
    .dear {
      font-size: 26px;
      font-style: italic;
      color: #F5F0E6;
      margin: 12px 0 6px;
    }
    .names {
      font-family: "Marcellus", serif;
      font-size: 38px;
      letter-spacing: 0.14em;
      color: #D6B875;
      margin: 22px 0;
      line-height: 1.35;
    }
    .parents {
      font-size: 16px;
      color: #EAE0CE;
      line-height: 1.75;
      max-width: 480px;
      margin: 0 auto 22px;
    }
    .date-badge {
      display: inline-block;
      padding: 10px 28px;
      border: 1px solid #D6B875;
      font-family: "Marcellus", serif;
      font-size: 18px;
      letter-spacing: 0.28em;
      color: #F5F0E6;
      background: rgba(58, 16, 27, 0.65);
      margin: 10px 0 26px;
    }
    .events-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      text-align: left;
      margin: 18px 0 28px;
      border-top: 1px solid rgba(214,184,117,0.28);
      border-bottom: 1px solid rgba(214,184,117,0.28);
      padding: 18px 0;
    }
    .ev-item {
      padding: 8px 12px;
      background: rgba(8, 7, 6, 0.55);
      border: 1px solid rgba(214, 184, 117, 0.2);
    }
    .ev-item strong {
      display: block;
      font-family: "Marcellus", serif;
      color: #D6B875;
      font-size: 13px;
      letter-spacing: 0.12em;
    }
    .ev-item span {
      font-size: 12px;
      color: #EAE0CE;
    }
    .footer-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      margin-top: 16px;
      text-align: left;
    }
    .qr-box {
      width: 112px;
      height: 112px;
      padding: 6px;
      background: #F5F0E6;
      border: 1px solid #D6B875;
      flex-shrink: 0;
    }
    .meta {
      font-family: "Jost", sans-serif;
      font-size: 11px;
      color: #EAE0CE;
      line-height: 1.8;
    }
    .toolbar {
      margin-bottom: 16px;
      display: flex;
      gap: 12px;
    }
    .btn {
      padding: 10px 22px;
      border: 1px solid #D6B875;
      background: #3A101B;
      color: #F5F0E6;
      font-family: "Jost", sans-serif;
      font-size: 11px;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      cursor: pointer;
    }
    @media print {
      .toolbar { display: none !important; }
      body { padding: 0; }
      .card { width: 100%; height: 100vh; border: 2px solid #D6B875; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button class="btn" onclick="window.print()">Save as PDF / Print</button>
  </div>
  <div class="card">
    <p class="kicker">${isMr ? "।। श्री गणेशाय नमः · शुभ विवाह निमंत्रण ।।" : "SHUBH VIVAH · ROYAL WEDDING INVITATION"}</p>
    <div class="dear">${isMr ? `प्रिय ${data.fullName} (${data.familyName} परिवार),` : `Dear ${data.fullName} & the ${data.familyName} Family,`}</div>
    <p class="parents">
      ${
        isMr
          ? "आमच्या कुटुंबीयांच्या आशीर्वादाने, आम्ही आपणास या मंगल विवाह सोहळ्यास सादर निमंत्रित करत आहोत"
          : "With the blessings of Shamrao & Gayabai Gadale, and Babanrao & Sahitrabai Gadale, we cordially invite you to celebrate the sacred wedding of"
      }
    </p>
    <div class="names">
      ${isMr ? "पल्लवी बबनराव गडाळे<br/>&amp;<br/>विजय लांडगे" : "PALLAVI BABANRAO GADALE<br/>&amp;<br/>VIJAY LANDGE"}
    </div>
    <div class="date-badge">${isMr ? "१० फेब्रुवारी २०२७" : "10 FEBRUARY 2027"}</div>
    <div class="events-grid">
      <div class="ev-item"><strong>01 · HALDI (हळद)</strong><span>8 Feb 2027 · Morning Blessing</span></div>
      <div class="ev-item"><strong>02 · MEHNDI (मेहंदी)</strong><span>8 Feb 2027 · Lantern Evening</span></div>
      <div class="ev-item"><strong>03 · SANGEET (संगीत)</strong><span>9 Feb 2027 · Musical Celebration</span></div>
      <div class="ev-item"><strong>04 · RECEPTION (स्वागत समारंभ)</strong><span>9 Feb 2027 · Royal Gala</span></div>
      <div class="ev-item" style="grid-column: span 2; text-align:center;">
        <strong>05 · VIVAH SOHALA (विवाह सोहळा)</strong>
        <span>10 February 2027 · Shubh Muhurtham · With the Blessings of the Gadale &amp; Landge Families</span>
      </div>
    </div>
    <div class="footer-row">
      <div class="meta">
        <div><strong style="color:#D6B875;">INVITATION ID:</strong> ${data.guestCode}</div>
        <div><strong style="color:#D6B875;">PERSONAL LINK:</strong> ${data.invitationUrl}</div>
        <div>Present this QR code at the venue entrance for instant digital check-in.</div>
      </div>
      <div class="qr-box">${qrSvg}</div>
    </div>
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const win = window.open(url, "_blank", "noopener");
  if (!win) {
    const a = document.createElement("a");
    a.href = url;
    a.download = `Pallavi_Vijay_Invitation_${data.guestCode}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
}
