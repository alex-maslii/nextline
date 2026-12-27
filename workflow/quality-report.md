# Quality report

Second full run of the [quality checklist](quality-checklist.md), on December 27, 2026. Tested version: commit `68474da`, the four main flows, iPhone version.

| Result | Checks |
|---|---|
| Passed | 114 |
| Failed | 4 |
| Accepted by the designer | 2 |
| Not applicable | 3 |
| Not checked | 6 |
| **Total** | **129** |

All four flows can be finished with touch and with the keyboard alone. The four failures come from three problems. The first two are new to this report: focus is still lost in some cases that the first run did not try, and some taps are ignored for about a second.

## Failures

### 1. Focus is still lost in two cases

**Check:** WCAG-2.4.3 Focus Order (A). **Severity: medium.**

**A. In WebKit, the engine of Safari, after a tap or click on a sheet**

| Flow | Steps, by tap or click | Where focus goes |
|---|---|---|
| 1 | Switch to a journey, "Switch back", "Switch back anyway" | Nowhere |
| 3 | "Keep my new trip", then "Switch back" on Home, "Switch back" | Nowhere |
| 1 | Open a journey, "Go back" | Nowhere |
| 1 | Switch to a journey, "Switch back", "Keep my new trip" | Nowhere |

- **Expected:** after switching back, the title of Home. After "Go back" or "Keep my new trip", the control that opened the sheet.
- **What works:** the same steps with the keyboard, everything in Chromium, and sheets that lead to another screen, such as "Switch trip".

**B. After the browser's back button, in both engines**

- **Steps:** flow 1, open "Plan a different trip" or "Open Tickets", or the "Home" link on the disruption screen. Then go back in the browser.
- **Actual:** focus is nowhere. The next press of Tab goes to the tab bar and skips the content of the screen.
- **Expected:** the title of the screen, or the control that was used before.

**For a rider:** keyboard users have to find their place again in case B. Case A matters if VoiceOver on an iPhone behaves like a tap. That is not checked, so HUMAN-1 and HUMAN-3 should look at it.

**Repeated:** both cases, twice.

### 2. Some taps are ignored for about a second

**Check:** RUN-9. **Severity: medium.** It happens in the main step of flow 2.

| First | Then, 0.6 to 0.9 seconds later | Result |
|---|---|---|
| "Check again" | A journey, or "Plan a different trip" | Nothing happens |
| "Check again" | The Plan tab, after 0.9 seconds | Nothing happens |
| Close a sheet by tapping beside it | "Home", or another journey | Nothing happens |

- **Expected:** only the second click of a double click is ignored. A tap on something else works.
- **What works:** the same taps after 1.3 seconds, and a second tap. After "Go back", "Switch trip" and the alert, a quick tap works too.
- **For a rider:** the journeys appear, the rider taps one, and nothing happens. It looks broken for a moment.
- **Repeated:** every row twice, in Chromium and WebKit, with the same result.

### 3. One text is not in the approved copy

**Check:** COPY-13. **Severity: low.**

- **Steps:** open the Plan or the Tickets tab.
- **Actual:** "This page is part of the existing app. It is not in this prototype."
- **Expected:** every text in the app is in `copy.md`.
- **For a rider:** none. The note is for people who try the prototype, and it helps them. The smallest fix is one line in `copy.md` that says so.
- **Screenshot:** [Plan](quality/plan.png).

### Failed because of the problems above

**REQ-B6** asks for every WCAG 2.2 A and AA check that applies to pass, unless the designer has accepted the finding. It fails until problem 1 is fixed or accepted.

## Accepted by the designer

Both are strict readings of WCAG. The reasons are in [decision 39](decision-log.md).

| Check | What stays | Reason |
|---|---|---|
| WCAG-2.5.3 Label in Name (A) | The spoken name of a journey has other words than the screen, for example "12 minutes later than planned" for "+12 min" ([screenshot](quality/disruption-screen.png)) | It has all the facts, as a sentence that is easier to follow. Engineers can give voice control names of its own in an iPhone app |
| WCAG-2.4.5 Multiple Ways (AA) | Only one way to Notifications, unless alerts are off | For software, W3C applies this only to a set of programs, and this is one app |

## The first run

The first run tested `a5dc667` with 126 checks: 112 passed and 6 failed.

| Failed then | Now |
|---|---|
| Focus was lost after "Switch back anyway", "Check again", "Plan a different trip" and "Open Tickets" (WCAG-2.4.3, RULE-7) | Fixed, except "Switch back anyway" by tap in WebKit. RULE-7 passes. See problem 1 |
| Every screen had the same page title (WCAG-2.4.2) | Fixed. Each screen of the app has its own title |
| The spoken name of a journey (WCAG-2.5.3) and the single way to Notifications (WCAG-2.4.5) | Accepted |
| REQ-B6, because of the others | Still fails, because of problem 1 |

The observations about the old alert time, the missing destination, the missing times at the end and the focus ring in the settings are also solved.

## Not checked

| Check | Reason |
|---|---|
| HUMAN-1, HUMAN-2, HUMAN-3 | VoiceOver needs a person with an iPhone |
| HUMAN-4 | The largest iPhone text sizes need a real phone |
| HUMAN-5 | The prototype only imitates the lock screen, so there is no real push |
| HUMAN-6 | The swipe back of Safari itself needs a real iPhone |

**About the swipe back:** a drag from the left edge, imitated with a mouse, goes back from Notifications in both engines. On the disruption screen, on Plan and with a sheet open, it does nothing. Safari has its own swipe as well. On Notifications, the two could act together and go back twice, so look there first.

Limits inside checks that passed:

- **COPY-7:** `confirm.kept.tonight` is for trips after midnight. No flow shows it.
- **Browsers:** every check ran in Chromium. In WebKit I ran the back button, the double click, the sheets and the changed screens. Nothing was tested on a real phone or in the Safari app.
- **WCAG-1.4.4:** 200% text was tested by doubling the base font size of the page.
- **RUN-8 and RUN-9** are new, and I wrote down their expected results after the first tries.

## Not applicable

| Check | Reason |
|---|---|
| WCAG-1.4.13 Content on Hover or Focus | Nothing appears on hover or focus |
| WCAG-3.3.1 Error Identification, WCAG-3.3.3 Error Suggestion | The only fields are on Plan. They cannot be sent, so no input is ever rejected |

## Seen, but not a failure

- **The alert names a train with stairs.** "Take the 08:02 L4" is good advice for most riders, but that journey has stairs at Northgate. The alert may not mention step-free access, so a rider who needs it finds out only on the next screen. With "Step-free only" remembered, the state matrix has the alert follow the filter. The prototype does not show that case.
- **"Switch back" at the end cannot be undone.** It acts at once, as decided, and the original trip returns. After that, nothing on Home leads back to the new trip. It passes WCAG-3.3.4, because both trips can be compared first ([screenshot](quality/disruption-ended.png)).
- **Going back after a switch starts the flow again.** The back button leads from Home to the lock screen. Opening the alert there shows the original trip, as if there had been no switch.
- **The step-free switch** passes WCAG-3.3.2, with the same doubt as in the first run: the two icons can look like a choice between walking and wheelchair. The designer keeps it (decision 37), and it is the first thing to test with riders.
- **The page title on the lock screen** is the name of the project at the start, and the title of the last screen after going back.
- **The automated scan** has one best-practice remark that is not part of WCAG: the names of the tabs are outside the page landmarks.

## The page around the app

**RUN-7 passed.** A click on an empty place shows what can be clicked for about a second. It does not block the next click, is hidden from the accessibility tree, and works with reduced motion.

**Can a first-time visitor see what to do?** Yes, in my judgment. The flows now have numbers, and on a phone "Close" and "Flows" are clear buttons. One small thing on a phone: with the list of flows open, the back button changes the screen behind it and the list stays open. No real visitor has tried the page.

## Results by group

| Group | Passed | Failed | Accepted | Not applicable | Not checked |
|---|---|---|---|---|---|
| Requirements (18) | 17 | REQ-B6 | | | |
| Flow 1 (13) | 13 | | | | |
| Flow 2 (4) | 4 | | | | |
| Flow 3 (6) | 6 | | | | |
| Flow 4 (5) | 5 | | | | |
| Answers and rules (11) | 11 | | | | |
| Text (13) | 12 | COPY-13 | | | |
| WCAG 2.2 A and AA (44) | 38 | 2.4.3 | 2.4.5, 2.5.3 | 1.4.13, 3.3.1, 3.3.3 | |
| Whole run (9) | 8 | RUN-9 | | | |
| For a person (6) | | | | | HUMAN-1 to HUMAN-6 |

Main measurements:

- **Back button (RUN-8):** it opens the previous screen, and an open sheet closes first without a switch. The same in both engines.
- **Double click:** on the alert, a journey and seven buttons, at three speeds in both engines, the second click never did anything on the new screen.
- **Text contrast:** lowest 5.34:1 (needed 4.5:1), the green of "Pass valid" and the L4 badge.
- **Contrast of icons and controls:** lowest 4.48:1 (needed 3:1), the side of the step-free switch that is not chosen.
- **Touch targets:** none in the app is under 44 × 44.
- **Layout:** 320 px wide, 200% text, both together, landscape and wider text spacing. Nothing was cut off and nothing scrolled sideways.
- **Focus:** never hidden behind the tab bar, a header or a sheet, in five sizes.
- **Automated scan (axe-core):** 30 screens in each of four sizes, no WCAG violations. Results marked "needs review" were checked by hand.

## How it was tested

Own scripts in a real browser, with screenshots checked by eye. The code, the tests of Prototype build and its conversations were not opened. For this run I also read `first-look.md`, so I knew which bugs had been found and fixed.
