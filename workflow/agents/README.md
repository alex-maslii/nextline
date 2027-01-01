# Agents

Who does what, and what is happening now. The Coordinator updates this page at every decision point.

**Last update:** January 1, 2027, 14:51 CET

## Now

- **User research** checked the rider survey again. Of [19 rider needs](../research-summary.md), 16 are covered, 3 left out on purpose and none missing. The Coordinator checked the result and put its five fixes into the approved states and copy, the trip rules, the tests and the pictures.
- **The designer chose direction A** and answered the seven open choices. The [final look](../visual-direction.md) came from the designer the same day: dark blue header, white cards, line badges and icons. It is now in the app. On December 27, blue replaced its yellow.
- **States + copy** moved the new texts and the seven answers into the approved [copy](../copy.md) and [state matrix](../state-matrix.md). The shorter words of the final look are in there too: 167 texts in total.
- **Prototype build** made the screens of [direction A](../directions.md), first with a [basic UI](../sketches/basic-ui.png), now in the final look. All changes from the review are in ([decisions 30 to 46](../decision-log.md)). The biggest one: the prototype shows only the three [main flows](../flows.md) instead of a list of 24 states. The Android version is ready too. Both show the name NextLine, and Android has Google's text sizes (decisions 52 and 53). On a computer, each phone has a body like a real one, and the lock screens have wallpapers (decisions 54 and 55).
- **Visual direction** built the final look from the designer's files, with the shorter words of the picture. The designer has approved its pages, also the last changes to the look. Its [FigJam moodboard](https://www.figma.com/board/VikxNi4My6zP6om699D00p) shows 18 screens from 14 other apps, and what we took from each one. It also made the two wallpapers of the lock screens, with a [script](../scripts/wallpapers.mjs).
- **Quality check** compared the four main flows with the brief, found one gap and shortened its [checklist](../quality-checklist.md) to 126 checks. It has checked the prototype seven times, with a last look at the phone bodies and the wallpapers on December 31. For both phones together, 131 of 147 checks passed, none failed and 3 were accepted by the designer, see the [quality report](../quality-report.md). 10 checks need a person with a real phone. It has also compared the notes, the slides and the script with the facts, and tried every click of the script.
- **Handoff + slides** has written the engineering notes, the first 12 slides and the script for the video. The slides are now in [Google Slides](https://docs.google.com/presentation/d/1xQxIZh1zbLJ_v5zzko0egQ-paDHyouXsHpN3Wb88mSc/edit), in the designer's own account. The notes and the script have the address of the prototype, and all three have the corrections from the fact check. The designer gave the slides a new look, and there are 15 now (decision 56). The script follows their newest order and takes 4:49 minutes. The designer recorded the [video](https://drive.google.com/file/d/1-sMJVGFZ7Y6RRI3c1iP3I8dabw9IMjkY/view), and its link is in the notes.
- **Coordinator** has added three slides to the designer's deck, and made the [Figma file](https://www.figma.com/design/noBEPhOLAJAJUsfqDdeSpF) with all screens of both phones in their flows. The prototype is online: [nextline-prototype.vercel.app](https://nextline-prototype.vercel.app).
- **Next for the designer:** hand in the prototype, the engineering notes and the video. Open points are in the [project log](../project-log.md#open-issues).

## Who does what

A linked name opens the agent's written brief. The others were briefed in their chats.

| Agent | Phase | Job | Makes | Status | Stops at |
|---|---|---|---|---|---|
| Coordinator | All | Briefs the agents, saves every decision point, keeps this page and the project log | `project-log.md`, `agents/` | Working | Every decision |
| States + copy | 2 | States, edge cases and wording | `state-matrix.md`, `copy.md` | Done | Decision 2 |
| Visual direction | 2 | The look, then research into transit apps and the business, then new UX directions | `visual-direction.md`, `directions.md`, `sketches/` | Done: final look, moodboard and wallpapers | Decision 3 |
| [User research](user-research.md) | 2 | Checks the rider survey again and makes sure the product covers what riders need | `research-summary.md`. Updated `directions.md`, `visual-direction.md` and the draft texts | Done | Before decisions 1 and 3 |
| [Prototype build](prototype-build.md) | 3 | Working prototype and tests | `src/`, `tests/` | iPhone and Android done: three main flows, also tested in Safari on a [simulated iPhone](../quality/iphone-safari.png). The phones have real bodies and wallpapers | Decision 5 |
| [Quality check](quality-check.md) | 4 | Checks the prototype against the brief, the approved states and WCAG. Did not take part in the build, and tests the running app | `quality-checklist.md`, `quality-report.md` | Done: seven checks and a last look | Decision 5 |
| [Handoff + slides](handoff-slides.md) | 5 | Engineering notes, slides, script for the video | `handoff/` | Done | Decision 6 |

## Chats

In Orca, open the tab with the agent's name. In a terminal, run `claude --resume <chat ID>` in the project folder. Add `--fork-session` to continue in a copy and leave the original as it is.

| Chat | Chat ID | Started by | Covers |
|---|---|---|---|
| Planning | `8dddb3b4-b48e-4854-835f-304a7e8a95fa` | Designer | Reading the brief, checking the survey, writing the plan |
| Research + directions | `c66d0931-435b-4d5a-9fb4-1bd246513568` | Designer | Phase 1: research summary, reference screens, first three directions |
| States + copy | `79dfa1c8-a448-431e-b6b5-95e5e9df2cc5` | Designer | Phase 2: states, edge cases, wording |
| Visual direction | `7c406e9a-d213-450e-8f68-9a7dda730fa1` | Designer | The look, transit app research, new directions |
| Coordinator | `13f7b8e7-9ecc-4247-8b46-6659c142b23f` | Designer | Roles, decision points, briefs |
| Directions, stopped | `66225763-85fd-49bb-96e9-273f46015341` | Coordinator | Duplicate of Visual direction's task. Stopped before it wrote a file |
| Prototype build | `c25b7a63-a079-4c4c-bf8c-5ac88c044f49` | Coordinator | Phase 3: setup, trip rules, tests, screens |
| Quality check | `7d66fea4-955e-48db-937b-0753821ff1e7` | Coordinator | Phase 4: checklist and report |
| User research | `4b3fbca4-686a-4a32-bd3e-fd3c2f9a9034` | Coordinator | Phase 2: second look at the rider survey, updates to the documents |
| Handoff + slides | `34907dd1-5d83-4326-890a-5f7356cc8d4d` | Coordinator | Phase 5: notes, slides, script for the video |

The first two chats belong to an older project folder. Resume them from there. Two more chats in that folder are not project work: a question about using Claude Code (`02a48336-78c8-4af8-b3e0-0ae10fb6e021`) and an empty one (`d7adda59-4af5-4612-bfcf-891dfc24b82e`).

## Read the chats, or give them to another person

The chats are not in the public repository (decision 58). They are in the private working repository, as pages that are easy to read, on the branch `conversations`. Each page shows what the designer asked, what the agent answered and what was decided. Commands and file contents are left out. The client's name, people's names, quotes from the research and other private details are removed, and each place is marked.

- **Updates:** the routine "Sync chats to GitHub" in Orca, under Automations, runs every hour while Orca is open. It needs no agent, so Orca lists a normal run as "skipped". If something goes wrong it pushes nothing and starts an agent that explains the problem.
- **Hide something:** tell the Coordinator. Do not edit the pages by hand, because the next run writes them again.
- **Show them to a reviewer:** the designer reads every page first. The best way is one PDF with all pages. An invitation to the private repository would also open every older version. If a chat is left out, the first page must say which one, so nobody takes the rest for the full record.
- **After the project:** turn the routine off.

To update the pages right away, run `python3 workflow/scripts/export_conversations.py --push` in the private working repository.
