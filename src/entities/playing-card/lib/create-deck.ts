import { Rank, Suit, type Card } from "../model/types";

export const createDeck = (): Card[] => {
    const deck: Card[] = [];
    const suits = Object.values(Suit);
    const ranks = Object.values(Rank);

    let id = 1;

    for (const suit of suits) {
        for (const rank of ranks) {
            deck.push({
                id: `card-${id++}`,
                suit,
                rank,
            });
        }
    }

    return deck;
};

export const shuffleDeck = (deck: Card[]): Card[] => {
    return [...deck].sort(() => Math.random() - 0.5);
};