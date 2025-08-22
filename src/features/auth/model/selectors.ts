import type { RootState } from "@/app/store/store";

export const selectCurrentSession = (state: RootState) => state.session.currentSession;
export const selectCurrentSessionPlayerId = (state: RootState) => state.session.currentSession?.playerId;
export const selectSessionToken = (state: RootState) => state.session.currentSession?.sessionToken;
export const selectIsAuthenticated = (state: RootState) => !!state.session.currentSession;
export const selectPlayerName = (state: RootState) => state.session.currentSession?.name;
export const selectSessionLoading = (state: RootState) => state.session.isLoading;
export const selectSessionError = (state: RootState) => state.session.error;
export const selectIsInitialized = (state: RootState) => state.session.isInitialized;