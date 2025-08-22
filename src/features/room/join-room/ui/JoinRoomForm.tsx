import React, { useState } from 'react';
import styles from './JoinRoomForm.module.scss';
import { Input } from '@/shared/ui/components/input';
import { Button } from '@/shared/ui/components/button';

export const JoinRoomForm: React.FC = () => {
    const [roomCode, setRoomCode] = useState('');

    const handleJoinRoom = () => {
        console.log(`Подключение к комнате: ${roomCode}`);
    };

    return (
        <div className={styles['join-room-form']}>

            <Input
                type="text"
                placeholder="Код комнаты"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value)}
            />


            <Button
                onClick={handleJoinRoom}
                disabled={!roomCode.trim()}
            >
                Подключиться
            </Button>
        </div>
    );
};