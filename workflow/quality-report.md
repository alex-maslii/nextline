# Quality report

Fifth run of the [quality checklist](quality-checklist.md), on December 29, 2026. Tested version: commit `c6870d2`, the three main flows, iPhone version. The notes for engineers: `255a6fa`.

| Result | Checks |
|---|---|
| Passed | 111 |
| Failed | 0 |
| Accepted by the designer | 2 |
| Not applicable | 3 |
| Not checked | 6 |
| **Total** | **122** |

**No check failed.** All three flows can be finished with touch and with the keyboard alone. In the window for the presentation, 1453 × 843, nothing is cut off on any screen.

The checklist has 122 checks instead of 129, because the prototype has no alert settings any more (decision 42). Which checks were repeated is in [What was repeated](#what-was-repeated).

## Known, and it stays

- **Low windows:** at 1366 × 650, "Plan a different trip" is completely behind the tabs on the disruption screen. The third journey ends right at the tabs, so nothing shows that the page goes on. Scrolling brings the button up, and it works. At 1440 × 755 the button is visible, and only the last small line is slightly cut. The prototype is shown on the designer's own Mac, so this stays as it is.

## Accepted by the designer

Both are strict readings of WCAG. The reasons are in [decision 39](decision-log.md).

| Check | What stays | Reason |
|---|---|---|
| WCAG-2.5.3 Label in Name (A) | The spoken name of a journey has other words than the screen, for example "12 minutes later than planned" for "+12 min" ([screenshot](quality/disruption-screen.png)) | It has all the facts, as a sentence that is easier to follow. Engineers can give voice control names of its own in an iPhone app |
| WCAG-2.4.5 Multiple Ways (AA) | Some screens have only one way to them. The decision was about Notifications, which is gone. Now it is only Account, through its tab | For software, W3C applies this only to a set of programs, and this is one app |

## Home after a switch

This screen changed most ([screenshot](quality/home-switched.png)). It was checked in all its forms: the L4, the bus with a pass that is not valid, the later train, after the end with the new trip kept, after the end without an answer, and after switching back.

- **Screen reader:** after "Switch trip" and "Switch back", the focus is on the title "Home". The status message says "Trip switched", with the times of the trip that the rider has now. After "Keep my new trip" nothing is said, because nothing has changed.
- **Headings:** "Home", then "You've switched". For the later train and after the end, "Switched from the 08:05" is normal text below "Home".
- **Is the way back clear?** Yes, in my judgment. "Original trip" and the wide button "Switch back" are directly below the new trip. At normal text size they are on the first screen, also at 390 × 664. The one exception is 320 × 640 after the end without an answer, where the button is partly behind the tabs. With 200% text the rider has to scroll.
- **What the rider does not know before:** the sheet no longer says that a switch can be undone or that it is only for today (decision 43). Whether this makes riders hesitate is a question for a test with riders.

## The earlier runs

| Run | Version | Passed | Failed |
|---|---|---|---|
| First | `a5dc667` | 112 of 126 | 6 |
| Second | `68474da` | 114 of 129 | 4 |
| Third | `e930238` | 116 of 129 | 2 |
| Fourth | `6f40f93` | 116 of 129 | 2 |
| Fifth | `c6870d2` | 111 of 122 | 0 |

| Failed then | Now |
|---|---|
| Focus was lost after switching back, "Check again", a link to another tab, a closed sheet in WebKit and the browser's back button (WCAG-2.4.3, RULE-7) | Fixed |
| Every screen had the same page title (WCAG-2.4.2) | Fixed |
| Some taps were ignored for about a second (RUN-9) | Fixed |
| A note on Plan and Tickets was not in the approved copy (COPY-13) | Solved. `copy.md` now says that it belongs to the presentation around the app |
| Outlined and text buttons were too pale under the mouse and while held down (WCAG-1.4.3) | Fixed, also with a finger |
| "Pass valid" was slightly too pale while a journey was held down (WCAG-1.4.3) | Fixed, 4.62:1 (needed 4.5:1) |
| The spoken name of a journey (WCAG-2.5.3) and the single way to Notifications (WCAG-2.4.5) | Accepted |

During the fifth run, the notes on the alert setting had three gaps (REQ-B8). They did not say that the setting counts for later alerts, or when to use which text about waiting, and two screens had the same name. All three are fixed in `255a6fa`.

## Not checked

| Check | Reason |
|---|---|
| HUMAN-1, HUMAN-2, HUMAN-3 | VoiceOver needs a person with an iPhone |
| HUMAN-4 | The largest iPhone text sizes need a real phone |
| HUMAN-5 | The prototype only imitates the lock screen, so there is no real push |
| HUMAN-6 | The swipe back of Safari itself needs a real iPhone |

**What we know from a simulated iPhone.** Source: Coordinator, in Safari on a simulated iPhone 17 with iOS 27, not on a real phone. It was version `e930238`, before the changes of December 29. I did not repeat it. [Picture](quality/iphone-safari.png).

- All flows work with touch. A double tap on the alert opens the list once.
- **For HUMAN-4:** the text follows the size set on the phone. It grows up to 251%, nothing is cut off, and there it stops.
- **For HUMAN-3:** with a sheet open, the phone offers only the sheet to a screen reader. VoiceOver itself does not run in the simulator.

Limits inside checks that passed:

- **Browsers:** every check ran in Chromium. In WebKit I ran the flows in the three window sizes, Home after a switch, the back button, the double click, the sheets, the focus lines, reduced motion and the contrast of buttons. Nothing was tested on a real phone or in the Safari app.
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
- **"Today" on Home after the end.** If the rider leaves without an answer, "Today" stands above the new trip, to separate it from the message. `copy.md` lists `home.today` only for S1 and S4, so S20 is missing there.
- **The step-free switch** passes WCAG-3.3.2, with the same doubt as in the first run: the two icons can look like a choice between walking and wheelchair. The designer keeps it (decision 37), and it is the first thing to test with riders.
- **The automated scan** has one best-practice remark that is not part of WCAG: the names of the tabs are outside the page landmarks.

## The page around the app

**RUN-7 passed.** A click on an empty place shows what can be clicked for about a second. It does not block the next click, is hidden from the accessibility tree, and works with reduced motion.

**Old addresses:** `?flow=alerts` and the addresses with an alert setting open flow 1. Account is an empty page of the existing app, and the list shows three flows. Nothing is left of the alert settings.

**Can a first-time visitor see what to do?** Yes, in my judgment. The flows have numbers, and on a phone "Close" and "Flows" are clear buttons. No real visitor has tried the page.

## Results by group

| Group | Passed | Failed | Accepted | Not applicable | Not checked |
|---|---|---|---|---|---|
| Requirements (18) | 18 | | | | |
| Flow 1 (13) | 13 | | | | |
| Flow 2 (4) | 4 | | | | |
| Flow 3 (6) | 6 | | | | |
| Answers and rules (10) | 10 | | | | |
| Text (12) | 12 | | | | |
| WCAG 2.2 A and AA (44) | 39 | | 2.4.5, 2.5.3 | 1.4.13, 3.3.1, 3.3.3 | |
| Whole run (9) | 9 | | | | |
| For a person (6) | | | | | HUMAN-1 to HUMAN-6 |

Main measurements:

- **Windows on a computer:** all flows at 1453 × 843, 1440 × 755 and 1366 × 650, the same in both engines.
- **Layout:** 320 px wide, 200% text, both together, landscape, wider text spacing, and short screens up to 251% text. Nothing was cut off and nothing scrolled sideways.
- **Text contrast, normal state:** lowest 5.34:1 (needed 4.5:1), the green of "Pass valid" and the L4 badge. The message in the blue header has 10.93:1.
- **Text contrast of buttons and the back link:** lowest 5.66:1 with the mouse over them, held down, or under an imitated finger. 24 places in the three flows, including a journey, a tab and the step-free switch.
- **Contrast of icons and controls:** lowest 4.48:1 (needed 3:1), the side of the step-free switch that is not chosen.
- **Touch targets:** none in the app is under 44 × 44.
- **Focus:** never lost after a sheet closes, by tap, click or key, or after the back button. Never hidden behind the tab bar, a header or a sheet, in five sizes.
- **Focus lines:** after a tap or click none shows, except in a text field. From the first Tab on, every control has one.
- **Sheets:** while one is open, a screen reader and the Tab key reach only the sheet.
- **Back button (RUN-8):** it opens the previous screen, and an open sheet closes first without a switch.
- **Double click (RUN-9):** on the alert, a journey and seven buttons, at three speeds, the second click never did anything on the new screen.
- **Reduced motion:** pages and sheets appear without movement.
- **Automated scan (axe-core):** 39 screens in each of three sizes, no WCAG violations. Results marked "needs review" were checked by hand.

## What was repeated

- **`c6870d2`, the final version:** Home after a switch in all forms, the automated scan, contrast, layout at 320 px, 200%, 251% and wider spacing, focus, focus lines, the back button and reduced motion.
- **`bb473e8`:** all three flows and their words, the disruption screen, the three window sizes, the sheets, the keyboard, the double click, touch targets and the other layout sizes. After this version, only Home after a switch changed.
- **`e930238`:** quick taps on two different controls, 0.6 to 3 seconds apart (part of RUN-9).
- **`68474da`, the second run:** everything else, such as names of real companies (RUN-5) and clicks on empty places (RUN-7).

## How it was tested

Own scripts in a real browser, with screenshots checked by eye. The code, the tests of Prototype build and its conversations were not opened. I also read `first-look.md` and the Coordinator's messages about the changes, so I knew which bugs had been found.
