# 3. Map states and edge cases

**Inputs:** brief, research notes, verified insights, design rules. The chosen direction helps but is not needed.
**Prompt:** Number the requirements in the brief and the needs in the research. List every state the rider can meet, in the order they meet it: what starts it, what they see, what they can do, which requirement it serves, and its priority. Look for states caused by time passing, failed lookups, missing data, undo, and our own filters and settings. For each fact a state shows, name the system that supplies it. If none does, write a question for engineering and the assumption used until it is answered. List states left out of scope, with the reason.
**Run twice:** once in the main session, once by a fresh agent that reads only the source files. Write down the first list before reading the second.
**Pass when:** `scripts/check_states_copy.py` reports no problems; every difference between the two lists is added, or rejected with a reason; the designer sets the scope.
