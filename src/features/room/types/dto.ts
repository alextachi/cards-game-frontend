export interface PlayerJoinedDto {
    playerId: string;
    playerName: string;
    room: {
        id: string;
        name: string;
        code: string;
        players: number;
        maxPlayers: number;
        ownerId: string;
    };
}

export interface PlayerLeftDto {
    playerId: string;
    playerName: string;
    remainingPlayersCount: number;
}

export interface GameStartedDto {
    room: {
        id: string;
        name: string;
        code: string;
        players: number;
        maxPlayers: number;
        ownerId: string;
    };
    startedAt: string;
}