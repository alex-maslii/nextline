import { useIonRouter } from '@ionic/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { plain, say } from '../copy';
import {
  AccessSwitch,
  Actions,
  Button,
  Card,
  JourneyRow,
  ListHead,
  News,
  Notice,
  Page,
  Waiting,
} from '../parts';
import { useRider } from '../state/rider';
import { clock } from '../state/time';
import {
  currentDisruption,
  currentTrip,
  ended,
  hiddenByFilter,
  listStatus,
  offers,
  pushWorks,
  type Ended,
} from '../state/trip';
import type { DisruptionRecord, TripState } from '../state/types';
import { hiddenText, nowText, offerView, sourceText } from '../state/words';

const HERE = '/home/disruption';

/** What is wrong now, not what was wrong when the alert was sent. */
export function DisruptionPage() {
  const { s } = useRider();
  const router = useIonRouter();
  const { pathname } = useLocation();

  // After a switch, or once the rider has answered, there is nothing left to decide here.
  const relevant = Boolean(currentDisruption(s) || ended(s));
  useEffect(() => {
    if (!relevant && pathname === HERE) router.push('/home', 'back', 'pop');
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
          over && <EndedNews over={over} />
        )
      }
    >
      {disruption && <Disrupted s={shown} disruption={disruption} />}
      {!disruption && over && <AfterEnd s={shown} over={over} />}
    </Page>
  );
}

function DisruptionNews({ s, disruption }: { s: TripState; disruption: DisruptionRecord }) {
  const departs = clock(currentTrip(s).departs);
  return (
    <News icon="problem" title={plain(say('screen.title', { departs, line: disruption.line }))}>
      <p className="text">{nowText(s, disruption)}</p>
      {s.online && !s.disruptionsKnown && (
        <p className="small">
          {plain(say('home.unchecked', { checked: clock(s.disruptionsChecked) }))}
        </p>
      )}
    </News>
  );
}

function Disrupted({ s, disruption }: { s: TripState; disruption: DisruptionRecord }) {
  const { reconnect } = useRider();
  return (
    <>
      {!s.online && (
        <Notice title={plain(say('offline.title'))}>
          <p className="text">
            {plain(say('offline.body', { checked: clock(s.disruptionsChecked) }))}
          </p>
          <Button look="small" onPress={reconnect}>{plain(say('error.action'))}</Button>
        </Notice>
      )}
      <Choices s={s} source={sourceText('screen.issued', disruption)} />
    </>
  );
}

function EndedNews({ over }: { over: Ended }) {
  const departs = clock(over.trip.departs);
  const late = over.kind === 'late' || over.kind === 'late-switched';
  const body = late
    ? [say('ended.late', { departs })]
    : [say(over.kind === 'choose' ? 'ended.choose' : 'ended.body', { departs })];
  if (over.kind === 'late-switched') body.push(say('ended.late.switched'));
  const { ended: confirmed, issuer } = over.record;
  return (
    <News icon="done" title={plain(say('ended.title'))}>
      {body.map((p) => <p className="text" key={p.key}>{plain(p)}</p>)}
      <p className="small">{plain(say('ended.source', { confirmed: clock(confirmed!), issuer }))}</p>
    </News>
  );
}

function AfterEnd({ s, over }: { s: TripState; over: Ended }) {
  const { act, openSheet } = useRider();
  const [later, setLater] = useState(false);
  const close = () => act({ type: 'close' });

  if (later) return <Choices s={s} focus />;
  return (
    <Actions>
      {over.kind === 'clear' && <Button look="main" onPress={close}>{plain(say('ended.done'))}</Button>}
      {over.kind === 'late' && (
        <Button look="main" onPress={() => setLater(true)}>{plain(say('ended.later'))}</Button>
      )}
      {over.kind === 'choose' && (
        <Button look="second" onPress={() => openSheet({ kind: 'back' })}>
          {plain(say('trip.switch-back'))}
        </Button>
      )}
      {s.switchedTo && over.kind !== 'clear' && (
        <Button look="second" onPress={close}>{plain(say('back.keep'))}</Button>
      )}
    </Actions>
  );
}

function Choices({ s, source, focus }: {
  s: TripState;
  /** Who issued the disruption. The source of the times stands above it. */
  source?: string;
  focus?: boolean;
}) {
  const { act, search, openSheet } = useRider();
  const router = useIonRouter();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focus) heading.current?.focus();
  }, [focus]);

  const status = listStatus(s);
  const rows = offers(s);
  const { stepFreeOnly } = s.settings;
  const place = s.original.stops.at(-1)!;
  const checked = s.planner.checked === undefined ? undefined : clock(s.planner.checked);
  const listed = rows.length > 0 ? checked : undefined;
  const hidden = stepFreeOnly ? hiddenText(hiddenByFilter(s)) : undefined;
  const planOther = (
    <Button look="second" onPress={() => router.push('/plan', 'none', 'push')}>
      {plain(say('none.plan'))}
    </Button>
  );
  // We promise an alert only if one will really come.
  const wait = pushWorks(s) && currentDisruption(s) ? 'wait.push' : 'wait.no-push';
  const none = (title: string, actions: ReactNode) => (
    <>
      <Card>
        <h2 className="title">{title}</h2>
        <p className="text">{plain(say(wait))}</p>
        {checked && <p className="small quiet">{plain(say('none.checked', { checked }))}</p>}
      </Card>
      <Actions>{actions}</Actions>
    </>
  );

  return (
    <>
      {(rows.length > 0 || stepFreeOnly) && (
        <ListHead
          title={plain(say('list.title', { destination: place }))}
          place={place}
          text={plain(say('list.order', { arrives: clock(s.original.arrives) }))}
          hidden={hidden}
          heading={heading}
        >
          {(status === 'journeys' || stepFreeOnly) && (
            <AccessSwitch
              label={plain(say('filter.label'))}
              on={stepFreeOnly}
              onChange={(value) => act({ type: 'set-step-free', value })}
            />
          )}
        </ListHead>
      )}
      {rows.length > 0 && (
        <ul className="journeys">
          {rows.map((offer) => (
            <JourneyRow
              key={offer.journey.id}
              journey={offerView(s, offer)}
              onChoose={() => openSheet({ kind: 'switch', id: offer.journey.id })}
            />
          ))}
        </ul>
      )}
      {status === 'journeys' && planOther}
      {status === 'loading' && <Waiting>{plain(say('screen.loading'))}</Waiting>}
      {status === 'none' &&
        none(
          plain(say('none.title', { destination: place })),
          <>
            <Button look="main" onPress={search}>{plain(say('none.check'))}</Button>
            {planOther}
          </>,
        )}
      {status === 'none-step-free' &&
        none(
          plain(say('filter.none')),
          <>
            <Button look="main" onPress={() => act({ type: 'set-step-free', value: false })}>
              {plain(say('filter.show-all'))}
            </Button>
            <Button look="second" onPress={search}>{plain(say('none.check'))}</Button>
          </>,
        )}
      {status === 'failed' && (
        <>
          <Card>
            <h2 className="title">{plain(say('error.title'))}</h2>
            <p className="text">{plain(say('error.body'))}</p>
          </Card>
          <Actions>
            <Button look="main" onPress={search}>{plain(say('error.action'))}</Button>
          </Actions>
        </>
      )}
      {(listed || source) && (
        <div>
          {listed && <p className="tiny centered">{plain(say('journey.source', { checked: listed }))}</p>}
          {source && <p className="tiny centered">{source}</p>}
        </div>
      )}
    </>
  );
}
