# Main flows

**Decided by the designer on December 27, 2026** ([decision 34](decision-log.md)). The prototype shows only the flows that the brief asks for. A list of 24 states was too much for a person who opens it for the first time.

Quality check compared this list with the brief on the same day. It found one gap, which is closed: flow 3 now also shows the end of a disruption to a rider who did not switch.

On December 29, the designer took out the fourth flow, "Choose your alerts" ([decision 42](decision-log.md)). The brief asks that alerts respect the rider's setting. It does not ask for a settings screen.

The IDs B1 to B10 are the brief's requirements in the [state matrix](state-matrix.md#requirements).

## In the prototype

| # | Flow | Steps | Ends | Covers |
|---|---|---|---|---|
| 1 | **Switch to another journey** | 1. Alert on the lock screen for a saved trip: which train to take instead, the new arrival time, the expected end and the reason<br>2. Disruption screen with three journeys: another line, a replacement bus and a later train. Each one shows how much later it arrives and if the pass is valid<br>3. Check sheet<br>4. Home shows the new trip, with the original trip below it | On Home, with the new trip. From there, the rider can switch back | B1 B2 B3 B9 |
| 2 | **No other journeys yet** | 1. Alert that says so<br>2. Disruption screen without journeys: when we last checked, "Check again" and "Plan a different trip"<br>3. "Check again" finds journeys | In the list from flow 1 | B4 |
| 3 | **The disruption ends** | Two starts: the rider has switched, or has kept the original trip.<br>1. Alert that the disruption has ended<br>2. After a switch: both trips with their times. Keep the new one, or switch back. Without a switch: the trip is no longer affected | On Home, with the trip the rider has now | B3 B5 |

WCAG 2.2 AA (B6), the four tabs (B7) and "only state what another system tells us" (B10) apply to every screen. A trip that the rider planned but did not save works in the same way. Android gets the same three flows (decision 27).

**What a rider can meet inside these flows**

- **Pass not valid:** the pass does not cover the bus in flow 1. The check sheet warns, and the rider can still switch. The new trip then links to the pass under Tickets.
- **Later train:** it runs only if the disrupted line is back. The journey, the check sheet and the new trip say so.
- **Step-free switch:** it hides the journey with stairs. Screen readers also hear how many journeys are hidden.
- **Switching back from Home:** a sheet asks first. In flow 1 it also says that the original trip is still disrupted.
- **"Plan a different trip"** opens the Plan tab with start and destination filled in. The planner itself belongs to the existing app and is not part of the prototype.
- **The message on Home:** a rider who leaves the disruption screen without a choice finds the alert there too.

## Not in the prototype

These states stay in the [state matrix](state-matrix.md), as instructions for engineers. They have no screen in the prototype.

- **Finding out:** a trip that leaves later (S2), alerts only in the app (S3), alerts off (S4), push blocked on the phone (S5)
- **Choosing:** an alert when the first journey is found (S7), a new expected end (S8), no expected end (S9), pass could not be checked (S11), no step-free journey (S13), step-free access not known (S14), a journey that drops out (S15)
- **After switching:** the new trip is disrupted too (S18)
- **Disruption ends:** too late for the original trip (S21)
- **Connection:** offline (S22), journeys could not load (S23), the switch does not go through (S24)
- **Alert settings (B8):** the screen where a rider chooses push, only in the app, or no alerts. Also "Step-free only" as a setting before a disruption, because flow 1 would then need a different alert
- **Record of alerts (U9):** when an alert was sent, or why not. It belongs in an alert history, a screen of its own ([decision 45](decision-log.md))

The version with all states is saved under the tag `all-states`.
