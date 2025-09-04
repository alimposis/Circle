import styles from './Button.module.scss';

interface IProps {
    label: string;
    onClick: () => void;
    color?: 'blue' | 'green';
}

export const Button = ({ label, onClick, color = 'blue' }: IProps) => {
    const className = `${styles.button} ${styles[color]}`;
    return (
        <>
            <button onClick={() => onClick()} className={className}>
                {label}
            </button>
        </>
    );
};
