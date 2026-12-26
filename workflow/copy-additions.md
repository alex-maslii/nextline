# Copy additions

**Not approved yet.** Draft for the designer's review, December 25, 2026. Choices 7 to 11 were added on December 26, after the [survey check](research-summary.md). [copy.md](copy.md) does not change until then.

Read the first two sections only; the rest is for the build. Reply "as recommended", or give the numbers you would change.

## Choose first

| # | Question | Recommended | Otherwise |
|---|---|---|---|
| 1 | May an alert promise an arrival by a later train that runs only if the disrupted line is back? | No. It names the train, but no arrival time | The alert gives that train's arrival time |
| 2 | The new trip is disrupted too, and there are no journeys. Do we alert the rider when we find one? | Yes | "We're still looking" comes out of that alert, because no news would follow |
| 3 | Which trips do alerts and the Home banner cover? | Saved trips, and trips planned in the app, that leave before service ends for the night. A search alone does not count. The service hours are a question for engineering | Riders get alerts days ahead, and "This changes today's trip only" is wrong for a trip tomorrow |
| 4 | Do we alert again when an unknown end time becomes known, or a known one is withdrawn? | Yes to both, unless the rider has switched | Waiting riders miss the news they need most |
| 5 | When does the badge on the Home tab clear? | When the rider opens Home, because the banner is there | It stays until the rider closes the banner |
| 6 | Do we say "trains" when the rider's own trip is by bus? | No. "See later journeys" for everyone | Bus riders read "See later trains" |
| 7 | Do we say when we know that a bus has no low floor? | Yes, with one new text. R005 and R2 need exactly this | It can only say "not confirmed", although we know |
| 8 | Does the Home banner say who issued the alert, and when? | Yes, with the approved line from the disruption screen. Push stays as it is, because it has no room | R027 and R1 have to open the disruption screen to find it |
| 9 | Can riders always plan their own way, not only when we find nothing? | Yes. "Plan a different trip" also goes below the list of journeys | 6 of 41 riders prefer to work it out themselves, and have to find the Plan tab |
| 10 | Can riders turn on "Step-free only" before a disruption? | Yes. The same switch is also in the alert settings | The first alert can promise an arrival by a journey with stairs |
| 11 | Does the trip show "Alert sent" before the rider switches? | Yes, below the trip on Home | Support cannot check it for riders who have not switched |

## New strings

As in `copy.md`, **bold** marks data and Max is in characters.

**New alert.** It says what the rider can do, then names the line, then gives the reason. The approved example: "You can still arrive by 08:43, 12 min later. Blue line expected back about 08:30. Reason: Signal failure." Each row replaces one of these parts.

| Used when | Copy | Key | State | Max |
|---|---|---|---|---|
| The best journey arrives as planned | You can still arrive by **08:31**, as planned | alert.can.same | S1 S2 S3 | 54 |
| The best journey arrives earlier | You can still arrive by **08:28**, **3 min** earlier | alert.can.earlier | S1 S2 S3 | 54 |
| The ticket covers no journey | Other journeys need a different ticket | alert.can.ticket.not-valid | S1 S2 S3 S10 | 54 |
| No journey is known to be covered, and at least one could not be checked | There are other journeys. We could not check your **pass** | alert.can.ticket.unknown | S1 S2 S3 S11 | 54 |
| No journey fits the step-free choice | No step-free journeys yet. We're still looking | alert.can.none.step-free | S1 S2 S3 S8 S13 S18 | 54 |
| No end time was given | **Blue line** is affected. No end time yet | alert.end.unknown | S1 S2 S3 S9 | 39 |
| The end time passed without an update | **Blue line** was expected back about **07:30** | alert.end.passed | S1 S2 S3 S9 | 39 |

**Other alerts**

| Used when | Copy | Key | State | Max |
|---|---|---|---|---|
| **Only if the designer chooses this (choice 1).** The ticket covers only later trains that run if the line is back | You can wait for the **08:35**. It runs only if the **Blue line** is back, expected about **08:30**. Reason: **Signal failure**. | alert.new.body.later-train | S1 S2 S3 S7 | 120 |
| We found a journey, and the ticket is valid | **Replacement bus** at **08:10**, arrives **08:52**. Your **pass** is valid on it. | alert.found.body.valid | S7 | 120 |
| We found a journey, and the ticket could not be checked | **Replacement bus** at **08:10**, arrives **08:52**. We could not check your **pass**. | alert.found.body.unknown | S7 | 120 |
| The end time is withdrawn (choice 4): title | **Blue line** may not be back by **08:30** | alert.end-withdrawn.title | S8 S9 | 40 |
| Same alert: text, followed by "See other ways to Castle Quay" | No new end time yet | alert.end-withdrawn.body | S8 S9 | 54 |

An unknown end time that becomes known (choice 4) needs no new words: "Blue line now expected back about 08:30", then "See other ways to Castle Quay."

**On screen**

| Used when | Copy | Key | State | Max |
|---|---|---|---|---|
| We know that the bus has no low floor (choice 7). The step-free filter hides it | Bus without a low floor | journey.access.bus-steps | S1 S12 | 32 |
| Switching back, and no end time was given | No expected end given yet. You can still switch back. | back.early.body.unknown | S17 | 110 |
| Switching back, and the end time passed without an update | **Blue line** was expected back about **08:30**. Not confirmed yet. You can still switch back. | back.early.body.passed | S17 | 110 |
| The journey is disrupted while the rider is confirming it | The **08:02** is now disrupted too | confirm.disrupted.title | S15 | 40 |
| The trip leaves after midnight (choice 3) | This changes tonight's trip only. We keep your original trip, so you can switch back. | confirm.kept.tonight | S16 | 110 |
| The disruption has ended, and the rider keeps the new trip | Original trip: **08:05** **Blue line**, no longer affected | trip.original.ended | S20 | 60 |
| The alert was in the app only, so "Alert sent" would mislead support | In the app since **07:29**. No push sent | trip.log.in-app | S2 S3 S5 | 60 |
| Too late for the original (choice 6): alert. Replaces the approved text | It's too late for the **08:05**. See later journeys. | alert.ended-late.body | S21 | 120 |
| Same: button. Replaces the approved text | See later journeys | ended.later | S21 | 28 |

**Screen reader**

| Used when | Copy | Key | State | Max |
|---|---|---|---|---|
| The journey arrives as planned | Leaves **07:50**, arrives **08:31** as planned | sr.journey.same | S1 | 70 |
| The journey arrives earlier | Leaves **07:47**, arrives **08:28**, **3 minutes** earlier than planned | sr.journey.earlier | S1 | 70 |
| The filter shows one journey | **1** journey shown, **2** hidden | sr.filter.one | S12 | 60 |
| Two or more alerts are waiting on Home | Home, **2** new alerts | sr.badge.many | S3 | 60 |

## For the build

**First sentence of a new alert.** Use the first case that is true:

1. Journeys could not load: the approved `error.title`.
2. No journeys: `alert.can.none`, or `alert.can.none.step-free` when only the filter leaves none.
3. The ticket covers a journey that does not depend on the disrupted line: `alert.can.later`, `.same` or `.earlier`.
4. The ticket covers only later trains that depend on the line: see choice 1.
5. At least one ticket could not be checked: `alert.can.ticket.unknown`.
6. The ticket covers none: `alert.can.ticket.not-valid`.

**New trip disrupted too (S18).** It has the same gap when there are no journeys, none is step-free, or they could not load: "See other ways to Castle Quay" is then wrong. The first sentences above fix it. The other gaps do not apply, because this alert gives no arrival, ticket or expected end. It has to wait for the journey planner, as the new alert does.

**Expected end moved, became known or was withdrawn (S8, S9).** Same gap, same fix. After a withdrawal, the next time counts as "becomes known", so the alert does not repeat the old one.

**Choices 7 to 11.** None needs a new state.

| Choice | Work | What changes |
|---|---|---|
| 7 | Text, and one more value in the example data | A fifth step-free answer next to step-free, low-floor bus, stairs and not confirmed. It does not count as step-free |
| 8 | Change to S1, S2, S3 and S5 | `screen.source` in the Home banner, below the reason |
| 9 | Change to S1 | `none.plan` below the list. It opens the Plan tab and is not the near-black button |
| 10 | Change to the alert settings | `filter.label` and `filter.help` below the three alert choices. One saved setting, shown in two places |
| 11 | Change to S1 | `trip.log.sent` below the trip on Home, as in S16 |

**Badge.** Count the banners waiting on Home, not every alert sent, so the number matches what the rider finds there. With one trip, it is always 1.

**Screen reader text for a journey.** Start with `sr.journey.later`, `.same` or `.earlier`. Then read the words shown on the journey: `journey.changes` or `journey.direct`, `journey.ticket`, `journey.access`, and any note such as `journey.depends`. For example: "Leaves 07:47, arrives 08:28, 3 minutes earlier than planned. Green line via Northgate, 2 changes. We could not check your pass. Step-free access not confirmed."

**Disruption screen without an expected end (S9).** Nothing there names the line. Add `line.affected`.

**Approved words, cut into sentences.** Nothing new to review. The app needs them separately to combine them.

| Used when | Copy | Key | State | Max |
|---|---|---|---|---|
| From `alert.new.body` | You can still arrive by **08:43**, **12 min** later | alert.can.later | S1 S2 S3 | 54 |
| From `alert.none.body` | No other journeys yet. We're still looking | alert.can.none | S6 S8 S18 | 54 |
| From `alert.again.body` | See other ways to **Castle Quay** | alert.can.see | S8 S9 S18 | 54 |
| From `alert.end-moved.body` | We told you **08:30** before | alert.told | S8 | 54 |
| From `alert.again.body` | **Green line** is affected | line.affected | S9 S18 | 39 |
| From `sr.journey` | Leaves **08:02**, arrives **08:43**, **12 minutes** later than planned | sr.journey.later | S1 | 70 |

**New example values**

| Value | What it is | Source |
|---|---|---|
| 07:30 | Expected end that has passed when the alert is sent | Disruption record |
| 07:47, 08:28, 3 minutes | Green line journey that arrives earlier | Journey planner |
| 07:50 | Green line journey that arrives as planned | Journey planner |
| 08:35 | Later Blue line train | Journey planner |
