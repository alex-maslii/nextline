import {
  IonApp,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { useEffect } from 'react';
import { Navigate, Route, useLocation } from 'react-router-dom';
import { plain, say } from './copy';
import { DisruptionPage } from './pages/DisruptionPage';
import { HomePage } from './pages/HomePage';
import { AccountPage, PlanPage, TicketsPage } from './pages/OtherPages';
import { Sheets } from './pages/Sheets';
import { AccountIcon, HomeIcon, PlanIcon, TicketsIcon } from './parts/icons';
import { newContent } from './parts/pause';
import { slideDown, slideUp } from './parts/slide';
import { phone } from './phone';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import './theme.css';

const android = phone === 'android';

setupIonicReact({
  mode: android ? 'md' : 'ios',
  ...(android && { modalEnter: slideUp, modalLeave: slideDown }),
  animated: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  // After a change of page, screen readers start at its heading.
  focusManagerPriority: ['heading', 'content'],
});

const tabs = [
  { id: 'home', Icon: HomeIcon },
  { id: 'plan', Icon: PlanIcon },
  { id: 'tickets', Icon: TicketsIcon },
  { id: 'account', Icon: AccountIcon },
] as const;

export function App({ query }: { query: string }) {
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
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Route path="/home" element={<HomePage />} />
        <Route path="/home/disruption" element={<DisruptionPage />} />
        <Route path="/plan" element={<PlanPage />} />
        <Route path="/tickets" element={<TicketsPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </IonRouterOutlet>
      <IonTabBar slot="bottom" className="tabs">
        {tabs.map(({ id, Icon }) => (
          <IonTabButton key={id} className="tab" tab={id} href={`/${id}`}>
            <Icon />
            <IonLabel>{plain(say(`tab.${id}`))}</IonLabel>
          </IonTabButton>
        ))}
      </IonTabBar>
    </IonTabs>
  );
}

/** The address keeps the chosen flow, so that a reload starts it again. */
function KeepQuery({ query }: { query: string }) {
  const location = useLocation();
  useEffect(newContent, [location.pathname]);
  useEffect(() => {
    if (window.location.search !== query) {
      window.history.replaceState(window.history.state, '', window.location.pathname + query);
    }
  }, [location, query]);
  return null;
}
