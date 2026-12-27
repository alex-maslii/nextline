# Quality report

Full run of the [quality checklist](quality-checklist.md) on December 27, 2026. Tested version: commit `a5dc667`, the four main flows, iPhone version.

| Result | Checks |
|---|---|
| Passed | 112 |
| Failed | 6 |
| Not applicable | 3 |
| Not checked | 5 |
| **Total** | **126** |

All four flows can be finished with touch and with the keyboard alone, and the wording matches the approved copy. The six failures come from four problems. The most important one: after four actions, the app loses the rider's place for the keyboard, and probably for a screen reader.

## Failures

### 1. Focus is lost after four actions

**Checks:** WCAG-2.4.3 Focus Order (A), RULE-7. **Severity: medium.**

| Flow | Steps | Where focus goes |
|---|---|---|
| 1 | Switch to any journey, "Switch back", "Switch back anyway" | Nowhere. Home opens without focus |
| 2 | Open the alert, "Check again" | Nowhere. The button disappears and the list of journeys replaces it |
| 1 and 2 | "Plan a different trip" | Nowhere. The Plan tab opens without focus |
| 1 | Switch to bus 901, then "Open Tickets" | Nowhere. The Tickets tab opens without focus |

- **Expected:** focus goes to a sensible place, such as the title of the new screen or the heading above the journeys. The app already does this when an alert is opened, after a switch, and after switching back in flow 3.
- **For a rider:** a keyboard user has to find their place again. A screen reader may jump to the top or stay silent about where it is. The result of "Check again" and of switching back is still announced as a status message. How VoiceOver behaves is not checked.
- **Repeated:** all four in Chromium and in WebKit, the engine of Safari.
- **Screenshots:** [after "Check again"](quality/focus-after-check-again.png), [after "Switch back anyway"](quality/focus-after-switch-back.png). No control has focus.

### 2. Every screen has the same page title

**Check:** WCAG-2.4.2 Page Titled (A). **Severity: medium in a browser, none in an installed app.**

- **Steps:** open any flow and read the title of the browser tab on each screen.
- **Actual:** always "transit-disruption-prototype".
- **Expected:** a title that describes the screen and changes with it, such as "Notifications".
- **For a rider:** a screen reader reads the title first when a page opens, and it says nothing about the screen. An installed app has no page title.
- **Repeated:** in Chromium and WebKit, in all four flows.

### 3. The spoken name of a journey does not contain its visible text

**Check:** WCAG-2.5.3 Label in Name (A). **Severity: low. A strict reading; the designer may decide otherwise.**

- **Steps:** flow 1, open the alert, compare a journey with its name in the accessibility tree.
- **Actual:** the screen shows "08:02 08:43 +12 min". The name is "Leaves 08:02, arrives 08:43, 12 minutes later than planned". Every fact is there, but not in the same words and order.
- **Expected:** the name contains the visible text.
- **For a rider:** someone who controls the phone by voice and reads the whole line aloud may not be understood. "08:02" is in the name. Voice control itself is not checked.
- **Note:** the name follows the approved copy (`sr.journey`) and is easier to listen to than the visible text. Changing it could make it worse for screen reader users.
- **Screenshot:** [disruption screen](quality/disruption-screen.png).

### 4. Only one way to Notifications

**Check:** WCAG-2.4.5 Multiple Ways (AA). **Severity: low. A strict reading; I suggest accepting it.**

- **Steps:** with push or in-app only chosen, look for ways to the alert settings.
- **Actual:** only Account, then Notifications. "Change alerts" on Home appears only when alerts are off.
- **Expected:** two ways to each screen that is not a step in a process.
- **For a rider:** little effect. The setting is two taps from every screen.
- **Screenshot:** [Account](quality/account.png).

### Failed because of the problems above

**REQ-B6** asks for every WCAG 2.2 A and AA check that applies to pass. It fails until problems 1 to 4 are fixed or accepted.

## The step-free switch without visible words

**WCAG-3.3.2 Labels or Instructions: passed, with a doubt about how clear it is.** W3C defines a label as "text or other component with a text alternative" that identifies a component, so an icon can be one. The wheelchair is a familiar symbol, the same icon stands beside "Step-free" in the list, and the spoken name is "Step-free only".

The doubt: the two icons look like a choice between walking and wheelchair. Nothing visible says that the switch hides journeys with stairs until it is used and "1 journey hidden" appears. A rider with a stroller or a suitcase may not see that it is for them. The smallest change would be the approved words "Step-free only" beside the switch. This is a question for the designer, not a failure.

## Not checked

| Check | Reason |
|---|---|
| HUMAN-1, HUMAN-2, HUMAN-3 | VoiceOver needs a person with an iPhone. The four places in problem 1 deserve attention |
| HUMAN-4 | The largest iPhone text sizes need a real phone |
| HUMAN-5 | The prototype only imitates the lock screen, so there is no real push |

Limits inside checks that passed:

- **COPY-7:** `confirm.kept.tonight` is for trips after midnight. No flow shows it.
- **Browsers:** every check ran in Chromium. In WebKit I repeated the main path of each flow and the failures of problems 1 and 2. Nothing was tested on a real phone or in the Safari app.
- **WCAG-1.4.4:** 200% text was tested by doubling the base font size of the page.
- **WCAG-4.1.3:** passed because every result is announced. The loss of focus is counted only in problem 1.

## Not applicable

| Check | Reason |
|---|---|
| WCAG-1.4.13 Content on Hover or Focus | Nothing appears on hover or focus |
| WCAG-3.3.1 Error Identification, WCAG-3.3.3 Error Suggestion | The only fields are on Plan. They cannot be sent, so no input is ever rejected |

## Seen, but not a failure

- **An older time stays.** After the disruption ends, Home still says "Alert sent 07:29", although a second alert came at 07:50.
- **The new trip on Home has no destination.** The original trip says "to Castle Quay". After a switch, no text on the card does.
- **"Keep your new trip" does not show which trip.** The screen at the end of the disruption has no times for it. They are on Home.
- **The focus ring in the alert settings** crosses the first letter of "Push" and "Offers and news".
- **The automated scan** has one best-practice remark that is not part of WCAG: the names of the tabs are outside the page landmarks.

## The page around the app

**RUN-7 passed.** A click on an empty place shows what can be clicked for about a second. It does not block the next click, is hidden from the accessibility tree, and works with reduced motion.

**Can a first-time visitor see what to do?** Yes, in my judgment. On a computer, the panel lists the flows, marks the open one and says "Open the alert". On a phone, the alert is the only large thing on the lock screen, but the explanation is behind the "Flows" button. That button also covers part of the header. No real visitor has tried it.

## Results by group

| Group | Passed | Failed | Not applicable | Not checked |
|---|---|---|---|---|
| Requirements (18) | 17 | REQ-B6 | | |
| Flow 1 (13) | 13 | | | |
| Flow 2 (4) | 4 | | | |
| Flow 3 (6) | 6 | | | |
| Flow 4 (5) | 5 | | | |
| Answers and rules (11) | 10 | RULE-7 | | |
| Text (13) | 13 | | | |
| WCAG 2.2 A and AA (44) | 37 | 2.4.2, 2.4.3, 2.4.5, 2.5.3 | 1.4.13, 3.3.1, 3.3.3 | |
| Whole run (7) | 7 | | | |
| For a person (5) | | | | HUMAN-1 to HUMAN-5 |

Main measurements:

- **Text contrast:** lowest 5.34:1 (needed 4.5:1), the green of "Pass valid" and the L4 badge.
- **Contrast of icons and controls:** lowest 4.48:1 (needed 3:1), the side of the step-free switch that is not chosen.
- **Touch targets:** none in the app is under 44 × 44. The smallest is 67 × 44, the back link.
- **Layout:** 320 px wide, 200% text, both together, landscape and wider text spacing. Nothing was cut off and nothing scrolled sideways.
- **Focus:** never hidden behind the tab bar, a header or a sheet, in five sizes.
- **Automated scan (axe-core):** 29 screens in each of four sizes, no WCAG violations. Contrast that it could not work out was measured separately.
- **Step-free filter after a new start:** off (S12-2).

## How it was tested

Own scripts in a real browser, with screenshots checked by eye. The code, the tests of Prototype build and its conversations were not opened. One thing was known beforehand: `visual-direction.md` says that an earlier automated scan found no problems. This run used its own scan.
