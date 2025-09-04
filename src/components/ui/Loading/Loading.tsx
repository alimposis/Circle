import loadingGif from '../../../assets/gifs/loading.gif';

import styles from './Loading.module.scss';

export const Loading = () => {
    return (
        <>
            <div className={styles.wrapper__loading}>
                <img src={loadingGif} alt="loading..." />
            </div>
        </>
    );
};
