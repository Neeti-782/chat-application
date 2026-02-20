import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface CreateRoom {
  name: string;
  isGroup: boolean;
}

interface Users {
  id: string;
  email: string;
  name: string | null;
  isOnline: boolean;
  lastSeen: string | null;
  createdAt: string;
}

interface RoomMember {
  userId: string;
  roomId: string;
  role: "ADMIN" | "USER";
  joinedAt: string;
  user: Users;
}

interface Room {
  id: string;
  name: string;
  isGroup: boolean;
  createdBy: string;
  createdAt: string;
  members: RoomMember[];
}

export const roomApi = createApi({
  reducerPath: "roomApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000",
    credentials: "include",
  }),

  tagTypes: ["Room"],

  endpoints: (builder) => ({
    getRooms: builder.query<Room[], void | string>({
      query: () => "/room/my-rooms",
      providesTags: ["Room"],
    }),

    getUser: builder.query<Users[], void>({
      query: () => "/room/users",
    }),

    createRoom: builder.mutation<Room, CreateRoom>({
      query: (data) => ({
        url: "/room",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Room"],
    }),

    addMembers: builder.mutation<Room, { roomId: string; newUserId: string }>({
      query: ({ roomId, newUserId }) => ({
        url: `/room/${roomId}/members`,
        method: "POST",
        body: { newUserId },
      }),
      invalidatesTags: ["Room"],
    }),

    removeMembers: builder.mutation<Room, { roomId: string; targetId: string }>(
      {
        query: ({ roomId, targetId }) => ({
          url: `room/${roomId}/remove-member/${targetId}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Room"],
      },
    ),

    deleteRoom: builder.mutation<
      Room,
      { roomId: string; currentUserId: string }
    >({
      query: ({ roomId }) => ({
        url: `room/${roomId}/delete-room`,
        method: "DELETE",
      }),
      invalidatesTags: ["Room"],
    }),
  }),
});

export const {
  useGetRoomsQuery,
  useGetUserQuery,
  useCreateRoomMutation,
  useAddMembersMutation,
  useDeleteRoomMutation,
  useRemoveMembersMutation,
} = roomApi;
