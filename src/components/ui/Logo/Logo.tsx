import { Link } from 'react-router-dom';
import logoURL from '../../../assets/svgs/logo.svg';

import styles from './Logo.module.scss';

export const Logo = () => {
    console.debug(logoURL);
    return (
        <>
            <Link to={'/'} className={styles.wrapper__svg}>
                <img src={logoURL} alt="logo" className={styles.svg} />
            </Link>
        </>
    );
};
