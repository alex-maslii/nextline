/**
 * Every approved interface string, under its key from `workflow/copy.md`.
 * `**{name}**` marks a value that comes from data and is shown in bold.
 * `tests/copy.test.ts` fails if this file and `copy.md` differ.
 */
export const copy = {
  // 1. Alerts
  'alert.new.title': 'Your **{departs}** to **{destination}** is disrupted',
  'alert.new.body':
    'You can still arrive by **{arrives}**, **{difference}** later. **{line}** expected back about **{end}**. Reason: **{reason}**.',
  'alert.new.body.later-train':
    'You can wait for the **{departs}**. It runs only if the **{line}** is back, expected about **{end}**. Reason: **{reason}**.',
  'alert.none.body':
    "No other journeys yet. We're still looking. **{line}** expected back about **{end}**. Reason: **{reason}**.",
  'alert.found.title': 'We found a journey to **{destination}**',
  'alert.found.body':
    '**{journey}** at **{departs}**, arrives **{arrives}**. Your **{ticket}** is not valid on it.',
  'alert.found.body.valid':
    '**{journey}** at **{departs}**, arrives **{arrives}**. Your **{ticket}** is valid on it.',
  'alert.found.body.unknown':
    '**{journey}** at **{departs}**, arrives **{arrives}**. We could not check your **{ticket}**.',
  'alert.end-moved.title': '**{line}** now expected back about **{end}**',
  'alert.end-moved.body': 'We told you **{previousEnd}** before. See other ways to **{destination}**.',
  'alert.end-withdrawn.title': '**{line}** may not be back by **{previousEnd}**',
  'alert.again.title': 'Your new trip is disrupted too',
  'alert.again.body':
    'See other ways to **{destination}**. **{line}** is affected. Reason: **{reason}**.',
  'alert.ended.title': 'The **{line}** disruption has ended',
  'alert.ended.body': 'Your **{departs}** to **{destination}** is no longer affected.',
  'alert.ended-switched.body':
    'Keep your new trip, or switch back to the **{departs}**. Nothing changes unless you choose.',
  'alert.ended-late.body': "It's too late for the **{departs}**. See later journeys.",
  'alert.ended-late.switched':
    "It's too late for the **{departs}**. Your new trip stays as it is.",

  // Sentences that make up an alert. Each one ends with a period when they are put together.
  'alert.can.later': 'You can still arrive by **{arrives}**, **{difference}** later',
  'alert.can.same': 'You can still arrive by **{arrives}**, as planned',
  'alert.can.earlier': 'You can still arrive by **{arrives}**, **{difference}** earlier',
  'alert.can.ticket.not-valid': 'Other journeys need a different ticket',
  'alert.can.ticket.unknown': 'There are other journeys. We could not check your **{ticket}**',
  'alert.can.none': "No other journeys yet. We're still looking",
  'alert.can.none.step-free': "No journeys fit your settings yet. We're still looking",
  'alert.can.see': 'See other ways to **{destination}**',
  'alert.told': 'We told you **{previousEnd}** before',
  'alert.end-withdrawn.body': 'No new end time yet',
  'alert.end.unknown': '**{line}** is affected. No end time yet',
  'alert.end.passed': '**{line}** was expected back about **{end}**',
  'line.affected': '**{line}** is affected',

  // 2. Home
  'home.action': 'See other journeys',
  'home.action.details': 'See details',
  'home.today': 'Today',
  'home.trip.to': 'to **{destination}**',
  'home.trip.disrupted': 'Disrupted',
  'home.trip.switched': 'Switched from the **{departs}**',
  'home.trip.alerts-off.action': 'Change alerts',
  'home.unchecked': 'We could not check for disruptions. Last checked **{checked}**',
  'tab.home': 'Home',
  'tab.plan': 'Plan',
  'tab.tickets': 'Tickets',
  'tab.account': 'Account',

  // 3. Disruption screen
  'screen.title': '**{departs}** **{line}** disrupted',
  'screen.now': '**{reason}**. Expected back around **{end}**.',
  'screen.now.moved': '**{reason}**. Now expected back around **{end}**, not **{previousEnd}**.',
  'screen.now.unknown': '**{reason}**. No expected end given yet.',
  'screen.now.passed': '**{reason}**. Was expected back around **{end}**. Not confirmed yet.',
  'screen.issued': 'Disruption issued **{issued}** by **{issuer}**. Updated **{updated}**',
  'screen.end': '**{line}** expected back about **{end}**',
  'screen.reason': 'Reason: **{reason}**',
  'screen.source': 'Issued **{issued}** by **{issuer}**. Updated **{updated}**',
  'screen.loading': 'Looking for other journeys',

  // 4. Journeys
  'list.title': 'Other ways to **{destination}**',
  'list.order': 'Planned arrival **{arrives}**',
  'journey.later': '+**{difference}**',
  'journey.same': 'Same arrival time',
  'journey.earlier': '**{difference}** earlier',
  'journey.changes': 'via **{via}** · **{changes}**',
  'journey.direct': 'Direct',
  'journey.direct.bus': '**{service}** · Direct',
  'journey.direct.depends': 'Direct if service resumes',
  'journey.badge.bus': 'BUS',
  'journey.depends': 'Runs only if the **{line}** is back',
  'journey.ticket.valid': '**{ticket}** valid',
  'journey.ticket.not-valid': '**{ticket}** not valid',
  'journey.ticket.unknown': '**{ticket}** not checked',
  'journey.access.step-free': 'Step-free',
  'journey.access.bus': 'Low-floor bus',
  'journey.access.stairs': 'Stairs at **{stop}**',
  'journey.access.bus-steps': 'Bus without a low floor',
  'journey.access.unknown': 'Step-free access not confirmed',
  'journey.late': 'Too late to catch',
  'journey.disrupted': 'Now disrupted too',
  'journey.source': 'Times from the journey planner, checked **{checked}**',

  // 5. Step-free filter
  'filter.label': 'Step-free only',
  'filter.help': 'Hides journeys with stairs, and any we cannot confirm',
  'filter.hidden.one': '**{count}** journey hidden',
  'filter.hidden.many': '**{count}** journeys hidden',
  'filter.none': 'No step-free journeys right now',
  'filter.show-all': 'Show all journeys',

  // 6. No journeys, offline and errors
  'none.title': 'No other journeys to **{destination}** yet',
  'none.checked': 'Last checked **{checked}**',
  'wait.push': "We'll alert you when we find one.",
  'wait.no-push': 'This screen updates when we find one.',
  'none.check': 'Check again',
  'none.plan': 'Plan a different trip',
  'offline.title': "You're offline",
  'offline.body': "This is what we knew at **{checked}**. You can switch when you're back online.",
  'error.title': 'We could not load other journeys',
  'error.body': 'There may be some we cannot show right now.',
  'error.action': 'Try again',
  'plan.from': 'From',
  'plan.to': 'To',

  // 7. Confirming a switch
  'confirm.title': 'Switch to the **{journey}**?',
  'confirm.title.later': 'Switch to the **{departs}** **{journey}**?',
  'confirm.original': '**{departs}** – **{arrives}** · **{journey}**',
  'confirm.from': 'Leaves from **{from}**',
  'confirm.from.changes': 'From **{from}** · **{changes}**',
  'confirm.from.direct': 'From **{from}** · Direct',
  'confirm.kept': 'Today only. You can switch back.',
  'confirm.kept.tonight': 'Tonight only. You can switch back.',
  'confirm.action': 'Switch trip',
  'confirm.dismiss': 'Go back',
  'confirm.ticket.title': 'Your **{ticket}** is not valid on this journey',
  'confirm.ticket.body': "You'll need a different ticket to travel.",
  'confirm.ticket.action': 'Switch anyway',
  'confirm.ticket.unknown':
    'We could not check your **{ticket}** for this journey. Check it before you travel.',
  'confirm.late.title': "It's too late for the **{departs}**",
  'confirm.disrupted.title': 'The **{departs}** is now disrupted too',
  'confirm.late.action': 'See other journeys',
  'confirm.failed.title': 'We could not switch your trip',
  'confirm.failed.body': 'Nothing has changed.',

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
    '**{line}** expected back about **{end}**. You can still switch back.',
  'back.early.body.unknown': 'No expected end given yet. You can still switch back.',
  'back.early.body.passed':
    '**{line}** was expected back about **{end}**. Not confirmed yet. You can still switch back.',
  'back.early.action': 'Switch back anyway',
  'back.keep': 'Keep my new trip',
  'ended.title': 'The disruption has ended',
  'ended.body': 'Your **{departs}** trip is no longer affected.',
  'ended.choose': 'Keep your new trip, or switch back to the **{departs}**.',
  'ended.late': "It's too late for the **{departs}**.",
  'ended.late.switched': 'Your new trip stays as it is.',
  'ended.source': 'Confirmed **{confirmed}** by **{issuer}**',
  'ended.done': 'Back to my trip',
  'ended.later': 'See later journeys',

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
  'settings.blocked.title': 'Push is blocked on this phone',
  'settings.blocked.body':
    "Until you allow it in your phone's settings, alerts show only in the app.",
  'settings.blocked.action': 'Open phone settings',

  // 11. Screen reader text
  'sr.journey':
    'Leaves **{departs}**, arrives **{arrives}**, **{difference}** later than planned. **{journey}** via **{via}**, **{changes}**. **{ticket}** valid. Stairs at **{stop}**.',
  'sr.journey.later':
    'Leaves **{departs}**, arrives **{arrives}**, **{difference}** later than planned',
  'sr.journey.same': 'Leaves **{departs}**, arrives **{arrives}** as planned',
  'sr.journey.earlier':
    'Leaves **{departs}**, arrives **{arrives}**, **{difference}** earlier than planned',
  'sr.line.changes': '**{journey}** via **{via}**, **{changes}**',
  'sr.line.direct': '**{journey}**, direct',
  'sr.line.depends': '**{journey}**, direct if service resumes',
  'sr.line.to': '**{line}** to **{destination}**',
  'sr.access.bus': 'Step-free, low-floor bus',
  'sr.original': '**{departs}** **{journey}**, arrives **{arrives}**',
  'sr.trip': 'Leaves **{departs}**, arrives **{arrives}**',
  'sr.badge': 'Home, **{count}** new alert',
  'sr.badge.many': 'Home, **{count}** new alerts',
  'sr.filter': '**{shown}** journeys shown, **{hidden}** hidden',
  'sr.filter.one': '**{shown}** journey shown, **{hidden}** hidden',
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
