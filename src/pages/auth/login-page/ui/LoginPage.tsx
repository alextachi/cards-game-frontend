import React from 'react';
import styles from './LoginPage.module.scss';
import { LoginForm } from '@/features/auth';

interface Props {
    className?: string;
}

export const LoginPage: React.FC<Props> = ({ className }) => {
    return (
        <div className={styles['login-page']}>
            <div className={styles.content}>
                <LoginForm />
            </div>
        </div>
    );
};