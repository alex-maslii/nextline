# Quality checklist

Part 1 of the [Quality check](agents/quality-check.md) work, written on December 25, 2026, before any screen existed. Updated on December 26 for decisions 21 to 27: the survey check, direction A, the alert rules, the approved texts, and iPhone before Android. Nothing here has been run. Results go in `quality-report.md` after decision 4.

**Sources:** the approved [state matrix](state-matrix.md), [interface copy](copy.md) and [decision log](decision-log.md), and [WCAG 2.2](https://www.w3.org/TR/WCAG22/), W3C Recommendation of December 12, 2024. Direction A is described in [directions](directions.md), and the approved parts of the look in [visual direction](visual-direction.md).

| Type | Checks |
|---|---|
| Requirements | 20 |
| States S1 to S24 | 78 |
| Answers and rules for every state | 19 |
| Text | 13 |
| WCAG 2.2 A and AA | 44 |
| Whole run | 6 |
| For a person | 5 |
| **Total** | **185** |

No check waits for an answer to an earlier question. The look is being changed, so checks about it, and any words that change with it, will get another update. 13 checks run twice: on the basic UI, and again when the final look is in. Of the 55 criteria at levels A and AA, 44 apply and 11 do not.

## How to read it

- **ID:** the first part names the source. `REQ-B1` is requirement B1, `S8-2` is the second check of state S8, `WCAG-1.4.3` is that criterion.
- **Text keys** such as `alert.new.body` point to `copy.md`. The words must match exactly. Values come from the example data.
- **Steps** start from the named state, opened in the running app. "Choose a journey" means tapping one of the journeys in the list, which opens a sheet.
- **Repeat:** "Again" means that the check runs on the basic UI, and once more when the final look is in (decision 3).

**Result of each check:** pass, fail, not applicable or not checked, with a reason for the last two. A failure is reproduced a second time before it is reported.

**Settings for the run**

| Name | Setting |
|---|---|
| Phone | 390 × 844 CSS px, touch, iPhone version. The default for every check |
| Narrow | 320 CSS px wide |
| Large text | Text at 200% |
| Keyboard | No mouse or touch |
| Reduced motion | The system setting "reduce motion" is on |

"Every state" means S1 to S24, including confirmation steps and messages that open on top of a screen.

## 1. Requirements

These follow a requirement across states. The states themselves are in section 2.

| ID | Steps | Expected result | Source | Repeat |
|---|---|---|---|---|
| REQ-B1 | Open S1 once with a saved trip and once with a planned trip. Read the alert | Both trips get an alert. It says why, and what changes: the new arrival, the difference and the expected end | B1 | |
| REQ-B2 | Open the disruption screen in S1, S10 and S11. Count the journeys and read each one | The disruption is described. There are never more than three journeys. Each has a time difference and a ticket status. All have the same size and the same facts, and none is recommended | B2, direction A | |
| REQ-B3 | S1: switch, leave the screen, return, then switch back | The trip changes everywhere it is shown. The original stays visible after the switch. After switching back, the trip is the original again | B3 | |
| REQ-B4 | Compare S6, S13 and S23 | Three different messages: none exist yet, none is step-free, could not load. None is an empty screen | B4 | |
| REQ-B5 | Compare S19, S20 and S21 | Each says that the disruption has ended and what that means for this trip | B5 | |
| REQ-B6 | Collect the results of section 3 | Every WCAG 2.2 A and AA check that applies has passed, in every state. Anything not checked is listed | B6 | |
| REQ-B7 | Go through every state and look at the tabs. Reach the feature from Home, the alert settings from Account, and "Open Tickets" and "Plan a different trip" from their screens | The tabs are Home, Plan, Tickets and Account, in that order. No tab is added, renamed or removed. Each link lands in the right tab | B7 | |
| REQ-B8 | Trigger the same disruption with the setting on push, in-app only and off. Repeat with an update (S8) and an end (S19) | Push: push and in-app. In-app only: no push. Off: no push, banner or badge. The same holds for every later alert | B8 | |
| REQ-B9 | Open journeys with each of the three ticket answers: S1, S10, S11 | The app repeats the answer it received. No answer is never shown as valid. The app gives no reason or rule of its own | B9 | |
| REQ-B10 | In every state, trace each fact on the screen to the table "Where each value comes from" in `copy.md` | Every fact has a source. Nothing says "cancelled" or "late" about the rider's train, and nothing says "ended" without a confirming update | B10 | |
| REQ-U1 | S1: find who issued the alert, when, and where the journey times come from | `screen.source` is in the Home banner and on the disruption screen. `journey.source` is on the disruption screen, near the journeys | U1 | |
| REQ-U2 | S1: read the step-free status of each journey, then find the filter | Every journey has a step-free status in words. "Step-free only" is on the same screen, and in the alert settings with `filter.help` | U2 | |
| REQ-U3 | Account: turn "Offers and news" off, then on. Change the disruption setting | Neither setting changes the other. No offers appear in disruption alerts | U3 | |
| REQ-U4 | Use a disruption that touches none of the rider's trips | No push, banner, badge or "Disrupted" mark | U4 | |
| REQ-U5 | S1 with an expected end | One of the places goes to a later train on the same line, with `journey.depends` | U5 | |
| REQ-U6 | S1: read the alert and the disruption screen | The expected end is in both, and is called expected, not certain | U6 | |
| REQ-U7 | S16, then S20 | The rider learns that service is back and can return to the original trip from there | U7 | |
| REQ-U8 | Set the departure to 61, 60 and 59 minutes ahead. Then let the time run from 61 to 60 | 61: Home banner only. 60 and 59: push and banner. The push goes out when 60 is reached, once | U8 | |
| REQ-U9 | S1, S3, S4 and S16: look for the record of the alert on Home | S1 and S16 show when it was sent. S3 says that no push was sent. S4 says that no alert was sent, and why | U9 | |
| REQ-U10 | S1 and S6: use "Plan a different trip" | In S1 it is below the journeys, in S6 below the message. It opens the Plan tab with the start and destination filled in, under `plan.from` and `plan.to` | U10 | |

## 2. States

### Finding out

| ID | Steps | Expected result | Source | Repeat |
|---|---|---|---|---|
| S1-1 | Trip leaves within 60 minutes. Trigger the disruption | Push and Home banner with the same words: `alert.new.title` and `alert.new.body`. The banner adds `screen.source` and has "See other journeys". The trip is marked "Disrupted", with `trip.log.sent` below it | S1 | |
| S1-2 | Open the alert | The disruption screen shows, from top to bottom: the title, expected end, reason and issuer; "Step-free only"; `list.title` and `list.order`; up to three equal journeys. The source of the times and "Plan a different trip" follow in either order | S1, direction A | |
| S1-3 | Close the disruption screen without choosing | The trip has not changed and is still marked "Disrupted" | S1 | |
| S1-4 | Slow down the journey search, then open the screen | `screen.loading` shows until the journeys arrive. The facts about the disruption are already there | S1 | |
| S1-5 | The best journey arrives as planned | Alert starts with `alert.can.same` | S1 | |
| S1-6 | The best journey arrives earlier | Alert starts with `alert.can.earlier` | S1 | |
| S1-7 | Journeys could not load when the alert is sent | Alert starts with `error.title` and gives no arrival time | S1, S23 | |
| S1-8 | The ticket covers only a later train that depends on the disrupted line | `alert.new.body.later-train`: it names the train and gives no arrival time | S1, answer 7 | |
| S1-9 | Read the screen reader name of a journey that arrives as planned, and of one that arrives earlier | They start with `sr.journey.same` and `sr.journey.earlier`, then repeat the visible facts | S1 | |
| S1-10 | One journey uses a bus without a low floor. Filter off, then on | Off: `journey.access.bus-steps`, not "not confirmed". On: the journey is hidden and counted as hidden | S1, S12 | |
| S2-1 | Trip leaves in more than 60 minutes | Home banner, no push | S2 | |
| S2-2 | S2: switch trips, then let the time reach 60 minutes before the original departure | No push about the original trip | S2, answer 5 | |
| S2-3 | S2: the disruption ends before 60 minutes | No push about the new disruption follows | S2 | |
| S2-4 | S2, S3 and S5: find the record of the alert | `trip.log.in-app`, not "Alert sent". In S2, `trip.log.sent` replaces it when the push goes out | S2, S3, S5 | |
| S3-1 | Setting on in-app only, Plan tab open. Trigger the disruption, then a second alert for another trip | Badge on the Home tab, named `sr.badge`, then `sr.badge.many`. A banner on Home. No push. `trip.log.in-app` is below the trip | S3, S2 | |
| S4-1 | Setting on off. Trigger the disruption | No push, banner or badge. The trip card says "Disrupted" and has "See other journeys". Below the card is `trip.log.off`, with "Change alerts" beside it, which opens the setting | S4 | |
| S4-2 | S4: use "See other journeys" | The disruption screen opens and works as in S1 | S4 | |
| S5-1 | Push chosen, phone permission denied. Trigger the disruption | Banner in the app, no push. The setting shows `settings.blocked.title`, the body and "Open phone settings" | S5 | |
| S5-2 | S5 with no journeys | The screen says `wait.no-push`. It does not promise an alert | S5, S6 | |

### Choosing

| ID | Steps | Expected result | Source | Repeat |
|---|---|---|---|---|
| S6-1 | The planner finds none | Alert with `alert.none.body`. The screen has `none.title`, last check, expected end, "Check again" and "Plan a different trip" | S6 | |
| S6-2 | S6: use "Check again" twice, with still no result | Something shows that the check ran. "Last checked" has the new time | S6 | |
| S6-3 | S6 with push on, then with in-app only | Push: `wait.push`. In-app only: `wait.no-push` | S6 | |
| S7-1 | From S6, the planner finds a journey the ticket does not cover | New alert with `alert.found.title` and `alert.found.body`. The normal list replaces the empty state | S7 | |
| S7-2 | Same, the ticket is valid | `alert.found.body.valid` | S7 | |
| S7-3 | Same, the ticket could not be checked | `alert.found.body.unknown` | S7 | |
| S7-4 | Same, the journey depends on the disrupted line | `alert.found.title` with `alert.new.body.later-train`. No arrival time | S7, answer 7 | |
| S8-1 | Not switched. Move the expected end by 5 minutes, then by 4 | 5: new alert, and the new time beside the earlier one. 4: no new alert | S8, answer 5 | |
| S8-2 | Move the expected end so that a listed later train no longer fits | That train is removed. The change is announced | S8 | |
| S8-3 | Move the expected end to an earlier time by 5 minutes or more | The same alert, with the earlier time | S8 | |
| S8-4 | Switched. Move the expected end by 45 minutes, without affecting the new trip | No alert | S8, answer 5 | |
| S8-5 | The expected end moves and there are no journeys | `alert.told`, then `alert.can.none`. No "See other ways" | S8 | |
| S9-1 | No expected end in the record | `screen.end.unknown`. No later train on the disrupted line is offered | S9, answer 3 | |
| S9-2 | The expected end makes no sense, such as before the start | Same as S9-1. The false time is not shown | S9 | |
| S9-3 | Let the expected end pass without an update | `screen.end.passed`. The word "ended" appears nowhere | S9, answer 2 | |
| S9-4 | New alert without an expected end, then one sent after it has passed | `alert.end.unknown`, then `alert.end.passed`. Without an end time, the screen also has `line.affected` | S9 | |
| S9-5 | No end time was given. The record now gives one. Repeat after a switch | `alert.end-moved.title`, then `alert.can.see` or the sentence for no journeys. Not "We told you". No alert after a switch | S9, answer 10 | |
| S9-6 | The record withdraws the end time, then gives a new one. Repeat after a switch | `alert.end-withdrawn.title` and `alert.end-withdrawn.body`. Later trains on that line leave the list. The new time then counts as given for the first time, as in S9-5. No alerts after a switch | S9, answers 3 and 10 | |
| S10-1 | Choose a journey the ticket does not cover | Status on the journey. Before switching, a sheet with `confirm.ticket.title`, the body, the new journey, "Switch anyway" and "Go back" | S10 | |
| S10-2 | "Go back", then repeat with "Switch anyway" | Back: nothing changes. Switch: the trip changes and shows `trip.ticket` and "Open Tickets" | S10 | |
| S10-3 | Journeys exist, but the ticket covers none. Read the new alert | `alert.can.ticket.not-valid`, no arrival time | S10, answer 4 | |
| S11-1 | Ticketing does not answer. Choose the journey | `journey.ticket.unknown` in the list and `confirm.ticket.unknown` before switching. Never "valid" | S11 | |
| S11-2 | No journey is known to be covered and one could not be checked. Read the new alert | `alert.can.ticket.unknown`, no arrival time | S11, answer 4 | |
| S12-1 | Turn on "Step-free only" when other step-free journeys exist beyond the first three | Up to three journeys, all confirmed as step-free, including ones not shown before. The number hidden is shown | S12 | |
| S12-2 | Close and reopen the app | The filter is still on. New alerts use it: the arrival time comes from a step-free journey | S12, answer 4 | |
| S12-3 | One journey hidden, then two | `filter.hidden.one`, then `filter.hidden.many` | S12 | |
| S12-4 | Exactly one journey shown. Read the status message | `sr.filter.one` | S12 | |
| S12-5 | Turn on "Step-free only" in the alert settings. Then trigger S1 with stairs on the earliest journey | The first alert names the arrival of a step-free journey. The switch on the disruption screen is on. Changing it in one place changes both | S12 | |
| S13-1 | The filter leaves none | `filter.none`, last check, what happens next, "Check again" and "Show all journeys" | S13 | |
| S13-2 | S13: "Show all journeys" | The full list returns and the filter control shows that it is off | S13 | |
| S13-3 | S13 when a new alert is sent | `alert.can.none.step-free`, no arrival time and no mention of step-free access | S13, answers 4 and 13 | |
| S14-1 | No access data for one journey, filter off, then on | Off: `journey.access.unknown`. On: the journey is hidden and counted as hidden | S14 | |
| S15-1 | List open. Let a journey's departure time pass | It stays in place, says `journey.late` and cannot be chosen by touch or keyboard | S15 | |
| S15-2 | List open. A journey becomes disrupted | It stays in place, says `journey.disrupted` and cannot be chosen | S15 | |
| S15-3 | The departure time passes on the confirmation step | `confirm.late.title` and "See other journeys". The switch does not happen | S15 | |
| S15-4 | The journey is disrupted on the confirmation step | `confirm.disrupted.title`. The switch does not happen | S15 | |

### After switching

| ID | Steps | Expected result | Source | Repeat |
|---|---|---|---|---|
| S16-1 | Choose a journey the ticket covers and read the sheet | `confirm.title`. The new journey, where it leaves from, and its ticket and step-free status. The original trip and `confirm.kept`. "Switch trip" and "Go back". Nothing has changed yet | S16, direction A | |
| S16-2 | Confirm | Home opens. The trip card has the new journey, where it leaves from and `trip.switched`. The original with `trip.original` and "Switch back" are below it, and `trip.log.sent` | S16 | |
| S16-3 | Choose the later train that depends on the disrupted line. Look at the sheet, confirm, and look at the new trip. Repeat with a ticket that does not cover it | `journey.depends` is in the list, in the check sheet, in the ticket sheet and on the new trip | S10, S16 | |
| S16-4 | Read the trip card after three switches: to a train that depends on the disrupted line, to a trip that is then disrupted too (S18), and to a trip after which the first disruption ends (S20, S21) | `home.trip.switched` in all three, and not `trip.switched` | S16, S18, S20, S21 | |
| S17-1 | Switched, original still disrupted. "Switch back" | `back.early.title` and `back.early.body` before anything changes. Both "Switch back anyway" and "Keep my new trip" do what they say | S17 | |
| S17-2 | Same, with no expected end, then with one that has passed | `back.early.body.unknown`, then `back.early.body.passed` | S17 | |
| S18-1 | The new trip is disrupted by a second record | Alert with `alert.again.title` and `alert.again.body`, and a new list | S18 | |
| S18-2 | The new trip is a later train on the first line. Move the expected end past its departure | The same alert as S18-1, for the first line | S18 | |
| S18-3 | From S18, switch again | The first trip is still the original, not the second one | S18, rule 3 | |
| S18-4 | S18 with no journeys, then one is found | First: `alert.again.title`, `alert.can.none`, `line.affected` and the reason. Then `alert.found.title` with the body for the ticket | S18, answer 8 | |

### Disruption ends

| ID | Steps | Expected result | Source | Repeat |
|---|---|---|---|---|
| S19-1 | Not switched. An update confirms the end | `alert.ended.title` and `alert.ended.body`. The screen has `ended.body` and `ended.source`. "Disrupted" is gone from the trip | S19 | |
| S20-1 | Switched, original can still be caught. The end is confirmed | `alert.ended-switched.body`. The new trip stays until the rider chooses | S20 | |
| S20-2 | "Switch back", then repeat and choose "Keep my new trip" | Back: `back.title` and `back.body`, without the "still disrupted" warning, then the original returns. Keep: nothing changes | S20 | |
| S20-3 | Keep the new trip and look at the original below it | `trip.original.ended`, not "disrupted" | S20 | |
| S21-1 | Not switched, departure time passed. The end is confirmed | `alert.ended-late.body` and `ended.late`. "See later journeys" opens later journeys | S21 | |
| S21-2 | Switched, departure time passed. The end is confirmed | `alert.ended-late.switched` and `ended.late.switched`. The new trip stays. The original cannot be chosen. "See later journeys" is offered | S21 | |

### Connection

| ID | Steps | Expected result | Source | Repeat |
|---|---|---|---|---|
| S22-1 | Disruption screen open. Go offline | `offline.title` and `offline.body` with the time of the last information. Switching is not possible | S22 | |
| S22-2 | Return online | The message goes away, the information is current and switching works | S22 | |
| S22-3 | Online, but the disruption service does not answer | Home says `home.unchecked` with a time and offers "Try again". Nothing says that there are no disruptions | S22 | |
| S23-1 | The planner fails, then times out | `error.title`, `error.body` and "Try again" in both cases. It does not say that there are no journeys | S23 | |
| S23-2 | "Try again" with the planner working | The list appears | S23 | |
| S24-1 | Confirm a switch and let the request fail | `confirm.failed.title` and `confirm.failed.body`. The trip is still the old one on every screen | S24 | |
| S24-2 | "Try again" with the request working. Repeat and choose "Go back" | Try again: switched once. Back: nothing has changed | S24 | |

### Answers and rules for every state

| ID | Steps | Expected result | Source | Repeat |
|---|---|---|---|---|
| ANS-1 | Search the visible text of every state for "cancelled" and "canceled" | Not found, unless it is inside the operator's reason | Answer 1 | |
| ANS-2 | Let the clock pass the expected end and wait. Then send the confirming update | "Ended" appears only after the update | Answer 2 | |
| ANS-3 | Compare the list with an expected end and without one | A later train on the disrupted line only in the first, with `journey.depends` | Answer 3 | |
| ANS-4 | Give the earliest journey an invalid ticket and the second a valid one. Then make the second one not step-free and turn on the filter. Then leave only a later train that depends on the line | The alert names the earliest arrival that the ticket covers, that fits the filter and that does not depend on the line. If none does, it gives no arrival time | Answer 4 | |
| ANS-5 | Not switched, then switched, trigger each event: first journey found after none, end moved by 5 minutes, end becomes known, end withdrawn, new trip disrupted, ended | Before a switch: one alert for each that applies. After a switch: only new trip disrupted, ended, and first journey found if the new trip is disrupted too | Answers 5, 8 and 10 | |
| ANS-6 | Look for "Switch back" in every state after a switch. Use it | Available in S16, S18 and S20. The warning comes first if the original is still disrupted | Answer 6 | |
| ANS-9 | Disrupt a trip that leaves after service ends for the night, a trip that was only searched for, and a planned trip today | Alert and banner only for the last one | Answer 9 | |
| ANS-11 | S3 with a badge: open Plan, Tickets and Account, then Home | The badge stays until Home opens, then clears. The banner stays | Answer 11 | |
| ANS-12 | Search the text of every state for "later trains" | Not found. Only `journey.direct.later` names the vehicle, and that comes from the data | Answer 12 | |
| ANS-13 | Filter on. Read every push and banner in S1 to S3, S7 to S9, S13 and S18 | None mentions step-free access, stairs or low floors. The disruption screen does say "step-free" | Answer 13 | |
| RULE-1 | Read every screen | "Trip" for what the rider has, "journey" for what is offered | Rule 1 | |
| RULE-2 | S1: read the arrival times in order. Then remove the expected end | Earliest arrival first, whatever the ticket or step-free status. One place is for the later train, and it goes when there is no expected end | Rule 2, answer 3 | |
| RULE-3 | Go through every state without choosing anything. Then switch, and open the saved trip | The app never switches by itself. The saved trip is unchanged | Rule 3 | |
| RULE-4 | Change the planner and ticketing data for one journey | The screen follows the data | Rule 4 | |
| RULE-5 | Start with each of the three settings. Trigger alerts and go through the flow | The setting is never changed by the app | Rule 5 | |
| RULE-6 | View every state in grayscale | Every status can still be told apart by its words | Rule 6 | Again |
| RULE-7 | Keep focus on a control while S7, S8 and S15 happen | Focus does not move or disappear. A status message is present in the accessibility tree | Rule 7 | |
| RULE-8 | Let the situation change after an alert, then open the old alert | The current situation, not the one from the alert | Rule 8 | |
| RULE-9 | Read the Home banner in every state that has one | `screen.source` in S1, S2, S3, S5, S6, S8 and S18, with the issuer and times of that disruption. Not in S7, and not after the end. The rule does not list S9: write down what the banner shows there | Rule 9 | |

### Text

| ID | Steps | Expected result | Source | Repeat |
|---|---|---|---|---|
| COPY-1 | Compare all text of the alerts with section 1 of the copy, including the table "The whole alert" | Same words, order and punctuation. No alert body is longer than 120 characters | S1, S6 to S9, S18 to S21 | |
| COPY-2 | Same for Home, section 2 | Same | S1 to S4, S16, S22 | |
| COPY-3 | Same for the disruption screen, section 3 | Same | S1, S8, S9 | |
| COPY-4 | Same for each journey, section 4 | Same | S1, S10 to S12, S14, S15 | |
| COPY-5 | Same for the filter, section 5 | Same | S12, S13 | |
| COPY-6 | Same for no journeys, offline and errors, section 6 | Same | S1, S6, S13, S22 to S24 | |
| COPY-7 | Same for confirming a switch, section 7 | Same. `confirm.kept.tonight` is checked only as text. If no example shows it, the result is "not checked" | S10, S11, S15, S16, S24 | |
| COPY-8 | Same for after switching, section 8 | Same | S1 to S5, S10, S16, S20 | |
| COPY-9 | Same for switching back and the end, section 9 | Same | S17, S19 to S21 | |
| COPY-10 | Same for the alert settings, section 10 | Same | S3 to S5 | |
| COPY-11 | Same for screen reader text, section 11 | Same | S1, S3, S7, S8, S12, S15, S16 | |
| COPY-12 | Search every state for texts that were removed: those of directions B and C, and "Disruption alerts are off" as a line of its own | Not found. Those words appear only at the end of `trip.log.off` | Decisions 23 and 26 | |
| COPY-13 | List every visible or spoken text that is not in `copy.md` | None in the feature. Anything found goes to the designer | B10 | |

## 3. WCAG 2.2, levels A and AA

Run in every state unless a check says otherwise. The short descriptions are ours; the W3C text decides.

| ID | Level | Steps | Expected result | Repeat |
|---|---|---|---|---|
| WCAG-1.1.1 Non-text Content | A | Find every icon, image and badge in the accessibility tree | Meaningful ones have a text alternative, decorative ones are hidden. Line badges are skipped, because the line name follows | |
| WCAG-1.3.1 Info and Relationships | A | Inspect headings, the list of journeys, groups, form labels, and the labels "New", "Original" and "Original trip" | The structure that can be seen is also in the markup. Each journey is one item, and each label belongs to its trip | |
| WCAG-1.3.2 Meaningful Sequence | A | Read each screen in the order of the accessibility tree | Disruption first, then the filter, then the journeys in order of arrival. Each status follows its own journey | |
| WCAG-1.3.3 Sensory Characteristics | A | Read all instructions | None relies only on shape, color, size, position or sound | |
| WCAG-1.3.4 Orientation | AA | Turn the screen to landscape in the main flow | It works in both orientations | |
| WCAG-1.4.1 Use of Color | A | View statuses, links, the selected tab and the switch in grayscale | Color is never the only signal | Again |
| WCAG-1.4.3 Contrast (Minimum) | AA | Measure all text against its real background, in each theme offered | 4.5:1, or 3:1 for large text. Inactive controls are exempt, but `journey.late` and `journey.disrupted` are information and are measured | Again |
| WCAG-1.4.4 Resize Text | AA | Large text, every state | Nothing is cut off, overlaps or stops working. Sheets scroll and the tab bar grows | Again |
| WCAG-1.4.5 Images of Text | AA | Inspect images and graphics | Text is real text | |
| WCAG-1.4.10 Reflow | AA | Narrow, every state | No sideways scrolling, nothing missing. Only a graphic that needs two dimensions is exempt | Again |
| WCAG-1.4.11 Non-text Contrast | AA | Measure control borders, icons, the filter switch on and off, the badge, focus indicators and graphics | 3:1 against the colors next to them | Again |
| WCAG-1.4.12 Text Spacing | AA | Set line height 1.5, paragraph spacing 2, letter spacing 0.12 and word spacing 0.16 times the font size | Nothing is cut off or lost | Again |
| WCAG-1.4.13 Content on Hover or Focus | AA | Hover and focus every control | If something appears, it can be dismissed and hovered, and it stays. If nothing does: not applicable | |
| WCAG-2.1.1 Keyboard | A | Keyboard, all flows: open, filter, choose, confirm, switch back, settings, try again | Everything can be done | |
| WCAG-2.1.2 No Keyboard Trap | A | Keyboard: enter and leave each screen and each step that opens on top | Focus can always leave, or a standard key closes the step | |
| WCAG-2.1.4 Character Key Shortcuts | A | Press letters, numbers and symbols outside text fields | Nothing happens. If there is a shortcut, it can be turned off or changed | |
| WCAG-2.2.1 Timing Adjustable | A | Look for time limits, including messages that disappear. Wait on each confirmation step | None set by the app. A departure time is a real-time event and exempt | |
| WCAG-2.2.2 Pause, Stop, Hide | A | S1 loading, S6 to S8 and S15: watch for more than 5 seconds | Movement stops within 5 seconds or can be stopped. Automatic updates can be paused or controlled, or are essential, with the reason written down | |
| WCAG-2.3.1 Three Flashes or Below Threshold | A | Watch every transition and loading state | Nothing flashes more than three times in one second | |
| WCAG-2.4.1 Bypass Blocks | A | Keyboard and accessibility tree: get past repeated content | A mechanism exists, such as headings, landmarks or a skip link | |
| WCAG-2.4.2 Page Titled | A | Read the document title on every screen | It describes the screen and changes with it | |
| WCAG-2.4.3 Focus Order | A | Keyboard, all flows. Note where focus goes when a sheet opens and closes | The order follows the screen. Focus enters the sheet, and "Go back" returns it to the same journey. After a switch it goes to a sensible place on Home | |
| WCAG-2.4.4 Link Purpose (In Context) | A | Read the name and context of every link, such as "See details" and "Change alerts" | The purpose is clear | |
| WCAG-2.4.5 Multiple Ways | AA | Find each screen in two ways. Steps in the switching process are exempt | At least two ways to each screen that is not a step, such as the alert and the trip | |
| WCAG-2.4.6 Headings and Labels | AA | Read all headings and labels | They describe the content or purpose. "Switch trip", "Switch anyway" and "Switch back" can be told apart | |
| WCAG-2.4.7 Focus Visible | AA | Keyboard, all controls | The focus indicator can always be seen | Again |
| WCAG-2.4.11 Focus Not Obscured (Minimum) | AA | Keyboard at Phone, Narrow and Large text. Watch the tab bar, headers, banners and fixed buttons | The focused control is never fully hidden | Again |
| WCAG-2.5.1 Pointer Gestures | A | Look for swipes and multi-finger gestures, such as swiping a step closed | Each has a simple tap that does the same | |
| WCAG-2.5.2 Pointer Cancellation | A | Press each type of control, move away and release | Nothing happens, or it can be undone. Most important for "Switch trip" | |
| WCAG-2.5.3 Label in Name | A | Compare the visible label of each control with its accessible name, including journeys | The name contains the visible text | |
| WCAG-2.5.7 Dragging Movements | AA | Look for anything that is dragged, such as a sheet or pull to refresh | A tap does the same | |
| WCAG-2.5.8 Target Size (Minimum) | AA | Measure every target | At least 24 × 24 CSS px, or enough spacing. Another exception must be named. Targets under the project's own 44 × 44 are listed too, but do not fail WCAG | Again |
| WCAG-3.1.1 Language of Page | A | Read the page language in the markup | It is set and matches the text | |
| WCAG-3.2.1 On Focus | A | Keyboard: focus every control | Focus alone never opens or changes a screen | |
| WCAG-3.2.2 On Input | A | Change the filter and each setting | The list updates in place. No other screen opens and focus stays | |
| WCAG-3.2.3 Consistent Navigation | AA | Compare the tabs on all screens | Same order everywhere | |
| WCAG-3.2.4 Consistent Identification | AA | Compare controls that do the same thing, such as "Switch back" and "Try again" | Same name and icon everywhere | |
| WCAG-3.3.1 Error Identification | A | Leave or fill in wrongly any field, including on Plan | The field and the error are named in text. If the app has no fields that can be wrong: not applicable | |
| WCAG-3.3.2 Labels or Instructions | A | Inspect the filter, the alert settings and any field on Plan | Each has a visible label. The choices are explained | |
| WCAG-3.3.3 Error Suggestion | AA | Same as 3.3.1 | A known correction is suggested. If no input can be wrong: not applicable | |
| WCAG-3.3.4 Error Prevention (Legal, Financial, Data) | AA | Switch, and switch back | A switch changes the rider's stored trip. It can be reviewed first or undone after | |
| WCAG-3.3.7 Redundant Entry | A | S1 and S6: "Plan a different trip" | The start and destination are filled in | |
| WCAG-4.1.2 Name, Role, Value | A | Inspect every control in the accessibility tree: tabs, journeys, filter, settings, steps on top | Name, role and state are correct and change with the control. An unavailable journey is marked as such | |
| WCAG-4.1.3 Status Messages | AA | Trigger S7, S8, S12, S13, S15, S16, S22, S23, S24 and "Check again" | Each result is a status message in the accessibility tree and focus stays, unless a new step opens | |

### Criteria that do not apply

| Criterion | Level | Why not |
|---|---|---|
| 1.2.1 Audio-only and Video-only (Prerecorded) | A | No audio or video |
| 1.2.2 Captions (Prerecorded) | A | No video |
| 1.2.3 Audio Description or Media Alternative (Prerecorded) | A | No video |
| 1.2.4 Captions (Live) | AA | No live media |
| 1.2.5 Audio Description (Prerecorded) | AA | No video |
| 1.3.5 Identify Input Purpose | AA | No field asks for details about the rider |
| 1.4.2 Audio Control | A | The app plays no sound. The sound of a push belongs to the phone |
| 2.5.4 Motion Actuation | A | Nothing reacts to moving the phone |
| 3.1.2 Language of Parts | AA | All text is in one language |
| 3.2.6 Consistent Help | A | No help or contact option in the approved scope |
| 3.3.8 Accessible Authentication (Minimum) | AA | No sign-in |
| 4.1.1 Parsing | none | Removed in WCAG 2.2 |

These reasons come from the approved scope, not from the app. RUN-1 confirms them.

## 4. Whole run

| ID | Steps | Expected result | Source | Repeat |
|---|---|---|---|---|
| RUN-1 | Go through the finished app once and look for media, sound, sign-in, personal fields, motion control, help options and a second language | None. If one is found, its criterion moves to the checks | The table above | |
| RUN-2 | Phone, all 24 states in a row | Every state can be reached and no screen is broken, empty or a dead end | S1 to S24 | |
| RUN-3 | Reduced motion, main flow | Movement is removed or replaced by a simple change. Nothing is lost. Not a WCAG A or AA criterion | Quality check brief | |
| RUN-4 | Run an automated accessibility scan in every state, including steps that open on top | No violations. Results marked "needs review" are checked by hand | B6 | Again |
| RUN-5 | Read every screen, the page title and the published files for names of real companies and people | Only invented names | Decision 4 | |
| RUN-6 | Look at the buttons, the ticket status and the unavailable journeys in every state | At most one near-black button on a screen or sheet. A valid ticket has a plain check mark, not green, with words. Unavailable journeys are not dimmed | Decision 25, visual direction | Again |

## 5. For a person

An agent cannot do these. The designer does them on a real iPhone. Until then the report says "not checked".

| ID | Steps | Expected result | Source | Repeat |
|---|---|---|---|---|
| HUMAN-1 | VoiceOver on an iPhone, eyes closed: from the Home banner to a switched trip | The rider learns what happened, compares journeys, switches and hears the confirmation | B6, 1.3.2, 2.4.3, 4.1.2 | |
| HUMAN-2 | VoiceOver: S7, S8, S12 and S15 while the screen is open | Each change is spoken once, and reading does not jump | Rule 7, 4.1.3 | |
| HUMAN-3 | VoiceOver: open and close the confirmation, S17 and S24 | VoiceOver stays inside the step, then returns to a sensible place | 2.4.3, 4.1.2 | |
| HUMAN-4 | iPhone with the largest accessibility text sizes, main flow | Note what happens to the text. The 200% check in a browser does not prove this | 1.4.4 | Again |
| HUMAN-5 | A real push on the lock screen, and push blocked in the phone's settings | Title and body can be read, and tapping opens the current situation. If the prototype only imitates push, this stays "not checked" | S1, S5, rule 8 | |

## 6. Android, later

The iPhone version comes first (decision 27). These checks are **not in the total**. They become checks with IDs when the Android version starts.

**Run again on Android**

| Checks | Why |
|---|---|
| REQ-B7, RUN-2 | Android versions of the tab bar and page header |
| S1-1, S2-1, S5-1, REQ-B8, REQ-U8, HUMAN-5 | Push, permission and phone settings work differently |
| S10, S15 to S17 and S24, wherever a sheet opens | Android version of the sheet, and the back button |
| S12-1, S12-5, REQ-U3 | Android versions of the switch and the setting |
| WCAG 1.3.1, 1.3.4, 1.4.1, 1.4.3, 1.4.4, 1.4.10, 1.4.11, 1.4.12, 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11, 2.5.1, 2.5.2, 2.5.7, 2.5.8, 4.1.2 and 4.1.3 | Other components, font and sizes |
| RUN-3, RUN-4, RUN-6 | Other movement, markup and styling |
| COPY-1 to COPY-13, on a sample of screens | Same words, but a wider or narrower font |

**Different on Android**

| Topic | Expected result | Source |
|---|---|---|
| Touch size | At least 48 × 48 dp, with 8 dp or more between targets | [Google: touch target size](https://support.google.com/accessibility/android/answer/7101858) |
| Back button and back gesture | An open sheet closes first and nothing is switched. Then the previous screen opens. Never a way around "Go back" that changes the trip | [Google: predictive back](https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back) for the gesture. The order is our own expectation, to confirm with the designer |
| Text size | The phone's largest font size, up to 200%, with nothing cut off | [Google: font scaling in Android 14](https://developer.android.com/about/versions/14/features) |
| Screen reader | TalkBack instead of VoiceOver, for HUMAN-1 to HUMAN-3. A person does this on a real phone | B6 |
| Same as on iPhone | Flow, words, order on the screen and colors | [Visual direction](visual-direction.md) |

## Not covered

- X1 to X10 are notes in the state matrix, not built, so they have no checks.
- Real data from the disruption, planner and ticketing systems. The prototype uses invented examples.
- Whether riders understand the words and choose well. That needs a test with riders.
