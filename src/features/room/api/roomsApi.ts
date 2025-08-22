import type { RoomCreateDto } from '@/entities/game-session/model/types';
import type { RoomCreatedDto, RoomDto } from '@/entities/room';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { roomHubService } from './roomHub';
import { waitForSocketConnection } from '@/shared/lib';
const API_BASE_URL = API_URL;


export const roomsApi = createApi({
    reducerPath: 'roomsApi',
    baseQuery: fetchBaseQuery({
        baseUrl: API_BASE_URL,
        credentials: 'include',
    }),
    tagTypes: ['Room'],
    endpoints: (builder) => ({
        getRooms: builder.query<RoomDto[], void>({
            query: () => '/rooms',
            //providesTags: ['Rooms'],
            providesTags: (result) =>
                result
                    ? [
                        ...result.map(({ id }) => ({ type: 'Room' as const, id })),
                        { type: 'Room' as const, id: 'LIST' }
                    ]
                    :
                    [{ type: 'Room' as const, id: 'LIST' }],

            // Подписка на socket обновления
            async onCacheEntryAdded(
                arg,
                { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
            ) {
                try {
                    console.log('init room listener')
                    await cacheDataLoaded;

                    // Ждем подключения сокета
                    await waitForSocketConnection();
                    console.log('Socket connected, setting up listeners');

                    const onRoomCreated = (data: RoomCreatedDto) => {
                        updateCachedData((draft) => {
                            const existingRoom = draft.find(room => room.id === data.room.id);
                            if (!existingRoom) {
                                draft.push(data.room as any);
                            }
                        });
                    };

                    // События хаба
                    roomHubService.onRoomCreated(onRoomCreated);

                    // Ожидаем удаления кэша
                    await cacheEntryRemoved;

                    // Отписка
                    roomHubService.off('RoomCreated', onRoomCreated);
                } catch (error) {
                    console.error('Socket subscription error:', error);
                }
            },

        }),

        createRoom: builder.mutation<void, { roomData: RoomCreateDto; onSuccess?: (data: RoomCreatedDto) => void; onError?: (error: any) => void; }>({
            queryFn: async ({ roomData, onError, onSuccess }) => {
                try {
                    if (onSuccess) {
                        const handler = (data: RoomCreatedDto) => {
                            onSuccess(data);
                            roomHubService.off('RoomCreated', handler);
                        };
                        roomHubService.onRoomCreated(handler);
                    }

                    await roomHubService.createRoom(
                        roomData.roomName,
                        roomData.gameType,
                        roomData.maxPlayers,
                        roomData.isPrivate
                    );
                    return { data: undefined };
                } catch (error) {
                    onError?.(error);
                    return { error: error as any };
                }
            },
            invalidatesTags: [{ type: 'Room', id: 'LIST' }],
        })
    }),
});

export const { useGetRoomsQuery, useCreateRoomMutation } = roomsApi;