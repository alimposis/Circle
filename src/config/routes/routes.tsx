import { Route, Routes } from 'react-router-dom';
import { navigationRoutes } from './navigationRoutes';

const AppRoutes = () => {
    return (
        <>
            <Routes>
                {navigationRoutes.map(route => (
                    <Route key={route.path} path={route.path} element={route.element} />
                ))}
            </Routes>
        </>
    );
};

export default AppRoutes;
