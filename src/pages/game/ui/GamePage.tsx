import { useAppDispatch, useAppSelector } from '@/app/store/store';
import { setFullGameState } from '@/entities/game-session';
import type { Room } from '@/entities/room';
import { selectCurrentSessionPlayerId } from '@/features/auth';
import { selectRoomHubStatus } from '@/features/hub';
import { roomHubService } from '@/features/room';
import { EnterRoom } from '@/features/room/enter-room';
import type { PlayerJoinedDto } from '@/features/room/types/dto';
import { GameTable } from '@/widgets/game-table';
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface Props {
    className?: string;
}

export const GamePage: React.FC<Props> = ({ className }) => {
    const location = useLocation();
    const query = new URLSearchParams(location.search);
    const roomId = query.get('room');
    const dispatch = useAppDispatch();

    const currentPlayerId = useAppSelector(selectCurrentSessionPlayerId)

    const hubStatus = useAppSelector(selectRoomHubStatus);
    const [room, setRoom] = useState<Room | null>(null);
    const [validationError, setValidationError] = useState<string | null>(null);

    useEffect(() => {
        if (hubStatus !== 'connected') return;

        const handleValidation = async () => {
            if (!roomId) {
                setValidationError('Room ID is missing in the URL.');
                return;
            }

            try {
                const result = await roomHubService.validateRoom(roomId);

                if (result.success) {
                    console.log('Room validated successfully:', result.room);
                    setRoom(result.room);
                    setValidationError(null);

                    if (!result.isAlreadyInRoom) {
                        console.log("Please click 'Join Room' to enter.");
                    }
                } else {
                    console.error('Room validation failed:', result.error);
                    setValidationError(result.error);
                }
            } catch (error) {
                console.error('Error during room validation:', error);
                setValidationError('Failed to connect to the server for room validation.');
            }
        };

        const handlePlayerJoin = (data: PlayerJoinedDto) => {
            setRoom(prev => {
                if (!prev) return {
                    code: data.room.code,
                    createdAt: '',
                    id: data.room.id,
                    maxPlayers: data.room.maxPlayers,
                    name: data.room.name,
                    players: data.room.players,
                } as any;

                return {
                    ...prev,
                    players: data.room.players
                };
            })
        }

        const handleRecieveGameState = (game: any) => {
            console.log(game);
            dispatch(setFullGameState(game));
        }

        handleValidation();

        roomHubService.onPlayerJoined(handlePlayerJoin);
        roomHubService.onReceiveGameState(handleRecieveGameState);

        return () => {
            roomHubService.off('PlayerJoined', handlePlayerJoin);
            roomHubService.off('ReceiveGameState', handleRecieveGameState);
        }
    }, [hubStatus, roomId]);

    const handleJoinRoom = async () => {
        if (!roomId || !room) return;

        try {
            const success = await roomHubService.joinRoom(room.code);
            if (success) {
                console.log('Joined room successfully!');
            } else {
                console.error('Failed to join room.');
            }
        } catch (error) {
            console.error('Error joining room:', error);
        }
    };

    if (validationError) {
        return <div>Ошибка: {validationError}</div>;
    }

    if (!room) {
        return <div>Загрузка...</div>;
    }

    const handleGameStart = async () => {
        if (room?.code) {
            try {
                const data = await roomHubService.startGame(room?.code);
                console.log('start', data);
            } catch (e) {
                console.log(e);
            }
        }
    }

    const showJoinButton = room.players.some(p => p.id === currentPlayerId);

    return (
        <div>
            {showJoinButton ? (
                <GameTable
                    room={room}
                    onClickStart={handleGameStart}
                />
            ) : (
                <>
                    <EnterRoom
                        room={room}
                        onJoin={handleJoinRoom}
                    />
                </>
            )}
        </div>
    );
};