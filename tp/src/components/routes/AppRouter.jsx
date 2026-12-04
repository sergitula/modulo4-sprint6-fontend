import { Routes, Route, Navigate } from "react-router"
import { MovieList } from "../views/MovieList"
import { MovieCreate } from "../views/MovieCreate"
import { MovieEdit } from "../views/MovieEdit"
import { MovieDetail } from "../views/MovieDetail"
import { LandingPage } from "../views/LandingPage"
import { Nosotros } from "../views/Nosotros"
import Login from "../views/Login";
import Register from "../views/Register";
import PrivateRoute from "./PrivateRoute";
import ProfilesPage from "../views/Profiles";
import UsersAdmin from "../views/UsersAdmin";

export const AppRouter = () => {
    return (
        <Routes>
            {/* Ruta pública */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Rutas protegidas */}
            <Route
                path="/users"
                element={
                    <PrivateRoute>
                        <UsersAdmin />
                    </PrivateRoute>
                }
            />
            <Route
                path="/profiles"
                element={
                    <PrivateRoute>
                        <ProfilesPage />
                    </PrivateRoute>
                }
            />
            <Route
                path="/movies"
                element={
                    <PrivateRoute>
                        <MovieList />
                    </PrivateRoute>
                }
            />
            <Route
                path="/movies/create"
                element={
                    <PrivateRoute>
                        <MovieCreate />
                    </PrivateRoute>
                }
            />
            <Route
                path="/movies/:id"
                element={
                    <PrivateRoute>
                        <MovieDetail />
                    </PrivateRoute>
                }
            />
            <Route
                path="/movies/:id/edit"
                element={
                    <PrivateRoute>
                        <MovieEdit />
                    </PrivateRoute>
                }
            />

            {/* Cualquier ruta desconocida */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>


    )
}
