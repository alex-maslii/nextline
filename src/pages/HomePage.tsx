import { useIonRouter } from '@ionic/react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { plain, say } from '../copy';
import { Actions, Block, Button, Facts, Labelled, Notice, Page, TripCard, type JourneyView } from '../parts';
import { useRider } from '../state/rider';
import { clock } from '../state/time';
import {
  alertRecord,
  alertText,
  canSwitchBack,
  currentDisruption,
  currentTrip,
  homeBadge,
  homeBanner,
  listStatus,
  newArrivalHolds,
  newTripDependsOn,
  originalDisruption,
} from '../state/trip';
import type { TripState } from '../state/types';
import { journeyView, sourceText } from '../state/words';

/** A journey we found is neither a problem nor something the rider has done. */
const BANNER_ICON = {
  new: 'problem',
  again: 'problem',
  'end-moved': 'problem',
  'end-withdrawn': 'problem',
  found: undefined,
  ended: 'done',
} as const;

export function HomePage() {
  const { s, act, openSheet } = useRider();
  const router = useIonRouter();
  const { pathname } = useLocation();

  const unseen = homeBadge(s) > 0;
  useEffect(() => {
    if (pathname === '/home' && unseen) act({ type: 'open-home' });
  }, [pathname, unseen, act]);

  const banner = homeBanner(s);
  const disruption = currentDisruption(s);
  const record = alertRecord(s);
  const openDisruption = () => router.push('/home/disruption', 'forward', 'push');

  return (
    <Page title={plain(say('tab.home'))}>
      {!s.disruptionsKnown && (
        <Block>
          <p className="text">
            {plain(say('home.unchecked', { checked: clock(s.disruptionsChecked) }))}
          </p>
        </Block>
      )}
      {banner && (
        <Notice icon={BANNER_ICON[banner.kind]} title={alertText(banner).title}>
          <p className="text">{alertText(banner).body}</p>
          {/* Not for a journey we found: its times come from the journey planner. */}
          {disruption && banner.kind !== 'found' && (
            <p className="small quiet">{sourceText(disruption)}</p>
          )}
          <Actions>
            <Button look="main" onPress={openDisruption}>
              {plain(say(bannerAction(s)))}
            </Button>
          </Actions>
        </Notice>
      )}
      {(banner || !s.switchedTo) && <h2 className="title">{plain(say('home.today'))}</h2>}
      <Trip s={s} banner={banner !== undefined} onOpen={openDisruption} onSwitchBack={() => openSheet({ kind: 'back' })} />
      {record && <p className="small quiet">{plain(record)}</p>}
      {s.settings.alerts === 'off' && record && (
        <Button look="outline" onPress={() => router.push('/account/alerts', 'forward', 'push')}>
          {plain(say('home.trip.alerts-off.action'))}
        </Button>
      )}
    </Page>
  );
}

function bannerAction(s: TripState) {
  const status = listStatus(s);
  const nothing = !currentDisruption(s) || status === 'none' || status === 'none-step-free';
  return nothing ? 'home.action.details' : 'home.action';
}

function Trip({ s, banner, onOpen, onSwitchBack }: {
  s: TripState;
  banner: boolean;
  onOpen: () => void;
  onSwitchBack: () => void;
}) {
  const router = useIonRouter();
  const trip = currentTrip(s);
  const view = journeyView(s, trip, newTripDependsOn(s));
  const disrupted = currentDisruption(s) !== undefined;
  const mark = disrupted ? plain(say('home.trip.disrupted')) : undefined;
  // Without a banner, the trip itself is the way to the other journeys.
  const open = disrupted && !banner && (
    <Button look="main" onPress={onOpen}>
      {plain(say('home.action'))}
    </Button>
  );

  if (!s.switchedTo) {
    const line = plain(
      say('home.trip.line', { line: trip.name, destination: trip.stops.at(-1)! }),
    );
    return (
      <TripCard journey={{ ...view, line, depends: undefined }} mark={mark}>
        {open}
      </TripCard>
    );
  }

  const holds = newArrivalHolds(s);
  const note = holds
    ? say('trip.switched', { arrives: clock(trip.arrives) })
    : say('home.trip.switched', { departs: clock(s.original.departs) });
  const notValid = trip.ticket === 'not-valid';
  const facts: JourneyView = notValid
    ? { ...view, ticket: { ...view.ticket, text: plain(say('trip.ticket', { ticket: s.ticketName })) } }
    : view;
  const original = { departs: clock(s.original.departs), journey: s.original.name };

  return (
    <TripCard journey={view} note={{ text: plain(note), done: holds }} mark={mark}>
      <p className="text">{plain(say('confirm.from', { from: trip.stops[0]! }))}</p>
      <Facts journey={facts} />
      {notValid && (
        <Button look="outline" onPress={() => router.push('/tickets', 'none', 'push')}>
          {plain(say('trip.ticket.action'))}
        </Button>
      )}
      {open}
      <Block>
        <Labelled
          label={plain(say('trip.original.label'))}
          value={plain(
            originalDisruption(s) ? say('trip.original', original) : say('trip.original.ended', original),
          )}
        />
        {canSwitchBack(s) && (
          <Button look="outline" onPress={onSwitchBack}>
            {plain(say('trip.switch-back'))}
          </Button>
        )}
      </Block>
    </TripCard>
  );
}
