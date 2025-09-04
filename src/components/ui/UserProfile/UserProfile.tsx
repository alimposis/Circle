import type { IUser } from '../../../shared/types/user';
import { useDeleteUserMutation, useGetAllUsersQuery } from '../../../store/api/api';
import { UserActions } from './UserActions/UserActions';
import { UserInfo } from './UserInfo';

import styles from './UserProfile.module.scss';

export const UserProfile = ({ name, country, years, id }: IUser) => {
    const { refetch } = useGetAllUsersQuery(null);
    const [deleteUser] = useDeleteUserMutation();
    async function handleDelete() {
        try {
            await deleteUser(id!);
            refetch();
        } catch (error) {
            console.debug(error);
        }
    }
    return (
        <>
            <div className={styles.wrapper__user}>
                <UserInfo country={country} name={name} years={years} />
                <UserActions
                    country={country}
                    name={name}
                    years={years}
                    id={id!}
                    handleDelete={handleDelete}
                />
            </div>
        </>
    );
};
