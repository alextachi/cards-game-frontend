import React from 'react';
import styles from './RoomsWindow.module.scss';
import { RoomsList } from '@/features/room/rooms-list';
import { CreateRoomForm } from '@/features/room/create-room';
import { JoinRoomForm } from '@/features/room/join-room';

interface Props {
    className?: string;
}

export const RoomsWindow: React.FC<Props> = ({ className }) => {
    return (
        <div className={styles['rooms-window']}>
            <div className={styles['rooms-window__left']}>
                <RoomsList />
            </div>
            <div className={styles['rooms-window__right']}>
                <h3 className={styles['rooms-window__title']}>Создать или подключиться</h3>
                <CreateRoomForm />
                <div className={styles['rooms-window__divider']} />
                <JoinRoomForm />
            </div>
        </div>

    );
};