/** Apple's normal size for running text. The design uses 16. */
const APPLE = 17;
const DESIGN = 16;
/** With larger text, the tab bar and long words no longer fit on the screen. */
const LIMIT = '10vw';

/**
 * On an iPhone, Ionic takes the text size that the rider has set on the phone. That makes 1rem 17px at
 * the normal size. This makes it 16px, and it still grows with the setting. Call it once, at the start.
 */
export function followTextSize() {
  // Only an iPhone or iPad has both. Anywhere else, the browser sets the size.
  if (!CSS.supports('-webkit-touch-callout', 'none') || !CSS.supports('font', '-apple-system-body')) return;
  // Not seen and not read aloud. It has the size that the rider has set, and is as high as one letter.
  const probe = document.createElement('div');
  probe.className = 'text-size';
  document.body.append(probe);
  const follow = () => {
    const set = parseFloat(getComputedStyle(probe).fontSize);
    document.documentElement.style.fontSize = `min(${(set * DESIGN) / APPLE}px, ${LIMIT})`;
  };
  follow();
  // The setting can change while the app is open.
  new ResizeObserver(follow).observe(probe);
}
