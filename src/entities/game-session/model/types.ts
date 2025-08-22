import type { Player } from "@/entities/player/model/types";
import type { Card } from "@/entities/playing-card/model/types";

export type TableCard = {
    attackingCard: Card;
    defendingCard?: Card;
};

export enum GameType {
    DurakTransfer = 0,
    DurakThrowIn = 1,
}

export type GameStatus = 'playing' | 'waiting_for_players' | 'game_over';

export enum MoveStatus {
    Attack = 0,
    Defense = 1,
    ThrowIn = 2,
}

export type GameState = {
    gameId: string;
    roomId: string;
    opponents: Player[];
    myOrder: number;
    myCards: Omit<Card, 'isFaceDown'>[];
    table: TableCard[];
    trump: Card; // Козырь
    deckCount: number; // Количество карт в колоде
    defenderId: string;
    status: GameStatus;
    gameType: GameType;
    moveStatus: MoveStatus;
    canTransfer: boolean;
    currentTurnPlayerId: string;
    passedPlayers: string[];
};

export interface AttackPayload {
    attackingCardId: string;
    defendingCard: Card;
}

export interface PlayerInfo {
    id: string;
    name: string;
    cardCount: number;
    order: number;
}

export interface MyHandData {
    id: string;
    suite: number;
    rank: number;
}

export interface ServerGameState {
    playerId: string;
    moveStatus: number;
    roomId: string;
    players: PlayerInfo[];
    cardsOnTable: TableCard[]
    trumpCard: Card;
    cardsInDeckCount: number;
    attackerName: string;
    attackerId: string;
    defenderName: string;
    defenderId: string;
    playerHand: Card[];
    sessionId: string;
    currentTurnPlayerId: string;
    gameType: GameType;
    status: number; // 0 - WaitingToStart, 1 - InProgress
}

export interface RoomCreateDto {
    roomName: string;
    gameType: GameType;
    maxPlayers?: number;
    isPrivate?: boolean;
}