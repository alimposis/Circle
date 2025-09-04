import { Logo } from '../../ui/Logo/Logo';
import { AdaptiveMenu } from './AdaptiveMenu/AdaptiveMenu';

import styles from './Header.module.scss';

export const Header = () => {
    const className = `container ${styles.main} `;
    return (
        <>
            <header className={styles.header}>
                <main className={className}>
                    <Logo />
                    <AdaptiveMenu />
                </main>
            </header>
        </>
    );
};
