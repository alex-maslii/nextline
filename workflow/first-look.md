# First look at the four flows

On December 27, 2026, an AI agent that had never seen this project tried the four flows, on a computer and at the size of a phone. It got the link, one sentence about what the app does, and the hint that an earlier version had too much on the screen. Tested version: `a5dc667`. This is not a test with riders, and no person has done it yet.

**Result:** it finished all four flows without help. It would still not show the prototype to a client, because of points 1, 2, 9 and 10.

## What it found

The Coordinator repeated the bugs with a script and looked at the other points on the screens.

| # | Found | What happens |
|---|---|---|
| 1 | The alert reads like "wait, your train is late". It does not say that the rider has to take another line, three minutes earlier | Proposal A |
| 2 | When the disruption has ended, the page asks "switch back or keep?" without the times of the two trips | Proposal B |
| 3 | The heading above the journeys is only "Castle Quay". The new trip on Home has no destination | Proposal C |
| 4 | A new choice of alerts changes nothing on the phone. Its effect shows in the next flow. There, a note pushes the list of flows down, and the agent clicked the wrong flow | Fixed: the note is now in the entry "Choose your alerts". The rest stays: a setting counts from the next disruption |
| 5 | The page at the end and the sheet after it ask the same question | Proposal B |
| 6 | Too much small print. "Alert sent 07:29" still shows after a second alert | Fixed: after the end, the old line is gone. Proposal D for the rest |
| 7 | Nobody can tell what the step-free switch does before pressing it | Proposal E. Quality check had the same doubt |
| 8 | "Four flows" stands above five links. "Open now" and "Start again" are not needed | Fixed: the flows have numbers. "Open now" stays, because the grey box alone is too faint. "Start again" stays, because it is easier to find than a second click on the name |
| 9 | A double click on the alert skips the list of journeys | Fixed |
| 10 | "Open Tickets" and "Plan a different trip" lead to nearly empty pages. A replacement bus that does not accept the pass looks like a mistake | Fixed: both pages now say that they belong to the existing app. The bus stays: this case is in the research |
| 11 | The browser's back button leaves the prototype | Fixed |
| 12 | On a phone, "Close" is a plain grey box and "Flows" touches the edge. On a computer, two tabs can be blue | Fixed |

## Proposals

They change approved words or the layout, so the designer decided about them, after trying a preview. A to D are in [decision 38](decision-log.md), E is in decision 37. Quality check had found B and the second half of C as well.

| | Proposal | Now | Decision |
|---|---|---|---|
| A | The alert says what to do: "Take the 08:02 L4 to arrive by 08:43, 12 min later." | "You can still arrive by 08:43, 12 min later." | Yes |
| B | The page at the end shows both trips with their times, each with its own button. No second question | Two buttons without times, then a sheet that asks again | Yes |
| C | "Other ways to" stands above "Castle Quay". The new trip says "From Alder Street to Castle Quay" | "Castle Quay" alone. "Leaves from Alder Street" | Yes |
| D | Two lines of small print below the journeys | Three lines | Yes |
| E | "Step-free only" in small type below the switch | Two icons without words (decision 30) | No |

A to D are in the prototype since `68474da`. The picture shows the four screens at the time of the first look, and the preview with all five proposals.

![The four screens at the time of the first look, and with all five proposals](quality/proposals.png)
