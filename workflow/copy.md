# Interface copy

**Approved by the designer on December 25, 2026.** Section 12 changes when the direction is chosen. Record any later change in the [decision log](decision-log.md), edit the Copy column, then rerun `scripts/check_states_copy.py`.

**Changed on December 26** after the second look at the rider survey, at the designer's request (decision 21). Two new texts: `journey.access.bus-steps` and `trip.log.in-app`. Five approved texts now show in more places: `screen.source`, `none.plan`, `trip.log.sent`, `filter.label` and `filter.help`.

- **Bold** marks parts that come from data. Keep them bold; the example values are fictional and listed at the end.
- Max is in characters. It is our own working limit, not a platform rule.
- State IDs refer to the [state matrix](state-matrix.md).

**Style**
- Say what the rider can do first, then the reason.
- The reason is free text from the operator, so it stands alone after "Reason:". We never rewrite it.
- No "can't" or "couldn't". Many people misread negative contractions ([GOV.UK style guide](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/)). "We'll" is fine.
- No "Cancel" button. Next to a train, it could mean the train.
- Promise an alert only when push works on that phone.

## 1. Alerts

Push and the Home banner use the same words.

| Key | State | Copy | Max |
|---|---|---|---|
| alert.new.title | S1 S2 S3 | Your **08:05** to **Castle Quay** is disrupted | 40 |
| alert.new.body | S1 S2 S3 | You can still arrive by **08:43**, **12 min** later. **Blue line** expected back about **08:30**. Reason: **Signal failure**. | 120 |
| alert.none.body | S6 | No other journeys yet. We're still looking. **Blue line** expected back about **08:30**. Reason: **Signal failure**. | 120 |
| alert.found.title | S7 | We found a journey to **Castle Quay** | 40 |
| alert.found.body | S7 | **Replacement bus** at **08:10**, arrives **08:52**. Your **pass** is not valid on it. | 120 |
| alert.end-moved.title | S8 | **Blue line** now expected back about **09:15** | 40 |
| alert.end-moved.body | S8 | We told you **08:30** before. See other ways to **Castle Quay**. | 120 |
| alert.again.title | S18 | Your new trip is disrupted too | 40 |
| alert.again.body | S18 | See other ways to **Castle Quay**. **Green line** is affected. Reason: **Staff shortage**. | 120 |
| alert.ended.title | S19 S20 S21 | The **Blue line** disruption has ended | 40 |
| alert.ended.body | S19 | Your **08:05** to **Castle Quay** is no longer affected. | 120 |
| alert.ended-switched.body | S20 | Keep your new trip, or switch back to the **08:05**. Nothing changes unless you choose. | 120 |
| alert.ended-late.body | S21 | It's too late for the **08:05**. See later trains. | 120 |
| alert.ended-late.switched | S21 | It's too late for the **08:05**. Your new trip stays as it is. | 120 |

## 2. Home

| Key | State | Copy | Max |
|---|---|---|---|
| home.action | S1 S2 S3 S7 S8 S18 | See other journeys | 28 |
| home.action.details | S6 S19 S20 S21 | See details | 28 |
| home.trip.disrupted | S1 S4 | Disrupted | 28 |
| home.trip.switched | S16 | Switched from the **08:05** | 28 |
| home.trip.alerts-off | S4 | Disruption alerts are off | 60 |
| home.trip.alerts-off.action | S4 | Change alerts | 28 |
| home.unchecked | S22 | We could not check for disruptions. Last checked **07:31** | 60 |

The Home banner also shows `screen.source`, below the reason. Push does not: it has no room, and the phone already shows when it arrived. `trip.log.sent` or `trip.log.in-app` is below the trip.

## 3. Disruption screen

| Key | State | Copy | Max |
|---|---|---|---|
| screen.title | S1 | Your **08:05** trip is disrupted | 40 |
| screen.end | S1 | **Blue line** expected back about **08:30** | 60 |
| screen.end.moved | S8 | **Blue line** now expected back about **09:15**, not **08:30** | 60 |
| screen.end.unknown | S9 | No expected end given yet | 60 |
| screen.end.passed | S9 | **Blue line** was expected back about **08:30**. Not confirmed yet | 60 |
| screen.reason | S1 | Reason: **Signal failure** | 60 |
| screen.source | S1 S2 S3 S5 S6 S8 S18 | Issued **07:28** by **Network Control**. Updated **07:31** | 60 |
| screen.loading | S1 | Looking for other journeys | 40 |

## 4. Each journey

| Key | State | Copy | Max |
|---|---|---|---|
| journey.later | S1 | **12 min** later | 32 |
| journey.same | S1 | Same arrival time | 32 |
| journey.earlier | S1 | **3 min** earlier | 32 |
| journey.changes | S1 | **Green line** via **Northgate**, **1 change** | 40 |
| journey.direct | S1 | **Replacement bus**, direct | 40 |
| journey.depends | S1 | Runs only if the **Blue line** is back | 40 |
| journey.ticket.valid | S1 | Your **pass** is valid | 32 |
| journey.ticket.not-valid | S10 | Your **pass** is not valid | 32 |
| journey.ticket.unknown | S11 | We could not check your **pass** | 32 |
| journey.access.step-free | S1 S12 | Step-free | 32 |
| journey.access.bus | S1 S12 | Step-free, low-floor bus | 32 |
| journey.access.stairs | S1 | Stairs at **Northgate** | 32 |
| journey.access.bus-steps | S1 S12 | Bus without a low floor | 32 |
| journey.access.unknown | S14 | Step-free access not confirmed | 32 |
| journey.late | S15 | Too late to catch | 32 |
| journey.disrupted | S15 | Now disrupted too | 32 |
| journey.source | S1 | Times from the journey planner, checked **07:31** | 60 |

## 5. Step-free filter

| Key | State | Copy | Max |
|---|---|---|---|
| filter.label | S12 | Step-free only | 28 |
| filter.help | S12 | Hides journeys with stairs, and any we cannot confirm | 60 |
| filter.hidden.one | S12 | **1** journey hidden | 32 |
| filter.hidden.many | S12 | **2** journeys hidden | 32 |
| filter.none | S13 | No step-free journeys right now | 40 |
| filter.show-all | S13 | Show all journeys | 28 |

## 6. No journeys, offline and errors

| Key | State | Copy | Max |
|---|---|---|---|
| none.title | S6 | No other journeys to **Castle Quay** yet | 40 |
| none.checked | S6 S13 | Last checked **07:31** | 60 |
| wait.push | S6 S13 | We'll alert you when we find one. | 60 |
| wait.no-push | S6 S13 | This screen updates when we find one. | 60 |
| none.check | S6 S13 | Check again | 28 |
| none.plan | S1 S6 | Plan a different trip | 28 |
| offline.title | S22 | You're offline | 40 |
| offline.body | S22 | This is what we knew at **07:31**. You can switch when you're back online. | 110 |
| error.title | S23 | We could not load other journeys | 40 |
| error.body | S23 | There may be some we cannot show right now. | 110 |
| error.action | S22 S23 S24 | Try again | 28 |

`none.plan` is also at the end of the list of journeys. It opens the Plan tab with the start and destination filled in.

## 7. Confirming a switch

| Key | State | Copy | Max |
|---|---|---|---|
| confirm.title | S16 | Switch to the **08:02** **Green line**? | 40 |
| confirm.original | S16 | Original: **08:05** **Blue line**, arrives **08:31** | 60 |
| confirm.new | S16 | New: **08:02** **Green line**, arrives **08:43** | 60 |
| confirm.from | S16 | Leaves from **Alder Street** | 60 |
| confirm.kept | S16 | This changes today's trip only. We keep your original trip, so you can switch back. | 110 |
| confirm.action | S16 | Switch trip | 28 |
| confirm.dismiss | S10 S11 S16 S24 | Go back | 28 |
| confirm.ticket.title | S10 | Your **pass** is not valid on this journey | 40 |
| confirm.ticket.body | S10 | You'll need a different ticket to travel. | 110 |
| confirm.ticket.action | S10 | Switch anyway | 28 |
| confirm.ticket.unknown | S11 | We could not check your **pass** for this journey. Check it before you travel. | 110 |
| confirm.late.title | S15 | It's too late for the **08:02** | 40 |
| confirm.late.action | S15 | See other journeys | 28 |
| confirm.failed.title | S24 | We could not switch your trip | 40 |
| confirm.failed.body | S24 | Nothing has changed. | 110 |

## 8. After switching

| Key | State | Copy | Max |
|---|---|---|---|
| trip.switched | S16 | You've switched. You now arrive at **08:43**. | 60 |
| trip.original | S16 | Original trip: **08:05** **Blue line**, disrupted | 60 |
| trip.switch-back | S16 S20 | Switch back | 28 |
| trip.ticket | S10 | Your **pass** is not valid on this trip | 60 |
| trip.ticket.action | S10 | Open Tickets | 28 |
| trip.log.sent | S1 S16 | Alert sent **07:29** | 60 |
| trip.log.in-app | S2 S3 S5 | In the app since **07:29**. No push sent | 60 |
| trip.log.off | S4 | No alert sent. Disruption alerts are off | 60 |

## 9. Switching back, and when the disruption ends

| Key | State | Copy | Max |
|---|---|---|---|
| back.title | S20 | Switch back to the **08:05**? | 40 |
| back.body | S20 | Planned arrival **08:31**. | 110 |
| back.early.title | S17 | The **08:05** is still disrupted | 40 |
| back.early.body | S17 | **Blue line** expected back about **08:30**. You can still switch back. | 110 |
| back.early.action | S17 | Switch back anyway | 28 |
| back.keep | S17 S20 S21 | Keep my new trip | 28 |
| ended.title | S19 S20 S21 | The disruption has ended | 40 |
| ended.body | S19 | Your **08:05** trip is no longer affected. | 110 |
| ended.choose | S20 | Keep your new trip, or switch back to the **08:05**. | 110 |
| ended.late | S21 | It's too late for the **08:05**. | 110 |
| ended.late.switched | S21 | Your new trip stays as it is. | 110 |
| ended.source | S19 S20 S21 | Confirmed **07:50** by **Network Control** | 60 |
| ended.done | S19 | Back to my trip | 28 |
| ended.later | S21 | See later trains | 28 |

## 10. Alert settings

In Account, under Notifications. `filter.label` and `filter.help` are below the three alert choices. It is the same setting as the switch on the disruption screen.

| Key | State | Copy | Max |
|---|---|---|---|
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
| sr.journey | S1 | Leaves **08:02**, arrives **08:43**, **12 minutes** later than planned. **Green line** via **Northgate**, **1 change**. Your **pass** is valid. Stairs at **Northgate**. | 200 |
| sr.badge | S3 | Home, **1** new alert | 60 |
| sr.filter | S12 | **2** journeys shown, **1** hidden | 60 |
| sr.updated | S7 S8 S15 | Journeys updated | 60 |
| sr.switched | S16 | Trip switched. Leaves **08:02**, arrives **08:43** | 110 |

## 12. Depends on the direction

Only the chosen direction's rows stay.

| Key | State | Copy | Max |
|---|---|---|---|
| a.title | S1 | Other ways to **Castle Quay** | 40 |
| a.order | S1 | Earliest arrival first. You planned to arrive at **08:31**. | 60 |
| b.title | S1 | Suggested for you | 40 |
| b.order | S1 | Earliest arrival that your **pass** covers | 60 |
| b.action | S1 | Switch to this journey | 28 |
| b.others | S1 | Other options | 40 |
| c.title | S1 | Compare with your trip | 40 |
| c.order | S1 | Dashed line: your planned arrival, **08:31** | 60 |

## Where each value comes from

| Value | What it is | Source |
|---|---|---|
| 08:05, 08:31, Castle Quay | The rider's trip: leaves, arrives, destination | Saved trip |
| Blue line, Signal failure, 08:30, 09:15 | Affected line, reason, expected end, new expected end | Disruption record |
| Staff shortage | Reason for the second disruption | Disruption record |
| 07:28, 07:31, 07:50, Network Control | Issued, updated, end confirmed, issuer | Not in the record yet; see engineering questions 2 and 3 |
| 07:29 | Alert sent | App log |
| 08:02, 08:43, Green line, Northgate, 1 change, Alder Street | First journey | Journey planner |
| 08:10, 08:52, Replacement bus | Second journey | Journey planner |
| 12 min, 12 minutes, 3 min | Difference from the planned arrival | Worked out by the app |
| 1, 2 | Number of alerts or journeys | Counted by the app |
| pass | Type of ticket the rider holds | Ticketing system |
