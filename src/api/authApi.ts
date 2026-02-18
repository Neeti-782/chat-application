// interface AuthPayload {
//   email: string;
//   password: string;
// }

// interface AuthResponse {
//   user: {
//     id: string;
//     email: string;
//   };
//   token: string;
// }

// interface ErrorResponse {
//   message?: string;
// }

// const BASE_URL = "http://localhost:3000/auth";

// async function handleResponse<T>(res: Response): Promise<T> {
//   const data: unknown = await res.json();

//   if (!res.ok) {
//     const errorData = data as ErrorResponse;
//     throw new Error(errorData.message || "Something went wrong");
//   }

//   return data as T;
// }

// export const register = async (data: AuthPayload): Promise<AuthResponse> => {
//   const res = await fetch(`${BASE_URL}/register`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(data),
//     credentials: "include",
//   });

//   return handleResponse<AuthResponse>(res);
// };

// export const login = async (data: AuthPayload): Promise<AuthResponse> => {
//   const res = await fetch(`${BASE_URL}/login`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(data),
//     credentials: "include",
//   });

//   return handleResponse<AuthResponse>(res);
// };
