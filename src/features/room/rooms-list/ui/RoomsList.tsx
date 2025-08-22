import React from 'react';
import styles from './style.module.scss'
import { useGetRoomsQuery } from '../../api';
import { Button } from '@/shared/ui/components/button';
import { LockKeyhole, RefreshCw, Swords } from 'lucide-react';
import { RoomAuthDialog } from '@/features/room/room-auth';
import { useRoomAuthModal } from '@/features/room/room-auth/lib/use-room-auth-modal';
import { useNavigate } from 'react-router-dom';

interface Props {
    className?: string;
}

export const RoomsList: React.FC<Props> = ({ className }) => {
    const { isLoading, error, refetch, data: rooms } = useGetRoomsQuery(undefined, {
        pollingInterval: 5000,
    });

    const { openAuthModal } = useRoomAuthModal();

    const navigate = useNavigate();

    if (isLoading) {
        return (
            <div className={styles['rooms-list']}>
                <h3 className={styles['rooms-list__title']}>Доступные комнаты</h3>
                <div className={styles['rooms-list__loading']}>Загрузка...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles['rooms-list']}>
                <h3 className={styles['rooms-list__title']}>Доступные комнаты</h3>
                <div className={styles['rooms-list__error']}>
                    Ошибка загрузки комнат
                    <button
                        onClick={refetch}
                        className={styles['rooms-list__retry']}
                    >
                        Попробовать снова
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={styles['rooms-list']}>
            <div className='flex items-center gap-x-2 mb-4'>
                <h3 className={styles['rooms-list__title']}>Доступные комнаты</h3>
                <Button
                    onClick={refetch}
                    title="Обновить список"

                >
                    <RefreshCw />
                </Button>
            </div>

            {rooms && rooms.length > 0 ? (
                <ul className={styles['rooms-list__items']}>
                    {rooms.map(room => (
                        <li key={room.id} className={styles['rooms-list__item']}>
                            <div className='flex items-center'>
                                <div className='flex items-center gap-x-1'>
                                    {room.isPrivate && (
                                        <div><LockKeyhole className='h-3 w-3' /></div>
                                    )}
                                    <small className="text-sm leading-none font-medium">{room.name}</small>
                                </div>

                                <span className={styles['rooms-list__players']}>
                                    ({room.playersCount}/4)
                                </span>
                            </div>

                            {room.isPrivate
                                ? (
                                    <Button title='Подключиться' onClick={() => openAuthModal(room)}>
                                        <Swords />
                                    </Button>
                                )
                                : (
                                    <Button title='Подключиться' onClick={() => navigate(`/game?room=${room.id}`)}>
                                        <Swords />
                                    </Button>
                                )
                            }
                        </li>
                    ))}
                </ul>
            ) : (
                <div className={styles['rooms-list__empty']}>Нет доступных комнат</div>
            )}

            <RoomAuthDialog />
        </div>
    );
};