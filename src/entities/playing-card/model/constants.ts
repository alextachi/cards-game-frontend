import { Suit } from './types';

export const SUIT_COLORS: Record<Suit, string> = {
    [Suit.Hearts]: '#ff0000',    // Красный
    [Suit.Diamonds]: '#ff0000',   // Красный
    [Suit.Clubs]: '#000000',      // Чёрный
    [Suit.Spades]: '#000000'      // Чёрный
};

export const SUIT_SYMBOLS: Record<Suit, string> = {
    [Suit.Hearts]: '♥',
    [Suit.Diamonds]: '♦',
    [Suit.Clubs]: '♣',
    [Suit.Spades]: '♠'
};
