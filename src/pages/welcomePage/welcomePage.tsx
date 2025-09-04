import { useNavigate } from 'react-router-dom';
import styles from './WelcomePage.module.scss';
import { Button } from '../../components/ui/Button/Button';

const WelcomePage: React.FC = () => {
    const navigate = useNavigate();
    function onClickNavigate() {
        navigate('/items');
    }
    return (
        <div className={styles.welcome_page}>
            <h1 className={styles.h1}>Добро пожаловать в MyApp!</h1>
            <p className={styles.p}>
                Здесь вы можете создавать, редактировать и удалять ваши элементы.
            </p>
            <Button onClick={onClickNavigate} label="Перейти к списку элементов" />
        </div>
    );
};

export default WelcomePage;
