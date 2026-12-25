# Prototype build

- **Job:** build the working prototype (phase 3).
- **May edit:** `src/`, `tests/`, `public/`, the project setup files and a "Run it" section in the root `README.md`. In the shared logs (decisions, AI errors, timings), only add rows.
- **Stops:** after part 1, then at decision 4.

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

## Part 2: screens, after decisions 1 and 3

The Coordinator sends the chosen direction and look. This part covers the screens, a panel outside the phone frame that opens any state, tests of the main flow, and automated accessibility checks. The Coordinator adds the details here first.

## Rules

- Use the neutral name `transit-disruption-prototype` everywhere, including the page title and package name.
- Use invented stations, times and people only.
- Do not publish or deploy. The designer approves that at decision 6.
- Commit after each step that passes its checks, naming your own files. Then push the current branch.
- Log a real AI mistake when it happens. Never invent one.
- Log the start and end time of each part.
