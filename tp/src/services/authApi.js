import { api } from "./axiosInstance";

// POST - iniciar sesión
export async function loginRequest(credentials) {
    const { data } = await api.post("/auth/login", credentials);
    return data; // { user, token }
}

// POST - registrar usuario
export async function registerRequest(userData) {
    const { data } = await api.post("/auth/register", userData);
    return data; // { user, token }
}