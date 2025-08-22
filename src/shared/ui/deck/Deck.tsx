import React from 'react';
import './Deck.scss';
import type { Rank, Suit } from '@/entities/playing-card/model/types';
import { Card } from '../card';
import clsx from 'clsx';

interface DeckProps {
    count: number;
    trumpCard: {
        suit: Suit;
        rank: Rank;
    };
}

export const Deck: React.FC<DeckProps> = ({ count, trumpCard }) => {
    const cards = Array.from({ length: Math.min(count, 10) });

    return (
        <div className="deck">
            {/* Козырь */}
            <div className="deck__trump-card">
                <Card suit={trumpCard.suit} rank={trumpCard.rank} />
            </div>

            {/* Стопка карт */}
            {cards.map((_, index) => (
                <div
                    key={index}
                    className={clsx('playing-card', 'playing-card--face-down', 'deck__card', {
                        'deck__card--shifted': count > 10,
                    })}
                    style={{
                        transform: `translate(${index * -1}px, ${index * -1}px) rotate(90deg)`,
                        opacity: 1 - index * 0.05,
                        zIndex: cards.length - index,
                    }}
                >
                    <div className="playing-card__back" />
                </div>
            ))}

            {/* Кол-во карт */}
            <span className="deck__count">{count}</span>
        </div>
    );
};
