import { useIonRouter } from '@ionic/react';
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { plain, say } from '../copy';
import { Actions, Button, JourneyRow, Notice, Page, SwitchRow, Waiting } from '../parts';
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
import {
  differenceText,
  endText,
  hiddenText,
  journeyView,
  problemText,
  sourceText,
  spokenTimes,
} from '../state/words';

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
    <Page back={{ text: plain(say('tab.home')), href: '/home' }}>
      {disruption && <Disrupted s={shown} disruption={disruption} />}
      {!disruption && over && <Over s={shown} over={over} />}
    </Page>
  );
}

function Disrupted({ s, disruption }: { s: TripState; disruption: DisruptionRecord }) {
  const { reconnect } = useRider();
  const checked = clock(s.disruptionsChecked);
  return (
    <>
      <Notice
        icon="problem"
        level={1}
        title={plain(say('screen.title', { departs: clock(currentTrip(s).departs) }))}
      >
        {endText(s, disruption).map((text) => (
          <p className="text" key={text}>{text}</p>
        ))}
        <p className="small">{plain(say('screen.reason', { reason: disruption.reason }))}</p>
        <p className="small quiet">{sourceText(disruption)}</p>
        {s.online && !s.disruptionsKnown && (
          <p className="small">{plain(say('home.unchecked', { checked }))}</p>
        )}
      </Notice>
      {!s.online && (
        <Notice title={plain(say('offline.title'))}>
          <p className="text">{plain(say('offline.body', { checked }))}</p>
          <Actions>
            <Button look="outline" onPress={reconnect}>{plain(say('error.action'))}</Button>
          </Actions>
        </Notice>
      )}
      <Choices s={s} />
    </>
  );
}

function Over({ s, over }: { s: TripState; over: Ended }) {
  const { act, openSheet } = useRider();
  const [later, setLater] = useState(false);
  const departs = clock(over.trip.departs);
  const late = over.kind === 'late' || over.kind === 'late-switched';
  const body = late
    ? [say('ended.late', { departs })]
    : [say(over.kind === 'choose' ? 'ended.choose' : 'ended.body', { departs })];
  if (over.kind === 'late-switched') body.push(say('ended.late.switched'));
  const close = () => act({ type: 'close' });

  return (
    <>
      <Notice icon="done" level={1} title={plain(say('ended.title'))}>
        {body.map((p) => <p className="text" key={p.key}>{plain(p)}</p>)}
        <p className="small quiet">
          {plain(
            say('ended.source', { confirmed: clock(over.record.ended!), issuer: over.record.issuer }),
          )}
        </p>
      </Notice>
      {!later && (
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
      )}
      {later && <Choices s={s} focus />}
    </>
  );
}

function Choices({ s, focus }: { s: TripState; focus?: boolean }) {
  const { act, search, openSheet } = useRider();
  const router = useIonRouter();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focus) heading.current?.focus();
  }, [focus]);

  const status = listStatus(s);
  const rows = offers(s);
  const { stepFreeOnly } = s.settings;
  const destination = s.original.stops.at(-1)!;
  const planOther = (
    <Button look="second" onPress={() => router.push('/plan', 'none', 'push')}>
      {plain(say('none.plan'))}
    </Button>
  );
  const source = s.planner.checked !== undefined && (
    <p className="small quiet centered">
      {plain(say('journey.source', { checked: clock(s.planner.checked) }))}
    </p>
  );
  // We promise an alert only if one will really come.
  const wait = pushWorks(s) && currentDisruption(s) ? 'wait.push' : 'wait.no-push';
  const none = (title: string, actions: React.ReactNode) => (
    <>
      <div className="group">
        <h2 className="title">{title}</h2>
        {s.planner.checked !== undefined && (
          <p className="small quiet">
            {plain(say('none.checked', { checked: clock(s.planner.checked) }))}
          </p>
        )}
      </div>
      <p className="text">{plain(say(wait))}</p>
      <Actions>{actions}</Actions>
    </>
  );

  return (
    <>
      {(status === 'journeys' || stepFreeOnly) && (
        <div className="filter">
          <SwitchRow
            label={plain(say('filter.label'))}
            help={stepFreeOnly ? hiddenText(hiddenByFilter(s)) : undefined}
            on={stepFreeOnly}
            onChange={(value) => act({ type: 'set-step-free', value })}
          />
        </div>
      )}
      {rows.length > 0 && (
        <section>
          <div className="group list-head">
            <h2 className="list-title" ref={heading} tabIndex={-1}>
              {plain(say('list.title', { destination }))}
            </h2>
            <p className="small quiet">
              {plain(say('list.order', { arrives: clock(s.original.arrives) }))}
            </p>
          </div>
          <ul className="journeys">
            {rows.map((offer) => (
              <JourneyRow
                key={offer.journey.id}
                journey={journeyView(s, offer.journey, offer.dependsOn)}
                difference={differenceText(offer)}
                spoken={spokenTimes(offer)}
                problem={problemText(offer)}
                onChoose={() => openSheet({ kind: 'switch', id: offer.journey.id })}
              />
            ))}
          </ul>
        </section>
      )}
      {rows.length > 0 && (
        <Actions>
          {status === 'journeys' && planOther}
          {source}
        </Actions>
      )}
      {status === 'loading' && <Waiting>{plain(say('screen.loading'))}</Waiting>}
      {status === 'none' &&
        none(
          plain(say('none.title', { destination })),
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
          <div className="group">
            <h2 className="title">{plain(say('error.title'))}</h2>
            <p className="text">{plain(say('error.body'))}</p>
          </div>
          <Actions>
            <Button look="main" onPress={search}>{plain(say('error.action'))}</Button>
          </Actions>
        </>
      )}
    </>
  );
}
