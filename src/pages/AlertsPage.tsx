import { useState } from 'react';
import { plain, say } from '../copy';
import { Card, Choice, Page, SectionHead, SwitchRow } from '../parts';
import { useRider } from '../state/rider';
import type { AlertSetting } from '../state/types';

const settings: AlertSetting[] = ['push', 'in-app', 'off'];

export function AlertsPage() {
  const { s, act } = useRider();
  // Not part of the trip. It only shows that offers are separate.
  const [offers, setOffers] = useState(false);
  const title = plain(say('settings.title'));

  return (
    <Page title={plain(say('settings.page'))} back={{ text: plain(say('tab.account')), href: '/account' }}>
      <SectionHead title={title} text={plain(say('settings.help'))} />
      <Card>
        <Choice
          label={title}
          value={s.alerts}
          options={settings.map((value) => ({
            value,
            label: plain(say(`settings.${value}`)),
            help: plain(say(`settings.${value}.help`)),
          }))}
          onChange={(value) => act({ type: 'set-alerts', value })}
        />
      </Card>
      <Card>
        <SwitchRow
          label={plain(say('settings.offers'))}
          help={plain(say('settings.offers.help'))}
          on={offers}
          onChange={setOffers}
        />
      </Card>
    </Page>
  );
}
