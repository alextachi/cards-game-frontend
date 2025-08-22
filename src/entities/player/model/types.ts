export interface Player {
    id: string;
    name: string;
    order: number;
    cardsCount: number;
    isCurrentTurn: boolean;
}