import { DraggableCard } from '@/entities/playing-card';
import type { CardProps } from '@/entities/playing-card/model/types';
import clsx from 'clsx';
import React from 'react';
import './style.scss';

interface Props {
    cards: CardProps[]
    className?: string;
}

export const PlayerDeck: React.FC<Props> = ({ className, cards }) => {
    return (
        <div className={clsx('player-deck', className)}>
            {cards.map((card, index) => (
                <div
                    className="card-wrapper"
                    key={index}
                    style={{
                        transform: `rotate(${(index - (cards.length - 1) / 2) * 2}deg) translateY(${-index * 2}px)`
                    }}
                >
                    <DraggableCard
                        id={card.id}
                        rank={card.rank}
                        suit={card.suit}
                    />
                </div>
            ))}
        </div>
    );
};