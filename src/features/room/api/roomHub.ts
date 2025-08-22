import { BaseHubService } from "@/shared/api";
import type { GameStartedDto, PlayerJoinedDto, PlayerLeftDto, } from "../types/dto";
import type { RoomCreatedDto } from "@/entities/room";
import type { GameType } from "@/entities/game-session/model/types";

class RoomHubService extends BaseHubService {
    constructor() {
        super('room');
    }

    public async createRoom(roomName: string, gameType: GameType, maxPlayers: number = 4, isPrivate: boolean = false) {
        return this.ensureConnection().invoke('CreateRoom', roomName, gameType, maxPlayers, isPrivate);
    }

    public async joinRoom(roomCode: string) {
        return this.ensureConnection().invoke('JoinRoom', roomCode);
    }

    public async leaveRoom(roomCode: string) {
        return this.ensureConnection().invoke('LeaveRoom', roomCode);
    }

    public async startGame(roomCode: string) {
        return this.ensureConnection().invoke('StartGame', roomCode);
    }

    public async validateRoom(roomId: string | null) {
        return this.ensureConnection().invoke('ValidateRoom', roomId);
    }

    public async placeCard(roomId: string, cardId: string) {
        console.log('Placing card', cardId)
        const data = { cardId };
        return this.ensureConnection().invoke('PlaceCard', roomId, data);
    }

    public async attackCard(roomId: string, attackingCardId: string, defendingCardId: string) {
        const data = { attackingCardId, defendingCardId };
        return this.ensureConnection().invoke('AttackCard', roomId, data);
    }

    public async throwIn(roomId: string, cardId: string) {
        console.log('Throwing in card', cardId);
        const data = { cardId };
        return this.ensureConnection().invoke('ThrowIn', roomId, data);
    }

    public async takeCards(roomId: string) {
        return this.ensureConnection().invoke('TakeCards', roomId);
    }

    public async passMove(roomId: string) {
        return this.ensureConnection().invoke('PassMove', roomId);
    }

    public async transferAttack(roomId: string, cardId: string) {
        const data = { cardId };
        return this.ensureConnection().invoke('TransferAttack', roomId, data);
    }

    public onRoomCreated(callback: (data: RoomCreatedDto) => void) {
        this.ensureConnection().on('RoomCreated', callback);
    }

    public onPlayerJoined(callback: (data: PlayerJoinedDto) => void) {
        this.ensureConnection().on('PlayerJoined', callback);
    }

    public onPlayerLeft(callback: (data: PlayerLeftDto) => void) {
        this.ensureConnection().on('PlayerLeft', callback);
    }

    public onGameStarted(callback: (data: GameStartedDto) => void) {
        this.ensureConnection().on('GameStarted', callback);
    }

    public onReceiveGameState(callback: (state: any) => void) {
        this.ensureConnection().on('ReceiveGameState', callback);
    }

    public onReceiveError(callback: (message: string) => void) {
        this.ensureConnection().on('ReceiveError', callback);
    }
}

export const roomHubService = new RoomHubService();