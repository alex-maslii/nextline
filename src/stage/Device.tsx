import type { ReactNode } from 'react';
import { phone } from '../phone';

/** The buttons at the sides of each phone, from top to bottom. */
const keys = {
  iphone: ['action', 'louder', 'quieter', 'side'],
  android: ['power', 'volume'],
}[phone];

/**
 * On a computer, the body of a real phone around the screen, drawn in `device.css`. It is decoration: it has
 * no name for screen readers and takes no clicks. On a real phone, it is not there.
 * `.device` holds the phone with its body and nothing else, for pictures.
 */
export function Device({ children }: { children: ReactNode }) {
  return (
    <div className="device">
      <div className="device-body" aria-hidden="true">
        {keys.map((key) => <span key={key} className={`device-key ${key}`} />)}
      </div>
      {children}
    </div>
  );
}

/** The status bar of the phone, with what stands in the middle of it, and the line at the lower edge. */
export function SystemBars({ time }: { time: string }) {
  return (
    <div className="system-bars" aria-hidden="true">
      <div className="status-bar">
        <span className="status-time">{time}</span>
        <span className="device-camera" />
        <span className="status-icons">{phone === 'android' ? androidIcons : iphoneIcons}</span>
      </div>
      <span className="gesture-line" />
    </div>
  );
}

const iphoneIcons = (
  <>
    <svg width="19" height="12" viewBox="0 0 19 12" fill="currentColor">
      <rect y="8" width="3.2" height="4" rx="1" />
      <rect x="5.2" y="5.5" width="3.2" height="6.5" rx="1" />
      <rect x="10.4" y="2.8" width="3.2" height="9.2" rx="1" />
      <rect x="15.6" width="3.2" height="12" rx="1" />
    </svg>
    <svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M1 4.6a10.6 10.6 0 0 1 15 0M3.7 7.4a6.8 6.8 0 0 1 9.6 0" />
      <path d="M8.5 12 6 9.5a3.5 3.5 0 0 1 5 0z" fill="currentColor" stroke="none" />
    </svg>
    <svg width="27" height="13" viewBox="0 0 27 13" fill="currentColor">
      <rect x="0.5" y="0.5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" opacity="0.4" />
      <rect x="2" y="2" width="17" height="9" rx="2.5" />
      <path d="M25 4.5v4a2.2 2.2 0 0 0 0-4z" opacity="0.5" />
    </svg>
  </>
);

const androidIcons = (
  <>
    <svg width="17" height="13" viewBox="0 0 17 13" fill="currentColor">
      <path d="M8.5 13 0 2.9a13.2 13.2 0 0 1 17 0z" />
    </svg>
    <svg width="13" height="13" viewBox="0 0 13 13" fill="currentColor">
      <path d="M13 0v13H0z" />
    </svg>
    <svg width="8" height="14" viewBox="0 0 8 14" fill="currentColor">
      <path d="M2.5 0h3v1.5H7a1 1 0 0 1 1 1V13a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V2.5a1 1 0 0 1 1-1h1.5z" />
    </svg>
  </>
);
