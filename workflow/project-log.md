# Project log

Where the project stands, who does what, and how to return to an earlier decision. The Coordinator updates this file at every decision point. Reasons and rejected options are in the [decision log](decision-log.md).

## Vision

Riders learn early that their own trip is disrupted, and can switch to another journey and back. The main screen must answer three questions: **Can I still make it? What do I do? Is my ticket valid?**

Already settled:

- The app never switches a trip by itself, and always keeps the original trip.
- Ticket and step-free status come from other systems. The app never guesses them.
- The design system is Ionic, used on every screen. The iPhone version is finished first. Android follows as the same app, with Google's interface guidelines.
- Every screen meets WCAG 2.2 AA.
- Raw research, quotes and the client's name stay out of this repository, the slides and the public site.

## Decision points

Each tag saves the options as they were **before** the choice. The choice and its reason go in the decision log.

| # | Decision | Tag | Needed before | Suggested date | Status |
|---|---|---|---|---|---|
| 1 | Direction: how the rider gets from an alert to a new trip | `directions` (first set), `directions-2` (new set), `directions-3` (new set after the survey check) | Build | Dec 26 | **Chosen: A, You choose** |
| 2 | Scope and wording: states, edge cases, copy | `states-draft` | Build | Dec 26 | **Approved.** Extended on Dec 26 after the survey check and with the seven open choices |
| 3 | Look: color, type, spacing, layout | `look-options`, `basic-ui` (main flow before the final look) | Audit | Dec 26 | **Chosen:** the designer's own look (decision 28). It replaces the basic UI. Blue replaced its yellow on Dec 27 (decision 31) |
| 4 | First build: what to keep, change or cut | `first-build`, `all-states` (last version with all 24 states) | Audit | Dec 30 | **Done on Dec 29.** All changes from the designer's review are in, and the prototype shows only the three [main flows](flows.md) (decisions 30 to 48) |
| 5 | Audit: which problems to fix | `audit-findings` | Notes, slides, video | Dec 30 | **Done on Dec 31: the app is final** (decision 57). After seven checks and a last look, no failure is left, see the [quality report](quality-report.md). The designer accepted three points (decisions 39 and 60), and 10 checks need a real phone |
| 6 | Hand-in: what the reviewer gets, and how | `release-candidate` | Submission | Dec 31 | **Ready to hand in.** The prototype, this repository and the [video](https://drive.google.com/file/d/1-sMJVGFZ7Y6RRI3c1iP3I8dabw9IMjkY/view) are public (decisions 49, 58 and 61), and the engineering notes have all five links. Next: the designer hands it in. Deadline: Jan 1, 17:02 CET |

### Return to a decision point

**Files.** This opens the saved version in a separate folder. Current work is not touched.

```bash
git worktree add -b retry-directions ../retry-directions directions
```

**Chat.** This opens a copy of an agent's chat and leaves the original as it is. Then type `/rewind` to choose the message to continue from.

```bash
claude --resume <chat ID> --fork-session
```

## Agents

Roles, status and chats are on their own page: [agents](agents/README.md). The designer approved the plan on December 25.

### Working rules

1. No more than two agents work at once, besides the Coordinator, so the designer can review every result.
2. Each file has one owner. In the shared logs (decisions, AI errors, timings), agents only add rows.
3. Commit files by name, never with `git add -A`. The agents share one folder, so it would also pick up someone else's unfinished work.
4. Only the Coordinator switches branches. Work is now on `work-in-progress`, which was called `phase-3-build` until December 31. After each decision or finished part, the Coordinator merges it into `main`, and since December 31 also updates the public copy. Open proposals come along and say that they are not approved.
5. The designer's look (decision 28) guides color, type, spacing and layout. The components stay Ionic.
6. Before the Coordinator opens or briefs an agent, it reads the latest messages in every open chat.
7. Every agent stops at its decision point. The designer decides, then the Coordinator briefs the next agent.

## Core changes

| When (CET) | Change | Why | Effect |
|---|---|---|---|
| Dec 25, 19:42 | Phase 1 finished: research summary, 16 reference screens, three directions | Plan | Decision 1 opened. Saved in commit `1005858` |
| Dec 25, 19:49 | `workflow/` goes to GitHub. The plan had kept it local | Designer's choice | The process has a history. Raw inputs and quotes stay out |
| Dec 25, 19:57 | Added a visual direction based on Airbnb, Uber and Bolt, with a moodboard in slides | Designer's request | Decision 3 added. The plan had assumed standard iOS styling |
| Dec 25, 20:00 | Draft wording says "disrupted", not "cancelled" | The disruption record cannot tell us a train is cancelled | The sketches under `directions` still say "cancelled". Confirmed with the state matrix |
| Dec 25, 20:03 | Coordinator added, agents renamed, this log started | Designer's request | One place to see status and return to a decision |
| Dec 25, 20:07 | Phase 2 draft finished: 24 states, 124 pieces of copy | Plan | Decision 2 opened. Saved in commit `ff4a0d9`. A second agent working blind found gaps, now filled |
| Dec 25, 20:12 | New UX directions will be based on research into transit apps and the business. Airbnb, Uber and Bolt guide the look only | The designer found the first set too vague | Visual direction does the research, then replaces `directions.md`. Decision 1 waits for it |
| Dec 25, 20:17 | State matrix approved: 24 states and the six starting answers | Designer's review | Scope is set. The copy still needs a review |
| Dec 25, 20:21 | Interface copy approved: 124 pieces of text | Designer's review | Decision 2 is closed, except section 12 of the copy |
| Dec 25, 20:27 | Prototype build, Quality check and Handoff + slides opened. Prototype build starts before the direction is chosen | Designer's request | Setup, trip rules and tests do not depend on the direction or the look. The other two wait |
| Dec 25, 20:30 | Chats can be exported as readable pages | The designer wants to pass the project to another person | Pages stay on the designer's Mac until decision 6 |
| Dec 25, 20:35 | Approved work is merged into `main` after every decision. Chats are synced to the branch `conversations` every hour | Designer's request | The front page of the repository shows the current state. Replaces the row above |
| Dec 25, 20:38 | Prototype build finished part 1: setup, approved text, trip rules and example data for all 24 states | Plan | 181 tests pass. It found cases without approved text and two open questions about alerts, listed below |
| Dec 25, 20:50 | Quality check finished its checklist before any screen exists: 171 checks | Plan | 43 checks wait for a decision. It also found four rules without an answer |
| Dec 25, 20:57 | New directions and a proposal for the look are ready: A. You choose, B. We suggest, C. Wait or go | Research into transit apps, rider studies and the business | Decisions 1 and 3 are open. The Coordinator checked the survey counts, the quoted report pages and the contrast values |
| Dec 25, 22:18 | Saved the new directions and the look with 18 pictures. Removed the three first sketches | Designer's yes | The directions page shows every screen without the slides. The first sketches stay under the tag `directions` |
| Dec 26, 12:35 | User research opened. It checks the rider survey again before the direction and the look are chosen | Designer's request | Decisions 1 and 3 wait for its report. The approved states and copy change only if the designer agrees |
| Dec 26, 12:37 | Survey check finished: 19 rider needs, none missing, 5 only partly covered | Designer's request | Five small fixes are choices 7 to 11 in the copy additions. A stays the recommendation. The Coordinator recounted every new number |
| Dec 26, 12:44 | Guidelines and prompts for visual concepts in Figma Make. Deleted later that day | Designer's request | Decisions 1 and 3 wait for the concepts. The plan had left Figma out |
| Dec 26, 12:58 | Survey results applied: two new texts, five approved texts in more places, trip rules, nine more tests, four more checks and new pictures | Designer's request | Every need is now covered or left out on purpose. 190 tests pass. Choices 1 to 6 in the copy additions still wait |
| Dec 26, 12:58 | `main` updated with all work from `phase-3-build` | Designer's request | It now has the app setup, the survey results and the new directions. Before, it still showed the first set of directions, which the designer had replaced |
| Dec 26, 13:10 | Figma Make files and the deck "UI and UX directions" deleted. Two flaws in our pictures fixed | Designer's request | The deck's sources are saved as text in [references](references.md). Line badges now sit in the middle of their line, so all three journeys fit on a short screen. "Other options" in B has a chevron that points down |
| Dec 26, 13:19 | Direction A chosen, the seven open choices answered, and the screens started with a basic UI from the designer | Designer's decision | States + copy moves the new texts into the approved copy. Prototype build makes the flow and all states now and gets the final look later. The options before the choice are saved as `directions-3` |
| Dec 26, 13:31 | The prototype covers iPhone and Android, iPhone first | Designer's decision. The plan had only iPhone, with a note about Android | Android is a new step after the iPhone version and its final look. It gets its own brief and its own checks |
| Dec 26, 13:39 | The main flow works in the browser, from the alert to the new trip and back | Prototype build finished step 2 | The designer can try it. 254 unit tests and 5 browser tests pass on a fresh copy of commit `cd5b273` |
| Dec 26, 13:42 | The designer delivered the final look: a palette, badges, and pictures of "Compare" and "Check" | Designer's decision | Visual direction builds the look in its own copy and sends one patch. Prototype build reviews it, applies it and checks all states again. Quality check waits, because the look changes several checks |
| Dec 26, 13:44 | All 24 states work in the basic UI | Prototype build finished part 2 | 254 unit tests and 147 browser tests pass on a fresh copy of `119466f`. Every state passes the automated accessibility check at 390 px, at 320 px, and at 320 px with 200% text. Not checked: Safari, a real phone, a screen reader |
| Dec 26, 14:16 to Dec 27, 20:10 | Work stopped, because the designer's Mac had no internet connection | Outage | Nothing was lost. The plan is 30 hours shorter |
| Dec 27, 20:14 | The final look is in the app | Visual direction built it in its own copy. Prototype build reviewed and applied it | 272 unit tests and 148 browser tests pass on a fresh copy of `05ecad2`. "Compare" and "Check" match the designer's picture, with the four facts of decision 29 added. The version before is saved as `basic-ui` |
| Dec 27, 20:20 | The prototype gets smaller: four main flows instead of a list of 24 states | Designer's decision after trying the prototype | Prototype build commits its open changes, then cuts everything that the four flows do not need. Quality check compares the flows with the brief and shortens its checklist. The state matrix and the copy keep all states for the engineering notes |
| Dec 27, 20:38 | The smaller prototype is ready. The panel has four flows, and the app has only what they need | Prototype build finished part 3 | 159 unit tests and 126 browser tests pass on a fresh copy of `a5dc667`. In 31 steps through these flows, the words and the spoken text are the same as in `all-states`. `main` has this version. Quality check now runs its 126 checks on it, and a reviewer who has never seen the prototype tries the flows |
| Dec 27, 20:47 | The full quality check of the four flows is done: 112 of 126 checks passed, 6 failed, 3 do not apply, 5 need a person with an iPhone | Designer's request | The six failures come from four problems, see the [quality report](quality-report.md). Two are clear bugs, the keyboard focus and the page titles. Prototype build fixes them now. The other two are strict readings of WCAG, and the designer decides about them |
| Dec 27, 20:55 | The minutes on each journey are a small chip (`c27063c`). The two clear bugs from the quality check are fixed (`891f998`) | Designer's request (decision 36), quality check | On a fresh copy, 160 unit tests and 133 browser tests pass. The keyboard focus is right after 12 actions, and every screen has its own page title. `main` has this version |
| Dec 27, 20:56 | An AI agent that had never seen the project tried the four flows and finished all of them. Its twelve points are in [First look](first-look.md) | Designer's request: the prototype should be easy to follow | Eight clear bugs are with Prototype build. Five proposals for words and layout wait for the designer |
| Dec 27, 21:12 | The alert says which train to take, and the end of a disruption shows both trips with their times (`68474da`). Eight bugs from the first look are fixed (`92748d6`) | Designer (decisions 37 and 38), first look | On a fresh copy, 161 unit tests and 149 browser tests pass. The Coordinator also went through the flows with a script, 15 times with the back button of the browser. `main` has this version. Quality check now runs its whole list again |
| Dec 27, 21:21 | Second full quality check of `68474da`: 114 of 129 checks passed, 4 failed because of three problems | Quality check | The four flows work from start to end. Quick taps on something else were ignored, the focus was lost in some cases, and one text was not in the approved copy. The Coordinator repeated the first two |
| Dec 27, 21:51 | The three problems are fixed (`0366bdd`). The Coordinator then opened the prototype in Safari on a simulated iPhone 17 and found four more, also fixed (`6e40392`, `e930238`): text was 6% too large on every iPhone, and on this one the third journey did not fit. Phones up to 760 px high now get the smaller spacing. Screen readers could leave an open sheet. At the two largest text sizes, words were cut | Quality check, Coordinator | On a fresh copy, 161 unit tests and 158 browser tests pass. All four flows work on the simulated iPhone with real touch events: see the [picture](quality/iphone-safari.png). `main` has this version. Quality check repeats the failed checks |
| Dec 27, 21:56 | Third quality check, of `e930238`: 116 of 129 checks passed, 2 failed because of one problem | Quality check. Visual direction found the same problem on its own | The problems of the second check are solved. New: the text of buttons without a fill was too pale under the mouse and while pressed. Nobody had measured these states before |
| Dec 27, 22:03 | Buttons keep the color of their text under the mouse and while pressed (`6f40f93`) | Quality check | On a fresh copy, 161 unit tests and 164 browser tests pass. The Coordinator measured the buttons in all four flows: at least 4.5:1 in every state. At rest, nothing looks different. One accessibility test failed once on a half-finished version, and the message was not kept. It has not come back: on Dec 29, all accessibility tests with large text ran ten times. 359 of 360 runs passed, and in the other one Chrome did not start |
| Dec 27, 22:04 to Dec 29, 21:11 | Work paused | Pause | Nothing was lost, but two days of the plan are gone. The suggested dates of decisions 4 to 6 moved to Dec 30 and 31 |
| Dec 29, 21:15 | `main` has the version with the fixed buttons | Designer's go | Quality check repeats the last two checks. Then the iPhone version is ready for decision 4 |
| Dec 29, 21:19 | Fourth quality check, of `6f40f93`: the buttons are fixed. 116 of 129 checks passed, 2 failed because of one color | Quality check | While the mouse button is held down on a journey, the green "Pass valid" had 4.38:1. Fixed in `2cf50b8`, now 4.62:1. Visual direction found why one browser test had failed now and then: it started before the old page was gone. The app was right, and the test is fixed |
| Dec 29, 21:31 | The designer looked at the iPhone version. "Plan a different trip" is now on the first screen (`03368d2`), and the alert settings are gone (`c800e92`) | Designer (decisions 41 and 42) | Three flows are left. On a fresh copy, 140 unit tests and 149 browser tests pass. The button fits at eight window and phone sizes, also in the designer's window. At 1366 × 650 and 375 × 667, riders have to scroll. `main` has this version. Quality check repeats what changed |
| Dec 29, 21:45 | Three more changes from the designer's review: a shorter switch sheet (`fdae4b1`), no "Alert sent" (`a33d3fe`), and only the new trip on the card on Home after a switch (`bb473e8`) | Designer (decisions 43 to 45) | On a fresh copy, 139 unit tests and 152 browser tests pass. Compared with the version before, only the sheets and Home look different. `main` has this version. Quality check had paused for it and now checks everything since `6f40f93` |
| Dec 29, 21:56 | "You've switched" stands in the blue header of Home (`c6870d2`), and the alert rules for engineers are clear (`255a6fa`). Fifth quality check: 111 of 122 checks passed, none failed | Designer (decision 46), Quality check | On a fresh copy, 139 unit tests and 152 browser tests pass. In Safari on the simulated iPhone, three walks pass, also the one for the focus. Compared with the version before, only Home after a switch looks different |
| Dec 29, 22:00 | The iPhone version is ready. New work: Android, five links, Vercel, slides and a video script | Designer (decisions 47 to 50) | Prototype build makes the Android version. Visual direction makes the FigJam moodboard. The Coordinator makes the Figma file and prepares Vercel. Handoff + slides comes after the moodboard |
| Dec 29, 22:16 | The FigJam moodboard is finished: 18 screens from 14 apps in seven groups. Every screen has its app, its link to Mobbin and one line about what we took. Handoff + slides starts with the engineering notes | Visual direction (decision 47) | It is in the designer's own Figma team. Only the designer can open it until they share the file |
| Dec 29, 22:33 | The Android version is built (`26f2a88`, `f5a3ed8`) and checked. Sixth quality check: 21 of 25 checks for Android passed, none failed, and 4 need a person with an Android phone | Decision 48, Quality check | On a fresh copy, 148 unit tests and 311 browser tests pass, for both phones. The iPhone version looks the same as before. In the designer's window, the last line of the list was cut off on Android. That is fixed in `b87acaa`, and this version is saved as `android-ready` |
| Dec 29, 22:35 | First full version of the engineering notes, the slides (12) and the script for the video (`0a7a0dc`, `e1569e5`, `88d2cbb`) | Handoff + slides (decisions 47 and 50) | Still open: two sentences from the designer, the link to the video and the address on Vercel |
| Dec 29, 22:46 | The app and the project are called NextLine. The repository has a new address, and the old one leads there | Designer (decision 52) | The app, the notes, the slides, the Figma files and the preview get the new name too. The folder on the designer's Mac keeps the old name until all agents have stopped |
| Dec 29, 22:49 | The Figma file has all 31 screens of the iPhone version in their flows. They are made of components, with the colors and text styles of the app, and can be clicked through | Coordinator (decisions 47 and 51) | The Android screens follow. This file and the moodboard are in the designer's own team |
| Dec 29, 23:01 | Seventh quality check, a short run: the name NextLine, Google's text sizes and the space on Android are right, and the iPhone screens did not change (`869ec47`) | Quality check (decisions 52 and 53) | None failed. For both phones together, it stays at 132 of 147 checks passed, and 10 need a person with a real phone |
| Dec 30, 22:04 | The slides are in Google Slides, in the designer's own account. All 12 were checked there, and small layout points were fixed (`f69bd9d`) | Handoff + slides, Coordinator (decision 50) | Nobody else can open them until the designer shares them. Two sentences in the video script still need the designer |
| Dec 30, 22:06 | The Figma file has all 31 Android screens too, with the same links as the iPhone screens. The three look files are called NextLine as well (`fc3e378`) | Coordinator (decisions 47, 48 and 52) | On a fresh copy, 148 unit tests and 311 browser tests pass, and the app is the same as before. The newest version waits on Vercel for the designer's code |
| Dec 30, 22:10 | The prototype is online: https://nextline-prototype.vercel.app. It is the build of `52e35fd` | Designer (decision 49), Coordinator | It opens without signing in, asks no other server for anything, and starts again after a reload. On the live address, 107 of 109 flow tests pass on both phones. The other two only expect the address of a local server |
| Dec 30, 22:39 | On a computer, each phone has a body like a real one: an iPhone and an Android phone (`699e4ca`, `44b3c3a`). The pictures for the slides show the same phones (`643d28d`), and so do all 62 screens in the Figma file. This version is online | Designer (decision 54), Prototype build, Coordinator | On a real phone nothing changes. On a fresh copy, 148 unit tests and 349 browser tests pass |
| Dec 30, 22:52 | The slides have a new look from the designer, and three new slides: the moodboard, a button that opens the prototype, and the project in numbers. Now there are 15 | Designer (decision 56), Coordinator | All links on the new slides were tested. Two sentences and three speaker notes on older slides now say exactly what the quality report says |
| Dec 30, 23:10 | The two lock screens have wallpapers, made with our own script, and the alert is a little see-through, as on a real phone (`be3cf51`, `3e5a944`). Slides 8 and 11 (`253529f`) and the eight lock screens in the Figma file show them too. The script for the video follows the 15 slides (`066e774`) | Designer (decisions 55 and 56), Visual direction, Prototype build, Handoff + slides, Coordinator | On a fresh copy, 148 unit tests and 367 browser tests pass. New tests measure every text on the lock screen against the pixels behind it. This version is not online yet: Vercel asks the designer for a code |
| Dec 31, 16:43 | The version with the wallpapers is online, at the same address: https://nextline-prototype.vercel.app. It is the build of `3e5a944` | Designer (decisions 49 and 55), Coordinator | The files online are the same as the tested ones. All three flows were opened there on both phones, and the lock screen in Safari on a simulated iPhone |
| Dec 31, 16:58 | The app is final. Quality check took a last look at the phone bodies and the wallpapers (`8fff5fc`, `e5f705b`): everything passes except one point, the keyboard focus on the iPhone alert. The designer leaves it as it is. The script for the video follows the new order of the slides (`f58e9fa`), and the engineering notes have more space between their lines (`8e09505`) | Designer (decisions 57, 59 and 60), Quality check, Handoff + slides | The files of the app are the same as in `3e5a944`, the version online |
| Dec 31, 17:07 | The repository is public, as a copy without the chats. The working repository is private and has a new name, `nextline-private`. Its branch for current work is now called `work-in-progress`, and the old branch `phase-2-states-copy` is deleted | Designer (decision 58), Coordinator, Handoff + slides | Tested without signing in: the pages, the notes and a copy with Git can be opened, the chats cannot. On a fresh copy, 148 unit tests and 367 browser tests pass, and the built app is the same as the one online. The public repository accepts only `main`, so the chats cannot get there by mistake. The engineering notes have the numbers of the final app (`4abd222`): 131 of 147 checks passed, none failed, 3 accepted |
| Dec 31, 17:20 | Two slides changed: slide 13 has the numbers of the final app, and the bar on slide 14 opens the engineering notes. The chats are ready as one PDF | Designer, Coordinator | The texts of all 15 slides were compared before and after. The designer reads the PDF before anyone else gets it |
| Jan 1, 14:51 | The link to the video is in the engineering notes, on the front page and next to the script | Designer (decision 61), Coordinator | Tested in a clean browser without signing in: the video plays in full length, in up to 1080p, and the prototype and this repository open. Figma does not let automatic tests in, so its two files were checked in their sharing settings: anyone can view them |

## Open issues

| Issue | Next step |
|---|---|
| The log has no reason of the designer's own for direction A and for the final look | One sentence each from the designer, for the decision log and the engineering notes |
| Choices made while building that the state matrix does not cover: when a disruption ends after a switch (S20), "Switch back" and "Keep my new trip" look the same. The warning for a ticket that is not valid (S10) has the layout of the check sheet, so it also says where the journey leaves from and that only today's trip changes | Done: they are in the final app (decision 57) |
| The prototype works in Safari on a simulated iPhone. Nothing has been checked on a real phone or with a screen reader yet | Designer, with an iPhone: checks HUMAN-1 to HUMAN-6 in the [quality checklist](quality-checklist.md) |
| npm reports 8 entries: 7 of high severity, all from an HTML parser that Ionic 9 brings along, and since December 31 a moderate one from a tool behind it | Checked again on Dec 31: none of these packages is in the built app. Update Ionic when it has a fix |
| Mobbin's terms allow images elsewhere only "in limited extent" and with credit. They do not mention sharing slides by public link | Credit and link every screen. Decided for the FigJam moodboard (decision 47). For the slides, the designer decides before sharing |
| The chats contain confidential input and private details | The export removes them, and they stay in the private repository (decision 58). The designer reads every page before anyone else gets them |
| The full plan is only on the designer's Mac, because it names the client | Agents read it there. The parts everyone needs are in this file |
