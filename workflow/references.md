# Mobbin reference board

Collected 25 December 2026, iOS only. Notes describe what is visible in each screenshot, not behavior we tested. References show precedent, not proof that a pattern works.

| Topic | Screen | What is visible | Decision it informs |
|---|---|---|---|
| Alert | [Transit, line alerts](https://mobbin.com/screens/52509495-88a6-4ff6-b124-b52037bcdbe2) | Posted time, source, end time, link to notification settings, elevator outage with a way around it | Show issue time and issuer on every alert |
| Alert | [American Airlines, Home](https://mobbin.com/screens/2ffba5ef-9b21-48ad-9396-44dafb52ee34) | Reason in a banner above the trip card; "Delayed" as text on color | Home banner names the reason; status is never color alone |
| Alert | [American Airlines, trip](https://mobbin.com/screens/e8379c38-2419-46f2-b83f-403bd8d00269) | New times above scheduled times | Keep planned time visible beside the new one |
| Alternatives | [Trainline, results](https://mobbin.com/screens/dced3197-58df-4ca1-91af-ca1a4c2a436c) | Departure and arrival lead each card; "Arrives first" tag; changes and duration below | Times lead; state the sort order in words |
| Alternatives | [Navan, trains](https://mobbin.com/screens/b482a492-8d42-4eee-91d4-7a484b991c95) | "Out of policy" on each row | Closest precedent found for validity on every option; ours must be more prominent |
| Alternatives | [Delta, change flight](https://mobbin.com/screens/3fec9137-1cca-4caa-94d9-7704eb62892a) | Price difference per option; original value pinned below | Show the difference from the original trip |
| Alternatives | [Google Maps, transit](https://mobbin.com/screens/a8d1642a-b911-45b4-ab6d-4201d9e479f4) | Duration, times, leg sequence, filter chips | Avoid dense leg icons in the first view |
| Alternatives | [Transit, routes](https://mobbin.com/screens/610dc035-68cb-48bd-ac9f-e124f482f862) | Trips on a shared time axis | Precedent for direction C |
| Confirm | [Booking.com, change dates](https://mobbin.com/screens/4770543a-9eb2-4d9d-88ee-132e10bac6dd) | Old values struck through beside new; one clear button | Show original and new together before confirming; do not rely on strikethrough alone |
| Confirm | [Redfin, change tour](https://mobbin.com/screens/74703634-d0d1-4752-ab93-d82b1e2914cf) | Consequence stated first, then original and new time | Say what happens to the original trip: it is kept |
| Confirm | [Turo, changed trip](https://mobbin.com/screens/195c3f94-c6a9-462a-ae9f-77e91e18cdc3) | Brief success message at the bottom | Avoid a message alone; the updated trip must show the change and a way back |
| No alternative | [Trip.com, no direct trains](https://mobbin.com/screens/f5e8c4f0-5ec6-43ea-be13-c2ed47fff769) | Says what is missing, then offers the nearest useful choice | Empty state says what we know, when we check again, and what to do now |
| Resolved | [Nextdoor, outage](https://mobbin.com/screens/1b1c72c7-9cac-4228-975b-f77a2fc4cce8) | "Resolved" status, issue time, timed updates | Ended state keeps its time and history |
| Step-free | [Waymo, accessibility](https://mobbin.com/screens/64fc71f8-7486-4e19-a87d-cea421d09bcc) | Plain-language toggle that states its trade-off | "Step-free only" toggle, wording for its effect |
| Settings | [Instacart](https://mobbin.com/screens/16a1d889-a73f-46c3-a078-0195fed535bf) | Order updates and marketing in separate groups | Disruption alerts separate from marketing |
| Settings | [Wonder](https://mobbin.com/screens/f72feffc-dbd7-490b-86bd-39d2e10a8838) | Separate groups, but service updates cannot be turned off | Contrast: the brief requires an Off choice |

**Gap found:** none of the transit or train result lists reviewed shows whether a ticket the rider already holds is valid. Small sample; do not claim that no app does this.

## Transit apps and rider studies

Read on December 25, 2026, from store pages, operator websites and press. We did not test these apps during a real disruption. The table was in the deck "UI and UX directions", which is deleted.

| App | What it does | What we take |
|---|---|---|
| [GO Transit](https://www.gotransit.com/en/onthegoalerts), Toronto region | Email and text alerts for chosen routes and times, with the [effect at the rider's station and new times](https://www.metrolinx.com/en/discover/go-transit-trip-info---improved-customer-alerts-now-available) | Closest match: rail and bus |
| [SBB Mobile](https://apps.apple.com/ch/app/sbb-mobile/id294855237?l=en), Switzerland | [Push for a delay, change or cancellation](https://www.iamexpat.ch/lifestyle/lifestyle-news/sbb-overhauls-its-mobile-app-major-redesign-and-new-features) on the rider's own route | Alert by trip, not by network |
| [DB Navigator](https://apps.apple.com/us/app/db-navigator/id343555245), Germany | Updates for saved trips. [Shows when a ticket is no longer tied to one train](https://www.travelbook.de/reisen/zugreisen/zugbindung-aufgehoben-ihre-moeglichkeiten) | Ticket status can change |
| [TfL Go](https://apps.apple.com/gb/app/tfl-go-live-tube-bus-rail/id1419541638), London | Plans with the current step-free status of stations. [Alerts by line and day](https://www.ianvisits.co.uk/articles/tfl-go-adds-real-time-line-alerts-and-improved-train-info-in-latest-update-85851/) | Step-free status is live |
| [Opal Travel](https://transportnsw.info/covidsafe-travel-notifications), Australia | Alerts for regular trips, including lifts and escalators | A broken lift is a disruption too |
| [HSL](https://apps.apple.com/fi/app/hsl/id1340229182) and [Västtrafik](https://www.vasttrafik.se/en/about-vasttrafik/blog/beginnersguide-in-public-transport/), Finland and Sweden | Say which ticket a journey needs | Ticket status on every journey |
| [Citymapper](https://ridewithvia.com/resources/how-citymapper-handles-unplanned-disruptions), many cities | Plans around a disruption, compares arrival and cost | Minutes later on every journey |

**Mobbin screens of transit apps:** Transit ([alert hours](https://mobbin.com/screens/4fea5020-d442-4d4a-aac8-d71b0cca9d1a), [step-free switches](https://mobbin.com/screens/4d1f7a91-d902-4f9a-9de5-1b79a4181105)), Apple Maps ([delays in words](https://mobbin.com/screens/25c43d7c-5508-41b9-9757-083ad450e40f), [new departure time](https://mobbin.com/screens/0bb47a43-43fc-409a-9565-919d7cc96db0)), Citymapper ([problem on its row](https://mobbin.com/screens/e33ba603-350f-4914-a4c0-ad4f0ccdabd2)), Trainline ([time to change trains](https://mobbin.com/screens/3f461882-3465-4e26-ac90-6b9283d06671), [train you cannot buy](https://mobbin.com/screens/b0f61f0f-0d45-41cf-90d2-7da95dbe148b)).

**Studies**, besides the two UK reports in [directions](directions.md):

- [Golshani and others, 2019](https://arxiv.org/pdf/2001.01718), Chicago, 628 riders. Waiting for the shuttle was the most common choice.
- [Jevinger and others, 2023](https://scitepress.org/publishedPapers/2023/117610/pdf/index.html), Sweden, six staff interviews. Riders can take a forecast as a promise, so our end times say "about".
