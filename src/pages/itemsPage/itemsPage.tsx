import { Loading } from '../../components/ui/Loading/Loading';
import { UserProfile } from '../../components/ui/UserProfile/UserProfile';
import { useGetAllUsersQuery } from '../../store/api/api';

import styles from './itemsPage.module.scss';

function ItemsPage() {
    const { data, isLoading } = useGetAllUsersQuery(null);
    return (
        <>
            <section>
                {isLoading && (
                    <>
                        <Loading />
                    </>
                )}
                {data && (
                    <>
                        <div className={styles.wrapper__users}>
                            {data.map(e => (
                                <UserProfile
                                    id={e.id}
                                    country={e.country}
                                    name={e.name}
                                    years={e.years}
                                    key={e.id!}
                                />
                            ))}
                        </div>
                    </>
                )}
            </section>
        </>
    );
}

export default ItemsPage;
