import styles from './WrapperInputs.module.scss';
export const WrapperInputs = () => {
    return (
        <>
            <div className={styles.wrapper__inputs}>
                <p className={styles.p}>Имя:</p>
                <p className={styles.p}>Год рождения:</p>
                <p className={styles.p}>Страна:</p>
            </div>
            <div className={styles.wrapper__inputs}>
                <input name="name" className="input" required placeholder="Пример: Ярослав" />
                <input name="age" className="input" required type="number" />
                <input name="country" className="input" required placeholder="Пример: Беларусь" />
            </div>
        </>
    );
};
