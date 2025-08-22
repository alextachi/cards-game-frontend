import clsx from 'clsx';
import React from 'react';
import '../styles/opponent-player.scss'

interface Props {
    name: string;
    position: 'top' | 'left' | 'right';
    cardsCount: number;
    order: number;
}

export const OpponentPlayer: React.FC<Props> = ({ name, cardsCount, position }) => {
    return (
        <div className={clsx('opponent-player', `opponent-player--${position}`, `p-${name}`)}>
            <div className="opponent-player__avatar"></div>
            <div className="opponent-player__name">{name}</div>
            <div className="opponent-player__deck">
                {cardsCount} карт
            </div>
        </div>
    );
};