import type { RootState } from "@/app/store/store";

export const selectRoomHubStatus = (state: RootState) => state.hub.roomHubStatus;