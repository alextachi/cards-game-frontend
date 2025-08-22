import type { Player } from "@/entities/player/model/types";

export enum RoomStatus {
    Lobby,
    InProgress,
    Finished,
}

export interface Room {
    id: string;
    name: string;
    code: string;
    status: RoomStatus;
    maxPlayers: number;
    owner: Player;
    createdAt: string;
    players: Player[];
}

export interface RoomDto {
    id: string;
    name: string;
    code: string;
    playersCount: number;
    gameType: number;
    isPrivate: boolean
}

export interface RoomCreatedDto {
    room: Room;
}