# Prototype build

- **Job:** build the working prototype (phase 3).
- **May edit:** `src/`, `tests/`, `public/`, the project setup files and a "Run it" section in the root `README.md`. In the shared logs (decisions, AI errors, timings), only add rows.
- **Stops:** at decision 4. Part 1 is done.

## Read first

1. [Project log](../project-log.md): vision, working rules, open decisions
2. [State matrix](../state-matrix.md): approved scope and the six answers under "Decide first"
3. [Interface copy](../copy.md): approved wording
4. [Decision log](../decision-log.md)

If two sources disagree, the newest entry in the decision log wins. If it does not settle the question, ask the Coordinator. Do not guess.

## Part 1: everything that does not depend on the direction or the look

1. **Setup.** Vite, React, TypeScript and Ionic React, locked to iOS mode. Check Ionic's current documentation for the React and router versions it supports before installing anything.
2. **Wording.** `src/copy.ts` holds every approved string under its key from `copy.md`, except section 12. A test compares the two files, so they cannot drift apart.
3. **Example data.** `src/data/scenarios.ts` holds typed disruption records and journeys for all 24 states, using the example values in `copy.md`. The clock is fixed, so a state looks the same every time it opens.
4. **Trip rules.** `src/state/trip.ts` decides who gets an alert and when, the order of journeys, the step-free filter, ticket status, switching, switching back and the end of a disruption.
5. **Tests.** At least one test for every state and for each of the six "Decide first" answers. Each test name starts with the state ID.
6. **Empty app.** It starts and shows the four tabs with Ionic's standard styling, to prove that the setup works. No designed screens yet.

**Done when**

- type check, tests and production build all pass
- every state ID from the state matrix appears in a test
- a search of the code finds no client name, person's name, quote or survey ID

Then report to the Coordinator and wait.

## Part 2: screens

**Goal:** the designer can use the whole flow in a browser, from the alert to the new trip and back. The UI is basic on purpose. The designer picks the final look later, from three concepts. So get the flow, the states and the accessibility right, do not polish the look, and make it easy to replace.

### Sources

- **Flow:** direction A in [directions](../directions.md). **What each state shows:** [state matrix](../state-matrix.md). **Words:** [copy](../copy.md).
- **Layout:** the designer's basic UI below, for "Compare" and "Check". Give the other screens the same parts and spacing. Their content and order are in [our sketches](../sketches/).
- **Colors, type sizes and accessibility rules:** [visual direction](../visual-direction.md). The near-black button and the plain check mark are approved. The colors in the picture are almost the same as ours, so use ours. They passed the contrast check.

<img src="../sketches/basic-ui.png" width="480" alt="The designer's basic UI. Left: the disruption screen with three journeys. Right: the check sheet over it">

Where the picture differs from our sketches, the picture wins:

1. The list heading is 24 bold, and the times in a row are 22 bold.
2. There is a thin line above the first journey. All lines stop at the margins.
3. Ticket status is semibold, with a check mark or a cross. Step-free status is grey and stands in a second column, so both columns line up in all rows.
4. Each row is about 126 px high, with the chevron next to the line name.
5. "Plan a different trip" comes first. The source of the times is centered below it.
6. Main and second button are both 50 px high. The sheet has corners of about 20.

One thing to improve: the text in the notice is only about 5 px from its edge. Give it 12.

### iPhone and Android

The designer decided on December 26 that the prototype covers both. This replaces "locked to iOS mode" in part 1.

- **The phone decides:** Ionic's Android mode (`md`) on Android phones, iOS mode on iPhones and computers. The panel has a switch for iPhone and Android, and the address has a value for it, such as `?phone=android`. Changing it may reload the page, but keeps the open state.
- **Android has its own controls,** as Ionic brings them: back arrow, tab bar, switch, sheet and feedback on touch. Touch size is 48 × 48. The font is Roboto.
- **The same on both:** flow, words, rules, order on the screen and colors.
- **In the code:** whatever differs is a value in the theme file. No part or screen has iPhone sizes or `.ios` selectors.

### Keep the look easy to replace

1. Every color, size, space, corner and shadow is a value in one theme file. No screen contains a raw color or size.
2. Parts such as the notice, journey row, ticket status, trip card and sheet live in one folder. They get data and report what the rider does. They contain no rules.
3. Screens only put parts in order and connect them to `trip.ts`.
4. Tests find things by role, name and text, not by class or position. A new look must not break them.

### Order

Commit after each step that passes its checks.

1. **Words.** States + copy has moved the approved additions into `copy.md`. Update `src/copy.ts` and the trip rules first, including the seven new answers under "Decide first".
2. **Main flow.** Lock screen with the alert, Home, disruption screen, check sheet, ticket sheet, new trip, switch back. Also the step-free switch, and "Plan a different trip", which opens the Plan tab with the start and destination filled in. **Report after this step, so the designer can try it. Then go on without waiting.** Start on iPhone, then make the same flow work on Android.
3. **All 24 states** on both phones, P0 first. A panel outside the phone frame opens any of them, and each one has its own address, such as `?state=S8`. On a real phone, the app fills the screen and the panel sits behind a small button.
4. **Alert settings** under Account. Plan and Tickets only need a simple page that fits the flow.

### Found by others, so you do not have to

- **Tab bar:** Ionic gives it a fixed height. At 200% text, the badge covers the label or is cut. Set the height in rem.
- **Focus line:** an outline on `ion-item` or `ion-tab-button` is hidden behind the inner part. Put it on `::part(native)`. On the dark lock screen the line is white, because near-black has a contrast of only 2.45:1 there.
- **Sheets:** a sheet that is as high as its content does not scroll at 200% text on a small phone. Limit its height and let the page inside it scroll.
- **Step-free switch:** an iOS switch is 51 × 31, which is below 44 × 44. Make the whole row the switch.
- **Two columns:** ticket and step-free status have to wrap when the text is large or the screen is narrow.
- **Badge and line name:** center them on each other. In our first sketch, the badge sat 2 px too high.

### Checks

- The main flow in a real browser, by touch size and by keyboard only. Use the Chrome that is on this Mac.
- An automated accessibility check on all 24 states and both phones, also at 320 px width and at 200% text.
- Status changes are announced without moving the focus. Reduced motion is respected.
- Nothing on the screen that is not in `copy.md` or in the example data. The lock screen and the panel are not part of the app.
- Do not open `quality-checklist.md`. Quality check tests your work with it, and that only helps if you did not build towards it.

**Stop at decision 4.** Report what works, what does not, what you did not check, and how to open the prototype on this Mac.

## Rules

- Use the neutral name `transit-disruption-prototype` everywhere, including the page title and package name.
- Use invented stations, times and people only.
- Do not publish or deploy. The designer approves that at decision 6.
- Commit after each step that passes its checks, naming your own files. Then push the current branch.
- Log a real AI mistake when it happens. Never invent one.
- Log the start and end time of each part.
