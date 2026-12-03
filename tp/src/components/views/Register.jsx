import { useState } from "react";
import { Navigate, useNavigate, Link } from "react-router";
import { useAuthContext } from "../../context/AuthContext";

const Register = () => {
    const { user, register } = useAuthContext();
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [recienRegistrado, setRecienRegistrado] = useState(false);

    if (user) {
        return <Navigate to={recienRegistrado ? "/profiles" : "/movies"} replace />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setRecienRegistrado(true);

        const response = await register(username, email, password);
        if (response) {
            navigate("/profiles", { replace: true });
        } else {
            setRecienRegistrado(false);
            setError("No se pudo crear la cuenta. Verificá si el usuario o email ya existen.");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-16 bg-zinc-900 text-white p-8 rounded-lg shadow-lg border border-zinc-800">
            <h1 className="text-2xl font-bold mb-6 text-center">Crear cuenta</h1>

            {error && (
                <p className="bg-red-500/20 border border-red-500 text-red-400 text-sm p-3 rounded mb-4">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm mb-1 text-zinc-300">Usuario</label>
                    <input
                        type="text"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="tu_usuario"
                        className="w-full bg-zinc-800 border border-zinc-700 p-2.5 rounded text-white focus:outline-none focus:border-red-500"
                    />
                </div>

                <div>
                    <label className="block text-sm mb-1 text-zinc-300">Email</label>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="correo@ejemplo.com"
                        className="w-full bg-zinc-800 border border-zinc-700 p-2.5 rounded text-white focus:outline-none focus:border-red-500"
                    />
                </div>

                <div>
                    <label className="block text-sm mb-1 text-zinc-300">Contraseña</label>
                    <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-zinc-800 border border-zinc-700 p-2.5 rounded text-white focus:outline-none focus:border-red-500"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 transition text-white font-semibold py-2.5 rounded cursor-pointer"
                >
                    Registrarse
                </button>
            </form>

            <p className="text-sm text-zinc-400 text-center mt-4">
                ¿Ya tenés cuenta?{" "}
                <Link to="/login" className="text-red-400 hover:underline">
                    Iniciar sesión
                </Link>
            </p>
        </div>
    );
};

export default Register;