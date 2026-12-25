import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { homeOutline, mapOutline, personOutline, ticketOutline } from 'ionicons/icons';
import { Navigate, Route } from 'react-router-dom';
import { TabPage } from './pages/TabPage';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';

setupIonicReact({ mode: 'ios' });

export function App() {
  return (
    <IonApp>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route path="/home" element={<TabPage title="Home" />} />
            <Route path="/plan" element={<TabPage title="Plan" />} />
            <Route path="/tickets" element={<TabPage title="Tickets" />} />
            <Route path="/account" element={<TabPage title="Account" />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </IonRouterOutlet>
          <IonTabBar slot="bottom">
            <IonTabButton tab="home" href="/home">
              <IonIcon icon={homeOutline} aria-hidden="true" />
              <IonLabel>Home</IonLabel>
            </IonTabButton>
            <IonTabButton tab="plan" href="/plan">
              <IonIcon icon={mapOutline} aria-hidden="true" />
              <IonLabel>Plan</IonLabel>
            </IonTabButton>
            <IonTabButton tab="tickets" href="/tickets">
              <IonIcon icon={ticketOutline} aria-hidden="true" />
              <IonLabel>Tickets</IonLabel>
            </IonTabButton>
            <IonTabButton tab="account" href="/account">
              <IonIcon icon={personOutline} aria-hidden="true" />
              <IonLabel>Account</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </IonApp>
  );
}
