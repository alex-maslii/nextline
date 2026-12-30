// Makes slides.pptx. Every text and chart stays editable.
// Needs pptxgenjs, which is not a dependency of the app: NODE_PATH=<folder with it>/node_modules node handoff/build-slides.cjs
const pptxgen = require('pptxgenjs');
const path = require('node:path');

const img = (name) => path.join(__dirname, 'slides-images', `${name}.png`);
const BLUE = '073590', ACTION = '0D49C0', DARK = '062B71', LIGHT = 'CDD7E9', PALE = 'EEF2F9', INK = '2E2E2E', GREY = '525962', GREEN = '087B47', RED = 'C22632', WHITE = 'FFFFFF';
const W = 13.333, H = 7.5, M = 0.6;

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';
pres.title = 'NextLine: the design process';
pres.subject = 'How NextLine was designed';
pres.author = 'NextLine';
pres.company = 'NextLine';
pres.theme = { headFontFace: 'Arial', bodyFontFace: 'Arial' };

pres.defineSlideMaster({
  title: 'Dark', background: { color: BLUE },
  objects: [{ placeholder: { options: { name: 'title', type: 'title', x: M, y: 1.7, w: 6.7, h: 2.4, fontSize: 40, bold: true, color: WHITE, align: 'left', valign: 'top', margin: 0 }, text: '' } }],
});
pres.defineSlideMaster({
  title: 'Closing', background: { color: BLUE },
  objects: [{ placeholder: { options: { name: 'title', type: 'title', x: M, y: 0.7, w: W - 2 * M, h: 0.62, fontSize: 32, bold: true, color: WHITE, align: 'left', valign: 'middle', margin: 0 }, text: '' } }],
});
pres.defineSlideMaster({
  title: 'Content', background: { color: WHITE },
  objects: [
    { placeholder: { options: { name: 'chapter', type: 'body', x: M, y: 0.36, w: 6, h: 0.3, fontSize: 14, bold: true, color: ACTION, align: 'left', valign: 'middle', margin: 0 }, text: '' } },
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 0.7, w: W - 2 * M, h: 0.62, fontSize: 32, bold: true, color: INK, align: 'left', valign: 'middle', margin: 0 }, text: '' } },
  ],
  slideNumber: { x: W - M - 0.5, y: 0.36, w: 0.5, h: 0.3, fontSize: 12, color: GREY, align: 'right', margin: 0 },
});

for (const title of ['Context', 'Process', 'Concept', 'Proof', 'Outcome']) pres.addSection({ title });
const content = (chapter, title, notes) => {
  const s = pres.addSlide({ masterName: 'Content', sectionTitle: chapter });
  s.addText(chapter, { placeholder: 'chapter' });
  s.addText(title, { placeholder: 'title' });
  s.addNotes(notes);
  return s;
};
const text = (s, t, x, y, w, h, o = {}) => s.addText(t, { x, y, w, h, fontSize: 18, color: INK, align: 'left', valign: 'top', margin: 0, isTextBox: true, ...o });
const card = (s, x, y, w, h, fill = PALE) => s.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.16, fill: { color: fill }, line: { color: fill } });
const IPHONE = 818 / 420, ANDROID = 818 / 430;
const phone = (s, name, x, y, w, altText, ratio = IPHONE) => s.addImage({ path: img(name), x, y, w, h: w * ratio, altText });

// 1
{
  const s = pres.addSlide({ masterName: 'Dark', sectionTitle: 'Context' });
  s.addText('When a trip is disrupted, riders see another way', { placeholder: 'title' });
  text(s, 'NextLine', M, 0.95, 6, 0.5, { fontSize: 28, bold: true, color: LIGHT });
  text(s, 'A feature for a transit app, and how it was designed with a team of AI agents', M, 4.35, 6.4, 1, { fontSize: 22, color: WHITE });
  text(s, 'December 2026', M, 6.55, 4, 0.35, { fontSize: 16, color: LIGHT });
  phone(s, 'iphone-alert', 7.75, 0.75, 2.45, 'iPhone lock screen with an alert: Your 08:05 to Castle Quay is disrupted');
  phone(s, 'iphone-journeys', 10.4, 1.95, 2.45, 'iPhone screen with three other journeys to Castle Quay');
  s.addNotes('The two screens are from the iPhone version of the prototype. NextLine is an invented name for the app and the project (decision 52). All stations, lines and times are invented too.\n\nSource: README.md, workflow/flows.md (flow 1).');
}

// 2
{
  const s = content('Context', 'Most riders we asked did not know what to do',
    'Survey: 44 answers, 42 usable after two duplicates were removed. 26 of 42 did not know what to do instead. 18 of 42 did not find out in time. 33 of 42 rated ticket validity 4 or 5 on a scale of 5.\n\nIt is a small sample, and riders chose to take part. It shows a direction, not proof. 18 of 42 is less than half, so this is not most riders.\n\nSource: workflow/research-summary.md, insights 1 and 2.');
  const w = 3.84;
  [['26', 'did not know what to do instead', ACTION], ['18', 'did not find out in time to change plans', ACTION], ['33', 'say it matters if their ticket is valid on the other journey', ACTION]].forEach(([n, t, color], i) => {
    const x = M + i * (w + 0.3);
    card(s, x, 1.85, w, 4.1);
    text(s, [{ text: n, options: { fontSize: 88, bold: true, color } }, { text: '  of 42', options: { fontSize: 24, color: GREY } }], x + 0.35, 2.1, w - 0.6, 1.6, { valign: 'middle' });
    text(s, t, x + 0.35, 3.95, w - 0.7, 1.7, { fontSize: 24 });
  });
  text(s, '42 usable answers from a rider survey. A small sample: it shows a direction, not proof.', M, 6.4, 12, 0.4, { fontSize: 16, color: GREY });
}

// 3
{
  const s = content('Context', 'The task: tell riders, show other ways, let them switch',
    'The brief in our own words. The limits come from the brief too.\n\nSource: workflow/state-matrix.md, requirements B1 to B10.');
  [['Tell', 'the rider when their own trip is affected, and why'], ['Show', 'up to three other journeys, with time and ticket'], ['Switch', 'to one of them, and keep the way back'], ['Be clear', 'when there is no other journey yet, and when it is over']].forEach(([a, b], i) => {
    const x = M + i * 3.08, w = 2.88;
    card(s, x, 1.85, w, 2.75, BLUE);
    text(s, a, x + 0.28, 2.1, w - 0.5, 0.55, { fontSize: 28, bold: true, color: WHITE });
    text(s, b, x + 0.28, 2.8, w - 0.5, 1.6, { fontSize: 20, color: WHITE });
  });
  text(s, 'Limits', M, 5.0, 4, 0.4, { fontSize: 20, bold: true });
  [['Accessible', 'WCAG 2.2 AA, and it fits the four tabs the app has'], ['Quiet if asked', 'Alerts follow the setting: push, only in the app, or off'], ['Honest', 'The ticketing system says if a ticket is valid, not the app']].forEach(([a, b], i) => {
    text(s, [{ text: a, options: { bold: true, fontSize: 20, color: ACTION, breakLine: true } }, { text: b, options: { fontSize: 18 } }], M + i * 4.146, 5.5, 3.84, 1.3);
  });
}

// 4
{
  const s = content('Process', 'Six decision points, and the designer decides',
    'Every agent stops at its decision point. The options are saved before each choice, so the designer can go back. Decisions 1 to 4 are made: direction on December 26, states and wording on December 25, look on December 26, first build on December 29. Decision 5 (which problems to fix) and decision 6 (what is handed in) come at the end.\n\nThe decision log has more than 50 entries. Some small ones were made by the Coordinator, and the designer can reverse them.\n\nSource: workflow/project-log.md (Decision points, and Dec 29, 22:16 for the moodboard), workflow/decision-log.md.');
  s.addShape(pres.ShapeType.line, { x: M + 0.95, y: 2.5, w: 10.1, h: 0, line: { color: LIGHT, width: 4 } });
  [['Direction', 'How the rider gets from the alert to a new trip'], ['States and words', '24 states and the text for each one'], ['Look', 'Colors, type and layout. Moodboard: 18 screens from 14 apps'], ['First build', 'What to keep, change or cut'], ['Audit', 'Which problems to fix'], ['Hand-in', 'What the reviewer gets']].forEach(([a, b], i) => {
    const w = 1.9, x = M + i * 2.046;
    s.addText(String(i + 1), { shape: pres.ShapeType.ellipse, x: x + w / 2 - 0.4, y: 2.1, w: 0.8, h: 0.8, fontSize: 24, bold: true, color: WHITE, align: 'center', valign: 'middle', margin: 0, fill: { color: BLUE }, line: { color: BLUE } });
    text(s, a, x, 3.1, w, 0.7, { fontSize: 18, bold: true, align: 'center', valign: 'middle' });
    text(s, b, x, 3.85, w, 1.35, { fontSize: 16, color: GREY, align: 'center' });
  });
  card(s, M, 5.35, W - 2 * M, 1.4);
  text(s, [{ text: '50+', options: { fontSize: 48, bold: true, color: ACTION } }], M + 0.35, 5.5, 1.5, 1.1, { valign: 'middle' });
  text(s, 'decisions are in the log, each with who made it. The options before each choice are saved, so there is a way back.', M + 1.95, 5.5, 9.9, 1.1, { fontSize: 20, valign: 'middle' });
}

// 5
{
  const s = content('Process', 'Three directions, and “You choose” hides nothing',
    'The designer chose A on December 26. The research recommended it: A hides nothing, works in every approved state and needs no new ones.\n\nFirst choice of 42 riders: later departure 14, other line 12, bus 10, voucher 6. 27 of 41 riders trust the app to suggest a journey, but only 8 of 18 daily commuters do.\n\nThe three pictures are early sketches from before the final look. They use old names: Blue line is now L1, Green line is now L4.\n\nSource: workflow/directions.md, workflow/research-summary.md (insights 3 and 4), decision 23.');
  [['a2-compare', 'A. You choose', 'Up to three equal journeys', true], ['b2-suggestion', 'B. We suggest', 'One journey first, others behind it'], ['c2-wait-or-go', 'C. Wait or go', 'One question first']].forEach(([f, a, b, chosen], i) => {
    const w = 2.35, x = M + i * 2.75, h = (w * 1328) / 780;
    s.addShape(pres.ShapeType.rect, { x: x - 0.05, y: 2.75, w: w + 0.1, h: h + 0.1, fill: { color: WHITE }, line: { color: chosen ? ACTION : 'C5CAD3', width: chosen ? 4 : 1 } });
    s.addImage({ path: img(f), x, y: 2.8, w, h, altText: `Sketch of direction ${a}: ${b}` });
    text(s, a + (chosen ? '  ✓' : ''), x, 1.65, w + 0.3, 0.4, { fontSize: 20, bold: true, color: chosen ? ACTION : INK });
    text(s, b, x, 2.05, w + 0.2, 0.62, { fontSize: 16, color: GREY });
  });
  text(s, 'No first choice wins', 8.95, 1.65, 3.8, 0.4, { fontSize: 20, bold: true });
  text(s, 'What 42 riders want first', 8.95, 2.05, 3.8, 0.35, { fontSize: 16, color: GREY });
  // The bars are shapes, because Google Slides can turn a chart into a picture.
  [['Later departure', 14], ['Other line', 12], ['Bus', 10], ['Voucher', 6]].forEach(([a, v], i) => {
    const y = 2.6 + i * 0.6;
    text(s, a, 8.95, y, 1.65, 0.42, { fontSize: 16, valign: 'middle' });
    s.addShape(pres.ShapeType.rect, { x: 10.65, y, w: v * 0.115, h: 0.42, fill: { color: ACTION }, line: { color: ACTION } });
    text(s, String(v), 10.65 + v * 0.115 + 0.1, y, 0.4, 0.42, { fontSize: 16, bold: true, valign: 'middle' });
  });
  text(s, 'Only 8 of 18 daily commuters trust the app to suggest a journey', 8.95, 5.3, 3.8, 1.3, { fontSize: 20 });
}

// 6
{
  const s = content('Process', 'Seven agents with one job each, led by a designer',
    'All seven agents run in Claude Code. No more than two work at once besides the Coordinator, so the designer can review every result. Quality check did not take part in the build. It tests the running app.\n\nFigma Make: a prompt for visual concepts was written on December 26. The concepts were dropped the same day (decisions 20 and 22). ChatGPT: a prompt for three looks of direction A was written on December 26, at the designer’s request.\n\nSource: workflow/agents/README.md, workflow/project-log.md (Working rules), workflow/decision-log.md.');
  s.addText([{ text: 'Designer', options: { bold: true, fontSize: 22, breakLine: true } }, { text: 'Decides', options: { fontSize: 16 } }], { shape: pres.ShapeType.roundRect, rectRadius: 0.16, x: M, y: 1.75, w: 2.6, h: 1.05, fill: { color: BLUE }, line: { color: BLUE }, color: WHITE, align: 'center', valign: 'middle', margin: 0 });
  s.addShape(pres.ShapeType.line, { x: M + 2.68, y: 2.275, w: 0.59, h: 0, line: { color: ACTION, width: 2.5, endArrowType: 'triangle' } });
  s.addText([{ text: 'Coordinator', options: { bold: true, fontSize: 22, breakLine: true } }, { text: 'Briefs the agents, checks their work, keeps the logs', options: { fontSize: 16 } }], { shape: pres.ShapeType.roundRect, rectRadius: 0.16, x: M + 3.35, y: 1.75, w: W - 2 * M - 3.35, h: 1.05, fill: { color: LIGHT }, line: { color: LIGHT }, color: DARK, align: 'center', valign: 'middle', margin: 0 });
  [['User research', 'Checks the survey again'], ['States + copy', 'States and wording'], ['Visual direction', 'Directions and look'], ['Prototype build', 'App and tests'], ['Quality check', 'Tests against the brief'], ['Handoff + slides', 'Notes, slides, script']].forEach(([a, b], i) => {
    const w = 3.84, x = M + (i % 3) * (w + 0.306), y = 3.05 + Math.floor(i / 3) * 1.2;
    card(s, x, y, w, 1.0);
    text(s, [{ text: a, options: { bold: true, fontSize: 18, breakLine: true } }, { text: b, options: { fontSize: 16, color: GREY } }], x + 0.25, y, w - 0.4, 1.0, { valign: 'middle' });
  });
  [['Claude Code', 'All seven agents, from research to tests'], ['ChatGPT', 'Prompt for three looks of direction A'], ['Figma Make', 'Prompt for first concepts, later dropped']].forEach(([a, b], i) => {
    text(s, [{ text: a, options: { bold: true, fontSize: 18, color: ACTION, breakLine: true } }, { text: b, options: { fontSize: 16 } }], M + i * 4.146, 5.75, 3.84, 1.1);
  });
}

// 7
{
  const s = content('Concept', 'Compare, check, switch, and always a way back',
    'The idea in one sentence: the app shows other ways, and the rider decides. This is flow 1 on iPhone. The app never switches a trip by itself, and it keeps the original trip.\n\nSource: workflow/flows.md (flow 1), workflow/state-matrix.md (rule 3).');
  [['iphone-alert', 'Alert', 'Lock screen alert that says which train to take'], ['iphone-journeys', 'Compare', 'Three journeys with times, ticket and step-free status'], ['iphone-check', 'Check', 'Sheet that asks: Switch to L4?'], ['iphone-new-trip', 'New trip', 'Home with the new trip and the button Switch back']].forEach(([f, a, alt], i) => {
    const w = 2.75, x = M + i * 3.127;
    text(s, `${i + 1}. ${a}`, x, 1.5, w, 0.4, { fontSize: 20, bold: true, color: ACTION, align: 'center' });
    phone(s, f, x, 1.98, w, alt);
  });
}

// 8
{
  const s = content('Concept', 'Every journey says if the pass is valid',
    '33 of 42 riders rated ticket validity 4 or 5, and none rated it 1 or 2. The answer comes from the ticketing system. The app never guesses. If the pass is not valid, the rider gets a warning and may still switch.\n\n“Pass not checked” is a state for engineers. The prototype does not show it.\n\nIn the train and transit result lists that we looked at, none showed if a ticket the rider already holds is valid. It was a small sample, so it does not prove that no app does this.\n\nSource: workflow/research-summary.md (insight 2), workflow/state-matrix.md (S10, S11), workflow/copy.md (section 4), workflow/references.md.');
  phone(s, 'iphone-journeys', M, 1.65, 2.9, 'Three journeys. The pass is valid on two of them and not valid on the bus');
  phone(s, 'iphone-pass-not-valid', M + 3.2, 1.65, 2.9, 'Sheet that says: Your pass is not valid on this journey');
  const x = 7.35;
  [['Pass valid', GREEN, 'Nothing more to do'], ['Pass not valid', RED, 'A warning first. The rider can still switch'], ['Pass not checked', GREY, 'Never shown as valid. Only in the notes for engineers']].forEach(([a, color, b], i) => {
    card(s, x, 1.75 + i * 1.32, W - M - x, 1.12);
    text(s, [{ text: a, options: { bold: true, fontSize: 22, color, breakLine: true } }, { text: b, options: { fontSize: 16 } }], x + 0.3, 1.87 + i * 1.32, W - M - x - 0.5, 0.95);
  });
  text(s, 'The ticketing system gives the answer. The app never guesses.', x, 5.95, W - M - x, 0.9, { fontSize: 20, bold: true });
}

// 9
{
  const s = content('Concept', 'Also clear when nothing is found, and when it is over',
    'Flow 2: no other journeys yet. The rider can check again or plan a different trip. Flow 3: the disruption ends. After a switch, the rider sees both trips and chooses. Without a switch, the trip is no longer affected. Only a confirmed update ends a disruption, never the clock.\n\n24 states are designed. The prototype shows 8 of them in three flows. The other 16 are instructions for engineers.\n\nSource: workflow/flows.md (flows 2 and 3), workflow/state-matrix.md (S6, S19, S20).');
  [['iphone-no-journeys', 'No journeys yet', 'No other journeys to Castle Quay yet, with the button Check again'], ['iphone-ended', 'Over, after a switch', 'The disruption has ended: both trips, with Keep my new trip and Switch back'], ['iphone-ended-not-switched', 'Over, no switch', 'The disruption has ended: the trip is no longer affected']].forEach(([f, a, alt], i) => {
    const w = 2.75, x = M + i * 2.98;
    text(s, a, x, 1.5, w, 0.4, { fontSize: 18, bold: true, color: ACTION, align: 'center' });
    phone(s, f, x, 1.98, w, alt);
  });
  const x = 9.75, w = W - M - x;
  [['24', 'states designed'], ['8', 'in the prototype, in three flows'], ['16', 'described for engineers']].forEach(([n, t], i) => {
    text(s, n, x, 1.95 + i * 1.7, w, 0.85, { fontSize: 54, bold: true, color: ACTION, valign: 'middle' });
    text(s, t, x, 2.82 + i * 1.7, w, 0.65, { fontSize: 18 });
  });
}

// 10
{
  const s = content('Proof', 'The brief is covered, on iPhone and on Android',
    'All 18 requirement checks passed on the iPhone version: 10 from the brief and 8 from rider needs. Three of them were checked in the notes for engineers only. The alert setting is in the notes for engineers and not in the prototype. Android has 25 checks of its own: 21 passed, none failed, 4 need a person with an Android phone.\n\n19 rider needs: 16 covered, 3 left out on purpose. The 16 are covered in the documents. Riders have not tested them.\n\nAndroid has the same flows, words and colors. It follows Google’s guidelines: Roboto, touch targets of 48 × 48, its own back button, tabs and buttons.\n\nSource: workflow/quality-report.md (Results by group), workflow/research-summary.md (Every need), decision 27, workflow/visual-direction.md.');
  [['18 of 18', 'requirement checks passed on iPhone: 10 from the brief, 8 from rider needs'], ['16 of 19', 'rider needs are covered in the design'], ['3', 'left out on purpose: email and SMS alerts, vouchers, refunds']].forEach(([n, t], i) => {
    text(s, n, M, 1.75 + i * 1.65, 5.6, 0.8, { fontSize: 48, bold: true, color: ACTION, valign: 'middle' });
    text(s, t, M, 2.57 + i * 1.65, 5.4, 0.7, { fontSize: 20 });
  });
  text(s, 'iPhone', 6.75, 1.5, 2.8, 0.4, { fontSize: 20, bold: true, align: 'center' });
  text(s, 'Android', 9.93, 1.5, 2.8, 0.4, { fontSize: 20, bold: true, align: 'center' });
  phone(s, 'iphone-journeys', 6.75, 1.98, 2.75, 'Three journeys on iPhone');
  phone(s, 'android-journeys', 9.93, 1.98, 2.8, 'The same three journeys on Android', ANDROID);
}

// 11
{
  const s = content('Proof', 'Seven checks, and one bug only the designer saw',
    'Failed checks in the seven runs of the quality check: 6, 4, 2, 2, 0, 0, 0. Runs one to five checked the iPhone version. The list changed with the scope: 126 checks in the first run, 129 in runs two to four, 122 in the fifth. Run six added 25 checks for Android: 21 passed, none failed, 4 need a person with an Android phone. Run seven was a short run on commit 52e35fd: the new name, the text sizes and the space on Android, and that the iPhone screens did not change. All of it passed. Both phones together: 147 checks, 132 passed, 2 were accepted by the designer, 3 do not apply and 10 need a person with a phone.\n\nThe mistake is number 18 in the AI error log. More than 160 browser tests and four quality checks had missed it. On a computer, all of them used the full height of the phone. Two runs of the quality check had also used short phones.\n\nTests now: 148 unit tests and 311 browser tests, for both phones, on commit 52e35fd.\n\nSource: workflow/quality-report.md, workflow/ai-error-log.md (18), decision 41.');
  text(s, 'Failed checks in each run', M, 1.65, 6, 0.4, { fontSize: 20, bold: true });
  [6, 4, 2, 2, 0, 0, 0].forEach((v, i) => {
    const x = M + i * 0.84, h = v * 0.38, base = 4.95;
    if (v) s.addShape(pres.ShapeType.rect, { x: x + 0.07, y: base - h, w: 0.66, h, fill: { color: ACTION }, line: { color: ACTION } });
    text(s, String(v), x, base - h - 0.45, 0.8, 0.4, { fontSize: 22, bold: true, align: 'center', color: v ? INK : GREEN });
    text(s, `Run ${i + 1}`, x, base + 0.1, 0.8, 0.35, { fontSize: 16, color: GREY, align: 'center' });
  });
  s.addShape(pres.ShapeType.line, { x: M, y: 4.95, w: 5.84, h: 0, line: { color: 'C5CAD3', width: 1 } });
  text(s, 'iPhone and Android together: 132 of 147 passed, none failed. 10 need a person with a real phone.', M, 5.75, 5.9, 0.9, { fontSize: 18, color: GREY });
  const x = 7.0, w = W - M - x;
  card(s, x, 1.65, w, 5.1);
  text(s, 'One real AI mistake', x + 0.35, 1.9, w - 0.7, 0.4, { fontSize: 20, bold: true, color: RED });
  text(s, [['What was wrong', 'The tab bar cut off a button in the designer’s own window'], ['Why nobody saw it', 'More than 160 browser tests and four checks missed it. On a computer, all of them used the full height of the phone'], ['How it was fixed', 'Less space on every screen, and a test for eight window and phone sizes']].flatMap(([a, b], i) => [
    { text: a, options: { bold: true, fontSize: 16, color: GREY, breakLine: true, paraSpaceBefore: i ? 18 : 0 } },
    { text: b, options: { fontSize: 20, breakLine: i < 2, paraSpaceBefore: 0 } },
  ]), x + 0.35, 2.5, w - 0.7, 4.05);
}

// 12
{
  const s = pres.addSlide({ masterName: 'Closing', sectionTitle: 'Outcome' });
  s.addText('Next: real phones, real riders, real data', { placeholder: 'title' });
  [['Real phones', 'Try both versions on a phone, with VoiceOver and TalkBack. Nobody has done this yet'], ['Real riders', 'Test the step-free switch first. Its two icons have no visible words'], ['Real data', 'Ask engineering: does the data name the trains, and confirm the end?'], ['After launch', 'Count who opens the other journeys, who switches, and who still asks support']].forEach(([a, b], i) => {
    const w = 5.92, x = M + (i % 2) * (w + 0.293), y = 1.85 + Math.floor(i / 2) * 2.4;
    card(s, x, y, w, 2.1, WHITE);
    text(s, [{ text: a, options: { bold: true, fontSize: 24, color: BLUE, breakLine: true } }, { text: b, options: { fontSize: 20 } }], x + 0.35, y + 0.3, w - 0.7, 1.6, { paraSpaceAfter: 5 });
  });
  text(s, 'The engineering notes link to the video, the prototype, all screens, the moodboard and the repository.', M, 6.7, 12, 0.4, { fontSize: 16, color: WHITE });
  s.addNotes('Not checked by anyone yet: a real phone, VoiceOver, TalkBack, and riders. The step-free switch is the first thing to test, because two reviews by AI agents found its icons hard to understand (decision 37).\n\nSource: workflow/quality-report.md (Not checked), workflow/visual-direction.md (What is weak), workflow/state-matrix.md (Questions for engineering 1, 2 and 9), workflow/directions.md (The business).');
}

pres.writeFile({ fileName: path.join(__dirname, 'slides.pptx') }).then(console.log);
