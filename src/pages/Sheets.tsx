import { useRef, type ReactNode } from 'react';
import { plain, say } from '../copy';
import { Actions, Button, JourneyCard, Pair, Sheet } from '../parts';
import { useRider, type OpenSheet } from '../state/rider';
import { clock } from '../state/time';
import { checkSwitch, isLaterOnLine, nameOf, offers, originalDisruption, type Offer } from '../state/trip';
import type { TripState } from '../state/types';
import { backWhileDisrupted, keptText, sheetView } from '../state/words';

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
      <Button look="link" onPress={closeSheet}>{plain(say(back ? 'back.keep' : 'confirm.dismiss'))}</Button>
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
              <Button look="link" onPress={closeSheet}>{plain(say('confirm.dismiss'))}</Button>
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
    const offer = offers(s).find((o) => o.journey.id === open.id);
    if (check !== 'ok' || !offer) {
      const departs = clock(s.planner.journeys.find((j) => j.id === open.id)?.departs ?? s.now);
      return {
        title: plain(say(check === 'too-late' ? 'confirm.late.title' : 'confirm.disrupted.title', { departs })),
        body: (
          <Actions>
            <Button look="main" onPress={closeSheet}>{plain(say('confirm.late.action'))}</Button>
          </Actions>
        ),
      };
    }
    return confirm(s, offer, buttons, goAndClose);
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

/** The same layout for every ticket. Without a valid one, the title, the text and the button warn. */
function confirm(s: TripState, offer: Offer, buttons: Buttons, go: () => void): Content {
  const { journey: j } = offer;
  const { original } = s;
  const notValid = j.ticket === 'not-valid';
  const trip = {
    departs: clock(original.departs),
    journey: nameOf(original),
    arrives: clock(original.arrives),
  };
  const question = isLaterOnLine(s, j)
    ? say('confirm.title.later', { departs: clock(j.departs), journey: nameOf(j) })
    : say('confirm.title', { journey: nameOf(j) });
  return {
    title: plain(notValid ? say('confirm.ticket.title', { ticket: s.ticketName }) : question),
    body: (
      <>
        {notValid && <p className="text">{plain(say('confirm.ticket.body'))}</p>}
        <JourneyCard journey={sheetView(s, offer)} />
        {j.ticket === 'unknown' && (
          <p className="text">{plain(say('confirm.ticket.unknown', { ticket: s.ticketName }))}</p>
        )}
        <Pair
          label={plain(say('trip.original.label'))}
          value={plain(say('confirm.original', trip))}
          spoken={plain(say('sr.original', trip))}
        />
        <p className="small quiet centered">{keptText(s)}</p>
        {buttons(plain(say(notValid ? 'confirm.ticket.action' : 'confirm.action')), go)}
      </>
    ),
  };
}

function switchBack(s: TripState, buttons: Buttons, go: () => void): Content {
  const departs = clock(s.original.departs);
  const arrives = clock(s.original.arrives);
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
