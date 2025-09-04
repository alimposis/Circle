import { NavigationMenu } from '../../../ui/NavigationMenu/NavigationMenu';
import menuSvg from '../../../../assets/svgs/menu.svg';
import closeSvg from '../../../../assets/svgs/close.svg';
import { AddUserModal } from '../../../ui/Modal/UserModal/AddUserModal';
import Button from '../../../ui/Button/Button';

import { useState } from 'react';

import styles from './Adaptive.module.scss';

export const AdaptiveMenu = () => {
    const [state, setState] = useState(false);
    const [stateModal, setStateModal] = useState(false);

    return (
        <>
            <button onClick={() => setState(pref => !pref)} className={styles.button}>
                <img src={menuSvg} className={styles.img} />
            </button>
            {state && (
                <>
                    <div className="modalBackground" onClick={() => setState(pref => !pref)} />
                    <div className={styles.adaptive__menu}>
                        <button
                            className={styles.wrapper__closeSVG}
                            onClick={() => setState(pref => !pref)}
                        >
                            <img src={closeSvg} className={styles.closeSVG} />
                        </button>
                        <main className={styles.main}>
                            <NavigationMenu />
                            <div className={styles.wrapper__button}>
                                <Button
                                    label="Создать элемент"
                                    onClick={() => {
                                        setState(pref => !pref);
                                        setStateModal(pref => !pref);
                                    }}
                                />
                            </div>
                        </main>
                    </div>
                </>
            )}
            {stateModal && (
                <AddUserModal toggleModal={() => setStateModal(prev => !prev)} state={stateModal} />
            )}
        </>
    );
};
