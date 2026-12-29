"""Check the state matrix and the interface copy against each other.

Usage: python3 check_states_copy.py state-matrix.md copy.md
Exits with 1 if there is any problem. Rerun after every edit.
"""
import re
import sys
from collections import Counter
from itertools import product
from pathlib import Path

ACTIVE = {'P0', 'P1'}
BUILD_VALUES = ACTIVE | {'Notes', 'Cut'}
MAX_WORDS = 15
# Words that claim something no system supplies, or that read badly in an alert.
BANNED = re.compile(r"\b(cancel\w*|delayed|on time|guarantee\w*|sorry|oops|please|simply|just|click)\b|!", re.I)
NEGATIVE_CONTRACTION = re.compile(r"n['\u2019]t\b", re.I)
BOLD = re.compile(r"\*\*(.+?)\*\*")
# People nearby can read an alert on a locked phone.
PRIVATE = re.compile(r"step-free|stairs|low.floor", re.I)

# Texts that copy.md gives in full and also as sentences. Both have to say the same.
FULL = {
    'alert.new.body': 'alert.can.later screen.end screen.reason',
    'alert.none.body': 'alert.can.none screen.end screen.reason',
    'alert.end-moved.body': 'alert.told alert.can.see',
    'alert.again.body': 'alert.can.see line.affected screen.reason',
    'sr.journey': 'sr.journey.later sr.line.changes journey.ticket.valid journey.access.stairs',
}
# Texts that the app puts together: the limit, then the sentences that can stand in each place.
WAYS = 'alert.can.see alert.can.none alert.can.none.step-free error.title'
BUILT = [
    (120, ['alert.can.later alert.can.same alert.can.earlier alert.can.ticket.not-valid '
           'alert.can.ticket.unknown alert.can.none alert.can.none.step-free error.title',
           'screen.end alert.end.unknown alert.end.passed', 'screen.reason']),
    (120, ['alert.told alert.end-withdrawn.body', WAYS]),
    (120, [WAYS, 'line.affected', 'screen.reason']),
    (200, ['sr.journey.later sr.journey.same sr.journey.earlier',
           'sr.line.changes sr.line.direct sr.line.depends',
           'journey.ticket.valid journey.ticket.not-valid journey.ticket.unknown',
           'journey.access.step-free sr.access.bus journey.access.stairs '
           'journey.access.bus-steps journey.access.unknown',
           'journey.depends journey.late journey.disrupted']),
]


def tables(path):
    """Yield each Markdown table as a list of dicts keyed by its header cells."""
    rows = []
    for line in Path(path).read_text(encoding='utf-8').splitlines() + ['']:
        if line.startswith('|'):
            rows.append([c.strip() for c in line.strip().strip('|').split('|')])
        elif rows:
            header, body = rows[0], rows[2:]
            for r in body:
                if len(r) != len(header):
                    sys.exit(f'{path}: row has {len(r)} cells, expected {len(header)}: {r}')
            yield [dict(zip(header, r)) for r in body]
            rows = []


def pick(path, column):
    return [r for t in tables(path) if t and column in t[0] for r in t]


def main(matrix, copy):
    problems = []
    needs = {r['ID']: r['Requirement'] for r in pick(matrix, 'Requirement')}
    states = [r for r in pick(matrix, 'Serves') if r['ID']]
    strings = pick(copy, 'Key')
    facts = {v.strip() for r in pick(copy, 'Value') for v in r['Value'].split(',')}
    if not (needs and states and strings and facts):
        sys.exit('A table is missing or its header changed')

    for name, ids in (('requirement', [r['ID'] for r in pick(matrix, 'Requirement')]),
                      ('state', [s['ID'] for s in states]),
                      ('key', [s['Key'] for s in strings])):
        problems += [f'{name} used twice: {i}' for i, n in Counter(ids).items() if n > 1]

    active = {s['ID'] for s in states if s['Build'] in ACTIVE}
    served = set()
    for s in states:
        links = s['Serves'].split()
        if s['Build'] not in BUILD_VALUES:
            problems.append(f"{s['ID']}: unknown Build value {s['Build']!r}")
        if not links:
            problems.append(f"{s['ID']}: serves no requirement")
        problems += [f"{s['ID']}: unknown requirement {i}" for i in links if i not in needs]
        if s['ID'] in active:
            served.update(links)
    # Requirements marked "(every state)" are checked on the built screens instead.
    everywhere = {i for i, text in needs.items() if '(every state)' in text}
    # Requirements marked "(notes only)" have no screen in the prototype, but a state that explains them.
    notes_only = {i for i, text in needs.items() if '(notes only)' in text}
    explained = {i for s in states if s['Build'] == 'Notes' for i in s['Serves'].split()}
    problems += [f'{i}: no state in scope serves it' for i in needs if i not in served | everywhere | notes_only]
    problems += [f'{i}: marked "(notes only)", but no state with "Notes" explains it' for i in notes_only - explained]
    problems += [f'{i}: marked "(notes only)", but a state in scope serves it' for i in notes_only & served]

    known, worded, used = {s['ID'] for s in states}, set(), set()
    for s in strings:
        key, text, links = s['Key'], s['Copy'], s['State'].split()
        plain = text.replace('**', '')
        values = BOLD.findall(text)
        used.update(values)
        worded.update(links)
        if not links:
            problems.append(f'{key}: no state')
        problems += [f'{key}: unknown state {i}' for i in links if i not in known]
        if not s['Max'].isdigit():
            problems.append(f'{key}: Max is not a number')
        elif len(plain) > int(s['Max']):
            problems.append(f"{key}: {len(plain)} characters, max {s['Max']}")
        problems += [f'{key}: value without a source: {v}' for v in values if v not in facts]
        if re.search(r'\d', BOLD.sub('', text)):
            problems.append(f'{key}: number that is not marked as data')
        if NEGATIVE_CONTRACTION.search(plain):
            problems.append(f'{key}: negative contraction')
        problems += [f'{key}: avoid {m.group(0)!r}' for m in BANNED.finditer(plain)]
        problems += [f'{key}: sentence longer than {MAX_WORDS} words'
                     for part in re.split(r'[.?]\s', plain) if len(part.split()) > MAX_WORDS]
        if 'alert you' in plain and not key.endswith('.push'):
            problems.append(f'{key}: promises an alert, but is shown without push too')
        if key.startswith('alert.') and PRIVATE.search(plain):
            problems.append(f'{key}: mentions step-free access on a locked phone')

    words = {s['Key']: s['Copy'] for s in strings}
    needed = {k for parts in FULL.values() for k in parts.split()} | set(FULL)
    needed |= {k for _, places in BUILT for place in places for k in place.split()}
    missing = sorted(needed - set(words))
    problems += [f'{k}: missing, but other texts are built from it' for k in missing]
    if not missing:
        for key, parts in FULL.items():
            built = '. '.join(words[k] for k in parts.split()) + '.'
            if BOLD.sub('**', built) != BOLD.sub('**', words[key]):
                problems.append(f'{key}: differs from its sentences: {built}')
        for limit, places in BUILT:
            texts = ('. '.join(words[k] for k in keys).replace('**', '') + '.'
                     for keys in product(*(place.split() for place in places)))
            longest = max(texts, key=len)
            if len(longest) > limit:
                problems.append(f'{len(longest)} characters when put together, max {limit}: {longest}')
    problems += [f'{i}: in scope but has no copy' for i in sorted(active - worded)]
    problems += [f'value listed but never used: {v}' for v in sorted(facts - used)]

    scope = Counter(s['Build'] for s in states)
    print('States:', len(states), dict(scope))
    print('Requirements:', len(needs), f'({len(everywhere)} apply to every state)')
    print('Strings:', len(strings))
    print('Problems:', len(problems))
    for p in problems:
        print(' -', p)
    return 1 if problems else 0


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    sys.exit(main(*sys.argv[1:]))
