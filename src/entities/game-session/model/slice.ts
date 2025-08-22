import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { GameType, MoveStatus, type AttackPayload, type GameState, type ServerGameState } from "./types";
import { type Card } from "@/entities/playing-card/model/types";
import type { Player } from "@/entities/player/model/types";
import { mapRank, mapSuit } from "@/entities/playing-card";

const initialState: GameState = {
    gameId: '',
    roomId: '',
    passedPlayers: [],
    opponents: [],
    myOrder: 0,
    myCards: [],
    table: [],
    trump: {} as any,
    deckCount: 0,
    status: 'waiting_for_players',
    canTransfer: false,
    gameType: GameType.DurakThrowIn,
    currentTurnPlayerId: '3',
    defenderId: '1',
    moveStatus: MoveStatus.Attack,
}

const slice = createSlice({
    name: 'gameStateSlice',
    initialState: initialState,
    reducers: {
        setMyCards: (state, actions: PayloadAction<Card[]>) => {
            state.myCards = actions.payload;
        },
        addCardToTable: (state, actions: PayloadAction<Card>) => {
            state.table.push({ attackingCard: actions.payload });
        },
        attackCard: (state, actions: PayloadAction<AttackPayload>) => {
            const pairToDefend = state.table.find(
                (pair) => pair.attackingCard.id === actions.payload.attackingCardId
            );
            if (pairToDefend) {
                pairToDefend.defendingCard = actions.payload.defendingCard;
            }
        },
        setMoveStatus: (state, action: PayloadAction<MoveStatus>) => {
            state.moveStatus = action.payload;
        },
        startAttack: (state, action: PayloadAction<{ currentAttackerId: string; defenderId: string }>) => {
            state.currentTurnPlayerId = action.payload.currentAttackerId;
            state.defenderId = action.payload.defenderId;
            state.moveStatus = MoveStatus.Attack;
            state.table = [];
        },
        transferAttack: (state, action: PayloadAction<{ newAttackingCard: Card, newDefenderId: string }>) => {
            state.table.push({ attackingCard: action.payload.newAttackingCard });
            state.defenderId = action.payload.newDefenderId;
        },
        takeCards: (state) => {
            const takenCards = state.table.flatMap(pair => [
                pair.attackingCard,
                pair.defendingCard,
            ].filter(Boolean) as Card[]);

            state.myCards.push(...takenCards);
            state.table = [];
            state.moveStatus = MoveStatus.Attack;
        },
        playerPass: (state, action: PayloadAction<{ playerId: string }>) => {

        },

        setFullGameState: (state, action: PayloadAction<ServerGameState>) => {
            try {
                const serverState = action.payload;
                const myPlayerId = serverState.playerId;
                state.gameId = serverState.sessionId;
                state.roomId = serverState.roomId;
                state.deckCount = serverState.cardsInDeckCount;
                state.trump = {
                    ...serverState.trumpCard,
                    suit: mapSuit(serverState.trumpCard.suit),
                    rank: mapRank(serverState.trumpCard.rank),
                };

                state.moveStatus = serverState.moveStatus

                state.table = serverState.cardsOnTable;
                state.currentTurnPlayerId = serverState.currentTurnPlayerId;
                state.defenderId = serverState.defenderId;
                state.status = serverState.status === 1 ? 'playing' : 'waiting_for_players'; // Маппинг статуса
                state.gameType = serverState.gameType

                state.myCards = serverState.playerHand.map(card => ({
                    ...card,
                    rank: mapRank(card.rank),
                    suit: mapSuit(card.suit),
                }));

                const myPlayer = serverState.players.find(p => p.id === myPlayerId);
                if (myPlayer) {
                    state.myOrder = myPlayer.order;
                }

                state.opponents = serverState.players.filter(p => p.id !== myPlayerId).map(p => {
                    const data: Player = {
                        id: p.id,
                        cardsCount: p.cardCount,
                        name: p.name,
                        order: p.order,
                        isCurrentTurn: p.id === serverState.currentTurnPlayerId,
                    }
                    return data;
                })

            } catch (err) {
                console.log(err);
            }
        },
    }
})

export const gameStateReducer = slice.reducer;
export const {
    setMyCards,
    addCardToTable,
    attackCard,
    setMoveStatus,
    startAttack,
    transferAttack,
    takeCards,
    playerPass,
    setFullGameState,
} = slice.actions;