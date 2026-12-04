import { api } from "./axiosInstance";

export const getUsers = async () => {
    const { data } = await api.get("/users");
    return data;
};

export const getUserById = async (id) => {
    const { data } = await api.get(`/users/${id}`);
    return data;
};

export const updateUser = async (id, userData) => {
    const { data } = await api.put(`/users/${id}`, userData);
    return data;
};

export const deleteUser = async (id) => {
    const { data } = await api.delete(`/users/${id}`);
    return data;
};