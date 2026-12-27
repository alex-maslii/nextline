/**
 * The approved texts of the four flows, under their keys from `workflow/copy.md`.
 * `copy.md` has more: it keeps the texts of every state, for engineers.
 * `**{name}**` marks a value that comes from data and is shown in bold.
 * `tests/copy.test.ts` fails if a text here is not in `copy.md` or has other words.
 */
export const copy = {
  // 1. Alerts
  'alert.new.title': 'Your **{departs}** to **{destination}** is disrupted',
  'alert.ended.title': 'The **{line}** disruption has ended',
  'alert.ended.body': 'Your **{departs}** to **{destination}** is no longer affected.',
  'alert.ended-switched.body':
    'Keep your new trip, or switch back to the **{departs}**. Nothing changes unless you choose.',

  // Sentences that make up an alert. Each one ends with a period when they are put together.
  'alert.can.later': 'You can still arrive by **{arrives}**, **{difference}** later',
  'alert.can.none': "No other journeys yet. We're still looking",

  // 2. Home
  'home.action': 'See other journeys',
  'home.action.details': 'See details',
  'home.today': 'Today',
  'home.trip.to': 'to **{destination}**',
  'home.trip.disrupted': 'Disrupted',
  'home.trip.switched': 'Switched from the **{departs}**',
  'home.trip.alerts-off.action': 'Change alerts',
  'tab.home': 'Home',
  'tab.plan': 'Plan',
  'tab.tickets': 'Tickets',
  'tab.account': 'Account',

  // 3. Disruption screen
  'screen.title': '**{departs}** **{line}** disrupted',
  'screen.now': '**{reason}**. Expected back around **{end}**.',
  'screen.issued': 'Disruption issued **{issued}** by **{issuer}**. Updated **{updated}**',
  'screen.end': '**{line}** expected back around **{end}**',
  'screen.reason': 'Reason: **{reason}**',
  'screen.source': 'Issued **{issued}** by **{issuer}**. Updated **{updated}**',
  'screen.loading': 'Looking for other journeys',

  // 4. Journeys
  'list.title': 'Other ways to **{destination}**',
  'list.order': 'Planned arrival **{arrives}**',
  'journey.later': '+**{difference}**',
  'journey.changes': 'via **{via}** · **{changes}**',
  'journey.direct': 'Direct',
  'journey.direct.bus': '**{service}** · Direct',
  'journey.direct.depends': 'Direct if service resumes',
  'journey.depends': 'Runs only if **{line}** is back',
  'journey.ticket.valid': '**{ticket}** valid',
  'journey.ticket.not-valid': '**{ticket}** not valid',
  'journey.access.step-free': 'Step-free',
  'journey.access.bus': 'Low-floor bus',
  'journey.access.stairs': 'Stairs at **{stop}**',
  'journey.source': 'Times from the journey planner, checked **{checked}**',

  // 5. Step-free filter
  'filter.label': 'Step-free only',
  'filter.hidden.one': '**{count}** journey hidden',

  // 6. No journeys, offline and errors
  'none.title': 'No other journeys to **{destination}** yet',
  'none.checked': 'Last checked **{checked}**',
  'wait.push': "We'll alert you when we find one.",
  'wait.no-push': 'This screen updates when we find one.',
  'none.check': 'Check again',
  'none.plan': 'Plan a different trip',
  'plan.from': 'From',
  'plan.to': 'To',

  // 7. Confirming a switch
  'confirm.title': 'Switch to **{journey}**?',
  'confirm.title.later': 'Switch to the **{departs}** **{journey}**?',
  'confirm.original': '**{departs}** – **{arrives}** · **{journey}**',
  'confirm.from': 'Leaves from **{from}**',
  'confirm.from.changes': 'From **{from}** · **{changes}**',
  'confirm.from.direct': 'From **{from}** · Direct',
  'confirm.kept': 'Today only. You can switch back.',
  'confirm.action': 'Switch trip',
  'confirm.dismiss': 'Go back',
  'confirm.ticket.title': 'Your **{ticket}** is not valid on this journey',
  'confirm.ticket.body': "You'll need a different ticket to travel.",
  'confirm.ticket.action': 'Switch anyway',

  // 8. After switching
  'trip.switched': "You've switched. You now arrive at **{arrives}**.",
  'trip.original.label': 'Original trip',
  'trip.original': '**{departs}** **{journey}**, disrupted',
  'trip.original.ended': '**{departs}** **{journey}**, no longer affected',
  'trip.switch-back': 'Switch back',
  'trip.ticket': 'Your **{ticket}** is not valid on this trip',
  'trip.ticket.action': 'Open Tickets',
  'trip.log.sent': 'Alert sent **{sent}**',
  'trip.log.in-app': 'In the app since **{sent}**. No push sent',
  'trip.log.off': 'No alert sent. Disruption alerts are off',

  // 9. Switching back, and when the disruption ends
  'back.title': 'Switch back to the **{departs}**?',
  'back.body': 'Planned arrival **{arrives}**.',
  'back.early.title': 'The **{departs}** is still disrupted',
  'back.early.body':
    '**{line}** expected back around **{end}**. You can still switch back.',
  'back.early.action': 'Switch back anyway',
  'back.keep': 'Keep my new trip',
  'ended.title': 'The disruption has ended',
  'ended.body': 'Your **{departs}** trip is no longer affected.',
  'ended.choose': 'Keep your new trip, or switch back to the **{departs}**.',
  'ended.source': 'Confirmed **{confirmed}** by **{issuer}**',
  'ended.done': 'Back to my trip',

  // 10. Alert settings
  'settings.page': 'Notifications',
  'settings.title': 'Disruption alerts',
  'settings.help': 'Only about trips you saved or planned',
  'settings.push': 'Push',
  'settings.push.help': 'On your lock screen and in the app',
  'settings.in-app': 'In-app only',
  'settings.in-app.help': 'You see alerts when you open the app',
  'settings.off': 'Off',
  'settings.off.help': 'No alerts. Disrupted trips are still marked',
  'settings.offers': 'Offers and news',
  'settings.offers.help': 'Separate from disruption alerts',

  // 11. Screen reader text
  'sr.journey.later':
    'Leaves **{departs}**, arrives **{arrives}**, **{difference}** later than planned',
  'sr.line.changes': '**{journey}** via **{via}**, **{changes}**',
  'sr.line.direct': '**{journey}**, direct',
  'sr.line.depends': '**{journey}**, direct if service resumes',
  'sr.line.to': '**{line}** to **{destination}**',
  'sr.access.bus': 'Step-free, low-floor bus',
  'sr.original': '**{departs}** **{journey}**, arrives **{arrives}**',
  'sr.trip': 'Leaves **{departs}**, arrives **{arrives}**',
  'sr.filter': '**{shown}** journeys shown, **{hidden}** hidden',
  'sr.updated': 'Journeys updated',
  'sr.switched': 'Trip switched. Leaves **{departs}**, arrives **{arrives}**',
} as const;

export type CopyKey = keyof typeof copy;

type Names<Text extends string> = Text extends `${string}{${infer Name}}${infer Rest}`
  ? Name | Names<Rest>
  : never;

/** The values a string needs. A missing or misspelled value is a type error. */
export type CopyValues<K extends CopyKey> = Record<Names<(typeof copy)[K]>, string>;

export type CopyPart = { text: string; value: boolean };

/** A string with its values filled in. The parts that came from data are marked. */
export type Phrase = { key: CopyKey; parts: CopyPart[] };

type Arguments<K extends CopyKey> = [Names<(typeof copy)[K]>] extends [never]
  ? []
  : [values: CopyValues<K>];

export function say<K extends CopyKey>(key: K, ...[values]: Arguments<K>): Phrase {
  const filled = (values ?? {}) as Record<string, string>;
  const parts = copy[key]
    .split(/\*\*\{([\w]+)\}\*\*/)
    // Splitting on a group puts the value names at the odd positions.
    .map((text, i) => (i % 2 ? { text: filled[text] ?? '', value: true } : { text, value: false }))
    .filter((part) => part.text !== '');
  return { key, parts };
}

export function plain(phrase: Phrase): string {
  return phrase.parts.map((part) => part.text).join('');
}
