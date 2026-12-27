import type { ReactNode } from 'react';

/**
 * The icons of the designer's picture, `workflow/look/Transit-Route-Badges.svg`, with its shapes.
 * They take the color of the text around them. `cut` lies on top, in the color of what is behind.
 * Words stand beside them, or are read aloud instead, so screen readers skip them.
 */
const icon = (name: string, box: string, shapes: ReactNode) =>
  function Icon({ className = '' }: { className?: string }) {
    return (
      <svg className={`icon ${name} ${className}`} viewBox={box} aria-hidden="true" focusable="false">
        {shapes}
      </svg>
    );
  };

const windows = (
  <g className="cut">
    <rect x="4.3" y="5" width="13.4" height="6" rx="1.2" />
    <rect x="8" y="2.7" width="6" height="1" rx=".5" />
    <circle cx="6" cy="14.4" r="1.25" />
    <circle cx="16" cy="14.4" r="1.25" />
  </g>
);

export const TrainIcon = icon('vehicle', '0 0 22 22', (
  <>
    <rect x="2" y="1" width="18" height="17" rx="5" />
    {windows}
    <path className="stroke" strokeWidth="1.8" d="M11 5v6M7 17l-3 4M15 17l3 4M6 20h10" />
  </>
));

export const BusIcon = icon('vehicle', '0 0 22 22', (
  <>
    <rect x="2" y="1" width="18" height="17" rx="3" />
    {windows}
    <rect x="4" y="16" width="3" height="5" rx="1" />
    <rect x="15" y="16" width="3" height="5" rx="1" />
    <path className="stroke" strokeWidth="1.5" d="M.5 6v4M21.5 6v4" />
  </>
));

const disc = <circle cx="10" cy="10" r="9.5" />;

export const CheckIcon = icon('disc', '0 0 20 20', (
  <>
    {disc}
    <path className="stroke cut" strokeWidth="2.2" d="M5.5 10l3 3.2 6-6.5" />
  </>
));

export const CrossIcon = icon('disc', '0 0 20 20', (
  <>
    {disc}
    <path className="stroke cut" strokeWidth="2.2" d="M6.5 6.5l7 7M6.5 13.5l7-7" />
  </>
));

export const AlertIcon = icon('disc', '0 0 20 20', (
  <>
    {disc}
    <path className="stroke cut" strokeWidth="2.4" d="M10 5v5.6M10 14.7v.1" />
  </>
));

/** Not in the picture. For what we could not check. */
export const UnknownIcon = icon('disc', '0 0 20 20', (
  <>
    {disc}
    <path
      className="stroke cut"
      strokeWidth="2"
      d="M7.4 7.7a2.6 2.6 0 1 1 3.9 2.3c-.9.5-1.3 1-1.3 1.8M10 14.9v.1"
    />
  </>
));

export const ArrowIcon = icon('arrow', '0 0 35 14', (
  <path className="stroke" strokeWidth="1.8" d="M1 7h33m-6-6 6 6-6 6" />
));

export const ChevronIcon = icon('chevron', '0 0 7 12', (
  <path className="stroke" strokeWidth="1.9" d="M1 1l5 5-5 5" />
));

export const StairsIcon = icon('access-icon', '-.5 -1.5 22 22', (
  <path className="stroke" strokeWidth="2" d="M1 17H7V12H12V7H17V2H20" />
));

export const StepFreeIcon = icon('access-icon', '-.5 0 22 22', (
  <>
    <circle cx="7" cy="2.7" r="2.1" />
    <path
      className="stroke"
      strokeWidth="1.8"
      d="M7 6l1 6h7l3 6 2-1M8 8h5M4.6 9.5a5.6 5.6 0 1 0 8.3 5.8"
    />
  </>
));

export const WalkIcon = icon('access-icon', '-1 .3 22 22', (
  <>
    <circle cx="12" cy="2.4" r="2.35" />
    <path
      className="stroke"
      strokeWidth="2.45"
      d="M3 11l2-4 5-1 3 4 4 1M10 6l-2 7 5 3 1 5M8 13l-2 5-4 3"
    />
  </>
));

const tab = (shape: string, inside?: string) =>
  icon('tab-icon', '-14 -14 28 28', (
    <>
      <path className="stroke shape" strokeWidth="1.9" d={shape} />
      {inside && <path className="stroke inside" strokeWidth="1.9" d={inside} />}
    </>
  ));

export const HomeIcon = tab('M-12-1L0-12 12-1H9V10H3V3H-3V10H-9V-1Z');
export const PlanIcon = tab('M-11-7L-4-11 4-7 11-11V7L4 11-4 7-11 11Z', 'M-4-11V7M4-7V11');
export const TicketsIcon = tab('M-11-8H11V-3A3 3 0 0 0 11 3V8H-11V3A3 3 0 0 0-11-3Z', 'M3-7V-5M3-1V1M3 5V7');
export const AccountIcon = tab('M-5-6a5 5 0 1 0 10 0a5 5 0 1 0-10 0M-10 10Q-10 1 0 1T10 10Z');
