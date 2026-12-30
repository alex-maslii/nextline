import { useEffect, useRef, useState, type CSSProperties } from 'react';

const CONTROLS =
  'button, a[href], input:not([type="hidden"]), ion-button, ion-tab-button, ion-back-button';
/** These react to a click too, but there is nothing to mark. Behind a sheet, a click closes it. */
const REACTS = `${CONTROLS}, label, ion-backdrop`;
const OFF = '[aria-disabled="true"]';

const SHOWN = 1000;
const FADE = 250;
/** Room for the line outside a control. */
const LINE = 1;
/** For controls with no corners of their own, or very small ones. Their words start at the edge, so the mark is wider. */
const CORNER = '8px';
const WIDER = 6;

const isElement = (target: EventTarget): target is Element => target instanceof Element;

/** Ionic draws some controls inside, so their corners are there. */
function corner(el: Element): string | undefined {
  const native = el.shadowRoot?.querySelector('[part~="native"]');
  const radius = getComputedStyle(native ?? el).borderRadius;
  return parseFloat(radius) >= parseFloat(CORNER) ? radius : undefined;
}

/** Everything that can be clicked now, relative to the phone. With a sheet open, only what is on it. */
function findSpots(phone: HTMLElement): CSSProperties[] {
  const frame = phone.getBoundingClientRect();
  // On a computer, the phone can be smaller than it is. The marks are inside it, so they get smaller with it.
  const scale = frame.width / phone.offsetWidth;
  const place = (el: Element) => {
    const { left, right, top, bottom } = el.getBoundingClientRect();
    return {
      left: (left - frame.left) / scale,
      right: (right - frame.left) / scale,
      top: (top - frame.top) / scale,
      bottom: (bottom - frame.top) / scale,
    };
  };
  const scope = phone.querySelector('ion-modal.show-modal') ?? phone;
  return [...scope.querySelectorAll(CONTROLS)].flatMap((el) => {
    if (el.matches(OFF) || el.parentElement?.closest(CONTROLS)) return [];
    if (!el.checkVisibility({ visibilityProperty: true })) return [];
    const radius = corner(el);
    // Tabs already fill the bar from side to side.
    const wider = radius || el.matches('ion-tab-button') ? 0 : WIDER;
    const { left, right, top, bottom } = place(el);
    const box = { left: left - wider, right: right + wider, top, bottom, height: bottom - top, width: right - left + 2 * wider };
    const view = place(el.closest('ion-content, ion-modal .ion-page') ?? phone);
    // What has scrolled out of sight is cut off, so that it does not cover the tabs.
    const cut = [
      view.top - box.top,
      box.right - view.right,
      box.bottom - view.bottom,
      view.left - box.left,
    ];
    if (cut[0]! >= box.height || cut[2]! >= box.height) return [];
    return {
      top: box.top,
      left: box.left,
      width: box.width,
      height: box.height,
      borderRadius: radius ?? CORNER,
      clipPath: `inset(${cut.map((n) => `${Math.max(n, -LINE)}px`).join(' ')})`,
    };
  });
}

/**
 * As in Figma's preview: a click where nothing can be clicked shows for a moment what can be.
 * For the people who try the prototype. It is not part of the app. Put it inside the phone.
 */
export function Hotspots() {
  const layer = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<{ id: number; spots: CSSProperties[] }>();

  useEffect(() => {
    const phone = layer.current!.parentElement!;
    let timer: number | undefined;
    let id = 0;
    const clear = () => {
      window.clearTimeout(timer);
      setShown(undefined);
    };
    const onClick = (e: MouseEvent) => {
      clear();
      const path = e.composedPath().filter(isElement);
      const control = path.find((el) => el.matches(REACTS));
      if (control && !control.matches(OFF)) return;
      id += 1;
      setShown({ id, spots: findSpots(phone) });
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      timer = window.setTimeout(clear, still ? SHOWN : SHOWN + FADE);
    };
    phone.addEventListener('click', onClick, true);
    // The marks would stay behind when the page moves.
    phone.addEventListener('scroll', clear, true);
    return () => {
      window.clearTimeout(timer);
      phone.removeEventListener('click', onClick, true);
      phone.removeEventListener('scroll', clear, true);
    };
  }, []);

  return (
    <div className="hotspots" ref={layer} aria-hidden="true">
      {shown?.spots.map((style, i) => (
        <span className="hotspot" key={`${shown.id}-${i}`} style={style} />
      ))}
    </div>
  );
}
