# Quality report

Seventh run of the [quality checklist](quality-checklist.md), on December 29, 2026: a short run on commit `52e35fd`, with the name NextLine, new text sizes on Android and more space in low windows. The full Android check was the sixth run, on `f5a3ed8`. The full iPhone check was the fifth, on `c6870d2`.

| Result | iPhone | Android | Together |
|---|---|---|---|
| Passed | 111 | 21 | 132 |
| Failed | 0 | 0 | 0 |
| Accepted by the designer | 2 | | 2 |
| Not applicable | 3 | | 3 |
| Not checked | 6 | 4 | 10 |
| **Total** | **122** | **25** | **147** |

The table is for `52e35fd`. In the [last look before hand-in](#last-look-before-hand-in-dec-31), on `3e5a944`, one more iPhone check did not pass: the focus line of the alert (F1). The designer decided on December 31 not to fix it. For `3e5a944` that makes 131 passed, none failed and 3 accepted.

**On `52e35fd`, no check failed.** On both phones, all three flows can be finished with touch and with the keyboard alone. The four Android checks that are open need a person with an Android phone.

## The seventh run

| Asked | Result |
|---|---|
| Name | NextLine is in the Android alert ("NextLine · now", also the first words of its spoken name), in the page title at the start and in the heading of the panel. Checked in both engines. The old names are gone from the app, its tests and the package files. The designer's look files are called NextLine too, since `fc3e378` |
| Text sizes on Android | Every text of the app has a size from [Google's page](https://m3.material.io/styles/typography/type-scale-tokens): 12, 14, 16, 22, 24 or 28. The line heights are Google's too, except inside three small labels: the line badges have 22 instead of 20, the time differences ("+12 min") 24 instead of 20, and the note of the prototype on Plan and Tickets 19.6. Buttons and fields set no line height of their own. No text is cut because of that |
| Space on Android | At 1453 × 843 the last line of the list is whole, 14 px above the tabs, and "Plan a different trip" is on the first screen. Nothing is cut off or overlaps in six layouts, also at 320 px with 200% text |
| iPhone | Unchanged. 75 screens in three sizes are the same as in `f5a3ed8`, pixel by pixel and in every spoken word. Only the page title at the start and the heading of the panel are new |

Also repeated on Android: all three flows and their words, the automated scan in three sizes (no WCAG violations), text and icon contrast, touch sizes, and 40 walks with the Tab key. The results are the same as in the sixth run.

**Not repeated:** the contrast of buttons under the mouse and while pressed, the back button, the double click and reduced motion. Their colors and behavior were not part of this change.

**Seen, but not a failure:** at 320 px with 200% text, the tab names "Tickets" and "Account" touch on Android and look like one word, "TicketsAccount". No letter is cut, and the icons above are apart. It was the same in `f5a3ed8`, and I missed it then. At 360 px there are 6 px between them, and on the iPhone 4 px at 320 px.

## Last look before hand-in, Dec 31

The second part of the seventh run, on commit `3e5a944`: only what changed since `52e35fd`, which is the phone bodies, the wallpapers and the see-through alert. Tested in Chromium and WebKit, on both phones, at 1453 × 843, 1280 × 640 and 390 × 844 (where the body goes away).

**One check did not pass. The designer decided on December 31 to leave it as it is.**

**F1. The keyboard focus on the iPhone alert is hard to see.** Check: WCAG-1.4.11 (AA). The focus line is white, 2 px wide, and lies on the pink and orange part of the wallpaper. Only 9 to 19% of its length has the 3:1 it needs, and the lowest point has 1.9:1. "More contrast" does not change it. Before, the lock screen was dark and the line was clear. It affects people who use the keyboard, not touch or mouse. On Android, about 80% of the line has 3:1 or more, the lowest point 2.5:1. That is easy to see, so I do not count it as a failure.

| Checked | Result |
|---|---|
| Lock screens | All four are easy to read on both phones. Lowest contrast, against the brightest point behind each text: clock 5.08:1 (needed 3:1), "now" 5.19:1, title and text of the alert 9.65:1, day 8.13:1, time in the status bar 14.67:1 (needed 4.5:1) |
| Alert as a control | A button with its full text as the name. Enter and Space open it. At its smallest, 244 × 87 px. Its focus line: F1 |
| Phone body | Covers no button, tab or text in 72 walks through the flows. "Plan a different trip" and the sheet are whole in all three windows |
| Text at 200% | Nothing is cut off at the sides, from the alert to Home after the switch |
| Reduce transparency, more contrast | The alert becomes solid, and its text has at least 6.67:1. Reduce transparency was measured in Chromium only |
| Reduce motion | No movement from the alert to Home after the switch. Measured in Chromium |
| Three flows | Finished by click and by keyboard, on both phones, in all three windows and both engines. No errors in the console |

**Seen, but not failures:**

- **Low windows:** the whole phone gets smaller to fit. At 1280 × 640 it has about two thirds of its size, so the smallest text is about 8 px high on the screen. The smallest buttons are 31 × 31 px. WCAG asks for 24. Zooming in a little (125%) gives the full size, but then the list has to be scrolled.
- **Browser zoom:** at first, zoom does not make the phone larger, because it shrinks to fit. In the designer's window this ends between 125% and 150%. At 200% the text is more than twice as large, so WCAG 1.4.4 passes.
- **200% text on a computer:** the big clock almost fills the width of the lock screen. On Android, 7% of it is then on a paler part of the wallpaper (lowest 2.57:1). It is still readable, and the status bar shows the same time. On the iPhone, the top edge of the sheet touches the time in the status bar.

**Not checked:** real phones and screen readers, as before, and the version online.

## Notes, slides and script

Checked on December 30, 2026, on commit `b5ec765`: the engineering notes (PDF), the 12 slides with their speaker notes, and the video script.

- **Clicks:** every click of the script works in the written order, in both engines, in a window of 1450 × 840. No button is cut off.
- **Old name:** not in the texts, speaker notes, picture descriptions or file details, and not in `README.md`.
- **Facts:** the survey numbers, states, decisions and check results are right, except for the points sent to the Coordinator. The two that matter most: the 18 requirement checks are not all from the brief (10 are, 8 are rider needs), and the earlier checks did not only use the full height of a phone.
- **Not checked:** the slides in Google Slides itself, the links in the notes, and how long the script takes when it is spoken.

## Android

This section is from the sixth run. The sizes in the table are still right.

![Flow 1 on Android: the alert, the disruption screen, the sheet and Home after the switch](quality/android-flow-1.png)

**Are the ten differences true, and do they follow Google?** All ten are true. "Page" means that I read the number on Google's page. "Code" means that I found it only in the values that Google publishes for its [web components](https://github.com/material-components/material-web/tree/main/tokens/versions/v0_192), which are older than the page.

| | Measured | Google |
|---|---|---|
| 1. Font | Roboto. Titles of pages 22, title of the disruption 28, buttons 16 and 14, all medium | 22, 28 and 14: page. 16 is one of its sizes, but **that larger buttons use it is not confirmed** |
| 2. Header | Bar 64 high, arrow in a touch area of 48 × 48, spoken name "Home" | Page |
| 3. Tabs | 64 high plus a line of 1, icons 24, pill 56 × 32 | Page |
| 4. Buttons | 56 high. "Open Tickets" shows 40 and reacts on 48. "Go back" and "Keep my new trip" as plain text are 48 | Page, for 56, 40 and the touch area |
| 5. Mouse and pressing | Exactly 8% and 10% of the color of the text, in both engines | Page |
| 6. Corners and fields | Cards 12, sheet 28, fields 4. Fields 56 high | Cards and fields: page. Sheet: code. **Height of fields: not confirmed** |
| 7. Sheet | Never less than 72 free above it, in six sizes and at 200% text | Page |
| 8. Touch size | Nothing in the app is under 48 × 48. 8 or more between cards and buttons | Page |
| 9. Alert | Round icon, "NextLine · now" (then "Transit"), title, text, below the clock | Not compared. `theme.css` names no page for it |
| 10. Frame | 412 wide, with camera, signal, battery and gesture line | Part of the presentation |

"Not confirmed" means that I could not read the number in what Google publishes. It does not mean that it is wrong.

**Where it leaves Google's rules on purpose:** titles are medium instead of regular, the sheet has no drag handle, and buttons keep their corners while pressed. None of the three is a problem. Google calls the handle optional and says that buttons "can" change their corners. Without a handle, "Go back" or a tap beside the sheet closes it. Pulling the sheet down does nothing.

**Contrast in every state:**

| What | Lowest | Needed |
|---|---|---|
| Text, normal | 5.34:1, "Pass valid" and the L4 badge | 4.5:1 |
| Buttons, tabs and the back arrow under the mouse | 6.43:1 | 4.5:1 |
| The same, held down with the mouse | 5.18:1 | 4.5:1 |
| The same, under an imitated finger, with the ripple | 5.57:1 | 4.5:1 |
| "Pass valid" while its journey is held down | 4.62:1 | 4.5:1 |
| Icon of the open tab on its pill | 5.31:1 | 3:1 |
| Side of the step-free switch that is not chosen | 4.48:1 | 3:1 |

**Everything else:**

- **Words:** the same as on the iPhone on every screen of all flows, seen and spoken. Only the first line of the alert differs.
- **Layout:** nothing cut off and nothing sideways in eight settings, from 320 px with 200% text to landscape.
- **Focus, back button, sheets, reduced motion:** same results as on the iPhone. The focus was never hidden in 40 walks with the Tab key.
- **Double click:** nothing happens on the new screen when the second click comes within half a second. A second click on the alert after more than half a second counts as a new click and can open a journey.
- **Automated scan:** 39 screens in each of three sizes, no WCAG violations.
- **Switch between iPhone and Android:** it keeps the flow and starts it from the lock screen. The chosen side is marked, also for a screen reader.

**Seen in the sixth run, now fixed:** the last line of the list was behind the tabs at 1453 × 843. The alert had the name of [a real app](https://en.wikipedia.org/wiki/Transit_(app)), "Transit". The sizes 20 and 25 were not Google's.

## Known, and it stays (both phones)

- **Low windows:** at 1366 × 650, "Plan a different trip" is completely behind the tabs on the disruption screen. The third journey ends right at the tabs, so nothing shows that the page goes on. Scrolling brings the button up, and it works. At 1440 × 755 the button is visible, and only the last small line is slightly cut. On Android, a little more is hidden: at 1366 × 650 also the lower edge of the third journey, and at 1440 × 755 both small lines. This is still so in `52e35fd`. The prototype is shown on the designer's own Mac, so this stays as it is.

## Accepted by the designer

The first two are strict readings of WCAG. The reasons are in [decision 39](decision-log.md). The third is from the last look on December 31.

| Check | What stays | Reason |
|---|---|---|
| WCAG-2.5.3 Label in Name (A) | The spoken name of a journey has other words than the screen, for example "12 minutes later than planned" for "+12 min" ([screenshot](quality/disruption-screen.png)) | It has all the facts, as a sentence that is easier to follow. Engineers can give voice control names of its own in an iPhone app |
| WCAG-2.4.5 Multiple Ways (AA) | Some screens have only one way to them. The decision was about Notifications, which is gone. Now it is only Account, through its tab | For software, W3C applies this only to a set of programs, and this is one app |
| WCAG-1.4.11 Non-text Contrast (AA), only on `3e5a944` | The focus line of the iPhone alert is pale on the wallpaper (F1) | The designer decided not to fix it and gave no reason. It affects people who use the keyboard |

## Home after a switch

This is from the fifth run. The screen changed most ([screenshot](quality/home-switched.png)). It was checked in all its forms: the L4, the bus with a pass that is not valid, the later train, after the end with the new trip kept, after the end without an answer, and after switching back.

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
| Sixth, with Android | `f5a3ed8` | 132 of 147 | 0 |
| Seventh, short | `52e35fd` | 132 of 147 | 0 |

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
| AND-22 | TalkBack needs a person with an Android phone |
| AND-23 | The largest font and display sizes need a real phone |
| AND-24 | The back gesture and back button of Android need a real phone. The browser's back button works |
| AND-25 | There is no real push, as for HUMAN-5 |

**What we know from a simulated iPhone.** Source: Coordinator, in Safari on a simulated iPhone 17 with iOS 27, not on a real phone. It was version `e930238`, before the changes of December 29. I did not repeat it. [Picture](quality/iphone-safari.png).

- All flows work with touch. A double tap on the alert opens the list once.
- **For HUMAN-4:** the text follows the size set on the phone. It grows up to 251%, nothing is cut off, and there it stops.
- **For HUMAN-3:** with a sheet open, the phone offers only the sheet to a screen reader. VoiceOver itself does not run in the simulator.

Limits inside checks that passed:

- **Browsers:** every check ran in Chromium. In WebKit I ran the flows in the three window sizes, Home after a switch, the back button, the double click, the sheets, the focus lines, reduced motion and the contrast of buttons. Nothing was tested on a real phone or in the Safari app.
- **Android** was tested in the same two engines on a computer, not in Chrome on an Android phone. Sizes and pictures were taken at 412 px wide, and most other checks at 390 px or 320 px. In WebKit I ran the windows, the back button, the double click, focus lines, reduced motion, dragging and tapping beside the sheet, and the contrast of buttons.
- **WCAG-1.4.4:** 200% text was tested by doubling the base font size of the page.
- **RUN-8 and RUN-9** were new in the second run, and I wrote down their expected results after the first tries.

## Not applicable

| Check | Reason |
|---|---|
| WCAG-1.4.13 Content on Hover or Focus | Nothing appears on hover or focus |
| WCAG-3.3.1 Error Identification, WCAG-3.3.3 Error Suggestion | The only fields are on Plan. They cannot be sent, so no input is ever rejected |

## Seen, but not a failure (both phones)

- **The alert names a train with stairs.** "Take the 08:02 L4" is good advice for most riders, but that journey has stairs at Northgate. The alert may not mention step-free access, so a rider who needs it finds out only on the next screen. With "Step-free only" remembered, the state matrix has the alert follow the filter. The prototype does not show that case.
- **"Switch back" at the end cannot be undone.** It acts at once, as decided, and the original trip returns. After that, nothing on Home leads back to the new trip. It passes WCAG-3.3.4, because both trips can be compared first ([screenshot](quality/disruption-ended.png)).
- **Going back after a switch starts the flow again.** The back button leads from Home to the lock screen. Opening the alert there shows the original trip, as if there had been no switch.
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
| For a person, iPhone (6) | | | | | HUMAN-1 to HUMAN-6 |
| Android (21) | 21 | | | | |
| For a person, Android (4) | | | | | AND-22 to AND-25 |

Main measurements on the iPhone:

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

## What was repeated on the iPhone

- **`52e35fd`:** 75 screens in all flows, compared with `f5a3ed8`.
- **`f5a3ed8`:** one short walk through each flow.
- **`c6870d2`, the final version:** Home after a switch in all forms, the automated scan, contrast, layout at 320 px, 200%, 251% and wider spacing, focus, focus lines, the back button and reduced motion.
- **`bb473e8`:** all three flows and their words, the disruption screen, the three window sizes, the sheets, the keyboard, the double click, touch targets and the other layout sizes. After this version, only Home after a switch changed.
- **`e930238`:** quick taps on two different controls, 0.6 to 3 seconds apart (part of RUN-9).
- **`68474da`, the second run:** everything else, such as names of real companies (RUN-5) and clicks on empty places (RUN-7).

## How it was tested

Own scripts in a real browser, with screenshots checked by eye. The tests of Prototype build and its conversations were not opened, and neither was the code, with one exception: for Android I read the comment lines in `src/theme.css` that name Google's pages, because the task refers to them. In the seventh run I searched the app, tests and package files for the old names, and saw only the lines that were found. I also read `first-look.md` and the Coordinator's messages about the changes, so I knew which bugs had been found.
