import { RoomsWindow } from '@/widgets/rooms';
import React from 'react';
import styles from './RoomsPage.module.scss';


interface Props {
    className?: string;
}

export const RoomsPage: React.FC<Props> = ({ className }) => {
    return (
        <div className={styles.page}>
            <div className={styles.content}>
                <RoomsWindow />
            </div>
        </div>
    );
};