import { useAppDispatch, useAppSelector } from '@/app/store/store';
import { selectIsMyDefense, takeCards } from '@/entities/game-session';
import { Button } from '@/shared/ui/components/button';
import React from 'react';

interface Props {
    className?: string;
    onCardsTake?: () => void;
}

export const TakeCardsButton: React.FC<Props> = ({ className, onCardsTake }) => {
    const isMyDefense = useAppSelector(selectIsMyDefense);
    const dispatch = useAppDispatch();

    const handleTakeClick = () => {
        //dispatch(takeCards());
        onCardsTake?.();
    };

    if (!isMyDefense) return;

    return (
        <Button onClick={handleTakeClick}>
            Взять карты
        </Button>
    );
};