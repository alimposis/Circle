import ItemsPage from '../../pages/itemsPage/itemsPage';
import WelcomePage from '../../pages/welcomePage/welcomePage';

import type { RouteObject } from '../../shared/routes';

export const navigationRoutes: RouteObject[] = [
    { path: '/', element: <WelcomePage />, name: 'Привет!' },
    { path: '/Items', element: <ItemsPage />, name: 'Список' },
];
