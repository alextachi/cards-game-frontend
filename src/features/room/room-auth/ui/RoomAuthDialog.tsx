import { Button } from '@/shared/ui/components/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/shared/ui/components/dialog';
import { Input } from '@/shared/ui/components/input';
import { Label } from '@/shared/ui/components/label';
import React from 'react';
import { useRoomAuthModal } from '../lib/use-room-auth-modal';

interface Props {
    open?: boolean
    className?: string;
    onCancel?: () => void;
}

export const RoomAuthDialog: React.FC<Props> = ({ onCancel }) => {
    const { code, room, handleChangeCode, handleCancel, open } = useRoomAuthModal();

    const handleClickCancel = () => {
        handleCancel();
        onCancel?.();
    }

    return (
        <Dialog
            open={open}
            onOpenChange={handleClickCancel}
            modal
        >
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Вход в приватную игру: {room?.name} ({room?.playersCount})/4</DialogTitle>
                    <DialogDescription>
                        Укажите код для входа в данную комнату.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4">
                    <div className="grid gap-3">
                        <Label htmlFor="code">Код комнаты</Label>
                        <Input id="code" name="code" value={code} onChange={(e) => handleChangeCode(e.target.value)} />
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={handleClickCancel} variant="outline">Отмена</Button>
                    <Button type="submit" disabled={code.trim().length === 0}>Войти</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};