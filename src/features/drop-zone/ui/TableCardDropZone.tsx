import type { TableCard } from "@/entities/game-session/model/types";
import { Card } from "@/shared/ui/card";
import { useDroppable } from "@dnd-kit/core";

interface Props {
    card: TableCard;
}

export const TableCardDropZone: React.FC<Props> = ({ card }) => {
    const attackingCardId = `attacking-card-${card.attackingCard.id}`;
    const { setNodeRef } = useDroppable({
        id: attackingCardId,
    });

    return (
        <div
            className='drop-zone__card'
            key={attackingCardId}
            ref={setNodeRef}
        >
            {card.defendingCard && (
                <Card
                    defending
                    disabled
                    rank={card.defendingCard.rank}
                    suit={card.defendingCard.suit as any}
                />
            )}
            <Card
                disabled
                rank={card.attackingCard.rank}
                suit={card.attackingCard.suit as any}
            />
        </div>
    );
};