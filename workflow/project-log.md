# Project log

Where the project stands, who does what, and how to return to an earlier decision. The Coordinator updates this file at every decision point. Reasons and rejected options are in the [decision log](decision-log.md).

## Vision

Riders learn early that their own trip is disrupted, and can switch to another journey and back. The main screen must answer three questions: **Can I still make it? What do I do? Is my ticket valid?**

Already settled:

- The app never switches a trip by itself, and always keeps the original trip.
- Ticket and step-free status come from other systems. The app never guesses them.
- The design system is Ionic in iOS mode, used on every screen.
- Every screen meets WCAG 2.2 AA.
- Raw research, quotes and the client's name stay out of this repository, the slides and the public site.

## Decision points

Each tag saves the options as they were **before** the choice. The choice and its reason go in the decision log.

| # | Decision | Tag | Needed before | Suggested date | Status |
|---|---|---|---|---|---|
| 1 | Direction: how the rider gets from an alert to a new trip | `directions` (first set), `directions-2` | Build | Dec 26 | **Open.** New set comes after the transit and business research |
| 2 | Scope and wording: states, edge cases, copy | `states-draft` | Build | Dec 26 | States approved, no edits. **Copy still open** |
| 3 | Look: color, type, spacing, layout | `look-options` | Build | Dec 26 | Moodboard being finished |
| 4 | First build: what to keep, change or cut | `first-build` | Audit | Dec 27 | Not started |
| 5 | Audit: which problems to fix | `audit-findings` | Notes, slides, video | Dec 28 | Not started |
| 6 | Release: publish and submit | `release-candidate` | Submission | Dec 30 | Not started. Deadline: Jan 1, 17:02 CET |

### Return to a decision point

**Files.** This opens the saved version in a separate folder. Current work is not touched.

```bash
git worktree add -b retry-directions ../retry-directions directions
```

**Chat.** This opens a copy of an agent's chat and leaves the original as it is. Then type `/rewind` to choose the message to continue from.

```bash
claude --resume <chat ID> --fork-session
```

**Slides.** They are not in git. At decision point 3, name the version in Google Slides: File > Version history > Name current version.

## Agents

Approved by the designer on December 25, with one change: update the directions first.

| Agent | Job | Edits | Status | Chat ID |
|---|---|---|---|---|
| Coordinator | Tracks the others, sets tags, briefs each agent | This file | Running | `13f7b8e7-9ecc-4247-8b46-6659c142b23f` |
| States + copy | Phase 2: states, edge cases, wording | `state-matrix.md`, `copy.md`, prompts 03 and 04, check script | Waiting for the copy review and decision 1 | `79dfa1c8-a448-431e-b6b5-95e5e9df2cc5` |
| Visual direction | The look and UI, then research into transit apps and the business, then new UX directions | Slides, `visual-direction.md`, `directions.md` | Running | `7c406e9a-d213-450e-8f68-9a7dda730fa1` |
| Builder | Phase 3: working prototype and tests | `src/` | Starts after decisions 1, 2 and 3 | |
| Auditor | Phase 4: checks the build against the brief and WCAG. A new agent that has not seen the build work | Its report only | Starts after decision 4 | |
| Notes + slides | Phase 5: engineering notes, slides, video outline | Notes, slides | Starts after decision 5 | |

The phase 1 chat is `c66d0931-435b-4d5a-9fb4-1bd246513568`. Resume it from the old project folder.

### Working rules

1. No more than two agents work at once, besides the Coordinator, so the designer can review every result.
2. Each file has one owner. In the shared logs (decisions, AI errors, timings), agents only add rows.
3. Commit files by name, never with `git add -A`. The agents share one folder, so it would also pick up someone else's unfinished work.
4. Only the agent that owns the current phase switches branches.
5. Airbnb, Uber and Bolt guide color, type, spacing and layout. The components stay Ionic.
6. Before the Coordinator opens or briefs an agent, it reads the latest messages in every open chat.
7. Every agent stops at its decision point. The designer decides, then the Coordinator briefs the next agent.

## Core changes

| When (CET) | Change | Why | Effect |
|---|---|---|---|
| Dec 25, 19:42 | Phase 1 finished: research summary, 16 reference screens, three directions | Plan | Decision 1 opened. Saved in commit `1005858` |
| Dec 25, 19:49 | `workflow/` goes to GitHub. The plan had kept it local | Designer's choice | The process has a history. Raw inputs and quotes stay out |
| Dec 25, 19:57 | Added a visual direction based on Airbnb, Uber and Bolt, with a moodboard in slides | Designer's request | Decision 3 added. The plan had assumed standard iOS styling |
| Dec 25, 20:00 | Draft wording says "disrupted", not "cancelled" | The disruption record cannot tell us a train is cancelled | The sketches under `directions` still say "cancelled". Confirmed with the state matrix |
| Dec 25, 20:03 | Coordinator added, agents renamed, this log started | Designer's request | One place to see status and return to a decision |
| Dec 25, 20:07 | Phase 2 draft finished: 24 states, 124 pieces of copy | Plan | Decision 2 opened. Saved in commit `ff4a0d9`. A second agent working blind found gaps, now filled |
| Dec 25, 20:12 | New UX directions will be based on research into transit apps and the business. Airbnb, Uber and Bolt guide the look only | The designer found the first set too vague | Visual direction does the research, then replaces `directions.md`. Decision 1 waits for it |
| Dec 25, 20:17 | State matrix approved: 24 states and the six starting answers | Designer's review | Scope is set. The copy still needs a review |

## Open issues

| Issue | Next step |
|---|---|
| Direction is not chosen. It holds up the build and the last section of the copy | Visual direction proposes a new set after its research. Then the designer chooses one and gives the reason |
| Mobbin's terms allow images elsewhere only "in limited extent" and with credit. They do not mention sharing slides by public link | Keep the slides private for now. Credit and link every screen. Designer decides before sharing |
| The full plan is only on the designer's Mac, because it names the client | Agents read it there. The parts everyone needs are in this file |
