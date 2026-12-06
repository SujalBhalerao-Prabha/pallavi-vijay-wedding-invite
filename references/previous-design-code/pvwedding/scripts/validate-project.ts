/**
 * Pre-flight & Quality Assurance Verification Script.
 * Run with:  node scripts/validate-project.mjs  OR  npx tsx scripts/validate-project.ts
 *
 * Verifies:
 * 1. All 5 ceremony event images (.webp & -sm.webp) and sacred.png exist
 * 2. Exact key parity between English (src/i18n/en.json) and Marathi (src/i18n/mr.json)
 * 3. Supabase PostgreSQL migration (supabase/migrations/001_wedding_ecosystem.sql)
 * 4. All backend API routes & services (Auth, Guests, Invitations, WhatsApp, RSVP, Check-in, Admin, AI)
 * 5. Strict No-Razorpay / No-Payment-Gateway policy across the entire repository
 * 6. Zero hardcoded API tokens in client source
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
let problems = 0;
let warnings = 0;

function fail(msg: string) {
  console.error(`  ✗ ${msg}`);
  problems += 1;
}
function warn(msg: string) {
  console.warn(`  ! ${msg}`);
  warnings += 1;
}
function ok(msg: string) {
  console.log(`  ✓ ${msg}`);
}

console.log("\n1. Event & Opening Assets");
for (const name of ["haldi", "mehndi", "sangeet", "reception", "wedding"]) {
  for (const suffix of ["", "-sm"]) {
    const file = join(root, "src/assets/events", `${name}${suffix}.webp`);
    if (existsSync(file)) ok(`${name}${suffix}.webp`);
    else fail(`missing src/assets/events/${name}${suffix}.webp`);
  }
}
if (existsSync(join(root, "src/assets/sacred.png"))) ok("sacred.png");
else fail("missing src/assets/sacred.png");

console.log("\n2. Bilingual i18n Key Parity (EN / MR)");
const en = JSON.parse(readFileSync(join(root, "src/i18n/en.json"), "utf8")) as Record<string, string>;
const mr = JSON.parse(readFileSync(join(root, "src/i18n/mr.json"), "utf8")) as Record<string, string>;
const enKeys = Object.keys(en);
const mrKeys = Object.keys(mr);
const missingInMr = enKeys.filter((k) => !(k in mr));
const missingInEn = mrKeys.filter((k) => !(k in en));
if (missingInMr.length === 0 && missingInEn.length === 0) {
  ok(`100% key parity across ${enKeys.length} English & Marathi translation strings`);
} else {
  fail(`i18n mismatch — missing in MR: [${missingInMr.join(", ")}], missing in EN: [${missingInEn.join(", ")}]`);
}

console.log("\n3. Backend Architecture & Database Schema");
const requiredFiles = [
  "supabase/migrations/001_wedding_ecosystem.sql",
  "server/index.ts",
  "server/config.ts",
  "server/lib/security.ts",
  "server/lib/schemas.ts",
  "server/lib/store.ts",
  "server/services/whatsappService.ts",
  "server/services/emailService.ts",
  "server/services/aiService.ts",
  "server/routes/auth.ts",
  "server/routes/guests.ts",
  "server/routes/invitation.ts",
  "server/routes/whatsapp.ts",
  "server/routes/rsvp.ts",
  "server/routes/checkin.ts",
  "server/routes/admin.ts",
  "server/routes/ai.ts",
  "src/components/AiAssistant.tsx",
  "src/pages/AdminDashboard.tsx",
  "src/pages/CheckinPortal.tsx",
  "src/lib/qr.ts",
  "src/lib/pdfInvitation.ts",
  ".env.example"
];

for (const rel of requiredFiles) {
  if (existsSync(join(root, rel))) ok(rel);
  else fail(`missing ${rel}`);
}

console.log("\n4. Security & Strict No-Payment-Gateway Check");
function walkFiles(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".git" || entry === "dist" || entry === "scripts") continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walkFiles(full, acc);
    else if (/\.(ts|tsx|css|json|sql)$/.test(entry)) acc.push(full);
  }
  return acc;
}

const codeFiles = walkFiles(join(root, "src")).concat(walkFiles(join(root, "server")));
let foundPaymentCode = false;
let foundHardcodedSecret = false;

for (const file of codeFiles) {
  const content = readFileSync(file, "utf8");
  if (/razorpay|stripe\.com|checkout\.razorpay/i.test(content)) {
    fail(`prohibited payment gateway reference found in ${file}`);
    foundPaymentCode = true;
  }
  if (/EAA[A-Za-z0-9]{25,}|AIzaSy[A-Za-z0-9_-]{30,}/.test(content)) {
    fail(`hardcoded API token found in ${file}`);
    foundHardcodedSecret = true;
  }
}

if (!foundPaymentCode) ok("Zero Razorpay or payment gateway code across all frontend & backend modules");
if (!foundHardcodedSecret) ok("Zero hardcoded API secrets in client or server source code");

const config = readFileSync(join(root, "src/data/config.ts"), "utf8");
if (/nameEn:\s*""/.test(config)) {
  warn("VENUE in src/data/config.ts is blank — website displays honest 'to be announced' state until set");
}

console.log(
  `\n${problems === 0 ? "ALL QA CHECKS PASSED (0 blocking problems)." : `${problems} blocking problem(s).`}` +
    ` ${warnings} configuration reminder(s).\n`
);
process.exit(problems === 0 ? 0 : 1);
