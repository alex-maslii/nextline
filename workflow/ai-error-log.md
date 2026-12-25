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
