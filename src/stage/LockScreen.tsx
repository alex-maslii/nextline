import { IonIcon } from '@ionic/react';
import { train } from 'ionicons/icons';

/** Stands for the phone, not for the app. Its own words are not in `copy.md`. */
export function LockScreen({ time, alert, onOpen }: {
  time: string;
  alert: { title: string; body: string };
  onOpen: () => void;
}) {
  return (
    <main className="lock" aria-label="Lock screen">
      <p className="lock-day">Tuesday</p>
      <p className="lock-clock">{time}</p>
      <button type="button" className="push" onClick={onOpen}>
        <span className="push-icon">
          <IonIcon icon={train} aria-hidden="true" />
        </span>
        <span className="push-text">
          <span className="push-top">
            <strong>{alert.title}</strong>
            <span className="push-now">now</span>
          </span>
          <span>{alert.body}</span>
        </span>
      </button>
    </main>
  );
}
