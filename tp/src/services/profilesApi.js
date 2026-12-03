import { api } from "./axiosInstance";

export async function getProfiles() {
    const { data } = await api.get("/profiles");
    return data;
}

export async function createProfile(profileData) {
    const { data } = await api.post("/profiles", profileData);
    return data;
}

export async function updateProfile(id, profileData) {
    const { data } = await api.put(`/profiles/${id}`, profileData);
    return data;
}

export async function deleteProfile(id) {
    const { data } = await api.delete(`/profiles/${id}`);
    return data;
}

export async function addMovieToWatchlist(profileId, movieId) {
    const { data } = await api.post(`/profiles/${profileId}/watchlist/${movieId}`);
    return data;
}

export async function removeMovieFromWatchlist(profileId, movieId) {
    const { data } = await api.delete(`/profiles/${profileId}/watchlist/${movieId}`);
    return data;
}