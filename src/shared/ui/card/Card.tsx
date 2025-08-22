import { getRankLabel, SuitIcon } from '@/entities/playing-card';
import type { Rank, Suit } from '@/entities/playing-card/model/types';
import clsx from 'clsx';
import React from 'react';
import './style.scss';

interface Props {
    className?: string;
    suit: Suit;
    rank: Rank;
    disabled?: boolean
    defending?: boolean
}

export const Card: React.FC<Props> = ({ className, suit, rank, disabled, defending }) => {
    const label = getRankLabel(rank);

    return (
        <div
            style={{ pointerEvents: disabled ? 'none' : 'all' }}
            className={clsx('playing-card playing-card--face-up', className, {
                'playing-card--defend': defending
            })}
        >
            {/* Верхний левый угол */}
            <div className="playing-card__corner-top">
                <span className="playing-card__rank">{label}</span>
                <SuitIcon suit={suit} size="small" />
            </div>

            {/* Центральная масть */}
            <div className='playing-card__center'>
                <SuitIcon suit={suit} size="large" />
            </div>

            {/* Нижний правый угол */}
            <div className='playing-card__corner-bottom'>
                <span className='playing-card__rank'>{label}</span>
                <SuitIcon suit={suit} size="small" />
            </div>
        </div>
    );
};