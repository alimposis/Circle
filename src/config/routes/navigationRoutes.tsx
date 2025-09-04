import ItemsPage from '../../pages/itemsPage/itemsPage';
import WelcomePage from '../../pages/welcomePage/welcomePage';

import type { RouteObject } from '../../shared/types/routes';

export const navigationRoutes: RouteObject[] = [
    { path: '/', element: <WelcomePage />, name: 'Приветствие' },
    { path: '/Items', element: <ItemsPage />, name: 'Список' },
];
