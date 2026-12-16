// The phishing detector, rewritten in JavaScript so it can run in the browser.
// It follows risk_engine.py and ml_engine.py in the ai-soc-phishing-detector
// repository. tests/parity.test.js checks that both give the same scores.

export const HIGH_RISK = 75;
export const SUSPICIOUS = 40;
export const MODEL_POINTS = 60;
const VERIFIED_SENDER_POINTS = 30;

const BRANDS = {
  paypal: ["paypal.com", "paypal.co.uk", "paypal.me"],
  amazon: ["amazon.com", "amazon.co.uk", "amazon.de", "amazon.fr", "amazon.es", "amazon.it",
    "amazon.in", "amazon.ca", "amazonaws.com"],
  microsoft: ["microsoft.com", "office.com", "live.com", "outlook.com", "microsoftonline.com"],
  google: ["google.com", "gmail.com", "youtube.com", "google.co.uk", "google.de", "google.fr",
    "google.es", "google.it", "google.co.in", "google.ca"],
  apple: ["apple.com", "icloud.com"],
  netflix: ["netflix.com"],
  hmrc: ["hmrc.gov.uk", "www.gov.uk"],
  barclays: ["barclays.co.uk", "barclays.com"],
};
const DISPLAY_NAMES = { paypal: "PayPal", hmrc: "HMRC" };
const SHORTENERS = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "cutt.ly",
  "rebrand.ly"];
const FREE_MAIL = ["gmail.com", "outlook.com", "hotmail.com", "live.com", "yahoo.com",
  "icloud.com"];
const SHARED_SENDERS = [...FREE_MAIL, "amazonaws.com"];
const TWO_PART_ENDINGS = ["co.uk", "gov.uk", "ac.uk", "org.uk", "com.au", "co.in", "com.np"];

// label, points for the first hit, most points the group can add, phrases
const WORD_RULES = [
  ["Urgent language", 10, 20, ["urgent", "immediately", "action required", "verify now",
    "within 24 hours", "final notice", "act now"]],
  ["Threat about an account", 15, 25, ["account suspended", "account has been suspended",
    "account is suspended", "account has been limited", "account is limited",
    "will be suspended", "account blocked", "account is blocked", "will be closed",
    "unauthorized", "unauthorised", "unusual activity"]],
  ["Asks for login or personal details", 20, 30, ["verify your account",
    "confirm your account", "confirm your password", "reset your password",
    "update your payment", "verify your identity", "confirm your identity",
    "enter your password", "validate your"]],
  ["Talks about money", 5, 10, ["payment", "invoice", "bank", "transfer", "refund"]],
];
const URL_PATTERN = /https?:\/\/[^\s<>"')\]]+/gi;

const brandName = (brand) => DISPLAY_NAMES[brand] ?? brand[0].toUpperCase() + brand.slice(1);
const allRealDomains = Object.values(BRANDS).flat();

function editDistance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const above = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] !== b[j - 1]));
      previous = above;
    }
  }
  return row[b.length];
}

export function mainDomain(host) {
  const parts = host.toLowerCase().replace(/^\.+|\.+$/g, "").split(".");
  const size = TWO_PART_ENDINGS.includes(parts.slice(-2).join(".")) ? 3 : 2;
  return parts.slice(-size).join(".");
}

export function impersonatedBrand(host) {
  const domain = mainDomain(host);
  if (allRealDomains.includes(domain) || allRealDomains.includes(host)) return null;
  const name = domain.split(".")[0];
  const swaps = { 0: "o", 1: "l", 3: "e", 4: "a", 5: "s" };
  const plain = name.replaceAll("rn", "m").replace(/[01345]/g, (c) => swaps[c]);
  const words = new Set([...host.split(/[.-]/), ...plain.split("-")]);
  return Object.keys(BRANDS).find((brand) => words.has(brand) || plain === brand ||
    (brand.length >= 6 && editDistance(name, brand) === 1)) ?? null;
}

function parseSender(sender) {
  const match = sender.match(/^\s*(.*?)\s*<([^<>]*)>\s*$/);
  const name = match ? match[1].replace(/^"|"$/g, "") : "";
  const address = (match ? match[2] : sender).trim();
  const at = address.lastIndexOf("@");
  return { name, host: at < 0 ? "" : address.slice(at + 1).toLowerCase() };
}

function checkLink(url) {
  const [, scheme, netloc] = url.match(/^(https?):\/\/([^/?#]*)/i) ?? [];
  const host = (netloc ?? "").slice((netloc ?? "").lastIndexOf("@") + 1)
    .replace(/:\d*$/, "").toLowerCase();
  if (!host) return [];
  const found = [];
  const add = (points, reason) => found.push({ points, reason, kind: "link", marks: [url] });
  if (netloc.includes("@")) add(30, `Link really goes to ${host}, hidden behind an @`);
  if (scheme.toLowerCase() !== "https") add(5, `Link to ${host} is not encrypted`);
  if (SHORTENERS.includes(host)) add(15, `Short link from ${host} hides where it goes`);
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) && host.split(".").every((n) => n <= 255)) {
    add(30, `Link goes to a bare IP address, ${host}`);
  }
  if (host.includes("xn--")) add(25, `Link uses look-alike characters: ${host}`);
  const brand = impersonatedBrand(host);
  if (brand) add(35, `Link pretends to be ${brandName(brand)}: ${host}`);
  return found;
}

function checkSender(sender) {
  const { name, host } = parseSender(sender);
  if (!host) return [];
  const found = [];
  const add = (points, reason) =>
    found.push({ points, reason, kind: "sender", marks: [sender.trim()] });
  const brand = impersonatedBrand(host);
  if (brand) add(35, `Sender pretends to be ${brandName(brand)}: ${host}`);
  for (const [known, real] of Object.entries(BRANDS)) {
    const usesName = new RegExp(`\\b${known}\\b`, "i").test(name);
    if (usesName && !brand && (!real.includes(mainDomain(host)) || FREE_MAIL.includes(host))) {
      add(25, `Name says ${brandName(known)}, but the address is ${host}`);
    }
  }
  return found;
}

function checkWords(text) {
  const found = [];
  for (const [label, points, cap, phrases] of WORD_RULES) {
    const hits = phrases.filter((phrase) => new RegExp(`\\b${phrase}\\b`).test(text));
    if (hits.length) {
      found.push({
        points: Math.min(cap, points + 5 * (hits.length - 1)),
        reason: `${label}: ${hits.map((hit) => `“${hit}”`).join(", ")}`,
        kind: "words",
        marks: hits,
      });
    }
  }
  return found;
}

export function tokenize(text) {
  const words = text
    .replace(/<[^>]{1,500}>/g, " ")
    .replace(/(?:https?:\/\/|www\.)\S+/gi, " xxurl ")
    .replace(/\b[\w.+-]+@[\w-]+\.[\w.-]+\b/g, " xxemail ")
    .replace(/\d+/g, " xxnum ")
    .toLowerCase()
    .match(/[a-z]{2,20}/g) ?? [];
  return [...words, ...words.slice(1).map((word, i) => `${words[i]} ${word}`)];
}

export function predictPhishing(text, model) {
  const counts = new Map();
  for (const term of tokenize(text)) counts.set(term, (counts.get(term) ?? 0) + 1);
  let squares = 0;
  let sum = 0;
  for (const [term, count] of counts) {
    if (!Object.hasOwn(model.terms, term)) continue;
    const [idf, coefficient] = model.terms[term];
    const weight = (1 + Math.log(count)) * idf;
    squares += weight * weight;
    sum += weight * coefficient;
  }
  if (!squares) return 0;
  const z = model.intercept + sum / Math.sqrt(squares);
  return 1 / (1 + Math.exp(-Math.max(-35, Math.min(35, z))));
}

export function analyzeEmail({ sender = "", subject = "", body = "", dmarcPass = false }, model) {
  const links = [...new Set(body.match(URL_PATTERN) ?? [])];
  const total = (found) => found.reduce((sum, item) => sum + item.points, 0);
  const worstLink = links.map(checkLink)
    .reduce((worst, found) => (total(found) > total(worst) ? found : worst), []);
  const text = `${subject} ${body}`;
  const findings = [...checkSender(sender), ...checkWords(text.toLowerCase()), ...worstLink];

  const ruleScore = Math.min(100, total(findings));
  const probability = predictPhishing(text, model);
  const modelScore = Math.round(probability * MODEL_POINTS);
  let score = Math.min(100, ruleScore + modelScore);

  const domain = mainDomain(parseSender(sender).host);
  const verified = dmarcPass && !SHARED_SENDERS.includes(domain) &&
    allRealDomains.includes(domain);
  if (verified) score = Math.max(0, score - VERIFIED_SENDER_POINTS);

  const level = score >= HIGH_RISK ? "high" : score >= SUSPICIOUS ? "review" : "low";
  return { score, level, ruleScore, modelScore, probability, verified, findings };
}
