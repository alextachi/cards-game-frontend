export enum Suit {
    Hearts = 0,    // Червы
    Diamonds = 1, // Бубны
    Clubs = 2,      // Трефы
    Spades = 3     // Пики
}

export enum Rank {
    Ace = 0,
    Two = 1,
    Three = 2,
    Four = 3,
    Five = 4,
    Six = 5,
    Seven = 6,
    Eight = 7,
    Nine = 8,
    Ten = 9,
    Jack = 10,
    Queen = 11,
    King = 12
}

export interface Card {
    id: string;
    suit: Suit;
    rank: Rank;
    isFaceDown?: boolean;
}

export interface CardProps extends Card {
    className?: string;
}