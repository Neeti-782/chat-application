import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./authSlice";
import { roomApi } from "./roomSlice";
import { messageApi } from "./messageSlice";

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [roomApi.reducerPath]: roomApi.reducer,
    [messageApi.reducerPath]: messageApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }).concat(authApi.middleware, roomApi.middleware, messageApi.middleware),
});
