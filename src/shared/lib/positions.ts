import type { Player } from "@/entities/player/model/types";

export const getPlayerPosition = (opponent: Player, allPlayers: Player[], myPlayerId: string) => {
    const totalPlayers = allPlayers.length;

    const sortedPlayers = [...allPlayers].sort((a, b) => a.order - b.order);

    const myPlayer = sortedPlayers.find(p => p.id === myPlayerId);
    const myOrder = myPlayer?.order;

    if (myOrder === undefined) {
        throw new Error("My player not found.");
    }

    const opponents = sortedPlayers.filter(p => p.id !== myPlayerId);
    const opponentIndex = opponents.findIndex(p => p.id === opponent.id);
    const positions = ['left', 'top', 'right'];

    if (opponents.length > 3) {
        // TODO: Логика для 5+ игроков
    }

   
    if (opponentIndex === 0) {
        return opponents.length === 2 ? 'top' : 'left';
    } else if (opponentIndex === 1) {
        return 'top';
    } else if (opponentIndex === 2) {
        return 'right';
    }

    return null;
};
