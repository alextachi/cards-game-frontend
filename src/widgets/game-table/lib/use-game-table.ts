import { useAppDispatch, useAppSelector } from "@/app/store/store";
import { addCardToTable, attackCard, getNextPlayerId, selectCurrentTurnPlayerId, selectDeckCount, selectDefenderId, selectGameState, selectGameType, selectMoveStatus, selectMyCards, selectMyPlayer, selectOpponents, selectPassedPlayers, selectTableCards, selectTrumpCard, setMoveStatus, setMyCards, transferAttack } from "@/entities/game-session";
import { GameType, MoveStatus } from "@/entities/game-session/model/types";
import type { Card } from "@/entities/playing-card/model/types";
import { roomHubService } from "@/features/room";
import { isValidDefense } from "@/shared/lib";
import type { DragEndEvent } from "@dnd-kit/core";

export const useGameTable = () => {
    const dispatch = useAppDispatch();
    const gameState = useAppSelector(selectGameState)
    const deckCount = useAppSelector(selectDeckCount);
    const cards = useAppSelector(selectMyCards);
    const trumpCard = useAppSelector(selectTrumpCard);
    const players = useAppSelector(selectOpponents);
    const player = useAppSelector(selectMyPlayer);
    const tableCards = useAppSelector(selectTableCards);
    const passedPlayers = useAppSelector(selectPassedPlayers);

    const currentTurnPlayerId = useAppSelector(selectCurrentTurnPlayerId);
    const defenderId = useAppSelector(selectDefenderId);
    const gameType = useAppSelector(selectGameType);
    const moveStatus = useAppSelector(selectMoveStatus);

    console.log('game state', gameState)
    console.log('my played', player);

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;
        const activeCard = cards.find((card: Card) => card.id === active.id);

        const isMyTurn = currentTurnPlayerId === player.id;
        const isMyDefense = defenderId === player.id;
        const isMyThrowIn = !isMyTurn && !isMyDefense;
        const hasPassed = passedPlayers.includes(player.id);

        if (!activeCard || !over) {
            return;
        }

        const roomId = gameState.roomId;

        // Логика сброса на основную дроп-зону (атака, подкидывание, или перевод)
        if (over.id === 'drop-zone-main') {
            const isAttack = isMyTurn && moveStatus === MoveStatus.Attack && tableCards.length === 0;

            // Можно подкинуть, если ты не атакуешь и не защищаешься
            const isThrowIn = isMyThrowIn && moveStatus === MoveStatus.Defense && !hasPassed;

            // Можно перевести, если ты защищаешься, и на столе 1 карта
            const canTransfer = isMyDefense && tableCards.length === 1 && tableCards[0].attackingCard.rank === activeCard.rank;

            // Проверка на совпадение номинала для подкидывания/перевода
            const hasMatchingRank = tableCards.some(pair =>
                pair.attackingCard.rank === activeCard.rank ||
                (pair.defendingCard && pair.defendingCard.rank === activeCard.rank)
            );

            // 1. Атака на пустой стол
            if (isAttack) {
                dispatch(addCardToTable(activeCard));
                dispatch(setMyCards(cards.filter(c => c.id !== activeCard.id)));
                //dispatch(setMoveStatus(MoveStatus.Defense));
                roomHubService.placeCard(roomId, activeCard.id);
                return;
            }

            // 2. Подкидывание (для "Подкидного" и "Переводного" - правила те же)
            if (isThrowIn && hasMatchingRank) {
                roomHubService.throwIn(roomId, activeCard.id);
                return;
            }

            // 3. Перевод хода (только для "Переводного")
            if (canTransfer && gameType === GameType.DurakTransfer) {
                const nextDefenderId = getNextPlayerId(defenderId!, [...players, player]);
                dispatch(transferAttack({ newAttackingCard: activeCard, newDefenderId: nextDefenderId }));
                dispatch(setMyCards(cards.filter(c => c.id !== activeCard.id)));
                roomHubService.transferAttack(roomId, activeCard.id);
                return;
            }
        }

        // Логика сброса на атакующую карту (отбой)
        if (over.id.toString().startsWith('attacking-card-')) {
            // Проверяем, что ход действительно наш и мы защищаемся
            if (isMyDefense && moveStatus === MoveStatus.Defense) {
                const attackingCardId = over.id.toString().replace('attacking-card-', '');
                const tablePair = tableCards.find(pair => pair.attackingCard.id === attackingCardId);

                if (tablePair && !tablePair.defendingCard && isValidDefense(tablePair.attackingCard, activeCard, trumpCard.suit)) {
                    dispatch(attackCard({ attackingCardId, defendingCard: activeCard }));
                    dispatch(setMyCards(cards.filter(c => c.id !== activeCard.id)));
                    roomHubService.attackCard(roomId, attackingCardId, activeCard.id);
                }
            }
            return;
        }
    }

    const handleTakeCards = () => {
        roomHubService.takeCards(gameState.roomId);
    }

    const handlePass = () => {
        roomHubService.passMove(gameState.roomId);
    }

    return {
        deckCount,
        trumpCard,
        player,
        cards,
        tableCards,
        players,
        handleDragEnd,
        handleTakeCards,
        handlePass,
    }
}