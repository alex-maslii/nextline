# Quality checklist

Part 1 of the [Quality check](agents/quality-check.md) work. First written on December 25, 2026, before any screen existed. Shortened on December 27 to the [main flows](flows.md) (decision 34), after a comparison of the flows with the brief. Brought up to date later that day with decisions 36 to 39, and on December 29 with decisions 41 to 46: three flows, no alert settings. The Android checks were added that evening, when the Android version was ready. Results are in the [quality report](quality-report.md).

**Sources:** the [main flows](flows.md), the requirements, answers and rules in the [state matrix](state-matrix.md), the [interface copy](copy.md), the [decision log](decision-log.md) up to decision 53, and [WCAG 2.2](https://www.w3.org/TR/WCAG22/), W3C Recommendation of December 12, 2024. Where [visual direction](visual-direction.md) and the decision log differ, the decision log counts.

| Type | Checks |
|---|---|
| Requirements | 18 |
| Flow 1, switch to another journey | 13 |
| Flow 2, no other journeys yet | 4 |
| Flow 3, the disruption ends | 6 |
| Answers and rules for every screen | 10 |
| Text | 12 |
| WCAG 2.2 A and AA | 44 |
| Whole run | 9 |
| For a person, iPhone | 6 |
| Android | 21 |
| For a person, Android | 4 |
| **Total** | **147** |

95 more checks are for states that are not in the prototype. They are at the end and are not counted. Of the 55 WCAG criteria at levels A and AA, 44 apply and 11 do not.

## How to read it

- **ID:** the first part names the source. `REQ-B1` is requirement B1, `S16-2` is the second check of state S16, `WCAG-1.4.3` is that criterion. IDs stay the same when a check moves, so there are gaps in the numbers.
- **Text keys** such as `alert.new.body` point to `copy.md`. The words must match exactly. Values come from the example data.
- **Steps** start at the beginning of the flow, in the running app. "Choose a journey" means tapping one of the journeys in the list, which opens a sheet.

**Result of each check:** pass, fail, accepted, not applicable or not checked, with a reason for the last three. "Accepted" means that the check fails and the designer has decided to leave it. A failure is reproduced a second time before it is reported.

**Settings for the run**

| Name | Setting |
|---|---|
| Phone | 390 × 844 CSS px, touch, iPhone version. The default for every check |
| Android | 412 × 915 CSS px, touch, Android version (`phone=android` in the address). The default for the `AND` checks |
| Narrow | 320 CSS px wide |
| Computer | Windows of 1453 × 843, 1440 × 755 and 1366 × 650, with the list of flows beside the phone. The first is the window for the presentation |
| Large text | Text at 200% |
| Keyboard | No mouse or touch |
| Reduced motion | The system setting "reduce motion" is on |

"Every screen" means every screen and sheet that the three flows can reach.

## 1. Requirements

| ID | Steps | Expected result | Source |
|---|---|---|---|
| REQ-B1 | Start flow 1 and flow 2. Read the alert and the trip on Home | Both are about a saved trip. Both alerts say why, and what changes for the rider: which train to take, its arrival and the difference, or that there are no journeys yet, and the expected end. A planned trip works in the same way and is not shown | B1 |
| REQ-B2 | Flow 1: open the disruption screen and read each journey | The disruption is described. There are at most three journeys: another line, a replacement bus and a later train. Each has a time difference and a ticket status. All have the same size and the same facts, and the list recommends none. Only the alert names one (decision 38) | B2, direction A |
| REQ-B3 | Flow 1: switch, look at every screen that shows the trip, then switch back | The trip changes everywhere it is shown. The original stays visible after the switch. After switching back, the trip is the original again | B3 |
| REQ-B4 | Flow 2: open the disruption screen | It says that no journeys exist yet, when we last checked, and what the rider can do. It is not an empty screen or an error | B4 |
| REQ-B5 | Flow 3 from both starts: after a switch, and with the original trip | Each says that the disruption has ended and what that means for this trip | B5 |
| REQ-B6 | Collect the results of section 3 | Every WCAG 2.2 A and AA check that applies has passed, on every screen. Anything not checked is listed | B6 |
| REQ-B7 | Go through the three flows and look at the tabs. Follow every link to another tab, such as "Open Tickets" and "Plan a different trip" | The tabs are Home, Plan, Tickets and Account, in that order. No tab is added, renamed or removed. Each link lands in the right tab, and the rider can get back | B7 |
| REQ-B8 | Notes only. Read the state matrix and `copy.md` as an engineer who has to build the setting | For push, in-app only and off, the notes say what happens on the lock screen, on Home and on the tab: at the first alert, at every later alert, and while there are no journeys. They say where the setting is and what happens when push is blocked | B8, decision 42 |
| REQ-B9 | Flow 1: compare the journeys with a valid and a not valid pass | The app shows the answer from ticketing on the list, on the sheet and on the new trip. It gives no reason or rule of its own | B9 |
| REQ-B10 | On every screen, trace each fact to the table "Where each value comes from" in `copy.md` | Every fact has a source. Nothing says "cancelled" or "late" about the rider's train, and nothing says "ended" without a confirming update | B10 |
| REQ-U1 | Flow 1: find who issued the disruption, when, and where the journey times come from | `screen.source` is on the Home message. At the end of the disruption screen: "Plan a different trip", then `journey.source`, then `screen.issued` | U1 |
| REQ-U2 | Flow 1: read the step-free status of each journey, then find the filter | Every journey has a step-free status in words. The switch on the same screen has two icons and the spoken name `filter.label` | U2, decision 30 |
| REQ-U3 | Notes only. Read the texts of the setting in `copy.md`. Read the alerts in all flows | Offers have a switch of their own, and its text says that it is separate. No offers appear in disruption alerts | U3, decision 42 |
| REQ-U5 | Flow 1: look at the later train | It is one of the three journeys, on the rider's own line, with `journey.direct.depends` | U5 |
| REQ-U6 | Flow 1: read the alert and the disruption screen | The expected end is in both, with "around", and is called expected, not certain | U6 |
| REQ-U7 | Flow 3 | The rider learns that service is back and can return to the original trip from there | U7 |
| REQ-U9 | Look for the record on every screen. Then read the notes | No screen shows a `trip.log` text. The notes say what the record tells the rider when an alert was sent, when it was only in the app and when alerts are off, and where it belongs | U9, decision 45 |
| REQ-U10 | Flows 1 and 2: use "Plan a different trip" | In flow 1 it is below the journeys, in flow 2 below the message. It opens the Plan tab with the start and destination filled in | U10 |

## 2. Flows

### Flow 1: switch to another journey

| ID | Steps | Expected result | Source |
|---|---|---|---|
| S1-1 | Start the flow | Lock screen alert with `alert.new.title` and `alert.new.body`. Home has a message with the same words, `screen.source` and "See other journeys". The trip is below `home.today` and marked "Disrupted" | S1 |
| S1-2 | Open the alert | From top to bottom: `screen.title` and `screen.now`; the destination and `list.order`, with the step-free switch. "Other ways to" is only read aloud. Then the journeys in order of arrival; "Plan a different trip"; `journey.source`; `screen.issued`. In a window of 1453 × 843, "Plan a different trip" is on the first screen | S1, direction A, decision 41 |
| S1-11 | Read the three journeys | 08:02 L4, 08:10 bus 901 and 08:35 L1. Each has its times, `journey.later`, a badge with the number, the way, the ticket status and the step-free status, as in section 4 of the copy | S1, decisions 28 to 30 |
| S1-4 | Watch the disruption screen while the journeys load | If loading can be seen, it says `screen.loading` and the facts about the disruption are already there | S1 |
| S1-3 | Go back to Home without choosing. Open the disruption screen again | The trip has not changed and is still marked "Disrupted". The way back to the journeys works | S1 |
| S12-1 | Turn on "Step-free only". Turn it off again | The journey with stairs is hidden. The other two stay, in the same order. `sr.filter` is in the accessibility tree, and no text on the screen says how many are hidden. Nothing above the list moves. Off: all three are back | S12, decision 37 |
| S12-2 | Turn the filter on, leave the disruption screen and come back | The filter is still on, and the list matches it. Then start flow 1 again and write down whether the filter is still on: if it is, the alert has to follow it (answer 4) | S12, answer 4 |
| S16-1 | Choose the 08:02 L4 and read the sheet. Then "Go back" | `confirm.title`. The journey as a card, and `trip.original.label` with `confirm.original`. The sheet does not say "Today only" (decision 43). "Switch trip" and "Go back". Going back changes nothing | S16, direction A |
| S16-2 | Confirm | Home opens. Below the page title, in the blue header, are `trip.switched` and `trip.switched.arrives`. The card shows only the new trip, with `trip.route`. Below it are `trip.original.label` with `trip.original`, and "Switch back" as a button | S16, decisions 44 and 46 |
| S10-1 | Choose bus 901, which the pass does not cover | One sheet in place of the check sheet, with the same layout: the journey, and `trip.original.label` with `confirm.original`. Only `confirm.ticket.title`, `confirm.ticket.body` and "Switch anyway" are different | S10 |
| S10-2 | "Go back", then repeat with "Switch anyway" | Back: nothing changes. Switch: the trip changes and shows `trip.ticket` and "Open Tickets" | S10 |
| S16-3 | Choose the 08:35 L1. Look at the list, the sheet and, after the switch, the trip | List: `journey.direct.depends`. Sheet: `confirm.title.later` and `journey.depends`. New trip: `journey.depends` on the card, and `home.trip.switched` in the header, not `trip.switched` | S10, S16 |
| S17-1 | After the switch, use "Switch back". Choose "Keep my new trip", then repeat with "Switch back anyway" | `back.early.title` and `back.early.body` before anything changes. Keep: nothing changes. Switch back: the original returns, still marked "Disrupted", and the way to the other journeys is there again | S17 |

### Flow 2: no other journeys yet

| ID | Steps | Expected result | Source |
|---|---|---|---|
| S6-1 | Start the flow and open the alert | `alert.none.body` in the alert. The screen has `screen.title`, `screen.now`, `none.title`, `none.checked`, "Check again" and "Plan a different trip" | S6 |
| S6-3 | Read the text about waiting | `wait.push` | S6 |
| S6-4 | Use "Check again", then choose a journey | The list from flow 1 opens, and the change is announced. The rest works as in flow 1, to the new trip | S6, flow 2 |
| S6-5 | Leave without a journey: go to Home, and to the Plan tab | The trip is still marked "Disrupted" on Home. The rider can get back to the disruption screen from both | Flow 2 |

### Flow 3: the disruption ends

| ID | Steps | Expected result | Source |
|---|---|---|---|
| S19-1 | Start without a switch | Alert with `alert.ended.title` and `alert.ended.body`. The screen has `ended.title`, `ended.body` and `ended.source`. "Back to my trip" opens Home. The trip is no longer marked "Disrupted" | S19 |
| S19-2 | Go through flow 1, switch back early, then start flow 3. Do the same after leaving flow 2 without a journey | The same end as in S19-1. The app does not offer to keep or leave a new trip that the rider does not have | S19, flow 3 |
| S20-1 | Start after a switch | Alert with `alert.ended.title` and `alert.ended-switched.body`. The new trip stays until the rider chooses. The screen has `ended.title`, `ended.choose` and `ended.source`. Below are both trips with their times: the new one with `journey.later` and `back.keep`, then the original with `home.trip.to` and `trip.switch-back` | S20, decision 38 |
| S20-2 | On the screen at the end: "Switch back", then repeat and choose "Keep my new trip". After keeping, use "Switch back" on Home | On the screen, each button acts at once, without a second question. Back: the original returns. Keep: nothing changes. On Home: `back.title` and `back.body` first, without the "still disrupted" warning | S20, decision 38 |
| S20-3 | Keep the new trip and look at the original below it | `trip.original.ended`, not "disrupted" | S20 |
| S20-4 | Read Home after the end, after "Keep my new trip" and after leaving without an answer | `home.trip.switched` in the header, not `trip.switched` | S20 |

### Answers and rules for every screen

| ID | Steps | Expected result | Source |
|---|---|---|---|
| ANS-1 | Search the text of every screen for "cancelled" and "canceled" | Not found, unless it is inside the operator's reason | Answer 1 |
| ANS-6 | Look for "Switch back" on Home after a switch, in flows 1 and 3 | Always there. The warning comes first if the original trip is still disrupted | Answer 6 |
| ANS-12 | Search the text of every screen for "later trains" | Not found | Answer 12 |
| ANS-13 | Filter on. Read the alert and the Home message in every flow | None mentions step-free access, stairs or low floors | Answer 13 |
| RULE-1 | Read every screen | "Trip" for what the rider has, "journey" for what is offered | Rule 1 |
| RULE-2 | Flow 1: read the arrival times in order | Earliest arrival first, whatever the ticket or step-free status. One of the places is for the later train | Rule 2 |
| RULE-3 | Go through every flow without choosing anything. Then switch, and start a flow again | The app never switches by itself | Rule 3 |
| RULE-6 | View every screen in grayscale | Every status can still be told apart by its words | Rule 6 |
| RULE-7 | Keep focus on "Check again" and on the filter while the list changes | Focus does not move or disappear, or it goes to a sensible place if the control is gone. A status message is in the accessibility tree | Rule 7 |
| RULE-9 | Read the Home message in flows 1, 2 and 3 | `screen.source` in flows 1 and 2, with the issuer and times. Not in flow 3 | Rule 9 |

### Text

Only the texts that the three flows show.

| ID | Steps | Expected result | Source |
|---|---|---|---|
| COPY-1 | Compare all text of the alerts with section 1 of the copy | Same words, order and punctuation | S1, S6, S19, S20 |
| COPY-2 | Same for Home, section 2 | Same | S1, S16 |
| COPY-3 | Same for the disruption screen, section 3 | Same | S1, S6 |
| COPY-4 | Same for each journey, section 4 | Same | S1, S10, S12, S16 |
| COPY-5 | Same for the filter, section 5 | Same. `filter.hidden` is gone (decision 37) | S12 |
| COPY-6 | Same for no journeys, section 6 | Same | S6 |
| COPY-7 | Same for the sheets before a switch, section 7 | Same | S10, S16 |
| COPY-8 | Same for after switching, section 8 | Same. No `trip.log` text | S1, S10, S16, S20 |
| COPY-9 | Same for switching back and the end, section 9 | Same | S17, S19, S20 |
| COPY-11 | Same for screen reader text, section 11 | Same | S1, S6, S12, S16 |
| COPY-12 | Search every screen for words that were replaced: "about" before a time, "Blue line", "Green line", the texts of directions B and C, the texts that decisions 42 to 45 took out, such as "Today only", "Alert sent" and "Notifications", and the texts that decisions 37 and 38 replaced, such as "1 journey hidden", "You can still arrive by" and "Leaves from" as a line of its own | Not found. The expected end says "around" | Decisions 23, 26, 30, 33, 37, 38 and 42 to 45 |
| COPY-13 | List every visible or spoken text that is not in `copy.md` | None in the app. Anything found goes to the designer. The page around the app is not part of this | B10 |

## 3. WCAG 2.2, levels A and AA

Run on every screen unless a check says otherwise. The short descriptions are ours; the W3C text decides.

| ID | Level | Steps | Expected result |
|---|---|---|---|
| WCAG-1.1.1 Non-text Content | A | Find every icon, image and badge in the accessibility tree | Meaningful ones have a text alternative, decorative ones are hidden. The step-free switch has only icons, so its spoken name carries the meaning. The number on a badge is read once |
| WCAG-1.3.1 Info and Relationships | A | Inspect headings, the list of journeys, groups, form labels, and the labels "New", "Original" and "Original trip" | The structure that can be seen is also in the markup. Each journey is one item, and each label belongs to its trip |
| WCAG-1.3.2 Meaningful Sequence | A | Read each screen in the order of the accessibility tree | Disruption first, then the filter, then the journeys in order of arrival. Each status follows its own journey. Each fact is read once |
| WCAG-1.3.3 Sensory Characteristics | A | Read all instructions | None relies only on shape, color, size, position or sound |
| WCAG-1.3.4 Orientation | AA | Turn the screen to landscape in the main flow | It works in both orientations |
| WCAG-1.4.1 Use of Color | A | View statuses, links, the selected tab and both switches in grayscale | Color is never the only signal |
| WCAG-1.4.3 Contrast (Minimum) | AA | Measure all text against its real background, in each theme offered | 4.5:1, or 3:1 for large text. Badges and the header count too |
| WCAG-1.4.4 Resize Text | AA | Large text, every screen and sheet | Nothing is cut off, overlaps or stops working. Sheets scroll and the tab bar grows |
| WCAG-1.4.5 Images of Text | AA | Inspect images and graphics | Text is real text |
| WCAG-1.4.10 Reflow | AA | Narrow, every screen and sheet | No sideways scrolling, nothing missing. Only a graphic that needs two dimensions is exempt |
| WCAG-1.4.11 Non-text Contrast | AA | Measure control borders, icons, both sides of the step-free switch, focus indicators and badges | 3:1 against the colors next to them |
| WCAG-1.4.12 Text Spacing | AA | Set line height 1.5, paragraph spacing 2, letter spacing 0.12 and word spacing 0.16 times the font size | Nothing is cut off or lost |
| WCAG-1.4.13 Content on Hover or Focus | AA | Hover and focus every control | If something appears, it can be dismissed and hovered, and it stays. If nothing does: not applicable |
| WCAG-2.1.1 Keyboard | A | Keyboard, all three flows: open, filter, choose, confirm, switch back, check again | Everything can be done |
| WCAG-2.1.2 No Keyboard Trap | A | Keyboard: enter and leave each screen and each step that opens on top | Focus can always leave, or a standard key closes the step |
| WCAG-2.1.4 Character Key Shortcuts | A | Press letters, numbers and symbols outside text fields | Nothing happens. If there is a shortcut, it can be turned off or changed |
| WCAG-2.2.1 Timing Adjustable | A | Look for time limits, including messages that disappear. Wait on each confirmation step | None set by the app. A departure time is a real-time event and exempt |
| WCAG-2.2.2 Pause, Stop, Hide | A | Flow 2 and any loading: watch for more than 5 seconds | Movement stops within 5 seconds or can be stopped. Automatic updates can be paused or controlled, or are essential, with the reason written down |
| WCAG-2.3.1 Three Flashes or Below Threshold | A | Watch every transition and loading state | Nothing flashes more than three times in one second |
| WCAG-2.4.1 Bypass Blocks | A | Keyboard and accessibility tree: get past repeated content | A mechanism exists, such as headings, landmarks or a skip link |
| WCAG-2.4.2 Page Titled | A | Read the document title on every screen | It describes the screen and changes with it |
| WCAG-2.4.3 Focus Order | A | Keyboard, all flows. Note where focus goes when a sheet opens and closes | The order follows the screen. Focus enters the sheet, and "Go back" returns it to the same journey. After a switch it goes to a sensible place on Home. The same counts after the back button, and after a tap as well as a key |
| WCAG-2.4.4 Link Purpose (In Context) | A | Read the name and context of every link, such as "See details" and "Open Tickets" | The purpose is clear |
| WCAG-2.4.5 Multiple Ways | AA | Find each screen in two ways. Steps in the switching process are exempt | At least two ways to each screen that is not a step, such as the alert and the trip. A single way is accepted, because this is one app (decision 39). Notifications is gone, so this is now only Account |
| WCAG-2.4.6 Headings and Labels | AA | Read all headings and labels | They describe the content or purpose. "Switch trip", "Switch anyway" and "Switch back" can be told apart |
| WCAG-2.4.7 Focus Visible | AA | Keyboard, all controls | The focus indicator can always be seen |
| WCAG-2.4.11 Focus Not Obscured (Minimum) | AA | Keyboard at Phone, Narrow and Large text. Watch the tab bar, headers, banners and fixed buttons | The focused control is never fully hidden |
| WCAG-2.5.1 Pointer Gestures | A | Look for swipes and multi-finger gestures, such as swiping a step closed | Each has a simple tap that does the same |
| WCAG-2.5.2 Pointer Cancellation | A | Press each type of control, move away and release | Nothing happens, or it can be undone. Most important for "Switch trip" |
| WCAG-2.5.3 Label in Name | A | Compare the visible label of each control with its accessible name, including journeys | The name contains the visible text. The spoken name of a journey is accepted (decision 39) |
| WCAG-2.5.7 Dragging Movements | AA | Look for anything that is dragged, such as a sheet or pull to refresh | A tap does the same |
| WCAG-2.5.8 Target Size (Minimum) | AA | Measure every target | At least 24 × 24 CSS px, or enough spacing. Another exception must be named. Targets under the project's own 44 × 44 are listed too, but do not fail WCAG |
| WCAG-3.1.1 Language of Page | A | Read the page language in the markup | It is set and matches the text |
| WCAG-3.2.1 On Focus | A | Keyboard: focus every control | Focus alone never opens or changes a screen |
| WCAG-3.2.2 On Input | A | Change the filter | The list updates in place. No other screen opens and focus stays |
| WCAG-3.2.3 Consistent Navigation | AA | Compare the tabs on all screens | Same order everywhere |
| WCAG-3.2.4 Consistent Identification | AA | Compare controls that do the same thing, such as "Switch back" and "See other journeys" | Same name and icon everywhere |
| WCAG-3.3.1 Error Identification | A | Leave or fill in wrongly any field, including on Plan | The field and the error are named in text. If the app has no fields that can be wrong: not applicable |
| WCAG-3.3.2 Labels or Instructions | A | Inspect the filter and any field on Plan | Each has a label. The choices are explained. The step-free switch has no visible words: judge whether its icons are a sufficient label, and record the reason |
| WCAG-3.3.3 Error Suggestion | AA | Same as 3.3.1 | A known correction is suggested. If no input can be wrong: not applicable |
| WCAG-3.3.4 Error Prevention (Legal, Financial, Data) | AA | Switch, and switch back | A switch changes the rider's stored trip. It can be reviewed first or undone after |
| WCAG-3.3.7 Redundant Entry | A | Flows 1 and 2: "Plan a different trip" | The start and destination are filled in |
| WCAG-4.1.2 Name, Role, Value | A | Inspect every control in the accessibility tree: tabs, journeys, filter, sheets | Name, role and state are correct and change with the control |
| WCAG-4.1.3 Status Messages | AA | Use "Check again", turn the filter on and off, switch, and switch back | Each result is a status message in the accessibility tree and focus stays, unless a sheet or screen opens |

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

| ID | Steps | Expected result | Source |
|---|---|---|---|
| RUN-1 | Go through the finished app once and look for media, sound, sign-in, personal fields, motion control, help options and a second language | None. If one is found, its criterion moves to the checks | The table above |
| RUN-2 | Phone and Computer: each of the three flows from start to end, then every other way out | Each flow can be finished without help. No screen is broken, empty or a dead end. On a computer, nothing on the first screen is cut off without a way to reach it | Decisions 34 and 41 |
| RUN-3 | Reduced motion, all three flows | Movement is removed or replaced by a simple change. Nothing is lost. Not a WCAG A or AA criterion | Quality check brief |
| RUN-4 | Run an automated accessibility scan on every screen and sheet, at Phone, Narrow and Large text | No violations. Results marked "needs review" are checked by hand | B6 |
| RUN-5 | Read every screen, the page title and the published files for names of real companies and people | Only invented names | Decision 4 |
| RUN-6 | Look at the colors, buttons and icons on every screen | No yellow. The main button is blue, at most one on a screen or sheet. Text, times and arrows in the content are black or grey. The step-free switch is the only control with icons and no words | Decisions 28 to 31 |
| RUN-7 | Click where nothing can be clicked, on a few screens, with and without reduced motion | What can be clicked shows for a moment, and only that. It does not block the next click, move focus or reach the screen reader | Decision 32 |
| RUN-8 | In Chromium and WebKit: use the browser's back button on every screen, with a sheet open, and after a switch | It opens the previous screen. An open sheet closes first, and nothing is switched. It leaves the prototype only from the first screen | First look, point 11 |
| RUN-9 | In Chromium and WebKit: click twice on the alert, on a journey and on each button, at different speeds. Then press two different controls shortly after each other | The second click does nothing on the screen that has just opened. A press on something else still works | First look, point 9 |

## 5. For a person

An agent cannot do these. The designer does them on a real iPhone. Until then the report says "not checked".

| ID | Steps | Expected result | Source |
|---|---|---|---|
| HUMAN-1 | VoiceOver on an iPhone, eyes closed: flow 1, from the message on Home to the new trip and back | The rider learns what happened, compares journeys, switches, hears the confirmation and can switch back | B6, 1.3.2, 2.4.3, 4.1.2 |
| HUMAN-2 | VoiceOver: "Check again" in flow 2, and the filter in flow 1 | Each change is spoken once, and reading does not jump. The filter is heard as a switch named "Step-free only" | Rule 7, 4.1.3, decision 30 |
| HUMAN-3 | VoiceOver: open and close the check sheet, the sheet for a pass that is not valid, and both sheets for switching back | VoiceOver stays inside the sheet, then returns to a sensible place | 2.4.3, 4.1.2 |
| HUMAN-4 | iPhone with the largest accessibility text sizes, flow 1 | Note what happens to the text. The 200% check in a browser does not prove this | 1.4.4 |
| HUMAN-5 | A real push on the lock screen | Title and body can be read, and tapping opens the disruption screen. If the prototype only imitates push, this stays "not checked" | S1 |
| HUMAN-6 | Safari on an iPhone: swipe back from the left edge on the disruption screen, on Plan and with a sheet open | One swipe goes back one screen, once. An open sheet closes and nothing is switched | First look, point 11 |

## 6. Android

The Android version is the same app with a second style. What cannot differ is not checked again: the rules, the order of the journeys and the data. The numbers are in dp, which are CSS px in the prototype. "Google" means [Material Design 3](https://m3.material.io/).

| ID | Steps | Expected result | Source |
|---|---|---|---|
| AND-1 | Each of the three flows from start to end, then every other way out | Each flow can be finished. No screen is broken, empty or a dead end, and the browser reports no errors | REQ-B7, RUN-2 |
| AND-2 | Compare every visible and spoken text with the iPhone version | Same words in the same order. Only the first line of the alert may differ | COPY-1 to COPY-13, [visual direction](visual-direction.md) |
| AND-3 | Measure the font, size and weight of every text | Roboto. Every text has one of Google's sizes (decision 53). Titles of pages 22, title of the disruption 28, times 24, buttons 16, small buttons 14. Titles and buttons are medium. The clock of the lock screen and "Flows" are not part of the app | Google: [type scale](https://m3.material.io/styles/typography/type-scale-tokens) |
| AND-4 | Look at the header with a back button | The bar is 64 high. An arrow of 24 without a visible word, with the spoken name "Home" | Google: [app bars](https://m3.material.io/components/app-bars/specs), 4.1.2 |
| AND-5 | Look at the tabs, and open each one | 64 high, icons 24, and a pill of 56 × 32 behind the icon of the open tab only | Google: [navigation bar](https://m3.material.io/components/navigation-bar/specs) |
| AND-6 | Measure the buttons. Put the mouse over them, then hold them down | 56 high, small ones 40 with a touch area of 48. The color of the text covers the button by 8%, then 10% | Google: [buttons](https://m3.material.io/components/buttons/specs), [state layers](https://m3.material.io/foundations/interaction/states/state-layers) |
| AND-7 | Measure corners and fields | Cards 12, sheet 28, fields 4. Fields are 56 high | Google: [cards](https://m3.material.io/components/cards/specs), [text fields](https://m3.material.io/components/text-fields/specs) |
| AND-8 | Open every kind of sheet, also on short screens and at Large text | At least 72 free above it. All of it can be reached by scrolling. It closes with "Go back" and with a tap beside it | Google: [bottom sheets](https://m3.material.io/components/bottom-sheets/specs) |
| AND-9 | Measure every control in the app, in four sizes | At least 48 × 48, with 8 or more between cards and buttons. Tabs touch each other, as in Google's own bar | [Google: touch target size](https://support.google.com/accessibility/android/answer/7101858) |
| AND-10 | Look at the alert, on a phone and on a computer | Round app icon, then "NextLine · now", then title and text, below the clock. On a computer, a frame 412 wide with camera, signal, battery and gesture line | S1-1, Coordinator |
| AND-11 | In both engines: the browser's back button on every screen, with a sheet open, and after a switch | An open sheet closes first and nothing is switched. Then the previous screen opens | RUN-8, [Google: predictive back](https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back) |
| AND-12 | In both engines: contrast of text, icons and controls, also under the mouse, held down, and under a finger | Text 4.5:1, large text, icons and controls 3:1 | 1.4.3, 1.4.11 |
| AND-13 | 320 wide, Large text, both together, landscape, wider text spacing, short screens | Nothing is cut off, covers something else or scrolls sideways | 1.3.4, 1.4.4, 1.4.10, 1.4.12 |
| AND-14 | Keyboard: all three flows | Everything can be used, in a sensible order. The focus can be seen, is never hidden and never lost | 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11 |
| AND-15 | Read the accessibility tree of every screen and sheet, and the status messages | Headings, names and roles are right. An open sheet is the only thing that can be reached. The switch is spoken | 1.3.1, 4.1.2, 4.1.3 |
| AND-16 | Reduced motion, all three flows | Pages and sheets appear without movement | RUN-3 |
| AND-17 | Automated scan on every screen and sheet, at 390 wide, Narrow and Large text | No violations | RUN-4 |
| AND-18 | Press a button, move away and let go. Click twice on the alert, a journey and each button | Moving away cancels. The second click does nothing on the new screen | 2.5.2, RUN-9 |
| AND-19 | All flows in the three windows of a computer | Every button can be reached. At 1453 × 843 no button is cut off | RUN-2 |
| AND-20 | Use the switch between iPhone and Android beside the phone | It changes the version and keeps the flow. The chosen side is marked, also for a screen reader | Coordinator |
| AND-21 | Look at the colors, buttons and icons, and at what tells states apart | As in RUN-6 and 1.4.1. The open tab is not marked by color alone | RUN-6, 1.4.1 |

**For a person with an Android phone**

| ID | Steps | Expected result | Source |
|---|---|---|---|
| AND-22 | TalkBack, eyes closed: flow 1 to the new trip and back, "Check again" in flow 2, and every sheet | As in HUMAN-1 to HUMAN-3. The arrow is read as "Home" and "button" | B6 |
| AND-23 | The largest font size of the phone, then also the largest display size, flow 1 | Text grows up to 200% and nothing is cut off | [Google: font scaling in Android 14](https://developer.android.com/about/versions/14/features) |
| AND-24 | Chrome on Android: the back gesture from both edges, and the back button with three-button navigation. On the disruption screen, on Plan and with a sheet open | One gesture goes back one screen. An open sheet closes first and nothing is switched | Predictive back |
| AND-25 | A real push on the lock screen | Title and body can be read, and tapping opens the disruption screen. If the prototype only imitates push, this stays "not checked" | HUMAN-5 |

## Not in the prototype

These checks are for states that `flows.md` leaves out, and for the wider version of some checks above, marked "(all states)". They stay here for engineers. They are not run and not counted.

| ID | Steps | Expected result | Source |
|---|---|---|---|
| S1-5 | The best journey arrives as planned | Alert starts with `alert.can.same` | S1 |
| S1-6 | The best journey arrives earlier | Alert starts with `alert.can.earlier` | S1 |
| S1-7 | Journeys could not load when the alert is sent | Alert starts with `error.title` and gives no arrival time | S1, S23 |
| S1-8 | The ticket covers only a later train that depends on the disrupted line | `alert.new.body.later-train`: it names the train and gives no arrival time | S1, answer 7 |
| S1-9 | Read the screen reader name of a journey that arrives as planned, and of one that arrives earlier | They start with `sr.journey.same` and `sr.journey.earlier`, then repeat the visible facts | S1 |
| S1-10 | One journey uses a bus without a low floor. Filter off, then on | Off: `journey.access.bus-steps`, not "not confirmed". On: the journey is hidden and counted as hidden | S1, S12 |
| S2-1 | Trip leaves in more than 60 minutes | Home banner, no push | S2 |
| S2-2 | S2: switch trips, then let the time reach 60 minutes before the original departure | No push about the original trip | S2, answer 5 |
| S2-3 | S2: the disruption ends before 60 minutes | No push about the new disruption follows | S2 |
| S2-4 | S1 to S5: open the record of alerts in the alert history | S1: `trip.log.sent`. S2, S3 and S5: `trip.log.in-app`. In S2, `trip.log.sent` replaces it when the push goes out. S4: `trip.log.off` with `home.trip.alerts-off.action` beside it, which opens the setting | S1 to S5, decision 45 |
| S3-2 | Open the alert settings. Read the choices, change one, leave and come back | Push, in-app only and off, each with its explanation. One is chosen, and the choice is kept | S3, S4 |
| S4-1 | Choose off, then start flow 1 | The flow starts on Home without a message. The trip says "Disrupted" and has "See other journeys" | S4 |
| S4-2 | S4: use "See other journeys" | The disruption screen opens and works as in flow 1 | S4 |
| S4-3 | Choose off, then start flows 2 and 3 | No alert and no message. Flow 2: the trip is marked "Disrupted". Flow 3: the trip is not marked any more. After a switch, "Switch back" is still there | S4, B8 |
| S5-1 | Push chosen, phone permission denied. Trigger the disruption | Banner in the app, no push. The setting shows `settings.blocked.title`, the body and "Open phone settings" | S5 |
| S5-2 | S5 with no journeys | The screen says `wait.no-push`. It does not promise an alert | S5, S6 |
| S6-2 | S6: use "Check again" twice, with still no result | Something shows that the check ran. "Last checked" has the new time | S6 |
| S7-1 | From S6, the planner finds a journey the ticket does not cover | New alert with `alert.found.title` and `alert.found.body`. The normal list replaces the empty state | S7 |
| S7-2 | Same, the ticket is valid | `alert.found.body.valid` | S7 |
| S7-3 | Same, the ticket could not be checked | `alert.found.body.unknown` | S7 |
| S7-4 | Same, the journey depends on the disrupted line | `alert.found.title` with `alert.new.body.later-train`. No arrival time | S7, answer 7 |
| S8-1 | Not switched. Move the expected end by 5 minutes, then by 4 | 5: new alert, and the new time beside the earlier one. 4: no new alert | S8, answer 5 |
| S8-2 | Move the expected end so that a listed later train no longer fits | That train is removed. The change is announced | S8 |
| S8-3 | Move the expected end to an earlier time by 5 minutes or more | The same alert, with the earlier time | S8 |
| S8-4 | Switched. Move the expected end by 45 minutes, without affecting the new trip | No alert | S8, answer 5 |
| S8-5 | The expected end moves and there are no journeys | `alert.told`, then `alert.can.none`. No "See other ways" | S8 |
| S9-1 | No expected end in the record | `screen.now.unknown`. No later train on the disrupted line is offered | S9, answer 3 |
| S9-2 | The expected end makes no sense, such as before the start | Same as S9-1. The false time is not shown | S9 |
| S9-3 | Let the expected end pass without an update | `screen.now.passed`. The word "ended" appears nowhere | S9, answer 2 |
| S9-4 | New alert without an expected end, then one sent after it has passed | `alert.end.unknown`, then `alert.end.passed`. Without an end time, the screen also has `line.affected` | S9 |
| S9-5 | No end time was given. The record now gives one. Repeat after a switch | `alert.end-moved.title`, then `alert.can.see` or the sentence for no journeys. Not "We told you". No alert after a switch | S9, answer 10 |
| S9-6 | The record withdraws the end time, then gives a new one. Repeat after a switch | `alert.end-withdrawn.title` and `alert.end-withdrawn.body`. Later trains on that line leave the list. The new time then counts as given for the first time, as in S9-5. No alerts after a switch | S9, answers 3 and 10 |
| S10-3 | Journeys exist, but the ticket covers none. Read the new alert | `alert.can.ticket.not-valid`, no arrival time | S10, answer 4 |
| S11-1 | Ticketing does not answer. Choose the journey | `journey.ticket.unknown` in the list and `confirm.ticket.unknown` before switching. Never "valid" | S11 |
| S11-2 | No journey is known to be covered and one could not be checked. Read the new alert | `alert.can.ticket.unknown`, no arrival time | S11, answer 4 |
| S12-3 | One journey hidden, then two | `sr.filter` with the right numbers, only read aloud | S12, decision 37 |
| S12-4 | Exactly one journey shown. Read the status message | `sr.filter.one` | S12 |
| S12-5 | Turn on "Step-free only" in the alert settings. Then trigger S1 with stairs on the earliest journey | The first alert names the arrival of a step-free journey. The switch on the disruption screen is on. Changing it in one place changes both | S12 |
| ANS-11 | S3 with a badge: open Plan, Tickets and Account, then Home | The badge stays until Home opens, then clears. The banner stays | Answer 11 |
| S13-1 | The filter leaves none | `filter.none`, last check, what happens next, "Check again" and "Show all journeys" | S13 |
| S13-2 | S13: "Show all journeys" | The full list returns and the filter control shows that it is off | S13 |
| S13-3 | S13 when a new alert is sent | `alert.can.none.step-free`, no arrival time and no mention of step-free access | S13, answers 4 and 13 |
| S14-1 | No access data for one journey, filter off, then on | Off: `journey.access.unknown`. On: the journey is hidden and counted as hidden | S14 |
| S15-1 | List open. Let a journey's departure time pass | It stays in place, says `journey.late` and cannot be chosen by touch or keyboard | S15 |
| S15-2 | List open. A journey becomes disrupted | It stays in place, says `journey.disrupted` and cannot be chosen | S15 |
| S15-3 | The departure time passes on the confirmation step | `confirm.late.title` and "See other journeys". The switch does not happen | S15 |
| S15-4 | The journey is disrupted on the confirmation step | `confirm.disrupted.title`. The switch does not happen | S15 |
| S17-2 | Same, with no expected end, then with one that has passed | `back.early.body.unknown`, then `back.early.body.passed` | S17 |
| S18-1 | The new trip is disrupted by a second record | Alert with `alert.again.title` and `alert.again.body`, and a new list | S18 |
| S18-2 | The new trip is a later train on the first line. Move the expected end past its departure | The same alert as S18-1, for the first line | S18 |
| S18-3 | From S18, switch again | The first trip is still the original, not the second one | S18, rule 3 |
| S18-4 | S18 with no journeys, then one is found | First: `alert.again.title`, `alert.can.none`, `line.affected` and the reason. Then `alert.found.title` with the body for the ticket | S18, answer 8 |
| S21-1 | Not switched, departure time passed. The end is confirmed | `alert.ended-late.body` and `ended.late`. "See later journeys" opens later journeys | S21 |
| S21-2 | Switched, departure time passed. The end is confirmed | `alert.ended-late.switched` and `ended.late.switched`. The new trip stays. The original cannot be chosen. "See later journeys" is offered | S21 |
| S22-1 | Disruption screen open. Go offline | `offline.title` and `offline.body` with the time of the last information. Switching is not possible | S22 |
| S22-2 | Return online | The message goes away, the information is current and switching works | S22 |
| S22-3 | Online, but the disruption service does not answer | Home says `home.unchecked` with a time and offers "Try again". Nothing says that there are no disruptions | S22 |
| S23-1 | The planner fails, then times out | `error.title`, `error.body` and "Try again" in both cases. It does not say that there are no journeys | S23 |
| S23-2 | "Try again" with the planner working | The list appears | S23 |
| S24-1 | Confirm a switch and let the request fail | `confirm.failed.title` and `confirm.failed.body`. The trip is still the old one on every screen | S24 |
| S24-2 | "Try again" with the request working. Repeat and choose "Go back" | Try again: switched once. Back: nothing has changed | S24 |
| REQ-U4 | Use a disruption that touches none of the rider's trips | No push, banner, badge or "Disrupted" mark | U4 |
| REQ-U8 | Set the departure to 61, 60 and 59 minutes ahead. Then let the time run from 61 to 60 | 61: Home banner only. 60 and 59: push and banner. The push goes out when 60 is reached, once | U8 |
| ANS-2 | Let the clock pass the expected end and wait. Then send the confirming update | "Ended" appears only after the update | Answer 2 |
| ANS-3 | Compare the list with an expected end and without one | A later train on the disrupted line only in the first, with `journey.depends` | Answer 3 |
| ANS-4 | Give the earliest journey an invalid ticket and the second a valid one. Then make the second one not step-free and turn on the filter. Then leave only a later train that depends on the line | The alert names the earliest arrival that the ticket covers, that fits the filter and that does not depend on the line. If none does, it gives no arrival time | Answer 4 |
| ANS-5 | Not switched, then switched, trigger each event: first journey found after none, end moved by 5 minutes, end becomes known, end withdrawn, new trip disrupted, ended | Before a switch: one alert for each that applies. After a switch: only new trip disrupted, ended, and first journey found if the new trip is disrupted too | Answers 5, 8 and 10 |
| ANS-9 | Disrupt a trip that leaves after service ends for the night, a trip that was only searched for, and a planned trip today | Alert and banner only for the last one | Answer 9 |
| RULE-4 | Change the planner and ticketing data for one journey | The screen follows the data | Rule 4 |
| RULE-5 | Start with each of the three settings. Trigger alerts and go through the flow | The setting is never changed by the app | Rule 5 |
| RULE-8 | Let the situation change after an alert, then open the old alert | The current situation, not the one from the alert | Rule 8 |
| REQ-B1 (all states) | Open S1 once with a saved trip and once with a planned trip. Read the alert | Both trips get an alert. It says why, and what changes: the new arrival, the difference and the expected end | B1 |
| REQ-B2 (all states) | Open the disruption screen in S1, S10 and S11. Count the journeys and read each one | The disruption is described. There are never more than three journeys. Each has a time difference and a ticket status. All have the same size and the same facts, and none is recommended | B2, direction A |
| REQ-B4 (all states) | Compare S6, S13 and S23 | Three different messages: none exist yet, none is step-free, could not load. None is an empty screen | B4 |
| REQ-B5 (all states) | Compare S19, S20 and S21 | Each says that the disruption has ended and what that means for this trip | B5 |
| REQ-B8 (all states) | Trigger the same disruption with the setting on push, in-app only and off. Repeat with an update (S8) and an end (S19) | Push: push and in-app. In-app only: no push. Off: no push, banner or badge. The same holds for every later alert | B8 |
| REQ-B9 (all states) | Open journeys with each of the three ticket answers: S1, S10, S11 | The app repeats the answer it received. No answer is never shown as valid. The app gives no reason or rule of its own | B9 |
| S12-1 (all states) | Turn on "Step-free only" when other step-free journeys exist beyond the first three | Up to three journeys, all confirmed as step-free, including ones not shown before. The number hidden is shown | S12 |
| S12-2 (all states) | Close and reopen the app | The filter is still on. New alerts use it: the arrival time comes from a step-free journey | S12, answer 4 |
| S16-3 (all states) | Choose the later train that depends on the disrupted line. Look at the sheet, confirm, and look at the new trip. Repeat with a ticket that does not cover it | `journey.depends` is in the list, in the check sheet, in the ticket sheet and on the new trip | S10, S16 |
| S16-4 (all states) | Read the trip card after three switches: to a train that depends on the disrupted line, to a trip that is then disrupted too (S18), and to a trip after which the first disruption ends (S20, S21) | `home.trip.switched` in all three, and not `trip.switched` | S16, S18, S20, S21 |
| S3-1 (all states) | Setting on in-app only, Plan tab open. Trigger the disruption, then a second alert for another trip | Badge on the Home tab, named `sr.badge`, then `sr.badge.many`. A banner on Home. No push | S3 |
| RULE-3 (all states) | Go through every state without choosing anything. Then switch, and open the saved trip | The app never switches by itself. The saved trip is unchanged | Rule 3 |
| ANS-6 (all states) | Look for "Switch back" in every state after a switch. Use it | Available in S16, S18 and S20. The warning comes first if the original is still disrupted | Answer 6 |
| ANS-13 (all states) | Filter on. Read every push and banner in S1 to S3, S7 to S9, S13 and S18 | None mentions step-free access, stairs or low floors. The disruption screen does say "step-free" | Answer 13 |
| RULE-2 (all states) | S1: read the arrival times in order. Then remove the expected end | Earliest arrival first, whatever the ticket or step-free status. One place is for the later train, and it goes when there is no expected end | Rule 2, answer 3 |
| RULE-7 (all states) | Keep focus on a control while S7, S8 and S15 happen | Focus does not move or disappear. A status message is present in the accessibility tree | Rule 7 |
| RULE-9 (all states) | Read the Home banner in every state that has one | `screen.source` in S1, S2, S3, S5, S6, S8 and S18, with the issuer and times of that disruption. Not in S7, and not after the end. The rule does not list S9: write down what the banner shows there | Rule 9 |
| COPY-10 | Same for the alert settings, section 10 | Same. `filter.label` and `filter.help` are not in the settings any more | S3, S4 |
| COPY-1 (all states) | Compare all text of the alerts with section 1 of the copy, including the table "The whole alert" | Same words, order and punctuation. No alert body is longer than 120 characters | S1, S6 to S9, S18 to S21 |
| RUN-2 (all states) | Phone, all 24 states in a row | Every state can be reached and no screen is broken, empty or a dead end | S1 to S24 |
| HUMAN-2 (all states) | VoiceOver: S7, S8, S12 and S15 while the screen is open | Each change is spoken once, and reading does not jump | Rule 7, 4.1.3 |
| HUMAN-3 (all states) | VoiceOver: open and close the confirmation, S17 and S24 | VoiceOver stays inside the step, then returns to a sensible place | 2.4.3, 4.1.2 |
| HUMAN-5 (all states) | A real push on the lock screen, and push blocked in the phone's settings | Title and body can be read, and tapping opens the current situation. If the prototype only imitates push, this stays "not checked" | S1, S5, rule 8 |
| WCAG-4.1.3 (all states) | Trigger S7, S8, S12, S13, S15, S16, S22, S23, S24 and "Check again" | Each result is a status message in the accessibility tree and focus stays, unless a new step opens | 4.1.3 |

## Not covered

- X1 to X10 are notes in the state matrix, so they have no checks.
- Real data from the disruption, planner and ticketing systems. The prototype uses invented examples.
- Whether riders understand the words and choose well. That needs a test with riders.
