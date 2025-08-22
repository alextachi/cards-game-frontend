import React from 'react';
import { DndContext, KeyboardSensor, PointerSensor, rectIntersection, useSensor, useSensors } from '@dnd-kit/core';
import { sortableKeyboardCoordinates, } from '@dnd-kit/sortable';
import { useGameTable } from '../lib/use-game-table';
import { PlayerDeck } from '@/features/player-deck';
import { OpponentPlayer } from '@/features/player';
import { DropZone } from '@/features/drop-zone';
import { getPlayerPosition } from '@/shared/lib';
import clsx from 'clsx';
import './style.scss'
import { TakeCardsButton } from '@/features/take-cards';
import { PassMove } from '@/features/pass-move';
import { UserProfile } from '@/features/auth';
import { Deck } from '@/shared/ui/deck';
import type { Room } from '@/entities/room';
import { Button } from '@/shared/ui/components/button';
import { Separator } from '@/shared/ui/components/separator';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/app/store/store';
import { selectGameStatus } from '@/entities/game-session';

interface Props {
    className?: string;
    room: Room;
    onClickStart: () => void
}

export const GameTable: React.FC<Props> = ({ className, room, onClickStart }) => {
    const { player, cards, tableCards, players, deckCount, trumpCard, handleDragEnd, handleTakeCards, handlePass } = useGameTable();
    const gameStatus = useAppSelector(selectGameStatus)
    console.log('table info', cards, tableCards, players, room.status, gameStatus)

    const navigate = useNavigate();


    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    return (
        <div className={clsx('game-table', className)}>
            <div className='game-table__header'>
                <div className='flex items-center gap-x-4'>
                    <div className='game-table__room-name'>Комната: {room.name}</div>
                    <Separator orientation='vertical' />
                    <div className='game-table__room-name'>Игроки: {room.players.length} / {room.maxPlayers}</div>

                    {gameStatus !== 'playing' && (
                        <Button disabled={room.players.length <= 1} onClick={onClickStart}>Начать игру</Button>
                    )}
                </div>


                <div className='game-table__header-actions flex gap-x-4'>
                    <Button variant='destructive' onClick={() => navigate('/rooms')}>Покинуть комнату</Button>
                    <Separator orientation="vertical" />
                    <UserProfile />
                </div>
            </div>

            <DndContext
                sensors={sensors}
                collisionDetection={rectIntersection}
                onDragEnd={handleDragEnd}
            >
                {players.map((opponent) => {
                    const position = getPlayerPosition(opponent, [...players, player], player.id);

                    return (
                        <OpponentPlayer
                            key={opponent.id}
                            position={position as any}
                            name={opponent.name}
                            cardsCount={opponent.cardsCount}
                            order={opponent.order}
                        />
                    )
                })}


                <DropZone cards={tableCards} />


                <PlayerDeck cards={cards} />
            </DndContext>

            <div className='game-table__user-actions flex gap-x-4'>
                <TakeCardsButton onCardsTake={handleTakeCards} />
                <PassMove onPassClicked={handlePass} />
            </div>

            {deckCount > 0 && (
                <div className='game-table__deck'>
                    <Deck
                        trumpCard={{ suit: trumpCard.suit, rank: trumpCard.rank }}
                        count={deckCount}
                    />
                </div>
            )}
        </div>
    );
};