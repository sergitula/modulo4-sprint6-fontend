import { createContext, useContext, useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import { api } from '../services/axiosInstance';
import { loginRequest, registerRequest } from '../services/authApi';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const savedUser = localStorage.getItem('user');

        if (token && savedUser) {
            try {
                setUser(JSON.parse(savedUser));
                api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            } catch (err) {
                console.error('Error al leer usuario guardado:', err);
            }
        }
    }, []);

    const saveSession = (token, rawUser) => {
        const decoded = jwtDecode(token);

        const enrichedUser = {
            ...rawUser,
            role: decoded.role,
            permissions: decoded.permissions || [],
        };

        setUser(enrichedUser);
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(enrichedUser));
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

        return { token, user: enrichedUser };
    };

    const login = async (email, password) => {
        try {
            const data = await loginRequest({ email, password });
            return saveSession(data.token, data.user);
        } catch (err) {
            console.error('Error en login:', err);
            return null;
        }
    };

    const register = async (username, email, password) => {
        try {
            const data = await registerRequest({ username, email, password });
            return saveSession(data.token, data.user);
        } catch (err) {
            console.error('Error en registro:', err);
            return null;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        delete api.defaults.headers.common['Authorization'];
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuthContext = () => useContext(AuthContext);