import type { RoomDto } from "@/entities/room";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface State {
    open: boolean;
    code: string;
    room: RoomDto | null;
}

const initialState: State = {
    code: '',
    open: false,
    room: null,
}

const slice = createSlice({
    name: 'roomAuthModal',
    initialState,
    reducers: {
        openModal: (state, action: PayloadAction<RoomDto>) => {
            state.code = '';
            state.open = true;
            state.room = action.payload;
        },
        closeModal: (state) => {
            state.code = '';
            state.open = false;
            state.room = null;
        },
        setCode: (state, action: PayloadAction<string>) => {
            state.code = action.payload;
        }
    },
})

export const roomAuthModalReducer = slice.reducer;
export const { openModal, closeModal, setCode } = slice.actions;