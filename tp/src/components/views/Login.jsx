import { useState } from 'react';
import { Navigate, useNavigate, Link } from 'react-router';
import { useAuthContext } from '../../context/AuthContext';

const Login = () => {
    const { user, login } = useAuthContext();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [recienLogueado, setRecienLogueado] = useState(false);

    // Si ya está logueado, redirige al inicio
    if (user) {
        return <Navigate to={recienLogueado ? '/profiles' : '/movies'} replace />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setRecienLogueado(true);

        const response = await login(email, password);
        if (response) {
            navigate('/profiles', { replace: true });
        } else {
            setRecienLogueado(false)
            setError('Email o contraseña incorrectos');
        }
    };

    return (
        <div className="max-w-md mx-auto mt-16 bg-zinc-900 text-white p-8 rounded-lg shadow-lg border border-zinc-800">
            <h1 className="text-2xl font-bold mb-6 text-center">Iniciar sesión</h1>

            {error && (
                <p className="bg-red-500/20 border border-red-500 text-red-400 text-sm p-3 rounded mb-4">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm mb-1 text-zinc-300">Email</label>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="sergio@test.com"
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
                    Ingresar
                </button>
            </form>

            <p className="text-sm text-zinc-400 text-center mt-4">
                ¿No tenés cuenta?{' '}
                <Link to="/register" className="text-red-400 hover:underline">
                    Registrate
                </Link>
            </p>
        </div>
    );
};

export default Login;