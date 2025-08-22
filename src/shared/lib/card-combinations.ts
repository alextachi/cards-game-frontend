import { getRankValue, mapRank } from "@/entities/playing-card";
import type { Card, Suit } from "@/entities/playing-card/model/types";

export function isValidDefense(
    attackingCard: Card,
    defendingCard: Card,
    trumpSuit: Suit
) {
    // 1. Козырь бьет некозырь
    const isDefendingCardTrump = defendingCard.suit === trumpSuit;
    const isAttackingCardNonTrump = attackingCard.suit !== trumpSuit;

    if (isDefendingCardTrump && isAttackingCardNonTrump) {
        // Козырь всегда бьет некозырную карту
        return true;
    }

    // Преобразуем числовые ранги в значения перечисления, чтобы они работали с getRankValue
    const attackingRankEnum = mapRank(attackingCard.rank);
    const defendingRankEnum = mapRank(defendingCard.rank);

    // 2. Козырь бьет козырь только если ранг выше
    const isAttackingCardTrump = attackingCard.suit === trumpSuit;
    if (isAttackingCardTrump && isDefendingCardTrump) {
        return getRankValue(defendingRankEnum) > getRankValue(attackingRankEnum);
    }

    // 3. Некозырь бьет некозырь только если масть та же и ранг выше
    if (!isAttackingCardTrump && !isDefendingCardTrump) {
        return defendingCard.suit === attackingCard.suit && getRankValue(defendingRankEnum) > getRankValue(attackingRankEnum);
    }
    
    return false;
}