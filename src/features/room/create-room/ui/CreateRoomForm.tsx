import { useState } from 'react';
import styles from './CreateRoomForm.module.scss';
import { useCreateRoomMutation } from '../../api';
import { useNavigate } from 'react-router-dom';
import type { RoomCreatedDto } from '@/entities/room';
import { GameType } from '@/entities/game-session/model/types';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/shared/ui/components/select';
import { Input } from '@/shared/ui/components/input';
import { Button } from '@/shared/ui/components/button';

export const CreateRoomForm: React.FC = () => {
    const [roomName, setRoomName] = useState('');
    const [gameType, setGameType] = useState<GameType>(GameType.DurakThrowIn);

    const [createRoom, { isLoading }] = useCreateRoomMutation();
    const [isPrivate, setIsPrivate] = useState(false);
    const navigate = useNavigate();

    const handleCreateRoom = async () => {
        if (!roomName.trim()) return;

        try {
            await createRoom({
                roomData: {
                    roomName,
                    gameType,
                    maxPlayers: 4,
                    isPrivate
                },
                onSuccess: (data: RoomCreatedDto) => {
                    navigate(`/game?room=${data.room.id}`);
                },
                onError: (error) => {
                    console.error('Failed to create room:', error);
                }
            }).unwrap();
        } catch (error) {
            console.error('Failed to create room:', error);
        }
    };

    return (
        <div className={styles['create-room-form']}>
            <Select
                value={gameType.toString()}
                onValueChange={(value) => setGameType(Number(value))}
            >
                <SelectTrigger className="w-[100%]">
                    <SelectValue placeholder="Выберите тип игры" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Игра</SelectLabel>
                        <SelectItem value={GameType.DurakThrowIn.toString()}>Дурак (Подкидной)</SelectItem>
                        {/* <SelectItem value={GameType.DurakTransfer.toString()}>Дурак (Переводной)</SelectItem> */}
                    </SelectGroup>
                </SelectContent>
            </Select>

            {/* <Select
                value={isPrivate.toString()}
                onValueChange={(value) => setIsPrivate(value == 'true')}
            >
                <SelectTrigger className="w-[100%]">
                    <SelectValue placeholder="Приватность" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Приватность</SelectLabel>
                        <SelectItem value={'true'}>Частное лобби</SelectItem>
                        <SelectItem value={'false'}>Открытая игра</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select> */}

            <Input
                type="text"
                placeholder="Название комнаты"
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
            />

            <Button
                onClick={handleCreateRoom}
                disabled={!roomName.trim() || isLoading}
            >
                Создать {isLoading ? ' (Загрузка...)' : ''}
            </Button>
        </div>
    );
};
