import type { Card, Suit } from "@/entities/playing-card/model/types";

export type CardLocation = 'deck' | 'hand' | 'table' | 'discard';

export interface GameCardState {
    cardId: string;    
    isFaceDown: boolean;
    location: CardLocation;
    playerId?: string; 
}

export interface GamePlayerState {
    playerId: string;
    isAI: boolean;
    isCurrent: boolean;
    cardIds: string[];
}


export interface GameState {
    status: 'waiting' | 'playing' | 'finished';
    currentPlayerId: string | null;
    attackPlayerId: string | null;
    defendPlayerId: string | null;

    players: GamePlayerState[];
    cards: GameCardState[];

    // Карты
    deckLeft: number;
    discardPile: Card[];
    table: Card[];

    // Настройки игры
    trumpSuit: Suit | null;
    maxPlayers: number;
    gameMode: 'throw-in' | 'transfer';

    // Мета-информация
    moveHistory: Move[];
    winnerId: string | null;
}

export interface Move {
    playerId: string;
    action: 'attack' | 'defend' | 'take' | 'pass';
    cards: Card[];
    timestamp: number;
}