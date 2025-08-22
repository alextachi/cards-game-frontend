import { gameStateReducer } from "@/entities/game-session";
import { sessionApi, sessionReducer } from "@/features/auth";
import { hubReducer } from "@/features/hub";
import { roomsApi } from "@/features/room";
import { roomAuthModalReducer } from "@/features/room/room-auth";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux";

export const rootReducer = combineReducers({
    game: gameStateReducer,
    session: sessionReducer,
    hub: hubReducer,
    room: combineReducers({
        authModal: roomAuthModalReducer,
    }),
    [sessionApi.reducerPath]: sessionApi.reducer,
    [roomsApi.reducerPath]: roomsApi.reducer,
});

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware()
            .concat(sessionApi.middleware)
            .concat(roomsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;