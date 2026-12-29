# Interface copy

**Approved by the designer on December 25, 2026.** Record any later change in the [decision log](decision-log.md), edit the Copy column, then rerun `scripts/check_states_copy.py`.

The note on Plan and Tickets, the list of flows and the lines around clickable places belong to the presentation around the app. Their words are not in this file.

**Changed on December 26, at the designer's request**
- After the second look at the rider survey (decision 21): two new texts, `journey.access.bus-steps` and `trip.log.in-app`. Five approved texts show in more places: `screen.source`, `none.plan`, `trip.log.sent`, `filter.label` and `filter.help`.
- With the answers to seven open questions (decision 24): text for every case that had none, and "See later journeys" instead of "See later trains".
- For direction A (decision 23): the texts of B and C are gone. "New", "Original" and "Original trip" are now labels on their own line, without a colon, as in the pictures of A.
- For the build: twelve short texts that the screens needed (`home.today`, `home.trip.line`, `journey.direct.later`, `journey.badge.bus`, `plan.from`, `plan.to`, `settings.page`, `sr.trip` and the four `tab` names), `home.action` on the trip card in S4, and the rule for `home.trip.switched` in section 8. `home.trip.alerts-off` is gone, because `trip.log.off` says the same.
- For the final look (decisions 28 and 29): shorter texts on the disruption screen and the check sheet, as in the [designer's picture](look/). The same short ticket status is on the new trip and under Tickets. The texts of the alerts and the Home banner stay. Texts that the picture shortens are still read aloud in full, see section 11. Four facts that the picture left out stay: who issued the disruption, where the times come from, the words "Step-free only", and "Low-floor bus".
- After the designer tried the final look (decision 30): lines and buses have numbers. L1 replaces Blue line, L4 replaces Green line, and 901 is the replacement bus. A number has no "the" of its own, so three texts lost it: `alert.new.body.later-train`, `journey.depends` and `confirm.title`. `journey.badge.bus` is gone, because the badge shows the number. On the disruption screen, `filter.label` is now only read aloud.
- "Around" replaces "about" for the expected end in every text (decision 33).

**Changed on December 27**
- The prototype shows only the four [main flows](flows.md) (decision 34). This page keeps the texts for every state, because engineers need them. The prototype also has no "Step-free only" in the alert settings. No text has changed.
- Shorter and clearer after the first look (decisions 37 and 38). An alert now says which train to take: `alert.can.later`, `.same` and `.earlier`. New is `trip.route`, on the new trip. `journey.source` and `screen.issued` are shorter. `filter.hidden.one` and `filter.hidden.many` are gone: only screen readers hear how many journeys are hidden.

**Changed on December 29**
- The prototype has three flows and no alert settings any more (decision 42). The texts of the settings stay here for engineers.
- After the designer went through the iPhone version (decisions 43 to 46): `trip.switched` is now a title, and the new `trip.switched.arrives` is the line below it. Together they have the same words as before. `confirm.kept` and `confirm.kept.tonight` are gone. The three `trip.log` texts are not on Home any more, see section 8.
- For Android: the app has a name now, NextLine (decision 52). See section 1.

**How to read it**
- **Bold** marks parts that come from data. Keep them bold; the example values are fictional and listed at the end.
- Max is in characters. It is our own working limit, not a platform rule.
- State IDs refer to the [state matrix](state-matrix.md).

**Style**
- Say what the rider can do first, then the reason.
- The reason is free text from the operator. It stands alone, after "Reason:" in an alert and as the first sentence on the disruption screen. We never rewrite it.
- No "can't" or "couldn't". Many people misread negative contractions ([GOV.UK style guide](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/)). "We'll" is fine.
- No "Cancel" button. Next to a train, it could mean the train.
- Promise an alert only when push works on that phone.
- An alert never mentions step-free access. People nearby can read a locked phone.
- Lines and buses have numbers. A line is "L4". A bus is "bus 901" in a sentence, "Bus 901" at the start of one, and "901" on its badge. No "the" in front of the number alone: "Switch to bus 901?", "Runs only if L1 is back". "The" stays where it belongs to another word: "Switch to the 08:35 L1?", "The L1 disruption has ended".
- Say "journeys", not "trains", in a text for every rider. The rider's own trip can be by bus.

## 1. Alerts

Push and the Home banner use the same words.

The app has an invented name, NextLine (decision 52). It shows in one place: on Android, the first line of an alert is "NextLine · now". An alert on iPhone shows only the icon. The name stands in `src/appName.ts`.

| Key | State | Copy | Max |
|---|---|---|---|
| alert.new.title | S1 S2 S3 | Your **08:05** to **Castle Quay** is disrupted | 40 |
| alert.new.body | S1 S2 S3 | Take the **08:02** **L4** to arrive by **08:43**, **12 min** later. **L1** expected back around **08:30**. Reason: **Signal failure**. | 120 |
| alert.new.body.later-train | S1 S2 S3 S7 | You can wait for the **08:35**. It runs only if **L1** is back, expected around **08:30**. Reason: **Signal failure**. | 120 |
| alert.none.body | S6 | No other journeys yet. We're still looking. **L1** expected back around **08:30**. Reason: **Signal failure**. | 120 |
| alert.found.title | S7 | We found a journey to **Castle Quay** | 40 |
| alert.found.body | S7 | **Bus 901** at **08:10**, arrives **08:52**. Your **pass** is not valid on it. | 120 |
| alert.found.body.valid | S7 | **Bus 901** at **08:10**, arrives **08:52**. Your **pass** is valid on it. | 120 |
| alert.found.body.unknown | S7 | **Bus 901** at **08:10**, arrives **08:52**. We could not check your **pass**. | 120 |
| alert.end-moved.title | S8 S9 | **L1** now expected back around **09:15** | 40 |
| alert.end-moved.body | S8 | We told you **08:30** before. See other ways to **Castle Quay**. | 120 |
| alert.end-withdrawn.title | S8 S9 | **L1** may not be back by **08:30** | 40 |
| alert.again.title | S18 | Your new trip is disrupted too | 40 |
| alert.again.body | S18 | See other ways to **Castle Quay**. **L4** is affected. Reason: **Staff shortage**. | 120 |
| alert.ended.title | S19 S20 S21 | The **L1** disruption has ended | 40 |
| alert.ended.body | S19 | Your **08:05** to **Castle Quay** is no longer affected. | 120 |
| alert.ended-switched.body | S20 | Keep your new trip, or switch back to the **08:05**. Nothing changes unless you choose. | 120 |
| alert.ended-late.body | S21 | It's too late for the **08:05**. See later journeys. | 120 |
| alert.ended-late.switched | S21 | It's too late for the **08:05**. Your new trip stays as it is. | 120 |

### Sentences for the other cases

The full texts above are the usual cases. For the others, the app puts these sentences together and ends each one with a period. The limits keep every combination within 120 characters.

| Key | State | Copy | Max |
|---|---|---|---|
| alert.can.later | S1 S2 S3 | Take the **08:02** **L4** to arrive by **08:43**, **12 min** later | 60 |
| alert.can.same | S1 S2 S3 | Take the **07:50** **L4** to arrive by **08:31**, as planned | 60 |
| alert.can.earlier | S1 S2 S3 | Take the **07:47** **L4** to arrive by **08:28**, **3 min** earlier | 60 |
| alert.can.ticket.not-valid | S1 S2 S3 S10 | Other journeys need a different ticket | 54 |
| alert.can.ticket.unknown | S1 S2 S3 S11 | There are other journeys. We could not check your **pass** | 54 |
| alert.can.none | S6 S8 S9 S18 | No other journeys yet. We're still looking | 54 |
| alert.can.none.step-free | S1 S2 S3 S8 S9 S13 S18 | No journeys fit your settings yet. We're still looking | 54 |
| alert.can.see | S8 S9 S18 | See other ways to **Castle Quay** | 54 |
| alert.told | S8 | We told you **08:30** before | 54 |
| alert.end-withdrawn.body | S8 S9 | No new end time yet | 54 |
| alert.end.unknown | S1 S2 S3 S9 | **L1** is affected. No end time yet | 39 |
| alert.end.passed | S1 S2 S3 S9 | **L1** was expected back around **07:30** | 39 |
| line.affected | S9 S18 | **L4** is affected | 39 |

### What the rider can do

Use the first case that is true:

1. Journeys could not load: `error.title`.
2. No journeys: `alert.can.none`. If the step-free filter leaves none: `alert.can.none.step-free`.
3. The ticket covers a journey that does not depend on the disrupted line: `alert.can.later`, `.same` or `.earlier`, for the earliest arrival.
4. The ticket covers only later trains that depend on the line: the full text `alert.new.body.later-train`.
5. At least one ticket could not be checked: `alert.can.ticket.unknown`.
6. The ticket covers none: `alert.can.ticket.not-valid`.

### The whole alert

| Alert | Title | Body, in this order |
|---|---|---|
| First alert about a disruption (S1, S2, S3, S6) | `alert.new.title` | One of the six cases. Case 4 is already the whole body. After the others, the line: `screen.end`, `alert.end.unknown` if no end time was given, or `alert.end.passed` if it passed without an update. Then `screen.reason` |
| Journey found (S7, also after S18 without journeys) | `alert.found.title` | By ticket: `alert.found.body.valid`, `alert.found.body` or `alert.found.body.unknown`. If the journey depends on the disrupted line: `alert.new.body.later-train` |
| End time moves (S8) | `alert.end-moved.title` | `alert.told`. Then `alert.can.see`, or case 1 or 2 |
| End time given for the first time (S9) | `alert.end-moved.title` | `alert.can.see`, or case 1 or 2 |
| End time withdrawn (S9) | `alert.end-withdrawn.title` | `alert.end-withdrawn.body`. Then `alert.can.see`, or case 1 or 2 |
| New trip disrupted too (S18) | `alert.again.title` | `alert.can.see`, or case 1 or 2. Then `line.affected` and `screen.reason` |

After a withdrawal, the next time we get counts as given for the first time. The S18 alert waits for the journey planner, as the first alert does.

## 2. Home

| Key | State | Copy | Max |
|---|---|---|---|
| home.action | S1 S2 S3 S4 S7 S8 S18 | See other journeys | 28 |
| home.action.details | S6 S19 S20 S21 | See details | 28 |
| home.today | S1 S4 S20 | Today | 28 |
| home.trip.to | S1 S4 | to **Castle Quay** | 40 |
| home.trip.disrupted | S1 S4 | Disrupted | 28 |
| home.trip.switched | S16 S18 S20 S21 | Switched from the **08:05** | 28 |
| home.trip.alerts-off.action | S4 | Change alerts | 28 |
| home.unchecked | S22 | We could not check for disruptions. Last checked **07:31** | 60 |
| tab.home | S1 | Home | 28 |
| tab.plan | S1 | Plan | 28 |
| tab.tickets | S1 | Tickets | 28 |
| tab.account | S1 | Account | 28 |

The Home banner also shows `screen.source`, below the reason. Push does not: it has no room, and the phone already shows when it arrived.

With alerts off (S4) there is no banner, so `home.action` is on the trip card.

`home.trip.to` follows the badge with the number of the line.

The tabs already exist in the app. Page titles and back links use the same words.

## 3. Disruption screen

| Key | State | Copy | Max |
|---|---|---|---|
| screen.title | S1 | **08:05** **L1** disrupted | 40 |
| screen.now | S1 | **Signal failure**. Expected back around **08:30**. | 70 |
| screen.now.moved | S8 | **Signal failure**. Now expected back around **09:15**, not **08:30**. | 70 |
| screen.now.unknown | S9 | **Signal failure**. No expected end given yet. | 70 |
| screen.now.passed | S9 | **Signal failure**. Was expected back around **08:30**. Not confirmed yet. | 80 |
| screen.issued | S1 S6 S8 S9 S18 | Disruption from **Network Control**, issued **07:28** | 60 |
| screen.end | S1 | **L1** expected back around **08:30** | 60 |
| screen.reason | S1 | Reason: **Signal failure** | 60 |
| screen.source | S1 S2 S3 S5 S6 S8 S18 | Issued **07:28** by **Network Control**. Updated **07:31** | 60 |
| screen.loading | S1 | Looking for other journeys | 40 |

- **Header:** `screen.title`, then one of the four `screen.now` texts. The title names the line, so nothing below it does.
- **End of the page:** `journey.source`, then `screen.issued`. Each one says what it is about, so nobody takes the times for the operator's.
- **Only in alerts and on Home:** `screen.end` and `screen.reason` are sentences of the alerts in section 1. `screen.source` is on the Home banner.

## 4. Journeys

| Key | State | Copy | Max |
|---|---|---|---|
| list.title | S1 | Other ways to **Castle Quay** | 40 |
| list.order | S1 | Planned arrival **08:31** | 60 |
| journey.later | S1 | +**12 min** | 32 |
| journey.same | S1 | Same arrival time | 32 |
| journey.earlier | S1 | **3 min** earlier | 32 |
| journey.changes | S1 S16 | via **Northgate** · **1 change** | 40 |
| journey.direct | S16 S21 | Direct | 40 |
| journey.direct.bus | S1 S16 | **Replacement** · Direct | 40 |
| journey.direct.depends | S1 S10 | Direct if service resumes | 40 |
| journey.depends | S10 S16 | Runs only if **L1** is back | 40 |
| journey.ticket.valid | S1 S16 | **Pass** valid | 32 |
| journey.ticket.not-valid | S10 | **Pass** not valid | 32 |
| journey.ticket.unknown | S11 | **Pass** not checked | 32 |
| journey.access.step-free | S1 S12 S16 | Step-free | 32 |
| journey.access.bus | S1 S12 S16 | Low-floor bus | 32 |
| journey.access.stairs | S1 S16 | Stairs at **Northgate** | 32 |
| journey.access.bus-steps | S1 S12 S16 | Bus without a low floor | 32 |
| journey.access.unknown | S14 | Step-free access not confirmed | 32 |
| journey.late | S15 | Too late to catch | 32 |
| journey.disrupted | S15 | Now disrupted too | 32 |
| journey.source | S1 | Times from the journey planner at **07:31** | 60 |

- **Heading:** the screen shows only the place. "Other ways to" is read aloud.
- **Badge:** the number of the line or bus, from the operator. The text after it does not repeat the number.
- **A train that needs the line back:** `journey.direct.depends` on the list. The check sheet, the ticket sheet and the new trip say `journey.depends`. So does a journey with a change on the list, on a line of its own. A rider who picks that train has to know it.
- **Icons** stand beside words. Only the step-free switch has icons alone, see section 5. The wheelchair beside "Low-floor bus" means step-free, so the text read aloud says both.

## 5. Step-free filter

| Key | State | Copy | Max |
|---|---|---|---|
| filter.label | S12 | Step-free only | 28 |
| filter.help | S12 | Hides journeys with stairs, and any we cannot confirm | 60 |
| filter.none | S13 | No step-free journeys right now | 40 |
| filter.show-all | S13 | Show all journeys | 28 |

On the disruption screen, the switch shows two icons without words. `filter.label` is its spoken name. How many journeys it hides is only read aloud, with `sr.filter`. In the alert settings, the words are visible and `filter.help` explains them. The prototype does not show that setting (decision 34).

## 6. No journeys, offline and errors

| Key | State | Copy | Max |
|---|---|---|---|
| none.title | S6 | No other journeys to **Castle Quay** yet | 40 |
| none.checked | S6 S13 | Last checked **07:31** | 60 |
| wait.push | S6 S13 | We'll alert you when we find one. | 60 |
| wait.no-push | S6 S13 | This screen updates when we find one. | 60 |
| none.check | S6 S13 | Check again | 28 |
| none.plan | S1 S6 | Plan a different trip | 28 |
| plan.from | S1 S6 | From | 28 |
| plan.to | S1 S6 | To | 28 |
| offline.title | S22 | You're offline | 40 |
| offline.body | S22 | This is what we knew at **07:31**. You can switch when you're back online. | 110 |
| error.title | S23 | We could not load other journeys | 40 |
| error.body | S23 | There may be some we cannot show right now. | 110 |
| error.action | S22 S23 S24 | Try again | 28 |

`wait.push` shows only when the rider has chosen push and the phone allows it. In every other case it is `wait.no-push`: alerts only in the app, alerts off, or push blocked.

`none.plan` is also at the end of the list of journeys. It opens the Plan tab, with the start and the destination filled in under `plan.from` and `plan.to`.

## 7. Confirming a switch

| Key | State | Copy | Max |
|---|---|---|---|
| confirm.title | S16 | Switch to **L4**? | 40 |
| confirm.title.later | S16 S21 | Switch to the **08:35** **L1**? | 40 |
| confirm.original | S10 S11 S16 | **08:05** – **08:31** · **L1** | 60 |
| confirm.from | S10 S11 S16 | Leaves from **Alder Street** | 60 |
| confirm.from.changes | S10 S11 S16 | From **Alder Street** · **1 change** | 60 |
| confirm.from.direct | S10 S11 S16 | From **Alder Street** · Direct | 60 |
| confirm.action | S16 | Switch trip | 28 |
| confirm.dismiss | S10 S11 S16 S24 | Go back | 28 |
| confirm.ticket.title | S10 | Your **pass** is not valid on this journey | 40 |
| confirm.ticket.body | S10 | You'll need a different ticket to travel. | 110 |
| confirm.ticket.action | S10 | Switch anyway | 28 |
| confirm.ticket.unknown | S11 | We could not check your **pass** for this journey. Check it before you travel. | 110 |
| confirm.late.title | S15 | It's too late for the **08:02** | 40 |
| confirm.disrupted.title | S15 | The **08:02** is now disrupted too | 40 |
| confirm.late.action | S15 | See other journeys | 28 |
| confirm.failed.title | S24 | We could not switch your trip | 40 |
| confirm.failed.body | S24 | Nothing has changed. | 110 |

- **One layout for all three sheets** (S10, S11, S16): the journey as a card, then `trip.original.label` with `confirm.original`. S10 has its own title, text and button. S11 adds `confirm.ticket.unknown`.
- `confirm.title.later` is for a later train on the line of the original trip. Without the time, the question would name the disrupted line.
- `confirm.from` is only read aloud, on the sheets.
- `confirm.late.action` is the button below both S15 titles.

## 8. After switching

| Key | State | Copy | Max |
|---|---|---|---|
| trip.switched | S16 | You've switched | 28 |
| trip.switched.arrives | S16 | You now arrive at **08:43**. | 60 |
| trip.original.label | S10 S11 S16 S20 | Original trip | 28 |
| trip.route | S16 S18 S20 S21 | From **Alder Street** to **Castle Quay** | 60 |
| trip.original | S16 | **08:05** **L1**, disrupted | 60 |
| trip.original.ended | S20 | **08:05** **L1**, no longer affected | 60 |
| trip.switch-back | S16 S20 | Switch back | 28 |
| trip.ticket | S10 | Your **pass** is not valid on this trip | 60 |
| trip.ticket.action | S10 | Open Tickets | 28 |
| trip.log.sent | S1 S16 | Alert sent **07:29** | 60 |
| trip.log.in-app | S2 S3 S5 | In the app since **07:29**. No push sent | 60 |
| trip.log.off | S4 | No alert sent. Disruption alerts are off | 60 |

`trip.switched` stands in the header of Home, below the page title, with `trip.switched.arrives` below it, as long as the new arrival time holds. `home.trip.switched` replaces both when the new trip runs only if the disrupted line is back, when it is disrupted too, and when the first disruption has ended.

Below the card are `trip.original.label` with `trip.original`, and `trip.switch-back` as a button.

The three `trip.log` texts are the record of what the rider was told. They belong in an alert history: a screen of its own with past alerts, not the page with the alert settings (section 10). It is not in the prototype (decision 45). There, `home.trip.alerts-off.action` stands beside `trip.log.off`.

## 9. Switching back, and when the disruption ends

| Key | State | Copy | Max |
|---|---|---|---|
| back.title | S20 | Switch back to the **08:05**? | 40 |
| back.body | S20 | Planned arrival **08:31**. | 110 |
| back.early.title | S17 | The **08:05** is still disrupted | 40 |
| back.early.body | S17 | **L1** expected back around **08:30**. You can still switch back. | 110 |
| back.early.body.unknown | S17 | No expected end given yet. You can still switch back. | 110 |
| back.early.body.passed | S17 | **L1** was expected back around **08:30**. Not confirmed yet. You can still switch back. | 110 |
| back.early.action | S17 | Switch back anyway | 28 |
| back.keep | S17 S20 S21 | Keep my new trip | 28 |
| ended.title | S19 S20 S21 | The disruption has ended | 40 |
| ended.body | S19 | Your **08:05** trip is no longer affected. | 110 |
| ended.choose | S20 | Keep your new trip, or switch back to the **08:05**. | 110 |
| ended.late | S21 | It's too late for the **08:05**. | 110 |
| ended.late.switched | S21 | Your new trip stays as it is. | 110 |
| ended.source | S19 S20 S21 | Confirmed **07:50** by **Network Control** | 60 |
| ended.done | S19 | Back to my trip | 28 |
| ended.later | S21 | See later journeys | 28 |

At the end after a switch (S20), the disruption screen shows both trips: the new one with `journey.later` and `back.keep`, then the original with `home.trip.to` and `trip.switch-back`. Each button acts at once. `back.title` is for "Switch back" on Home. Read aloud, the new trip begins with `sr.journey.later`.

## 10. Alert settings

In Account, under Notifications. `filter.label` and `filter.help` are below the three alert choices. It is the same setting as the switch on the disruption screen. The prototype leaves this setting out (decision 34).

| Key | State | Copy | Max |
|---|---|---|---|
| settings.page | S3 S4 S5 | Notifications | 28 |
| settings.title | S3 S4 S5 | Disruption alerts | 40 |
| settings.help | S3 S4 S5 | Only about trips you saved or planned | 60 |
| settings.push | S5 | Push | 28 |
| settings.push.help | S5 | On your lock screen and in the app | 60 |
| settings.in-app | S3 | In-app only | 28 |
| settings.in-app.help | S3 | You see alerts when you open the app | 60 |
| settings.off | S4 | Off | 28 |
| settings.off.help | S4 | No alerts. Disrupted trips are still marked | 60 |
| settings.offers | S3 S4 S5 | Offers and news | 40 |
| settings.offers.help | S3 S4 S5 | Separate from disruption alerts | 60 |
| settings.blocked.title | S5 | Push is blocked on this phone | 40 |
| settings.blocked.body | S5 | Until you allow it in your phone's settings, alerts show only in the app. | 110 |
| settings.blocked.action | S5 | Open phone settings | 28 |

## 11. Screen reader text

| Key | State | Copy | Max |
|---|---|---|---|
| sr.journey | S1 | Leaves **08:02**, arrives **08:43**, **12 minutes** later than planned. **L4** via **Northgate**, **1 change**. **Pass** valid. Stairs at **Northgate**. | 200 |
| sr.journey.later | S1 | Leaves **08:02**, arrives **08:43**, **12 minutes** later than planned | 70 |
| sr.journey.same | S1 | Leaves **07:50**, arrives **08:31** as planned | 70 |
| sr.journey.earlier | S1 | Leaves **07:47**, arrives **08:28**, **3 minutes** earlier than planned | 70 |
| sr.line.changes | S1 S16 | **L4** via **Northgate**, **1 change** | 50 |
| sr.line.direct | S1 S16 | **Replacement bus 901**, direct | 50 |
| sr.line.depends | S1 S10 | **L1**, direct if service resumes | 50 |
| sr.line.to | S1 S4 | **L1** to **Castle Quay** | 50 |
| sr.access.bus | S1 S12 S16 | Step-free, low-floor bus | 32 |
| sr.original | S10 S11 S16 | **08:05** **L1**, arrives **08:31** | 60 |
| sr.trip | S1 S16 | Leaves **08:05**, arrives **08:31** | 60 |
| sr.badge | S3 | Home, **1** new alert | 60 |
| sr.badge.many | S3 | Home, **2** new alerts | 60 |
| sr.filter | S12 | **2** journeys shown, **1** hidden | 60 |
| sr.filter.one | S12 | **1** journey shown, **2** hidden | 60 |
| sr.updated | S7 S8 S15 | Journeys updated | 60 |
| sr.switched | S16 | Trip switched. Leaves **08:02**, arrives **08:43** | 110 |

- **A journey:** `sr.journey` is the usual case. For the others, start with `sr.journey.later`, `.same` or `.earlier`. Then comes one of the `sr.line` texts instead of the badge and the words beside it. After that, read what the journey shows: a reason such as `journey.late`, the ticket, and the step-free status. For a low-floor bus, that is `sr.access.bus`. End each part with a period.
- **On a sheet:** the same, with `confirm.from` after the line. `sr.original` replaces `confirm.original`.
- **The times on a trip card** are read as `sr.trip`.
- **The badge on the Home tab** counts the banners waiting there, not every alert sent. It clears when the rider opens Home.
- **Sheets and the notice** take their spoken name from their own title, so they need no text here.

## Where each value comes from

| Value | What it is | Source |
|---|---|---|
| 08:05, 08:31, Castle Quay | The rider's trip: leaves, arrives, destination | Saved trip |
| L1, Signal failure, 08:30, 09:15, 07:30 | Affected line, reason, expected end, new expected end, expected end that has passed | Disruption record |
| Staff shortage | Reason for the second disruption | Disruption record |
| 07:28, 07:31, 07:50, Network Control | Issued, updated, end confirmed, issuer | Not in the record yet; see engineering questions 2 and 3 |
| 07:29 | Alert sent | App log |
| 08:02, 08:43, L4, Northgate, 1 change, Alder Street | First journey | Journey planner |
| 08:10, 08:52, Bus 901, Replacement bus 901 | Second journey | Journey planner |
| 08:35 | Later train on the rider's own line | Journey planner |
| 07:47, 08:28 | L4 journey that arrives earlier | Journey planner |
| 07:50 | L4 journey that arrives as planned | Journey planner |
| Replacement | Kind of service, beside the badge | Journey planner |
| 12 min, 12 minutes, 3 min, 3 minutes | Difference from the planned arrival | Worked out by the app |
| 1, 2 | Number of alerts or journeys | Counted by the app |
| pass, Pass | Type of ticket the rider holds | Ticketing system |
