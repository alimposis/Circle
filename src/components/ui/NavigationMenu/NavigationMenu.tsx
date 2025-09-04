import { NavLink } from 'react-router-dom';
import { navigationRoutes } from '../../../config/routes/navigationRoutes';

import styles from './NavigationMenu.module.scss';

export const NavigationMenu = () => {
    return (
        <>
            <nav className={styles.nav}>
                {navigationRoutes.map((e, index) => {
                    return (
                        <NavLink to={`${e.path}`} key={index} className={styles.link}>
                            {e.name}
                        </NavLink>
                    );
                })}
            </nav>
        </>
    );
};
