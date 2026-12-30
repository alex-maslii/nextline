# NextLine, a transit disruption prototype

An app feature that tells riders when their own trip is disrupted and helps them switch to another journey, and back. A designer makes it together with AI agents. Work in progress.

**Try it:** https://nextline-prototype.vercel.app

## Where to look

| Page | What you find there |
|---|---|
| [Project log](workflow/project-log.md) | Vision, decision points, main changes, and how to return to an earlier decision |
| [Agents](workflow/agents/README.md) | Who does what, and what is happening now |
| [Conversations](https://github.com/alex-maslii/nextline/tree/conversations) | The designer's chats with the agents, without private details. Updated every hour |
| [Decision log](workflow/decision-log.md) | Every decision, who made it and why |
| [AI error log](workflow/ai-error-log.md) | Real AI mistakes, how they were found and fixed |
| [Research summary](workflow/research-summary.md) | What riders need, and where the product covers it |
| [Main flows](workflow/flows.md) | What the prototype shows, and what it leaves to the engineering notes |
| [State matrix](workflow/state-matrix.md) and [interface copy](workflow/copy.md) | Approved scope and wording |
| [Directions](workflow/directions.md) and [look](workflow/visual-direction.md) | Three directions, why A is chosen, and the rules behind the final look |

`main` holds finished and checked work. Proposals that wait for the designer say so at the top. Work in progress is on `phase-3-build`.

## Run it

Needs Node 24.15 or later.

```bash
npm install
npm run dev
```

`npm test` runs all tests. `npm run build` checks the types and builds to `dist/`.

Open the address that `npm run dev` prints. It starts with the alert on the lock screen. The panel beside the phone starts the three [main flows](workflow/flows.md), and each one has its own address: `/?flow=switch`, `/?flow=none` and `/?flow=ended` (or `/?flow=ended-kept`). On a phone, the panel is behind the "Flows" button.

The panel also changes between iPhone and Android. `&phone=android` in the address opens a flow in the Android version, for example `/?flow=none&phone=android`. The choice stays while the browser tab is open. A real Android phone starts with the Android version. The values from Google's guidelines are in one block of `src/theme.css`. Its font, Roboto, comes with the app (`@fontsource-variable/roboto`, SIL Open Font License 1.1).

`npm run test:browser` builds the app and tests it in the Chrome on your computer, for both phones: the three flows by click and by keyboard, and every screen of them at three sizes with an automated accessibility check.

The version with all 24 states has the tag `all-states`.

The wording is in `src/copy.ts`, the rules are in `src/state/trip.ts`, the look is in `src/theme.css` with its colors in `src/palette.css`, and the example data is in `src/data/scenarios.ts`. All stations, times and names are invented.
