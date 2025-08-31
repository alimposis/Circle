// config/routes.config.ts
import type { RouteObject } from '../shared/routes';

import WelcomePage from '../pages/WelcomePage';
import ItemsPage from '../pages/ItemsPage';

export const routesConfig: RouteObject[] = [
    {
        path: '/',
        element: <WelcomePage />,
        children: [{ path: 'items', element: <ItemsPage /> }],
    },
    {
        path: '/ItemsPage',
        element: <ItemsPage />,
    },
];
