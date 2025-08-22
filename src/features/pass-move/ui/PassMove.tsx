import { useAppSelector } from '@/app/store/store';
import { selectCurrentTurnPlayerId, selectDefenderId, selectMyPlayer, selectPassedPlayers } from '@/entities/game-session';
import { Button } from '@/shared/ui/components/button';
import React from 'react';

interface Props {
    className?: string;
    onPassClicked?: () => void
}

export const PassMove: React.FC<Props> = ({ onPassClicked }) => {
    const passedPlayers = useAppSelector(selectPassedPlayers);
    const player = useAppSelector(selectMyPlayer);
    const currentTurnPlayerId = useAppSelector(selectCurrentTurnPlayerId);
    const defenderId = useAppSelector(selectDefenderId);

    const hasPassed = passedPlayers.includes(player.id);

    const isMyTurn = currentTurnPlayerId === player.id;
    const isMyDefense = defenderId === player.id;
    const isMyThrowIn = !isMyTurn && !isMyDefense;

    if (isMyThrowIn && !hasPassed) {
        return (
            <Button variant='secondary' onClick={onPassClicked}>
                Пас
            </Button>
        )
    }

    return null;
};