import { useEffect } from 'react';

/**
 * After a change of page, and after a sheet has closed, the focus is never nowhere. Ionic and the
 * browser do most of it. `keepFocus` does the rest.
 */

const CONTROLS = 'button, a, ion-button, ion-back-button, ion-tab-button';

/** The last control used on each page. */
const used = new WeakMap<Element, HTMLElement>();
/** When the prototype loads, nothing takes the focus. */
let started = false;
let wentBack = false;

/** The page in front. The lock screen counts as one. */
const pageInFront = () =>
  document.querySelector<HTMLElement>('.lock, .page:not(.ion-page-hidden, .ion-page-invisible)');

/** On nothing, or on a page that is no longer in front. */
export function focusIsLost(): boolean {
  const active = document.activeElement;
  if (!active || active === document.body) return true;
  const page = active.closest('.lock, .page');
  return page !== null && page !== pageInFront();
}

/** A heading takes the focus so that screen readers go on from there. It is no stop for the Tab key. */
export function focusOn(element: HTMLElement | null | undefined) {
  if (!element) return;
  element.tabIndex = -1;
  element.focus();
}

/** The control inside an Ionic button is the one that can have the focus. */
function focusControl(control: HTMLElement) {
  (control.shadowRoot?.querySelector<HTMLElement>('button, a') ?? control).focus({ preventScroll: true });
}

/** Call it when a page has opened or a sheet has closed. */
export function keepFocus() {
  // Until the event is over, Ionic pulls the focus back into a sheet.
  setTimeout(() => {
    const page = pageInFront();
    if (!started || !page) return;
    const active = document.activeElement;
    if (!focusIsLost()) {
      // Ionic gives the focus to the shell of its button. Then the Tab key would need one step more.
      if (active?.matches('ion-button, ion-back-button') && !active.shadowRoot?.activeElement) {
        active.removeAttribute('tabindex');
        focusControl(active as HTMLElement);
      }
      return;
    }
    const control = wentBack ? used.get(page) : undefined;
    const heading = page.querySelector<HTMLElement>('h1');
    if (control?.checkVisibility()) focusControl(control);
    else if (heading) focusOn(heading);
    // The lock screen has only its alert.
    else page.querySelector<HTMLElement>('button')?.focus();
  });
}

/** Call it when the rider goes back or forward in the browser. */
export function stepTaken() {
  started = true;
  wentBack = true;
}

/** For the whole phone, once. */
export function useFocus() {
  useEffect(() => {
    const onClick = ({ target }: MouseEvent) => {
      const control = target instanceof Element && target.closest<HTMLElement>(CONTROLS);
      if (!control || !control.closest('.phone')) return;
      started = true;
      wentBack = false;
      const page = control.closest('.lock, .page');
      if (page) used.set(page, control);
      // Safari does not give the focus to a button that is tapped. Other browsers do.
      if (!control.matches(':focus-within')) focusControl(control);
    };
    // Browsers do not agree on when a focus line shows after a tap. Here it never does.
    const root = document.documentElement;
    const onPointer = () => root.toggleAttribute('data-touch', true);
    const onKey = () => root.toggleAttribute('data-touch', false);
    window.addEventListener('click', onClick, true);
    window.addEventListener('pointerdown', onPointer, true);
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('click', onClick, true);
      window.removeEventListener('pointerdown', onPointer, true);
      window.removeEventListener('keydown', onKey, true);
    };
  }, []);
}
