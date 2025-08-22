import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { PlayerSession, CreateSessionRequest } from '@/entities/auth-session';
const API_BASE_URL = API_URL;

export const sessionApi = createApi({
    reducerPath: 'sessionApi',
    baseQuery: fetchBaseQuery({
        baseUrl: API_BASE_URL,
        credentials: 'include',
    }),
    tagTypes: ['Session'],
    endpoints: (builder) => ({
        createSession: builder.mutation<PlayerSession, CreateSessionRequest>({
            query: (body) => ({
                url: '/session/create',
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Session'],
        }),
        validateSession: builder.query<PlayerSession, void>({
            query: () => '/session/validate',
            providesTags: ['Session'],
        }),
        logout: builder.mutation<void, void>({
            query: () => ({
                url: '/session/logout',
                method: 'POST',
            }),
            invalidatesTags: ['Session'],
        }),
    }),
});

export const {
    useCreateSessionMutation,
    useValidateSessionQuery,
    useLogoutMutation,
} = sessionApi;