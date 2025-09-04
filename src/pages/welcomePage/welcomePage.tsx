import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button/Button';

import styles from './WelcomePage.module.scss';

const WelcomePage: React.FC = () => {
    const navigate = useNavigate();
    function onClickNavigate() {
        navigate('/items');
    }
    return (
        <>
            <section className={styles.welcome_page}>
                <h1 className={styles.h1}>Добро пожаловать в MyApp!</h1>
                <p className={styles.p}>
                    Здесь вы можете создавать, редактировать и удалять ваши элементы.
                </p>
                <div className={styles.wrapper__button}>
                    <Button onClick={onClickNavigate} label="Перейти к списку элементов" />
                </div>
            </section>
        </>
    );
};

export default WelcomePage;
