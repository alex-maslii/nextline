import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { openAddress, Stage } from './stage/Stage';
import { followTextSize } from './textSize';

followTextSize();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Stage {...openAddress()} />
  </StrictMode>,
);
