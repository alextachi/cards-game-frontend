import { useAppDispatch, useAppSelector } from '@/app/store/store';
import React from 'react';
import { selectCurrentSession, selectPlayerName } from '../../model/selectors';
import { logout } from '../../model/thunks';
import styles from './UserProfile.module.scss';
import { Button } from '@/shared/ui/components/button';
import { LogOut } from 'lucide-react';

interface Props {
    className?: string;
}

export const UserProfile: React.FC<Props> = ({ className }) => {
    const dispatch = useAppDispatch();
    const playerName = useAppSelector(selectPlayerName);
    const session = useAppSelector(selectCurrentSession);

    const handleLogout = () => {
        dispatch(logout());
    };

    if (!session) return null;


    return (
        <div className='inline-flex items-center gap-x-2'>
            <span className={styles.userLabel}>Привет, {playerName}!</span>
            <Button variant='destructive' onClick={handleLogout}>
                <span style={{ verticalAlign: 'middle' }}>Выйти</span>
                <LogOut />
            </Button>
        </div>
    )
};