import { Routes, Route, Navigate } from "react-router"
import { MovieList } from "../views/MovieList"
import { MovieCreate } from "../views/MovieCreate"
import { MovieEdit } from "../views/MovieEdit"
import { MovieDetail } from "../views/MovieDetail"
import Login from "../views/Login";
import Register from "../views/Register";
import PrivateRoute from "./PrivateRoute";


export const AppRouter = () => {
    return (
        <Routes>
            {/* Ruta pública */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Redirección inicial */}
            <Route path="/" element={<Navigate to="/movies" replace />} />

            {/* Rutas protegidas */}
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
            <Route path="*" element={<Navigate to="/movies" replace />} />
        </Routes>


        // <Routes>
        //     <Route path="/" element={<Navigate to="/movies" replace />} />
        //     <Route path="/movies" element={<MovieList />} />
        //     <Route path="/movies/create" element={<MovieCreate />} />
        //     <Route path="/movies/:id" element={<MovieDetail />} />
        //     <Route path="/movies/:id/edit" element={<MovieEdit />} />
        //     <Route path="*" element={<Navigate to="/movies" replace />} />
        // </Routes>
    )
}
