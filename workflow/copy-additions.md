# Copy additions

**Not approved yet.** Draft for the designer's review, December 25, 2026. [copy.md](copy.md) does not change until then.

Prototype build found cases where the approved copy has no text. These strings fill them and reuse approved wording wherever it fits. As in `copy.md`, **bold** marks data and Max is in characters.

To review, read the first three sections. The rest is for the build.

## Choose first

| # | Question | Recommended | Otherwise |
|---|---|---|---|
| 1 | May an alert promise an arrival by a later train that runs only if the disrupted line is back? | No. Use `alert.new.body.later-train`: it names the train, not an arrival time | The approved alert gives that train's arrival time, and this string is dropped |
| 2 | The new trip is disrupted too, and there are no journeys. Do we alert the rider when we find one? | Yes, with the approved "We found a journey" alert. This widens answer 5 under "Decide first" in the [state matrix](state-matrix.md) | We remove "We're still looking" from that alert, because no news would follow |

## How the new alerts read

An alert body says what the rider can do, then names the line, then gives the reason. The approved alerts already work this way, so each case changes one sentence only.

| Case | Body |
|---|---|
| No expected end | You can still arrive by 08:43, 12 min later. Blue line is affected. No end time yet. Reason: Signal failure. |
| Same arrival | You can still arrive by 08:31, as planned. Blue line expected back about 08:30. Reason: Signal failure. |
| Earlier arrival | You can still arrive by 08:28, 3 min earlier. Blue line expected back about 08:30. Reason: Signal failure. |
| Ticket covers no journey | Other journeys need a different ticket. Blue line expected back about 08:30. Reason: Signal failure. |
| Ticket could not be checked | There are other journeys. We could not check your pass. Blue line expected back about 08:30. Reason: Signal failure. |
| No step-free journey | No step-free journeys yet. We're still looking. Blue line expected back about 08:30. Reason: Signal failure. |
| Journeys could not load | We could not load other journeys. Blue line expected back about 08:30. Reason: Signal failure. |
| New trip disrupted too, no journeys | No other journeys yet. We're still looking. Green line is affected. Reason: Staff shortage. |
| Expected end moved, no journeys | We told you 08:30 before. No other journeys yet. We're still looking. |

## New strings

| Key | State | Used when | Copy | Max |
|---|---|---|---|---|
| alert.can.same | S1 S2 S3 | The best journey arrives as planned | You can still arrive by **08:31**, as planned | 54 |
| alert.can.earlier | S1 S2 S3 | The best journey arrives earlier | You can still arrive by **08:28**, **3 min** earlier | 54 |
| alert.can.ticket.not-valid | S1 S2 S3 S10 | Journeys exist, but the ticket covers none | Other journeys need a different ticket | 54 |
| alert.can.ticket.unknown | S1 S2 S3 S11 | No journey is known to be covered, and at least one could not be checked | There are other journeys. We could not check your **pass** | 54 |
| alert.can.none.step-free | S1 S2 S3 S8 S13 S18 | Journeys exist, but none fits the step-free choice | No step-free journeys yet. We're still looking | 54 |
| alert.end.unknown | S1 S2 S3 S9 | No expected end, or it passed without an update | **Blue line** is affected. No end time yet | 39 |
| alert.new.body.later-train | S1 S2 S3 S7 | **Only if the designer chooses this.** The ticket covers only later trains that run if the line is back | You can wait for the **08:35**. It runs only if the **Blue line** is back, expected about **08:30**. Reason: **Signal failure**. | 120 |
| alert.found.body.valid | S7 | The ticket is valid | **Replacement bus** at **08:10**, arrives **08:52**. Your **pass** is valid on it. | 120 |
| alert.found.body.unknown | S7 | The ticket could not be checked | **Replacement bus** at **08:10**, arrives **08:52**. We could not check your **pass**. | 120 |
| back.early.body.unknown | S17 | No expected end | No expected end given yet. You can still switch back. | 110 |
| back.early.body.passed | S17 | The expected end passed without an update | **Blue line** was expected back about **08:30**. Not confirmed yet. You can still switch back. | 110 |
| sr.journey.same | S1 | Screen reader: arrives as planned | Leaves **07:50**, arrives **08:31** as planned | 70 |
| sr.journey.earlier | S1 | Screen reader: arrives earlier | Leaves **07:47**, arrives **08:28**, **3 minutes** earlier than planned | 70 |
| sr.filter.one | S12 | Screen reader: one journey is shown | **1** journey shown, **2** hidden | 60 |

Three more cases have no approved text. They were not on the list from Prototype build:

| Key | State | Used when | Copy | Max |
|---|---|---|---|---|
| confirm.disrupted.title | S15 | The journey is disrupted while the rider is confirming it | The **08:02** is now disrupted too | 40 |
| trip.original.ended | S20 | The disruption has ended, and the rider keeps the new trip | Original trip: **08:05** **Blue line**, no longer affected | 60 |
| trip.log.in-app | S2 S3 S5 | The alert was in the app only, so "Alert sent" would mislead support | In the app since **07:29**. No push sent | 60 |

## For the build

**First sentence of a new alert.** Use the first case that is true:

1. Journeys could not load: the approved `error.title`.
2. No journeys: `alert.can.none`, or `alert.can.none.step-free` when only the filter leaves none.
3. The ticket covers a journey that does not depend on the disrupted line: `alert.can.later`, `.same` or `.earlier`.
4. The ticket covers only later trains that depend on the line: see choice 1.
5. At least one ticket could not be checked: `alert.can.ticket.unknown`.
6. The ticket covers none: `alert.can.ticket.not-valid`.

**New trip disrupted too (S18).** It has the same gap when there are no journeys, none is step-free, or they could not load: "See other ways to Castle Quay" is then wrong. The first sentences above fix it. The other gaps do not apply, because this alert gives no arrival, ticket or expected end. It has to wait for the journey planner, as the new alert does.

**Expected end moved (S8).** Same gap, same fix.

**Screen reader text for a journey.** Start with `sr.journey.later`, `.same` or `.earlier`. Then read the words shown on the journey: `journey.changes` or `journey.direct`, `journey.ticket`, `journey.access`, and any note such as `journey.depends`. For example: "Leaves 07:47, arrives 08:28, 3 minutes earlier than planned. Green line via Northgate, 2 changes. We could not check your pass. Step-free access not confirmed."

**Disruption screen without an expected end (S9).** Nothing there names the line. Add `line.affected`.

**Approved words, cut into sentences.** Nothing new to review. The app needs them separately to combine them.

| Key | State | Used when | Copy | Max |
|---|---|---|---|---|
| alert.can.later | S1 S2 S3 | From `alert.new.body` | You can still arrive by **08:43**, **12 min** later | 54 |
| alert.can.none | S6 S8 S18 | From `alert.none.body` | No other journeys yet. We're still looking | 54 |
| alert.can.see | S8 S18 | From `alert.again.body` | See other ways to **Castle Quay** | 54 |
| alert.told | S8 | From `alert.end-moved.body` | We told you **08:30** before | 54 |
| line.affected | S9 S18 | From `alert.again.body` | **Green line** is affected | 39 |
| sr.journey.later | S1 | From `sr.journey` | Leaves **08:02**, arrives **08:43**, **12 minutes** later than planned | 70 |

**New example values**

| Value | What it is | Source |
|---|---|---|
| 07:47, 08:28, 3 minutes | Green line journey that arrives earlier | Journey planner |
| 07:50 | Green line journey that arrives as planned | Journey planner |
| 08:35 | Later Blue line train | Journey planner |
