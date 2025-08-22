import { createAsyncThunk } from "@reduxjs/toolkit";
import { /* clearSession,  */setError, setLoading, setSession } from "./sessionSlice";
import { storage } from "@/shared/lib";
import { sessionApi } from "../api/sessionApi";

export const initializeAuth = createAsyncThunk(
    'session/initializeAuth',
    async (_, { dispatch }) => {
        try {
            dispatch(setLoading(true));
            const token = storage.getSessionToken();

            if (token) {
                try {
                    const session = await dispatch(
                        sessionApi.endpoints.validateSession.initiate(undefined, { forceRefetch: true })
                    ).unwrap().catch(e => console.log(e));

                    if (session) {
                        console.log('Session restored:', session);
                        const sessionWithToken = {
                            ...session,
                            sessionToken: session.sessionToken || token,
                        }

                        dispatch(setSession(sessionWithToken));
                        return sessionWithToken;
                    }
                } catch (error) {
                    console.error('Session validation failed, clearing token:', error);
                    storage.clearSessionToken();
                }
            }
            return null;
        } catch (err) {
            console.error('Auth initialization failed:', err);
            throw err;
        } finally {
            dispatch(setLoading(false));
        }
    }
);

// Логин
export const login = createAsyncThunk(
    'session/login',
    async (playerName: string, { dispatch }) => {
        try {
            dispatch(setLoading(true));
            dispatch(setError(''));

            const session = await dispatch(
                sessionApi.endpoints.createSession.initiate({ playerName })
            ).unwrap();

            dispatch(setSession(session));
            storage.setSessionToken(session.sessionToken);

            return session;
        } catch (err: any) {
            const errorMessage = err.data?.message || 'Login failed';
            dispatch(setError(errorMessage));
            throw new Error(errorMessage);
        } finally {
            dispatch(setLoading(false));
        }
    }
);

// Логаут
export const logout = createAsyncThunk(
    'session/logout',
    async (_, { dispatch }) => {
        try {
            await dispatch(sessionApi.endpoints.logout.initiate()).unwrap();
        } catch (err) {
            console.error('Logout error:', err);
        } finally {
            /* dispatch(clearSession());
            storage.clearSessionToken(); */
            storage.clearSessionToken();
            dispatch(setSession(null));
        }
    }
);