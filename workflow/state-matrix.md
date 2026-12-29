# State matrix

**Approved by the designer on December 25, 2026.** Record any later scope change in the [decision log](decision-log.md), then edit the Build column: `P0`, `P1`, `Notes` or `Cut`. The words for each state are in [copy.md](copy.md).

**Changed on December 26, at the designer's request.** There are still 24 states.
- After the [second look at the rider survey](research-summary.md) (decision 21): U2 and U10, and the states S1, S2, S3, S5, S6, S8, S12 and S18.
- With direction A, "You choose" (decision 23), and the answers to seven open questions (decision 24): answers 4, 5 and 7 to 13, the states S1, S2, S3, S9, S16, S18, S20 and S21, and engineering questions 5 and 10.
- S4 now also links to the other journeys, because without a banner the rider had no way to them.

**Changed on December 27, at the designer's request** (decision 34). The prototype shows only the [main flows](flows.md): S1, S3, S4, S6, S10, S12, S16, S17, S19 and S20. All other states have "Notes" in the Build column: they are instructions for engineers, without a screen in the prototype. After the first look (decisions 37 and 38): S12, S16 and S20.

**Changed on December 29, at the designer's request** (decision 42). The prototype has no alert settings any more, so S3 and S4 have "Notes" in the Build column, and the requirements B8 and U3 are only in the notes for engineers. The rules for them stay the same.

Later that evening (decisions 43 to 46): Home no longer says when the alert was sent. This record (U9) belongs in an **alert history**: a screen of its own with past alerts, not the page with the alert settings. It is not in the prototype. This changes S1 to S5 and S16. After a switch, the trip card shows only the new trip. The message is in the header, the original trip and "Switch back" are below the card.

## Decide first

The designer accepted answers 1 to 6 with the matrix, and 7 to 13 on December 26.

| # | Question | Answer | Why |
|---|---|---|---|
| 1 | Do we call the trip "cancelled"? | No, "disrupted" | The brief's disruption record has no field for cancelled or late. The phase 1 sketches said "cancelled" |
| 2 | When do we say a disruption has ended? | Only when an update confirms it | The record has an estimated end only. The time passing proves nothing |
| 3 | When do we offer a later train on the disrupted line? | Only when there is an expected end, with a note that it depends on it | The train cannot run if the line is not back |
| 4 | Which arrival time goes in the alert? | The earliest journey that the rider's ticket covers, that fits their step-free choice and that does not depend on the disrupted line. If none, no time | A time the rider cannot use is a false promise |
| 5 | When do we alert again? | First journey found after none; expected end moves by 5 minutes or more, becomes known or is withdrawn; new trip disrupted; disruption ended. After a switch, only the last two, and the first journey found if the new trip is disrupted too | The plan left out the first case. After a switch, the expected end no longer changes the rider's trip |
| 6 | When can the rider switch back? | Any time. If the original trip is still disrupted, we say so first | The brief keeps the original trip without setting a condition |
| 7 | May an alert promise an arrival by a later train that runs only if the disrupted line is back? | No. It names the train, but no arrival time | The train may not run |
| 8 | The new trip is disrupted too, and there are no journeys. Do we alert the rider when we find one? | Yes | The alert says "We're still looking", so the rider expects news |
| 9 | Which trips do alerts and the Home banner cover? | Saved trips, and trips planned in the app, that leave before service ends for the night. A search alone does not count | A trip after midnight belongs to the evening before. Nobody gets alerts days ahead |
| 10 | Do we alert again when an unknown end time becomes known, or a known one is withdrawn? | Yes to both, unless the rider has switched | It is the news that waiting riders need most |
| 11 | When does the badge on the Home tab clear? | When the rider opens Home | The banner is there |
| 12 | Do we say "trains" when the rider's own trip is by bus? | No. Everyone sees "See later journeys" | It fits trains and buses, and the app needs no extra data |
| 13 | May an alert on a locked phone say that there are no step-free journeys? | No. It says that no journeys fit the rider's settings. The disruption screen says "step-free" | People nearby could read that the rider needs step-free access |

## Requirements

| ID | Requirement | Source |
|---|---|---|
| B1 | Alert riders if a disruption hits a trip that they saved or planned. Say why, and what changes for them | Brief, scope 1 |
| B2 | Show what is wrong, and at most three other journeys. Each one says how much later it arrives and if the ticket is valid | Brief, scope 2 |
| B3 | Riders can take another journey instead. Their first trip is not lost, and there is a way back | Brief, scope 3 |
| B4 | Say plainly when there is nothing to offer yet | Brief, scope 4 |
| B5 | Say plainly when it is over | Brief, scope 4 |
| B6 | WCAG 2.2 AA (every state) | Brief, constraints |
| B7 | Fits the Home, Plan, Tickets and Account tabs (every state) | Brief, constraints |
| B8 | Follow the alert setting of the rider: on the phone, only in the app, or none (notes only) | Brief, constraints |
| B9 | Ticketing says if a ticket is valid. The app only repeats the answer | Brief, constraints |
| B10 | State only what the disruption record or another system supplies (every state) | Brief, constraints |
| U1 | Issue time and source of the alert, and a source for journey times | R1, R027 |
| U2 | Step-free status, also when a bus has no low floor, and a filter that riders can set before a disruption | R2, R005, R040 |
| U3 | Disruption alerts separate from marketing (notes only) | R3, R011 |
| U4 | Only the rider's own trips | R5, R003 |
| U5 | Stay on their line and leave later | R6, R030 |
| U6 | Expected end time | R6, R014 |
| U7 | Know when service is back, and return to the original trip | R023, support sessions |
| U8 | Alert early enough to change plans | R1, R019 |
| U9 | A record of what the rider was told (notes only) | Support sessions |
| U10 | A way to plan their own journey, also when we offer some | 6 of 41 riders prefer it |

## States to build

| ID | State | Starts when | Rider sees and can do | Serves | Build |
|---|---|---|---|---|---|
| | **Finding out** | | | | |
| S1 | Trip disrupted, leaves within 60 minutes | A record matches the line, stops and time of a saved or planned trip (answer 9) | Push and Home banner: reason, expected end, new arrival time. The banner also says who issued the alert and when. Opens the disruption screen: the same facts, up to three equal journeys to compare, the source of their times, and a way to plan a different trip. A rider who does nothing keeps the trip, still marked as disrupted | B1 B2 U1 U4 U5 U6 U8 U10 | P0 |
| S2 | Trip disrupted, leaves later than that | Same, more than 60 minutes ahead, but before service ends for the night | Home banner only. Push follows at 60 minutes if the trip is still disrupted. Until then, the alert history says that no push was sent | B1 U4 U8 U9 | Notes |
| S3 | Alerts set to in-app only | Rider's setting | Home banner, and a badge on the Home tab until the rider opens Home. No push, and the alert history says so | B8 U9 | Notes |
| S4 | Alerts off | Rider's setting | No push, banner or badge. The trip itself still says "Disrupted" and links to the other journeys. The alert history says that no alert was sent, because alerts are off, and links to the alert setting | B8 U3 U9 | Notes |
| S5 | Push chosen, but blocked on the phone | Phone permission is denied | In-app alerts still work, and the alert history says that no push was sent. The setting explains why and opens the phone's settings | B8 U9 | Notes |
| | **Choosing** | | | | |
| S6 | No journeys yet | Journey planner finds none | Says so, with the last check time and the expected end. Check again, or plan a different trip | B4 U6 U10 | P0 |
| S7 | First journey found after none | Journey planner finds one | New alert, then the normal list | B1 B4 | Notes |
| S8 | Expected end moves by 5 minutes or more | Record is updated | New time beside the earlier one. New alert if the rider has not switched. Later trains that no longer fit are removed | B1 U6 | Notes |
| S9 | No expected end, or it passes without an update | Field is empty or makes no sense, or the time passes | Says the end is not known or not confirmed. Never says "ended". New alert when a known end is withdrawn, or when an end is given for the first time, if the rider has not switched | B1 B5 U6 | Notes |
| S10 | Ticket not valid on a journey | Ticketing answers "not valid" | Status on the journey and a warning before switching. The rider may still switch | B2 B9 | P0 |
| S11 | Ticket could not be checked | Ticketing does not answer | Says so. Never shown as valid | B9 | Notes |
| S12 | "Step-free only" is on | Rider turns it on, here or in the alert settings; the choice is remembered | Looks for up to three journeys confirmed as step-free, not only among those already shown. Only screen readers hear how many are hidden. If it was on before the disruption, the first alert follows it too | U2 | P0 |
| S13 | No step-free journey | The filter leaves none | Says so. Show all journeys, or wait for an update | B4 U2 | Notes |
| S14 | Step-free access not known | No access data for a stop or vehicle | Says it is not confirmed. Hidden when the filter is on | U2 | Notes |
| S15 | A journey drops out while the rider is deciding | Its departure time passes, or it is disrupted too | It stays in place, marked with the reason, and cannot be chosen | B2 | Notes |
| | **After switching** | | | | |
| S16 | Switched | Rider confirms | Today's trip shows the new journey, where it leaves from and where it goes, with the original below it and "Switch back". If the journey runs only when the disrupted line is back, the confirmation and the trip say so | B3 U7 | P0 |
| S17 | Switching back while the original is still disrupted | Rider taps "Switch back" early | Says it is still disrupted and when the line is expected back. The rider decides | B3 | P0 |
| S18 | The new trip is disrupted too | A record, or a new expected end, affects the chosen journey | New alert and a new list. The first trip stays the original. If there are no journeys, a new alert follows when we find one | B1 B2 B3 | Notes |
| | **Disruption ends** | | | | |
| S19 | Ended, rider did not switch | An update confirms the end | Says it has ended and the trip is no longer affected | B5 | P0 |
| S20 | Ended, rider switched, original can still be caught | Same, before its departure time | Shows both trips with their times: keep the new one or switch back. Nothing changes by itself. The original no longer says "disrupted" | B3 B5 U7 | P0 |
| S21 | Ended, but too late for the original | Same, after its departure time | Says it is too late for the original. A new trip stays as it is; later journeys are offered | B3 B5 U7 | Notes |
| | **Connection** | | | | |
| S22 | Offline, or disruptions cannot be checked | No connection, or the disruption service does not answer | Last known information with its time. Never "no disruptions". Switching waits until the phone is back online | B2 U1 | Notes |
| S23 | Journeys could not load | Journey planner fails or times out | Says we could not load them, not that there are none. Try again | B2 B4 | Notes |
| S24 | The switch does not go through | Connection drops, or the request fails | Says that nothing has changed. Try again, or go back | B3 | Notes |

## Notes only

| ID | State | How the design would handle it | Why not built |
|---|---|---|---|
| X1 | Rider is already traveling | "Disruption ahead on your trip", with journeys from the next stop | Needs live position; the brief covers saved and planned trips |
| X2 | Only one part of the trip is affected | Name the part: "Disrupted between Northgate and Castle Quay" | Same screen, one line of text |
| X3 | Several trips are affected | One alert: "2 of your trips are disrupted", then a list | Same alert, one extra step |
| X4 | We know the train is cancelled or late | Title becomes "Your 08:05 is cancelled" or "is running 15 min late" | Needs a status field; see engineering question 1 |
| X5 | Reason is blank, long or full of jargon | Blank: "No reason given yet". Long: shortened in the alert, full on screen. We never rewrite it | Text handling, not a new screen |
| X6 | Rider has no ticket for the trip | "You have no ticket for this trip yet", with a link to Tickets | A saved trip does not require a ticket; needs a fourth answer from ticketing |
| X7 | Two disruptions affect one trip | One alert; the screen lists both, with the later expected end | Same screen, longer text |
| X8 | The last service has gone | "No more journeys tonight", with the next departure. Not "yet" | Same screen as S6 with other words; matters most for late-night riders |
| X9 | The disruption starts later | Same alert, with the start time | One line of text |
| X10 | No trip is affected, or the rider has no trips | No alert. Alert settings explain that alerts need a saved or planned trip | Nothing to show in the main flow |

## Rules for every state

1. A **trip** is what the rider has. A **journey** is what we offer.
2. Sort journeys by arrival. Keep one of the three places for a later train on the same line, when decision 3 allows it.
3. The app never switches a trip by itself. A switch changes today's trip only, not the saved trip. However often the rider switches, the first trip stays the original.
4. Journeys come from the journey planner and ticket answers from ticketing. The app does not guess. "Valid" means valid for the whole journey.
5. The alert setting starts from the rider's current choice. We never turn alerts on for them. It counts for every alert about the disruption, not only for the first one (answer 5 lists them). **Push:** on the lock screen and in the app. **In-app only, or push blocked on the phone:** only in the app. **Off:** no alert at all, but a disrupted trip is still marked.
6. Status is always in words, never color alone (WCAG 1.4.1).
7. Changes are announced to screen readers without moving focus (WCAG 4.1.3).
8. Opening an old alert shows the situation now, not when it was sent.
9. A Home banner says who issued the disruption and when, if its facts come from the disruption record (S1, S2, S3, S5, S6, S8, S18). A banner about a journey we found does not: those times come from the journey planner.

## Questions for engineering

| # | Question | Until we know |
|---|---|---|
| 1 | Does the record give the direction and departures affected, and say whether trains are cancelled or late? | We say "disrupted". Riders going the other way may get a false alert |
| 2 | Is there an update that confirms the end, or withdraws an alert sent by mistake? | We never say "ended" from the clock |
| 3 | Are issue time, issuer, update time and a disruption ID available? | We know only when the app received the record. Without an ID, an update looks like a new disruption |
| 4 | Do saved trips store a departure time and days? | We assume they do. If not, riders must set them |
| 5 | When does service end each night? Does the planner know which trips after midnight belong to the evening before? | We assume 03:00. It is a placeholder, not a fact |
| 6 | Can the journey planner avoid disrupted lines and include replacement buses? Are its times live? | We assume it can. We show the source and the time we checked |
| 7 | Is there step-free data for stops and vehicles? | Unknown is shown as not confirmed |
| 8 | Does ticketing answer for a whole journey, can the answer change when the disruption ends, and what does it return with no ticket? | "Could not check" |
| 9 | Can we log: alert sent, journeys opened, switched, switched back? | Success cannot be measured without it |
| 10 | Can ticketing give the extra cost when the pass is not valid for a journey? | We say that a different ticket is needed, without a price |

## Two-run comparison

A fresh agent listed the states from the source files without seeing this list. Both runs found the main flow and the same core states. The second run changed this draft as follows.

**Added**
- Journey times need a source (R1). The first run gave a source only for the alert.
- A switch changes today's trip only, and shows where the new journey leaves from.
- The step-free filter searches again instead of only hiding results.
- S24, wider triggers for S9, S15 and S22, and X8 to X10.
- Rule 8, and engineering questions on direction, disruption ID, the planner and live times.

**Not added**
- A one-time message about the separate alert switch: S4 links to it when a trip is disrupted.
- Journeys from the rider's current position: needs live position, see X1.
- A warning when the rider deletes a saved trip, and a refund link: outside the brief.
- Push from two hours before departure: 60 minutes was already decided. Both numbers are guesses to test.
