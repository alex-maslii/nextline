# Guidelines: disruption alerts in a transit app

Follow this file in every step. Where a prompt and this file differ, the prompt wins.

## The product

- A mobile app of a public transport operator with trains and buses. Four tabs: Home, Plan, Tickets, Account.
- The feature tells riders early that their own trip is disrupted. They can switch to another journey, and switch back.
- The rider is about to leave home or is on the way. They have about a minute, and often one free hand.
- The main screen answers three questions: Can I still make it? What do I do? Is my ticket valid?
- A **trip** is what the rider has. A **journey** is what we offer.

## Always

1. Use exactly the words from the prompts and from the example data. Do not add, shorten or rewrite text.
2. Say every status in words. An icon or a color can support the words, never replace them.
3. Keep the rider's original trip visible after a switch. The app never switches a trip by itself.
4. Use at most one near-black button per phone.
5. Build each component once, in its own file, and reuse it on every phone.

## Never

- Maps, photos, illustrations, logos, ads, offers, prices, ratings, or features that the prompt does not name.
- Gradients, colored backgrounds, dark mode, emoji.
- The word "cancelled". We say "disrupted".

## Color

White pages and plain rows. Color marks lines and problems, nothing else.

| Name | Value | Use |
|---|---|---|
| ink | `#16181D` | Text, main button, switch that is on, selected tab, keyboard focus |
| grey | `#565B66` | Small details, bus badge, tabs that are not selected |
| red | `#A8200D` | Problems, always with words |
| blue-line | `#0A55C4` | Badge of the Blue line only |
| green-line | `#11652B` | Badge of the Green line only |
| switch-off | `#868B96` | Track of a switch that is off |
| light | `#F0F1F4` | Notice, second button, inner block |
| border | `#D9DCE3` | Thin lines, card borders |
| white | `#FFFFFF` | Pages, cards, sheets, text on dark colors |

## Type

Font: `-apple-system, "SF Pro Text", Inter, sans-serif`. Sizes in rem, so text can grow.

| Size | Weight | Use |
|---|---|---|
| 28 | Bold | Page title, main time on a card |
| 20 | Bold | Headings, times in a journey row |
| 16 | Semibold | Buttons, minutes later, first line of a card |
| 16 | Regular | Main text, ticket status |
| 14 | Regular | Step-free status, notes, reason, source |
| 13 | Bold | Line badge |
| 10 | Medium | Tab labels |

"Small grey text" in a prompt means 14 regular in grey.

## Space and shape

- Side margin 16. Space between blocks 12 to 20. Text starts at the left edge.
- Corners 12. Line badge 6.
- Main button 56 high, second button 50, small outline button 44. Rows at least 48.

## Components

- **PhoneFrame:** 390 × 844, corners 40, 1 px border. Status bar with the time on the left and a battery on the right. No notch.
- **TabBar:** Home, Plan, Tickets, Account. Icon above label, thin line on top. Selected: ink with a filled icon. Others: grey with an outline icon.
- **Notice:** light block without border. A round red alert icon stands left of the heading.
- **StepFreeSwitch:** one row, label on the left, iOS switch on the right.
- **JourneyRow:** full width, thin line below, chevron on the right.
  - Line 1: times on the left (20 bold), minutes later on the right (16 semibold)
  - Line 2: line badge, then line and changes (16)
  - Line 3: ticket status (16), then step-free status (14). They wrap if there is no room
  - Line 4, only if the journey has a note: the note (14)
- **TicketStatus:** "✓" in ink when the pass is valid. "✕" with red semibold text when it is not.
- **Card:** white, 1 px border, shadow `0 4px 14px rgba(22,24,29,.10)`. Only for the rider's own trip, a suggested journey and a group of journeys.
- **InnerBlock:** light block inside a card or sheet. A small grey label, then 16 regular text.
- **Sheet:** rises from the bottom and covers the tab bar. Corners 12 at the top. It is as high as its content. The screen behind it is dimmed with 45% black.
- **Buttons:** main is ink with white text, second is light with ink text, both full width. Small outline has a 1 px ink line and is as wide as its text.
- **LockScreen:** plain background `#505766`, day, large time, one notification.
- **Icons:** Ionicons from `react-icons/io5`.

## The board

The page is a concept board, not a website. Background `#E6E8ED`. Board title at the top left (28 bold). The phones stand in one row with 48 px between them, and a label above each one (16 semibold). The row scrolls sideways when the window is too narrow. Phones never shrink. Title and labels are not part of the app.

## Accessibility: WCAG 2.2 AA

- The colors above pass on white and on light. Do not use lighter ones for text or controls.
- Touch targets are at least 44 × 44.
- Keyboard focus is a 2 px ink line with a 2 px gap. On rows and tabs it is inside the edge.
- Use real headings, lists, buttons and switches. A journey row is one button.
- At 200% text nothing is cut. Pages and sheets scroll.
- No motion when the system asks for reduced motion.

## Example data

All invented. The lock screen shows 07:29. Every other phone shows 07:31.

- **The rider's trip:** 08:05 – 08:31, Blue line to Castle Quay. The rider has a pass.
- **Disruption:** Blue line, signal failure, expected back about 08:30.

| Journey | Times | Minutes later | Badge | Line and changes | Ticket status | Step-free status | More |
|---|---|---|---|---|---|---|---|
| 1 | 08:02 – 08:43 | 12 min later | G, green-line | Green line via Northgate, 1 change | ✓ Your pass is valid | Stairs at Northgate | Leaves from Alder Street |
| 2 | 08:10 – 08:52 | 21 min later | Bus, grey | Replacement bus, direct | ✕ Your pass is not valid | Step-free, low-floor bus | |
| 3 | 08:35 – 09:01 | 30 min later | B, blue-line | Later Blue line train, direct | ✓ Your pass is valid | Step-free | Note: Runs only if the Blue line is back |

"Leaves from Alder Street" appears only where a prompt asks for it.
