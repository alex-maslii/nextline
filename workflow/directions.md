# Directions

Three ways from an alert to a new trip. **The designer chose A, "You choose", on December 26, 2026** (decision 1). B and C stay on this page as the rejected options, so a reviewer can see what we compared.

**Old names on this page:** the comparison stays as it was when the designer chose, so its pictures and texts say Blue line (now L1), Green line (now L4), replacement bus (now 901), and "about" (now "around"). Since December 27, the alert in A also says which train to take, as in B ([decision 38](decision-log.md)).

This set comes from research into transit apps, rider studies and the business. It replaces the first sketches, which are saved under the tag `directions`. All pictures come from [screens.html](sketches/screens.html). Download it to see every screen in a browser. The prototype has the designer's [final look](visual-direction.md), with shorter words on "Compare" and "Check". The sources are linked below and in [references](references.md).

## Why these three

**The niche.** This is a transit operator's own app. Riders often hold a pass and follow a timetable, and a disruption affects everyone on the line at once. The way out is another line, a bus or waiting, and the pass may not cover it. Ride-hailing apps solve a different problem, so we take only their look.

**The business** needs fewer riders who have to ask support what to do next, more affected riders who open other journeys, and fewer riders who say that nobody told them.

**The riders** do not agree on the best way out. In a UK survey of rail passengers, 41% would stay at the station and wait for updates in a severe delay. Another 43% would take another train, route or type of transport ([page 47][dft47]). Our 42 riders split too: later departure 14, other line 12, bus 10, voucher 6.

So the directions differ in what the rider decides first: which journey to take (A), whether to accept our suggestion (B), or whether to wait (C).

## The same in all three

- The alert is a push or the Home banner, with the same words. Its title is "Your 08:05 to Castle Quay is disrupted". The banner adds the issuer and the time. Tapping it opens the disruption screen.
- That screen starts with what happened, the expected end, the reason and the source. The "Step-free only" switch is below.
- Every journey shows its times, minutes later, line, ticket status and step-free status. "Plan a different trip" is below them.
- After a switch, Home shows the new trip. The original trip and "Switch back" are below it.

## A. You choose (chosen)

**The difference:** we show up to three equal journeys, and the rider compares them.

| 1. Alert | 2. Compare | 3. Check | 4. New trip |
|---|---|---|---|
| <img src="sketches/a1-alert.png" width="180" alt="Lock screen alert: Your 08:05 to Castle Quay is disrupted. You can still arrive by 08:43, 12 min later"> | <img src="sketches/a2-compare.png" width="180" alt="Disruption screen with three journeys, earliest arrival first. Each one shows times, line, ticket status and step-free status"> | <img src="sketches/a3-check.png" width="180" alt="Sheet: Switch to the 08:02 Green line? It shows the new trip, the original trip and two buttons, Switch trip and Go back"> | <img src="sketches/switched.png" width="180" alt="Home with the new trip. The original trip and the Switch back button are below it"> |

1. **Alert.** "You can still arrive by 08:43, 12 min later. Blue line expected back about 08:30. Reason: Signal failure."
2. **Compare.** "Other ways to Castle Quay", earliest arrival first: the 08:02 Green line, the 08:10 replacement bus, and the 08:35 Blue line train that runs only if the line is back. The rider taps one.
3. **Check.** A sheet shows the new journey, where it leaves from, and the original trip. The rider taps "Switch trip" or "Go back".
4. **New trip.** Home shows the 08:02 Green line, arriving at 08:43.

- **Supported by:** the split between waiting and moving on. Great Western Railway now lists the full range of options and adds a recommendation ([page 25][tf25]). [Google Maps](https://mobbin.com/screens/9163ca46-ad72-42f2-8756-7143c036cea1) shows the same facts for every journey.
- **For the business:** one screen shows riders what they can do next. It works in every approved state, also with one journey or none.
- **Main risk:** riders have the most to read in a hurry: three rows with time, line, ticket and step-free status.
- **Our survey, for:** no first choice has a majority, and 10 of 18 daily commuters did not rate trust in our suggestions 4 or 5. **Against:** 26 of 42 did not know what to do, and three rows still leave the choice to them.
- **Extra work:** none of its own. Its [states](state-matrix.md) and all its [texts](copy.md) are approved.

## B. We suggest (rejected)

**The difference:** we put one journey first and say why, and the rider accepts it or opens the others.

| 1. Alert | 2. Accept | With "Step-free only" on |
|---|---|---|
| <img src="sketches/b1-alert.png" width="180" alt="Lock screen alert: Take the 08:02 Green line and arrive by 08:43, 12 min later. Your pass is valid"> | <img src="sketches/b2-suggestion.png" width="180" alt="Suggested for you: a card with the 08:02 Green line and the button Switch to this journey. Other options are below it"> | <img src="sketches/b3-step-free.png" width="180" alt="The same screen suggests the 08:35 Blue line train and says that one journey is hidden"> |

1. **Alert.** "Take the 08:02 Green line and arrive by 08:43, 12 min later. Your pass is valid. Reason: Signal failure."
2. **Accept.** "Suggested for you. Earliest arrival that your pass covers." A card shows the 08:02 Green line, where it leaves from, and that only today's trip changes. The rider taps "Switch to this journey". There is no check step.
3. **New trip.** The same as in A.

"Other options" opens the other journeys. Choosing one of them uses the sheet from A.

- **Supported by:** UK commuters know other ways but still want to be told what to do ([page 7][dft7]). 26 of our 42 riders did not know what to do when they were told. [Citymapper](https://mobbin.com/screens/fe8164b0-c35f-4ef6-9cd7-c7675303b682) puts one journey first, with the reason.
- **Our survey, for:** 27 of 41 trust the app to suggest a journey, and 23 of 41 disagree that they would rather work it out themselves. Occasional riders trust it most, 8 of 10. **Against:** trust is lowest among those who ride most: 4 of 13 with 10 or more trips a week.
- **For the business:** it is the shortest path. Riders may never open the other journeys, so we would have to count switches too.
- **Main risk:** a poor suggestion costs trust, and only 8 of our 18 daily commuters trust the app's suggestions. With "Step-free only" on, we would suggest the 08:35 Blue line train. The bus arrives 9 minutes earlier, but the pass does not cover it.
- **Extra work, the rule:** the [approved rule for the alert time](state-matrix.md) is a start. It does not say what to suggest when the pass covers no journey, when it could not be checked, or when it covers only a train that depends on the disrupted line. The alert and the step-free reason need new text.
- **Extra work, the check:** three approved states use the check sheet that B skips: too late for this journey (S15), today's trip only (S16) and could not switch (S24). In B the card shows these texts itself: "This changes today's trip only" above the button, and the other two in place of it, with "See other journeys" or "Try again".

## C. Wait or go (rejected)

**The difference:** we ask one question first: wait for the line, or go another way?

| 1. Alert | 2. Decide | 4. If the rider waits |
|---|---|---|
| <img src="sketches/c1-alert.png" width="180" alt="Lock screen alert: Arrive by 09:01 if you wait, or by 08:43 another way"> | <img src="sketches/c2-wait-or-go.png" width="180" alt="Wait, or go another way? The 08:35 Blue line train is in the first group. The Green line and the bus are in the second"> | <img src="sketches/c3-waiting.png" width="180" alt="Home says: You are waiting for the Blue line. It shows the 08:35 train, the expected end and the button Go another way"> |

1. **Alert.** "Arrive by 09:01 if you wait, or by 08:43 another way. Blue line expected back about 08:30. Reason: Signal failure."
2. **Decide.** "Wait, or go another way?" The first group is "Wait for the Blue line", with the 08:35 train. The second is "Go another way", with the Green line and the bus. The rider taps one.
3. **If the rider goes.** The sheet from A, then the new trip on Home.
4. **If the rider waits.** No sheet. Home says "You're waiting for the Blue line" and shows the 08:35 train, the expected end and when we last checked. "Go another way" stays one tap away.

- **Supported by:** the 41% who would wait for updates, although that does not always mean waiting for their line. A UK passenger watchdog asks operators to say clearly when riders should wait ([page 9][tf9]). A later departure was the most common first choice of our riders, but only by two answers.
- **Our survey, for:** R030 wants a later train on the same line, and R014 mostly needs the expected end. **Against:** 28 of 42 want something other than a later departure first.
- **For the business:** riders who wait get a status to follow. In our research, riders want the expected end and a way back to their line.
- **Main risk:** it needs an expected end, which can move or be missing. The alert also gives an arrival time that depends on the disrupted line. The approved [alert rules](state-matrix.md) do not allow that.
- **Extra work:** a "waiting" state and screen that are not in the approved matrix, and about eight new texts.

## Compare

| | A. You choose | B. We suggest | C. Wait or go |
|---|---|---|---|
| **First on the screen** | Up to three equal journeys | One journey with a button | Wait, or go another way |
| **Taps from alert to switched** | 3 | 2 | 3 |
| **Taps to wait for the later train** | 3 | 4 | 2 |
| **No expected end** | The later train drops out | The suggestion may change | It becomes A |
| **Extra work** | None | A rule, two texts, and three states on the card | A state, a screen and about eight texts |
| **Choose it if you believe** | Riders know what they need | Riders want one answer, fast | Most riders would rather wait |

## Why A

The designer chose A as we recommended. These were our reasons.

A hides nothing. In our example, its first row is the journey that B suggests and its last row is the wait that C offers. It also needs no new states.

If a test shows that riders get stuck on three rows, we can make the first row larger. That is B, built from the same parts.

**The survey was checked again on December 26, before the choice, and A stayed our recommendation.** The strongest point for B is that most riders want help, and A gives it too: its first row is the earliest arrival. The strongest point against B is that daily commuters trust suggestions least, and they ride most. The check also found five small gaps. They were the same in A, B and C, so they do not affect this choice, and they are now closed: see the [research summary](research-summary.md).

Our survey is small and riders chose to take part, so its counts show a tendency, not proof. No direction has been tested with riders yet.

[dft7]: https://assets.publishing.service.gov.uk/media/60b89536e90e0743a210ddda/passenger-experience-of-disruption-handling-report.pdf#page=7
[dft47]: https://assets.publishing.service.gov.uk/media/60b89536e90e0743a210ddda/passenger-experience-of-disruption-handling-report.pdf#page=47
[tf9]: https://d3cez36w5wymxj.cloudfront.net/wp-content/uploads/2026/01/22092923/Disruption-Improving-Passenger-Experience-Jan26.pdf#page=9
[tf25]: https://d3cez36w5wymxj.cloudfront.net/wp-content/uploads/2026/01/22092923/Disruption-Improving-Passenger-Experience-Jan26.pdf#page=25
