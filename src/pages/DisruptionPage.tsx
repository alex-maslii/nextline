import { useIonRouter } from '@ionic/react';
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { plain, say } from '../copy';
import {
  AccessSwitch,
  Actions,
  Button,
  Card,
  JourneyCard,
  JourneyRow,
  ListHead,
  News,
  Page,
  Waiting,
} from '../parts';
import { focusIsLost, focusNextPage, focusOn } from '../parts/focus';
import { pauseClicks } from '../parts/pause';
import { useRider } from '../state/rider';
import { clock } from '../state/time';
import {
  currentDisruption,
  currentTrip,
  ended,
  listStatus,
  offers,
  type Ended,
} from '../state/trip';
import type { DisruptionRecord, TripState } from '../state/types';
import { bothTrips, nowText, offerView, sourceText } from '../state/words';

const HERE = '/home/disruption';

/** What is wrong now, not what was wrong when the alert was sent. */
export function DisruptionPage() {
  const { s } = useRider();
  const router = useIonRouter();
  const { pathname } = useLocation();

  // After a switch, or once the rider has answered, there is nothing left to decide here.
  const relevant = Boolean(currentDisruption(s) || ended(s));
  useEffect(() => {
    if (relevant || pathname !== HERE) return;
    // From Home, one step back. From the lock screen, Home takes the place of this page.
    if (router.routeInfo.pushedByRoute === '/home') router.goBack();
    else router.push('/home', 'back', 'pop');
    // `router` is a new object each time. Only these two values matter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [relevant, pathname]);

  // Keep the last content on screen while the page slides away.
  const last = useRef(s);
  if (relevant) last.current = s;
  const shown = last.current;
  const disruption = currentDisruption(shown);
  const over = ended(shown);

  return (
    <Page
      back={{ text: plain(say('tab.home')), href: '/home' }}
      news={
        disruption ? (
          <DisruptionNews s={shown} disruption={disruption} />
        ) : (
          over && <EndedNews s={shown} over={over} />
        )
      }
    >
      {disruption && <Choices s={shown} source={sourceText('screen.issued', disruption)} />}
      {!disruption && over && <AfterEnd s={shown} over={over} />}
    </Page>
  );
}

function DisruptionNews({ s, disruption }: { s: TripState; disruption: DisruptionRecord }) {
  const departs = clock(currentTrip(s).departs);
  return (
    <News icon="problem" title={plain(say('screen.title', { departs, line: disruption.line }))}>
      <p className="text">{nowText(disruption)}</p>
    </News>
  );
}

function EndedNews({ s, over }: { s: TripState; over: Ended }) {
  const departs = clock(s.original.departs);
  const { ended: confirmed, issuer } = over.record;
  return (
    <News icon="done" title={plain(say('ended.title'))}>
      <p className="text">{plain(say(over.switched ? 'ended.choose' : 'ended.body', { departs }))}</p>
      <p className="small">{plain(say('ended.source', { confirmed: clock(confirmed), issuer }))}</p>
    </News>
  );
}

function AfterEnd({ s, over }: { s: TripState; over: Ended }) {
  const { act } = useRider();
  const close = () => act({ type: 'close' });

  if (!over.switched) {
    return (
      <Actions>
        <Button look="main" onPress={close}>{plain(say('ended.done'))}</Button>
      </Actions>
    );
  }
  // Both trips are in sight with their times, so no sheet asks again.
  const { now, original } = bothTrips(s);
  return (
    <>
      <JourneyCard journey={now}>
        <Button look="second" onPress={close}>{plain(say('back.keep'))}</Button>
      </JourneyCard>
      <JourneyCard journey={original}>
        <Button look="second" onPress={() => act({ type: 'switch-back' })}>
          {plain(say('trip.switch-back'))}
        </Button>
      </JourneyCard>
    </>
  );
}

function Choices({ s, source }: {
  s: TripState;
  /** Who issued the disruption. The source of the times stands above it. */
  source: string;
}) {
  const { act, search, openSheet } = useRider();
  const router = useIonRouter();

  const status = listStatus(s);
  // "Check again" goes away when it is pressed. The focus goes to what takes its place.
  const sources = useRef<HTMLDivElement>(null);
  const before = useRef(status);
  useEffect(() => {
    if (before.current === status) return;
    before.current = status;
    pauseClicks();
    if (focusIsLost()) focusOn(sources.current?.parentElement?.querySelector<HTMLElement>('h2, .waiting'));
  }, [status]);

  const place = s.original.stops.at(-1)!;
  const checked = s.planner.checked === undefined ? undefined : clock(s.planner.checked);
  const openPlan = () => {
    focusNextPage();
    router.push('/plan', 'none', 'push');
  };
  const planOther = (
    <Button look="second" onPress={openPlan}>
      {plain(say('none.plan'))}
    </Button>
  );

  return (
    <>
      {status === 'journeys' && (
        <>
          <ListHead
            title={say('list.title', { destination: place }).parts}
            text={plain(say('list.order', { arrives: clock(s.original.arrives) }))}
          >
            <AccessSwitch
              label={plain(say('filter.label'))}
              on={s.stepFreeOnly}
              onChange={(value) => act({ type: 'set-step-free', value })}
            />
          </ListHead>
          <ul className="journeys">
            {offers(s).map((offer) => (
              <JourneyRow
                key={offer.journey.id}
                journey={offerView(s, offer)}
                onChoose={() => openSheet({ kind: 'switch', id: offer.journey.id })}
              />
            ))}
          </ul>
          {planOther}
        </>
      )}
      {status === 'loading' && <Waiting>{plain(say('screen.loading'))}</Waiting>}
      {status === 'none' && (
        <>
          <Card>
            <h2 className="title">{plain(say('none.title', { destination: place }))}</h2>
            {/* We promise an alert only if one will really come. */}
            <p className="text">{plain(say(s.alerts === 'push' ? 'wait.push' : 'wait.no-push'))}</p>
            {checked && <p className="small quiet">{plain(say('none.checked', { checked }))}</p>}
          </Card>
          <Actions>
            <Button look="main" onPress={search}>{plain(say('none.check'))}</Button>
            {planOther}
          </Actions>
        </>
      )}
      <div ref={sources}>
        {status === 'journeys' && checked && (
          <p className="tiny centered">{plain(say('journey.source', { checked }))}</p>
        )}
        <p className="tiny centered">{source}</p>
      </div>
    </>
  );
}
