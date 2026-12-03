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
        <section className="w-full max-w-md mx-auto my-4 sm:my-10 rounded-xl border border-on-surface/10 bg-surface p-5 sm:p-8">
            <header className="mb-6 border-b border-on-surface/10 pb-5 text-center flex flex-col items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-on-surface/15 bg-surface-low px-3 py-1 text-xs font-medium text-on-surface-muted">
                    <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_#e50914]" aria-hidden="true" />
                    Nodo Cine
                </span>
                <h1 className="font-display text-2xl sm:text-[32px] sm:leading-[38px] font-bold tracking-tight text-on-surface">
                    Crear cuenta
                </h1>
                <p className="text-sm text-on-surface-muted">
                    Registrate para crear tus perfiles y organizar tu lista personal.
                </p>
            </header>

            {error && (
                <p
                    role="alert"
                    className="rounded-lg border border-error/40 bg-error-bg text-error-text text-sm font-medium px-3.5 py-2.5 mb-5"
                >
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="register-username" className="text-sm font-semibold text-on-surface">
                        Usuario
                    </label>
                    <input
                        id="register-username"
                        type="text"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="tu_usuario"
                        className="w-full rounded-lg border border-on-surface/15 bg-surface-low px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-muted/60 transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="register-email" className="text-sm font-semibold text-on-surface">
                        Email
                    </label>
                    <input
                        id="register-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="correo@ejemplo.com"
                        className="w-full rounded-lg border border-on-surface/15 bg-surface-low px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-muted/60 transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="register-password" className="text-sm font-semibold text-on-surface">
                        Contraseña
                    </label>
                    <input
                        id="register-password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-lg border border-on-surface/15 bg-surface-low px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-muted/60 transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center rounded-lg bg-primary hover:bg-primary-hover transition-colors duration-150 text-white text-sm font-semibold py-2.5 px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                    Registrarse
                </button>
            </form>

            <p className="text-sm text-on-surface-muted text-center mt-6 pt-5 border-t border-on-surface/10">
                ¿Ya tenés cuenta?{" "}
                <Link
                    to="/login"
                    className="font-semibold text-primary hover:text-primary-hover hover:underline underline-offset-4 transition-colors duration-150"
                >
                    Iniciar sesión
                </Link>
            </p>
        </section>
    );
};

export default Register;
