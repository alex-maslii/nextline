# Visual direction

**Decision 3 is made.** The look started with the designer's own files of December 26, 2026: a [picture](look/NextLine-Route-Badges.svg) of "Compare" and "Check", and a [palette](look/NextLine-Palette.css). The designer then tried it in the app and changed it on December 27 and 29. This page describes the look as it is now. The sizes are for the iPhone. The main differences on Android are in [a table of their own](#iphone-and-android). See decisions 28 to 31, 36 to 38, 41 to 46 and 53 in the [decision log](decision-log.md).

<img src="look/NextLine-Route-Badges.svg" width="960" alt="The designer's picture, where the look started. Compare: the disruption screen with three journeys. Check: a sheet over it. The frames for Alert, Home and New trip are empty">

## What changed since the picture

| In the picture | In the app | Decision |
|---|---|---|
| Yellow main button, warning icon and bus badge | Blue button, blue or white icon, light blue badge | 31 |
| Blue headings, times and arrows | Black, with grey arrows | 31 |
| Minutes later ("+12 min") in bold blue | A small grey chip with black text, so the times stand out | 36 |
| "Blue line", "Green line", "BUS" | L1, L4, 901 | 30 |
| "Pass valid" in bold | Regular, like the step-free status beside it | 30 |
| Step-free switch, 84 × 46, with a light circle on the chosen side | 72 × 40, centered beside the place and the planned arrival. The circle has a dark ring, because it is too faint alone | 29, 30, 41 |
| 21 between parts, 12 between journeys | 14 and 10, so that "Plan a different trip" is on the first screen | 41 |
| "Updated 07:31" below the list | Two short lines: where the times come from, and who issued the disruption | 29, 38 |
| "Step-free" for the bus | "Low-floor bus" | 29 |
| "Today only. You can switch back." on the sheet | No such line. "Switch back" is on Home after a switch | 43 |

**In the code:** colors are in `src/palette.css`, everything else in `src/theme.css`. Tests fail if a screen uses any other value or if a contrast is too low. The frame around the phone and the hotspots (decision 32) belong to the presentation, not to the app.

## Rules

1. The dark header says what has happened. Trips and buttons are below it. An alert on Home is the exception: it has its own white card, together with its button.
2. Blue marks what the rider can tap. Apart from that, only the header, warning icons, and the L1 and bus badges are blue.
3. At most one filled button on each screen or sheet. When two answers are equal, both are white with a blue border.
4. Color never stands alone. A word, a number or an icon always says what is meant.
5. A journey looks the same on the list, on the sheet and on Home: times first, then the line, then ticket and step-free status. The ticket stands first, because 33 of 42 riders rated it important. On the list, the whole card is one button.
6. A list ends with "Plan a different trip", then one line on the source of the times and one on who issued the disruption.
7. Icons have words beside them. The exceptions are arrows and the step-free switch.
8. Keyboard focus is a line, 2 px on the iPhone and 3 px on Android: black on light areas, white on the header. After a tap it does not show, except on a text field.
9. At 200% text nothing is cut or shortened. Columns move below each other, and pages and sheets scroll.

## Color

| Color | Value | Use | Contrast |
|---|---|---|---|
| Header blue | `#073590` | Header, L1 badge | White on it: 10.9:1 |
| Action blue | `#0D49C0` | Main button, second button, links, open tab, warning icon on a card | On white, and white on it: 7.7:1. On the page: 7.0:1. On light blue: 5.3:1 |
| Dark blue | `#062B71` | Number on the bus badge, ring and icon on the chosen side of the switch | On light blue 9.1:1, on white 13.2:1 |
| Light blue | `#CDD7E9` | Bus badge, circle on the chosen side of the switch, pill behind the open tab on Android | Never carries meaning alone |
| Black | `#2E2E2E` | Headings, times, minutes later, main text, vehicle icons, keyboard focus | On white 13.6:1, on the page 12.3:1, on the chip 11.5:1 |
| Grey | `#525962` | Step-free status, small text, arrows, other tabs | On white 7.1:1, on the page 6.4:1 |
| Control grey | `#737781` | Side of the switch that is not chosen, field border | On white 4.48:1 |
| Green | `#087B47` | Valid pass, L4 badge, check mark on the card about the end | On white, and white on it: 5.3:1 |
| Red | `#C22632` | Pass not valid, disrupted trip | On white, and white on it: 5.8:1 |
| Chip | `#EBECF0` | Behind the minutes later. Not in the designer's palette | Never carries meaning alone |
| Page | `#F4F4F4` | Page and sheet. Cards are white | |

Icons on the header are white. Blue and green are too dark there, with 1.4:1 and 2.0:1.

**Under the mouse and while pressed,** a button keeps the color of its text, and only the ground behind it changes. White buttons then have 7.1:1 and 6.3:1, the back button 8.9:1 and 6.8:1, blue buttons 5.7:1. A pressed journey gets a lighter ground than a pressed button, because of its green text: 4.6:1 or more. On Android, buttons have at least 6.4:1 under the mouse and 5.1:1 while pressed.

## Type, space and size on the iPhone

- **Font:** Helvetica Neue, as in the picture. Sizes are in rem, and 1rem is 16 px at the normal text size of the phone. Text and icons grow with that setting until 1rem is a tenth of the screen width: 200% at 320 px, 251% on an iPhone 17.
- **Bold:** 27 place and page title, 25 times, 24 title of a sheet, 23 title of the disruption screen, 20 title on a card and "You've switched", 18 main button, 17 second button, 16 small button, 14 badge.
- **Regular:** 16 main text, 15 ticket, step-free status and details, 14 sources. **Medium:** 14 minutes later, 12 tabs, which are bold when open.
- **Space:** 16 at the sides, 10 between journeys, 14 between other parts. Inside a card, 20 at the sides, or 16 on phones up to 400 px wide.
- **Corners:** sheet 30, page 26, card 19, field 13, badge 4. Buttons and the chip have round ends.
- **Chip:** 24 high, with 9 of space at each side. Without room beside the times, for example at 320 px or with 200% text, it moves below them.
- **Touch:** main button 54 high, second 52, small 44. The step-free switch is 40 high, but reacts on 44. Nothing is smaller than 44 × 44.
- **Short screens** (up to 760 px high on a phone, such as an iPhone 17 in Safari, or a window up to 820 px high on a computer) have 8 between journeys and 12 between other parts. Three journeys and "Plan a different trip" then fit above the tab bar, down to 390 × 664. At 360 × 640, only the journeys fit. Android needs a little more height for the same: 675 at 390 px wide, 695 at 360 px.

## The other screens

The picture shows only "Compare" and "Check". The other screens of the [three flows](flows.md) follow it:

| Screen | How |
|---|---|
| Alert on the lock screen | The phone's own style, with the train icon on header blue |
| Home with a disruption | Only the title is on the header. A white card has the warning icon, the news and the main button. The trip below it looks like a journey |
| Home after a switch | On the header, below "Home": a white check mark, "You've switched" and the new arrival. The card holds only the new trip, with its start and destination. Below the card, on the grey page: the original trip and a wide white "Switch back" |
| Home after a switch to the later L1, or after the end | On the header only "Switched from the 08:05", as normal text without an icon. The rest is the same |
| Pass not valid, switch back | Sheets like "Check", with their own title, sentence and button |
| No other journeys | A white card says so. Below it: "Check again" in blue, then "Plan a different trip" |
| The disruption has ended | A white check mark on the header. After a switch, two cards: the new trip with its chip, then the original one. Each has its own white button |
| Plan, Tickets, Account | The title on the header. These pages belong to the existing app, so they have only what the flows need |

## What is weak

All text has at least 4.5:1, also under the mouse and while pressed. Every shape that carries meaning has at least 3:1. An automated check (axe, WCAG 2.2 AA) finds no problem on any screen of either version, at three sizes. These points are weak:

- **The step-free switch has no visible words.** The designer decided this twice (decisions 30 and 37). Two reviews by AI agents, the [quality check](quality-report.md) and the [first look](first-look.md), found its two icons hard to understand. So it is the first thing to test with riders. Screen readers hear "Step-free only". If riders do not understand it, the words can go back next to it.
- **The list has no visible title.** Above it stands only "Castle Quay". The first look missed words such as "Other ways to" there. The designer added them and took them out again for space (decisions 38 and 41). Screen readers still hear them.
- **Blue and green each mean two things.** Blue is the next step and the disrupted L1. Green is a valid pass and L4. Only the words and numbers make the difference.
- **White cards are faint on the grey page** (1.1:1). Their words identify them, so WCAG does not ask for more. If riders miss a card in a test, a line in control grey is enough.
- **Tab names run together** at the largest text size. On the iPhone, 4 px are left between "Tickets" and "Account". On Android it is less than 1 px, so they look like one word. No letter is cut.
- **Not checked yet:** a real phone, VoiceOver and TalkBack. Both versions were checked in browsers on a computer. The Coordinator also tried the iPhone version of December 29 in Safari on a simulated iPhone 17 and found no problem. The [picture](quality/iphone-safari.png) from that phone is older, from December 27.

## iPhone and Android

The prototype has both versions (decisions 27 and 48). They have the same flows, words, order on the screen and colors. Android follows [Google's guidelines](https://m3.material.io/). The panel beside the phone changes between the two. In a narrow window, as in this picture, the button "Flows" opens it. That button is not part of the app.

<img src="quality/android-flow-1.png" width="960" alt="The main screens on Android: the alert on the lock screen, the disruption screen with three journeys, the sheet to confirm a switch, and Home after the switch">

| | iPhone | Android |
|---|---|---|
| Font | Helvetica Neue, from 12 to 27 | Roboto, in Google's text sizes: 12, 14, 16, 22, 24 and 28 |
| Titles | Bold: page and place 27, sheet 24, disruption 23, card 20 | Medium: disruption 28, place and sheet 24, page and card 22 |
| Times | 25, bold | 24, bold |
| Buttons | Bold. Main 54 high, second 52, small 44 | Medium. Main and second 56 high, small 40. A ripple shows when they are pressed |
| Header | Bar 44 high. Back arrow with the word "Home" | Bar 64 high. Back arrow without a visible word. Screen readers still say "Home" |
| Tabs | 68 high | 64 high, with a light blue pill behind the icon of the open tab |
| Corners | Card 19, sheet 30, field 13 | Card 12, sheet 28, field 4 |
| Space | 10 between journeys, 20 at the sides of a card | 8 between journeys, 16 at the sides of a card |
| Touch size | At least 44 × 44 | At least 48 × 48. The small button shows 40, but reacts on 48 |
| Above a sheet | At least 36 free | At least 72 free |
| Alert | At the bottom of the screen. The icon has round corners, and "now" is beside the title | Below the clock. The icon is round, and "NextLine · now" is above the title |

**Where Android leaves Google's rules on purpose.** The [quality check](quality-report.md#android) sees no problem in these three points:

- Titles are medium instead of regular.
- The sheet has no drag handle, which Google calls optional. "Go back" or a tap beside the sheet closes it.
- Buttons keep their corners while they are pressed. Google says only that the corners "can" change.

**From Ionic 9,** in its iPhone and its Android style: back button, buttons, sheet and tab bar. **Our own:** journey cards, line badges and the step-free switch. Two defaults of the iPhone style are too faint, so we changed them: the keyboard focus (about 1.4:1) and the text of some buttons while they are pressed (down to 1.2:1).

## Still open

The [extra cost](https://d3cez36w5wymxj.cloudfront.net/wp-content/uploads/2026/01/22092923/Disruption-Improving-Passenger-Experience-Jan26.pdf#page=12) of another ticket. We do not know if ticketing has it, so engineering has to answer.
