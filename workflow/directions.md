# Directions, second set

The designer found the first set too vague to choose from. It showed a single screen, the three options looked alike, and none showed what happens next. The first set stays saved under the tag `directions`.

This set changes **one thing only: who decides, and in what order.** The trip, facts, wording and style are the same in all three.

## The three directions

| | A. You choose | B. We suggest | C. Wait or go |
|---|---|---|---|
| **Idea** | The app shows every journey with the same facts. The rider picks | The app puts one journey first and says why. The rider accepts it or looks at the others | The rider first decides: wait for my line, or go another way? |
| **First thing the rider sees** | Three equal rows, earliest arrival first | One large journey with a button | Two blocks: "Go another way" and "Wait for the Blue line" |
| **Taps from alert to switched** | 3 | 2 | 3 |
| **Best evidence** | No journey type clearly wins (14, 12, 10 and 6 of 42). Only 8 of 18 daily commuters trust the app's suggestions | 26 of 42 did not know what to do when they were told | A later departure was the most common first choice, by two responses (14 of 42). Riders also want to know when their line is back |
| **Main risk** | Most to read and compare in a hurry | A wrong suggestion costs trust. Here, the suggested journey has stairs | Depends on the expected end, which can move or be missing |
| **Choose it if you believe** | Riders know their needs and want the facts | Riders want one answer, fast | The real question is whether it is worth waiting |

C replaces the shared timeline, which scored lowest and was cut off at 200% text.

## Step by step

At 07:29 the rider learns that the 08:05 Blue line train to Castle Quay is disrupted. They planned to arrive at 08:31.

### A. You choose

1. **Alert.** Says the trip is disrupted and the earliest time the rider can still arrive.
2. **Decide.** What happened, then three rows in the same format: times, minutes later, line, ticket, step-free access. Nothing is selected in advance.
3. **Confirm.** Tapping a row opens a sheet with the original and the new trip together. One button: "Switch trip".

### B. We suggest

1. **Alert.** Names the suggested train.
2. **Decide.** One large journey with its arrival, the reason it comes first, ticket, stairs, and a button. The other two follow as smaller rows, with minutes later, ticket and step-free access.
3. **No confirm step.** The screen already shows the original and the new arrival, and the rider can switch back.

The app suggests the earliest arrival that the rider's ticket covers and that fits their step-free setting. If there is none, it suggests nothing and shows the list from A.

### C. Wait or go

1. **Alert.** Gives both answers: when the rider arrives by going another way, and by waiting.
2. **Decide.** Block 1, "Go another way", holds two journeys. Block 2, "Wait for the Blue line", holds the expected end and the later train.
3. **Confirm.** The same sheet as in A. For waiting, it says that the train runs only if the line is back.

If there is no expected end, block 2 says so and offers no train.

## The same in all three

- What happened: reason, expected end, the issuer and the time.
- The "Step-free only" switch.
- Minutes later, ticket status and step-free access on every journey.
- After switching: the new trip on top, the original below it with "Switch back".
- The disruption has ended, and no journeys yet.

## New wording

Everything else comes from [copy.md](copy.md). After the choice, only the chosen direction's lines move there.

| Direction | Where | Copy |
|---|---|---|
| B | Alert text | Take the **08:02** **Green line** and arrive at **08:43**, **12 min** later. Your **pass** is valid. Reason: **Signal failure**. |
| B | Button | Switch to the **08:02** |
| C | Alert text | Go another way and arrive by **08:43**, or wait and arrive about **09:01**. Reason: **Signal failure**. |
| C | Block 1 title | Go another way |
| C | Block 1 detail | Arrive from **08:43** |
| C | Block 2 title | Wait for the **Blue line** |
| C | Block 2 detail | Expected back about **08:30** |
| C | Confirm title | Wait for the **08:35** **Blue line**? |

## Style

The look is a separate decision and is still open. All three sketches use Visual direction's draft: near-black for buttons, color only for line badges and problems, plain rows, one clear button. Components are Ionic in iOS mode.

## How to choose

Open the clickable version and go through each direction once. Then answer two questions:

1. On the way out of the door, which one tells me what to do soonest without hiding something I need?
2. Is there one thing from the other two that I want to keep?
