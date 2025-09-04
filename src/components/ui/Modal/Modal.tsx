import { useEffect, useState } from 'react';
import type { ModalProps } from '../../../shared/types/props';
import closeSvg from './../../../assets/svgs/close.svg';

import styles from './Modal.module.scss';

export const Modal = ({ state, toggleModal, children }: ModalProps) => {
    const [timeLeft, setTimeLeft] = useState<number | null>(null);
    useEffect(() => {
        if (state) {
            setTimeLeft(null);
            const closeTimer = setTimeout(() => {
                toggleModal();
            }, 15000);

            const countdownTimer = setTimeout(() => {
                setTimeLeft(5);
                const interval = setInterval(() => {
                    setTimeLeft(prev => {
                        if (prev === 1) {
                            clearInterval(interval);
                            return 0;
                        }
                        return (prev || 0) - 1;
                    });
                }, 1000);
            }, 10000);

            return () => {
                clearTimeout(closeTimer);
                clearTimeout(countdownTimer);
            };
        }
    }, [state, toggleModal]);
    return (
        <>
            <div className="modalBackground" onClick={toggleModal} />
            <div className={styles.modal}>
                <button className={styles.wrapper__closeSVG} onClick={toggleModal}>
                    <img src={closeSvg} alt="" className={styles.closeSVG} />
                </button>
                {timeLeft && <p className={styles.p}>До закрытия: {timeLeft}s.</p>}
                {children}
            </div>
        </>
    );
};
