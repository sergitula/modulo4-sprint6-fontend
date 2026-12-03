/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from "react";
import {
    getProfiles,
    createProfile,
    updateProfile,
    deleteProfile,
    addMovieToWatchlist,
    removeMovieFromWatchlist,
} from "../services/profilesApi";
import useLocalStorage from "../hooks/useLocalStorage";
import { useAuthContext } from "./AuthContext";

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
    const { user } = useAuthContext();
    const [profiles, setProfiles] = useState([]);
    const [activeProfileId, setActiveProfileId, clearActiveProfileId] = useLocalStorage(
        "nodoCine:activeProfileId",
        null
    );
    const [loadingProfiles, setLoadingProfiles] = useState(false);

    // El perfil activo completo (con su watchlist)
    const activeProfile = profiles.find((p) => p._id === activeProfileId) || null;

    // Cargar perfiles cuando hay usuario logueado
    const cargarPerfiles = async () => {
        if (!user) {
            setProfiles([]);
            return;
        }
        setLoadingProfiles(true);
        try {
            const data = await getProfiles();
            setProfiles(data);
        } catch (err) {
            console.error("Error al cargar perfiles:", err);
        } finally {
            setLoadingProfiles(false);
        }
    };

    useEffect(() => {
        cargarPerfiles();
    }, [user]);

    const selectProfile = (profile) => {
        setActiveProfileId(profile ? profile._id : null);
    };

    const handleCreateProfile = async (profileData) => {
        const nuevo = await createProfile(profileData);
        setProfiles((prev) => [...prev, nuevo]);
        return nuevo;
    };

    const handleUpdateProfile = async (id, profileData) => {
        const actualizado = await updateProfile(id, profileData);
        setProfiles((prev) => prev.map((p) => (p._id === id ? actualizado : p)));
        return actualizado;
    };

    const handleDeleteProfile = async (id) => {
        await deleteProfile(id);
        setProfiles((prev) => prev.filter((p) => p._id !== id));
        if (activeProfileId === id) {
            clearActiveProfileId();
        }
    };

    // Saber si una película ya está en la watchlist del perfil activo
    const isInWatchlist = (movieId) => {
        if (!activeProfile) return false;
        return activeProfile.watchlist.some((m) => (m._id || m) === movieId);
    };

    // Agregar o quitar película de la watchlist
    const toggleWatchlist = async (movieId) => {
        if (!activeProfile) return;
        const yaEsta = isInWatchlist(movieId);

        const perfilActualizado = yaEsta
            ? await removeMovieFromWatchlist(activeProfile._id, movieId)
            : await addMovieToWatchlist(activeProfile._id, movieId);

        setProfiles((prev) =>
            prev.map((p) => (p._id === perfilActualizado._id ? perfilActualizado : p))
        );
        return !yaEsta; // devuelve true si se agregó, false si se quitó
    };

    return (
        <ProfileContext.Provider
            value={{
                profiles,
                activeProfile,
                loadingProfiles,
                selectProfile,
                cargarPerfiles,
                createProfile: handleCreateProfile,
                updateProfile: handleUpdateProfile,
                deleteProfile: handleDeleteProfile,
                isInWatchlist,
                toggleWatchlist,
            }}
        >
            {children}
        </ProfileContext.Provider>
    );
}

export function useProfileContext() {
    const context = useContext(ProfileContext);
    if (!context) {
        throw new Error("useProfileContext() debe usarse dentro de <ProfileProvider>");
    }
    return context;
}