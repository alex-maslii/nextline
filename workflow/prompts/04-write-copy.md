# 4. Write interface copy

**Inputs:** state matrix, example values with their sources, length limits, style rules.
**Prompt:** Write every string for each state in scope. Say what the rider can do first, then the reason. Mark each part that comes from data in bold and list its source. Do not state anything that no system supplies, and do not promise what a setting or permission can block. Treat text typed by operators as unpredictable: never build it into a sentence. Use one word for each thing throughout.
**Check:** run `scripts/check_states_copy.py state-matrix.md copy.md` after every edit. It checks length, unsourced values, unsupported claims, sentence length, and states without copy. It cannot judge tone or meaning.
**Pass when:** the script reports no problems, and the designer has edited and approved the tone and final wording.
