import { io, Socket } from "socket.io-client";
import { useEffect, useRef } from "react";
import { useUserQuery } from "../store/authSlice";

export const useSocket = () => {
  const { data: user } = useUserQuery();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!user?.id) return;

    const socket = io("http://localhost:3000", {
      query: { userId: user.id },
    });

    socketRef.current = socket;

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [user?.id]);

  return socketRef;
};
