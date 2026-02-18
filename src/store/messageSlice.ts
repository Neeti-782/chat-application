import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Sender {
  id: string;
  email: string;
  name: string;
  isOnline: boolean;
  lastSeen: string | null;
  createdAt: string;
}

export interface Message {
  id: string;
  content: string;
  createdAt: string;
  updatedAt?: string | null;
  senderId: string;
  roomId: string;
  sender?: Sender;
  tempId?: string;
}

export const messageApi = createApi({
  reducerPath: "messageApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000",
    credentials: "include",
  }),

  tagTypes: ["Message"],

  endpoints: (builder) => ({
    getMessage: builder.query<Message[], string>({
      query: (roomId) => `/message/${roomId}`,
      providesTags: ["Message"],
    }),
  }),
});

export const { useGetMessageQuery } = messageApi;
