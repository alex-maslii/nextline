import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonModal,
  IonPage,
  IonRadio,
  IonRadioGroup,
  IonSpinner,
  IonToggle,
  IonToolbar,
  useIonViewDidEnter,
  useIonViewWillEnter,
  useIonViewWillLeave,
} from '@ionic/react';
import { useEffect, useRef, type ReactNode } from 'react';
import { focusIsLost, focusOn, pageHeading, takeFocus } from './focus';
import {
  AlertIcon,
  ArrowIcon,
  BusIcon,
  CheckIcon,
  ChevronIcon,
  CrossIcon,
  StairsIcon,
  StepFreeIcon,
  TrainIcon,
  WalkIcon,
} from './icons';
import './parts.css';

/**
 * The parts of every screen. They get text and data, and report what the rider does.
 * They contain no rules and no wording. The rules are in `state/trip.ts`.
 */

export type JourneyView = {
  departs: string;
  arrives: string;
  /** Compared with the original trip. */
  difference?: string;
  vehicle: 'train' | 'bus';
  badge: { text: string; color: 'blue' | 'green' | 'bus' };
  /** Beside the badge. */
  line: string;
  problem?: string;
  ticket?: { status: 'valid' | 'not-valid'; text: string };
  access?: { icon: 'step-free' | 'stairs'; text: string };
  depends?: string;
  /** All of it as sentences, for screen readers. */
  spoken: string;
};

// ---------------------------------------------------------------- Page

export function Page({ title, back, news, children }: {
  /** Leave it out if the news has the heading. */
  title?: string;
  back?: { text: string; href: string };
  /** Stands on the dark header. */
  news?: ReactNode;
  children: ReactNode;
}) {
  const head = useRef<HTMLDivElement>(null);
  const inFront = useRef(false);
  const heading = () => head.current?.querySelector('h1');
  // The page title has the words of the heading, also when they change while the page is open.
  const nameIt = () => {
    const words = heading()?.textContent;
    if (inFront.current && words) document.title = words;
  };
  useEffect(nameIt);
  useIonViewWillEnter(() => {
    inFront.current = true;
    nameIt();
  });
  useIonViewWillLeave(() => {
    inFront.current = false;
  });
  useIonViewDidEnter(() => {
    if (takeFocus()) focusOn(heading());
  });

  return (
    <IonPage className="page">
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
        <div className="page-head" ref={head}>
          {title && <h1 className="place">{title}</h1>}
          {news}
        </div>
        <div className="page-body">{children}</div>
      </IonContent>
    </IonPage>
  );
}

const NEWS_ICON = { problem: AlertIcon, done: CheckIcon };

/** What has happened, as the heading of a page. */
export function News({ icon, title, children }: {
  icon: 'problem' | 'done';
  title: string;
  children: ReactNode;
}) {
  const Icon = NEWS_ICON[icon];
  return (
    <div className="news">
      <div className="with-icon">
        <Icon className={icon} />
        <h1 className="headline">{title}</h1>
      </div>
      {children}
    </div>
  );
}

/** A message on a card, among other things on the page. */
export function Notice({ icon, title, children }: {
  icon: 'problem' | 'done';
  title: string;
  children: ReactNode;
}) {
  const Icon = NEWS_ICON[icon];
  return (
    <section className="card" aria-label={title}>
      <div className="with-icon">
        <Icon className={icon} />
        <h2 className="title">{title}</h2>
      </div>
      {children}
    </section>
  );
}

export const Card = ({ children }: { children: ReactNode }) => <div className="card">{children}</div>;

/** A heading for the cards below it. */
export function SectionHead({ title, text }: { title: string; text?: string }) {
  return (
    <div className="section-head">
      <h2 className="title">{title}</h2>
      {text && <p className="small quiet">{text}</p>}
    </div>
  );
}

export function Waiting({ children }: { children: string }) {
  return (
    <p className="with-icon text waiting">
      <IonSpinner aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

// ---------------------------------------------------------------- Actions

/** `second` is as wide as `main`. `small` stands inside a card, and `link` below another button. */
export function Button({ look, onPress, children }: {
  look: 'main' | 'second' | 'small' | 'link';
  onPress: () => void;
  children: string;
}) {
  return (
    <IonButton
      className={`action ${look}`}
      expand={look === 'small' ? undefined : 'block'}
      fill={look === 'link' ? 'clear' : look === 'main' ? 'solid' : 'outline'}
      onClick={onPress}
    >
      {children}
    </IonButton>
  );
}

export const Actions = ({ children }: { children: ReactNode }) => (
  <div className="actions">{children}</div>
);

export function LinkRow({ href, onOpen, children }: {
  href: string;
  onOpen: () => void;
  children: string;
}) {
  return (
    <a
      className="link-row text"
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onOpen();
      }}
    >
      <span>{children}</span>
      <ChevronIcon />
    </a>
  );
}

// ---------------------------------------------------------------- Journeys

const TICKET_ICON = { valid: CheckIcon, 'not-valid': CrossIcon };
const ACCESS_ICON = { 'step-free': StepFreeIcon, stairs: StairsIcon };

export function TicketStatus({ status, text }: NonNullable<JourneyView['ticket']>) {
  const Icon = TICKET_ICON[status];
  return (
    <span className={`with-icon small ticket ${status}`}>
      <Icon />
      <span>{text}</span>
    </span>
  );
}

/** A journey looks the same on the list, on a sheet and on Home. */
function Journey({ journey: j, opens }: { journey: JourneyView; opens?: boolean }) {
  const Vehicle = j.vehicle === 'bus' ? BusIcon : TrainIcon;
  const Access = j.access && ACCESS_ICON[j.access.icon];
  return (
    <>
      <span className="spoken">{j.spoken}</span>
      <span className="journey" aria-hidden="true">
        <span className="journey-top">
          <span className="times">
            <span>{j.departs}</span>
            <ArrowIcon />
            <span>{j.arrives}</span>
          </span>
          {j.difference && <span className="difference">{j.difference}</span>}
        </span>
        <span className="journey-line">
          <Vehicle />
          <span className={`badge ${j.badge.color}`}>{j.badge.text}</span>
          <span className="beside text">{j.line}</span>
          {opens && <ChevronIcon />}
        </span>
        {j.problem && (
          <span className="with-icon text strong not-valid">
            <AlertIcon />
            <span>{j.problem}</span>
          </span>
        )}
        {j.ticket && j.access && Access && (
          <span className="facts">
            <TicketStatus {...j.ticket} />
            <span className="with-icon small quiet access">
              <Access />
              <span>{j.access.text}</span>
            </span>
          </span>
        )}
        {j.depends && (
          <span className="with-icon small strong">
            <AlertIcon className="problem" />
            <span>{j.depends}</span>
          </span>
        )}
      </span>
    </>
  );
}

export function JourneyRow({ journey, onChoose }: { journey: JourneyView; onChoose: () => void }) {
  return (
    <li>
      <button type="button" className="card row" onClick={onChoose}>
        <Journey journey={journey} opens />
      </button>
    </li>
  );
}

/** One journey that is not a choice. Children stand below its facts. */
export function JourneyCard({ journey, note, children }: {
  journey: JourneyView;
  /** Above the times, such as what has just changed. */
  note?: { text: string; done: boolean };
  children?: ReactNode;
}) {
  return (
    <div className="card">
      {note && (
        <p className="with-icon text strong">
          {note.done && <CheckIcon className="done" />}
          <span>{note.text}</span>
        </p>
      )}
      <Journey journey={journey} />
      {children}
    </div>
  );
}

/** A grey label and its value, at the two ends of a line. */
export function Pair({ label, value, spoken }: { label: string; value: string; spoken?: string }) {
  return (
    <p className="pair">
      <span className="small quiet">{label}</span>
      {spoken && <span className="spoken">{spoken}</span>}
      <span className="value text" aria-hidden={spoken ? true : undefined}>{value}</span>
    </p>
  );
}

/** Where the rider wants to go. The filter stands beside it. */
export function ListHead({ title, place, text, hidden, children }: {
  /** Read aloud. */
  title: string;
  /** Shown. */
  place: string;
  text: string;
  /** How many journeys the filter hides. */
  hidden?: string;
  children: ReactNode;
}) {
  return (
    <div className="list-head">
      <div>
        <h2 className="place">
          <span className="spoken">{title}</span>
          <span aria-hidden="true">{place}</span>
        </h2>
        <p className="small quiet">{text}</p>
        {hidden && <p className="small strong">{hidden}</p>}
      </div>
      {children}
    </div>
  );
}

// ---------------------------------------------------------------- Settings and forms

/** A switch with two icons. Its words are only read aloud. */
export function AccessSwitch({ label, on, onChange }: {
  label: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      className="access-switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
    >
      <span className="spoken">{label}</span>
      <span className="sides" aria-hidden="true">
        <span className={on ? 'side' : 'side chosen'}><WalkIcon /></span>
        <span className={on ? 'side chosen' : 'side'}><StepFreeIcon /></span>
      </span>
    </button>
  );
}

export function SwitchRow({ label, help, on, onChange }: {
  label: string;
  help: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <IonToggle
      className="setting switch"
      justify="space-between"
      checked={on}
      onIonChange={(e) => onChange(e.detail.checked)}
    >
      {label}
      <div className="small quiet">{help}</div>
    </IonToggle>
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
        <IonRadio key={o.value} className="setting" value={o.value} justify="space-between">
          {o.label}
          <div className="small quiet">{o.help}</div>
        </IonRadio>
      ))}
    </IonRadioGroup>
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

// ---------------------------------------------------------------- Sheet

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

  const opener = useRef<Element>(null);
  useEffect(() => {
    if (open) opener.current = document.activeElement;
  }, [open]);
  // Ionic gives the focus back to the button that opened the sheet. A switch can take that button away.
  const closed = () => {
    onClosed();
    if (opener.current?.isConnected !== false) return;
    // Until this event is over, Ionic pulls the focus back into the sheet.
    setTimeout(() => focusIsLost() && focusOn(pageHeading()));
  };

  return (
    <IonModal ref={modal} className="sheet" isOpen={open} onWillPresent={nameIt} onDidDismiss={closed}>
      <div className="sheet-body">
        <h2 className="question">{title}</h2>
        {children}
      </div>
    </IonModal>
  );
}
