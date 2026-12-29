# Prototype build

- **Job:** build the working prototype (phase 3).
- **May edit:** `src/`, `tests/`, `public/`, the project setup files and a "Run it" section in the root `README.md`. In the shared logs (decisions, AI errors, timings), only add rows.
- **Stops:** at decision 4. Parts 1 to 3 are done. Parts 1 and 2 describe the version with all 24 states, which is saved as `all-states`. **Part 3 is what the prototype shows today.**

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

**Done on December 27.** The flow and all 24 states were first built with a basic UI. Then the designer's [final look](../visual-direction.md) replaced it (decisions 28 and 29). What this part says about the look is history: the page on the final look counts.

**Goal:** the designer can use the whole flow in a browser, from the alert to the new trip and back. The UI is basic on purpose. The final look comes later. So get the flow, the states and the accessibility right, do not polish the look, and make it easy to replace.

### Sources

- **Flow:** direction A in [directions](../directions.md). **What each state shows:** [state matrix](../state-matrix.md). **Words:** [copy](../copy.md).
- **Layout:** the designer's basic UI below, for "Compare" and "Check". Give the other screens the same parts and spacing. Their content and order are in [our sketches](../sketches/).
- **Colors, type sizes and accessibility rules:** [visual direction](../visual-direction.md). The colors in the picture are almost the same as ours, so use ours. They passed the contrast check.

<img src="../sketches/basic-ui.png" width="480" alt="The designer's basic UI. Left: the disruption screen with three journeys. Right: the check sheet over it">

Where the picture differs from our sketches, the picture wins:

1. The list heading is 24 bold, and the times in a row are 22 bold.
2. There is a thin line above the first journey. All lines stop at the margins.
3. Ticket status is semibold, with a check mark or a cross. Step-free status is grey and stands in a second column, so both columns line up in all rows.
4. Each row is about 126 px high, with the chevron next to the line name.
5. "Plan a different trip" comes first. The source of the times is centered below it.
6. Main and second button are both 50 px high. The sheet has corners of about 20.

One thing to improve: the text in the notice is only about 5 px from its edge. Give it 12.

### iPhone first, Android later

The designer decided on December 26 that the prototype covers both phones, and that the iPhone version is finished first. Part 2 is iPhone only. Android becomes part 4, with its own brief, when the iPhone version and its final look are done: the same app, following Google's interface guidelines.

One rule already counts now: whatever would differ between the phones is a value in the theme file. No part or screen has iPhone sizes or `.ios` selectors.

### Keep the look easy to replace

1. Every color, size, space, corner and shadow is a value in one theme file. No screen contains a raw color or size.
2. Parts such as the notice, journey row, ticket status, trip card and sheet live in one folder. They get data and report what the rider does. They contain no rules.
3. Screens only put parts in order and connect them to `trip.ts`.
4. Tests find things by role, name and text, not by class or position. A new look must not break them.

### Order

Commit after each step that passes its checks.

1. **Words.** States + copy has moved the approved additions into `copy.md`. Update `src/copy.ts` and the trip rules first, including the seven new answers under "Decide first".
2. **Main flow.** Lock screen with the alert, Home, disruption screen, check sheet, ticket sheet, new trip, switch back. Also the step-free switch, and "Plan a different trip", which opens the Plan tab with the start and destination filled in. **Report after this step, so the designer can try it. Then go on without waiting.**
3. **All 24 states**, P0 first. A panel outside the phone frame opens any of them, and each one has its own address, such as `?state=S8`. On a real phone, the app fills the screen and the panel sits behind a small button.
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
- An automated accessibility check on all 24 states, also at 320 px width and at 200% text.
- Status changes are announced without moving the focus. Reduced motion is respected.
- Nothing on the screen that is not in `copy.md` or in the example data. The lock screen and the panel are not part of the app.
- Do not open `quality-checklist.md`. Quality check tests your work with it, and that only helps if you did not build towards it.

**Stop at decision 4.** Report what works, what does not, what you did not check, and how to open the prototype on this Mac.

## Part 3: main flows only

**Done on December 27** in commit `a5dc667`.

**Changed later:** the look and the list of flows, in decisions 36 to 46. Flow 4 and its rules below are gone.

**Goal:** a person who opens the prototype for the first time sees four flows and can follow them without help. The designer cut the scope on December 27 (decision 34). The list is in [main flows](../flows.md).

1. **First commit the changes of decisions 30 to 33.** The Coordinator saves that version as `all-states`, so nothing is lost. Then cut in a second commit.
2. **Panel:** four links instead of the list of states, with the names and the order of the list and one short sentence each on what to try. No state numbers. "Start again" restarts the open flow. On a phone, the button says "Flows". Each flow has its own address: `?flow=switch`, `?flow=none`, `?flow=ended` and `?flow=alerts`. `/` starts flow 1.
3. **Start of a flow:** flows 1 to 3 start with the alert on the lock screen, and flow 4 on the Account tab.
4. **The alert choice of flow 4 counts** when another flow starts again. In-app only: it starts on Home with the message, nothing on the lock screen. Off: it starts on Home without a message, and the trip is marked as disrupted. Then one line in the panel says why there is no alert, with a link back to push. Without it, a reviewer could think that the flow is broken.
5. **No dead ends:** in flow 2, "Check again" finds journeys and opens the normal list. Every flow ends on Home or in the list.
6. **Cut what nobody can reach any more:** example data, texts in `src/copy.ts`, parts, rules in `trip.ts`, and their tests. `copy.md` keeps all texts, because the engineering notes need them. So the test has to check that every text in the app is in `copy.md`, and no longer the other way round. If a rule is hard to remove safely, leave it whole and tell the Coordinator.
7. **Keep** hotspots, focus, spoken text and announcements as they are.

**Checks:** every screen of the four flows at 390 px, 320 px, and 320 px with 200% text, with the automated accessibility check. Each flow by click and by keyboard only. Then go through all four like someone who has never seen them, and fix what is unclear.

**Report:** the commit, what you cut, what is left in the code without a use, and what you did not check. Then stop.

## Part 4: Android

**Started on December 29**, after the designer had finished the review of the iPhone version ([decision 48](../decision-log.md)). The designer decided on December 26 that the prototype covers both phones (decision 27).

**Goal:** the same three flows on an Android phone. A reviewer changes between iPhone and Android with one small control in the panel, and nothing else gets more complicated.

**Stays the same:** flows, words, rules, order on the screen, colors, and our own parts (journey card, line badge, step-free switch).

**Follows Google's guidelines**

1. **Values:** look up the top bar, navigation bar, bottom sheet, buttons and switches on [m3.material.io](https://m3.material.io/) before you use them. Do not take a number from memory. Note the page and the date for each one.
2. **Ionic parts** in their Android style (`mode: 'md'`): back button, tab bar, sheet, switches and choices.
3. **Font:** Roboto, stored in the project. The app loads nothing from other servers.
4. **Touch size:** at least 48 × 48 ([Android accessibility guide](https://developer.android.com/guide/topics/ui/accessibility/apps)).
5. **Back:** the back gesture or button of the phone closes an open sheet first. Then it goes back one screen.
6. **Alert on the lock screen:** app icon, app name, time, title and text, as in the [Android notification guide](https://developer.android.com/design/ui/mobile/guides/home-screen/notifications).
7. **Frame:** status bar and gesture line of an Android phone.

**How to change the phone:** one control with two choices in the panel, and `&phone=android` in the address. The choice stays while the browser tab is open. On a real Android phone, the app starts in the Android style.

**How to build it:** differences are values in `src/theme.css` and Ionic's mode. There is no second copy of a screen, a text or a rule.

**Checks:** all browser tests run for both phones, also at 320 px and with 200% text. Compare every screen side by side with the iPhone. The iPhone version must not change at all.

**Learned from the iPhone version**

- Buttons need 4.5:1 at rest, under the mouse and while pressed. Ionic's Android style has its own pressed effect, so `contrast.spec.ts` runs for both phones.
- The visible area in the browser is smaller than the screen of the phone. Look up the size for a common Android phone with the address bar shown, and check there that three journeys and "Plan a different trip" fit (decision 41). At 360 × 640, the iPhone version cuts off that button.
- Check that the text is not larger than planned, and that it follows the text size that the rider sets.
- With a sheet open, only the sheet can be reached. A click right after new content must work, and the focus never gets lost.
- There is no Android emulator on this Mac. A real phone and TalkBack stay "not checked", and the report says so.

**If time gets short:** points 1 to 4 are enough for a first version. Do them first, commit, and then go on with 5 to 7. If points 1 to 4 are not done after one hour, stop and report.

**Stop** after the report. Quality check then checks Android with its own list.

## Rules

- The app and the project are called NextLine (decision 52), also in the page title and the package name. The name stands in `src/appName.ts`. The client's name appears nowhere.
- Use invented stations, times and people only.
- Do not publish or deploy. The designer approves that at decision 6.
- Commit after each step that passes its checks, naming your own files. Then push the current branch.
- Log a real AI mistake when it happens. Never invent one.
- Log the start and end time of each part.
