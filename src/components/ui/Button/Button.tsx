import React from 'react';

import styles from './Button.module.scss';

interface IProps {
    type?: 'button' | 'submit' | 'reset' | undefined;
    label: string;
    onClick?: () => void;
    color?: 'blue' | 'green' | 'red';
}

const Button = React.memo(({ type, label, onClick, color = 'blue' }: IProps) => {
    const className = `${styles.button} ${styles[color]}`;
    return (
        <>
            <button
                type={type ? type : 'button'}
                onClick={onClick ? () => onClick() : undefined}
                className={className}
            >
                {label}
            </button>
        </>
    );
});
export default Button;
