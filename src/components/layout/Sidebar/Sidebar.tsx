import { useState } from 'react';
import Button from '../../ui/Button/Button';
import { NavigationMenu } from '../../ui/NavigationMenu/NavigationMenu';
import { AddUserModal } from '../../ui/Modal/UserModal/AddUserModal';

import styles from './Sidebar.module.scss';

export const Sidebar = () => {
    const [stateModal, setStateModal] = useState(false);
    return (
        <>
            <aside className={styles.aside}>
                <NavigationMenu />
                <div className={styles.wrapper__button}>
                    <Button label="Создать обьект" onClick={() => setStateModal(prev => !prev)} />
                </div>
            </aside>
            {stateModal && (
                <AddUserModal state={stateModal} toggleModal={() => setStateModal(prev => !prev)} />
            )}
        </>
    );
};
