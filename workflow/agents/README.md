# Agents

Who does what, and what is happening now. The Coordinator updates this page at every decision point.

**Last update:** December 25, 2026, 20:30 CET

## Now

- **Visual direction** is working on the look and on new directions, based on its research into transit apps.
- **Prototype build** is setting up the project, the trip rules and the tests. No designed screens yet.
- **Quality check** and **Handoff + slides** are open and waiting for their turn.
- **Next for the designer:** choose a direction (decision 1) and a look (decision 3). See the [project log](../project-log.md#decision-points).

## Who does what

A linked name opens the agent's written brief. The others were briefed in their chats.

| Agent | Phase | Job | Makes | Status | Stops at |
|---|---|---|---|---|---|
| Coordinator | All | Briefs the agents, saves every decision point, keeps this page and the project log | `project-log.md`, `agents/` | Working | Every decision |
| States + copy | 2 | States, edge cases and wording | `state-matrix.md`, `copy.md` | Approved. Last section waits for decision 1 | Decision 2 |
| Visual direction | 2 | The look, then research into transit apps and the business, then new UX directions | `visual-direction.md`, `directions.md`, slides | Working | Decisions 1 and 3 |
| [Prototype build](prototype-build.md) | 3 | Working prototype and tests | `src/`, `tests/` | Working on part 1 | End of part 1, then decision 4 |
| [Quality check](quality-check.md) | 4 | Checks the prototype against the brief, the approved states and WCAG. Has not seen the build work | `quality-checklist.md`, `quality-report.md` | Waiting. Writes its checklist when Prototype build finishes part 1 | Decision 5 |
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
| Handoff + slides | `34907dd1-5d83-4326-890a-5f7356cc8d4d` | Coordinator | Phase 5: notes, slides, video outline |

The first two chats belong to an older project folder. Resume them from there. Two more chats in that folder are not project work: a question about using Claude Code (`02a48336-78c8-4af8-b3e0-0ae10fb6e021`) and an empty one (`d7adda59-4af5-4612-bfcf-891dfc24b82e`).

## Give the chats to another person

`python3 workflow/scripts/export_conversations.py` turns every chat in the table into a page that is easy to read: what the designer asked, what the agent answered, and what was decided. It leaves out commands and file contents. It removes the client's name, people's names, quotes from the research and other private details, and marks each place. Running it again writes all pages from scratch, so do not edit them by hand. To hide something, tell the Coordinator.

The pages are saved in `workflow/conversations/` on the designer's Mac and are **not on GitHub yet**. The designer reads them first and decides at decision 6 whether to share them. If a chat is left out, the index page must say which one, so nobody takes the rest for the full record.
