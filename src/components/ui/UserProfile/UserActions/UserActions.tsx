import { useState } from 'react';
import Button from '../../Button/Button';
import { EditedUserModal } from '../../Modal/UserModal/EditedUserModal';

import styles from './UserActions.module.scss';

interface IProps {
    handleDelete: () => void;
    country: string;
    id: string;
    name: string;
    years: number;
}
export const UserActions = ({ handleDelete, id, name }: IProps) => {
    const [stateModal, setStateModal] = useState(false);
    return (
        <>
            <div className={styles.wrapper__button}>
                <Button
                    label="Редактировать"
                    color="green"
                    onClick={() => setStateModal(prev => !prev)}
                />
                <Button label="Удалить" color="red" onClick={handleDelete} />
            </div>
            {stateModal && (
                <EditedUserModal
                    state={stateModal}
                    id={id}
                    name={name}
                    toggleModal={() => setStateModal(prev => !prev)}
                />
            )}
        </>
    );
};
