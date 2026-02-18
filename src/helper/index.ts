import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import type { SerializedError } from "@reduxjs/toolkit";

export function getErrorMessage(
  error: FetchBaseQueryError | SerializedError | undefined,
): string | null {
  if (!error) return null;

  if ("status" in error) {
    // FetchBaseQueryError
    const errData = error.data as { message?: string };
    return errData?.message || "Server error";
  }

  // SerializedError
  return error.message || "Something went wrong";
}

export const apiFetch = async (url: string, options: RequestInit) => {
  const res = await fetch(url, {
    ...options,
    credentials: "include",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};
