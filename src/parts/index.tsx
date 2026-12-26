import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonModal,
  IonPage,
  IonRadio,
  IonRadioGroup,
  IonSpinner,
  IonToggle,
  IonToolbar,
} from '@ionic/react';
import { alertCircle, checkmark, checkmarkCircle, chevronForward, close, helpOutline } from 'ionicons/icons';
import { useEffect, useRef, type ReactNode } from 'react';
import './parts.css';

/**
 * The parts of every screen. They get text and data, and report what the rider does.
 * They contain no rules and no wording. The rules are in `state/trip.ts`.
 */

export type JourneyView = {
  id: string;
  times: string;
  /** The times as a sentence, for screen readers. */
  spokenTimes: string;
  badge: { text: string; color: 'blue' | 'green' | 'bus' };
  line: string;
  ticket: { status: 'valid' | 'not-valid' | 'unknown'; text: string };
  access: string;
  depends?: string;
};

export function Page({ title, back, children }: {
  title?: string;
  back?: { text: string; href: string };
  children: ReactNode;
}) {
  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className={back ? 'top-bar with-back' : 'top-bar'}>
          {back && (
            <IonButtons slot="start">
              <IonBackButton className="back" text={back.text} defaultHref={back.href} />
            </IonButtons>
          )}
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="page-body">
          {title && <h1 className="page-title">{title}</h1>}
          {children}
        </div>
      </IonContent>
    </IonPage>
  );
}

export function Button({ look, onPress, children }: {
  look: 'main' | 'second' | 'outline';
  onPress: () => void;
  children: string;
}) {
  return (
    <IonButton
      className={`action ${look}`}
      expand={look === 'outline' ? undefined : 'block'}
      fill={look === 'outline' ? 'outline' : 'solid'}
      onClick={onPress}
    >
      {children}
    </IonButton>
  );
}

export const Actions = ({ children }: { children: ReactNode }) => (
  <div className="actions">{children}</div>
);

export function Notice({ icon, title, level = 2, children }: {
  icon?: 'problem' | 'done';
  title: string;
  level?: 1 | 2 | 3;
  children?: ReactNode;
}) {
  const Heading = `h${level}` as const;
  return (
    <section className="notice" aria-label={title}>
      <div className="notice-top">
        {icon && (
          <IonIcon
            className={icon === 'problem' ? 'notice-icon bad' : 'notice-icon'}
            icon={icon === 'problem' ? alertCircle : checkmarkCircle}
            aria-hidden="true"
          />
        )}
        <Heading className="title">{title}</Heading>
      </div>
      {children}
    </section>
  );
}

export function LineName({ badge, children, more }: {
  badge: JourneyView['badge'];
  children: string;
  more?: boolean;
}) {
  return (
    <span className="line-name">
      <span className={`line-badge ${badge.color}`} aria-hidden="true">
        {badge.text}
      </span>
      <span className="text">{children}</span>
      {more && <IonIcon className="journey-more" icon={chevronForward} aria-hidden="true" />}
    </span>
  );
}

/** A pause between the parts of a row when it is read aloud. */
const Pause = () => <span className="spoken">. </span>;

const TICKET_ICON = { valid: checkmark, 'not-valid': close, unknown: helpOutline };

export function TicketStatus({ status, text }: JourneyView['ticket']) {
  return (
    <span className={`ticket text ${status === 'not-valid' ? 'problem' : 'strong'}`}>
      <IonIcon icon={TICKET_ICON[status]} aria-hidden="true" />
      <span>{text}</span>
    </span>
  );
}

export function Facts({ journey, ticketAbove }: {
  journey: JourneyView;
  /** The ticket status is already in a sentence above. */
  ticketAbove?: boolean;
}) {
  return (
    <>
      <span className="facts">
        {!ticketAbove && (
          <>
            <TicketStatus {...journey.ticket} />
            <Pause />
          </>
        )}
        <span className="access small quiet">{journey.access}</span>
        <Pause />
      </span>
      {journey.depends && <span className="small quiet strong">{journey.depends}</span>}
    </>
  );
}

export function JourneyRow({ journey, difference, spoken, problem, onChoose }: {
  journey: JourneyView;
  difference: string;
  /** The times and the difference as a sentence. The rest is read as it is shown. */
  spoken: string;
  /** Why it cannot be chosen. The row stays in place and is not dimmed. */
  problem?: string;
  onChoose: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        className="journey"
        aria-disabled={problem ? true : undefined}
        onClick={problem ? undefined : onChoose}
      >
        <span className="spoken">{spoken}</span>
        <span className="journey-top" aria-hidden="true">
          <span className="times">{journey.times}</span>
          <span className="text strong">{difference}</span>
        </span>
        <LineName badge={journey.badge} more={!problem}>
          {journey.line}
        </LineName>
        <Pause />
        {problem && (
          <span className="mark text problem">
            <IonIcon icon={alertCircle} aria-hidden="true" />
            <span>{problem}</span>
            <Pause />
          </span>
        )}
        <Facts journey={journey} />
      </button>
    </li>
  );
}

export function SwitchRow({ label, help, on, onChange }: {
  label: string;
  help?: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <IonToggle
      className="switch"
      justify="space-between"
      checked={on}
      onIonChange={(e) => onChange(e.detail.checked)}
    >
      {label}
      {help && <div className="small quiet">{help}</div>}
    </IonToggle>
  );
}

/** The rider's own trip. Children stand below its facts. */
export function TripCard({ journey, note, mark, children }: {
  journey: Omit<JourneyView, 'ticket' | 'access'>;
  /** Above the times, such as what has just changed. */
  note?: { text: string; done: boolean };
  /** Below the line name, in red with an icon. */
  mark?: string;
  children?: ReactNode;
}) {
  return (
    <section className="card">
      {note && (
        <p className="mark text strong">
          {note.done && <IonIcon icon={checkmark} aria-hidden="true" />}
          <span>{note.text}</span>
        </p>
      )}
      <p className="text">
        <span className="card-times" aria-hidden="true">{journey.times}</span>
        <span className="spoken">{journey.spokenTimes}</span>
      </p>
      <LineName badge={journey.badge}>{journey.line}</LineName>
      {mark && (
        <p className="mark text problem">
          <IonIcon icon={alertCircle} aria-hidden="true" />
          <span>{mark}</span>
        </p>
      )}
      {children}
    </section>
  );
}

/** A small grey label with its value below it. */
export function Labelled({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="group">
      <p className="small quiet">{label}</p>
      <p className={strong ? 'title' : 'text'}>{value}</p>
    </div>
  );
}

export const Block = ({ children }: { children: ReactNode }) => <div className="notice">{children}</div>;

export function Waiting({ children }: { children: string }) {
  return (
    <p className="waiting text">
      <IonSpinner aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function Sheet({ open, title, onClosed, children }: {
  open: boolean;
  title: string;
  onClosed: () => void;
  children: ReactNode;
}) {
  const modal = useRef<HTMLIonModalElement>(null);
  // Ionic reads the name of a sheet only once, before our title is there. So we set it ourselves.
  const nameIt = () =>
    modal.current?.shadowRoot?.querySelector('[role="dialog"]')?.setAttribute('aria-label', title);
  useEffect(nameIt);

  return (
    <IonModal ref={modal} className="sheet" isOpen={open} onWillPresent={nameIt} onDidDismiss={onClosed}>
      <div className="sheet-body">
        <h2 className="title">{title}</h2>
        {children}
      </div>
    </IonModal>
  );
}

/** Filled in by the app. The rider can change it. */
export function TextField({ label, value }: { label: string; value: string }) {
  return (
    <label className="field">
      <span className="small quiet">{label}</span>
      <input type="text" defaultValue={value} />
    </label>
  );
}

export function LinkRow({ href, onOpen, children }: {
  href: string;
  onOpen: () => void;
  children: string;
}) {
  return (
    <a
      className="link-row"
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onOpen();
      }}
    >
      <span className="text">{children}</span>
      <IonIcon className="journey-more" icon={chevronForward} aria-hidden="true" />
    </a>
  );
}

export function Choice<T extends string>({ label, value, options, onChange }: {
  label: string;
  value: T;
  options: { value: T; label: string; help: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <IonRadioGroup aria-label={label} value={value} onIonChange={(e) => onChange(e.detail.value as T)}>
      {options.map((o) => (
        <IonRadio key={o.value} className="choice" value={o.value} justify="space-between">
          {o.label}
          <div className="small quiet">{o.help}</div>
        </IonRadio>
      ))}
    </IonRadioGroup>
  );
}
