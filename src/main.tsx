import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import WelcomePage from './pages/WelcomePage.tsx';

import './index.scss';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <WelcomePage />
    </StrictMode>,
);
