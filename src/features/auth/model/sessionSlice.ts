import { createSlice, type PayloadAction, } from '@reduxjs/toolkit';
import type { PlayerSession, SessionState } from '@/entities/auth-session';
import { initializeAuth, login, logout } from './thunks';

const initialState: SessionState = {
    currentSession: null,
    isLoading: false,
    error: null,
    isInitialized: false,
};

const sessionSlice = createSlice({
    name: 'auth:session',
    initialState,
    reducers: {
        setSession: (state, action: PayloadAction<PlayerSession | null>) => {
            state.currentSession = action.payload;
            state.error = null;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },
    },
    extraReducers: (builder) => {
        // initializeAuth
        builder
            .addCase(initializeAuth.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(initializeAuth.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isInitialized = true;
                if (action.payload) {
                    state.currentSession = action.payload;
                }
            })
            .addCase(initializeAuth.rejected, (state, action) => {
                state.isLoading = false;
                state.isInitialized = true;
                state.error = action.error.message || 'Initialization failed';
            });

        // login
        builder
            .addCase(login.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.isLoading = false;
                state.currentSession = action.payload;
                state.error = null;
            })
            .addCase(login.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error.message || 'Login failed';
            });

        // logout
        builder.addCase(logout.fulfilled, (state) => {
            state.currentSession = null;
            state.error = null;
        });
    }
});

export const { setSession, /* clearSession, */ setLoading, setError } = sessionSlice.actions;
export const sessionReducer = sessionSlice.reducer;