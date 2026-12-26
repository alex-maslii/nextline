import { useRef, type ReactNode } from 'react';
import { plain, say } from '../copy';
import { Actions, Block, Button, Facts, Labelled, Sheet } from '../parts';
import { useRider, type OpenSheet } from '../state/rider';
import { clock } from '../state/time';
import { checkSwitch, offers, originalDisruption } from '../state/trip';
import type { Journey, TripState } from '../state/types';
import { backWhileDisrupted, journeyView, keptText } from '../state/words';

type Content = { title: string; body: ReactNode };

/** The sheet that confirms a switch or a switch back. */
export function Sheets() {
  const { s, sheet, act, reconnect, closeSheet } = useRider();

  const make = (open: OpenSheet): Content => {
    const back = open.kind === 'back';
    const go = () =>
      act(back ? { type: 'switch-back', result: 'done' } : { type: 'switch', id: open.id, result: 'done' });
    const goAndClose = () => {
      go();
      closeSheet();
    };
    const dismiss = (
      <Button look="second" onPress={closeSheet}>{plain(say(back ? 'back.keep' : 'confirm.dismiss'))}</Button>
    );
    const buttons = (action: string, onPress: () => void) => (
      <Actions>
        <Button look="main" onPress={onPress}>{action}</Button>
        {dismiss}
      </Actions>
    );

    if (s.switchFailed) {
      return {
        title: plain(say('confirm.failed.title')),
        body: (
          <>
            <p className="text">{plain(say('confirm.failed.body'))}</p>
            <Actions>
              <Button look="main" onPress={goAndClose}>{plain(say('error.action'))}</Button>
              <Button look="second" onPress={closeSheet}>{plain(say('confirm.dismiss'))}</Button>
            </Actions>
          </>
        ),
      };
    }
    const offline = {
      title: plain(say('offline.title')),
      body: (
        <>
          <p className="text">{plain(say('offline.body', { checked: clock(s.disruptionsChecked) }))}</p>
          {buttons(plain(say('error.action')), reconnect)}
        </>
      ),
    };
    if (back) return s.online ? switchBack(s, buttons, goAndClose) : offline;

    const check = checkSwitch(s, open.id);
    if (check === 'offline') return offline;
    const journey = s.planner.journeys.find((j) => j.id === open.id);
    if (check !== 'ok' || !journey) {
      const departs = journey ? clock(journey.departs) : '';
      return {
        title: plain(say(check === 'too-late' ? 'confirm.late.title' : 'confirm.disrupted.title', { departs })),
        body: (
          <Actions>
            <Button look="main" onPress={closeSheet}>{plain(say('confirm.late.action'))}</Button>
          </Actions>
        ),
      };
    }
    return journey.ticket === 'not-valid'
      ? ticketWarning(s, journey, buttons, goAndClose)
      : confirm(s, journey, buttons, goAndClose);
  };

  // Keep the last content while the sheet slides away. It is a finished element, not a component,
  // so it does not change when the trip does.
  const last = useRef<Content>({ title: '', body: null });
  if (sheet) last.current = make(sheet);
  const { title, body } = last.current;

  return (
    <Sheet open={sheet !== undefined} title={title} onClosed={() => sheet && closeSheet()}>
      {body}
    </Sheet>
  );
}

type Buttons = (action: string, onPress: () => void) => ReactNode;

const named = (j: Journey) => ({
  departs: clock(j.departs),
  journey: j.name,
  arrives: clock(j.arrives),
});

function viewOf(s: TripState, j: Journey) {
  return journeyView(s, j, offers(s).find((o) => o.journey.id === j.id)?.dependsOn);
}

function confirm(s: TripState, j: Journey, buttons: Buttons, go: () => void): Content {
  const { departs, journey } = named(j);
  return {
    title: plain(say('confirm.title', { departs, journey })),
    body: (
      <>
        <Labelled strong label={plain(say('confirm.new.label'))} value={plain(say('confirm.new', named(j)))} />
        <p className="text">{plain(say('confirm.from', { from: j.stops[0]! }))}</p>
        {j.ticket === 'unknown' && (
          <p className="text strong">{plain(say('confirm.ticket.unknown', { ticket: s.ticketName }))}</p>
        )}
        <Facts journey={viewOf(s, j)} ticketAbove={j.ticket === 'unknown'} />
        <Block>
          <Labelled
            label={plain(say('confirm.original.label'))}
            value={plain(say('confirm.original', named(s.original)))}
          />
        </Block>
        <p className="small">{keptText(s)}</p>
        {buttons(plain(say('confirm.action')), go)}
      </>
    ),
  };
}

function ticketWarning(s: TripState, j: Journey, buttons: Buttons, go: () => void): Content {
  const view = viewOf(s, j);
  return {
    title: plain(say('confirm.ticket.title', { ticket: s.ticketName })),
    body: (
      <>
        <p className="text">{plain(say('confirm.ticket.body'))}</p>
        <Block>
          <Labelled label={plain(say('confirm.new.label'))} value={plain(say('confirm.new', named(j)))} />
          {view.depends && <p className="small">{view.depends}</p>}
        </Block>
        {buttons(plain(say('confirm.ticket.action')), go)}
      </>
    ),
  };
}

function switchBack(s: TripState, buttons: Buttons, go: () => void): Content {
  const { departs, arrives } = named(s.original);
  const disruption = originalDisruption(s);
  return {
    title: plain(say(disruption ? 'back.early.title' : 'back.title', { departs })),
    body: (
      <>
        <p className="text">
          {disruption ? backWhileDisrupted(s, disruption) : plain(say('back.body', { arrives }))}
        </p>
        {buttons(plain(say(disruption ? 'back.early.action' : 'trip.switch-back')), go)}
      </>
    ),
  };
}
