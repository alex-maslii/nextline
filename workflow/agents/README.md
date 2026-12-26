# Agents

Who does what, and what is happening now. The Coordinator updates this page at every decision point.

**Last update:** December 26, 2026, 13:28 CET

## Now

- **User research** checked the rider survey again. Of [19 rider needs](../research-summary.md), 16 are covered, 3 left out on purpose and none missing. The Coordinator checked the result and put its five fixes into the approved states and copy, the trip rules, the tests and the pictures.
- **The designer chose direction A** and answered the seven open choices. Near-black buttons and a plain check mark are approved. The final look comes later.
- **States + copy** moved the new texts and the seven answers into the approved [copy](../copy.md) and [state matrix](../state-matrix.md). 162 texts in total. Twelve short ones, such as tab names and labels, are new and wait for the designer's review.
- **Prototype build** makes the screens of [direction A](../directions.md) with the designer's [basic UI](../sketches/basic-ui.png). First the main flow, then all 24 states.
- **Visual direction** prepares a prompt for three visual concepts of A. The designer picks one, and it replaces the basic UI.
- **Quality check** finished its [checklist](../quality-checklist.md): 175 checks, written without looking at the build. It updates them for direction A as soon as one of the two agents above is done. **Handoff + slides** waits for its turn.
- **Next for the designer:** review the twelve new texts, try the main flow as soon as it works, and choose one of the three visual concepts (decision 3).

## Who does what

A linked name opens the agent's written brief. The others were briefed in their chats.

| Agent | Phase | Job | Makes | Status | Stops at |
|---|---|---|---|---|---|
| Coordinator | All | Briefs the agents, saves every decision point, keeps this page and the project log | `project-log.md`, `agents/` | Working | Every decision |
| States + copy | 2 | States, edge cases and wording | `state-matrix.md`, `copy.md` | Done. Twelve short new texts wait for review | Decision 2 |
| Visual direction | 2 | The look, then research into transit apps and the business, then new UX directions | `visual-direction.md`, `directions.md`, `sketches/` | Working: prompt for three visual concepts | Decision 3 |
| [User research](user-research.md) | 2 | Checks the rider survey again and makes sure the product covers what riders need | `research-summary.md`. Updated `directions.md`, `visual-direction.md` and the draft texts | Done | Before decisions 1 and 3 |
| [Prototype build](prototype-build.md) | 3 | Working prototype and tests | `src/`, `tests/` | Part 1 done. Working on the screens | Decision 4 |
| [Quality check](quality-check.md) | 4 | Checks the prototype against the brief, the approved states and WCAG. Has not seen the build work | `quality-checklist.md`, `quality-report.md` | Checklist done. Waiting for decision 4 | Decision 5 |
| [Handoff + slides](handoff-slides.md) | 5 | Engineering notes, slides, video outline | `handoff/` | Waiting for decision 5 | Decision 6 |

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
| Handoff + slides | `34907dd1-5d83-4326-890a-5f7356cc8d4d` | Coordinator | Phase 5: notes, slides, video outline |

The first two chats belong to an older project folder. Resume them from there. Two more chats in that folder are not project work: a question about using Claude Code (`02a48336-78c8-4af8-b3e0-0ae10fb6e021`) and an empty one (`d7adda59-4af5-4612-bfcf-891dfc24b82e`).

## Read the chats, or give them to another person

The chats are on GitHub as pages that are easy to read: [conversations](https://github.com/alex-maslii/transit-disruption-prototype/tree/conversations). Each page shows what the designer asked, what the agent answered and what was decided. Commands and file contents are left out. The client's name, people's names, quotes from the research and other private details are removed, and each place is marked.

- **Updates:** the routine "Sync chats to GitHub" in Orca, under Automations, runs every hour while Orca is open. It needs no agent, so Orca lists a normal run as "skipped". If something goes wrong it pushes nothing and starts an agent that explains the problem.
- **Hide something:** tell the Coordinator. Do not edit the pages by hand, because the next run writes them again.
- **Before sharing the repository** (decision 6): the designer reads every page. The Coordinator then replaces the branch with one clean version, because older versions stay visible in its history. If a chat is left out, the index page must say which one, so nobody takes the rest for the full record.
- **After the project:** turn the routine off.

To update the pages right away, run `python3 workflow/scripts/export_conversations.py --push`.
