import { useState } from 'react';
import { plain, say } from '../copy';
import { Actions, Button, Choice, Notice, Page, SwitchRow } from '../parts';
import { useRider } from '../state/rider';
import { pushBlocked } from '../state/trip';
import type { AlertSetting } from '../state/types';

const settings: AlertSetting[] = ['push', 'in-app', 'off'];

export function AlertsPage() {
  const { s, act } = useRider();
  // Not part of the trip. It only shows that offers are separate.
  const [offers, setOffers] = useState(false);
  const title = plain(say('settings.title'));

  return (
    <Page title={plain(say('settings.page'))} back={{ text: plain(say('tab.account')), href: '/account' }}>
      <div className="group">
        <h2 className="title">{title}</h2>
        <p className="small quiet">{plain(say('settings.help'))}</p>
      </div>
      {pushBlocked(s) && (
        <Notice icon="problem" level={3} title={plain(say('settings.blocked.title'))}>
          <p className="text">{plain(say('settings.blocked.body'))}</p>
          <Actions>
            {/* Stands in for the phone's own settings, where the rider allows push. */}
            <Button look="main" onPress={() => act({ type: 'set-push-allowed', value: true })}>
              {plain(say('settings.blocked.action'))}
            </Button>
          </Actions>
        </Notice>
      )}
      <Choice
        label={title}
        value={s.settings.alerts}
        options={settings.map((value) => ({
          value,
          label: plain(say(`settings.${value}`)),
          help: plain(say(`settings.${value}.help`)),
        }))}
        onChange={(value) => act({ type: 'set-alerts', value })}
      />
      <SwitchRow
        label={plain(say('filter.label'))}
        help={plain(say('filter.help'))}
        on={s.settings.stepFreeOnly}
        onChange={(value) => act({ type: 'set-step-free', value })}
      />
      <SwitchRow
        label={plain(say('settings.offers'))}
        help={plain(say('settings.offers.help'))}
        on={offers}
        onChange={setOffers}
      />
    </Page>
  );
}
