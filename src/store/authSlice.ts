import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface AuthPayload {
  name?: string;
  email: string;
  password: string;
}

interface AuthResponse {
  id: string;
  email: string;
  name?: string;
  createAt?: string;
  token: string;
}

export const authApi = createApi({
  reducerPath: "authApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000/auth",
    credentials: "include",
  }),

  endpoints: (builder) => ({
    user: builder.query<AuthResponse, void>({
      query: () => "/me",
    }),

    register: builder.mutation<AuthResponse, AuthPayload>({
      query: (userData) => ({
        url: "/register",
        method: "POST",
        body: userData,
      }),
    }),

    login: builder.mutation<AuthResponse, AuthPayload>({
      query: (userData) => ({
        url: "/login",
        method: "POST",
        body: userData,
      }),
    }),

    logout: builder.mutation<unknown, void>({
      query: () => ({
        url: "/logout",
        method: "POST",
      }),
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useLogoutMutation,
  useUserQuery,
} = authApi;
