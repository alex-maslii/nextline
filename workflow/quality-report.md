# Quality report

Fourth run of the [quality checklist](quality-checklist.md), on December 29, 2026. Tested version: commit `6f40f93`, the four main flows, iPhone version.

| Result | Checks |
|---|---|
| Passed | 116 |
| Failed | 2 |
| Accepted by the designer | 2 |
| Not applicable | 3 |
| Not checked | 6 |
| **Total** | **129** |

All four flows can be finished with touch and with the keyboard alone. The pale buttons of the third run are fixed, and so is the back link in the blue header. One small problem is left: while a journey is held down with the mouse, its green text is slightly too pale.

This run repeated only the two failed checks. Where the other results come from is in [What was repeated](#what-was-repeated).

## Failures

### 1. "Pass valid" is slightly too pale while a journey is held down

**Check:** WCAG-1.4.3 Contrast (AA). **Severity: very low.** It is a small miss, only while the mouse button is down.

- **Steps:** flow 1, open the alert, hold the mouse button down on the 08:02 or the 08:35.
- **Expected:** text of at least 4.5:1.
- **Actual:** the card turns light blue, and the green "Pass valid" has 4.38:1. All other text on the card has 4.76:1 or more. Normally and with the mouse over the card, "Pass valid" has 5.34:1.
- **With a finger:** the color of the card did not change in the test.
- **Smallest change:** a slightly lighter ground while pressed. `#E8EEF9` instead of `#E2E9F7` gives 4.58:1.
- **Repeated:** twice, in Chromium and WebKit.

### Failed because of the problem above

**REQ-B6** asks for every WCAG 2.2 A and AA check that applies to pass, unless the designer has accepted the finding. It fails until problem 1 is fixed or accepted.

## Accepted by the designer

Both are strict readings of WCAG. The reasons are in [decision 39](decision-log.md).

| Check | What stays | Reason |
|---|---|---|
| WCAG-2.5.3 Label in Name (A) | The spoken name of a journey has other words than the screen, for example "12 minutes later than planned" for "+12 min" ([screenshot](quality/disruption-screen.png)) | It has all the facts, as a sentence that is easier to follow. Engineers can give voice control names of its own in an iPhone app |
| WCAG-2.4.5 Multiple Ways (AA) | Only one way to Notifications, unless alerts are off | For software, W3C applies this only to a set of programs, and this is one app |

## The earlier runs

| Run | Version | Passed | Failed |
|---|---|---|---|
| First | `a5dc667` | 112 of 126 | 6 |
| Second | `68474da` | 114 of 129 | 4 |
| Third | `e930238` | 116 of 129 | 2 |
| Fourth | `6f40f93` | 116 of 129 | 2 |

| Failed then | Now |
|---|---|
| Focus was lost after switching back, "Check again", a link to another tab, a closed sheet in WebKit and the browser's back button (WCAG-2.4.3, RULE-7) | Fixed |
| Every screen had the same page title (WCAG-2.4.2) | Fixed |
| Some taps were ignored for about a second (RUN-9) | Fixed |
| A note on Plan and Tickets was not in the approved copy (COPY-13) | Solved. `copy.md` now says that it belongs to the presentation around the app |
| Outlined and text buttons were too pale under the mouse and while held down (WCAG-1.4.3) | Fixed, also with a finger |
| The spoken name of a journey (WCAG-2.5.3) and the single way to Notifications (WCAG-2.4.5) | Accepted |

## Not checked

| Check | Reason |
|---|---|
| HUMAN-1, HUMAN-2, HUMAN-3 | VoiceOver needs a person with an iPhone |
| HUMAN-4 | The largest iPhone text sizes need a real phone |
| HUMAN-5 | The prototype only imitates the lock screen, so there is no real push |
| HUMAN-6 | The swipe back of Safari itself needs a real iPhone |

**What we know from a simulated iPhone.** Source: Coordinator, in Safari on a simulated iPhone 17 with iOS 27, not on a real phone. I did not repeat it. [Picture](quality/iphone-safari.png).

- All four flows work with touch. A double tap on the alert opens the list once.
- **For HUMAN-4:** the text follows the size set on the phone. It grows up to 251%, nothing is cut off, and there it stops.
- **For HUMAN-3:** with a sheet open, the phone offers only the sheet to a screen reader. VoiceOver itself does not run in the simulator.

**About the swipe back:** a drag from the left edge, imitated with a mouse, goes back from Notifications in both engines. On the disruption screen, on Plan and with a sheet open, it does nothing. Safari has its own swipe as well. On Notifications, the two could act together and go back twice, so look there first.

Limits inside checks that passed:

- **COPY-7:** `confirm.kept.tonight` is for trips after midnight. No flow shows it.
- **Browsers:** every check ran in Chromium. In WebKit I ran the back button, the double click, quick taps, the sheets, the focus lines and the changed screens. Nothing was tested on a real phone or in the Safari app.
- **WCAG-1.4.4:** 200% text was tested by doubling the base font size of the page.
- **RUN-8 and RUN-9** were new in the second run, and I wrote down their expected results after the first tries.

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
- **The automated scan** has one best-practice remark that is not part of WCAG: the names of the tabs are outside the page landmarks.

## The page around the app

**RUN-7 passed.** A click on an empty place shows what can be clicked for about a second. It does not block the next click, is hidden from the accessibility tree, and works with reduced motion.

**Can a first-time visitor see what to do?** Yes, in my judgment. The flows now have numbers, and on a phone "Close" and "Flows" are clear buttons. No real visitor has tried the page.

## Results by group

| Group | Passed | Failed | Accepted | Not applicable | Not checked |
|---|---|---|---|---|---|
| Requirements (18) | 17 | REQ-B6 | | | |
| Flow 1 (13) | 13 | | | | |
| Flow 2 (4) | 4 | | | | |
| Flow 3 (6) | 6 | | | | |
| Flow 4 (5) | 5 | | | | |
| Answers and rules (11) | 11 | | | | |
| Text (13) | 13 | | | | |
| WCAG 2.2 A and AA (44) | 38 | 1.4.3 | 2.4.5, 2.5.3 | 1.4.13, 3.3.1, 3.3.3 | |
| Whole run (9) | 9 | | | | |
| For a person (6) | | | | | HUMAN-1 to HUMAN-6 |

Main measurements:

- **Back button (RUN-8):** it opens the previous screen, and an open sheet closes first without a switch. The same in both engines.
- **Double click:** on the alert, a journey and seven buttons, at three speeds in both engines, the second click never did anything on the new screen.
- **Quick taps (RUN-9):** 13 pairs of taps on different controls, 0.6 to 3 seconds apart, in both engines. None was ignored.
- **Focus lines:** after a tap or click none shows, except in a text field. From the first Tab on, every control has one, in both engines.
- **Sheets:** while one is open, a screen reader and the Tab key reach only the sheet.
- **Text contrast, normal state:** lowest 5.34:1 (needed 4.5:1), the green of "Pass valid" and the L4 badge.
- **Text contrast of buttons and the back link:** lowest 5.66:1 with the mouse over them, held down, or under a finger. 25 places in the four flows, including a journey, a tab and the step-free switch, in both engines. The finger was imitated.
- **Contrast of icons and controls:** lowest 4.48:1 (needed 3:1), the side of the step-free switch that is not chosen.
- **Touch targets:** none in the app is under 44 × 44.
- **Layout:** 320 px wide, 200% text, both together, landscape and wider text spacing. Also on short screens, such as 402 × 714 px with normal text, 200% and 251%. Nothing was cut off and nothing scrolled sideways.
- **Focus:** never hidden behind the tab bar, a header or a sheet, in five sizes.
- **Automated scan (axe-core):** 30 screens in each of four sizes, no WCAG violations. Results marked "needs review" were checked by hand. The end of flow 3 after switching back, at 320 px and 200% text, passed 40 of 40 times.

## What was repeated

- **Fourth run, `6f40f93`:** WCAG-1.4.3 for every button, the back link and all text on journeys and settings rows, and REQ-B6. Also the automated scan at 390 and 320 px.
- **Third run, `e930238`:** WCAG-2.4.3, RUN-9 and COPY-13. Next to them RULE-7, RUN-8, WCAG-2.4.7, WCAG-2.4.11, WCAG-4.1.2, WCAG-1.4.4, WCAG-1.4.10, WCAG-2.5.8, the wording, and the automated scan at normal size and at 200% text.
- **Second run, `68474da`:** everything else.

## How it was tested

Own scripts in a real browser, with screenshots checked by eye. The code, the tests of Prototype build and its conversations were not opened. I also read `first-look.md` and the Coordinator's list of fixes, so I knew which bugs had been found.
