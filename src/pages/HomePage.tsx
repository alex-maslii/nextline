import { useIonRouter } from '@ionic/react';
import { plain, say } from '../copy';
import { Actions, Button, JourneyCard, Notice, Page, Pair, SectionHead } from '../parts';
import { focusNextPage } from '../parts/focus';
import { useRider } from '../state/rider';
import { clock } from '../state/time';
import {
  alertRecord,
  alertText,
  currentDisruption,
  currentTrip,
  homeBanner,
  listStatus,
  nameOf,
  newArrivalHolds,
  originalDisruption,
} from '../state/trip';
import type { TripState } from '../state/types';
import { sourceText, tripView } from '../state/words';

/** A journey we found is neither a problem nor something the rider has done. */
const BANNER_ICON = {
  new: 'problem',
  ended: 'done',
} as const;

export function HomePage() {
  const { s, openSheet } = useRider();
  const router = useIonRouter();

  const banner = homeBanner(s);
  const disruption = currentDisruption(s);
  const record = alertRecord(s);
  const openDisruption = () => router.push('/home/disruption', 'forward', 'push');

  return (
    <Page title={plain(say('tab.home'))}>
      {banner && (
        <Notice icon={BANNER_ICON[banner.kind]} title={alertText(banner).title}>
          <p className="text">{alertText(banner).body}</p>
          {disruption && (
            <p className="tiny">{sourceText('screen.source', disruption)}</p>
          )}
          <Actions>
            <Button look="main" onPress={openDisruption}>
              {plain(say(openAction(s)))}
            </Button>
          </Actions>
        </Notice>
      )}
      {(banner || !s.switchedTo) && <SectionHead title={plain(say('home.today'))} />}
      <Trip s={s} banner={banner !== undefined} onOpen={openDisruption} onSwitchBack={() => openSheet({ kind: 'back' })} />
      {record && <p className="tiny">{plain(record)}</p>}
      {s.alerts === 'off' && record && (
        <Button look="small" onPress={() => router.push('/account/alerts', 'forward', 'push')}>
          {plain(say('home.trip.alerts-off.action'))}
        </Button>
      )}
    </Page>
  );
}

/** What opens the disruption screen, from the message or from the trip. */
function openAction(s: TripState) {
  const nothing = !currentDisruption(s) || listStatus(s) === 'none';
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
  const view = tripView(s);
  const openTickets = () => {
    focusNextPage();
    router.push('/tickets', 'none', 'push');
  };

  if (!s.switchedTo) {
    // Without a banner, the trip itself is the way to the other journeys.
    return (
      <JourneyCard journey={view}>
        {currentDisruption(s) && !banner && (
          <Button look="main" onPress={onOpen}>
            {plain(say(openAction(s)))}
          </Button>
        )}
      </JourneyCard>
    );
  }

  const holds = newArrivalHolds(s);
  const note = holds
    ? say('trip.switched', { arrives: clock(trip.arrives) })
    : say('home.trip.switched', { departs: clock(s.original.departs) });
  const route = { from: trip.stops[0]!, to: trip.stops.at(-1)! };
  const original = { departs: clock(s.original.departs), journey: nameOf(s.original) };

  return (
    <JourneyCard journey={view} note={{ text: plain(note), done: holds }}>
      <p className="text">{plain(say('trip.route', route))}</p>
      {trip.ticket === 'not-valid' && (
        <Button look="small" onPress={openTickets}>
          {plain(say('trip.ticket.action'))}
        </Button>
      )}
      <Pair
        label={plain(say('trip.original.label'))}
        value={plain(
          originalDisruption(s) ? say('trip.original', original) : say('trip.original.ended', original),
        )}
      />
      <Button look="small" onPress={onSwitchBack}>
        {plain(say('trip.switch-back'))}
      </Button>
    </JourneyCard>
  );
}
