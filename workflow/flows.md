# Main flows

**Decided by the designer on December 27, 2026** (decision 34). The prototype shows only the flows that the brief asks for. A list of 24 states was too much for a person who opens it for the first time.

The IDs B1 to B10 are the brief's requirements in the [state matrix](state-matrix.md#requirements).

## In the prototype

| # | Flow | Steps | Covers |
|---|---|---|---|
| 1 | **Switch to another journey** | 1. Alert on the lock screen, with the reason and the new arrival time<br>2. Disruption screen with three journeys: another line, a replacement bus and a later train<br>3. Check sheet<br>4. Home shows the new trip, with the original trip below it<br>5. Switch back to the original trip | B1 B2 B3 B9 |
| 2 | **No other journeys yet** | 1. Alert that says so<br>2. Disruption screen without journeys: when we last checked, "Check again" and "Plan a different trip"<br>3. "Check again" finds journeys, and the list from flow 1 opens | B4 |
| 3 | **The disruption ends** | Starts after a switch.<br>1. Alert that the disruption has ended<br>2. Keep the new trip, or switch back<br>3. Home shows the trip the rider chose | B3 B5 |
| 4 | **Choose your alerts** | 1. Account, then Notifications<br>2. Choose push, only in the app, or no alerts. The choice counts when flow 1, 2 or 3 starts again | B8 |

WCAG 2.2 AA (B6), the four tabs (B7) and "only state what another system tells us" (B10) apply to every screen.

**What a rider can meet inside these flows**

- **Pass not valid:** the bus in flow 1 has a pass that is not valid. The check sheet warns, and the rider can still switch.
- **Later train:** it runs only if the disrupted line is back. The journey, the check sheet and the new trip say so.
- **Step-free switch:** it hides the journey with stairs and says how many are hidden.
- **Switching back early:** in flow 1 the original trip is still disrupted, so a sheet says that first.
- **Alerts in the app only:** the flow starts on Home, with the message there and nothing on the lock screen.
- **Alerts off:** the flow starts on Home without a message. The trip itself is marked as disrupted.

## Not in the prototype

These states stay in the [state matrix](state-matrix.md), as instructions for engineers. They have no screen in the prototype.

- **Finding out:** a trip that leaves later (S2), push blocked on the phone (S5)
- **Choosing:** a new expected end (S8), no expected end (S9), pass could not be checked (S11), no step-free journey (S13), step-free access not known (S14), a journey that drops out (S15)
- **After switching:** the new trip is disrupted too (S18)
- **Disruption ends:** the rider did not switch (S19), too late for the original trip (S21)
- **Connection:** offline (S22), journeys could not load (S23), the switch does not go through (S24)

The version with all states is saved under the tag `all-states`.
