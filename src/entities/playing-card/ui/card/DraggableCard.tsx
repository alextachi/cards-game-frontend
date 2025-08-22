import clsx from 'clsx';
import React from 'react';
import { CSS } from '@dnd-kit/utilities';
import type { CardProps } from '../../model/types';
import { Card } from '@/shared/ui/card';
import { useDraggable } from '@dnd-kit/core';

export const DraggableCard: React.FC<CardProps> = ({ id, className, rank, suit, isFaceDown }) => {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id: id,
    });

    const style = transform ? {
        transform: CSS.Translate.toString(transform),
        opacity: isDragging ? 0.8 : 1,
        zIndex: isDragging ? 1000 : 1,
    } : undefined;

    if (isFaceDown) {
        return (
            <div className={clsx('playing-card', 'playing-card--face-down', className)}>
                <div className={'playing-card__back'} />
            </div>
        );
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className={clsx('playing-card-wrap', className)}
        >
            <Card suit={suit} rank={rank} />
        </div>
    );
};