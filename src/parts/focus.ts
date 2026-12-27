/** Where the focus goes when the control that had it is gone. Ionic does this after a change of page. */

let openedByButton = false;

/** Call it before a button opens a tab. A tap on the tab itself keeps the focus on the tab. */
export function focusNextPage() {
  openedByButton = true;
}

/** True once, on the page that opens next. */
export function takeFocus(): boolean {
  const take = openedByButton;
  openedByButton = false;
  return take;
}

export const focusIsLost = () => document.activeElement === null || document.activeElement === document.body;

/** A heading takes the focus so that screen readers go on from there. It is no stop for the Tab key. */
export function focusOn(element: HTMLElement | null | undefined) {
  if (!element) return;
  element.tabIndex = -1;
  element.focus();
}

/** The heading of the page in front. */
export const pageHeading = () =>
  document.querySelector<HTMLElement>('.page:not(.ion-page-hidden, .ion-page-invisible) h1');
