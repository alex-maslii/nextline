# AI error log

Real errors only.

| # | Step | AI output | How it was caught | Correction |
|---|---|---|---|---|
| 1 | Plan | Dropped R022 from a preference figure as well as trust figures | Independent agent | 8 of 18 became 8 of 19 |
| 2 | Plan | Independent agent credited a comment to the wrong rider | Checked against the survey file | The right response ID |
| 3 | Sketches | Direction B left step-free status off its two secondary options, breaking our own rule | Visual review of the render | Added before scoring |
| 4 | Sketches | All three said the train was "cancelled". The brief's disruption record has no field for that | Checked each claim against the record while writing copy | Copy says "disrupted"; added a question for engineering. The sketches under the tag `directions` stay as they were |
| 5 | Plan | The rule for repeat alerts left out the first journey found after "none yet" | Compared the alert rules with the state list | Added to the rule |
| 6 | State matrix | First run gave a source for the alert but not for journey times, which R1 asked for. It also missed a failed switch | Second agent, without seeing the first list | Added both; see the two-run comparison in the state matrix |
| 7 | Coordination | The Coordinator opened a second agent to redraw the directions. The designer had already given that job to Visual direction, after research the Coordinator had not waited for | The designer noticed | Second agent stopped before it wrote any file. The Coordinator now reads the latest messages in every chat before giving out work |
| 8 | Build, part 1 | First set of state tests passed but left 6 of 25 checked rules unguarded, such as "no push while offline" and "no alert after a switch when the end moves" | Broke each rule on purpose and reran the tests | Tests added. All 25 broken rules now fail a test |
| 9 | Coordination | The Coordinator wrote `README.md` without checking the folder first. Prototype build had created the same file a few seconds earlier, so its text was replaced | Prototype build saw fewer lines than it had written | Prototype build added its "Run it" section back. The file now has an owner for each part |
| 10 | State matrix and copy | A step-free answer had four values, and none says that a bus has no low floor. R005 and R2 asked for exactly this, and both were listed as covered | New look at the survey, need by need | Fifth answer added to the copy, the example data and the tests: "Bus without a low floor" (decision 21) |
| 11 | Coordination | The Coordinator started Prototype build on the screens while States + copy and Visual direction were still working. Working rule 1 allows two agents at once | The Coordinator reread the working rules a minute later | Prototype build paused within three minutes. It had read the brief and installed two test packages, but built nothing. It goes on when one of the two is done |
| 12 | Build, part 2 | The first browser tests ran against the server of another project, because the port was taken and the tests accepted any server that answered | All 5 tests failed, and a screenshot showed the other project | Own ports, and the tests now start their own server with the built app |
| 13 | Build, part 2 | After the rider opened Home, screen readers still heard "Home, 1 new alert". The code changed the spoken label, but Ionic reads that label only once | A browser test for S3, which looks for the tab by its spoken name | The words are now hidden text inside the tab, and the test passes |
| 14 | Build, part 3 | The new check of every screen passed, but for several screens it had looked at the page before. It did not wait until the change of page was over | Pictures of all checked screens, side by side: "Plan" showed the list of journeys | Each screen now has to show its own text, and nothing may move, before the check starts. All 105 checks ran again |
