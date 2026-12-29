import { createAnimation, type AnimationBuilder } from '@ionic/react';

/** Ionic's Android style fades a sheet in. On Android, a bottom sheet comes up from the edge. */
const slide = (up: boolean): AnimationBuilder => (sheet: HTMLElement) => {
  const inside = sheet.shadowRoot!;
  const [away, there] = ['translateY(100%)', 'translateY(0)'];
  const clear = '0.01';
  const dim = 'var(--backdrop-opacity)';
  const backdrop = createAnimation()
    .addElement(inside.querySelector('ion-backdrop')!)
    .fromTo('opacity', up ? clear : dim, up ? dim : clear);
  const body = createAnimation()
    .addElement(inside.querySelector('.modal-wrapper')!)
    .beforeStyles({ opacity: 1 })
    .fromTo('transform', up ? away : there, up ? there : away);
  return createAnimation()
    .addElement(sheet)
    .easing(up ? 'cubic-bezier(0.36, 0.66, 0.04, 1)' : 'cubic-bezier(0.47, 0, 0.745, 0.715)')
    .duration(up ? 280 : 200)
    .addAnimation([backdrop, body]);
};

export const slideUp = slide(true);
export const slideDown = slide(false);
