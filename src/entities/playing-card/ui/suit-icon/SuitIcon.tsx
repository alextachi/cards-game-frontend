import clsx from 'clsx';
import type { Suit } from '../../model/types';
import './style.scss';
import { SUIT_COLORS, SUIT_SYMBOLS } from '../../model/constants';

interface SuitIconProps {
    suit: Suit;
    size?: 'small' | 'medium' | 'large';
    className?: string;
}

export const SuitIcon = ({ suit, size = 'medium', className = '' }: SuitIconProps) => {
    return (
        <span
            className={clsx('suit-icon', `suit-icon--${size}`, className)}
            style={{ color: SUIT_COLORS[suit] }}
        >
            {SUIT_SYMBOLS[suit]}
        </span>
    );
};