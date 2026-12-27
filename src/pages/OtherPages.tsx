import { useIonRouter } from '@ionic/react';
import { plain, say } from '../copy';
import { Card, LinkRow, Page, TextField, TicketStatus } from '../parts';
import { Note } from '../stage/Note';
import { useRider } from '../state/rider';
import { currentTrip } from '../state/trip';
import { ticketText } from '../state/words';

/** Simple pages that fit the flow. The rest of them belongs to the existing app. */

export function PlanPage() {
  const { stops } = useRider().s.original;
  return (
    <Page title={plain(say('tab.plan'))}>
      <Card>
        <TextField label={plain(say('plan.from'))} value={stops[0]!} />
        <TextField label={plain(say('plan.to'))} value={stops.at(-1)!} />
      </Card>
      <Note />
    </Page>
  );
}

export function TicketsPage() {
  const { s } = useRider();
  const trip = currentTrip(s);
  const text =
    trip.ticket === 'not-valid' ? say('trip.ticket', { ticket: s.ticketName }) : ticketText(s, trip);
  return (
    <Page title={plain(say('tab.tickets'))}>
      <Card>
        <TicketStatus status={trip.ticket} text={plain(text)} />
      </Card>
      <Note />
    </Page>
  );
}

export function AccountPage() {
  const router = useIonRouter();
  return (
    <Page title={plain(say('tab.account'))}>
      <Card>
        <LinkRow
          href="/account/alerts"
          onOpen={() => router.push('/account/alerts', 'forward', 'push')}
        >
          {plain(say('settings.page'))}
        </LinkRow>
      </Card>
    </Page>
  );
}
