import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type { IUser } from '../../shared/types/user';

export const api = createApi({
    reducerPath: 'api',
    tagTypes: ['users'],

    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_USERS_API,
    }),
    endpoints: builder => ({
        getAllUsers: builder.query<IUser[], null>({
            query: () => '/',
            keepUnusedDataFor: 5,
        }),
        postUser: builder.mutation<IUser, IUser>({
            query: user => ({
                url: '/',
                method: 'POST',
                body: user,
            }),
        }),
        deleteUser: builder.mutation<IUser, string>({
            query: userID => ({
                url: `/${userID}`,
                method: 'DELETE',
            }),
        }),
        putUser: builder.mutation<IUser, { user: IUser; userID: string }>({
            query: ({ user, userID }) => ({
                url: `/${userID}`,
                method: 'PUT',
                body: user,
            }),
        }),
    }),
});

export const {
    useGetAllUsersQuery,
    usePostUserMutation,
    useDeleteUserMutation,
    usePutUserMutation,
} = api;
