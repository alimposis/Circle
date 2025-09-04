import type { ReactNode } from 'react';

import { Footer } from './Footer/Footer';
import { Header } from './Header/Header';
import { Sidebar } from './Sidebar/Sidebar';

import styles from './Layout.module.scss';

interface IProps {
    children: ReactNode;
}

export const Layout = ({ children }: IProps) => {
    return (
        <>
            <div className={styles.wrapper}>
                <Header />
                <main className={`container ${styles.container}`}>
                    <Sidebar />
                    {children}
                </main>
                <Footer />
            </div>
        </>
    );
};
