import type { Player } from "@/entities/player/model/types";
import type { Card, Suit } from "@/entities/playing-card/model/types";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { GameState } from "./types";

const initialState: GameState = {
    status: 'waiting',
    currentPlayerId: null,
    attackPlayerId: null,
    defendPlayerId: null,
    players: [],
    deckLeft: 52,
    discardPile: [],
    table: [],
    trumpSuit: null,
    maxPlayers: 6,
    gameMode: 'throw-in',
    moveHistory: [],
    winnerId: null,
    cards: [],
};

export const gameSlice = createSlice({
    name: 'game',
    initialState,
    reducers: {
        // Инициализация игры
        initializeGame: (state, action: PayloadAction<{ players: Player[]; trumpSuit: Suit }>) => {
            state.status = 'playing';
            state.trumpSuit = action.payload.trumpSuit;
        },

        // Раздача карт
        dealCards: (state) => {
            
        },

        // Ход игрока (атака)
        attack: (state, action: PayloadAction<{ playerId: string; cards: Card[] }>) => {
        },

        // Отбитие карт
        defend: (state, action: PayloadAction<{ playerId: string; defendingCards: Card[]; attackingCards: Card[] }>) => {
            
        },

        // Взять карты
        takeCards: (state, action: PayloadAction<{ playerId: string }>) => {
            
        },

        // Подкинуть карты
        throwCards: (state, action: PayloadAction<{ playerId: string; cards: Card[] }>) => {
            
        },

        // Завершение хода
        completeTurn: (state) => {
        },

        // Конец игры
        endGame: (state, action: PayloadAction<{ winnerId: string }>) => {
            state.status = 'finished';
            state.winnerId = action.payload.winnerId;
        },

        // Сброс игры
        resetGame: () => initialState,
    },
});

export const gameReducer = gameSlice.reducer;
export const { attack, completeTurn, dealCards, defend, endGame, initializeGame, resetGame, takeCards, throwCards } = gameSlice.actions;