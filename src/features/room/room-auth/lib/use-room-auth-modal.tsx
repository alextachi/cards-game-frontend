import { useAppDispatch, useAppSelector } from "@/app/store/store"
import { selectRoomAuthModalCode, selectRoomAuthModalRoom, selectIsRoomAuthModalOpen } from "../model/selectors"
import { closeModal, openModal, setCode } from "../model/slice";
import type { RoomDto } from "@/entities/room";

export const useRoomAuthModal = () => {
    const dispatch = useAppDispatch();
    const code = useAppSelector(selectRoomAuthModalCode);
    const room = useAppSelector(selectRoomAuthModalRoom);
    const open = useAppSelector(selectIsRoomAuthModalOpen);

    const handleChangeCode = (value: string) => {
        dispatch(setCode(value));
    }

    const handleCancel = () => {
        dispatch(closeModal())
    }

    const openAuthModal = (room: RoomDto) => {
        dispatch(openModal(room))
    }

    const handleVisibleChange = (visible: boolean) => {

    }

    return {
        code,
        open,
        room,
        handleVisibleChange,
        handleChangeCode,
        handleCancel,
        openAuthModal,
    }
}