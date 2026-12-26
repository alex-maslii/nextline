# Prompts for Figma Make

Start with the [steps](README.md). Copy one block at a time. The pictures to attach are in [sketches](../sketches/).

## 1. Direction A, main screens

Attach `a2-compare.png` and `a3-check.png`.

```text
TASK
Build a visual concept board for one flow of a mobile transit app: from a disruption alert to a new trip. This direction is called "A. You choose". The finished board has five phones in one row. In this step, build the board and the phones "2. Compare" and "3. Check". Show the other three as empty frames with their labels.

CONTEXT
- Follow the guidelines file. It has the product, the look, the components and the example data.
- For: riders who travel with a pass, often to work. They have about a minute to decide.
- The idea of A: we show up to three equal journeys, and the rider compares them. No journey is marked as best.
- The concept has to answer: can a rider in a hurry compare three journeys at a glance?
- The attached pictures are our own screens: a2-compare.png is phone 2, a3-check.png is phone 3. Follow their order and layout closely. They show a shorter phone and a smaller ticket status than we want. Where a picture and the text differ, the text wins.

ELEMENTS
Board title: "A. You choose"
Labels from left to right: "1. Alert", "Or: Home", "2. Compare", "3. Check", "4. New trip"

Phone "2. Compare", from top to bottom:
1. Back link "Home" with a chevron
2. Notice: heading "Your 08:05 trip is disrupted", then "Blue line expected back about 08:30" (16), "Reason: Signal failure" (14), and small grey text "Issued 07:28 by Network Control. Updated 07:31"
3. Step-free switch, off, with the label "Step-free only"
4. Heading "Other ways to Castle Quay", and small grey text "Earliest arrival first. You planned to arrive at 08:31."
5. Journeys 1, 2 and 3 as journey rows, in this order
6. Second button "Plan a different trip"
7. Small grey text "Times from the journey planner, checked 07:31"
8. Tab bar with Home selected

Phone "3. Check": phone 2, dimmed, with a sheet. The sheet from top to bottom:
1. Heading "Switch to the 08:02 Green line?"
2. Small grey label "New", then "08:02 Green line, arrives 08:43" (20 bold)
3. "Leaves from Alder Street" (16), then ticket status and step-free status of journey 1
4. Inner block: label "Original", text "08:05 Blue line, arrives 08:31"
5. "This changes today's trip only. We keep your original trip, so you can switch back." (14)
6. Main button "Switch trip"
7. Second button "Go back"

BEHAVIOR
Static layout in this step. Nothing has to be clickable yet.

CONSTRAINTS
- On phone 2, everything fits above the tab bar without scrolling. If it does not, reduce the space between blocks, not the text size.
- The three journey rows look equal: same size, same color, no highlight.
- Do not add anything that is not listed.
```

## 2. Direction A, the other screens

Attach `home.png` and `switched.png`.

```text
TASK
Fill the three empty phones on the board: "1. Alert", "Or: Home" and "4. New trip".

CONTEXT
- "Or: Home" is for a rider who opens the app without tapping the alert.
- home.png is "Or: Home" and switched.png is "4. New trip". Follow their order and layout closely. They show a shorter phone. home.png does not have two lines yet: the issuer line in the notice, and "Alert sent 07:29". Add them.

ELEMENTS
Phone "1. Alert", a lock screen:
- "Tuesday" and a large "07:29" in the upper part, centered
- One notification in the lower part: rounded light card, app icon on the left (ink square with a white train), "now" at the top right in small grey text
- Notification title (16 semibold): "Your 08:05 to Castle Quay is disrupted"
- Notification text (16): "You can still arrive by 08:43, 12 min later. Blue line expected back about 08:30. Reason: Signal failure."
- No tab bar

Phone "Or: Home", from top to bottom:
1. Page title "Home"
2. Notice: the same title (as a 20 bold heading) and text (16) as the notification, then small grey text "Issued 07:28 by Network Control. Updated 07:31", then the main button "See other journeys"
3. Heading "Today"
4. Card: "08:05 – 08:31" (28 bold), badge B and "Blue line to Castle Quay" (16), then a small red alert icon and "Disrupted" (14 semibold, red)
5. Below the card, small grey text "Alert sent 07:29"
6. Tab bar with Home selected

Phone "4. New trip", from top to bottom:
1. Page title "Home"
2. Card:
   - "✓ You've switched. You now arrive at 08:43." (16 semibold)
   - "08:02 – 08:43" (28 bold)
   - Badge G and "Green line via Northgate, 1 change", then "Leaves from Alder Street", then ticket status and step-free status of journey 1
   - Inner block: label "Original trip", text "08:05 Blue line, disrupted", small outline button "Switch back"
3. Below the card, small grey text "Alert sent 07:29"
4. Tab bar with Home selected

BEHAVIOR
Static layout in this step.

CONSTRAINTS
- Reuse the components you have. Do not change the phones "2. Compare" and "3. Check", the words, the colors or the sizes.
- Do not add anything that is not listed.
```

## 3. Direction A, clickable

No pictures. Send it when you are happy with how A looks.

```text
TASK
Add one working phone to the left of the row, with the label "Try it". The static phones stay as they are.

CONTEXT
We use it to feel the flow from the alert to the new trip, and back.

ELEMENTS
- The working phone reuses the same screens and components as the static phones.
- Below it, outside the phone, a small outline button "Start again".

BEHAVIOR
1. It starts on the lock screen. Tapping the notification opens the disruption screen.
2. The back link opens Home before the switch. "See other journeys" opens the disruption screen again.
3. Tapping journey 1 or 3 opens the check sheet, filled with that journey: "Switch to the 08:02 Green line?" or "Switch to the 08:35 Blue line?". For journey 3, the new trip reads "08:35 Blue line, arrives 09:01". Show its note, and leave out "Leaves from Alder Street".
4. Tapping journey 2 opens a sheet about the ticket: heading "Your pass is not valid on this journey", text "You'll need a different ticket to travel.", inner block with the label "New" and "08:10 Replacement bus, arrives 08:52", main button "Switch anyway", second button "Go back".
5. "Switch trip" and "Switch anyway" open Home with the new trip, filled with the chosen journey.
6. "Go back", the Escape key and a tap on the dimmed screen close a sheet.
7. "Switch back" opens a sheet: heading "The 08:05 is still disrupted", text "Blue line expected back about 08:30. You can still switch back.", main button "Switch back anyway", second button "Keep my new trip". Switching back opens Home before the switch.
8. "Step-free only" on: hide journey 1 and show "1 journey hidden" in small grey text under the label. Off: show it again.
9. "Plan a different trip" and the tabs Plan, Tickets and Account do nothing.

CONSTRAINTS
- A new screen slides in from the right and a sheet rises from the bottom, both in 250 ms. No motion when the system asks for reduced motion.
- When a sheet opens, keyboard focus moves into it. When it closes, focus returns to the button or row that opened it.
- Do not change the static phones, the words, the colors or the sizes.
```

## 4. Direction B

Duplicate the finished file of direction A first. Attach `b2-suggestion.png` and `b3-step-free.png`.

```text
TASK
Turn this board into a second direction, called "B. We suggest". Change only what is listed here. Everything else stays the same as in direction A.

CONTEXT
- The idea of B: we put one journey first and say why. The rider accepts it, or opens the others.
- The concept has to answer: does one clear answer feel helpful, and is it clear why we suggest it?
- b2-suggestion.png is the phone "2. Accept" and b3-step-free.png is the phone "With step-free only on". Follow their order and layout closely. They show a shorter phone and a smaller ticket status than we want. Where a picture and the text differ, the text wins.

ELEMENTS
Board title: "B. We suggest"
Labels from left to right: "Try it", "1. Alert", "Or: Home", "2. Accept", "3. New trip", "With step-free only on"

- "1. Alert" and the notice on "Or: Home": the text is now "Take the 08:02 Green line and arrive by 08:43, 12 min later. Your pass is valid. Reason: Signal failure."
- "2. Compare" becomes "2. Accept". Back link, notice, step-free switch and tab bar stay. Below the switch, show only this:
  1. Heading "Suggested for you", and small grey text "Earliest arrival that your pass covers"
  2. Card with journey 1: times (28 bold) and minutes later on one line, badge and line, "Leaves from Alder Street", ticket status and step-free status, then "This changes today's trip only. We keep your original trip, so you can switch back." (14), then the main button "Switch to this journey"
  3. One row below the card: "Other options" on the left, "2" and a chevron on the right
  4. Second button "Plan a different trip", then small grey text "Times from the journey planner, checked 07:31"
- "3. Check" is removed, because B has no check step.
- "4. New trip" becomes "3. New trip". Its content stays.
- New phone "With step-free only on": the same as "2. Accept", with these changes:
  1. The switch is on, and "1 journey hidden" stands under its label in small grey text
  2. The small grey text under the heading is "Earliest step-free arrival that your pass covers"
  3. The card shows journey 3 with its note, without "Leaves from Alder Street"
  4. "Other options" shows "1"

BEHAVIOR of the "Try it" phone
- "Switch to this journey" switches at once, without a sheet.
- "Other options" opens the remaining journeys as journey rows below it. Tapping one of them opens the sheet from direction A.
- "Step-free only" changes the suggestion as on the last phone.

CONSTRAINTS
- The suggestion is a card. The other journeys stay plain rows.
- Do not change components, colors, sizes or any words that are not listed.
```

## 5. Direction C

Duplicate the finished file of direction A again. Attach `c2-wait-or-go.png` and `c3-waiting.png`.

```text
TASK
Turn this board into a third direction, called "C. Wait or go". Change only what is listed here. Everything else stays the same as in direction A.

CONTEXT
- The idea of C: we ask one question first. Does the rider want to wait for the line, or go another way?
- The concept has to answer: does this question make the decision easier, and does a rider who waits feel looked after?
- c2-wait-or-go.png is the phone "2. Decide" and c3-waiting.png is the phone "4. If the rider waits". Follow their order and layout closely. They show a shorter phone and a smaller ticket status than we want. Where a picture and the text differ, the text wins.

ELEMENTS
Board title: "C. Wait or go"
Labels from left to right: "Try it", "1. Alert", "Or: Home", "2. Decide", "3. If the rider goes", "New trip", "4. If the rider waits"

- "1. Alert" and the notice on "Or: Home": the text is now "Arrive by 09:01 if you wait, or by 08:43 another way. Blue line expected back about 08:30. Reason: Signal failure."
- "2. Compare" becomes "2. Decide". Back link, notice, step-free switch and tab bar stay. Below the switch, show only this. The screen may scroll:
  1. Heading "Wait, or go another way?", and small grey text "You planned to arrive at 08:31."
  2. Card "Wait for the Blue line" (16 semibold) with journey 3 as a journey row
  3. Card "Go another way" (16 semibold) with journeys 1 and 2 as journey rows
  4. Second button "Plan a different trip", then small grey text "Times from the journey planner, checked 07:31"
- "3. Check" becomes "3. If the rider goes": the same sheet, over the new screen "2. Decide", dimmed.
- "4. New trip" becomes "New trip". Its content stays.
- New phone "4. If the rider waits", from top to bottom:
  1. Page title "Home"
  2. Card:
     - "You're waiting for the Blue line" (16 semibold)
     - "08:35 – 09:01" (28 bold), badge B and "Later Blue line train, direct", ticket status and step-free status of journey 3
     - Inner block without a label: "Blue line expected back about 08:30" (16), small grey text "Checked 07:31. We'll alert you if this time moves."
     - Second button "Go another way", then centered small grey text "Other journeys leave at 08:02 and 08:10"
  3. Below the card, small grey text "Original trip: 08:05 Blue line, disrupted"
  4. Tab bar with Home selected

BEHAVIOR of the "Try it" phone
- Tapping journey 3 opens "4. If the rider waits" at once, without a sheet.
- Tapping journey 1 or 2 opens the same sheets as in direction A.
- "Go another way" opens "2. Decide" again.

CONSTRAINTS
- The two cards look equal. Neither answer is marked as better.
- Do not change components, colors, sizes or any words that are not listed.
```

## 6. Compare the two open choices about the look

Optional, in the file of direction A. No pictures.

```text
TASK
Add a second row to the board, below the first one, with the title "Look options". It shows the phones "2. Compare" and "3. Check" once more, with two changes.

ELEMENTS
- Label the first row "Near-black button, plain ticket status".
- Label the second row "Blue button, green ticket status".
- Second row only: main button and a switch that is on use #0A55C4. "✓ Your pass is valid" uses #11652B.

CONSTRAINTS
Do not change the first row, the words, the sizes or the spacing.
```

## 7. Fix one thing

Fill in the brackets. One change per prompt works best. For a color, corner or space, use the edit tool on the preview instead. It needs no prompt.

```text
TASK
Change [one thing] on the phone "[label]".

CONTEXT
Now it is [what you see]. It should be [what you want], because [reason].

CONSTRAINTS
Do not change other phones, words, colors, sizes or components.
```
