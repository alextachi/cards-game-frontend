import type { RootState } from "@/app/store/store";

export const selectIsRoomAuthModalOpen = (state: RootState) => state.room.authModal.open
export const selectRoomAuthModalCode = (state: RootState) => state.room.authModal.code
export const selectRoomAuthModalRoom = (state: RootState) => state.room.authModal.room