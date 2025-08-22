import React from 'react';
import './style.scss'
import type { TableCard } from '@/entities/game-session/model/types';
import { useDroppable } from '@dnd-kit/core';
import { TableCardDropZone } from './TableCardDropZone';

interface Props {
    cards: TableCard[];
}




export const DropZone: React.FC<Props> = ({ cards, }) => {
    const { setNodeRef: setMainDropZoneRef } = useDroppable({
        id: 'drop-zone-main',
    });

    return (
        <div className="drop-zone">
            <div className="drop-zone__area" ref={setMainDropZoneRef}>
                {cards.length === 0 && (
                    <div className="drop-zone__placeholder">
                        Перетащите карты сюда
                    </div>
                )}
                {cards.map((card) => (
                    <TableCardDropZone key={card.attackingCard.id} card={card} />
                ))}
            </div>
        </div>
    );
};