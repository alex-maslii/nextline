import { useIonRouter } from '@ionic/react';
import { plain, say } from '../copy';
import { Actions, Button, JourneyCard, Notice, Page, Pair, SectionHead } from '../parts';
import { useRider } from '../state/rider';
import { clock } from '../state/time';
import {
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
      <Trip s={s} banner={banner !== undefined} onOpen={openDisruption} onSwitchBack={() => openSheet({ kind: 'back' })} />
    </Page>
  );
}

/** What opens the disruption screen, from the message or from the trip. */
function openAction(s: TripState) {
  const nothing = !currentDisruption(s) || listStatus(s) === 'none';
  return nothing ? 'home.action.details' : 'home.action';
}

/** The trip under its heading. After a switch, the original trip and the way back stand below it. */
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
    router.push('/tickets', 'none', 'push');
  };

  if (!s.switchedTo) {
    return (
      <>
        <SectionHead title={plain(say('home.today'))} />
        <JourneyCard journey={view}>
          {/* Without a banner, the trip itself is the way to the other journeys. */}
          {currentDisruption(s) && !banner && (
            <Button look="main" onPress={onOpen}>
              {plain(say(openAction(s)))}
            </Button>
          )}
        </JourneyCard>
      </>
    );
  }

  const route = { from: trip.stops[0]!, to: trip.stops.at(-1)! };
  const original = { departs: clock(s.original.departs), journey: nameOf(s.original) };

  return (
    <>
      {newArrivalHolds(s) ? (
        <SectionHead
          title={plain(say('trip.switched'))}
          done={plain(say('trip.switched.arrives', { arrives: clock(trip.arrives) }))}
        />
      ) : (
        <SectionHead title={plain(say('home.trip.switched', { departs: original.departs }))} />
      )}
      <JourneyCard journey={view}>
        <p className="text">{plain(say('trip.route', route))}</p>
        {trip.ticket === 'not-valid' && (
          <Button look="small" onPress={openTickets}>
            {plain(say('trip.ticket.action'))}
          </Button>
        )}
      </JourneyCard>
      <Pair
        label={plain(say('trip.original.label'))}
        value={plain(
          originalDisruption(s) ? say('trip.original', original) : say('trip.original.ended', original),
        )}
      />
      <Button look="second" onPress={onSwitchBack}>
        {plain(say('trip.switch-back'))}
      </Button>
    </>
  );
}
