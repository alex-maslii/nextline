#!/usr/bin/env python3
"""Turn the agents' chats into pages that another person can read.

    python3 workflow/scripts/export_conversations.py             write the pages on this Mac
    python3 workflow/scripts/export_conversations.py --push      also save them on GitHub
    python3 workflow/scripts/export_conversations.py --routine   the hourly run in Orca

Reads the chat list from workflow/agents/README.md and writes workflow/conversations/ from
scratch, so changes made there by hand are lost. To hide something, add it to the settings.
With --push, the pages go to their own branch, "conversations", in the private working repository
and nowhere else. The branch and files that the agents are working on are not touched. If anything
looks wrong, nothing is written or pushed.
Keeps the designer's messages, the agents' answers, the choices made and the messages
between agents. Leaves out commands and file contents. Removes private details and marks
each place with [square brackets].

What counts as private is set outside the repository, in PRIVATE/settings.json:
    source_pack   folder with the confidential input files
    replace       {"text to remove": "what to show instead"}
PRIVATE also gets a copy of the original chats, because Claude Code deletes chats after
30 days by default.
"""

import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from collections import Counter
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

WORKFLOW = Path(__file__).resolve().parents[1]
PAGES = WORKFLOW / "conversations"
PRIVATE = Path.home() / "orca/projects/transit-disruption-prototype-private"
CHATS = Path.home() / ".claude/projects"
QUOTE = 6  # this many words in a row from the source pack count as a quote
BRANCH = "refs/heads/conversations"
HOME = "https://github.com/alex-maslii/nextline-private.git"  # the chats never go to another repository
ABOUT = "https://github.com/alex-maslii/nextline/blob/main/workflow/agents/README.md#chats"  # public, so every reader can open it
CET = ZoneInfo("Europe/Berlin")  # by name, because the clock of the Mac changes when the designer travels

CHAT_ROW = re.compile(r"^\| (.+?) \| `([0-9a-f-]{36})` \| (.+?) \| (.+?) \|$", re.M)
NOTICE = re.compile(r"\s*You have \d+ orchestration messages?\.")
DECLINED = re.compile(r"To tell you how to proceed, the user said:\n(.+?)(?:\n\nNote: The user's next message|\Z)", re.S)
MAIL = re.compile(r"^msg_\w+ \w+ from \S+\n((?:  .*\n?|[ \t]*\n)+)", re.M)
WORD = re.compile(r"[A-Za-z0-9]+(?:['’][A-Za-z]+)?")
ALWAYS_PRIVATE = [
    (re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+"), "[email]"),
    (re.compile(r"\b(?:gh[opsur]_\w{20,}|github_pat_\w{20,}|sk-[\w-]{20,}|xox[abprs]-[\w-]{10,}"
                r"|AKIA[A-Z0-9]{16}|eyJ[\w-]{20,}\.[\w-]+\.[\w-]+)"), "[secret]"),
    (re.compile(re.escape(str(Path.home()))), "~"),
    (re.compile(re.escape(Path.home().name)), "[user]"),
]
STEP_NAMES = {
    "Bash": "commands", "Read": "files read", "Write": "files saved", "Edit": "files edited",
    "Agent": "helper agents", "WebFetch": "web pages", "WebSearch": "web searches",
}


class Cleaner:
    """Replaces private details and counts what it replaced."""

    def __init__(self, settings):
        terms = sorted(settings["replace"].items(), key=lambda item: -len(item[0]))
        self.rules = [(self.pattern(term), shown) for term, shown in terms] + ALWAYS_PRIVATE
        self.quotes = set()
        for path in Path(settings["source_pack"]).expanduser().rglob("*"):
            if path.suffix in {".md", ".txt", ".csv"}:
                words = self.words(path.read_text(encoding="utf-8-sig"))[1]
                self.quotes.update(zip(*(words[i:] for i in range(QUOTE))))
        if not self.quotes:
            sys.exit("No source files found. Check source_pack in settings.json.")

    @staticmethod
    def pattern(term):
        """Match the term in any case, with spaces, hyphens or underscores between its words."""
        parts = [re.escape(part) for part in re.split(r"[\s_-]+", term)]
        return re.compile(r"(?<![A-Za-z0-9])" + r"[\s_-]*".join(parts) + r"(?![A-Za-z0-9])", re.I)

    @staticmethod
    def words(text):
        found = list(WORD.finditer(text))
        return found, [word.group().lower().replace("’", "'") for word in found]

    def quoted_parts(self, text):
        """Return (start, end) of every part that repeats the source pack word for word."""
        found, words = self.words(text)
        parts = []
        for i, run in enumerate(zip(*(words[i:] for i in range(QUOTE)))):
            if run in self.quotes:
                start, end = found[i].start(), found[i + QUOTE - 1].end()
                if parts and start <= parts[-1][1]:
                    parts[-1][1] = end
                else:
                    parts.append([start, end])
        return parts

    def clean(self, text, removed):
        for start, end in reversed(self.quoted_parts(text)):
            text = text[:start] + "[client text]" + text[end:]
            removed["[client text]"] += 1
        for pattern, shown in self.rules:
            text, count = pattern.subn(lambda _: shown, text)
            removed[shown] += count
        return text

    def leftovers(self, text):
        return [shown for pattern, shown in self.rules if pattern.search(text)] + [
            "[client text]" for _ in self.quoted_parts(text)]


def blocks(content):
    return [{"type": "text", "text": content}] if isinstance(content, str) else content or []


def plain(content):
    return "\n".join(block["text"] for block in blocks(content) if block.get("type") == "text")


def read_chat(path, agent, started_by):
    """Return [(time, speaker, text)] in the order things happened."""
    events, steps = [], Counter()

    def add(row, speaker, text):
        if text.strip():
            time = datetime.fromisoformat(row["timestamp"].replace("Z", "+00:00")).astimezone(CET)
            events.append((time, speaker, text.strip()))

    def add_prompt(row, content, from_person):
        text = plain(content)
        if "You are a dispatched worker." in text:
            task = text.split("=== TASK ===", 1)[-1]
            add(row, "Coordinator", re.sub(r"</pasted_content[^>]*>\s*$", "", task))
        elif from_person and not NOTICE.match(text):
            text = re.sub(r"\[Image #\d+\]", "[screenshot]", text)
            first_prompt = not any(speaker != agent for _, speaker, _ in events)
            add(row, started_by if first_prompt else "Designer", text)

    for line in path.read_text(encoding="utf-8").splitlines():
        try:
            row = json.loads(line)
        except json.JSONDecodeError:
            continue  # the last line of a chat that is still being written
        if row.get("isSidechain") or row.get("isMeta") or row.get("isCompactSummary"):
            continue
        from_person = (row.get("origin") or {}).get("kind") == "human"
        content = (row.get("message") or {}).get("content")
        attachment = row.get("attachment") or {}

        if row.get("type") == "assistant":
            for block in blocks(content):
                if block.get("type") == "tool_use":
                    steps[STEP_NAMES.get(block["name"], "other tools")] += 1
                elif block.get("type") == "text" and not row.get("isApiErrorMessage"):
                    work = ", ".join(f"{name}: {count}" for name, count in steps.most_common())
                    add(row, agent, (f"*Work before this answer: {work}*\n\n" if work else "") + block["text"])
                    steps.clear()
        elif row.get("type") == "user":
            result = row.get("toolUseResult")
            if isinstance(result, dict) and result.get("answers"):
                for question, answer in result["answers"].items():
                    add(row, "Designer", f"**Asked:** {question}\n\n**Answered:** {answer}")
            for block in blocks(content):
                if block.get("type") == "tool_result":
                    output = plain(block.get("content"))
                    if output.startswith("The user doesn't want to proceed"):
                        for reply in DECLINED.findall(output):
                            add(row, "Designer", f"*Stopped the agent's next step and wrote:*\n\n{reply}")
                    for mail in MAIL.findall(output):
                        mail = re.sub(r"^  ", "", mail, flags=re.M).strip()
                        if agent == "Coordinator":  # only the subject: the agent's own page has the report
                            add(row, "Report from an agent", mail.split("\n")[0])
                        else:
                            add(row, "Coordinator", mail)
            add_prompt(row, content, from_person)
        elif attachment.get("type") == "queued_command":
            sent_by_person = (attachment.get("origin") or {}).get("kind") == "human"
            add_prompt(row, attachment.get("prompt"), sent_by_person)
    return sorted(events, key=lambda event: event[0])


def page_text(text, agent_wrote_it):
    if not agent_wrote_it:
        return "\n".join(f"> {line}".rstrip() for line in text.splitlines())
    lines, in_code = [], False
    for line in text.splitlines():
        in_code ^= line.lstrip().startswith("```")
        lines.append("###" + line if not in_code and re.match(r"#{1,3} ", line) else line)
    return "\n".join(lines)


def build_page(agent, covers, events, cleaner):
    """Return (page, removed details, private details that are still there)."""
    removed, day = Counter(), None
    lines = [f"# {agent}", "", f"{covers}.", "",
             "Times are in CET. Commands and file contents are left out. "
             "Text in [square brackets] replaces private details or screenshots.", ""]
    for time, speaker, text in events:
        if time.date() != day:
            day = time.date()
            lines += [f"## {time:%B} {time.day}, {time.year}", ""]
        lines += [f"### {time:%H:%M} {speaker}", "", page_text(text, speaker == agent), ""]
    page = cleaner.clean("\n".join(lines), removed)
    return page, removed, cleaner.leftovers(page)


def back_up(source, target):
    """Copy a file unless the copy is already up to date."""
    if not Path(target).exists() or Path(target).stat().st_mtime < Path(source).stat().st_mtime:
        shutil.copy2(source, target)


def git(*command, check=True, **variables):
    result = subprocess.run(["git", *command], cwd=WORKFLOW, capture_output=True, text=True,
                            env={**os.environ, "GIT_TERMINAL_PROMPT": "0", **variables})
    if check and result.returncode:
        sys.exit(f"PROBLEM  git {command[0]} failed: {result.stderr.strip()}")
    return result


def push_pages():
    """Save the pages as a new commit on their own branch, if they changed."""
    address = git("remote", "get-url", "--push", "origin").stdout.strip()
    if address != HOME:
        sys.exit(f"PROBLEM  the chats belong in {HOME}, but this folder sends to {address}. Nothing was pushed.")
    remote = git("ls-remote", "origin", BRANCH, check=False)
    if remote.returncode:
        if "Could not resolve host" in remote.stderr:
            print("OFFLINE  nothing pushed, the next run tries again")
            return
        sys.exit(f"PROBLEM  GitHub did not answer: {remote.stderr.strip()}")
    parent = remote.stdout.split()[0] if remote.stdout else None
    if parent:
        git("fetch", "-q", "origin", parent)
    git_folder = git("rev-parse", "--absolute-git-dir").stdout.strip()
    with tempfile.TemporaryDirectory() as folder:
        own_index = {"GIT_DIR": git_folder, "GIT_WORK_TREE": str(PAGES), "GIT_INDEX_FILE": f"{folder}/index"}
        git("add", "--", "*.md", **own_index)
        tree = git("write-tree", **own_index).stdout.strip()
    if parent and git("rev-parse", f"{parent}^{{tree}}").stdout.strip() == tree:
        print("SAME     GitHub already has these pages")
        return
    message = "Sync conversations\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
    commit = git("commit-tree", tree, *(["-p", parent] if parent else []), "-m", message).stdout.strip()
    git("push", "-q", "origin", f"{commit}:{BRANCH}")
    print(f"PUSHED   {commit[:7]} to the branch conversations")


def export(push):
    settings_file = PRIVATE / "settings.json"
    if not settings_file.exists():
        sys.exit(f"Missing {settings_file}. It says what to remove, so nothing was exported.")
    cleaner = Cleaner(json.loads(settings_file.read_text(encoding="utf-8")))
    agents_page = (WORKFLOW / "agents/README.md").read_text(encoding="utf-8")
    originals = PRIVATE / "original-chats"
    originals.mkdir(exist_ok=True)

    pages, index, problems, removed_total, answers, folders = {}, [], [], Counter(), 0, set()
    for number, (agent, chat_id, started_by, covers) in enumerate(CHAT_ROW.findall(agents_page), 1):
        found = list(CHATS.glob(f"*/{chat_id}.jsonl"))
        source = found[0] if found else originals / f"{chat_id}.jsonl"
        if not source.exists():
            problems.append(f"{agent}: no chat file for {chat_id}")
            continue
        if found:
            folders.add(source.parent)
            back_up(source, originals / source.name)
            if source.with_suffix("").is_dir():
                shutil.copytree(source.with_suffix(""), originals / chat_id, copy_function=back_up, dirs_exist_ok=True)
        events = read_chat(source, agent, started_by)
        if not events:
            problems.append(f"{agent}: the chat is empty or its format has changed")
            continue
        name = f"{number:02}-{re.sub(r'[^a-z]+', '-', agent.lower()).strip('-')}.md"
        pages[name], removed, leftovers = build_page(agent, covers, events, cleaner)
        removed_total += removed
        speakers = Counter(speaker for _, speaker, _ in events)
        answers += speakers[agent]
        if leftovers:
            problems.append(f"{agent}: the page still contains {', '.join(leftovers)}")
            continue
        print(f"OK       {agent}: {speakers['Designer']} from the designer, {speakers[agent]} answers, "
              f"{sum(removed.values())} private details removed")
        period = f"{events[0][0]:%b} {events[0][0].day}, {events[0][0]:%H:%M} to {events[-1][0]:%b} {events[-1][0].day}, {events[-1][0]:%H:%M}"
        index.append(f"| [{agent}]({name}) | {covers} | {started_by} | {period} | {speakers['Designer']} | {speakers[agent]} |")

    if not answers:
        problems.append("No answers found in any chat, so the chat format may have changed")
    if problems:
        sys.exit("\n".join(["PROBLEM, nothing was written or pushed:", *problems]))

    unlisted = sorted(file.stem for folder in folders for file in folder.glob("*.jsonl") if file.stem not in agents_page)
    if unlisted:
        print(f"NOT LISTED in agents/README.md: {', '.join(unlisted)}")
    details = ", ".join(f"{shown} {count}" for shown, count in removed_total.most_common() if count and shown != "~")
    pages["README.md"] = "\n".join([
        "# Conversations", "",
        "The designer's chats with the AI agents, in the order they started. "
        "Each page shows what the designer asked, what the agent answered and what was decided.", "",
        "| Chat | Covers | Started by | When (CET) | Messages from the designer | Answers |",
        "|---|---|---|---|---|---|", *index, "",
        "**Left out:** commands, file contents, and the work of helper agents. The designer keeps the original chats.", "",
        f"**Replaced with a mark in square brackets:** {details or 'nothing'}.", "",
        *([f"**Not included yet:** {len(unlisted)} newer chats.", ""] if unlisted else []),
        f"Who the agents are, and which chats are left out on purpose: [agents]({ABOUT}).", "",
    ])
    PAGES.mkdir(exist_ok=True)
    for old_page in PAGES.glob("*.md"):
        if old_page.name not in pages:
            old_page.unlink()
    for name, page in pages.items():
        (PAGES / name).write_text(page, encoding="utf-8")
    if push:
        push_pages()


def routine():
    """Push the pages. Exit with 0 only for a new problem: Orca then starts an agent to report it."""
    problem = ""
    try:
        export(push=True)
    except (SystemExit, Exception) as error:
        problem = f"{type(error).__name__}: {error}"
        print(problem)
    last_problem = PRIVATE / "last-problem.txt"
    known = last_problem.read_text(encoding="utf-8") if last_problem.exists() else ""
    last_problem.write_text(problem, encoding="utf-8")
    sys.exit(0 if problem and problem != known else 1)


if __name__ == "__main__":
    if "--routine" in sys.argv[1:]:
        routine()
    export(push="--push" in sys.argv[1:])
