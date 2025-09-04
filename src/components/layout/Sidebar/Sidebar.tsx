import { NavLink } from 'react-router-dom';
import { navigationRoutes } from '../../../config/routes/navigationRoutes';
import styles from './Sidebar.module.scss';
import { Button } from '../../ui/Button/Button';

export const Sidebar = () => {
    function name() {}
    return (
        <>
            <aside className={styles.aside}>
                <nav className={styles.nav}>
                    {navigationRoutes.map((e, index) => {
                        return (
                            <NavLink to={`${e.path}`} key={index} className={styles.link}>
                                {e.name}
                            </NavLink>
                        );
                    })}
                </nav>
                <div className={styles.wrapper__button}>
                    <Button label="Создать обьект" onClick={name} />
                </div>
            </aside>
        </>
    );
};
