export interface PlayerSession {
    playerId: string;
    name: string;
    sessionToken: string;
    expiresAt: string;
}

export interface CreateSessionRequest {
    playerName: string;
}

export interface SessionState {
    currentSession: PlayerSession | null;
    isLoading: boolean;
    error: string | null;
    isInitialized: boolean;
}