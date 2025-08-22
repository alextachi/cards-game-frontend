import { Rank, Suit } from "../model/types";

const rankValueMap = new Map<Rank, number>([
    [Rank.Two, 2],
    [Rank.Three, 3],
    [Rank.Four, 4],
    [Rank.Five, 5],
    [Rank.Six, 6],
    [Rank.Seven, 7],
    [Rank.Eight, 8],
    [Rank.Nine, 9],
    [Rank.Ten, 10],
    [Rank.Jack, 11],
    [Rank.Queen, 12],
    [Rank.King, 13],
    [Rank.Ace, 14],
]);

const rankLabelMap = new Map<Rank, string>([
    [Rank.Two, '2'],
    [Rank.Three, '3'],
    [Rank.Four, '4'],
    [Rank.Five, '5'],
    [Rank.Six, '6'],
    [Rank.Seven, '7'],
    [Rank.Eight, '8'],
    [Rank.Nine, '9'],
    [Rank.Ten, '10'],
    [Rank.Jack, 'J'],
    [Rank.Queen, 'Q'],
    [Rank.King, 'K'],
    [Rank.Ace, 'A'],
]);


export function getRankValue(rank: Rank): number {
    return rankValueMap.get(rank) || 0;
}

export function getRankLabel(rank: Rank): string {
    return rankLabelMap.get(rank) || '-';
}

export function mapSuit(suitValue: number): Suit {
    switch (suitValue) {
        case 0: return Suit.Hearts;
        case 1: return Suit.Diamonds;
        case 2: return Suit.Clubs;
        case 3: return Suit.Spades;
        default: throw new Error("Unknown suit value");
    }
}

export function mapRank(rankValue: number): Rank {
    switch (rankValue) {
        case 0: return Rank.Ace;
        case 1: return Rank.Two;
        case 2: return Rank.Three;
        case 3: return Rank.Four;
        case 4: return Rank.Five;
        case 5: return Rank.Six;
        case 6: return Rank.Seven;
        case 7: return Rank.Eight;
        case 8: return Rank.Nine;
        case 9: return Rank.Ten;
        case 10: return Rank.Jack;
        case 11: return Rank.Queen;
        case 12: return Rank.King;
        default: throw new Error("Unknown rank value");
    }
}
