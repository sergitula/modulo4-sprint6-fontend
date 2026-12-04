import { useState } from "react";
import { Navigate, useNavigate, Link } from "react-router";
import { useForm } from "react-hook-form";
import { useAuthContext } from "../../context/AuthContext";

const Register = () => {
    const { user, register: registerUser } = useAuthContext();
    const navigate = useNavigate();

    const [error, setError] = useState("");
    const [recienRegistrado, setRecienRegistrado] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm();

    if (user) {
        return <Navigate to={recienRegistrado ? "/profiles" : "/movies"} replace />;
    }

    const onSubmit = async (data) => {
        setError("");
        setRecienRegistrado(true);

        const response = await registerUser(data.username, data.email, data.password);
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

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="register-username" className="text-sm font-semibold text-on-surface">
                        Usuario
                    </label>
                    <input
                        id="register-username"
                        type="text"
                        placeholder="tu_usuario"
                        {...register("username", {
                            required: "El nombre de usuario es obligatorio",
                            minLength: {
                                value: 3,
                                message: "Debe tener al menos 3 caracteres",
                            },
                        })}
                        className="w-full rounded-lg border border-on-surface/15 bg-surface-low px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-muted/60 transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {errors.username && (
                        <p className="text-xs font-medium text-error-text">{errors.username.message}</p>
                    )}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="register-email" className="text-sm font-semibold text-on-surface">
                        Email
                    </label>
                    <input
                        id="register-email"
                        type="email"
                        placeholder="correo@ejemplo.com"
                        {...register("email", {
                            required: "El email es obligatorio",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Ingresá un email válido",
                            },
                        })}
                        className="w-full rounded-lg border border-on-surface/15 bg-surface-low px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-muted/60 transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {errors.email && (
                        <p className="text-xs font-medium text-error-text">{errors.email.message}</p>
                    )}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="register-password" className="text-sm font-semibold text-on-surface">
                        Contraseña
                    </label>
                    <input
                        id="register-password"
                        type="password"
                        placeholder="••••••••"
                        {...register("password", {
                            required: "La contraseña es obligatoria",
                            minLength: {
                                value: 6,
                                message: "Debe tener al menos 6 caracteres",
                            },
                        })}
                        className="w-full rounded-lg border border-on-surface/15 bg-surface-low px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-muted/60 transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {errors.password && (
                        <p className="text-xs font-medium text-error-text">{errors.password.message}</p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center rounded-lg bg-primary hover:bg-primary-hover transition-colors duration-150 text-white text-sm font-semibold py-2.5 px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? "Creando cuenta..." : "Registrarse"}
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