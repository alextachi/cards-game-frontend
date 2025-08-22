import type { RootState } from "@/app/store/store";
import type { Player } from "@/entities/player/model/types";


export const selectGameState = (state: RootState) => state.game;
export const selectGameStatus = (state: RootState) => state.game.status;
export const selectTrumpCard = (state: RootState) => state.game.trump;
export const selectTableCards = (state: RootState) => state.game.table;
export const selectDeckCount = (state: RootState) => state.game.deckCount;
export const selectGameID = (state: RootState) => state.game.gameId;
export const selectMyPlayer = (state: RootState) => {
    const playerSession = state.session.currentSession;
    if (!playerSession) throw new Error("Player not found");

    const p: Player = {
        id: playerSession.playerId,
        cardsCount: state.game.myCards.length,
        isCurrentTurn: state.game.defenderId === state.session.currentSession?.playerId,
        name: playerSession.name,
        order: state.game.myOrder
    };

    return p;
}
export const selectMyCards = (state: RootState) => state.game.myCards;
export const selectOpponents = (state: RootState) => state.game.opponents;
export const selectGameType = (state: RootState) => state.game.gameType;
export const selectCurrentTurnPlayerId = (state: RootState) => state.game.currentTurnPlayerId;
export const selectDefenderId = (state: RootState) => state.game.defenderId;
export const selectMoveStatus = (state: RootState) => state.game.moveStatus;

export const selectIsMyDefense = (state: RootState) => state.game.defenderId === state.session.currentSession?.playerId;
export const selectPassedPlayers = (state: RootState) => state.game.passedPlayers;