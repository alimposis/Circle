import { useGetAllUsersQuery, usePutUserMutation } from '../../../../store/api/api';
import Button from '../../Button/Button';
import { Modal } from '../Modal';
import { WrapperInputs } from './WrapperInputs/WrapperInputs';

import type { ModalProps } from '../../../../shared/types/props';
import type { FormEvent } from 'react';

import styles from './UserModal.module.scss';
interface IProps extends ModalProps {
    name: string;
    id: string;
}

export const EditedUserModal = ({ toggleModal, state, name, id }: IProps) => {
    const { refetch } = useGetAllUsersQuery(null);
    const [putUser] = usePutUserMutation();

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const editedName = formData.get('name');
        const editedAge = formData.get('age');
        const editedCountry = formData.get('country');

        if (
            typeof editedName === 'string' &&
            typeof editedAge === 'string' &&
            typeof editedCountry === 'string'
        ) {
            try {
                await putUser({
                    user: {
                        name: editedName,
                        country: editedCountry,
                        years: Number(editedAge),
                    },
                    userID: id,
                });
                await toggleModal();
                refetch();
            } catch (error) {
                console.error('Ошибка при отправке пользователя:', error);
            }
        }
    };

    return (
        <Modal toggleModal={toggleModal} state={state}>
            <form className={styles.form} onSubmit={handleSubmit}>
                <h2>Редактирование пользователя: {name}</h2>
                <main className={styles.main}>
                    <WrapperInputs />
                </main>
                <Button type="submit" label="Подтвердить" color="green" />
            </form>
        </Modal>
    );
};
