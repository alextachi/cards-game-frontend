export function getNextPlayerId(currentPlayerId: string, allPlayers: any[]): string {
    const sortedPlayers = allPlayers.sort((a, b) => a.order - b.order);
    const currentIndex = sortedPlayers.findIndex(p => p.id === currentPlayerId);
    const nextPlayerIndex = (currentIndex + 1) % sortedPlayers.length;
    return sortedPlayers[nextPlayerIndex].id;
}