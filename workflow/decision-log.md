# Decision log

| # | Date | Decision | Decided by | Reason |
|---|---|---|---|---|
| 1 | 2026-12-25 | Add a "Step-free only" toggle | Designer, on AI proposal | R2 and R040 need step-free options, not only a status label |
| 2 | 2026-12-25 | Reserve one slot for a later departure; sort all by arrival | Designer, on AI proposal | R6 and R030 prefer their own line; commuters lean to another line |
| 3 | 2026-12-25 | Push within 60 minutes of departure; repeat for changes of 5+ minutes | Designer, on AI proposal | Design assumption; engineering to check |
| 4 | 2026-12-25 | Neutral public name, transit-disruption-prototype | Designer | Client confidentiality |
| 5 | 2026-12-25 | Add Mobbin board and Google Slides output | Designer | Show the reasoning, not only the result |
| 6 | open | Direction A, B or C, with the reason | Designer | Options saved under the tag `directions`. Choice and reason still to come |
| 7 | 2026-12-25 | Process the confidential files only where this is allowed | Designer | Permission confirmed |
| 8 | 2026-12-25 | Keep all work on GitHub, including `workflow/` | Designer | Replaces the plan to keep `workflow/` off GitHub. Private repository on the personal account. Raw inputs and quotes stay out |
| 9 | 2026-12-25 | Tag the end of phase 1 as `directions` | Designer | Shows the three options as they were before the choice |
| 10 | 2026-12-25 | Update the directions before choosing one | Designer | The first set was too vague and unclear to choose from |
| 11 | 2026-12-25 | New agents may be opened. The Coordinator briefs them and keeps the project log | Designer | Clear roles, and a way back to each decision |
| 12 | 2026-12-25 | Research transit apps and the business before proposing UX directions. Airbnb, Uber and Bolt guide the look and UI only | Designer | UX directions must fit the niche and the business |
| 13 | 2026-12-25 | Approve the state matrix as drafted: 24 states, build priorities and the six answers under "Decide first" | Designer | Reviewed, no edits |
| 14 | 2026-12-25 | Approve the interface copy as drafted: 124 strings. Section 12 waits for the direction | Designer | Reviewed, no edits |
| 15 | 2026-12-25 | Open Prototype build, Quality check and Handoff + slides in terminals. Prototype build starts now with the parts that do not depend on the direction or the look | Designer | Saves time while the research runs. The scope is approved, so little can change |
| 16 | 2026-12-25 | Track every agent and its role in the repository, and keep the chats so another person can read them after the project | Designer | Anyone who takes over can see what happened and why |
| 17 | 2026-12-25 | Merge approved work into `main` now and after every decision | Designer | The front page of the repository shows the current state |
| 18 | 2026-12-25 | Keep the chats on GitHub and sync them with a routine | Designer | Another person can follow the project later |
| 19 | 2026-12-26 | Check the rider survey again with a new agent before choosing the direction and the look. The agent updates the plan and the documents | Designer | The product must cover what riders need and said before the screens are built |
| 20 | 2026-12-26 | Make visual concepts of directions A, B and C in Figma Make before choosing the direction and the look | Designer | The designer wants to see a concept of each direction first |
| 21 | 2026-12-26 | Apply the results of the survey check. Say when a bus has no low floor. Put "Step-free only" in the alert settings too. Show the issuer in the Home banner. Show the record of the alert before a switch. Put "Plan a different trip" below the journeys. Ticket status at 16 | Designer, on the Coordinator's evaluation | Each one closes a gap for a need from the survey, without a new state. The evaluation added two rules: no issuer line in a banner about a journey we found, because its times come from the journey planner, and "No push sent" for riders who get alerts in the app only |
| 22 | 2026-12-26 | No concepts in Figma Make, and no deck "UI and UX directions". Their files are deleted. Replaces decision 20 | Designer | The designer does not need them any more. The choice of direction and look uses our own pictures in the repository |
| 23 | 2026-12-26 | Direction A, "You choose": up to three equal journeys, and the rider compares them | Designer | The research recommends A: it hides nothing, works in every approved state and needs no new ones. The designer's own reason is still to be added |
| 24 | 2026-12-26 | The seven open choices about alert rules and wording are answered as recommended. The new texts move into the approved copy | Designer | The build needs an answer for every case. The seven answers are in the state matrix |
| 25 | 2026-12-26 | Near-black main button and a plain check mark for a valid ticket. The build starts now with a basic UI from the designer. The final look comes later, from three visual concepts of A | Designer | The flow, the states and the accessibility do not have to wait for the look |
| 26 | 2026-12-26 | Approve the texts that the screens of A still needed: twelve short ones, "See other journeys" on the trip card when alerts are off, and the cases for "Switched from the 08:05". Drop the second "Disruption alerts are off" on Home | Designer | With alerts off there is no banner, so the rider had no way to the other journeys |
| 27 | 2026-12-26 | The prototype covers iPhone and Android, not only iPhone. The iPhone version is finished first. Android is then the same app, following Google's interface guidelines | Designer | The designer gave no reason. What supports it: the app runs on both, and 19 of 42 riders in the survey have Android |
| 28 | 2026-12-26 | Final look, from the designer's own files: dark blue header, white cards on grey, yellow main button, line badges with the full name, icons for vehicle, ticket and access. It replaces the near-black button and the plain check mark of decision 25. The three concepts are no longer needed | Designer | The designer's reason is still to be added. The picture also has shorter words for "Compare" and "Check", and they replace the approved ones there. Four facts that the picture leaves out stay until the designer decides: who issued the disruption, the source of the times, the words "Step-free only", and "low-floor bus" |
