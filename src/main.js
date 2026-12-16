import { analyzeEmail } from "./checker/engine.js";
import { examples } from "./checker/examples.js";

const $ = (selector) => document.querySelector(selector);
const picker = $(".picker");
const reading = $(".reading");
const form = $(".writing");
const result = $(".result");
const VERDICTS = { high: "Likely phishing", review: "Needs a closer look", low: "No strong signs" };

// Old links such as #/projects pointed at separate pages. Send them to the right section.
const OLD_ROUTES = { projects: "projects", skills: "labs", certs: "experience",
  "cert-detail": "labs", experience: "experience", about: "experience", contact: "contact" };
const oldRoute = location.hash.match(/^#\/([\w-]+)/);
if (oldRoute) location.replace(`#${OLD_ROUTES[oldRoute[1]] ?? "top"}`);

/** Show text with each piece of evidence highlighted. Uses text nodes, never HTML. */
function showEvidence(target, text, findings) {
  const pieces = findings.flatMap((f) => f.marks.map((mark) => ({ mark, kind: f.kind })))
    .filter(({ mark }) => mark).sort((a, b) => b.mark.length - a.mark.length);
  const lower = text.toLowerCase();
  const nodes = [];
  let plain = "";
  const flush = () => { if (plain) nodes.push(plain); plain = ""; };
  for (let i = 0; i < text.length;) {
    const hit = pieces.find(({ mark }) => lower.startsWith(mark.toLowerCase(), i));
    if (hit) {
      flush();
      const element = document.createElement("mark");
      element.className = hit.kind;
      element.style.setProperty("--order", nodes.length);
      element.textContent = text.slice(i, i + hit.mark.length);
      nodes.push(element);
      i += hit.mark.length;
    } else {
      plain += text[i++];
    }
  }
  flush();
  target.replaceChildren(...nodes);
}

function modelReason(probability) {
  const percent = Math.round(probability * 100);
  if (percent > 99) return "The trained model rates the wording over 99% likely to be phishing";
  if (percent >= 50) return `The trained model rates the wording ${percent}% likely to be phishing`;
  return `The trained model rates the wording only ${percent}% likely to be phishing`;
}

function showResult(report) {
  result.dataset.level = report.level;
  $(".score").textContent = report.score;
  $(".verdict-text b").textContent = VERDICTS[report.level];
  const items = [...report.findings, { kind: "model", reason: modelReason(report.probability) }];
  if (report.verified) {
    items.push({ kind: "verified", reason: "The mail provider confirmed the sender is genuine" });
  }
  $(".reasons").replaceChildren(...items.map(({ kind, reason }) => {
    const item = document.createElement("li");
    item.className = kind;
    item.textContent = reason;
    return item;
  }));
}

function choose(id, model) {
  for (const button of picker.children) {
    button.setAttribute("aria-pressed", String(button.dataset.id === id));
  }
  const example = examples.find((e) => e.id === id);
  reading.hidden = !example;
  form.hidden = Boolean(example);
  if (!example) {
    scoreForm(model);
    form.elements.sender.focus();
    return;
  }
  const report = analyzeEmail(example, model);
  const ofKind = (...kinds) => report.findings.filter((f) => kinds.includes(f.kind));
  showEvidence($("[data-show=sender]"), example.sender, ofKind("sender"));
  showEvidence($("[data-show=subject]"), example.subject, ofKind("words"));
  showEvidence($("[data-show=body]"), example.body, ofKind("words", "link"));
  $(".note").textContent = example.note;
  showResult(report);
}

function scoreForm(model) {
  showResult(analyzeEmail(Object.fromEntries(new FormData(form)), model));
}

async function start() {
  const response = await fetch("./model.json");
  if (!response.ok) throw new Error(`model.json returned ${response.status}`);
  const model = await response.json();
  const options = [...examples, { id: "own", label: "Write your own" }];
  picker.replaceChildren(...options.map(({ id, label }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.id = id;
    button.textContent = label;
    button.addEventListener("click", () => choose(id, model));
    return button;
  }));
  picker.firstElementChild.setAttribute("aria-pressed", "true");
  form.addEventListener("input", () => scoreForm(model));
  form.addEventListener("submit", (event) => event.preventDefault());
}

// Without the model, the page still shows the first example, written into the HTML.
start().catch((error) => {
  picker.textContent = "The other examples could not load. Refresh the page to try again.";
  console.error(error);
});
