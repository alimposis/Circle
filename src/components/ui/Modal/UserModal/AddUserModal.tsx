import Button from '../../Button/Button';
import { Modal } from '../Modal';
import { useGetAllUsersQuery, usePostUserMutation } from '../../../../store/api/api';
import { WrapperInputs } from './WrapperInputs/WrapperInputs';

import type { FormEvent } from 'react';
import type { ModalProps } from '../../../../shared/types/props';

import styles from './UserModal.module.scss';

export const AddUserModal = ({ toggleModal, state }: ModalProps) => {
    const { refetch } = useGetAllUsersQuery(null);
    const [postUser] = usePostUserMutation();

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = formData.get('name');
        const age = formData.get('age');
        const country = formData.get('country');

        if (typeof name === 'string' && typeof age === 'string' && typeof country === 'string') {
            try {
                await postUser({
                    name,
                    country,
                    years: Number(age),
                });
                toggleModal();
                refetch();
            } catch (error) {
                console.error('Ошибка при отправке пользователя:', error);
            }
        }
    };

    return (
        <Modal toggleModal={toggleModal} state={state}>
            <form className={styles.form} onSubmit={handleSubmit}>
                <h2>Добавить нового пользователя</h2>
                <main className={styles.main}>
                    <WrapperInputs />
                </main>
                <Button type="submit" label="Подтвердить" color="green" />
            </form>
        </Modal>
    );
};
