import {
  IonApp,
  IonBadge,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import {
  home,
  homeOutline,
  map,
  mapOutline,
  person,
  personOutline,
  ticket,
  ticketOutline,
} from 'ionicons/icons';
import { useEffect } from 'react';
import { Navigate, Route, useLocation } from 'react-router-dom';
import { plain, say } from './copy';
import { AlertsPage } from './pages/AlertsPage';
import { DisruptionPage } from './pages/DisruptionPage';
import { HomePage } from './pages/HomePage';
import { AccountPage, PlanPage, TicketsPage } from './pages/OtherPages';
import { Sheets } from './pages/Sheets';
import { useRider } from './state/rider';
import { homeBadge } from './state/trip';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import './theme.css';

setupIonicReact({
  mode: 'ios',
  animated: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  // After a change of page, screen readers start at its heading.
  focusManagerPriority: ['heading', 'content'],
});

const tabs = [
  { id: 'home', icon: homeOutline, open: home },
  { id: 'plan', icon: mapOutline, open: map },
  { id: 'tickets', icon: ticketOutline, open: ticket },
  { id: 'account', icon: personOutline, open: person },
] as const;

export function App({ query = '' }: { query?: string }) {
  return (
    <IonApp>
      <IonReactRouter>
        <KeepQuery query={query} />
        <Tabs />
        <Sheets />
      </IonReactRouter>
    </IonApp>
  );
}

function Tabs() {
  const { pathname } = useLocation();
  const alerts = homeBadge(useRider().s);
  const count = { count: String(alerts) };
  const spoken = alerts > 0 ? plain(say(alerts === 1 ? 'sr.badge' : 'sr.badge.many', count)) : undefined;

  return (
    <IonTabs>
      <IonRouterOutlet>
        <Route path="/home" element={<HomePage />} />
        <Route path="/home/disruption" element={<DisruptionPage />} />
        <Route path="/plan" element={<PlanPage />} />
        <Route path="/tickets" element={<TicketsPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/account/alerts" element={<AlertsPage />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </IonRouterOutlet>
      <IonTabBar slot="bottom" className="tabs">
        {tabs.map(({ id, icon, open }) => (
          <IonTabButton
            key={id}
            className="tab"
            tab={id}
            href={`/${id}`}
          >
            <IonIcon icon={pathname.startsWith(`/${id}`) ? open : icon} aria-hidden="true" />
            {id === 'home' && spoken ? (
              <>
                {/* As text, because Ionic reads a label on a tab only once. */}
                <span className="spoken">{spoken}</span>
                <IonLabel aria-hidden="true">{plain(say('tab.home'))}</IonLabel>
                <IonBadge aria-hidden="true">{alerts}</IonBadge>
              </>
            ) : (
              <IonLabel>{plain(say(`tab.${id}`))}</IonLabel>
            )}
          </IonTabButton>
        ))}
      </IonTabBar>
    </IonTabs>
  );
}

/** The address keeps the chosen state, so that a reload opens the same one. */
function KeepQuery({ query }: { query: string }) {
  const location = useLocation();
  useEffect(() => {
    if (query && window.location.search !== query) {
      window.history.replaceState(window.history.state, '', window.location.pathname + query);
    }
  }, [location, query]);
  return null;
}
