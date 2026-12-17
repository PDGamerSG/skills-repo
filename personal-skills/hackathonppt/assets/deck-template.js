// Hackathon pitch deck template (pptxgenjs 3.12). node deck.js <out.pptx>
// Distilled from the ReleaseGate, RelayProof, ThokDesk and Kavach decks: one theme, named layouts,
// PowerPoint sections, a kicker label above each claim headline, ruled lists instead of bullets,
// big numbers with sources, Excalidraw diagrams tinted to the slide paper, speaker notes on every slide,
// and two embedded fonts (Epilogue for titles and big numbers, Golos Text for everything else).
//
// To make a real deck: fill CFG and THEME (THEME colours come from the product's own CSS tokens),
// replace every <angle-bracket> placeholder, put screenshots in img/ and diagrams in img/diagrams/,
// delete slides the brief does not need, and keep speaker notes on every slide.
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const { applyTheme } = require("./apply_theme.js");

const OUT = process.argv[2] || "Pitch.pptx";
const IMG = (f) => path.join(__dirname, "img", f);

// ---------- 1. Fill these ----------
const CFG = {
  product: "<Product>",
  tagline: "<Tagline, five words or fewer.>",
  pitch: "<Two sentences: what it does, for whom, and the one thing that makes it trustworthy.>",
  creed: "<Three beats. Like this. One line.>",
  event: "<EVENT NAME>   ·   <ROUND OR EDITION>   ·   <TRACK>",
  team: "<Name>  ·  <Name>  ·  <Name>",
  live: "<product>.pallabdas.me",
  repo: "github.com/<owner>/<repo>",
  synthetic: "All project data shown is synthetic.",
};
// Theme colours: take them from the product's CSS tokens. Keep the roles; change the hex values.
const THEME = {
  name: "<Product>",
  headFontFace: "Epilogue",
  bodyFontFace: "Golos Text",
  colors: {
    dk1: "15191C", // ink
    lt1: "F6F7F4", // paper (slide background)
    dk2: "59616A", // muted text
    lt2: "E8EBE6", // panel fill
    accent1: "3346D8", // brand accent: numbers, kickers, chips
    accent2: "067647", // status: good / ready / pass
    accent3: "B42318", // status: bad / blocked / fail
    accent4: "D3D7D0", // hairline rules
    accent5: "C4875C", // second accent, used on dark slides
    accent6: "B54708", // status: warning / needs a person
    hlink: "2B3CC0",
    folHlink: "6B4E9B",
  },
};
// The section labels double as the agenda: the judges' questions, in order.
const SECTION = {
  open: CFG.product,
  p1: "01   The problem",
  p2: "02   Why it matters",
  p3: "03   How it works",
  p4: "04   Does it work",
  p5: "05   Business and next steps",
};

// ---------- 2. Setup ----------
const HEX = THEME.colors;
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = `${CFG.product}: pitch`;
pres.author = `Team ${CFG.product}`;
const C = pres.SchemeColor;
const INK = C.text1, MUTED = C.text2, PAPER = C.background1, PANEL = C.background2;
const ACCENT = C.accent1, GOOD = C.accent2, BAD = C.accent3, RULE = C.accent4, ACCENT2 = C.accent5, WARN = C.accent6;
// Dark slides cannot use scheme colours for status, so they get their own light tints.
const DARK = { good: "3FCF8E", info: "6CB8F5", bad: "FF6D69", warn: "F2A93B", soft: "B9C0C6", line: "3A4147" };
const HEAD = "+mj-lt";
const L = 0.7, W = 11.93, R = L + W; // the grid: 0.7 in margins

const footer = { text: { text: CFG.product, options: { x: L, y: 6.98, w: 3, h: 0.3, fontSize: 9, color: MUTED, margin: 0 } } };
const slideNumber = { x: R - 0.6, y: 6.98, w: 0.6, h: 0.3, fontSize: 9, color: MUTED, align: "right", margin: 0 };
pres.defineSlideMaster({ title: "Dark", background: { color: INK }, objects: [] });
pres.defineSlideMaster({
  title: "Content",
  background: { color: PAPER },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: L, y: 0.72, w: W, h: 0.62, fontSize: 28, bold: true, color: INK, align: "left", valign: "top", margin: 0 }, text: "" } },
    footer,
  ],
  slideNumber,
});

// ---------- 3. Helpers ----------
let n = 0;
const name = (s) => `${s} ${++n}`;
const sections = new Set();
function newSlide(master, section) {
  if (!sections.has(section)) { pres.addSection({ title: section }); sections.add(section); }
  return pres.addSlide({ masterName: master, sectionTitle: section });
}
function txt(s, text, o) {
  const bold = o.fontFace === HEAD && o.bold === undefined ? { bold: true } : {};
  s.addText(text, { isTextBox: true, margin: 0, color: INK, fontSize: 14, valign: "top", objectName: name("Text"), ...bold, ...o });
}
function kicker(s, label, color = ACCENT) {
  txt(s, label.toUpperCase(), { x: L, y: 0.42, w: 9, h: 0.24, fontSize: 10.5, bold: true, color, charSpacing: 2 });
}
/** A content slide: kicker, claim headline, speaker notes. */
function content(sectionKey, title, notes) {
  const s = newSlide("Content", SECTION[sectionKey]);
  kicker(s, SECTION[sectionKey]);
  s.addText(title, { placeholder: "title" });
  s.addNotes(notes);
  return s;
}
function rule(s, x, y, w, color = RULE, width = 0.75) {
  s.addShape(pres.shapes.LINE, { x, y, w, h: 0, line: { color, width }, objectName: name("Rule") });
}
function vrule(s, x, y, h, color = RULE) {
  s.addShape(pres.shapes.LINE, { x, y, w: 0, h, line: { color, width: 0.75 }, objectName: name("Rule") });
}
function panel(s, x, y, w, h, fill = PANEL) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { type: "none" }, objectName: name("Panel") });
}
/** Screenshot with a hairline frame. A missing file draws a labelled placeholder so the deck still builds. */
function picture(s, file, x, y, w, h, alt, frame = RULE) {
  if (!fs.existsSync(IMG(file))) {
    panel(s, x, y, w, h);
    txt(s, `[ ${file} ]\n${alt}`, { x: x + 0.2, y: y + h / 2 - 0.4, w: w - 0.4, h: 0.8, fontSize: 12, color: MUTED, align: "center", valign: "middle" });
    return;
  }
  s.addImage({ path: IMG(file), x, y, w, h, altText: alt, objectName: name("Picture") });
  if (frame) s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { type: "none" }, line: { color: frame, width: 0.75 }, objectName: name("Frame") });
}
/** Fit an image of pw x ph pixels into a box, keeping its aspect ratio. */
function fit(pw, ph, x, y, w, h, align = "center") {
  const r = pw / ph;
  let fw = w, fh = w / r;
  if (fh > h) { fh = h; fw = h * r; }
  return [align === "left" ? x : x + (w - fw) / 2, y, fw, fh];
}
function caption(s, text, x, y, w, h = 0.45, color = MUTED) {
  txt(s, text, { x, y, w, h, fontSize: 10.5, color });
}
function lead(s, text, o = {}) {
  txt(s, text, { x: L, y: 1.42, w: 10.5, h: 0.4, fontSize: 15, color: MUTED, ...o });
}
/** The motif: a rubber review stamp. Swap for the product's own metaphor if it has one. */
function stamp(s, text, x, y, w, h, color, o = {}) {
  const rotate = o.rotate ?? -6;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.06, rotate, fill: o.fill ? { color: o.fill } : { type: "none" }, line: { color, width: 2.25 }, objectName: name("Stamp") });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.05, y: y + 0.05, w: w - 0.1, h: h - 0.1, rectRadius: 0.05, rotate, fill: { type: "none" }, line: { color, width: 0.75 }, objectName: name("Stamp") });
  s.addText(text, { x, y, w, h, rotate, margin: 0, align: "center", valign: "middle", fontFace: HEAD, bold: true, fontSize: o.fontSize ?? 16, color, charSpacing: o.charSpacing ?? 3, isTextBox: true, objectName: name("Stamp text") });
}
/** Small status pill: tinted fill, coloured text. */
function chip(s, text, x, y, color, w) {
  const cw = w ?? 0.24 + text.length * 0.085;
  s.addText(text, { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.12, x, y, w: cw, h: 0.3, fill: { color, transparency: 88 }, line: { type: "none" }, margin: 0, align: "center", valign: "middle", fontSize: 10.5, bold: true, color, objectName: name("Chip") });
  return cw;
}
/** Table with an ink header rule and hairlines between rows. colors maps a cell value to a colour, e.g. {Missing: BAD}. */
function ruledTable(s, header, rows, o) {
  const { x, y, colW, fontSize = 12.5, rowH = 0.42, colors = {}, boldCol = -1, boldColor = INK } = o;
  const cell = (t, opt) => ({ text: t, options: { fontSize, color: INK, valign: "middle", margin: [0.04, 0.12, 0.04, 0], ...opt } });
  const none = { type: "none" };
  const head = header.map((h) => cell(h, { bold: true, fontSize: fontSize - 1.5, color: MUTED, border: [none, none, { type: "solid", pt: 1, color: HEX.dk1 }, none] }));
  const body = rows.map((r) => r.map((t, i) => {
    const c = colors[t];
    return cell(t, { color: c || (i === boldCol ? boldColor : INK), bold: !!c || i === boldCol, border: [none, none, { type: "solid", pt: 0.75, color: HEX.accent4 }, none] });
  }));
  s.addTable([head, ...body], { x, y, w: colW.reduce((a, b) => a + b, 0), colW, rowH: [0.38, ...body.map(() => rowH)], objectName: name("Table") });
}
/** List drawn as ruled rows: bold heading, one or two muted sentences. Never bullets. */
function ruledList(s, items, o) {
  const { x, y, w, step, headSize = 15, bodySize = 13, headColor = INK } = o;
  items.forEach(([h, b], i) => {
    const yy = y + i * step;
    rule(s, x, yy, w);
    txt(s, h, { x, y: yy + 0.13, w, h: 0.32, fontSize: headSize, bold: true, color: headColor });
    txt(s, b, { x, y: yy + 0.46, w, h: step - 0.5, fontSize: bodySize, color: MUTED, lineSpacingMultiple: 1.05 });
  });
  rule(s, x, y + items.length * step, w);
}
/** Numbered rows: big accent number, bold heading, explanation to the right. */
function numberedRows(s, rows, o) {
  const { y, step, headW = 4.1, numColor = ACCENT, headSize = 16, bodySize = 13.5, w = W } = o;
  rows.forEach(([h, b], i) => {
    const yy = y + i * step;
    rule(s, L, yy, w);
    txt(s, String(i + 1), { x: L, y: yy + 0.14, w: 0.5, h: 0.5, fontSize: 24, fontFace: HEAD, color: numColor });
    txt(s, h, { x: L + 0.6, y: yy + 0.18, w: headW, h: step - 0.25, fontSize: headSize, bold: true });
    txt(s, b, { x: L + 0.8 + headW, y: yy + 0.19, w: w - 0.8 - headW, h: step - 0.25, fontSize: bodySize, color: MUTED, lineSpacingMultiple: 1.05 });
  });
  rule(s, L, y + rows.length * step, w);
}
/** Big number, unit, one line of what it means. */
function stat(s, big, unit, body, x, y, color = ACCENT, size = 46) {
  txt(s, big, { x, y, w: 2.6, h: 0.85, fontSize: size, fontFace: HEAD, color });
  txt(s, unit, { x: x + 2.7, y: y + 0.1, w: 3, h: 0.3, fontSize: 15, bold: true });
  txt(s, body, { x: x + 2.7, y: y + 0.45, w: 3.0, h: 0.8, fontSize: 12, color: MUTED });
}
/** Diagram slide: the tinted sketch left (8.75 in wide), three notes right, a caption saying what runs today. */
function diagramSlide(sectionKey, title, file, pw, ph, alt, cap, notesList, notes) {
  const s = content(sectionKey, title, notes);
  const [x, y, w, h] = fit(pw, ph, L - 0.15, 1.5, 8.75, 4.85, "left");
  picture(s, "diagrams/" + file, x, y, w, h, alt, null);
  caption(s, cap, L, Math.min(y + h + 0.1, 6.35), 8.4, 0.5);
  const rx = 9.75, rw = R - rx;
  ruledList(s, notesList, { x: rx, y: 1.55, w: rw, step: 5.2 / notesList.length, headSize: 14, bodySize: 12 });
  return s;
}
/** Numbered steps across the slide with arrows between them. */
function pipeline(s, steps, y = 2.15) {
  const gap = 0.22, cw = (W - gap * (steps.length - 1)) / steps.length;
  steps.forEach(([h, b], i) => {
    const x = L + i * (cw + gap);
    txt(s, String(i + 1), { x, y, w: 0.6, h: 0.6, fontSize: 30, fontFace: HEAD, color: ACCENT });
    if (i < steps.length - 1) s.addShape(pres.shapes.LINE, { x: x + 0.55, y: y + 0.3, w: cw - 0.45, h: 0, line: { color: RULE, width: 1.25, endArrowType: "triangle" }, objectName: name("Arrow") });
    txt(s, h, { x, y: y + 0.75, w: cw - 0.1, h: 0.4, fontSize: 17, fontFace: HEAD });
    txt(s, b, { x, y: y + 1.25, w: cw - 0.15, h: 2.0, fontSize: 12.5, color: MUTED, lineSpacingMultiple: 1.1 });
  });
}

// ---------- 4. Slides ----------
// 1. Cover
{
  const s = newSlide("Dark", SECTION.open);
  s.addNotes("<Hello. One sentence on what the product decides or does, for whom. One sentence on why it can be trusted. Then: in this deck, the five questions in order.>");
  txt(s, CFG.event.toUpperCase(), { x: L, y: 0.6, w: 9, h: 0.3, fontSize: 10.5, bold: true, color: ACCENT2, charSpacing: 2 });
  txt(s, CFG.product, { x: L, y: 1.35, w: 6, h: 1.1, fontSize: 60, fontFace: HEAD, color: PAPER });
  txt(s, CFG.tagline, { x: L, y: 2.5, w: 5.8, h: 0.6, fontSize: 26, fontFace: HEAD, color: ACCENT2 });
  txt(s, CFG.pitch, { x: L, y: 3.3, w: 5.4, h: 1.3, fontSize: 15, color: DARK.soft, lineSpacingMultiple: 1.15 });
  txt(s, CFG.creed, { x: L, y: 4.75, w: 5.6, h: 0.35, fontSize: 14, bold: true, color: PAPER });
  txt(s, CFG.team, { x: L, y: 5.6, w: 5.5, h: 0.3, fontSize: 13, color: PAPER });
  txt(s, `${CFG.live}     ${CFG.repo}`, { x: L, y: 6.35, w: 6.5, h: 0.3, fontSize: 11, color: DARK.soft });
  const [x, y, w, h] = fit(2880, 1800, 6.75, 1.35, 5.88, 4.4, "left");
  picture(s, "hero.png", x, y, w, h, "<Hero screenshot of the live product, showing the key result>", DARK.line);
  stamp(s, "<RESULT>", x - 0.35, y + h - 0.55, 2.3, 0.62, BAD, { fill: PAPER, fontSize: 15 });
  caption(s, `<What the screenshot shows, in one line.> ${CFG.synthetic}`, x, y + h + 0.18, w, 0.5, DARK.soft);
}

// 2. Agenda: the judges' questions, answered in order
{
  const s = content("open", "Five questions, answered in order", "<The deck answers five questions in order: the problem, why it matters, how it works, whether it works, and how it reaches the market.>");
  lead(s, "<One line tying the questions to the brief's judging criteria.>");
  const cards = [
    ["What problem are we solving?", "<One-sentence answer.>", "slides 3 to 4"],
    ["Why does it matter?", "<One-sentence answer with the biggest number.>", "slides 5 to 6"],
    ["How does it work?", "<Steps, rules, the five diagrams.>", "slides 7 to 13"],
    ["Does it work?", "<One case, the evaluation, the demo.>", "slides 14 to 16"],
    ["How does it reach the market?", "<Who buys, go to market, what is next.>", "slides 17 to 19"],
  ];
  const gap = 0.25, cw = (W - gap * 4) / 5, cy = 2.2, ch = 4.3;
  cards.forEach(([q, a, where], i) => {
    const x = L + i * (cw + gap);
    panel(s, x, cy, cw, ch);
    txt(s, String(i + 1).padStart(2, "0"), { x: x + 0.22, y: cy + 0.22, w: 1.2, h: 0.7, fontSize: 36, fontFace: HEAD, color: ACCENT });
    txt(s, q, { x: x + 0.22, y: cy + 1.1, w: cw - 0.4, h: 1.0, fontSize: 16, fontFace: HEAD });
    txt(s, a, { x: x + 0.22, y: cy + 2.15, w: cw - 0.4, h: 1.5, fontSize: 12.5, color: MUTED, lineSpacingMultiple: 1.08 });
    txt(s, where, { x: x + 0.22, y: cy + ch - 0.45, w: cw - 0.4, h: 0.3, fontSize: 11, color: ACCENT, bold: true });
  });
}

// 3. The user's question (statement slide)
{
  const s = newSlide("Dark", SECTION.p1);
  s.addNotes("<The question the user asks every day, and the only honest answers. Say which answer the product never defaults to.>");
  txt(s, SECTION.p1.toUpperCase(), { x: L, y: 0.6, w: 6, h: 0.3, fontSize: 10.5, bold: true, color: ACCENT2, charSpacing: 2 });
  txt(s, "“<The question your user asks, in their words?>”", { x: L, y: 1.55, w: 7.6, h: 2.6, fontSize: 44, fontFace: HEAD, color: PAPER, lineSpacingMultiple: 0.95 });
  txt(s, "<If not: what blocks it, who must act, and how long is left.>", { x: L, y: 4.45, w: 7.0, h: 1.0, fontSize: 18, color: DARK.soft, lineSpacingMultiple: 1.15 });
  [["<ANSWER 1>", DARK.good], ["<ANSWER 2>", DARK.info], ["<ANSWER 3>", DARK.bad], ["<ANSWER 4>", DARK.warn]]
    .forEach(([t, c], i) => stamp(s, t, 9.15, 1.45 + i * 1.08, 3.2, 0.72, c, { rotate: i % 2 ? 4 : -4, fontSize: 17 }));
}

// 4. Why today fails
{
  const s = content("p1", "<Three ways it goes wrong today>", "<Walk through the three failures, one concrete example each. End on how people handle it today.>");
  const cols = [
    ["<Failure one>", "<Two sentences with one concrete example from the demo data.>", "<tag>"],
    ["<Failure two>", "<Two sentences.>", "<tag>"],
    ["<Failure three>", "<Two sentences.>", "<tag>"],
  ];
  const gap = 0.35, cw = (W - gap * 2) / 3, cy = 1.65, ch = 4.15;
  cols.forEach(([h, b, tag], i) => {
    const x = L + i * (cw + gap);
    panel(s, x, cy, cw, ch);
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: cy + 0.3, w: 0.62, h: 0.62, fill: { color: ACCENT }, line: { type: "none" }, objectName: name("Badge") });
    txt(s, String(i + 1), { x: x + 0.3, y: cy + 0.3, w: 0.62, h: 0.62, fontSize: 20, fontFace: HEAD, color: PAPER, align: "center", valign: "middle" });
    txt(s, h, { x: x + 0.3, y: cy + 1.15, w: cw - 0.6, h: 0.8, fontSize: 18, fontFace: HEAD });
    txt(s, b, { x: x + 0.3, y: cy + 2.0, w: cw - 0.6, h: 1.55, fontSize: 13.5, color: MUTED, lineSpacingMultiple: 1.1 });
    chip(s, tag, x + 0.3, cy + ch - 0.55, ACCENT);
  });
  txt(s, "<Today: how people check this by hand, and why it breaks.>", { x: L, y: 6.1, w: W, h: 0.45, fontSize: 14, bold: true });
}

// 5. Why it matters: sourced big numbers
{
  const s = content("p2", "<Claim: why a mistake here is expensive>", "<Give the two numbers and their source. Then the four consequences.>");
  [["<160>", "<weeks>", "<what the number measures>"], ["<44>", "<weeks>", "<what the number measures>"]].forEach(([big, unit, body], i) => {
    const y = 1.6 + i * 2.05;
    txt(s, [{ text: big, options: { fontSize: 66, fontFace: HEAD, bold: true, color: ACCENT } }, { text: "  " + unit, options: { fontSize: 22, fontFace: HEAD, bold: true, color: ACCENT } }], { x: L, y, w: 5, h: 1.1 });
    txt(s, body, { x: L, y: y + 1.15, w: 4.8, h: 0.35, fontSize: 15, bold: true });
  });
  caption(s, "Source: <publisher, page or URL, year>. <Caveat.>", L, 5.75, 4.8, 0.5);
  vrule(s, 5.9, 1.6, 4.9);
  ruledList(s, [
    ["<Consequence one>", "<One sentence.>"],
    ["<Consequence two>", "<One sentence.>"],
    ["<Consequence three>", "<One sentence.>"],
    ["<Consequence four>", "<One sentence.>"],
  ], { x: 6.3, y: 1.6, w: R - 6.3, step: 1.22 });
}

// 6. What is different (vs existing tools) and why it fits the sponsor
{
  const s = content("p2", "<Claim: what exists does X; nothing does Y>", "<Name the existing tools fairly, then the gap. Then why it belongs with the sponsor.>");
  ruledTable(s, ["Need", "<Existing tool A>", "<Existing tool B>", CFG.product], [
    ["<Capability one>", "Yes", "Partly", "Yes"],
    ["<Capability two>", "No", "Yes", "Yes"],
    ["<Capability three>", "No", "No", "Yes"],
    ["<Capability four>", "Partly", "No", "Yes"],
  ], { x: L, y: 1.6, colW: [4.2, 2.4, 2.4, W - 9.0], rowH: 0.55, colors: { Yes: GOOD, No: BAD, Partly: WARN } });
  panel(s, L, 4.75, W, 1.6);
  txt(s, [{ text: "Why it fits <sponsor>.  ", options: { bold: true, color: INK } }, { text: "<Their agent or API calls it as <tool>; it fits their workflow at <step>; it runs where their data must stay.>", options: { color: MUTED } }], { x: L + 0.3, y: 4.75, w: W - 0.6, h: 1.6, fontSize: 14, valign: "middle" });
}

// 7. How it works, in N steps
{
  const s = content("p3", `How ${CFG.product} works, in five steps`, "<Read each step in one sentence. Say which steps a model does and which are code.>");
  lead(s, "<One line: what the model may do, and what code decides.>");
  pipeline(s, [
    ["<Read>", "<What comes in, and the guard on it.>"],
    ["<Resolve>", "<One sentence.>"],
    ["<Check>", "<One sentence.>"],
    ["<Decide>", "<One sentence.>"],
    ["<Act>", "<One sentence.>"],
  ]);
  panel(s, L, 5.55, W, 0.95);
  txt(s, [{ text: "Then it <acts>.  ", options: { bold: true, color: INK } }, { text: "<What it drafts or sends, and who approves it.>", options: { color: MUTED } }], { x: L + 0.3, y: 5.55, w: W - 0.6, h: 0.95, fontSize: 13.5, valign: "middle" });
}

// 8. Components / rules / sponsor technology table
{
  const s = content("p3", "<The parts, and where each one lives>", "<One line per component: what it does and why it matters for trust or scale.>");
  ruledTable(s, ["Component", "What it does", "Where it lives"], [
    ["<API>", "<One sentence.>", "<apps/api>"],
    ["<Worker>", "<One sentence.>", "<apps/worker>"],
    ["<Rules engine>", "<One sentence.>", "<packages/rules>"],
    ["<MCP server>", "<One sentence.>", "<apps/mcp>"],
    ["<Web app>", "<One sentence.>", "<apps/web>"],
    ["<Evaluation>", "<One sentence.>", "<eval/>"],
  ], { x: L, y: 1.6, colW: [2.6, 6.4, W - 9.0], rowH: 0.55, boldCol: 0 });
}

// 9-13. The five architecture diagrams (Excalidraw, black ink, tinted to the paper with tintdiag.py)
// [file, claim title, alt text, PNG width px, PNG height px]: set the real pixel size of each export.
const DIAGRAMS = [
  ["1-microservices-architecture.png", "<The key parts, following one request>", "Microservices architecture: <one request end to end>", 2756, 1409],
  ["2-user-interaction.png", "<One address for users and agents>", "User interaction: <the user's path and the agent's path>", 2150, 1263],
  ["3-deployment-workflow.png", "<From a push to a running service>", "Deployment workflow: <commit to production>", 1999, 1156],
  ["4-scaling.png", "<How it scales as load grows>", "Scaling: <queue, workers, storage>", 2570, 1498],
  ["5-monitoring.png", "<What gets watched, and how>", "Monitoring: <metrics, traces, alerts>", 2626, 1783],
];
DIAGRAMS.forEach(([file, title, alt, pw, ph]) =>
  diagramSlide("p3", title, file, pw, ph, alt,
    "<Today: what runs now. Planned: what the diagram adds for production.>",
    [["<Note one>", "<One sentence.>"], ["<Note two>", "<One sentence.>"], ["<Note three>", "<One sentence.>"]],
    "<Walk the diagram left to right in three sentences. Say what runs today and what is the plan.>"));

// 14. One worked case (before/after)
{
  const s = content("p4", "<Claim: one case, three versions, three right answers>", "<Tell the one case from the demo. Show how the answer changes as the evidence changes.>");
  const cases = [["<Version 1>", "<What changed>", "<ANSWER>", GOOD], ["<Version 2>", "<What changed>", "<ANSWER>", BAD], ["<Version 3>", "<What changed>", "<ANSWER>", WARN]];
  const gap = 0.3, cw = (W - gap * 2) / 3;
  cases.forEach(([h, b, ans, col], i) => {
    const x = L + i * (cw + gap);
    panel(s, x, 1.65, cw, 3.0);
    txt(s, h, { x: x + 0.3, y: 1.85, w: cw - 0.6, h: 0.4, fontSize: 17, fontFace: HEAD });
    txt(s, b, { x: x + 0.3, y: 2.35, w: cw - 0.6, h: 1.0, fontSize: 13, color: MUTED });
    stamp(s, ans, x + 0.3, 3.6, 2.6, 0.62, col, { fontSize: 15 });
  });
  caption(s, `<Where these documents come from.> ${CFG.synthetic}`, L, 4.9, W, 0.4);
}

// 15. Results: big numbers + native chart + table
{
  const s = content("p4", "<Claim with the number: never a false X>", "<The headline number, how it was measured, the split, and the honest caveat. Mention first-run numbers too.>");
  stat(s, "<0>", "<key metric>", "<One line: what it means.>", L, 1.55, GOOD);
  stat(s, "<100%>", "<split one>", "<n of n cases; what kind.>", L, 3.15);
  stat(s, "<83%>", "<split two>", "<n of n cases; what kind.>", L, 4.75);
  const cx = 6.75, cw = R - cx;
  s.addChart(pres.charts.BAR, [
    { name: "First run", labels: ["<Split one>", "<Split two>"], values: [90, 65] },
    { name: "Published run", labels: ["<Split one>", "<Split two>"], values: [100, 83] },
  ], {
    x: cx, y: 1.5, w: cw, h: 3.4, barDir: "col", barGapWidthPct: 60, chartColors: [HEX.accent4, HEX.accent1],
    showTitle: true, title: "<Metric, %>", titleFontSize: 12, titleColor: HEX.dk2, titleFontFace: THEME.bodyFontFace,
    showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 11, dataLabelColor: HEX.dk1, dataLabelFontFace: THEME.bodyFontFace, dataLabelFormatCode: "0.0",
    catAxisLabelColor: HEX.dk2, catAxisLabelFontSize: 11, catAxisLabelFontFace: THEME.bodyFontFace, catAxisLineShow: false,
    valAxisHidden: true, valAxisMaxVal: 110, valAxisMinVal: 0, valGridLine: { style: "none" }, catGridLine: { style: "none" },
    showLegend: true, legendPos: "b", legendFontSize: 11, legendFontFace: THEME.bodyFontFace, legendColor: HEX.dk2, objectName: name("Chart"),
  });
  ruledTable(s, ["Also measured", "<Split one>", "<Split two>"], [["<Metric>", "<value>", "<value>"], ["<Metric>", "<value>", "<value>"]],
    { x: cx, y: 5.0, colW: [2.85, 1.5, cw - 4.35], fontSize: 12, rowH: 0.36 });
  caption(s, "<Who wrote the keys, when they were frozen, what is still sealed.>", L, 6.4, 5.7, 0.5);
}

// 16. Live demo: what you will see
{
  const s = content("p4", "Live demo: what you will see", "<The demo steps in order, and the backup plan if the network fails.>");
  ["<Open the main screen>", "<Open the key case>", "<Click a citation>", "<Show the action>", "<Try your own files>", "<Change one input>"].forEach((h, i) => {
    const y = 1.55 + i * 0.8;
    rule(s, L, y, 5.4);
    txt(s, String(i + 1), { x: L, y: y + 0.12, w: 0.4, h: 0.4, fontSize: 18, fontFace: HEAD, color: ACCENT });
    txt(s, h, { x: L + 0.5, y: y + 0.1, w: 4.9, h: 0.3, fontSize: 14.5, bold: true });
    txt(s, "<What the judge sees.>", { x: L + 0.5, y: y + 0.4, w: 4.9, h: 0.35, fontSize: 12, color: MUTED });
  });
  rule(s, L, 1.55 + 6 * 0.8, 5.4);
  const [x, y, w, h] = fit(2880, 1800, 6.5, 1.55, R - 6.5, 4.2, "left");
  picture(s, "demo.png", x, y, w, h, "<Main screen of the live product>");
  panel(s, x, y + h + 0.2, w, 0.75);
  txt(s, [{ text: "Backup plan: ", options: { bold: true, color: INK } }, { text: "<the offline command that runs the same demo with no network>", options: { color: MUTED } }], { x: x + 0.25, y: y + h + 0.2, w: w - 0.5, h: 0.75, fontSize: 12.5, valign: "middle" });
}

// 17. Business: who buys, and when
{
  const s = content("p5", "<Claim: who pays, and the moment they need it>", "<The buyer, the user, and the trigger moments. One market number with its source.>");
  ruledList(s, [["<Buyer persona>", "<Role, company type, budget owner.>"], ["<User persona>", "<Who uses it daily.>"], ["<Sponsor's own team>", "<How the sponsor uses it.>"]], { x: L, y: 1.6, w: 5.6, step: 1.4 });
  ruledList(s, [["<Trigger moment one>", "<When they reach for it.>"], ["<Trigger moment two>", "<One sentence.>"], ["<Trigger moment three>", "<One sentence.>"]], { x: 6.95, y: 1.6, w: R - 6.95, step: 1.4 });
}

// 18. Go to market and roadmap
{
  const s = content("p5", "<Go to market: land, expand, connect>", "<How it lands with the first customer, how it grows, and the north-star metric. Then the roadmap.>");
  [["Land", "<First customer and channel.>"], ["Expand", "<Next teams or sites.>"], ["Connect", "<Integrations and partners.>"]].forEach(([h, b], i) => {
    const cw = (W - 0.6) / 3, x = L + i * (cw + 0.3);
    panel(s, x, 1.6, cw, 1.9);
    txt(s, h, { x: x + 0.3, y: 1.8, w: cw - 0.6, h: 0.4, fontSize: 18, fontFace: HEAD, color: ACCENT });
    txt(s, b, { x: x + 0.3, y: 2.3, w: cw - 0.6, h: 1.0, fontSize: 13, color: MUTED });
  });
  rule(s, L, 4.6, W, INK, 1.25);
  ["<Now>", "<+1 month>", "<+3 months>", "<+6 months>"].forEach((t, i) => {
    const x = L + i * (W / 4);
    s.addShape(pres.shapes.OVAL, { x: x - 0.09, y: 4.51, w: 0.18, h: 0.18, fill: { color: ACCENT }, line: { type: "none" }, objectName: name("Dot") });
    txt(s, t, { x, y: 4.8, w: W / 4 - 0.3, h: 0.3, fontSize: 14, bold: true });
    txt(s, "<Milestone.>", { x, y: 5.15, w: W / 4 - 0.3, h: 0.8, fontSize: 12.5, color: MUTED });
  });
  txt(s, [{ text: "North star: ", options: { bold: true } }, { text: "<the one metric that shows it works for customers>", options: { color: MUTED } }], { x: L, y: 6.2, w: W, h: 0.4, fontSize: 13.5 });
}

// 19. Limits and next
{
  const s = content("p5", "What it does not do yet, and what comes next", "<Be honest: name the limits before a judge does. Then the next steps.>");
  txt(s, "Not yet", { x: L, y: 1.55, w: 5.6, h: 0.35, fontSize: 16, fontFace: HEAD, color: BAD });
  ruledList(s, [["<Limit one>", "<One sentence.>"], ["<Limit two>", "<One sentence.>"], ["<Limit three>", "<One sentence.>"]], { x: L, y: 2.0, w: 5.6, step: 1.3 });
  txt(s, "Next", { x: 6.95, y: 1.55, w: 5.6, h: 0.35, fontSize: 16, fontFace: HEAD, color: GOOD });
  ruledList(s, [["<Next step one>", "<One sentence.>"], ["<Next step two>", "<One sentence.>"], ["<Next step three>", "<One sentence.>"]], { x: 6.95, y: 2.0, w: R - 6.95, step: 1.3 });
}

// 20. Close
{
  const s = newSlide("Dark", SECTION.p5);
  s.addNotes("<Invite them to try it at the URL. Repeat the creed. Thank you, questions.>");
  txt(s, "TRY IT", { x: L, y: 0.6, w: 4, h: 0.3, fontSize: 10.5, bold: true, color: ACCENT2, charSpacing: 2 });
  txt(s, `${CFG.live}`, { x: L, y: 1.3, w: 11, h: 1.0, fontSize: 48, fontFace: HEAD, color: PAPER });
  txt(s, "<The one action a judge takes on the live site, and what they get back.>", { x: L, y: 2.45, w: 8.2, h: 0.9, fontSize: 17, color: DARK.soft, lineSpacingMultiple: 1.15 });
  s.addShape(pres.shapes.LINE, { x: L, y: 3.75, w: W, h: 0, line: { color: DARK.line, width: 0.75 }, objectName: name("Rule") });
  [["Code", `${CFG.repo}\n<What is in the repo.>`], ["Run it locally", "<one command>"], ["For <sponsor>", "<MCP tool or API endpoint>"]].forEach(([h, b], i) => {
    const cw = W / 3, x = L + i * cw;
    txt(s, h, { x, y: 4.0, w: cw - 0.3, h: 0.35, fontSize: 14, bold: true, color: ACCENT2 });
    txt(s, b, { x, y: 4.42, w: cw - 0.3, h: 1.1, fontSize: 12.5, color: PAPER, lineSpacingMultiple: 1.1 });
  });
  stamp(s, CFG.tagline.toUpperCase().replace(/\.$/, ""), L, 5.75, 4.6, 0.7, ACCENT2, { rotate: -3, fontSize: 15, charSpacing: 2 });
  txt(s, "Thank you. Questions?", { x: R - 5, y: 5.9, w: 5, h: 0.6, fontSize: 26, fontFace: HEAD, color: PAPER, align: "right" });
  txt(s, `${CFG.team}   ·   ${CFG.synthetic}`, { x: L, y: 6.95, w: W, h: 0.3, fontSize: 9.5, color: DARK.soft });
}

// ---------- 5. Write, theme, fonts ----------
async function embedFonts(file) {
  const JSZip = require(require.resolve("jszip", { paths: [require.resolve("pptxgenjs")] }));
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  const faces = [
    ["Epilogue", "epilogue-regular.fntdata", "epilogue-bold.fntdata"],
    ["Golos Text", "golos-text-regular.fntdata", "golos-text-bold.fntdata"],
  ];
  let rels = await zip.file("ppt/_rels/presentation.xml.rels").async("string");
  let presXml = await zip.file("ppt/presentation.xml").async("string");
  let types = await zip.file("[Content_Types].xml").async("string");
  let list = "<p:embeddedFontLst>";
  let k = 0;
  for (const [face, regular, bold] of faces) {
    const ids = [regular, bold].map((f) => {
      k += 1;
      const id = `rIdEmbeddedFont${k}`;
      zip.file(`ppt/fonts/font${k}.fntdata`, fs.readFileSync(path.join(__dirname, "fonts", f)));
      rels = rels.replace("</Relationships>", `<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/font" Target="fonts/font${k}.fntdata"/></Relationships>`);
      return id;
    });
    list += `<p:embeddedFont><p:font typeface="${face}" pitchFamily="2" charset="0"/><p:regular r:id="${ids[0]}"/><p:bold r:id="${ids[1]}"/></p:embeddedFont>`;
  }
  list += "</p:embeddedFontLst>";
  if (!/<p:notesSz[^>]*\/>/.test(presXml)) throw new Error("embedFonts: no <p:notesSz/> in presentation.xml");
  presXml = presXml.replace(/(<p:notesSz[^>]*\/>)/, `$1${list}`).replace("<p:presentation ", '<p:presentation embedTrueTypeFonts="1" ');
  if (!types.includes('Extension="fntdata"')) types = types.replace("<Default ", '<Default Extension="fntdata" ContentType="application/x-fontdata"/><Default ');
  zip.file("ppt/_rels/presentation.xml.rels", rels);
  zip.file("ppt/presentation.xml", presXml);
  zip.file("[Content_Types].xml", types);
  const dirs = [];
  zip.forEach((p, f) => { if (f.dir) dirs.push(p); });
  dirs.forEach((p) => delete zip.files[p]);
  fs.writeFileSync(file, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  await embedFonts(OUT);
  console.log("wrote", OUT, "slides:", pres.slides.length);
})();
