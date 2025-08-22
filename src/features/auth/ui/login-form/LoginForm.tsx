import { useAppDispatch, useAppSelector } from '@/app/store/store';
import React, { useState } from 'react';
import { selectSessionError, selectSessionLoading } from '../../model/selectors';
import { login } from '../../model/thunks';
import { Button } from '@/shared/ui/components/button'
import styles from './LoginForm.module.scss';
import { Input } from '@/shared/ui/components/input';

interface Props {
    className?: string;
}

export const LoginForm: React.FC<Props> = ({ className }) => {
    const [playerName, setPlayerName] = useState('');
    const dispatch = useAppDispatch();
    const isLoading = useAppSelector(selectSessionLoading);
    const error = useAppSelector(selectSessionError);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (playerName.trim()) {
            try {
                await dispatch(login(playerName.trim())).unwrap();
            } catch (err) {
                
            }
        }
    };

    return (
        <div className={`${styles['login-form']} ${className || ''}`}>
            <h2 className={styles['login-form__title']}>Добро пожаловать</h2>
            <p className={styles['login-form__subtitle']}>Введите имя, чтобы начать</p>
            <form onSubmit={handleSubmit} className={styles['login-form__form']}>
                <Input
                    type="text"
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="Ваше имя"
                    disabled={isLoading}
                    maxLength={20}
                />
                <Button
                    type="submit"
                    //className={styles['login-form__button']}
                    disabled={isLoading || !playerName.trim()}
                >
                    {isLoading ? 'Вход...' : 'Играть'}
                </Button>
                {error && <div className={styles['login-form__error']}>{error}</div>}
            </form>
        </div>
    );
};