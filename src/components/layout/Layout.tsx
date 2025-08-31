import type { ReactNode } from 'react';

import { Footer } from './Footer/Footer';
import { Header } from './Header/Header';
import { Sidebar } from './Sidebar/Sidebar';

interface IProps {
    children: ReactNode;
}

export const Layout = ({ children }: IProps) => {
    return (
        <>
            <Header />
            <div>
                <Sidebar />
                {children}
            </div>
            <Footer />
        </>
    );
};
