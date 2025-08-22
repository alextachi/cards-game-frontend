import type { Room } from '@/entities/room';
import React from 'react';
import styles from './JoinRoomFeature.module.scss';

interface Props {
    room: Room;
    onJoin: () => void;
}

export const EnterRoom: React.FC<Props> = ({ room, onJoin, }) => {
    const isGameStarted = room.status === 1;
    const isRoomFull = room.players.length >= room.maxPlayers;

    let statusText;
    switch (room.status) {
        case 0: // Waiting
            statusText = 'Ожидание игроков';
            break;
        case 1: // InProgress
            statusText = 'Игра началась';
            break;
        case 2: // Completed
            statusText = 'Игра завершена';
            break;
        default:
            statusText = 'Неизвестный статус';
            break;
    }

    return (
        <div className={styles.roomWrap}>
            <div className={styles.joinRoom}>
                <div className={styles['joinRoom__info']}>
                    <h2 className={styles['joinRoom__name']}>{room.name}</h2>
                    <div className={styles['joinRoom__details']}>
                        <p className={styles['joinRoom__players']}>
                            Игроков: <span className={styles['joinRoom__count']}>{room.players.length}</span> / {room.maxPlayers}
                        </p>
                        <p className={styles['joinRoom__status']}>
                            Статус: <span className={styles['joinRoom__statusText']}>{statusText}</span>
                        </p>
                    </div>
                </div>
                <button
                    className={styles['joinRoom__button']}
                    onClick={onJoin}
                    disabled={isRoomFull || isGameStarted}
                >
                    {isRoomFull ? 'Комната заполнена' : (isGameStarted ? 'Игра началась' : 'Войти в комнату')}
                </button>
            </div>
        </div>
    );

};