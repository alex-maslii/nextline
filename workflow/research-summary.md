# Research summary

**Base:** 44 survey rows, 42 usable after removing two duplicates (R043 = R016, R044 = R030). R022 gave contradictory trust answers and is excluded from trust figures only. Small, self-selected, in-app sample: read as direction, not proof.

| # | Insight | Evidence | Design response |
|---|---|---|---|
| 1 | Being told is not enough | 26 of 42 did not know what to do; 18 of 42 were not told in time. Of 9 riders told in time, only one also knew what to do, and this rider's answers contradict each other. Support is mostly asked what to do next | Alert opens straight to alternatives |
| 2 | Ticket validity decides the choice | 33 of 42 rated it 4 or 5, none 1 or 2; R4, R008 | Validity on every option before switching; "Couldn't check" when unknown |
| 3 | No single alternative wins | Later departure 14, other line 12, bus 10, voucher 6 | Mixed options; reserve a slot for a later departure |
| 4 | Commuters trust the app's suggestions least | 27 of 41 trust overall, 8 of 18 daily commuters; R1, R027 want source and time | Show options and sources instead of choosing for the rider |
| 5 | Alerts must be early, personal and separate from marketing | R1, R019; R5, R003; R3, R011; push chosen by 25 of 42 | Per-trip alerts with their own setting |
| 6 | Step-free access can rule an option out | R2, R005, R040. Few voices, high consequence | Status on every option and a "Step-free only" toggle |
| 7 | Riders want the end time and a way back | R6, R014, R023; support sessions | Estimated end, service-restored alert, switch back |

## Every need, and where the product covers it

Checked again on December 26 from the raw survey, before reading this page. The reviewer had already seen the AI error log, which mentions R022, so the check was not fully blind. 19 needs: 16 covered, 3 left out on purpose, none missing. Five of the 16 were only partly covered until December 26. Their fixes are now in the approved documents (decision 21).

"Covered" means that the approved documents describe it. The prototype shows the three main flows. No rider has tested it yet. S numbers are in the [state matrix](state-matrix.md). R1 to R6 are interviews, R001 to R044 are survey answers.

| # | Riders need to | Evidence | Where | Status |
|---|---|---|---|---|
| 1 | Hear about it early enough | 18 of 42 did not; R019, R1 | S1, S2 | Covered. The 60 minutes are a guess to test |
| 2 | Know what to do next | 26 of 42 did not; support sessions | S1, S6 | Covered |
| 3 | Hear only about their own trip | R003, R5 | S1, alert settings | Covered |
| 4 | Know if their ticket is valid | 33 of 42 rated it 4 or 5; R008, R4 | S10, S11 | Covered. The look makes it larger |
| 5 | Know the expected end time | R014, R6 | S1, S8, S9 | Covered |
| 6 | See who issued the alert, and when | R027, R1 | S1, rule 9 | Covered since December 26. The Home banner says it too. Push has no room for it |
| 7 | Know if a bus is low-floor | R005, R2 | S1, S12, S14 | Covered since December 26. New text: "Bus without a low floor" |
| 8 | Get step-free journeys only | R040, R2 | S12, S13, alert settings | Covered since December 26. The switch is also in the alert settings, so the first alert can follow it |
| 9 | Keep disruption alerts apart from marketing | R011, R3 | Alert settings, S4 | Covered |
| 10 | Go back to the original trip | R023, support sessions | S16, S17, S19 to S21 | Covered |
| 11 | Stay on their own line | R030, R6; 14 of 42 want a later departure first | S1, one place kept for a later train | Covered when an end time is known |
| 12 | Choose between different kinds of journey | Later departure 14, other line 12, bus 10 | S1 | Covered |
| 13 | Work it out themselves | 6 of 41 prefer it, 5 of them daily commuters; 14 of 41 did not rate trust 4 or 5 | S1, S6 | Covered since December 26. "Plan a different trip" is also below the journeys |
| 14 | Choose push or in-app alerts | Push 25, in-app only 8 | S3 to S5 | Covered |
| 15 | Know where journey times come from | R1 | S1 | Covered |
| 16 | Prove whether they were alerted | Support sessions | S2 to S5 | Covered in the notes for engineers: an alert history says when the alert was sent, or that no push was sent. Until December 29, it was on Home (decision 45) |
| 17 | Get alerts by email or SMS | 9 of 42 (email 6, SMS 3) | | Left out |
| 18 | Get a taxi or rideshare voucher | 6 of 42 want it first | | Left out |
| 19 | Get refunds in the app | R033; support sessions | | Left out |

**Which of the five fixes matter most.** First the low floor (7) and step-free (8): without them, we can send riders to a journey they cannot board. Then the issuer (6) and the record of the alert (16). Planning their own trip (13) has the least evidence and cost the least to add.

### Left out on purpose

- **Email and SMS:** the brief has three alert settings, and neither of these two is among them.
- **Vouchers:** the brief offers other lines, replacement buses and later departures, and no system in it supplies vouchers.
- **Refunds:** they belong to the ticketing team and its own system, which the app does not control.

### What the second look added

- **Trust falls with use.** 8 of 10 occasional riders, 11 of 13 who travel a few times a week and 8 of 18 daily commuters rated trust 4 or 5. Among riders with 10 or more trips a week, it is 4 of 13.
- **Most riders still want help.** 23 of 41 disagree that they would rather work it out themselves; 6 agree.
- **Hearing too late:** 10 of 19 daily commuters and 5 of 10 occasional riders, but only 3 of 13 who travel a few times a week.
- **Phones:** more iPhone riders trust suggestions (17 of 22, Android 10 of 19), but more of the Android riders commute daily. Among daily commuters, it is 4 of 7 and 4 of 11. These groups are too small to design for. Android itself is not small: 19 of 42 use it. The prototype therefore shows both phones, and the engineering notes say what differs on Android.

**Counts.** All earlier figures were right. This check left R022 out everywhere, because its answers contradict each other. That gives 41 riders instead of 42 and explains every difference: ticket 32 instead of 33, later departure 13 instead of 14, email 5 instead of 6. The tables here keep 42, with 41 for trust and for working it out themselves.

## Two-run comparison
A fresh agent analyzed the pack without seeing the first result. It excluded R022 from all figures (n = 41); the main run excluded it from trust only (n = 42). Every difference in the counts comes from that one choice. No insight changes. We keep n = 42 and disclose it.

The blind run added two points: the told-in-time finding in insight 1, and that a "best route" flow suits daily commuters least.

## Do not claim
- "Most riders were not told in time": it is 18 of 42.
- "Later departure is the favorite": it leads by two responses.
- "Riders trust the app": not a majority among daily commuters.
- That segment differences are proven: groups are 19, 13 and 10.
- That survey comments confirm interviews independently: several echo each other.

## The pack cannot answer
How early is early enough; how reliable end times and validity data are; how many riders have notifications off or save trips; how common access needs are; what non-users think.
