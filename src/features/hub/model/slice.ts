import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface HubState {
    roomHubStatus: 'disconnected' | 'connecting' | 'connected';
}

const initialState: HubState = {
    roomHubStatus: 'disconnected',
};

const hubSlice = createSlice({
    name: 'hubs',
    initialState,
    reducers: {
        setRoomHubStatus: (state, action: PayloadAction<HubState['roomHubStatus']>) => {
            state.roomHubStatus = action.payload;
        },
    },
});

export const { setRoomHubStatus } = hubSlice.actions;
export const hubReducer = hubSlice.reducer;